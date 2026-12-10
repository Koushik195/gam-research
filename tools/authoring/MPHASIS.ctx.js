// MPHASIS (Mphasis) initiation: shared context for the Part B files. Loads the research JSONs and the built model,
// checks the USD revenue build (by vertical, gross rate plus hedge results) and the other-income build against the
// model, and computes the valuation inputs once: forward P/E over five years (from Apr-2021) on reported EPS and on EPS
// before the FY26 Labour Codes charge, the windows since Blackstone's two sell-downs (Jun-2024, Nov-2025) as ownership
// sensitivities, and forward EV/EBITDA. Sector factor, multiples, sensitivities, peers and street aggregates are in
// MPHASIS.ctx2.js. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MPHASIS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MPHASIS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'MPHASIS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', W5 = '2021-09-30', BS1 = '2024-06-10', BS2 = '2025-11-18';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const r1 = x => Math.round(x * 10) / 10;
const SRC = 'Mphasis results, investor decks, earnings calls and annual report; GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), Q1 = C.q1fy27, FY26 = C.fy26, EX = C.exceptionalItems, BX = C.blackstone;
const VERT = ['bfs', 'ins', 'tmt', 'log', 'oth'];
const VN = { bfs: 'Banking & Financial Services', ins: 'Insurance', tmt: 'Technology, Media & Telecom', log: 'Logistics & Transportation', oth: 'Others (healthcare, retail)' };
const OIP = FY26.otherIncomeParts, cr = m => m / 10; // Rs million -> Rs crore

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.pat.map(p => p / F.shares), sep = a => (a[1] + a[2]) / 2;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), BMV = BM.map(m => m.value);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = EX.profitPreExcFY26 / (A.pat[b] / A.eps[b]);
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100, epsCagr5 = (Math.pow(EX.profitPreExcFY26 / A.pat[b - 5], 1 / 5) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0;
const netCash0 = grossCash0 + (AS.otherTreasury?.base || 0) - debt0;

// USD build: FY26 vertical levels x growth, x gross INR/USD, plus hedge results, must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let lv = { ...UB.baseUsdM }; return [0, 1, 2].map(i => { lv = Object.fromEntries(VERT.map(k => [k, lv[k] * (1 + UB.growthPct[k][i] / 100)])); const tot = VERT.reduce((s, k) => s + lv[k], 0); return { ...lv, tot, inr: tot * UB.inrPerUsdGross[i] / 10 + UB.hedgeCr[i] }; }); })();
const baseUsd = VERT.reduce((s, k) => s + UB.baseUsdM[k], 0);
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : baseUsd) - 1) * 100);
const fxGrowth = UB.inrPerUsdGross.map((x, i) => (x / (i ? UB.inrPerUsdGross[i - 1] : UB.inrPerUsdGrossFy26) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`MPHASIS USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr (${(gap * 100).toFixed(2)}%)`); });

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { addBack: [136, 136, 136], otherInterest: [60, 60, 60], taxRefund: [10, 10, 10], q1Fx: [19, 0, 0], misc: [3, 3, 3] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`MPHASIS non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`MPHASIS other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
if (Math.abs(OI_PARTS.addBack[0] - TY[0] / 100 * debt0) > 1) throw new Error(`MPHASIS add-back ${OI_PARTS.addBack[0]} vs ${n1(TY[0] / 100 * debt0)}`);
const q1Run = TY[0] / 100 * grossCash0 / 4 + OI_PARTS.otherInterest[0] / 4 + OI_PARTS.taxRefund[0] / 4 + OI_PARTS.misc[0] / 4, q1Credit = cr(Q1.otherIncomeRsM) - q1Run;
if (Math.abs(q1Credit - OI_PARTS.q1Fx[0]) > 1) throw new Error(`MPHASIS Q1 FX/other credit ${n1(q1Credit)} vs parts ${OI_PARTS.q1Fx[0]}`);
const treIncFy26 = cr(OIP.interestDepositsRsM + OIP.interestBondsRsM + OIP.fvtplGainRsM);

// Forward P/E: house forwardMedian over five years (base) and since each Blackstone block (ownership sensitivities);
// our variant on EPS before the FY26 Labour Codes charge (the only material exceptional item; forecasts carry none)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM5 = forwardMedian('MPHASIS', M), FMB1 = forwardMedian('MPHASIS', M, { from: BS1 }), FMB2 = forwardMedian('MPHASIS', M, { from: BS2 });
const adj = ser => ser.map(([d, pe]) => [d, fyOf(d) === 2026 ? pe * EPS26 / EPS26ADJ : pe]);
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const F5A = stat(adj(FM5.series).map(x => x[1])), F5R = stat(FM5.series.map(x => x[1])), FB1 = stat(adj(FMB1.series).map(x => x[1])), FB2 = stat(adj(FMB2.series).map(x => x[1]));
const fwdAdj = adj(forwardSeries('MPHASIS', M, 'eps').filter(x => x[0] >= '2019-04-01'));
const byFy = Object.entries(adj(FM5.series).reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 1).slice(2)}`; (o[k] ||= []).push(v); return o; }, {})).map(([k, v]) => [k, pct(v, 0.5), v.length]);
const fwdNow = price / eps[1], peFY27 = price / eps[0], peSep = price / epsSep28;

// Forward EV/EBITDA (EV at the weekly close on that year's share count, net cash at the latest March published by
// end-May / next full-year EBITDA)
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.pat[i] / A.eps[i]; });
F.years.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const yrAt = d => { let y = +d.slice(0, 4); if (d < `${y}-05-31`) y -= 1; return y; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const s5dates = new Set(forwardSeries('MPHASIS', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => s5dates.has(d));
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round((p * (shBy[yrAt(d)] || F.shares) + ndBy[yrAt(d)]) / ebBy[fyOf(d)] * 10) / 10]);
const FEV5 = { ...stat(evSer('2021-04-01').map(x => x[1])), now: (mcap + ndBy[2026]) / F.ebitda[1] };

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W5, BS1, BS2, n0, n1, pc, pc1, rup, half, pct, medI, r1, SRC, shortDate,
  SA, SQ, yr, qq, A26, A25, A24, Q1, FY26, EX, BX, VERT, VN, OIP, cr, price, b, mcap, eps, sep, BM, mv, BMV, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26ADJ, epsCagrFwd, epsCagr5, ebitM, grossCash0, debt0, netCash0, UB, usd, baseUsd, usdGrowth, fxGrowth, TY, OI_PARTS, OI_BUILD, q1Run, q1Credit, treIncFy26,
  fyOf, FM5, FMB1, FMB2, F5A, F5R, FB1, FB2, fwdAdj, byFy, fwdNow, peFY27, peSep, FEV5, ndBy, peersAsOf, buyAt, sellAt, ratingFor };
