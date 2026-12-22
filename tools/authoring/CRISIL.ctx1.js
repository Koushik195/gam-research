// CRISIL context, part 1 (loaded through CRISIL.ctx.js, which carries the peer-set note): research JSONs, the built model, the
// segment-build check, and the stock's own forward multiples since Apr-2021. Part 2 (CRISIL.ctx2.js): peers, derivation, rating.
//
// CHOICES MADE BEFORE COMPUTING ANY RESULT
// METHOD: P/E on Sep-28E EPS (0.25 x CY27E + 0.75 x CY28E), the street's method (Kotak, the one broker with a readable method:
// ~30x one-year-forward EPS, Jun-28E in Jul-2026, Mar-28E in Jan-2026). EV/EBITDA and DCF are cross-checks.
// WINDOW: own one-year-forward P/E since 1-Apr-2021 from forwardMedian (house function; for December companies the forward
// year is the next full calendar year). Trough years: none expected (EPS rose every year CY20-25); the function reports them.
// ONE-OFFS: none. Screener tags mutual-fund gains as "exceptional" (Rs57-63 cr in CY21, CY24, CY25); Crisil reports no
// exceptional items and the gains recur every year on its debt-fund book, so reported EPS is the base.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const SYM = 'CRISIL';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const shortDate = d => { if (!d) return 'undated'; const [y, m, dd] = d.split('-'); return dd ? `${+dd}-${MON[+m - 1]}-${y.slice(2)}` : `${MON[+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, H = SG.h1, ann = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, YRS = F.years, yi = y => YRS.indexOf(y);
const sep = a => 0.25 * a[yi('CY27E')] + 0.75 * a[yi('CY28E')];
const median = a => { const v = a.slice().sort((x, y) => x - y), k = v.length; return k % 2 ? v[(k - 1) / 2] : (v[k / 2 - 1] + v[k / 2]) / 2; };
const stat = arr => { const v = arr.slice().sort((a, c) => a - c); return { med: median(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const half = v => Math.round(v * 2) / 2;

// 1) Segment build: H1 CY26 actual + H2 growth, then segment growth; must equal the model's revenue within 0.5%
const SB = AS.segmentBuild, rat = [], ras = [];
YRS.forEach((y, i) => {
  if (i === 0) { rat.push(SB.h1Cy26.rat + SB.h2Cy25.rat * (1 + SB.h2GrowthCy26.rat / 100)); ras.push(SB.h1Cy26.ras + SB.h2Cy25.ras * (1 + SB.h2GrowthCy26.ras / 100)); }
  else { rat.push(rat[i - 1] * (1 + SB.ratGrowth[i] / 100)); ras.push(ras[i - 1] * (1 + SB.rasGrowth[i] / 100)); }
  const rev = rat[i] + ras[i] - SB.interSeg;
  if (Math.abs(rev / F.sales[i] - 1) > 0.005) throw new Error(`${SYM} segment build ${y}: ${n0(rev)} vs model ${n0(F.sales[i])}`);
});

// 2) Price and model outputs
const price = M.price.last, sh = F.shares, mcap = price * sh;
if (M.price.lastDate !== ASOF) throw new Error(`${SYM}: as-of close not applied (${M.price.lastDate})`);
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const t = 1 - AS.taxRate[1] / 100;
const epsSep28 = sep(F.eps), ebitdaSep28 = sep(F.ebitda), netSep28 = sep(F.treasury), salesSep28 = sep(F.sales);

// 3) Own one-year-forward history. Base median: forwardMedian (every 5th weekly point, house rule). For the chart, sub-windows
//    and EV/EBITDA we use every weekly close. Forward = next full calendar year (actual EPS to CY25, ours after). EV = price x
//    current shares less (cash + investments - lease liabilities) at the latest December year-end public on that date (the
//    annual results come out in mid-February).
const FM = forwardMedian(SYM, M);
const fyOf = d => +d.slice(0, 4) + 1;
const epsBy = {}, ebBy = {};
A.labels.forEach((l, i) => { const y = 2000 + +l.slice(2, 4); epsBy[y] = A.eps[i]; ebBy[y] = A.ebitda[i]; });
YRS.forEach((y, i) => { const k = 2000 + +y.slice(2, 4); epsBy[k] = F.eps[i]; ebBy[k] = F.ebitda[i]; });
const trAt = d => { const y = +d.slice(0, 4) - (d.slice(5) < '02-20' ? 2 : 1); const i = A.labels.indexOf(`CY${String(y).slice(2)}`); const k = i >= 0 ? i : 0; return (A.cash[k] || 0) + A.investments[k] - (A.borrowings[k] || 0); };
const series = M.price.series.filter(([d]) => d >= FROM && d <= ASOF);
const all = series.map(([d, p]) => { const fy = fyOf(d); return { d, p, fy, pe: p / epsBy[fy], ev: (p * sh - trAt(d)) / ebBy[fy] }; });
const win = (a, z = ASOF) => all.filter(x => x.d >= a && x.d <= z);
const HPEw = stat(all.map(x => x.pe)), HPE23 = stat(win(W23).map(x => x.pe)), HPE12 = stat(win(L12).map(x => x.pe)), HEV = stat(all.map(x => x.ev));
const fm5 = FM.series.map(x => x[1]).sort((a, c) => a - c);
const HPE = { med: FM.median, p25: fm5[Math.floor(fm5.length * 0.25)], p75: fm5[Math.floor(fm5.length * 0.75)], min: fm5[0], max: fm5.at(-1), n: fm5.length };
const yearMed = {}; [2021, 2022, 2023, 2024, 2025, 2026].forEach(y => { yearMed[y] = stat(all.filter(x => +x.d.slice(0, 4) === y).map(x => x.pe)).med; });
const now = all.at(-1), peNow = now.pe, evNow = now.ev, peSep = price / epsSep28;
const fwdPeChart = all.map(x => [x.d, Math.round(x.pe * 10) / 10]);
const QE = M.quarterly, qi = QE.labels.indexOf('Q2CY26');
const ttmEps = QE.eps.slice(qi - 3, qi + 1).reduce((s, v) => s + v, 0), trailingPe = price / ttmEps; // Q3CY25-Q2CY26 (frozen TTM)

module.exports = { SYM, ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, L12, n0, n1, n2, pc, pc1, shortDate, SA, SQ, H, ann, b, YRS, yi, sep, median, stat, half,
  rat, ras, price, sh, mcap, BM, mv, t, epsSep28, ebitdaSep28, netSep28, salesSep28, FM, fyOf, epsBy, ebBy, all, win, HPE, HPEw, HPE23, HPE12, HEV, yearMed, now, peNow, evNow, peSep, fwdPeChart, ttmEps, trailingPe };
Object.assign(module.exports, require('./CRISIL.ctx2')(module.exports));
