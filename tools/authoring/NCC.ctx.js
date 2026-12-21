// NCC Ltd initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). STANDALONE data (the basis the
// company guides on and brokers forecast and value: PL 8-Aug-2026, ICICI Direct 10-Aug-2026, Elara 6-Feb-2026).
// PEER SET (base): the construction / EPC contractors with a usable five-year P/E history: LT, KPIL, HGINFRA, AHLUCONT (four
// names, so the natural set stands and need not be widened under the thin-peer rule). Excluded, with reasons: PNCINFRA (FY26
// profit carries a Rs440 cr post-tax one-off gain, so its trailing P/E of 5.6x is distorted), KNRCON (trough: FY26 EPS Rs15.5
// against Rs35.6 in FY25, with arbitration and asset-sale one-offs), KEC (trough: FY23 EPS Rs6.85 against Rs21.5-22.0, as
// BHEL.ctx.js decided), IRB (toll-road owner; EPS near zero for most of the window), IRCON and RVNL (railway PSUs in the
// rolling-stock set of TITAGARH.ctx.js; P/E up to 87x in the 2023-24 PSU re-rating), AFCONS (listed Nov-2024).
// The capital-goods set at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE; -2.45%), which KEC used
// because its EPC sub-set had only two names, is shown as the first sensitivity row. To switch the base, change BASE below.
// OWN MULTIPLE (PLAYBOOK section 4 / 7c, rule as written): median one-year-forward P/E from Apr-2021 to 30-Sep-2026 on realised
// standalone EPS. Trough rule year by year: forward years in the window are FY23 (Rs9.07), FY24 (10.06), FY25 (12.10), FY26
// (9.19), FY27E, FY28E; none is a loss or below half the highest of the previous three years (FY26 is 76% of FY25), so nothing is
// left out. The weak years FY20-21 (Rs6.26, Rs4.29) are before the window's forward years. No turnaround rule (EPS never near zero).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT'], CG = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const EXCL = ['PNCINFRA', 'KNRCON', 'KEC'], BASE = CONS;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NCC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NCC.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'NCC', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W23 = '2023-04-01', W24 = '2024-04-01', R12 = '2025-10-01', W26 = '2026-04-01';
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

// 1) Division build must sum to model revenue; finance costs = 2.45% of revenue + 11% of the model's average gross debt
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['buildings', 'transport', 'water', 'electrical', 'irrigation', 'mining'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`NCC businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('NCC FY26 business lines');
const CASHINV = AS._cashAndInvestments; // cash and margin deposits Rs1,165 cr + investments Rs867 cr, held flat
if (Math.abs((A.cash[b] || 0) + (A.investments[b] || 0) - CASHINV) > 2) throw new Error('NCC cash + investments changed');
const NDE = [(A.borrowings[b] || 0) - CASHINV, ...F.treasury.map(t => -t)]; // engine net debt (after cash, margin deposits and investments)
const GD = NDE.map(v => v + CASHINV), avgGD = YRS.map((_, i) => (GD[i] + GD[i + 1]) / 2); // gross debt
const intParts = YRS.map((_, i) => [F.sales[i] * AS._interestNonDebtPct / 100, avgGD[i] * AS._interestRate / 100]);
const intBuild = intParts.map(([x, y]) => Math.round((x + y) / 5) * 5);

// 2) Own one-year-forward P/E (house grid: every 5th weekly close; realised standalone EPS, our FY27-29E for the latest dates)
const FM = forwardMedian('NCC', M); // rule as written: since Apr-2021, trough years left out (none here)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], epsRep = {}, epsEx = {};
const exAT = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'] || {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) { const y = +p.slice(-4), e = pl.rows['EPS in Rs'][i], np = pl.rows['Net Profit'][i]; epsRep[y] = e; epsEx[y] = np ? e * (np - (exAT[p] || 0)) / np : e; } });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const isTrough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const series = (pts, by, keepTrough) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 && (keepTrough || !isTrough(by, fyOf(d))) ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(grid, epsRep, false), fwdAll = series(grid, epsRep, true), fwdW = series(weekly, epsRep, false), fwdEx = series(grid, epsEx, false);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base
if (Math.abs(OWN.med - FM.median) > 0.01) throw new Error(`NCC own median ${OWN.med} vs forwardMedian ${FM.median}`);
const OWNW = stat(fwdW, FROM), OWNX = stat(fwdEx, FROM), OWN23 = stat(fwd, W23), OWN24 = stat(fwd, W24), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const byFY = fy => stat(fwdAll, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W23, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, CASHINV, NDE, GD, avgGD, intParts, intBuild, FM, fyOf, epsRep, epsEx, weekly, grid, fwd, fwdAll, fwdW, fwdEx, stat, OWN, OWNW, OWNX, OWN23, OWN24, OWN12, OWN26, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  CONS, CG, EXCL, BASE, peersAsOf, fs, path };
Object.assign(module.exports, require('./NCC.ctx1')(module.exports));
Object.assign(module.exports, require('./NCC.ctx2')(module.exports));
