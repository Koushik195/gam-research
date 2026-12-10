// LTTS (L&T Technology Services) initiation: shared context for the Part B files. Loads the research JSONs and the built
// model, checks the USD revenue build (by segment x realised rate) and the other-income build against the model, and
// computes the valuation inputs once: forward P/E over five years (from Apr-2021) on reported EPS and on EPS before the
// FY26 exceptional items, the window since the Intelliswift deal (3-Jan-2025) and an SWC-inclusive variant as deal
// sensitivities, and forward EV/EBITDA. Sector factor, multiples, sensitivities, peers and street aggregates are in
// LTTS.ctx2.js. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LTTS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LTTS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'LTTS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', W5 = '2021-09-30', DEAL = '2025-01-03';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const r1 = x => Math.round(x * 10) / 10;
const SRC = 'LTTS results, investor releases, earnings calls and annual report; GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26, EX = C.exceptionalItems, SWC = C.swc, ISW = C.intelliswift, HG = C.hedges;
const SEGS = ['mobility', 'sustainability', 'tech'];
const SN = { mobility: 'Mobility', sustainability: 'Sustainability', tech: 'Tech' };
const OIP = FY26.otherIncomeParts, cr = m => m / 10; // Rs million -> Rs crore

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.pat.map(p => p / F.shares);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), BMV = BM.map(m => m.value);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], SH26 = A.pat[b] / A.eps[b], EPS26ADJ = EX.profitPreExcFY26 / SH26, SWC_EPS = SWC.discontinuedProfitFY26Cr / SH26;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100, epsCagr5 = (Math.pow(A.eps[b] / A.eps[b - 5], 1 / 5) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0;
const netCash0 = grossCash0 + (AS.otherTreasury?.base || 0) - debt0;

// USD build: FY26 segment levels x growth x realised INR/USD must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let lv = { ...UB.baseUsdM }; return [0, 1, 2].map(i => { lv = Object.fromEntries(SEGS.map(k => [k, lv[k] * (1 + UB.growthPct[k][i] / 100)])); const tot = SEGS.reduce((s, k) => s + lv[k], 0); return { ...lv, tot, inr: tot * UB.inrPerUsd[i] / 10 }; }); })();
const baseUsd = SEGS.reduce((s, k) => s + UB.baseUsdM[k], 0);
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : baseUsd) - 1) * 100);
const fxGrowth = UB.inrPerUsd.map((x, i) => (x / (i ? UB.inrPerUsd[i - 1] : UB.inrPerUsdFy26) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`LTTS USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr (${(gap * 100).toFixed(2)}%)`); });

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { addBack: [26, 26, 26], swcTiming: [-8, 0, 0], fxHedge: [-125, -45, 0], misc: [85, 85, 85] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`LTTS non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`LTTS other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
if (Math.abs(OI_PARTS.addBack[0] - TY[0] / 100 * debt0) > 1) throw new Error(`LTTS add-back ${OI_PARTS.addBack[0]} vs ${n1(TY[0] / 100 * debt0)}`);
if (Math.abs(-OI_PARTS.swcTiming[0] - TY[0] / 100 * AS.otherTreasury.base * 5 / 12) > 1) throw new Error('LTTS SWC timing part off');
const q1Tre = cr(Q1.oiInvestmentsRsM), q1TreYield = q1Tre * 4 / ((FY26.cashAndInvestmentsCr + Q1.cashAndInvestmentsCr) / 2) * 100;
if (Math.abs(q1TreYield - TY[0]) > 0.15) throw new Error(`LTTS Q1 treasury yield ${n1(q1TreYield)} vs ${TY[0]}`);
const treIncFy26 = cr(FY26.companyOiSplit.investmentsRsM);

// Forward P/E: house forwardMedian over five years (base) and since the Intelliswift deal (sensitivity); our variant
// on EPS before the FY26 exceptional items (the only material ones in the window; forecasts carry none)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM5 = forwardMedian('LTTS', M), FMD = forwardMedian('LTTS', M, { from: DEAL });
const adj = ser => ser.map(([d, pe]) => [d, fyOf(d) === 2026 ? pe * EPS26 / EPS26ADJ : pe]);
const swcIn = ser => ser.map(([d, pe]) => [d, fyOf(d) === 2027 ? pe * eps[0] / (eps[0] + SWC_EPS) : pe]);
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const F5A = stat(adj(FM5.series).map(x => x[1])), F5R = stat(FM5.series.map(x => x[1])), FDA = stat(adj(FMD.series).map(x => x[1])), F5S = stat(swcIn(adj(FM5.series)).map(x => x[1]));
const fwdAdj = adj(forwardSeries('LTTS', M, 'eps').filter(x => x[0] >= '2019-04-01'));
const byFy = Object.entries(adj(FM5.series).reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 1).slice(2)}`; (o[k] ||= []).push(v); return o; }, {})).map(([k, v]) => [k, pct(v, 0.5), v.length]);
const fwdNow = price / eps[1], peFY27 = price / eps[0], peSep = price / epsSep28;
const epsHist = A.labels.map((l, i) => [l, A.eps[i]]).filter(([l]) => +l.slice(2) >= 18);

// Forward EV/EBITDA (EV at the weekly close on that year's share count, net cash at the latest March published by
// end-May / next full-year EBITDA)
const ebBy = {}, ndBy = {}, shBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); shBy[y] = A.pat[i] / A.eps[i]; });
F.years.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const yrAt = d => { let y = +d.slice(0, 4); if (d < `${y}-05-31`) y -= 1; return y; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const s5dates = new Set(forwardSeries('LTTS', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => s5dates.has(d));
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round((p * (shBy[yrAt(d)] || F.shares) + ndBy[yrAt(d)]) / ebBy[fyOf(d)] * 10) / 10]);
const FEV5 = { ...stat(evSer('2021-04-01').map(x => x[1])), now: (mcap + ndBy[2026]) / F.ebitda[1] };

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W5, DEAL, n0, n1, pc, pc1, rup, half, pct, medI, r1, SRC, shortDate,
  SA, SQ, yr, qq, A26, A25, Q1, FY26, EX, SWC, ISW, HG, SEGS, SN, OIP, cr, price, b, mcap, eps, BM, mv, BMV, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, SH26, EPS26ADJ, SWC_EPS, epsCagrFwd, epsCagr5, ebitM, grossCash0, debt0, netCash0, UB, usd, baseUsd, usdGrowth, fxGrowth, TY, OI_PARTS, OI_BUILD, q1Tre, q1TreYield, treIncFy26,
  fyOf, FM5, FMD, F5A, F5R, FDA, F5S, fwdAdj, byFy, fwdNow, peFY27, peSep, epsHist, FEV5, ndBy, peersAsOf, buyAt, sellAt, ratingFor };
