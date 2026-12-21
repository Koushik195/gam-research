// NBCC (India) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED data (the
// basis the company guides on; HSCC, HSCL and NBCC Services are about a quarter of revenue).
// PEER SET (base): the construction set settled in NCC.ctx.js and used with NCC itself by AFCONS.ctx.js: LT, KPIL, HGINFRA,
// AHLUCONT, NCC (five names). Reasons: (1) the exchanges and Screener class NBCC as Construction / Civil Construction and
// brokers cover it from their infrastructure and construction desks (Nuvama); (2) its revenue is the cost of building work
// passed through its books, and Ahluwalia Contracts and NCC are among the contractors that build for it; (3) the other
// reading, government-owned engineering consultants (RITES, ENGINERSIN, IRCON, RVNL), is not a settled set: only RITES and
// Engineers India are fee businesses, and IRCON and RVNL are railway PSUs that NCC.ctx.js kept out of the construction set
// (P/E up to 87x in the 2023-24 PSU re-rating). That set is the first peer-set sensitivity row; the railway-PSU set of
// TITAGARH.ctx.js (RITES, CONCOR, IRCON, RAILTEL) is the second. Excluded from the construction set for the reasons in
// NCC.ctx.js: PNCINFRA, KNRCON, KEC, IRB, AFCONS. To switch the base, change BASE below.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c). Exceptional items are material at NBCC (after tax: about -Rs55 cr FY22, -Rs127 cr
// FY23, -Rs123 cr FY24, -Rs72 cr FY25, +Rs60 cr FY26; 8% to 32% of profit), so, under the one-offs rule, the base median is
// on EPS BEFORE exceptional items (segments.json epsBefore). The rule as written on reported EPS (forwardMedian) is the first
// flagged sensitivity row. Trough rule year by year (forward years FY23-FY28E): none is a loss or below half the highest EPS
// of the previous three years on either basis, so nothing is left out.
// REGIME BREAK (1-Dec decision): the stock re-rated in 2023-24 with other PSUs (break date Jul-2023 as in RAILTEL.ctx.js and
// RVNL.ctx.js). Not a turnaround: reported EPS was Rs0.84, 0.83, 0.99 in FY21-23 (Rs0.29 only in FY20, before the window).
// We publish on the rule and show the post-break window (with the peers' move over the same window) as a flagged row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'], PSU = ['RITES', 'ENGINERSIN', 'IRCON', 'RVNL'], RAIL = ['RITES', 'CONCOR', 'IRCON', 'RAILTEL'], BASE = CONS;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NBCC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NBCC.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NBCC', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-07-01', R12 = '2025-10-01', W26 = '2026-04-01';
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

// 1) Revenue build by segment must sum to model revenue; other income split into the treasury part and the rest
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = BL._lines;
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`NBCC businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2 || Math.abs(blSum('FY25') - A.sales[b - 1]) > 2) throw new Error('NBCC FY25/FY26 business lines');
const TRE0 = (A.cash[b] || 0) + (A.investments[b] || 0) + AS.otherTreasury.base - (A.borrowings[b] || 0); // model treasury at Mar-26: own cash + seed money
const treStart = [TRE0, F.treasury[0], F.treasury[1]];
const oiTreasury = YRS.map((_, i) => F.otherIncome[i] - AS.otherIncome[i]);
const ttm = k => M.quarterly[k].slice(-4).reduce((s, x) => s + x, 0);
const TAXR = 0.2517, excAfterTax = fy => yr(fy).exceptional * (1 - TAXR);

// 2) Own one-year-forward P/E on two EPS bases. FM = the house function on reported EPS (rule as written). epsX = EPS before
//    exceptional items for FY20-26 (segments.json), reported EPS before that, our estimates for FY27-29E (no exceptional items).
const FM = forwardMedian('NBCC', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsBy = {}, epsX = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsBy[+p.slice(-4)] = epsX[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
SA.forEach(a => { epsX[2000 + +a.fy.slice(2)] = a.epsBefore; });
F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = epsX[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughIn = E => fy => { const prev = [E[fy - 1], E[fy - 2], E[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(E[fy] > 0) || (pk > 0 && E[fy] < 0.5 * pk); };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF);
const seriesOn = E => pts => pts.map(([d, p]) => [d, E[fyOf(d)] > 0 && !troughIn(E)(fyOf(d)) ? Math.round(p / E[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const gridAt = k => weekly.filter((_, i) => i % 5 === k);
const fwdR = seriesOn(epsBy)(gridAt(0)), fwd = seriesOn(epsX)(gridAt(0)), fwdW = seriesOn(epsX)(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWNR = stat(fwdR, FROM); // rule as written, reported EPS
if (Math.abs(OWNR.med - FM.median) > 0.01 || FM.troughYears.length) throw new Error(`NBCC reported median ${OWNR.med} vs forwardMedian ${FM.median}; troughs ${FM.troughYears}`);
const OWN = stat(fwd, FROM); // base: EPS before exceptional items
const GRIDS = [1, 2, 3, 4].map(k => stat(seriesOn(epsX)(gridAt(k)), FROM).med);
const OWNW = stat(fwdW, FROM), OWNPOST = stat(fwd, BREAK), OWNPRE = stat(fwd, FROM, '2023-06-30'), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const OWNRPOST = stat(fwdR, BREAK);
const byFY = fy => stat(fwdW, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = ttm('eps'), trailPe = price / trailEps;
const trailEpsX = trailEps - yr('FY26').exceptional * (1 - TAXR) / shares; // the Kochi reversal (Q3FY26) is inside the last four quarters
const trailPeX = price / trailEpsX;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, TRE0, treStart, oiTreasury, ttm, TAXR, excAfterTax, FM, fyOf, epsBy, epsX, weekly, fwd, fwdR, fwdW, stat, OWN, OWNR, OWNRPOST, GRIDS, OWNW, OWNPOST, OWNPRE, OWN12, OWN26, byFY,
  fwdNow, sepNow, fwd27, trailEps, trailPe, trailEpsX, trailPeX, CONS, PSU, RAIL, BASE, peersAsOf, fs, path };
Object.assign(module.exports, require('./NBCC.ctx1')(module.exports));
Object.assign(module.exports, require('./NBCC.ctx2')(module.exports));
