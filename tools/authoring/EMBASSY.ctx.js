// Embassy Office Parks REIT initiation: shared context for the Part B files (as of 30-Sep-2026, Q1FY27 basis).
//
// ===== METHOD NOTE (REIT set and rule; first office REIT to finish writes it here) ==================================
// The engine has no REIT layout, so we use it with a custom method (assumptions.json _note):
//   * one leasing line (consolidated revenue x EBITDA margin) + a memo "distributions" line (driver only);
//   * target = Sep-28E distributions (1/2 FY28E + 1/2 FY29E) x a derived price-to-DPU multiple (P/DPU = 1 / yield),
//     entered as a one-part sum of the parts on the memo line, so Excel links it to the model;
//   * cross-checks (never weighted): DCF of free cash flow at WACC (engine), EV/EBITDA (engine), NAV at 1.0x and a
//     dividend-discount model of DPU at the cost of equity (both computed here).
// House rule analogue (GUIDES 22-Dec-2026): own ONE-YEAR-FORWARD P/DPU median since 1-Apr-2021 (price / next full
//   fiscal year's DPU, the forwardMedian convention; every weekly close + the 30-Sep-2026 close; actual DPU to FY26,
//   our FY27E/FY28E after) x the office-REIT set's move, nearest half-turn. Trough rule on DPU: none.
// REIT set: the other listed office REITs with a five-year history: MINDSPACE, BIRET. Sector move = median of each one's
//   trailing P/DPU (last four declared quarters) at the 30-Sep-2026 close vs its own median since 30-Sep-2021.
//   Excluded: KRT (listed Aug-2025), BAGMANE (May-2026), NXST (malls; May-2023). Two names is a thin set; no wider REIT
//   group exists in our data, so the base keeps both (thin-peer rule: never drop the move) and sensitivity rows show
//   each name alone and no move. Data: data/raw/EMBASSY/research/reit-dpu.json and peer-prices.json.
// Bull / bear multiple: 17.0x (own 75th percentile x move, rounded) / 14.5x (own median since Apr-2023, a flagged
//   regime view: REITs re-rated after rates peaked).
// ==================================================================================================================
const fs = require('fs');
const path = require('path');
const { ratingFor, buyBelow, sellAbove, ruleText } = require('../../src/ratings');
const { reitMultiples, trailing } = require('./EMBASSY.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EMBASSY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), DP = rd('reit-dpu.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EMBASSY.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2;
const medOf = a => { const s = [...a].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor((s.length - 1) * p)]; };
const price = M.price.last, units = F.shares;
const DPU = F.dps.map(x => Math.round(x * 100) / 100); // FY27E-FY29E
const dpuSep = (DPU[1] + DPU[2]) / 2;
const R = reitMultiples({ 2027: DPU[0], 2028: DPU[1] });
const OWN = R.own, MV = R.move, rawMult = OWN.median * (1 + MV / 100);
const MULT = { base: half(rawMult), bull: half(pctl(OWN.series.map(x => x[1]), 0.75) * (1 + MV / 100)), bear: half(R.postApr23) };
const primary = V.blend.methods.find(m => m.role === 'primary');
if (Math.abs(AS.valuation.parts[0].multiple.base - MULT.base) > 1e-9) throw new Error(`EMBASSY: assumptions multiple ${AS.valuation.parts[0].multiple.base} vs derived ${MULT.base}`);
if (Math.abs(AS.valuation.parts[0].multiple.bull - MULT.bull) > 1e-9 || Math.abs(AS.valuation.parts[0].multiple.bear - MULT.bear) > 1e-9) throw new Error(`EMBASSY: bull/bear ${MULT.bull}/${MULT.bear} not in assumptions`);
const up = tp => (tp / price - 1) * 100;
const rating = ratingFor(up(V.tp));
const tpAt = m => Math.round(dpuSep * m / 10) * 10;
// Sensitivity rows (the base keeps the sector move)
const peerMv = Object.fromEntries(R.peers.map(p => [p.peer, p.move]));
const SENS = [
  ['Base: own median x office-REIT move (MINDSPACE, BIRET)', OWN.median, MV],
  ['Mindspace alone', OWN.median, peerMv.MINDSPACE],
  ['Brookfield India alone', OWN.median, peerMv.BIRET],
  ['No sector move (own median only)', OWN.median, 0],
  ['Own median since Apr-2023 (flagged regime view) x move', R.postApr23, MV],
  ['Own trailing P/DPU median since Sep-2021 x move (trailing basis)', null, MV],
].map(([name, med, mv]) => {
  let m = med == null ? null : half(med * (1 + mv / 100));
  let tp = m == null ? null : tpAt(m);
  if (med == null) { m = half(R.self.median * (1 + mv / 100)); tp = Math.round((DPU[0] + DPU[1]) / 2 * m / 10) * 10; }
  return { name, med, mv, m, tp, up: up(tp), rating: ratingFor(up(tp)) };
});
SENS[0].tp = V.tp; SENS[0].up = up(V.tp); SENS[0].rating = rating;
// NAV cross-check (Mar-2026 NAV per unit, valuer's GAV; 1.0x, as the realty reports do)
const NAV = { mar26: C.fy26.navPerUnit, mar25: C.fy26.navPerUnitFY25, pNav: price / C.fy26.navPerUnit };
NAV.growth = (NAV.mar26 / NAV.mar25 - 1) * 100;
// Dividend-discount cross-check: DPU FY28E-FY29E, then growth fading to 4.5%, at the cost of equity 11.3% (beta 0.8)
const KE = 6.5 + 0.8 * 6, G = 4.5;
// Valued at the 12-month target date (30-Sep-2027): year k's DPU (k = 0 is FY28E) discounted k + 0.5 years; growth
// after FY29E fades in a straight line from FY29E's rate to 4.5% over eight years; Gordon value after ten years.
const DDM = (() => {
  const g29 = DPU[2] / DPU[1] - 1, d = [DPU[1], DPU[2]];
  for (let k = 2; k < 10; k++) d.push(d[k - 1] * (1 + g29 + (G / 100 - g29) * (k - 1) / 8));
  const pv = d.reduce((s, x, k) => s + x / Math.pow(1 + KE / 100, k + 0.5), 0);
  const tv = d[9] * (1 + G / 100) / ((KE - G) / 100) / Math.pow(1 + KE / 100, 9.5);
  return { value: pv + tv, ke: KE, g: G, pvShare: pv / (pv + tv) };
})();
const dcfM = V.blend.methods.find(m => m.method === 'dcf'), evM = V.blend.methods.find(m => m.method === 'evEbitda');
// Street
const ST = D.street, medTp = medOf(ST.map(s => s.tp)), tpMin = Math.min(...ST.map(s => s.tp)), tpMax = Math.max(...ST.map(s => s.tp));
// Yields
const yieldFY27 = DPU[0] / price * 100, yieldFY28 = DPU[1] / price * 100, ttmDpu = trailing('EMBASSY', '2026-09-30'), ttmYield = ttmDpu / price * 100;
const shortDate = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y}`; };
const fyDpu = R.by; // {2020: .., 2026: 25.28, 2027: est, 2028: est}
const Q = C.q1fy27, Y = C.fy26, G27 = C.guidanceFY27, PF = C.portfolio;
module.exports = { fs, path, RD, C, D, DP, M, F, V, A, AS, SC, n0, n1, n2, pc1, half, medOf, price, units, DPU, dpuSep, R, OWN, MV, rawMult, MULT, primary, rating, up, SENS, NAV, DDM, KE, dcfM, evM, ST, medTp, tpMin, tpMax, yieldFY27, yieldFY28, ttmDpu, ttmYield, shortDate, fyDpu, Q, Y, G27, PF, buyBelow, sellAbove, ruleText };
if (require.main === module) {
  console.log('price', price, 'units', units, 'DPU', DPU, 'Sep-28E', dpuSep);
  console.log('own', n2(OWN.median), 'move', MV, 'raw', n2(rawMult), 'MULT', MULT, 'TP', V.tp, n1(up(V.tp)), rating);
  SENS.forEach(r => console.log(' ', r.name.padEnd(62), r.med && n2(r.med), r.mv, r.m, r.tp, n1(r.up), r.rating));
  console.log('NAV', NAV, 'DDM', n0(DDM.value), 'DCF', n0(dcfM.value), 'EV', n0(evM.value), 'street med', medTp, tpMin, tpMax, 'yields', n2(yieldFY27), n2(yieldFY28), n2(ttmYield), 'scen', SC.bull.tp, SC.bear.tp);
}
