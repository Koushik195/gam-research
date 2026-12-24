// CAMS context, part 1 (loaded through CAMS.ctx.js, which carries the peer-set note): research JSONs, the built model, the revenue
// build check, and the stock's own forward multiples since Apr-2021. Part 2 (CAMS.ctx2.js): peers, derivation, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS, the street's method (MOSL 36x FY28E, 4-Aug-2026; Nuvama 35x FY28E EV/NOPLAT, an earnings multiple
// on operating profit, 6-May-2026; Emkay values on DCF but quotes ~34x FY28E, 5-Aug-2026; Geojit and Axis Capital do not disclose
// a method in what we could read). EV/EBITDA and DCF are cross-checks.
// WINDOW: own one-year-forward P/E since 1-Apr-2021 from forwardMedian (house function). CAMS listed on 1-Oct-2020, so the
// six IPO months are already outside the window. Trough years: none expected (EPS FY21-26 never fell below half of a prior
// three-year high); the function reports them. Turnaround: no (EPS never near zero).
// ONE-OFFS: none material (no exceptional items in FY21-26; FY26 labour-code charge Rs1.1 cr). Reported EPS is the base.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'CAMS';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// 1) Revenue build: asset-based (AAUM x yield) + non-asset MF + non-MF must equal the model's revenue (within 0.5%)
const RB = AS.revenueBuild, aaum = [], assetRev = [], nonMf = [], yld = RB.yieldBps, nonAsset = RB.nonAssetRev;
YRS.forEach((y, i) => {
  aaum.push((i ? aaum[i - 1] : RB.baseFy26.aaumTn) * (1 + RB.aaumGrowthPct[i] / 100));
  assetRev.push(aaum[i] * 1e5 * yld[i] / 1e4);
  nonMf.push((i ? nonMf[i - 1] : RB.baseFy26.nonMfRev) * (1 + RB.nonMfGrowthPct[i] / 100));
  const rev = assetRev[i] + nonAsset[i] + nonMf[i];
  if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`);
});

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury);

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule). For the chart, the
//    sub-windows and EV/EBITDA we use every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after).
//    EV = market value (price x current shares; Screener prices are split-adjusted) - (cash + investments - lease liabilities)
//    at the latest March year-end public on that date (results in early May).
const FM = forwardMedian(SYM, M);
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, ebBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; ebBy[fy] = A.ebitda[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; });
const trAt = d => { const y = +d.slice(0, 4) - (d.slice(5) < '05-08' ? 1 : 0); const i = A.labels.indexOf(`FY${String(y).slice(2)}`); const k = i >= 0 ? i : 0; return (A.cash[k] || 0) + A.investments[k] - (A.borrowings[k] || 0); };
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh - trAt(d)) / ebBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HPEpre = stat(win(FROM, '2023-03-31').map(x => x.pe)), HEV = stat(all.map(x => x.ev));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (reported basic EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, ann, b, YRS, yi, sep, median, stat, half,
  aaum, assetRev, nonMf, nonAsset, yld, price, sh, mcap, BM, mv, t, epsSep28, ebitdaSep28, netSep28, FM, fyOf, epsBy, ebBy, all, win, HPE, HPEw, HPE23, HPE24, HPE12, HPEpre, HEV, now, peNow, evNow, peSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./CAMS.ctx2')(module.exports));
