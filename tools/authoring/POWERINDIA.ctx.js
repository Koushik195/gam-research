// Hitachi Energy India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE (POWERINDIA is not in it, so all six count). Read from BHEL.ctx.js's text
// (not require'd, so BHEL's build is not run) and checked against the copy below.
// OWN MULTIPLE (PLAYBOOK §4, §7c). Trough rule: FY23 EPS Rs22.16 is below half of the 15-month FY22 figure (Rs47.99), but on
// the company's own 12-month FY22 (Apr-21 to Mar-22: PAT Rs163.9 cr, EPS ~Rs38.7) and CY19 (Rs39.02) it is 57%, so FY23 is
// NOT a trough on a like-for-like basis (the house forwardMedian, which reads only plain 'Mar YYYY' labels, keeps it too).
// Turnaround rule (24-Nov): EPS broke structurally upward: Rs22-39 (FY23-24, op EBITDA margin 5.7-6.7%) to Rs86 (FY25), Rs222
// (FY26, 15.4%) and ~Rs330 on our FY27E. Forward P/E on the depressed pre-break EPS was 85-107x, so the since-2021 median is
// inflated. Own window starts at the break, 1-Apr-2024 (the first date whose one-year-forward EPS, FY26, sits at the new
// level; same date as BHEL), paired with the peers' move over the same window; since-2021 median = sensitivity.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POWERINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POWERINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'POWERINDIA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', PRE = '2023-04-01', TRAIL = '2026-04-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const sd = d => { const [y, m, dd] = d.split('-'); return `${dd ? +dd + '-' : ''}${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const ix = l => A.labels.indexOf(l);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`POWERINDIA: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = { ABB: 'Screener P/E series broken before Dec-2025: no five-year median', SIEMENS: 'energy demerger (Apr-2025) and an 18-month year distort the EPS series', 'GVT&D': 'losses in FY22-23', SCHNEIDER: 'FY21 loss; P/E up to 207x', BHEL: 'loss/trough-distorted (FY21 loss, FY24 EPS ₹0.81)', KEC: 'trough-distorted (FY23 EPS ₹6.85 vs ₹21.5-22.0)', ENRIN: 'listed Jun-2025' };

// 1) Business lines must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].base + BL[y].hvdc;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`POWERINDIA businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('POWERINDIA FY26 business lines');

// 2) Own one-year-forward P/E (house grid = every 5th weekly close; Screener EPS by March year, our FY27-29E)
const FM = forwardMedian('POWERINDIA', M); // house since Apr-2021 (FY23 kept: label '15m' and not a like-for-like trough)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { const m = p.match(/^Mar (\d{4})/); if (m) epsRep[+m[1]] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const FY22_12M = 163.9 / 4.2381675; // company 12-month FY22 (Q4FY23 presentation) on pre-QIP shares
const trough23 = { fy23: epsRep[2023], fy22_15m: epsRep[2022], fy22_12m: FY22_12M, cy19: 39.02, cy20: 23.55, ratio12m: epsRep[2023] / Math.max(FY22_12M, 39.02, 23.55) };
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(grid), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid (BHEL / FORCEMOT precedent)
const OWNW = stat(fwdW, BREAK), OWNPRE = stat(fwd, PRE), OWNT = stat(fwdW, TRAIL), OWN12 = stat(fwdW, R12), OWN21 = stat(fwd, FROM);
const OWN21x23 = stat(fwd.filter(([d]) => fyOf(d) !== 2023), FROM); // since 2021 with FY23-forward dates left out (BHEL's peer view)
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js method)
const SET = EE_SET, EXCL = Object.keys(EE_EXCLUDED), ALL = [...SET, ...EXCL.filter(s => s !== 'ENRIN')];
const PEERS = peersAsOf(['POWERINDIA', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(['POWERINDIA', ...ALL].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drB = mvF(BREAK), dr5 = mvF(FIVE), drPre = mvF(PRE), drT = mvF(TRAIL), dr12 = mvF(R12), evB = mvF(BREAK, 'ev');
const med5 = Object.fromEntries(['POWERINDIA', ...ALL].map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries(['POWERINDIA', ...ALL].map(s => [s, medFrom(s, BREAK)]));
const sectorB = qmed(SET.map(s => drB[s])), sector5 = qmed(SET.map(s => dr5[s])), sectorEv = qmed(SET.map(s => evB[s]));
const subsets = { electricalB: qmed(EE_ELECTRICAL.map(s => drB[s])), capgoodsB: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drB[s])), withExclB: qmed(ALL.map(s => drB[s])), pre: qmed(SET.map(s => drPre[s])), trail: qmed(SET.map(s => drT[s])), r12: qmed(SET.map(s => dr12[s])) };
const k = 1 + sectorB / 100, k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ POWERINDIA: 'Hitachi Energy India', BHEL: 'BHEL', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', KEC: 'KEC International', ENRIN: 'Siemens Energy India' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, PRE, TRAIL, R12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, ix, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, EE_EXCLUDED, BL, YRS, blSum, FM, fyOf, epsRep, FY22_12M, trough23, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWNPRE, OWNT, OWN12, OWN21, OWN21x23, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, EXCL, ALL, PEERS, P, drB, dr5, drPre, drT, dr12, evB, med5, medB, sectorB, sector5, sectorEv, subsets, k, k5, kEv, shortName };
Object.assign(module.exports, require('./POWERINDIA.ctx2')(module.exports));
