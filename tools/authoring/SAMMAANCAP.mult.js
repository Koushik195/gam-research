// Sammaan Capital: own one-year-forward P/B since Apr-2021 (house forwardSeries points, exact book), the housing-finance
// set's P/B move on exact book (LICHSGFIN.mult.js / CANFINHOME.mult.js method), the post-IHC window, sensitivities and the
// derived multiples (PLAYBOOK §4, §7b, §7c). As of 30-Sep-2026.
//   Window rule: P/B has no trough years. The turnaround rule needs an upward earnings break after a loss: Sammaan's EPS
//     went the other way (₹21-22 FY22-FY24 → losses FY25-FY26), and its first full profit year after the losses (FY27) is
//     not complete at the as-of date, so the rule cannot start a window. Base = since Apr-2021 as written. The IHC deal
//     (announced 2-Oct-2025, allotment 31-Mar-2026) and the Q4FY26 write-down re-rated the stock on book: that is a regime
//     break (1-Dec rule): the post-announcement window × the same-window HFC move is the first flagged sensitivity row.
//   Share issues: the Feb/Jul-2024 rights issue (₹150) and the Mar-2026 preferential issue (₹139) were both priced BELOW
//     book (~₹330 and ~₹270), so the GODREJPROP issue-neutral adjustment (for issues above book) is not applied; it would
//     lower the pre-issue points slightly (not computed: Screener's price and EPS carry rights bonus-element adjustments).
//   HFC set factor: six HFCs with five years of history (LICHSGFIN, PNBHOUSING, CANFINHOME, AAVAS, HOMEFIRST, APTUS); each
//     one's trailing P/B at the 30-Sep-2026 NSE close (close ÷ Screener's exact "Book value" as then published) vs its median
//     since 30-Sep-2021 (weekly closes ÷ book then published). Sammaan is outside the set (LICHSGFIN/CANFINHOME exclude it as
//     distorted), so all six count. AADHARHFC (May-2024) and BAJAJHFL (Sep-2024) only in the 12-month and post-IHC rows.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedianPb, forwardMedian } = require('./valuation-blend');
const ROOT = path.join(__dirname, '..', '..');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAMMAANCAP.json'), 'utf8'));
const ASOF = '2026-09-30', FROM = '2021-04-01', W5 = '2021-09-30', R12 = '2025-10-01', IHC = '2025-10-02';
const SET = ['LICHSGFIN', 'PNBHOUSING', 'CANFINHOME', 'AAVAS', 'HOMEFIRST', 'APTUS'];
const RECENT = ['AADHARHFC', 'BAJAJHFL'];
const LEND = ['BAJFINANCE', 'CHOLAFIN', 'SHRIRAMFIN', 'MUTHOOTFIN', 'SBICARD', 'MANAPPURAM', 'LTF', 'M&MFIN', 'POONAWALLA', 'ABCAPITAL'];
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const pctl = (a, p) => { const s = [...a].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const stat = s => { const v = s.map(x => x[1]); return { med: pctl(v, 0.5), p25: pctl(v, 0.25), p75: pctl(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length }; };
const r2 = x => Math.round(x * 100) / 100, r1 = x => Math.round(x * 10) / 10, p05 = x => Math.round(x * 20) / 20, half = x => Math.round(x * 2) / 2, k = f => 1 + f / 100;
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const closes = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', `${ASOF}.json`), 'utf8')).closes;
const pxAt = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x > d) break; if (p != null) v = p; } return v; };
const fyOf = d => (+d.slice(5, 7) >= 4 ? +d.slice(0, 4) + 2 : +d.slice(0, 4) + 1);

// ---- Own forward P/B (house series, exact: price ÷ next full fiscal year's book per share; actuals then our forecasts)
const A = M.annual, F = M.forecast.F, yr = l => 2000 + +String(l).replace(/\D/g, '').slice(0, 2), BV = {};
A.labels.forEach((l, i) => { BV[yr(l)] = A.bvps[i]; }); F.years.forEach((y, i) => { BV[yr(y)] = F.bvps[i]; });
const pxAll = raw('SAMMAANCAP').charts.price.Price.filter(([d]) => d <= ASOF);
// forwardSeries rounds to 0.1x (too coarse below 1x): same dates, exact ratio; the 30-Sep close is added as the last point
const pts = forwardSeries('SAMMAANCAP', M, 'bvps').map(x => x[0]);
const fwd = [...pts.filter(d => d < ASOF).map(d => [d, pxAt(pxAll, d) / BV[fyOf(d)]]), [ASOF, closes.SAMMAANCAP / BV[fyOf(ASOF)]]];
const sPb = fwd.filter(([d]) => d >= FROM && d <= ASOF), HPB = stat(sPb);
const fmPb = forwardMedianPb('SAMMAANCAP', M);
const HPB_IHC = stat(sPb.filter(([d]) => d >= IHC)), HPB12 = stat(sPb.filter(([d]) => d >= R12));
const HPB_PRE = stat(sPb.filter(([d]) => d < '2024-04-01')); // FY22-FY24: before the FY25-FY26 losses
const byFy = Object.entries(sPb.reduce((o, [d, v]) => { const key = `FY${String(fyOf(d) - 1).slice(2)}`; (o[key] ||= []).push([d, v]); return o; }, {})).map(([key, s]) => [key, stat(s).med, s.length]);
const fmPe = forwardMedian('SAMMAANCAP', M);

// ---- Trailing P/B on exact book for any listed name, and the set factor (median of moves, set excluding self)
const pbRow = (s, from) => { const X = raw(s), bv = (X.charts.pb?.['Book value'] || []).filter(([, v]) => v > 0), px = X.charts.price.Price;
  const bvAt = d => pxAt(bv, d), v = px.filter(([d, p]) => d >= from && d <= ASOF && p && bvAt(d)).map(([d, p]) => p / bvAt(d)).filter(x => x > 0 && isFinite(x));
  const c = closes[s] ?? pxAt(px, ASOF), cur = c / bvAt(ASOF), med = medI(v);
  return { s, close: c, bv: bvAt(ASOF), cur, med, move: (cur / med - 1) * 100, n: v.length }; };
const pbFactor = (set, from) => { const rows = set.map(s => pbRow(s, from)); return { rows, f: medI(rows.map(r => r.move)) }; };
const PB5 = pbFactor(SET, W5), OWN5 = pbRow('SAMMAANCAP', W5), OWNIHC = pbRow('SAMMAANCAP', IHC);
const PB12 = pbFactor([...SET, ...RECENT], R12), PBIHC = pbFactor([...SET, ...RECENT], IHC), PB_LEND = pbFactor(LEND, W5);
const PB_EXPNB = pbFactor(SET.filter(s => s !== 'PNBHOUSING'), W5);

// ---- P/E factor (cross-check only): Screener P/E at the close vs its median since 30-Sep-2021 (LICHSGFIN.mult.js peRow)
const peRow = s => { const X = raw(s), pe = X.charts.pe['Price to Earning'], wk = pxAt(X.charts.price.Price, ASOF), c = closes[s] ?? wk;
  const cur = pxAt(pe, ASOF) * c / wk, med = medI(pe.filter(([d, x]) => d >= W5 && d <= ASOF && x > 0).map(x => x[1])); return { s, cur, med, move: (cur / med - 1) * 100 }; };
const PE5 = { rows: SET.map(peRow) }; PE5.f = medI(PE5.rows.map(r => r.move));
const PEM = { base: half(fmPe.median * k(PE5.f)), bull: half(fmPe.medianAll * k(PE5.f)), bear: half(Math.min(...fmPe.series.map(x => x[1])) * k(PE5.f)) };

// ---- Derived multiple: own forward P/B median since Apr-2021 × six-HFC move; bull / bear = p75 / p25 × move
const MULT = { base: p05(HPB.med * k(PB5.f)), bull: p05(HPB.p75 * k(PB5.f)), bear: p05(HPB.p25 * k(PB5.f)), raw: HPB.med * k(PB5.f) };
const SENS = [
  ['Base: own forward P/B median since Apr-2021 × six-HFC P/B move vs five-year medians (exact book)', HPB.med, PB5.f],
  ['Regime break (FLAG): since the IHC announcement (2-Oct-2025) × eight HFCs\' same-window move', HPB_IHC.med, PBIHC.f],
  ['FY22-FY24 only (before the loss years) × six-HFC five-year move', HPB_PRE.med, PB5.f],
  ['Six HFCs without PNB Housing (the only one above its median)', HPB.med, PB_EXPNB.f],
  ['Ten diversified NBFCs (Team A lender set) instead of HFCs', HPB.med, PB_LEND.f],
  ['No sector adjustment', HPB.med, 0],
].map(([k0, med, f]) => ({ k: k0, med, f, m: p05(med * k(f)) }));

module.exports = { ASOF, FROM, W5, R12, IHC, SET, RECENT, LEND, fwd, sPb, HPB, HPB_IHC, HPB12, HPB_PRE, byFy, fmPb, fmPe,
  PB5, PE5, PEM, OWN5, OWNIHC, PB12, PBIHC, PB_LEND, PB_EXPNB, MULT, SENS, medI, stat, r1, r2, p05, half, fyOf, pxAt, pbRow };
if (require.main === module) {
  console.log('HPB', JSON.stringify(HPB), 'house fmPb', fmPb.median, 'IHC', JSON.stringify(HPB_IHC), '12m', r2(HPB12.med), 'pre', r2(HPB_PRE.med), 'last', sPb.slice(-3).map(x => [x[0], r2(x[1])]));
  console.log('byFy', JSON.stringify(byFy.map(x => [x[0], r2(x[1]), x[2]])), 'fmPe', JSON.stringify(fmPe));
  console.log('PB5', r2(PB5.f), PB5.rows.map(r => [r.s, r2(r.cur), r2(r.med), r1(r.move), r.n]).join(' | '), '\nOWN5', r2(OWN5.cur), r2(OWN5.med), r1(OWN5.move), 'OWNIHC', r2(OWNIHC.med), r1(OWNIHC.move));
  console.log('PB12', r2(PB12.f), 'PBIHC', r2(PBIHC.f), PBIHC.rows.map(r => [r.s, r1(r.move)]).join(' | '), 'LEND', r2(PB_LEND.f), 'exPNB', r2(PB_EXPNB.f));
  console.log('MULT', JSON.stringify(MULT), 'PE5', r2(PE5.f), PE5.rows.map(r => [r.s, r1(r.cur), r1(r.med), r1(r.move)]).join(' | '), 'PEM', JSON.stringify(PEM)); SENS.forEach(s => console.log(' ', r2(s.med), r2(s.f), '->', s.m, s.k));
}
