// Finolex Cables context, part 2: sector move (cables & electricals set), the core multiple, the SOTP (core P/E + FIL stake
// at market less 20%), the implied multiple carried into the engine, sensitivities, EV/EBITDA cross-check, street, rating.
// Called by FINCABLES.ctx.js with its exports.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { CO40, CO0, COP, BREAK, ROOT, D, F, V, A, SC, AS, ASOF, FROM5, RRK, half, medOf, pct, sep, shares, price, HA, CO, FM, stakeVal, stakePs, stakeMkt, divPs, coreSep, M } = X;
  // 4) Sector move: peers' trailing P/E at the 30-Sep close vs their five-year medians (sector-factor.js method)
  const USED = D.peers.used, EXCL = D.peers.excluded, CAB = ['POLYCAB', 'KEI', 'APARINDS'], APPL = ['HAVELLS', 'BLUESTARCO', 'WHIRLPOOL'];
  const ALLP = [...new Set([...USED, 'RRKABEL', 'VOLTAS', 'CROMPTON', 'LGEINDIA'])];
  const PEERS = peersAsOf(['FINCABLES', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
  const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const fromOf = s => (s === 'RRKABEL' ? RRK : s === 'LGEINDIA' ? '2026-01-01' : FROM5);
  const MED5 = Object.fromEntries(['FINCABLES', ...ALLP].map(s => [s, medFrom(s, fromOf(s))]));
  const dr5 = Object.fromEntries(['FINCABLES', ...ALLP].map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
  const mv5 = set => medOf(set.map(s => dr5[s]));
  const sector = mv5(USED), k = 1 + sector / 100;
  const SUB = { cables: mv5(CAB), cablesRr: mv5([...CAB, 'RRKABEL']), appl: mv5(APPL) };
  const own5 = dr5.FINCABLES, ownMed5 = MED5.FINCABLES;
  const drB = Object.fromEntries(USED.map(s => { const m = medFrom(s, BREAK); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; })), sectorB = medOf(USED.map(s => drB[s]));

  // 5) Core multiple (nearest half-turn): base = own core forward median x move; bull = no move; bear = 25th percentile x move
  const MULT = { base: half(CO.med * k), bull: half(CO.med), bear: half(CO.p25 * k) };
  const primOf = B => B?.methods?.find(m => m.role === 'primary')?.metric;
  const EPS = { base: primOf(V.blend) ?? sep(F.eps), bull: primOf(SC.bull.blend) ?? sep(SC.bull.eps), bear: primOf(SC.bear.blend) ?? sep(SC.bear.eps) };
  const divSep = (divPs(2028) + divPs(2029)) / 2;
  const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(s => { const ce = EPS[s] - divSep, cv = MULT[s] * ce, tot = cv + stakePs; return [s, { eps: EPS[s], coreEps: ce, mult: MULT[s], core: cv, stake: stakePs, perShare: tot, implied: tot / EPS[s] }]; }));
  const sotpAt = (m, disc = X.DISC) => Math.round((m * SOTP.base.coreEps + stakeMkt * (1 - disc / 100) / shares) / 10) * 10;
  // Sensitivities (shown, never blended)
  const ALT = { plain: half(FM.median * k), cables: half(CO.med * (1 + SUB.cables / 100)), cablesRr: half(CO.med * (1 + SUB.cablesRr / 100)), appl: half(CO.med * (1 + SUB.appl / 100)), ownMove: half(CO.med * (1 + own5 / 100)), noMove: MULT.bull, street24: 24, d40: half(CO40.med * k), d0: half(CO0.med * k), post: half(COP.med * (1 + sectorB / 100)) };
  const altTp = { plainNoStake: Math.round(ALT.plain * EPS.base / 10) * 10, cables: sotpAt(ALT.cables), cablesRr: sotpAt(ALT.cablesRr), appl: sotpAt(ALT.appl), ownMove: sotpAt(ALT.ownMove), noMove: sotpAt(ALT.noMove),
    disc40: sotpAt(MULT.base, 40), d40: Math.round((half(CO40.med * k) * (EPS.base - divSep) + stakeMkt * 0.6 / shares) / 10) * 10, d0: Math.round((half(CO0.med * k) * (EPS.base - divSep) + stakeMkt / shares) / 10) * 10, post: sotpAt(half(COP.med * (1 + sectorB / 100))), disc0: sotpAt(MULT.base, 0), street24: sotpAt(24, 40) };

  // EV/EBITDA cross-check: own trailing EV/EBITDA five-year median (Screener, standalone) x the same move, restated to Sep-28E
  const evHist = ser('FINCABLES', 'evEbitda', 'EV Multiple').filter(([d, x]) => d >= FROM5 && d <= ASOF && x > 0).map(x => x[1]);
  const evMed = medOf(evHist), evP25 = pct(evHist, 0.25);
  const ttmEbitda = M.quarterly.ebitda.slice(-4).reduce((s, x) => s + x, 0), ebitdaSep28 = sep(F.ebitda), rest = ttmEbitda / ebitdaSep28;
  const evMULT = { base: half(evMed * k * rest), bull: half(evMed * rest), bear: half(evP25 * k * rest) };

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
  const ST = D.street?.brokers || [], latest = ST.filter(s => s.current && s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const shortName = s => ({ FINCABLES: 'Finolex Cables', KEI: 'KEI Industries', POLYCAB: 'Polycab India', APARINDS: 'Apar Industries', RRKABEL: 'R R Kabel', HAVELLS: 'Havells India', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool of India', VOLTAS: 'Voltas', CROMPTON: 'Crompton Greaves Consumer', LGEINDIA: 'LG Electronics India', FINPIPE: 'Finolex Industries' }[s] || s);
  return { USED, EXCL, CAB, APPL, PEERS, P, MED5, dr5, sector, k, SUB, own5, ownMed5, drB, sectorB, MULT, EPS, divSep, SOTP, sotpAt, ALT, altTp, evMed, evP25, ttmEbitda, ebitdaSep28, rest, evMULT, BM, mv, rating, buyBelow, sellAbove, ST, latest, medTp, shortName };
};
