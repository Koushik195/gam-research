// Rail Vikas Nigam (RVNL) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED data
// (the basis the company reports and PL Capital forecasts on; subsidiaries are 2-3% of revenue).
// PEER SET (base): the railway PSUs, the set settled in TITAGARH.ctx.js and RAILTEL.ctx.js and the Nifty India Railways PSU
// index RVNL belongs to: RITES, CONCOR, IRCON, RAILTEL. RVNL itself is left out (a company cannot be its own sector). IRCTC is
// left out as in RAILTEL.ctx.js (Screener's P/E series is not usable before May-2024; shown as a sensitivity row). IRFC is a lender (P/B).
// The construction set of NCC.ctx.js (LT, KPIL, HGINFRA, AHLUCONT) is the other reading of what RVNL is (a contractor), and is
// shown as a sensitivity row; NCC.ctx.js itself left RVNL and IRCON out of that set as railway PSUs. To switch, change BASE.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c, rule as written): forwardMedian('RVNL', M) = median one-year-forward P/E from Apr-2021
// to 30-Sep-2026 on the house grid (every 5th weekly close), realised EPS for past years and our estimates for FY27-29E.
// Trough rule year by year: forward years in the window are FY23 (Rs6.44), FY24 (7.44), FY25 (6.13), FY26 (4.20), FY27E, FY28E.
// None is a loss or below half the highest EPS of the previous three years: FY26's Rs4.20 and FY27E are measured against
// Rs3.72 (half of FY24's Rs7.44), a narrow pass, so nothing is left out. No turnaround rule (EPS never near zero).
// REGIME BREAK (1-Dec decision): the stock re-rated from about 5x to 60-140x forward earnings in 2023-24 (the PSU re-rating;
// break date Jul-2023 as in RAILTEL.ctx.js). The series is two clusters with almost nothing between, so the median falls in
// the gap and moves a lot with the grid. We publish on the rule as written and show the post-break window, the pre-break
// window, all weekly closes and the shifted grids as flagged sensitivity rows.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const RAIL = ['RITES', 'CONCOR', 'IRCON', 'RAILTEL'], CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT'], EXTRA = ['IRCTC'], BASE = RAIL;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RVNL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RVNL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'RVNL', 'screener.json'), 'utf8'));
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

// 1) Revenue build by type of work must sum to model revenue; other income must reconcile to the model's
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines;
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`RVNL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('RVNL FY26 business lines');
const bidShare = y => BL[y].bid / (BL[y].bid + BL[y].nomination) * 100;
const TRE0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0); // engine net treasury at Mar-26
const treStart = [TRE0, F.treasury[0], F.treasury[1]]; // opening treasury of each forecast year (the engine applies the yield to it)
const oiTreasury = YRS.map((_, i) => F.otherIncome[i] - AS.otherIncome[i]); // the part the engine earns on treasury (deposits + JV share)
const morRecovery = AS.interest.map(v => v - 15); // IRFC interest, recovered from the Ministry of Railways
const netOther = YRS.map((_, i) => F.otherIncome[i] - F.interest[i]); // other income less finance costs
const ttm = k => M.quarterly[k].slice(-4).reduce((s, x) => s + x, 0);

// 2) Own one-year-forward P/E. FM = the house function (rule as written). The same series is rebuilt here on all weekly
//    closes and on the four other 5-week grids, to show how far the median moves with the sampling.
const FM = forwardMedian('RVNL', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const isTrough = fy => { const prev = [epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(epsBy[fy] > 0) || (pk > 0 && epsBy[fy] < 0.5 * pk); };
const troughLine = fy => 0.5 * Math.max(epsBy[fy - 1], epsBy[fy - 2], epsBy[fy - 3]);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const series = pts => pts.map(([d, p]) => [d, epsBy[fyOf(d)] > 0 && !isTrough(fyOf(d)) ? Math.round(p / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const gridAt = k => weekly.filter((_, i) => i % 5 === k);
const fwd = series(gridAt(0)), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base
if (Math.abs(OWN.med - FM.median) > 0.01 || FM.troughYears.length) throw new Error(`RVNL own median ${OWN.med} vs forwardMedian ${FM.median}; troughs ${FM.troughYears}`);
const GRIDS = [1, 2, 3, 4].map(k => stat(series(gridAt(k)), FROM).med); // the other four 5-week grids
const OWNW = stat(fwdW, FROM), OWNPOST = stat(fwd, BREAK), OWNPRE = stat(fwd, FROM, '2023-06-30'), OWN24 = stat(fwd, W24), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const gapLo = Math.max(...fwd.map(x => x[1]).filter(v => v <= OWN.med - 0.01)), gapHi = Math.min(...fwd.map(x => x[1]).filter(v => v > OWN.med + 0.01));
const nLow = fwd.filter(x => x[1] < 15).length, nHigh = fwd.filter(x => x[1] > 40).length;
const byFY = fy => stat(fwdW, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = ttm('eps'), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, bidShare, TRE0, treStart, oiTreasury, morRecovery, netOther, ttm, FM, fyOf, epsBy, isTrough, troughLine, weekly, fwd, fwdW, stat, OWN, GRIDS, OWNW, OWNPOST, OWNPRE, OWN24, OWN12, OWN26, gapLo, gapHi, nLow, nHigh, byFY,
  fwdNow, sepNow, fwd27, trailEps, trailPe, RAIL, CONS, EXTRA, BASE, peersAsOf, fs, path };
Object.assign(module.exports, require('./RVNL.ctx1')(module.exports));
Object.assign(module.exports, require('./RVNL.ctx2')(module.exports));
