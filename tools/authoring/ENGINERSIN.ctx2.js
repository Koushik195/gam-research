// Engineers India context, part 2: sector move (capital-goods set; construction and government-owned consultants as
// sensitivities), the core multiple, the SOTP (core P/E + Numaligarh + Ramagundam at book) and the implied multiple carried
// into the engine, sensitivities, the consolidated P/E cross-check, street and rating. Called by ENGINERSIN.ctx.js.
const fs = require('fs');
const path = require('path');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');

module.exports = X => {
  const { ROOT, D, F, V, SC, A, b, ASOF, FROM5, BREAK, half, medOf, sep, shares, price, CO, COR, COW, COP, COPRE, HA, FM, GRIDS, stakePs, stakeVal, stakeInc, coreSep, STK, coreF } = X;
  // 1) Sector move: trailing P/E at the 30-Sep close vs each name's own median (five-year and post-break windows)
  const USED = D.peers.used, CONS = D.peers.construction, PSU = D.peers.consultants, ALLP = [...new Set([...USED, ...CONS, ...PSU])];
  const PEERS = peersAsOf(['ENGINERSIN', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
  const cache = {};
  const ser = sym => ((cache[sym] ||= JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'))).charts?.pe?.['Price to Earning'] || []);
  const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? medOf(v) : null; };
  const ALLS = ['ENGINERSIN', ...ALLP];
  const MED5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FROM5)])), MEDB = Object.fromEntries(ALLS.map(s => [s, medFrom(s, BREAK)]));
  const mvAt = MED => Object.fromEntries(ALLS.map(s => [s, P[s]?.pe && MED[s] ? Math.round((P[s].pe / MED[s] - 1) * 1000) / 10 : null])); // rounded to 0.1pp as sector-factor.js
  const dr5 = mvAt(MED5), drB = mvAt(MEDB);
  USED.forEach(s => { if (dr5[s] == null) throw new Error(`ENGINERSIN: no five-year P/E move for ${s}`); });
  const mv = (dr, set) => medOf(set.map(s => dr[s]));
  const sector = mv(dr5, USED), k = 1 + sector / 100, sectorCons = mv(dr5, CONS), sectorPsu = mv(dr5, PSU), sectorB = mv(drB, USED), own5 = dr5.ENGINERSIN;
  const kx = v => 1 + v / 100;

  // 2) Core multiple and SOTP. Stakes at book (Numaligarh at EIL's fair value, Ramagundam at carrying value, Mar-26)
  const MULT = { base: half(CO.med * k), bull: half(CO.p75 * k), bear: half(CO.p25 * k) };
  if (!(MULT.bear < MULT.base && MULT.base < MULT.bull)) throw new Error(`ENGINERSIN multiples out of order ${JSON.stringify(MULT)}`);
  const primOf = B => B?.methods?.find(m => m.role === 'primary')?.metric;
  const EPS = { base: primOf(V.blend) ?? sep(F.eps), bull: primOf(SC.bull.blend) ?? sep(SC.bull.eps), bear: primOf(SC.bear.blend) ?? sep(SC.bear.eps) };
  const stakeSep = (stakeInc[1] + stakeInc[2]) / 2 / shares;
  const SOTP = Object.fromEntries(['base', 'bull', 'bear'].map(s => { const ce = EPS[s] - stakeSep, cv = MULT[s] * ce, tot = cv + stakePs; return [s, { eps: EPS[s], coreEps: ce, mult: MULT[s], core: cv, stake: stakePs, perShare: tot, implied: tot / EPS[s] }]; }));
  const r5 = v => Math.round(v / 5) * 5;
  const sotpAt = (m, stakes = stakeVal) => r5(m * SOTP.base.coreEps + stakes / shares);
  const nrl15 = STK.nrl * 1.5 + STK.rfcl; // PL's basis: Numaligarh at 1.5x book, Ramagundam at 1.0x

  // 3) Sensitivities (shown, never blended)
  const plCore = 261 / 12.1; // PL: core value Rs261 a share on Mar-28E core EPS Rs12.1 (consultancy 24x, turnkey 10x)
  const ALT = { cons: half(CO.med * kx(sectorCons)), psu: half(CO.med * kx(sectorPsu)), noMove: half(CO.med), ownMove: half(CO.med * kx(own5)), reported: half(COR.med * k), weekly: half(COW.med * k),
    gridLo: half(Math.min(...GRIDS) * k), gridHi: half(Math.max(...GRIDS) * k), post: half(COP.med * kx(sectorB)), postFive: half(COP.med * k), pre: half(COPRE.med * k), pl: Math.round(plCore * 10) / 10 };
  const altTp = { cons: sotpAt(ALT.cons), psu: sotpAt(ALT.psu), noMove: sotpAt(ALT.noMove), ownMove: sotpAt(ALT.ownMove), reported: sotpAt(ALT.reported), weekly: sotpAt(ALT.weekly),
    gridLo: sotpAt(ALT.gridLo), gridHi: sotpAt(ALT.gridHi), post: sotpAt(ALT.post), postFive: sotpAt(ALT.postFive), pre: sotpAt(ALT.pre), nrl15: sotpAt(MULT.base, nrl15), noStakes: sotpAt(MULT.base, 0),
    pl: r5(ALT.pl * coreF[1] + nrl15 / shares), icici: r5(22 * F.eps[1]) };

  // 4) Cross-check: plain consolidated forward P/E (house forwardMedian, reported EPS) x the same move (ICICI Direct's form)
  const PEC = { base: half(FM.median * k), bull: half(HA.p75 * k), bear: half(HA.p25 * k) };

  const BM = V.blend.methods, mvM = key => BM.find(m => m.key === key);
  const rating = ratingFor(V.upside), ratingAt = t => ratingFor((t / price - 1) * 100);
  const buyBelow = r5(buyAt(V.tp)), sellAbove = r5(sellAt(V.tp));
  const ST = D.street.brokers, latest = ST.filter(s => s.current && s.tp), medTp = medOf(latest.map(s => s.tp));
  const epsCagr = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100, coreCagr = (Math.pow(coreF[2] / X.yr('FY26').coreEpsBefore, 1 / 3) - 1) * 100;
  const shortName = s => ({ ENGINERSIN: 'Engineers India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine',
    HGINFRA: 'H.G. Infra Engineering', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC', RITES: 'RITES', IRCON: 'Ircon International', RVNL: 'Rail Vikas Nigam', NBCC: 'NBCC (India)' }[s] || s);
  return { USED, CONS, PSU, ALLP, PEERS, P, MED5, MEDB, dr5, drB, sector, k, sectorCons, sectorPsu, sectorB, own5, kx, MULT, EPS, stakeSep, SOTP, sotpAt, nrl15, ALT, altTp, PEC, BM, mvM, rating, ratingAt,
    buyBelow, sellAbove, ST, latest, medTp, epsCagr, coreCagr, shortName, r5 };
};
