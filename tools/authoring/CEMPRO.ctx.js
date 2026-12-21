// Cemindia Projects (CEMPRO; formerly ITD Cementation India) initiation: shared context for the Part B files.
// As of 30-Sep-2026 (Q1FY27 basis). CONSOLIDATED data (Screener, after CEMPRO.patch.js: history from FY20).
// PEER SET (base): the construction set fixed at the top of NCC.ctx.js, as AFCONS used it: LT, KPIL, HGINFRA, AHLUCONT, NCC
// (Cemindia is outside the set, so all five are used; NCC's file is standalone, the basis of its own report). Excluded there,
// with reasons: PNCINFRA (FY26 one-off gain), KNRCON and KEC (trough years), IRB, IRCON, RVNL, and AFCONS (listed Nov-2024: the
// closest business peer in marine and underground work, shown in the peer table and as a same-window sensitivity only).
// The capital-goods set of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), which KEC used, is a sensitivity row.
// OWN MULTIPLE (PLAYBOOK 4 / 7c, rule as written): median one-year-forward P/E from Apr-2021 to 30-Sep-2026 on realised
// consolidated EPS. EPS by year: FY20 Rs2.51, FY21 Rs0.92, FY22 Rs4.01, FY23 Rs7.23, FY24 Rs15.93, FY25 Rs21.70, FY26 Rs34.79.
// Trough rule: the forward years inside the window are FY23 onward; each is above the previous three years, so none is left out.
// TURNAROUND RULE (24-Nov) NOT APPLIED, with reasons: (1) FY21 (Rs0.92, 1.5% on equity) was the Covid year, a one-year dip from
// a low-but-normal level (Rs4.69 in 2017, Rs2.51 in FY20), and FY22 was back at Rs4.01: low but normal, not a loss or near zero
// (HBLENGINE, KIRLOSBROS, TARIL precedents); FY21 is also outside the window's forward years. (2) Even if FY21 were treated as
// the break, the settled window start (1 April after the first full recovery year, FY22) is 1-Apr-2022, and that window gives
// nearly the same median (row "w22"). What drags the median is not a loss period but EPS rising 4.8x between FY23 and FY26:
// prices in 2021-24 sit on later EPS the market did not then expect.
// STRUCTURAL BREAK (1-Dec rule, JSWDULUX precedent): control passed to the Adani group on 28-May-2025 (agreement 25-Oct-2024).
// Published on the rule as written; the since-control window (own median x the peers' same-window move) is the flagged
// sensitivity row, is used as the bull multiple, and is shown on the cover.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'], CG = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const EXTRA = ['AFCONS'], BASE = CONS;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CEMPRO', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CEMPRO.json'), 'utf8'));
const S = require('./CEMPRO.patch').patchRaw(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CEMPRO', 'screener.json'), 'utf8')));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W22 = '2022-04-01', W23 = '2023-04-01', SPA = '2024-11-01', CONTROL = '2025-06-01', R12 = '2025-10-01', W26 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy), qq = k => SQ.find(x => x.q === k);
const Q1 = C.q1fy27, FY26 = C.fy26, B = FY26.balance;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E

// 1) Client-group build must sum to model revenue; finance costs = 1.0% of revenue + 10.5% of the model's average gross debt
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['adani', 'others'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`CEMPRO businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('CEMPRO FY26 business lines');
const CASH = A.cash[b] || 0; // cash and bank balances at Mar-2026 (Screener: Rs949 cr = Rs475 cr cash + Rs474 cr other bank balances), held flat
const NDE = [(A.borrowings[b] || 0) - CASH, ...F.treasury.map(t => -t)]; // engine net debt (after all bank balances)
const GD = NDE.map(v => Math.max(v + CASH, 0)), avgGD = YRS.map((_, i) => (GD[i] + GD[i + 1]) / 2); // gross debt if cash is held flat
const intParts = YRS.map((_, i) => [F.sales[i] * AS._interestNonDebtPct / 100, avgGD[i] * AS._interestRate / 100]);
const intBuild = intParts.map(([x, y]) => Math.round((x + y) / 5) * 5);
// Management's view instead (CFO, 29-Jul-2026: gross debt up 10-25% for 25% revenue growth): debt grows at half the pace of revenue
const GDM = [A.borrowings[b]]; YRS.forEach((_, i) => GDM.push(GDM[i] * (1 + F.salesGrowth[i] / 200)));
const intMgmt = YRS.map((_, i) => F.sales[i] * AS._interestNonDebtPct / 100 + (GDM[i] + GDM[i + 1]) / 2 * AS._interestRate / 100);
const epsMgmtDebt = YRS.map((_, i) => F.eps[i] - (intMgmt[i] - F.interest[i]) * (1 - AS.taxRate[i] / 100) / shares);

// 2) Own one-year-forward P/E (house grid: every 5th weekly close; realised EPS, our FY27-29E for the latest dates)
const FM = forwardMedian('CEMPRO', M); // rule as written: since Apr-2021, trough years left out (none here)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = { 2018: null };
const RAWPL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CEMPRO', 'screener.json'), 'utf8')).tables['profit-loss'];
RAWPL.periods.forEach((p, i) => { const m = p.match(/^(Dec|Mar) (\d{4})/); if (m) epsRep[m[1] === 'Dec' ? +m[2] + 1 : +m[2]] = RAWPL.rows['EPS in Rs'][i]; }); // Dec-2017 year shown as "FY18" for the trough test only
A.labels.forEach((l, i) => { epsRep[2000 + +l.slice(2)] = A.eps[i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF); if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const grid = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0);
const isTrough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const series = (pts, by, keepTrough) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 && (keepTrough || !isTrough(by, fyOf(d))) ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(grid, epsRep, false), fwdAll = series(grid, epsRep, true), fwdW = series(weekly, epsRep, false);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base
const OWNW = stat(fwdW, FROM), OWN22 = stat(fwd, W22), OWN23 = stat(fwd, W23), OWNSPA = stat(fwdW, SPA), OWNC = stat(fwdW, CONTROL), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26), OWNPRE = stat(fwd, FROM, '2024-10-25');
const byFY = fy => stat(fwdW, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
// Own trailing P/E (Screener chart) for context: the multiple the market paid on earnings it could see
const peChart = (S.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= FIVE && d <= ASOF && v > 0);
const trail5 = qmed(peChart.map(x => x[1])), trailC = qmed(peChart.filter(x => x[0] >= CONTROL).map(x => x[1]));

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W22, W23, SPA, CONTROL, R12, W26, n0, n1, n2, pc, pc1, half, medOf, qmed, sd, SA, SQ, QL, yr, qq, Q1, FY26, B, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, CASH, NDE, GD, avgGD, intParts, intBuild, GDM, intMgmt, epsMgmtDebt, FM, fyOf, epsRep, weekly, grid, fwd, fwdAll, fwdW, stat, OWN, OWNW, OWN22, OWN23, OWNSPA, OWNC, OWN12, OWN26, OWNPRE, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe, trail5, trailC,
  CONS, CG, EXTRA, BASE, peersAsOf, fs, path };
Object.assign(module.exports, require('./CEMPRO.ctx1')(module.exports));
Object.assign(module.exports, require('./CEMPRO.ctx2')(module.exports));
