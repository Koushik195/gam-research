// ICICI Lombard (ICICIGI) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27). Part 2: ICICIGI.ctx2.js.
//
// METHOD NOTE (non-life set note at the top of STARHEALTH.ctx.js, 21-Dec-2026; NIACL.mult.js and GICRE.ctx.js read)
// - Street: P/E. MOSL 25x FY28E EPS (29-Sep-2026; 28x on 15-Jul), Nuvama 25x FY27E (16-Jul), Emkay residual earnings implying
//   29.3x FY28E (16-Jul). Primary = P/E on Sep-28E EPS (half FY28E + half FY29E). Residual income is the cross-check.
// - BASIS: ICICI Lombard stays on Indian GAAP in FY27 (Q1FY27 audited under AS 25 and the IRDAI regulations; Ind AS deferred to
//   FY28 per the Q1 call summary). Screener's history (IGAAP) and our forecasts are therefore on ONE basis and the rule as written
//   (forwardMedian on Screener EPS, house points) is the base. This is the difference from STARHEALTH, which moved to Ind AS 117 in
//   Q1FY27 and had to rebuild its history on company Ind AS figures. No restatement here.
// - WINDOW: since 1-Apr-2021 (listed Sep-2017; five-year house window). Trough rule: no trough years (FY22 EPS Rs25.89 is 80% of
//   FY21's Rs32.40). One-offs: FY27E carries Q1's two fire losses (Rs63 cr) and the Rs165 cr motor TP reserve (Rs172 cr after tax,
//   Rs3.4 a share); they touch only the forward points dated Apr-2025 to Mar-2026. Their removal is a sensitivity row.
// - SECTOR MOVE (set note): over a five-year window only GIC Re passes the usable test strictly among non-life names (NIACL P/E
//   100-158x in 2022-23; STARHEALTH's P/E series starts Feb-2023; GODIGIT, NIVABUPA listed 2024). The set note's own core is three
//   insurers (STARHEALTH's base: ICICIGI, GICRE, SBILIFE). With ICICI Lombard excluding itself we use STARHEALTH, GICRE, SBILIFE:
//   STARHEALTH measured over the part of our window its series covers (from 3-Feb-2023), SBILIFE kept despite one weekly print of
//   102.3x (14-Jan-2022) on steady EPS. Both judgements are in deep.json peers.judgements and shown as sensitivity rows (GIC Re
//   alone; GIC Re + SBI Life; five insurers with HDFC Life and ICICI Pru Life; a common window from Feb-2023). The house rule then
//   gives own median x (1 + median move), nearest half-turn; bull / bear = own 75th / 25th percentile x the same move.
// - REGIME CHECK (1-Dec rule): the forward P/E stayed inside 21-46x across the window; the fall after Q1FY27 (24-29x since Apr-2026)
//   is shown as "today's multiple" and "last 12 months" rows, not as a structural break.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'ICICIGI';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), GV = rd('governance.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', STAR0 = '2023-02-03', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN').replace('-', '−');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const K = Object.fromEntries(C.annualKpis.map(r => [r.fy, r])), Q1 = C.q1fy27;
const YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const pctl = (a, p) => { const v = a.slice().sort((x, y) => x - y); return v[Math.floor(v.length * p)]; };
const stat = a => ({ med: a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)], p25: pctl(a, 0.25), p75: pctl(a, 0.75), min: Math.min(...a), max: Math.max(...a), n: a.length });
const half = v => Math.round(v * 2) / 2;

const price = M.price.last, sh = AS.base.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = sep(F.eps), bvSep28 = sep(F.bvps), patSep28 = sep(F.pat);

// Own one-year-forward P/E: rule as written (house points, Screener EPS history + our forecasts; trough rule built in).
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const FM = forwardMedian(SYM, M, { from: FROM });
const HPE = stat(FM.series.map(x => x[1]));
const sub = from => stat(forwardMedian(SYM, M, { from }).series.map(x => x[1]));
const H = { star: sub(STAR0), l12: sub(L12) };
// One-off sensitivity: FY27E EPS before the Q1 fire losses and the motor TP reserve (after tax at our rate).
const oneOffPat = (Q1.fireLoss + Q1.motorTpReserve) * (1 - AS.taxRate / 100), oneOffEps = oneOffPat / sh, eps27x = F.eps[0] + oneOffEps;
H.exOne = stat(FM.series.map(([d, v]) => (fyOf(d) === 2027 ? v * F.eps[0] / eps27x : v)));
const BYFY = Object.entries(FM.series.reduce((o, [d, v]) => ((o[fyOf(d)] ||= []).push(v), o), {})).map(([fy, a]) => ({ fy: `FY${String(fy).slice(2)}`, n: a.length, med: median(a) }));
const peNow = price / F.eps[1], peSep = price / epsSep28, pb26 = price / K.FY26.bvps, pbSep = price / bvSep28;
const fwdPeChart = FM.series.map(([d, v]) => [d, v]);
// Trailing (IGAAP, as reported): FY26 + Q1FY27 - Q1FY26
const ttmPat = K.FY26.pat + Q1.pat - Q1.patPrev, ttmEps = ttmPat / sh, trailingPe = price / ttmEps;

module.exports = { SYM, ROOT, RD, C, D, SG, GV, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, STAR0, L12, n0, n1, n2, pc, pc1, shortDate, K, Q1, YRS, yi, sep, median, stat, half,
  price, sh, mcap, BM, mv, epsSep28, bvSep28, patSep28, fyOf, FM, HPE, H, oneOffPat, oneOffEps, eps27x, BYFY, peNow, peSep, pb26, pbSep, fwdPeChart, ttmPat, ttmEps, trailingPe };
Object.assign(module.exports, require('./ICICIGI.ctx2')(module.exports));
