// Afcons Infrastructure initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis). Consolidated data.
// STREET METHOD (dated notes, May-Aug 2026): of the three brokers that disclose one, two use P/E (Elara and Nuvama, 25x FY28E) and
// one EV/EBITDA (Arihant, 7x FY29E). Primary = P/E on Sep-28E EPS; EV/EBITDA and DCF are cross-checks.
// PEER SET (base): the construction / EPC set fixed at the top of NCC.ctx.js (LT, KPIL, HGINFRA, AHLUCONT) plus NCC itself (that
// report leaves NCC out only as its own subject): five usable names, so the natural set stands. Excluded as NCC.ctx.js decided:
// PNCINFRA (one-off gain), KNRCON (trough), KEC (trough), IRCON / RVNL (railway PSUs), IRB (toll roads). The capital-goods set at
// the top of BHEL.ctx.js (which KEC used) is the first sensitivity row.
// RECENT LISTING (4-Nov-2024): own one-year-forward P/E on EVERY weekly close (forwardSeries keeps every 5th point) from
// 1-Feb-2025, i.e. with the IPO months skipped (SYRMA / MANYAVAR / ANTHEM practice: about three months), plus the as-of close;
// the sector move is the peers' trailing P/E at the 30-Sep-2026 close vs their own medians over the SAME window (PLAYBOOK 7c, A21).
// TROUGH TEST (PLAYBOOK 4): forward years in the window are FY26 (Feb-Mar 2025 dates), FY27E (Apr-2025 to Mar-2026) and FY28E.
// Half of the highest EPS of the previous three years is Rs6.62 (FY25 Rs13.24). FY26 EPS is Rs6.84 reported and Rs8.40 before
// the labour-code exceptional item: not a trough. FY27E is OUR estimate (about Rs7): above Rs6.62, so it also stays. Both are
// only just above the line, and this decides the result: see the flag below.
// ONE-OFFS (A18 batch practice): the Rs76.51 cr labour-code charge is 23% of FY26 profit, so the base median uses FY26 EPS before
// it (tax-effected at 25.17%); the reported-EPS median is a sensitivity row. It moves only the eight Feb-Mar 2025 closes.
// FLAG (1-Dec rule, KEC / HAVELLS pattern, stronger here): earnings halved AFTER listing. The market paid 25-33x the EPS brokers
// then expected (Rs13-18); on the EPS that actually arrived (or that we now forecast) the same prices are 45-65x. The rule as
// written therefore gives a multiple far above anything the market or any broker has used. We publish on the rule and show the
// post-break window (since 1-Apr-2026), the 12-month window (HYUNDAI precedent), "FY27E treated as a trough" and the street's 25x
// as flagged rows. Not a turnaround under the 24-Nov rule (EPS fell; it was never a loss or near zero before a break upward).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const CONS = ['LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'], CG = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AFCONS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFCONS.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'AFCONS', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', LISTED = '2024-11-04', FROM = '2025-02-01', W6 = '2025-05-01', R12 = '2025-10-01', W26 = '2026-04-01', FIVE = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK 7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const Q1 = C.q1fy27, FY26 = C.fy26, B = FY26.balance;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = 36.778, mcap = price * shares; // 36,77,80,... shares: equity capital Rs367.78 cr of Rs10 (AR FY26)
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = half FY28E + half FY29E

// 1) Revenue build (India + overseas) must sum to model revenue; finance cost must equal the stated build on the model's debt
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['india', 'overseas'];
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`AFCONS businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('AFCONS FY26 business lines');
const IP = AS._interestParts;
const ND0 = (A.borrowings[b] || 0) - (A.cash[b] || 0); // engine net debt incl. leases, Mar-2026
const ND = [ND0, ...F.treasury.map(t => -t)], avgND = YRS.map((_, i) => (ND[i] + ND[i + 1]) / 2);
const intParts = YRS.map((_, i) => ({ loans: (avgND[i] + IP.cashHeld) * IP.loanRate / 100, advances: IP.advances[i], bg: F.sales[i] * IP.bgPctOfRevenue / 100, other: IP.other[i] }));
const intBuild = intParts.map(p => Math.round((p.loans + p.advances + p.bg + p.other) / 5) * 5);

// 2) Own one-year-forward P/E on every weekly close since 1-Feb-2025 (realised EPS for FY26; our FY27-28E for later dates)
const FM = forwardMedian('AFCONS', M, { from: FROM }), FML = forwardMedian('AFCONS', M, { from: LISTED }); // house function (every 5th week), shown alongside
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const EXC_AT = FY26.exceptional * (1 - 0.2517); // labour-code charge after tax
const epsRep = {}, epsEx = {};
A.labels.forEach((l, i) => { epsRep[2000 + +l.slice(2)] = A.eps[i]; epsEx[2000 + +l.slice(2)] = A.eps[i]; });
epsEx[2026] = Math.round((A.eps[b] + EXC_AT / shares) * 100) / 100;
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsEx[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d >= LISTED && d <= ASOF); if (weekly.at(-1)[0] < ASOF) weekly.push([ASOF, price]);
const troughLine = fy => 0.5 * Math.max(...[epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null));
const isTrough = (by, fy) => !(by[fy] > 0) || by[fy] < troughLine(fy);
const series = (by, drop = []) => weekly.map(([d, p]) => [d, by[fyOf(d)] > 0 && !isTrough(by, fyOf(d)) && !drop.includes(fyOf(d)) ? Math.round(p / by[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwd = series(epsEx), fwdRep = series(epsRep), fwdNo27 = series(epsEx, [2027]);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: medOf(v), min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM), OWNR = stat(fwdRep, FROM), OWNL = stat(fwd, LISTED), OWN6 = stat(fwd, W6), OWN12 = stat(fwd, R12), OWN26 = stat(fwd, W26), OWNX = stat(fwdNo27, FROM);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`);
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;
// What the market paid on the EPS brokers expected at the time (context only, not a rule): Nuvama's FY28E EPS of Rs15.9 and Elara's Rs11.3 in May-2026
const troughGap = { fy26: epsRep[2026] / troughLine(2026) / 2, fy27: epsRep[2027] / troughLine(2027) / 2, line: troughLine(2027) };

// 3) Sector move: peers' trailing multiple at the 30-Sep close vs their own medians over a window (sector-factor.js method)
const ALLP = [...new Set([...CONS, ...CG])];
const PEERS = peersAsOf(['AFCONS', ...ALLP], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = (sym, key, name) => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.[key]?.[name] || []);
const medFrom = (sym, from, ev) => { const v = ser(sym, ev ? 'evEbitda' : 'pe', ev ? 'EV Multiple' : 'Price to Earning').filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, ev) => Object.fromEntries(ALLP.map(s => { const m = medFrom(s, from, ev), cur = ev ? P[s]?.evEbitda : P[s]?.pe; return [s, cur && m ? Math.round((cur / m - 1) * 1000) / 10 : null]; }));
const drW = mvF(FROM), dr6 = mvF(W6), dr12 = mvF(R12), dr26 = mvF(W26), dr5 = mvF(FIVE), evW = mvF(FROM, true), ev26 = mvF(W26, true);
const medW = Object.fromEntries(ALLP.map(s => [s, medFrom(s, FROM)]));
const setMed = (dr, set = CONS) => qmed(set.map(s => dr[s]));
const sectorW = setMed(drW), sectorEv = setMed(evW);
const subsets = { cg: setMed(drW, CG), five: setMed(dr5), noNcc: setMed(drW, CONS.filter(s => s !== 'NCC')), w6: setMed(dr6), r12: setMed(dr12), w26: setMed(dr26), ev26: setMed(ev26) };
const kW = 1 + sectorW / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ AFCONS: 'Afcons', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', HGINFRA: 'H.G. Infra', AHLUCONT: 'Ahluwalia Contracts', NCC: 'NCC', CGPOWER: 'CG Power', THERMAX: 'Thermax', CUMMINSIND: 'Cummins India', TRITURBINE: 'Triveni Turbine' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, LISTED, FROM, W6, R12, W26, FIVE, n0, n1, n2, pc, pc1, half, medOf, qmed, sd, SA, SQ, QL, yr, Q1, FY26, B, b, price, shares, mcap, sep,
  BL, YRS, LINES, blSum, IP, ND, avgND, intParts, intBuild, FM, FML, fyOf, epsRep, epsEx, EXC_AT, weekly, troughLine, troughGap, fwd, fwdRep, fwdNo27, stat, OWN, OWNR, OWNL, OWN6, OWN12, OWN26, OWNX, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  CONS, CG, ALLP, PEERS, P, drW, dr6, dr12, dr26, dr5, evW, ev26, medW, sectorW, sectorEv, subsets, kW, kEv, shortName };
Object.assign(module.exports, require('./AFCONS.ctx2')(module.exports));
