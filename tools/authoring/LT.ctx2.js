// Larsen & Toubro context, part 2: sector move (capital-goods set less L&T; construction set as sensitivity), the core
// multiple, the SOTP (core P/E + three listed stakes at market less 20%), the implied multiple carried into the engine,
// sensitivities, the consolidated P/E cross-check, street, rating. Called by LT.ctx.js with its exports.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, D, F, V, SC, ASOF, FROM5, half, medOf, sep, shares, price, HA, CO, CO25, CO0, COM, FM, PE, stakeMkt, stakePs, stakeAtTargets, subSep, coreSep, DISC, SUBS, SUB } = X;
  // 6) Sector move: peers' trailing P/E at the 30-Sep close vs their five-year medians (sector-factor.js method)
  const USED = D.peers.used, CONS = D.peers.construction, ALLP = [...new Set([...USED, ...CONS])];
  const PEERS = peersAsOf(['LT', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const ser = (sym, ch = 'pe', key = 'Price to Earning') => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[ch]?.[key] || []);
  const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const MED5 = Object.fromEntries(['LT', ...ALLP].map(s => [s, medFrom(s, FROM5)]));
  const dr5 = Object.fromEntries(['LT', ...ALLP].map(s => [s, P[s]?.pe && MED5[s] ? (P[s].pe / MED5[s] - 1) * 100 : null]));
  const mv5 = set => medOf(set.map(s => dr5[s]));
  const sector = mv5(USED), k = 1 + sector / 100, sectorCons = mv5(CONS), kC = 1 + sectorCons / 100, own5 = dr5.LT;

  // Regime-break test: core forward P/E ~15-25x for dates to Mar-2023, ~26-41x after. Post-break window = flagged sensitivity.
  const BREAK = '2023-04-01', COP = X.stat(X.core.filter(x => x[0] >= BREAK)), COPRE = X.stat(X.core.filter(x => x[0] < BREAK));
  const drB = Object.fromEntries(USED.map(s => { const m = medFrom(s, BREAK); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; })), sectorB = medOf(USED.map(s => drB[s]));

  // 7) Core multiple (nearest half-turn): base = own core forward median x move; bull / bear = upper / lower quartile x move
  const MULT = { base: half(CO.med * k), bull: half(CO.p75 * k), bear: half(CO.p25 * k) };
  const primOf = B => B?.methods?.find(m => m.role === 'primary')?.metric;
  const EPS = { base: primOf(V.blend) ?? sep(F.eps), bull: primOf(SC.bull.blend) ?? sep(SC.bull.eps), bear: primOf(SC.bear.blend) ?? sep(SC.bear.eps) };
  const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(s => { const ce = EPS[s] - subSep, cv = MULT[s] * ce, tot = cv + stakePs; return [s, { eps: EPS[s], coreEps: ce, mult: MULT[s], core: cv, stake: stakePs, perShare: tot, implied: tot / EPS[s] }]; }));
  const r10 = v => Math.round(v / 10) * 10;
  const sotpAt = (m, disc = DISC, mkt = stakeMkt) => r10(m * SOTP.base.coreEps + mkt * (1 - disc / 100) / shares);
  const byStake = Object.fromEntries(SUBS.map(s => [s, { mkt: SUB[s].mkt, val: SUB[s].mkt * (1 - DISC / 100), ps: SUB[s].mkt * (1 - DISC / 100) / shares, atTarget: SUB[s].sharesHeldCr * SUB[s].ourTarget * (1 - DISC / 100) / shares }]));

  // Sensitivities (shown, never blended)
  const ALT = { cons: half(CO.med * kC), noMove: half(CO.med), ownMove: half(CO.med * (1 + own5 / 100)), d25: half(CO25.med * k), d0: half(CO0.med * k), postMerger: half(COM.med * k), postBreak: half(COP.med * (1 + sectorB / 100)), mosl: 25, pl: 22.5, jm: 26 };
  const altTp = { cons: sotpAt(ALT.cons), noMove: sotpAt(ALT.noMove), ownMove: sotpAt(ALT.ownMove), disc25: sotpAt(MULT.base, 25), disc15: sotpAt(MULT.base, 15), disc0: sotpAt(MULT.base, 0),
    d25: sotpAt(ALT.d25, 25), d0: sotpAt(ALT.d0, 0), postMerger: sotpAt(ALT.postMerger), postBreak: sotpAt(ALT.postBreak), ownTargets: sotpAt(MULT.base, DISC, stakeAtTargets), mosl: sotpAt(25, 25), pl: sotpAt(22.5, 15), jm: sotpAt(26, 25) };

  // Cross-check: plain consolidated forward P/E (house forwardMedian) x the same move
  const PEC = { base: half(FM.median * k), bull: half(HA.p75 * k), bear: half(HA.p25 * k) };
  const pecTp = r10(PEC.base * EPS.base);

  const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside);
  const buyBelow = r10(buyAt(V.tp)), sellAbove = r10(sellAt(V.tp));
  const ST = D.street?.brokers || [], latest = ST.filter(s => s.current && s.tp), medTp = latest.length ? medOf(latest.map(s => s.tp)) : null;
  const shortName = s => ({ LT: 'Larsen & Toubro', CGPOWER: 'CG Power', THERMAX: 'Thermax', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', HGINFRA: 'H.G. Infra Engineering', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC', LTM: 'LTIMindtree', LTTS: 'L&T Technology Services', LTF: 'L&T Finance' }[s] || s);
  return { USED, CONS, ALLP, PEERS, P, MED5, dr5, BREAK, COP, COPRE, drB, sectorB, sector, k, sectorCons, kC, own5, MULT, EPS, SOTP, sotpAt, byStake, ALT, altTp, PEC, pecTp, BM, mv, rating, buyBelow, sellAbove, ST, latest, medTp, shortName, r10 };
};
