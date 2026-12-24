// UTI AMC context, part 1 (loaded through UTIAMC.ctx.js, which carries the peer-set note): research JSONs, the built model, the
// revenue build check, and the stock's own forward multiples since Apr-2021. Part 2 (UTIAMC.ctx2.js): peers, derivation, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS (the AMC set's published treatment; brokers use core EPS + cash, a DCF or core P/E: sensitivities).
// WINDOW: own one-year-forward P/E since 1-Apr-2021 from forwardMedian (house function, reported EPS). Trough test per the house rule
// (forward EPS below half the best of the previous three years). No turnaround. Swings in the series come from treasury income.
// ONE-OFFS: FY26 exceptional items (VRS etc., Rs77 cr after tax per Screener's annual schedule): median recomputed on EPS before them.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'UTIAMC';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const RAW = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25;
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => (a[yi('FY28E')] + a[yi('FY29E')]) / 2;
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// 1) Revenue build: MF AAUM x MF fee yield + PMS + pension + international + alternatives + eliminations = model revenue (0.5%)
const RB = AS.revenueBuild, aaum = [], yld = RB.yieldBps, mfFees = [], build = [];
YRS.forEach((y, i) => {
  aaum.push((i ? aaum[i - 1] : RB.baseFy26.aaumBn) * (1 + RB.aaumGrowthPct[i] / 100));
  mfFees.push(aaum[i] * 100 * yld[i] / 1e4);
  const rev = mfFees[i] + RB.pms[i] + RB.pfl[i] + RB.intl[i] + RB.alt[i] + RB.elim[i]; build.push(rev);
  if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} revenue build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`);
});
const opBps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) / (aaum[i] * 100) * 1e4);

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const coreEps = YRS.map((_, i) => (F.ebitda[i] - F.dep[i] - F.interest[i]) * (1 - AS.taxRate[i] / 100) / sh);
const trPs = YRS.map((_, i) => F.treasury[i] / sh); // investments and cash less leases per share at each March year-end
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury), coreSep28 = sep(coreEps), cashSep28 = netSep28 / sh;

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule; reported EPS). For the chart, the
//    sub-windows, core and EV/EBITDA we use every weekly close. Forward = next full fiscal year (actual EPS to FY26, ours after).
//    Core EPS history = (EBITDA - depreciation - lease interest) x 75% / shares (our arithmetic, Screener basis after the patch).
//    Treasury on a date = cash + investments - leases at the latest March year-end public then (results in late April).
const FM = forwardMedian(SYM, M);
const fyOf = d => { const x = new Date(d); return x.getMonth() >= 3 ? x.getFullYear() + 2 : x.getFullYear() + 1; };
const epsBy = {}, ebBy = {}, coreBy = {};
A.labels.forEach((l, i) => { const fy = 2000 + +l.slice(2, 4); epsBy[fy] = A.eps[i]; ebBy[fy] = A.ebitda[i]; coreBy[fy] = (A.ebitda[i] - A.dep[i] - (A.interest[i] || 0)) * 0.75 / A.shares[i]; });
YRS.forEach((y, i) => { const fy = 2000 + +y.slice(2, 4); epsBy[fy] = F.eps[i]; ebBy[fy] = F.ebitda[i]; coreBy[fy] = coreEps[i]; });
const excAT = -(RAW.schedules['profit-loss']['Net Profit']['Exceptional items AT']['Mar 2026']); // Rs77 cr after tax
const epsX = { ...epsBy, 2026: epsBy[2026] + excAT / A.shares[b] };
const trAt = d => { const y = +d.slice(0, 4) - (d.slice(5) < '04-25' ? 1 : 0); const i = A.labels.indexOf(`FY${String(y).slice(2)}`); return i >= 0 ? (A.cash[i] || 0) + A.investments[i] - (A.borrowings[i] || 0) : (A.cash[0] || 0) + A.investments[0]; };
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d), tps = trAt(d) / sh; return { d, p, fy, pe: p / epsBy[fy], peX: p / epsX[fy], core: p / coreBy[fy], xcore: (p - tps) / coreBy[fy], tps, ev: (p * sh - trAt(d)) / ebBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE24 = stat(win(W24).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe));
const HCORE = stat(all.map(x => x.core)), HXCORE = stat(all.map(x => x.xcore)), HEV = stat(all.map(x => x.ev));
// pre-exceptional median on the same every-5th-week sample as forwardMedian
const fmDates = new Set(FM.series.map(x => x[0]));
const HPEX = stat(all.filter(x => fmDates.has(x.d)).map(x => x.peX));
// Normalised forward EPS = core EPS + 7.5% pre-tax on the opening treasury book, 25% tax. Used ONLY for the spread (bull / bear),
// because the reported series' spread is mostly treasury noise: FY26 EPS carried a Rs148 cr Q4 mark-to-market loss and Rs109 cr of
// exceptional items, so the reported forward P/E reached 43x in FY25 while the price barely moved.
const trBy = {}; A.labels.forEach((l, i) => (trBy[2000 + +l.slice(2, 4)] = (A.cash[i] || 0) + A.investments[i] - (A.borrowings[i] || 0))); YRS.forEach((y, i) => (trBy[2000 + +y.slice(2, 4)] = F.treasury[i]));
const nEpsBy = fy => coreBy[fy] + (trBy[fy - 1] ?? trBy[fy]) * 0.075 * 0.75 / A.shares[b];
const HNORM = stat(all.filter(x => fmDates.has(x.d)).map(x => x.p / nEpsBy(x.fy)));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const byYear = [2021, 2022, 2023, 2024, 2025, 2026].map(y => { const w = win(`${y}-04-01`, `${y + 1}-03-31`); return { fy: `FY${String(y + 1).slice(2)}`, fwd: `FY${String(y + 2).slice(2)}`, px: median(w.map(x => x.p)), eps: epsBy[y + 2], pe: median(w.map(x => x.pe)) }; });
const now = all.at(-1), peNow = now.pe, evNow = now.ev, coreNow = now.core, xcoreNow = now.xcore, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const ttmEps = A.eps[b] + Q1.eps - Q1.epsPrev, trailingPe = price / ttmEps; // FY26 + Q1FY27 - Q1FY26 (Screener quarterly EPS)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, Q1, FY26, FY25, b, YRS, yi, sep, median, stat, half,
  aaum, yld, mfFees, build, opBps, price, sh, mcap, BM, mv, t, coreEps, trPs, epsSep28, ebitdaSep28, netSep28, coreSep28, cashSep28, FM, fyOf, epsBy, epsX, excAT, ebBy, coreBy, all, win, HPE, HPEw, HPE23, HPE24, HPE12, HPEX, HNORM, nEpsBy, HCORE, HXCORE, HEV, byYear, now, peNow, evNow, coreNow, xcoreNow, peSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./UTIAMC.ctx2')(module.exports));
