// ============ ELECTRICAL EQUIPMENT / POWER T&D PEER SET (final; set by BHEL, Team B batch B01, 04-Dec-2026) ============
// P/E at the 30-Sep-2026 close vs each name's own five-year median trailing P/E (window from 2021-09-30;
// `node tools/authoring/sector-factor.js --set CGPOWER,THERMAX,LT,CUMMINSIND,KPIL,TRITURBINE --exclude <self>`).
// Usable names in the electrical list: only CGPOWER and THERMAX (< 3), so per the thin-peer rule the set is widened to the
// capital-goods names brokers cover alongside BHEL/Thermax/CG Power (L&T, Cummins India, Kalpataru Projects, Triveni Turbine).
// BASE SET (each report excludes itself):  CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE
// Excluded from the electrical list, with reasons (Screener annual EPS / P/E series; trough = FY EPS below half the highest of
// the previous three years):
//   ABB         Screener's P/E series is broken before Dec-2025 (EPS stuck at the 2012 figure: 290-1,260x), no five-year median
//   SIEMENS     EPS basis distorted: energy demerger (Apr-2025), 18-month period to Mar-2026, large one-off in Q1FY27;
//               trailing P/E jumped from 46.8x (Jul-2026) to 92.7x (Sep-2026) on an EPS restatement with the price flat
//   POWERINDIA  trough-distorted: FY23 EPS 22.2 vs 48.0 in FY22 (15-month period); P/E 74-478x inside the window
//   GVT&D       loss-distorted: losses FY22-FY23 (63 negative P/E points since 2021)
//   SCHNEIDER   loss-distorted: FY21 loss, FY22 EPS 1.16; P/E up to 207x, 13 negative points
//   BHEL        loss/trough-distorted: FY21 loss, FY24 EPS 0.81 vs 1.88 (34 negative P/E points)
//   ENRIN       recent listing (Siemens Energy India, listed Jun-2025)
// Widened-group names also excluded: KEC trough-distorted (FY23 EPS 6.85 vs 21.5-22.0 in FY20-21).
// Moves at 30-Sep-2026 (five-year): CGPOWER +26.7, THERMAX +4.6, LT -9.5, CUMMINSIND +28.5, KPIL -20.0, TRITURBINE -10.5.
// Median of all six: -2.45%; excluding CGPOWER: -9.5%; excluding THERMAX: -9.5%. Electrical-only sub-set (CGPOWER, THERMAX):
// sensitivity row. Excluded names for reference: POWERINDIA -42.5, GVT&D -18.8, SCHNEIDER +86.8, SIEMENS +74.3, KEC -58.7.
// ============================================================================================================================
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const EE_ELECTRICAL = ['CGPOWER', 'THERMAX'];
const EE_EXCLUDED = {
  ABB: 'Screener P/E series broken before Dec-2025 (EPS stuck at the 2012 figure), so no five-year median',
  SIEMENS: 'energy demerger (Apr-2025), 18-month period to Mar-2026 and a large Q1FY27 one-off distort the EPS series (P/E 47x to 93x in two months, price flat)',
  POWERINDIA: 'trough-distorted: FY23 EPS ₹22.2 against ₹48.0 in FY22; P/E 74-478x inside the window',
  'GVT&D': 'loss-distorted: losses in FY22-FY23',
  SCHNEIDER: 'loss-distorted: FY21 loss, FY22 EPS ₹1.16; P/E up to 207x',
  KEC: 'trough-distorted: FY23 EPS ₹6.85 against ₹21.5-22.0 in FY20-21',
  ENRIN: 'listed Jun-2025: no five-year history',
};
module.exports = { EE_SET, EE_ELECTRICAL, EE_EXCLUDED };

// ---------------------------------------------------------------------------------------------------------------------------
// BHEL initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): EPS was a loss in FY20-21 and near zero in FY22-25 (Rs0.81-1.88,
// ROE 1-2%), then broke structurally upward: FY26 Rs4.60 (2.4x the FY21-25 high) and Rs9+ on our FY27E. The trough rule
// catches only FY24 (Rs0.81), so the since-2021 median is distorted by near-zero forward EPS (FY25-forward P/E 46-156x).
// The own window starts at the break, 1-Apr-2024 (the first date whose one-year-forward EPS, FY26, sits at the new level),
// paired with the peers' move over the same window; since-2021 house median = sensitivity. The trailing-based start
// (1-Apr-2026, FORCEMOT analogue: first date whose last completed year is post-break) and the last 12 months are sensitivities.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BHEL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHEL.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BHEL', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2024-04-01', TRAIL = '2026-04-01', R12 = '2025-10-01';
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

// 1) Segment build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].power + BL[y].industry;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`BHEL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('BHEL FY26 business lines');

// 2) Own one-year-forward P/E on the house grid (every 5th weekly close; Screener EPS history, our FY27-29E EPS)
const FM = forwardMedian('BHEL', M); // since Apr-2021, FY24 trough left out: sensitivity (turnaround rule)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(grid), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid (FORCEMOT precedent)
const OWNW = stat(fwdW, BREAK), OWNT = stat(fwdW, TRAIL), OWN12 = stat(fwdW, R12);
const OWN21 = { med: FM.median, medAll: FM.medianAll };
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const SET = EE_SET, EXCL = Object.keys(EE_EXCLUDED), ALL = [...SET, ...EXCL.filter(s => s !== 'ENRIN')];
const PEERS = peersAsOf(['BHEL', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const ser = sym => (JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).charts?.pe?.['Price to Earning'] || []);
const medFrom = (sym, from) => { const v = ser(sym).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = from => Object.fromEntries(['BHEL', ...ALL].map(s => { const m = medFrom(s, from); return [s, P[s]?.pe && m ? (P[s].pe / m - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), drT = mvF(TRAIL), dr12 = mvF(R12), dr21 = mvF(FROM);
const med5 = Object.fromEntries(['BHEL', ...ALL].map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries(['BHEL', ...ALL].map(s => [s, medFrom(s, BREAK)]));
const sectorB = qmed(SET.map(s => drB[s])), sector5 = qmed(SET.map(s => dr5[s])); // base = same window as the own median
const subsets = {
  electricalB: qmed(EE_ELECTRICAL.map(s => drB[s])), capgoodsB: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drB[s])),
  withExclB: qmed(ALL.map(s => drB[s])), trail: qmed(SET.map(s => drT[s])), r12: qmed(SET.map(s => dr12[s])),
};
const k = 1 + sectorB / 100, k5 = 1 + sector5 / 100;
const shortName = s => ({ BHEL: 'BHEL', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', KEC: 'KEC International', ENRIN: 'Siemens Energy India' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, TRAIL, R12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  BL, YRS, blSum, FM, fyOf, epsRep, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWNT, OWN12, OWN21, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, EXCL, ALL, PEERS, P, dr5, drB, drT, dr12, dr21, med5, medB, sectorB, sector5, subsets, k, k5, shortName });
Object.assign(module.exports, require('./BHEL.ctx2')(module.exports));
