// Transformers and Rectifiers (India) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE. Read from BHEL.ctx.js's text (not require'd) and checked against the
// copy below. TARIL is not in it. Transformer-specific sensitivity: VOLTAMP (Voltamp Transformers, the listed transformer maker
// TARIL's annual report names as a rival; standalone, clean five-year EPS) alone and with CG Power.
// OWN MULTIPLE (rebased 14-Dec-2026; PLAYBOOK §4 rule as written): one-year-forward P/E since 1-Apr-2021 on the house grid x the peers'
// FIVE-YEAR move. House forwardMedian finds no trough year. The 24-Nov turnaround rule (loss or near-zero EPS before the break) does not
// apply: EPS was near zero only in FY20-22 (Rs0.02-0.53, ROE 0-4%); the two years before the FY25 jump (Rs7.14, 4.6x) were FY23-24, EPS
// Rs1.54-1.56 at a 9-11% ROE: low but normal, as HBLENGINE's FY22-23 (Rs3.4-3.6, ~10% ROE, with a near-zero FY21 behind it) was judged.
// The first forward EPS in the house window is FY23's, so no near-zero EPS ever enters the median as a denominator. 1-Dec regime-break
// rule: publish on the rule, show the windows from 1-Apr-2023 (the step-up in forward EPS), 1-Apr-2024, 1-Apr-2025 and the last 12
// months (each x the same-window peer move) as flagged sensitivities. An earlier draft used the Apr-2023 window as base (29.5x).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const SYM = 'TARIL';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01', W24 = '2024-04-01', W25 = '2025-04-01', R12 = '2025-10-01';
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
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'], TRANSF = ['VOLTAMP'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`TARIL: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = D.peers.excluded;

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].domestic + BL[y].exports;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`TARIL businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('TARIL FY26 business lines');

// 2) Own one-year-forward P/E (Screener reported EPS history, our FY27-29E EPS; house grid = every 5th weekly close)
const FM = forwardMedian(SYM, M); // since Apr-2021; no trough year
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = (pts, eps = epsRep) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(grid), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, FROM); // base: the house window since Apr-2021
if (Math.abs(OWN.med - FM.median) > 0.05) throw new Error(`TARIL own median ${OWN.med} vs house ${FM.median}`);
const OWN23 = stat(fwd, BREAK), OWNPREB = stat(fwd, FROM, '2023-03-31');
const OWNW = stat(fwdW, FROM), OWN24 = stat(fwd, W24), OWN25 = stat(fwd, W25), OWN12 = stat(fwdW, R12);
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const SET = EE_SET, ALL = [...SET, ...Object.keys(EE_EXCLUDED).filter(s => s !== 'ENRIN' && s !== SYM)], LIST = [...ALL, ...TRANSF];
const PEERS = peersAsOf([SYM, ...LIST], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries([SYM, ...LIST].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr24 = mvF(W24), dr25 = mvF(W25), dr12 = mvF(R12), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries([SYM, ...LIST].map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries([SYM, ...LIST].map(s => [s, medFrom(s, BREAK)]));
const setMed = dr => qmed(SET.map(s => dr[s]));
const sectorB = setMed(drB), sector5 = setMed(dr5), sectorEv = setMed(ev5);
const subsets = { w23: sectorB, w24: setMed(dr24), w25: setMed(dr25), r12: setMed(dr12), electrical: qmed(EE_ELECTRICAL.map(s => dr5[s])), capgoods: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => dr5[s])), withExcl: qmed(ALL.filter(s => s !== 'ABB').map(s => dr5[s])), voltamp: dr5.VOLTAMP, transf: qmed(['VOLTAMP', 'CGPOWER'].map(s => dr5[s])) };
const k = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ TARIL: 'Transformers & Rectifiers', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', 'GVT&D': 'GE Vernova T&D', SCHNEIDER: 'Schneider Electric Infra', BHEL: 'BHEL', KEC: 'KEC International', ENRIN: 'Siemens Energy India', VOLTAMP: 'Voltamp Transformers' }[s] || s);

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W24, W25, R12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, EE_EXCLUDED, TRANSF, BL, YRS, blSum, FM, fyOf, epsRep, series, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWN23, OWNPREB, OWN24, OWN25, OWN12, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, ALL, LIST, PEERS, P, dr5, drB, dr24, dr25, dr12, ev5, med5, medB, sectorB, sector5, sectorEv, subsets, k, kEv, shortName });
Object.assign(module.exports, require('./TARIL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'W', OWNW.med, 'w23', OWN23.med, OWN23.p25, OWN23.p75, 'preB', OWNPREB.med, 'w24', OWN24.med, 'w25', OWN25.med, 'r12', OWN12.med, 'house', FM.median, FM.medianAll, FM.troughYears);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sectorB', sectorB.toFixed(2), '5y', sector5.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
