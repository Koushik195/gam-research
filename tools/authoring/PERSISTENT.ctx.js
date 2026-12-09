// PERSISTENT (Persistent Systems) initiation: shared context for the Part B files. Loads the research JSONs and the
// built model, checks the USD revenue build and the other-income build against the model, and computes the valuation
// inputs once: forward P/E over five years (from Apr-2021) on reported EPS and on EPS before the FY26 Labour Codes
// charge, the post-re-rating window (from Oct-2021) as the regime check, forward EV/EBITDA. Sector factor, multiples,
// sensitivities, Nagarro pro-forma and street aggregates are in PERSISTENT.ctx2.js. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PERSISTENT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json'), NG = rd('nagarro.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PERSISTENT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PERSISTENT', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', W5 = '2021-09-30', POST = '2021-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const pct = (arr, p) => { const s = [...arr].sort((x, y) => x - y); return s[Math.floor(s.length * p)]; };
const medI = a => { const s = [...a].sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const r1 = x => Math.round(x * 10) / 10;
const SRC = 'Persistent fact sheets, earnings calls and annual reports; GAM Research';
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), Q1 = C.q1fy27, FY26 = C.fy26, EX = C.exceptionalItems;
const SEGS = ['bfsi', 'hls', 'sw'];
const SN = { bfsi: 'BFSI', hls: 'Healthcare & Life Sciences', sw: 'Software, Hi-Tech & Emerging' };
const OIP = FY26.otherIncomeParts, cr = m => m / 10; // Rs million -> Rs crore

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * F.shares;
const eps = F.pat.map(p => p / F.shares), sep = a => (a[1] + a[2]) / 2;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), BMV = BM.map(m => m.value);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = EX.profitExExc.FY26 / A.shares[b];
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100, epsCagr5 = (Math.pow(EX.profitExExc.FY26 / EX.profitExExc.FY21, 1 / 5) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const netCash0 = (A.cash[b] || 0) + (A.investments[b] || 0) + (AS.otherTreasury?.base || 0) - (A.borrowings[b] || 0);

// USD build: FY26 mix x growth x INR/USD must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let lv = Object.fromEntries(SEGS.map(k => [k, UB.baseUsdM * UB.mixPct[k] / 100])); return [0, 1, 2].map(i => { lv = Object.fromEntries(SEGS.map(k => [k, lv[k] * (1 + UB.growthPct[k][i] / 100)])); const tot = SEGS.reduce((s, k) => s + lv[k], 0); return { ...lv, tot, inr: tot * UB.inrPerUsd[i] / 10 }; }); })();
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : UB.baseUsdM) - 1) * 100);
const fxGrowth = UB.inrPerUsd.map((x, i) => (x / (i ? UB.inrPerUsd[i - 1] : UB.inrPerUsdFy26) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`PERSISTENT USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr (${(gap * 100).toFixed(2)}%)`); });

// Other-income build (sourced parts; see assumptions.json _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { fx: [-105, 0, 0], q1Credits: [29, 0, 0], misc: [14, 14, 14] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = OI_PARTS.fx[i] + OI_PARTS.q1Credits[i] + OI_PARTS.misc[i]; return { open, tre, nonT, total: tre + nonT }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`PERSISTENT non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`PERSISTENT other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const q1Run = TY[0] / 100 * netCash0 / 4, q1Credit = 71 - q1Run - OI_PARTS.misc[0] / 4; // Screener Q1FY27 other income Rs71 cr
if (Math.abs(q1Credit - OI_PARTS.q1Credits[0]) > 1) throw new Error(`PERSISTENT Q1 one-off credit ${n1(q1Credit)} vs parts ${OI_PARTS.q1Credits[0]}`);
const invIncFy26 = cr(OIP.interestDepositsRsM + OIP.interestOthersRsM + OIP.fvtplGainRsM);
const miscFy26 = cr(OIP.ppeGainRsM + OIP.provWrittenBackRsM + OIP.miscRsM - OIP.earnoutGainInMiscRsM);

// Forward P/E: house forwardMedian over five years (from Apr-2021; base) and from Oct-2021 (regime check); our
// variant on EPS before the FY26 Labour Codes charge (the only material exceptional item; forecasts carry none)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const FM5 = forwardMedian('PERSISTENT', M), FMP = forwardMedian('PERSISTENT', M, { from: POST });
const adj = ser => ser.map(([d, pe]) => [d, fyOf(d) === 2026 ? pe * EPS26 / EPS26ADJ : pe]);
const stat = v => ({ med: pct(v, 0.5), p25: pct(v, 0.25), p75: pct(v, 0.75), min: Math.min(...v), max: Math.max(...v), n: v.length });
const F5A = stat(adj(FM5.series).map(x => x[1])), F5R = stat(FM5.series.map(x => x[1])), FPA = stat(adj(FMP.series).map(x => x[1]));
const fwdAdj = adj(forwardSeries('PERSISTENT', M, 'eps').filter(x => x[0] >= '2019-04-01'));
const byFy = Object.entries(adj(FM5.series).reduce((o, [d, v]) => { const k = `FY${String(fyOf(d) - 1).slice(2)}`; (o[k] ||= []).push(v); return o; }, {})).map(([k, v]) => [k, pct(v, 0.5), v.length]);
const fwdNow = price / eps[1], peFY27 = price / eps[0], peSep = price / epsSep28;
const preRerate = stat(fwdAdj.filter(x => x[0] >= '2019-04-01' && x[0] < '2020-10-01').map(x => x[1]));

// Forward EV/EBITDA (EV at the weekly close with net cash at the latest March published by end-May / next FY EBITDA)
const sh = F.shares, ebBy = {}, ndBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); ebBy[y] = A.ebitda[i]; ndBy[y] = (A.borrowings[i] || 0) - (A.cash[i] || 0) - (A.investments[i] || 0); });
F.years.forEach((y, i) => (ebBy[2000 + +y.slice(2, 4)] = F.ebitda[i]));
const ndAt = d => { let y = +d.slice(0, 4); if (d < `${y}-05-31`) y -= 1; return ndBy[y]; };
const pxAll = S.charts.price.Price.filter(([d]) => d <= ASOF); if (pxAll.at(-1)[0] < ASOF) pxAll.push([ASOF, price]);
const s5dates = new Set(forwardSeries('PERSISTENT', M, 'eps').map(x => x[0])), px5 = pxAll.filter(([d]) => s5dates.has(d));
const evSer = from => px5.filter(([d]) => d >= from).map(([d, p]) => [d, Math.round((p * sh + ndAt(d)) / ebBy[fyOf(d)] * 10) / 10]);
const FEV5 = { ...stat(evSer('2021-04-01').map(x => x[1])), now: (mcap + ndBy[2026]) / F.ebitda[1] };

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, NG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, W5, POST, n0, n1, pc, pc1, rup, half, pct, medI, r1, SRC, shortDate,
  SA, SQ, QL, yr, A26, A25, A24, Q1, FY26, EX, SEGS, SN, OIP, cr, price, b, mcap, eps, sep, BM, mv, BMV, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26ADJ, epsCagrFwd, epsCagr5, ebitM, netCash0, UB, usd, usdGrowth, fxGrowth, OI_PARTS, OI_BUILD, q1Run, invIncFy26, miscFy26,
  fyOf, FM5, FMP, F5A, F5R, FPA, fwdAdj, byFy, fwdNow, peFY27, peSep, preRerate, FEV5, peersAsOf, buyAt, sellAt, ratingFor };
