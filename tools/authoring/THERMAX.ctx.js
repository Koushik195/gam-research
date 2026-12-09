// Thermax initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE; Thermax excludes itself (median of the other five). The set is read
// from BHEL.ctx.js's text (not require'd, so BHEL's build is not run) and checked against the copy below. BHEL itself was
// tested as an addition (the prompt's suggestion) and fails the distortion test (FY21 loss; FY24 EPS Rs0.81 vs Rs1.88 =
// trough), the same reason BHEL.ctx.js and CGPOWER.ctx.js give, so it is not added.
// OWN MULTIPLE (PLAYBOOK §4): house forwardMedian (one-year-forward P/E since 1-Apr-2021, every 5th weekly close, reported
// EPS then our FY27-29E). No trough years. Exceptional items (FY24 +Rs75 cr land gain net of a provision; FY26 +Rs61 cr
// provision write-back) are ~6-9% of PBT: the median on EPS before them is the same on the house grid (shown). Regime
// break (1-Dec rule): the stock re-rated in FY25 (forward P/E 82x); the post-Apr-2024 window is a sensitivity, flagged.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THERMAX', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THERMAX.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'THERMAX', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), A23 = yr('FY23'), Q1 = C.q1fy27, FY26 = C.fy26;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`THERMAX: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = { BHEL: 'loss/trough-distorted: FY21 loss, FY24 EPS ₹0.81 against ₹1.88; tested as an addition and rejected', ABB: 'Screener P/E series broken before Dec-2025: no five-year median', SIEMENS: 'energy demerger (Apr-2025) and an 18-month year distort the EPS series', POWERINDIA: 'trough-distorted (FY23 EPS ₹22 vs ₹48)', 'GVT&D': 'losses in FY22-23', SCHNEIDER: 'FY21 loss; P/E up to 207x', ENRIN: 'listed Jun-2025', KEC: 'trough-distorted' };

// 1) Segment build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => Object.values(BL[y]).reduce((s, x) => s + x, 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`THERMAX businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('THERMAX FY26 business lines');

// 2) Own one-year-forward P/E: house grid (every 5th weekly close), reported EPS = base; core EPS and all weekly closes = checks
const FM = forwardMedian('THERMAX', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const exPs = fy => { const e = C.exceptional.find(x => x[0] === `FY${fy - 2000}`); return e ? e[1] * (1 - 0.2517) / shares : 0; }; // after tax at 25.17%
const epsCore = Object.fromEntries(Object.entries(epsRep).map(([y, v]) => [y, v - exPs(+y)]));
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyX = weekly.at(-1)[0] < ASOF ? [...weekly, [ASOF, price]] : weekly;
const series = (eps, pts) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(epsRep, grid), fwdCore = series(epsCore, grid), fwdW = series(epsCore, weeklyX);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base: equals FM.median (checked below)
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`THERMAX own median ${OWN.med} vs house ${FM.median}`);
const OWNC = stat(fwdCore, FROM), OWNW = stat(fwdW, FROM), OWNP = stat(fwd, POST);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E at the 30-Sep close vs their own medians (sector-factor.js method)
const SET = EE_SET.filter(s => s !== 'THERMAX');
const PEERS = peersAsOf(['THERMAX', ...SET, 'BHEL'], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const ALLS = ['THERMAX', ...SET, 'BHEL'];
const mvF = (from, m = 'pe') => Object.fromEntries(ALLS.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALLS.map(s => [s, medFrom(s, FIVE)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const subsets = { electrical: dr5.CGPOWER, withBhel: qmed([...SET, 'BHEL'].map(s => dr5[s])), exCg: qmed(SET.filter(s => s !== 'CGPOWER').map(s => dr5[s])) };
const k = 1 + sector5 / 100;
const shortName = s => ({ THERMAX: 'Thermax', CGPOWER: 'CG Power', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', BHEL: 'BHEL' }[s] || s);

Object.assign(module.exports, { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, A26, A25, A24, A23, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_EXCLUDED, BL, YRS, blSum, FM, fyOf, epsRep, epsCore, exPs, weekly, grid, fwd, fwdCore, fwdW, stat, OWN, OWNC, OWNW, OWNP, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  SET, PEERS, P, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, subsets, k, shortName });
Object.assign(module.exports, require('./THERMAX.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house', FM.median, FM.troughYears, 'core', OWNC.med, 'allweekly', OWNW.med, 'post24', OWNP.med);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp, 'green', JSON.stringify(X.GREEN));
}
