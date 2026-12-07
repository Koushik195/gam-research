// Suzlon Energy initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE, used in full under the thin-peer rule (wind/RE-equipment names with a
// five-year history: none usable. INOXWIND loss-distorted (losses FY18-FY24); WAAREEENER/PREMIERENE listed Sep/Oct-2024).
// The RE-equipment names are a sensitivity row. Read from BHEL.ctx.js's text (not require'd) and checked against the copy below.
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): EPS was a loss in FY20 and FY22; FY21 and FY23 profits came only from
// restructuring gains (exceptional items Rs803 cr and Rs2,719 cr); FY24 was the first clean profit (Rs0.54 before one-offs), then
// Rs1.06 (FY25) and Rs1.54 (FY26) before deferred-tax-asset credits. The trough rule leaves out only FY22/FY24-forward dates, so the
// since-2021 median keeps FY23-forward dates priced at 2-4x the restructuring-gain EPS and is meaningless. The own window starts at
// the break, 1-Apr-2024: the first date whose last completed year (FY24) was profitable before exceptional items after the losses
// and whose forward year (FY26) sits at the new level, and the first full year after the group repaid its term debt (Sep-2023).
// Base EPS history = EPS before one-offs (DTA recognition credits Rs639 cr FY25, Rs999 cr FY26 and exceptional items removed;
// house practice A18); reported EPS and a full-tax (25.17%) basis are sensitivities. Paired with the peers' move since 1-Apr-2024.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const SYM = 'SUZLON';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', W23 = '2023-04-01', W25 = '2025-04-01', R12 = '2025-10-01';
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
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'], RE_SUB = ['INOXWIND', 'WAAREEENER', 'PREMIERENE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`SUZLON: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EXCLUDED = Object.fromEntries(Object.entries(D.peers.excluded).filter(([s]) => s !== SYM));

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => ['wtg', 'oms', 'ff', 'others', 'interSeg', 'otherOpInc'].reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`SUZLON businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('SUZLON FY26 business lines');
YRS.forEach(y => { if (Math.abs(BL[y].deliveriesMw * BL[y].revPerMw - BL[y].wtg) > 1) throw new Error(`SUZLON WTG ${y}`); });

// 2) Own one-year-forward P/E on the house grid (every 5th weekly close). Three EPS bases for history; our FY27-29E EPS ahead.
const FM = forwardMedian(SYM, M); // since Apr-2021 on reported EPS, trough years left out: sensitivity (turnaround rule)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], col = p => pl.periods.indexOf(p), row = (r, y) => pl.rows[r][col(`Mar ${y}`)];
const exc = y => S.schedules['profit-loss']['Net Profit']['Profit excl Excep'][`Mar ${y}`];
const excPbt = y => S.schedules['profit-loss']['Other Income']['Exceptional items'][`Mar ${y}`];
const DTA = { 2025: A25.dtaCredit, 2026: A26.dtaCredit }; // gross DTA recognition credits (one-offs)
const epsRep = {}, epsPre = {}, epsNrm = {}, wSh = {};
pl.periods.forEach(p => { if (!/^Mar \d{4}$/.test(p)) return; const y = +p.slice(-4); epsRep[y] = row('EPS in Rs', y); wSh[y] = row('Net Profit', y) / row('EPS in Rs', y);
  epsPre[y] = y >= 2023 ? (exc(y) - (DTA[y] || 0)) / wSh[y] : epsRep[y]; epsNrm[y] = y >= 2023 ? (row('Profit before tax', y) - excPbt(y)) * (1 - 0.2517) / wSh[y] : epsRep[y]; });
F.years.forEach((y, i) => { [epsRep, epsPre, epsNrm].forEach(e => { e[2000 + +y.slice(2, 4)] = F.eps[i]; }); });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = (pts, e) => pts.map(([d, p]) => [d, e[fyOf(d)] > 0 ? Math.round(p / e[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(grid, epsPre), fwdW = series(weekly, epsPre), fwdRep = series(grid, epsRep), fwdNrm = series(grid, epsNrm);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid, EPS before one-offs
const OWNW = stat(fwdW, BREAK), OWN23 = stat(fwd, W23), OWN25 = stat(fwd, W25), OWN12 = stat(fwdW, R12), OWNREP = stat(fwdRep, BREAK), OWNNRM = stat(fwdNrm, BREAK);
const OWN21 = { med: FM.median, medAll: FM.medianAll, trough: FM.troughYears };
const byFY = (fy, s = fwd) => stat(s, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W23, W25, R12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, RE_SUB, EXCLUDED, BL, YRS, blSum, FM, fyOf, epsRep, epsPre, epsNrm, wSh, weekly, grid, fwd, fwdW, fwdRep, fwdNrm, stat, OWN, OWNW, OWN23, OWN25, OWN12, OWNREP, OWNNRM, OWN21, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe, peersAsOf });
Object.assign(module.exports, require('./SUZLON.ctx2')(module.exports));
