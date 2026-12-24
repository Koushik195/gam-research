// Inox Wind initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE, used in full under the thin-peer rule, as SUZLON did (wind/RE-equipment
// names with a usable five-year history: none. SUZLON loss/one-off-distorted; WAAREEENER/PREMIERENE listed Sep/Oct-2024).
// The RE-equipment names and the electrical subset are sensitivity rows.
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): attributable EPS was a loss every year FY18-FY24 (FY23 -Rs5.04, FY24
// -Rs0.27), then Rs3.39 in FY25: the loss / near-zero test is met. The own window starts at 1-Apr-2025, the first date whose last
// completed year (FY25) was profitable after the losses (FORCEMOT / GVT&D: 1-Apr-2024 after FY24; SCHNEIDER / ZENTEC / TITAGARH:
// 1-Apr-2023 after FY23), paired with the BHEL set's move over the same window. Windows from 1-Apr-2023 (which keeps FY23-24 dates
// when the last reported year was still a loss) and 1-Apr-2024, the five-year peer move and the last 12 months are sensitivity rows.
// CAUTION: the window is only 18 months, and its 2025 prices are divided by a realised-FY27E EPS far below what buyers then expected,
// so the multiple still reads high against the recent ~22x.
// 1-Dec regime-break rule: publish on the rule, show the later windows as sensitivity rows and flag it.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const SYM = 'INOXWIND';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2025-04-01';
const W23 = '2023-04-01', W24 = '2024-04-01', R12 = '2025-10-01', POST = '2026-02-20'; // POST: after the Feb-2026 guidance reset
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'], RE_SUB = ['SUZLON', 'WAAREEENER', 'PREMIERENE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`INOXWIND: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EXCLUDED = D.peers.excluded;

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => ['wtgEpc', 'omOrganic', 'omAcquired'].reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`INOXWIND businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('INOXWIND FY26 business lines');

// 2) Own one-year-forward P/E on the house grid (every 5th weekly close), realised attributable EPS; our FY27-29E EPS ahead.
const FM = forwardMedian(SYM, M); // the house function since Apr-2021 with trough years left out: sensitivity
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const eps = {};
A.labels.forEach((l, i) => { eps[2000 + +l.slice(2)] = A.eps[i]; });
F.years.forEach((y, i) => { eps[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= FROM);
const fwd = series(grid), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid
const OWNW = stat(fwdW, BREAK), OWN24 = stat(fwd, W24), OWN23 = stat(fwd, W23), OWN12 = stat(fwd, R12), OWNPOST = stat(fwdW, POST);
const START = fwd[0][0];
const px25 = weekly.filter(([d]) => d >= BREAK && d <= '2025-12-31').map(x => x[1]), PX25 = { min: Math.min(...px25), max: Math.max(...px25) }; // weekly closes, Apr-Dec 2025
const NPRE = fwd.filter(([d]) => d >= BREAK && d < POST).length; // base readings dated before the Feb-2026 guidance reset
// EPS before one-offs (sensitivity): FY25 sundry write-back Rs84 cr and FY26 fair-value gain on fund units Rs128 cr removed after 25.17% tax
const epsPre = { ...eps, 2025: (A.pat[b - 1] - A25.sundryWriteBack * 0.7483) / A.shares[b - 1], 2026: (A.pat[b] - A26.fvGainFund * 0.7483) / A.shares[b] };
const OWNPRE = stat(grid.filter(([d]) => d >= BREAK).map(([d, p]) => [d, Math.round(p / epsPre[fyOf(d)] * 10) / 10]), BREAK);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, epsPre, OWNPRE, W23, W24, R12, POST, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, RE_SUB, EXCLUDED, BL, YRS, blSum, FM, fyOf, eps, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWN24, OWN23, OWN12, OWNPOST, START, PX25, NPRE, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe, peersAsOf });
Object.assign(module.exports, require('./INOXWIND.ctx2')(module.exports));
