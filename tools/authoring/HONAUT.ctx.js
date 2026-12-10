// Honeywell Automation India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026): CGPOWER, THERMAX, LT, CUMMINSIND,
// KPIL, TRITURBINE, as THERMAX.ctx.js and CUMMINSIND.ctx.js applied it. HAIL is not in the set, so it uses all six (median of
// six). The set is read from BHEL.ctx.js's text (not require'd, so BHEL's build is not run) and checked against the copy below.
// MNC SUB-SET (sensitivity only): listed MNC subsidiaries in industrial automation / engineering with a usable five-year P/E
// history: CUMMINSIND, TIMKEN, GRINDWELL. SIEMENS, ABB, SCHNEIDER, POWERINDIA excluded for the reasons in BHEL.ctx.js;
// 3MINDIA (Screener annual data stale after FY24), SKFINDIA (Jul-2025 demerger halves FY26 EPS) also excluded.
// OWN MULTIPLE (PLAYBOOK §4, §7c): one-year-forward P/E median since 1-Apr-2021 from the house forwardMedian (every 5th weekly
// close; Screener EPS history, our FY27-29E EPS). Trough rule: no trough years (FY22 EPS 383.6 vs 555.9 high of FY19-21 = 69%).
// One-offs: only FY26 (labour-code exceptional Rs12.3 cr, ~2% of profit), immaterial. Sector move: five-year (sector-factor.js).
// REGIME CHECK: the stock DE-RATED steadily (forward P/E ~90x in FY22, ~70x FY23-24, ~55x FY25-26, ~45x at the as-of date) as
// EPS stagnated; under the 1-Dec rule we publish on the rule and show the post-Apr-2024 and last-12-month windows as
// sensitivity rows, flagged in the report.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HONAUT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HONAUT.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'HONAUT', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-04-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, FY26 = C.fy26;

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`HONAUT: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = { ABB: 'Screener P/E series broken before Dec-2025: no five-year median', SIEMENS: 'energy demerger (Apr-2025) and an 18-month year distort the EPS series', POWERINDIA: 'trough-distorted (FY23 EPS ₹22 vs ₹48)', 'GVT&D': 'losses in FY22-23', SCHNEIDER: 'FY21 loss; P/E up to 207x', BHEL: 'loss/trough-distorted', ENRIN: 'listed Jun-2025', KEC: 'trough-distorted' };
const MNC = ['CUMMINSIND', 'TIMKEN', 'GRINDWELL'];
const MNC_EXCLUDED = { SIEMENS: 'demerger and 18-month year', ABB: 'broken P/E series', SCHNEIDER: 'FY21 loss', POWERINDIA: 'trough-distorted', '3MINDIA': 'Screener annual data stale after FY24', SKFINDIA: 'Jul-2025 demerger halves FY26 EPS' };

// 1) Geography build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['dom', 'exp'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`HONAUT businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('HONAUT FY26 business lines');

// 2) Own one-year-forward P/E: house forwardMedian (base); the same EPS on all weekly closes for windows and charts
const FM = forwardMedian('HONAUT', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2019-04-01');
const fwd = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const house = FM.series.map(([d, x]) => [d, x]);
const OWN = { ...stat(house, FROM), med: FM.median }; // base: house grid since Apr-2021
const OWNW = stat(fwd, FROM), OWNP = stat(fwd, POST), OWN12 = stat(fwd, R12);
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`); // dates inside fiscal year fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const SET = EE_SET, ALL = ['HONAUT', ...SET, 'TIMKEN', 'GRINDWELL'];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), dr12 = mvF(R12), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)])), medP = Object.fromEntries(ALL.map(s => [s, medFrom(s, POST)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sector12 = qmed(SET.map(s => dr12[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const elec5 = qmed(['CGPOWER', 'THERMAX'].map(s => dr5[s])), mnc5 = qmed(MNC.map(s => dr5[s]));
const k = 1 + sector5 / 100;
const shortName = s => ({ HONAUT: 'Honeywell Automation', CUMMINSIND: 'Cummins India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', TIMKEN: 'Timken India', GRINDWELL: 'Grindwell Norton' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, R12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26,
  EE_SET, EE_EXCLUDED, MNC, MNC_EXCLUDED, BL, YRS, BLK, blSum, FM, fyOf, epsRep, weekly, fwd, house, stat, OWN, OWNW, OWNP, OWN12, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, ALL, PEERS, P, dr5, drP, dr12, ev5, med5, medP, sector5, sectorP, sector12, sectorEv, elec5, mnc5, k, shortName };
Object.assign(module.exports, require('./HONAUT.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'weekly', OWNW.med, 'post', OWNP.med, '12m', OWN12.med, 'trough', FM.troughYears);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), '12', sector12.toFixed(2), 'ev', sectorEv.toFixed(2), 'mnc', mnc5.toFixed(2));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
