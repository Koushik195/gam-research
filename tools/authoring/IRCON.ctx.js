// Ircon International (IRCON) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED data
// (the basis of data/raw/IRCON/screener.json, which TITAGARH, RAILTEL and RVNL read as a peer; not switched). PL Capital, the one
// broker with a disclosed method, forecasts the standalone company and adds subsidiaries and joint ventures at book; we forecast
// the group, because the subsidiaries' project debt and losses belong to the shareholder, and show PL's method as a cross-check.
// PEER SET (base): the railway PSUs, the set settled in TITAGARH.ctx.js, RAILTEL.ctx.js and RVNL.ctx.js: RITES, CONCOR, RVNL,
// RAILTEL. IRCON itself is left out (a company cannot be its own sector); RVNL, published 18-Dec, stays in. IRCTC is left out as
// in RAILTEL.ctx.js and RVNL.ctx.js (Screener's P/E series is not usable before May-2024; sensitivity row). IRFC is a lender.
// The construction set of NCC.ctx.js as NBCC.ctx.js used it (LT, KPIL, HGINFRA, AHLUCONT, NCC) is the other reading of what
// Ircon is, and is shown as a sensitivity row; NCC.ctx.js left IRCON and RVNL out of that set as railway PSUs.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c, rule as written): forwardMedian('IRCON', M) = median one-year-forward P/E from Apr-2021
// to 30-Sep-2026 on the house grid (every 5th weekly close), realised EPS for past years and our estimates for FY27-29E.
// Trough rule: FY27E EPS is below half of FY24's Rs9.88 (the highest of the previous three years), so dates whose forward year
// is FY27 (Apr-2025 to Mar-2026) are left out by the function. No turnaround rule: EPS was never near zero (Rs4.16-9.88).
// REGIME BREAK (1-Dec decision): the stock re-rated from about 5x to 20-50x forward earnings in 2023-24 (the PSU re-rating; break
// date Jul-2023 as in RAILTEL.ctx.js and RVNL.ctx.js). The series is two clusters, so the median sits at the low end of the
// upper cluster and moves with the grid. We publish on the rule as written and show the post-break window, the pre-break window,
// all weekly closes, the shifted grids and the no-trough-exclusion median as flagged sensitivity rows.
// BEAR MULTIPLE: RVNL's convention (the lowest trailing P/E among the railway PSUs) cannot be used: Ircon IS the lowest. We use
// the construction set's median trailing P/E today (NBCC's convention): Ircon valued as an ordinary contractor.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const RAIL = ['RITES', 'CONCOR', 'RVNL', 'RAILTEL'], CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'], EXTRA = ['IRCTC'], BASE = RAIL;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IRCON', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRCON.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'IRCON', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-07-01', W24 = '2024-04-01', R12 = '2025-10-01', W26 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy), qq = k => SQ.find(x => x.q === k);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E

// 1) Revenue build by type must sum to model revenue; other-income parts must sum to the model's other income
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines;
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`IRCON businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2 || Math.abs(blSum('FY25') - A.sales[b - 1]) > 2) throw new Error('IRCON FY25/FY26 business lines');
const OIP = AS.otherIncomeParts;
YRS.forEach((_, i) => { if (Math.abs(OIP.proper[i] + OIP.jvShare[i] - F.otherIncome[i]) > 0.5) throw new Error(`IRCON other income parts ${i}`); });
const saMargin = [4.3, 4.4, 4.5], saEbitda = YRS.map((y, i) => BL[y].contract * saMargin[i] / 100), subsEbitda = YRS.map((_, i) => F.ebitda[i] - saEbitda[i]); // standalone core EBITDA and the rest (assumptions._marginWhy)
const TRE0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0); // engine net treasury at Mar-26 (negative = net debt)
const netOther = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]); // other income less finance costs
const netOtherA = i => A.otherIncome[i] - A.interest[i];
const ttm = k => M.quarterly[k].slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E. FM = the house function (rule as written). The same series is rebuilt here on all weekly
//    closes and on the four other 5-week grids, to show how far the median moves with the sampling.
const FM = forwardMedian('IRCON', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const isTrough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(epsBy[fy] > 0) || (pk > 0 && epsBy[fy] < 0.5 * pk); };
const troughLine = fy => 0.5 * Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const series = (pts, keepTrough) => pts.map(([d, p]) => [d, epsBy[fyOf(d)] > 0 && (keepTrough || !isTrough(fyOf(d))) ? Math.round(p / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const gridAt = k => weekly.filter((_, i) => i % 5 === k);
const fwd = series(gridAt(0)), fwdW = series(weekly), fwdAll = series(gridAt(0), true);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base
if (Math.abs(OWN.med - FM.median) > 0.01) throw new Error(`IRCON own median ${OWN.med} vs forwardMedian ${FM.median}; troughs ${FM.troughYears}`);
if (FM.troughYears.join() !== 'FY27') console.warn('IRCON trough years now', FM.troughYears);
const GRIDS = [1, 2, 3, 4].map(k => stat(series(gridAt(k)), FROM).med); // the other four 5-week grids
const OWNW = stat(fwdW, FROM), OWNALL = stat(fwdAll, FROM), OWNPOST = stat(fwd, BREAK), OWNPRE = stat(fwd, FROM, '2023-06-30'), OWN24 = stat(fwd, W24), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const nLow = fwd.filter(x => x[1] < 10).length, nHigh = fwd.filter(x => x[1] >= 10).length;
const byFY = fy => stat(series(weekly, true), `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy (troughs kept, for the table)
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = ttm('eps'), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, OIP, saMargin, saEbitda, subsEbitda, TRE0, netOther, netOtherA, ttm, FM, fyOf, epsBy, isTrough, troughLine, weekly, fwd, fwdW, fwdAll, stat, OWN, GRIDS, OWNW, OWNALL, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, nLow, nHigh, byFY,
  fwdNow, sepNow, fwd27, trailEps, trailPe, RAIL, CONS, EXTRA, BASE, peersAsOf, fs, path };
Object.assign(module.exports, require('./IRCON.ctx1')(module.exports));
Object.assign(module.exports, require('./IRCON.ctx2')(module.exports));
