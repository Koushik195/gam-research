// Techno Electric & Engineering (TECHNOE) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// BASIS: CONSOLIDATED (Screener, after TECHNOE.patch.js). The company presents standalone figures too; consolidated is what
// ICICI Direct and Ajcon forecast and value, and it removes interest and dividends the parent earns from its own subsidiaries.
// PEER SET: the capital-goods set at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), as KEC (the
// closest published T&D EPC report) used. TECHNOE is in neither that set nor the construction set, so all six names are used:
// five-year P/E move -2.45% (EV/EBITDA -4.15%). Construction set (NCC.ctx.js: LT, KPIL, HGINFRA, AHLUCONT, plus NCC itself since
// TECHNOE is outside it) = sensitivity row. KEC stays out (trough-distorted, BHEL.ctx.js).
// OWN MULTIPLE (PLAYBOOK section 4 one-off rule; A18 batch practice): median one-year-forward P/E from Apr-2021 on EPS BEFORE
// ONE-OFFS. One-offs (all shown in the accounts as discontinued operations): FY23 gain on the sale of 105.3 MW of wind assets
// (Rs67.86 cr before tax; Rs54.1 cr after tax at the 20.3% rate the FY23 discontinued line bore: AR FY23 note 36), FY25 and
// FY26 late-payment surcharge on old wind receivables (Rs44.83 cr and Rs25.17 cr after tax: AR FY25, AR FY26). The gain is 29% of
// FY23 profit, so reported FY23 EPS (Rs17.36) overstates what the market was capitalising in Apr-2021 to Mar-2022 (forward year
// FY23). Trough rule on that basis: FY23 Rs12.34 is 51% of the FY22 high (Rs23.99), so nothing is left out. The reported-EPS
// median (forwardMedian, 19.4x) and the continuing-operations median (all discontinued profit removed) are sensitivity rows.
// REGIME BREAK (1-Dec rule): the stock re-rated from 10-15x forward (2022-23) to 22-45x from early 2024 (transmission orders,
// the Jul-2024 QIP, data-centre plans). Published on the rule; the post-break window (from Apr-2024) is a flagged row.
// Not a turnaround: EPS was never a loss or near zero.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CG = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'], SET = CG;
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TECHNOE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TECHNOE.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', W24 = '2024-04-01', PRE_END = '2024-03-31', R12 = '2025-10-01', W26 = '2026-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2;
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2;

// 1) Business build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['epc', 'meterIncome', 'dc', 'power'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`TECHNOE businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('TECHNOE FY26 business lines');
// Other income must be the treasury yield on opening net treasury (PLAYBOOK section 4)
const T0 = A.cashAndInvestments[b] - A.borrowings[b];
const TR = [T0, ...F.treasury];
F.otherIncome.forEach((v, i) => { if (Math.abs(v - TR[i] * AS.treasuryYield[i] / 100) > 1) throw new Error(`TECHNOE other income ${i}: ${v} vs ${TR[i]}`); });

// 2) Own one-year-forward P/E on every 5th weekly close (house grid) plus the as-of close
const FM = forwardMedian('TECHNOE', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const ONE_OFF = { 2023: 54.1, 2025: 44.83, 2026: 25.17 }, DISC = { 2022: 20.84, 2023: 90.25, 2024: -2.57, 2025: 44.83, 2026: 25.17 };
const epsRep = {}, patBy = {};
A.labels.forEach((l, i) => { epsRep[2000 + +l.slice(2)] = A.eps[i]; patBy[2000 + +l.slice(2)] = A.pat[i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const adj = cut => Object.fromEntries(Object.entries(epsRep).map(([y, e]) => [y, cut[y] ? e * (patBy[y] - cut[y]) / patBy[y] : e]));
const epsEx = adj(ONE_OFF), epsCont = adj(DISC);
const weekly = M.price.series.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const isTrough = (by, fy) => { const prev = [by[fy - 1], by[fy - 2], by[fy - 3]].filter(v => v != null), pk = prev.length ? Math.max(...prev) : null; return !(by[fy] > 0) || (pk > 0 && by[fy] < 0.5 * pk); };
const series = (pts, by) => pts.map(([d, p]) => [d, by[fyOf(d)] > 0 && !isTrough(by, fyOf(d)) ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(grid, epsEx), fwdRep = series(grid, epsRep), fwdCont = series(grid, epsCont), fwdW = series(weekly, epsEx);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNREP = stat(fwdRep, FROM), OWNC = stat(fwdCont, FROM), OWNW = stat(fwdW, FROM);
if (Math.abs(OWNREP.med - FM.median) > 0.01) throw new Error(`TECHNOE reported median ${OWNREP.med} vs forwardMedian ${FM.median}`);
const OWN24 = stat(fwdW, W24), OWNPRE = stat(fwdW, FROM, PRE_END), OWN12 = stat(fwdW, R12), OWN26 = stat(fwdW, W26);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians (sector-factor.js method)
const ALLP = [...new Set([...CG, ...CONS])];
const PEERS = peersAsOf(['TECHNOE', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries(['TECHNOE', ...ALLP].map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
const dr5 = mvF(FIVE), dr24 = mvF(W24), dr12 = mvF(R12), dr26 = mvF(W26), ev5 = mvF(FIVE, true);
const med5 = Object.fromEntries(['TECHNOE', ...ALLP].map(s => [s, medFrom(s, FIVE)]));
const setMed = (dr, set = SET) => qmed(set.map(s => dr[s]));
const sector5 = setMed(dr5), sectorEv = setMed(ev5);
const subsets = { cons: setMed(dr5, CONS), w24: setMed(dr24), r12: setMed(dr12), w26: setMed(dr26), exTop: setMed(dr5, SET.filter(s => s !== 'CUMMINSIND' && s !== 'CGPOWER')) };
const k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ TECHNOE: 'Techno Electric', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, W24, R12, W26, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, Q1, FY26, b, ix, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, T0, TR, FM, fyOf, ONE_OFF, DISC, epsRep, epsEx, epsCont, weekly, grid, fwd, fwdRep, fwdCont, fwdW, stat, OWN, OWNREP, OWNC, OWNW, OWN24, OWNPRE, OWN12, OWN26, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  CG, CONS, SET, PEERS, P, dr5, dr24, dr12, dr26, ev5, med5, sector5, sectorEv, subsets, k5, kEv, shortName };
Object.assign(module.exports, require('./TECHNOE.ctx2')(module.exports));
