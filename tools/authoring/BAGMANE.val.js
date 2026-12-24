// Bagmane Prime Office REIT: distributions and the house valuation, computed once and written into assumptions.json
// (payout, the SOTP line that carries the value, the method notes). Run after `node src/model.js BAGMANE`, then rebuild.
// The engine has no REIT layout, so this file is the REIT method (GUIDES 22-Dec-2026, tenth batch):
//   value = Sep-28E DPU / target forward distribution yield;
//   target yield = own median one-year-forward yield (price vs FY28E DPU) over the own window x (1 + the office-REIT set's
//   move over the same window: their yield at 30-Sep vs their own median), rounded to 0.05 percentage point.
// CHOICES MADE BEFORE COMPUTING ANY RESULT
//  - DPU = the manager's projected NDCF (FOD p.398; 100% distributed, as management says it will track the FY27 projection)
//    less our changes: Cosmos lease-up six months later (EBITDA -Rs38 cr FY28E, -Rs26 cr FY29E, after 27% tax) and no hotel
//    NDCF in FY29E (hotels now due at the back end of 2029). Units 340 crore.
//  - WINDOW: listed 14-May-2026. Recently-listed rule (PLAYBOOK 7c): skip the listing month; own window 15-Jun to 30-Sep-2026
//    (76 trading days). "Since listing" is a sensitivity row. Thin own history: flagged on the cover.
//  - FORWARD YEAR: every date in the window is in FY27, so the one-year-forward year is FY28 throughout (valuation-blend fwdYear
//    convention); the peers' move then depends only on their prices (forward DPU constant inside the window).
//  - PEERS: the four listed office REITs (EMBASSY, MINDSPACE, BIRET, KRT), the set the FOD names; NXST (retail) sensitivity.
//  - Bull / bear: 25th / 75th percentile of the own forward yield (history on base FY28E DPU, as P/E cases use base EPS)
//    x the same move, applied to scenario Sep-28E DPU.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BAGMANE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), PX = rd('prices.json');
const ASOF = '2026-09-30', WIN = '2026-06-15', LISTED = '2026-05-14', UNITS = 340;
const PJ = C.projections, TAX = 0.27;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const pctl = (a, q) => { const v = a.slice().sort((x, y) => x - y); return v[Math.floor((v.length - 1) * q)]; };
const r05 = y => Math.round(y * 20) / 20; // yield in %, to 0.05 pp

// 1) Distributions (Rs crore)
const ndcfProj = PJ.ndcf.slice(0, 3).map(x => x / 10);
const adj = [{ y: 'FY27E', cosmos: 0, hotel: 0 }, { y: 'FY28E', cosmos: 45 * 0.85, hotel: 0 }, { y: 'FY29E', cosmos: 30 * 0.85, hotel: PJ.hotelNdcf[2] / 10 }];
const ndcf = ndcfProj.map((n, i) => n - adj[i].cosmos * (1 - TAX) - adj[i].hotel);
const dpu = ndcf.map(n => n / UNITS);
const sep28 = d => (d[1] + d[2]) / 2;

// 2) Own forward yield history (FY28E DPU on each daily close) and the REIT set's move over the same window
const ser = s => PX.series[s].filter(([d]) => d <= ASOF);
const yld = (d28, from) => ser('BAGMANE').filter(([d]) => d >= from).map(([d, p]) => ({ d, p, y: d28 / p * 100 }));
const SET = ['EMBASSY', 'MINDSPACE', 'BIRET', 'KRT'];
const moveOf = (s, from) => { const p = ser(s), w = p.filter(([d]) => d >= from).map(x => x[1]), last = p.at(-1); return { sym: s, last: last[1], lastDate: last[0], med: median(w), n: w.length, move: (median(w) / last[1] - 1) * 100 }; };
const setMove = (from, syms = SET) => { const m = syms.map(s => moveOf(s, from)); return { rows: m, med: median(m.map(x => x.move)) }; };

function valueCase(d, q, from = WIN, syms = SET, moveOverride) {
  const h = yld(dpu[1], from), ys = h.map(x => x.y), own = q === 0.5 ? median(ys) : pctl(ys, q);
  const mv = moveOverride ?? setMove(from, syms).med;
  const target = r05(own * (1 + mv / 100));
  return { own, mv, target, sep: sep28(d), value: sep28(d) / (target / 100) };
}

function run() {
  const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BAGMANE.json'), 'utf8'));
  const F = M.forecast.F, SC = M.forecast.scenarios;
  const dScen = k => dpu.map((x, i) => x + ((SC[k]?.eps?.[i] ?? F.eps[i]) - F.eps[i])); // a change in profit flows 1:1 into NDCF
  const base = valueCase(dpu, 0.5), bull = valueCase(dScen('bull'), 0.25), bear = valueCase(dScen('bear'), 0.75);
  const AS = rd('assumptions.json');
  AS.payout = dpu.map((x, i) => Math.round(x / F.eps[i] * 10000) / 100);
  const mvRows = setMove(WIN).rows.map(r => `${r.sym} ${r.move >= 0 ? '+' : '−'}${Math.abs(r.move).toFixed(2)}%`).join(', ');
  const note = `Own one-year-forward distribution yield (FY28E DPU Rs${dpu[1].toFixed(2)} ÷ daily close, 15-Jun to 30-Sep-2026, ${yld(dpu[1], WIN).length} days; listing month skipped): median ${base.own.toFixed(2)}%, × the office-REIT set's move over the same window (yield at 30-Sep vs own median: ${mvRows}; median ${base.mv >= 0 ? '+' : '−'}${Math.abs(base.mv).toFixed(2)}%) = ${(base.own * (1 + base.mv / 100)).toFixed(3)}% → ${base.target.toFixed(2)}% (to 0.05 pp). Sep-28E DPU Rs${base.sep.toFixed(2)} ÷ ${base.target.toFixed(2)}% = Rs${base.value.toFixed(1)}. Bull ${bull.target.toFixed(2)}% (25th percentile ${bull.own.toFixed(2)}% × move) on bull DPU; bear ${bear.target.toFixed(2)}% (75th percentile ${bear.own.toFixed(2)}% × move) on bear DPU.`;
  const P = AS.valuation.parts[0];
  P.adj = { base: Math.round(base.value * UNITS * 100) / 100, bull: Math.round(bull.value * UNITS * 100) / 100, bear: Math.round(bear.value * UNITS * 100) / 100 };
  P.metricLabel = `Sep-28E DPU Rs${base.sep.toFixed(2)} × 340 crore units ÷ ${base.target.toFixed(2)}% (bull ${bull.target.toFixed(2)}%, bear ${bear.target.toFixed(2)}%)`;
  P.note = note;
  AS.valuation.blend.methods[0].why = `The street values office REITs on forward distribution yield (P/DPU) or a DCF of distributions tied to NAV; no broker target on Bagmane was public by 30-Sep-2026. House rule for REITs: ${note}`;
  fs.writeFileSync(path.join(RD, 'assumptions.json'), JSON.stringify(AS, null, 1));
  return { dpu, ndcf, base, bull, bear, payout: AS.payout };
}
module.exports = { ASOF, WIN, LISTED, UNITS, SET, dpu, ndcf, ndcfProj, adj, sep28, yld, moveOf, setMove, valueCase, median, pctl, r05, TAX };
if (require.main === module) console.log(JSON.stringify(run(), (k, v) => (typeof v === 'number' ? Math.round(v * 1000) / 1000 : v), 1));
