// Schneider Electric Infrastructure initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET: the final electrical-equipment / capital-goods set written by BHEL at the top of BHEL.ctx.js (04-Dec-2026):
// CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE (SCHNEIDER is not in it: BHEL excluded it as loss-distorted). Read from
// BHEL.ctx.js's text (not require'd) and checked against the copy below; the same set as GVT&D and POWERINDIA.
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): EPS was a loss every year FY15-FY21 (FY21 Rs-0.04) and near zero
// in FY22 (Rs1.16), then broke structurally upward: FY23 Rs5.17, FY24 Rs7.19, FY25 Rs11.20, FY26 Rs8.89. The trough rule leaves
// out nothing (house troughYears = []), so the since-2021 median keeps Apr-2021 to Mar-2023 dates, when the market priced a
// company with no earnings and forward P/E on the realised FY23-FY24 EPS was ~21x; it is dragged down. The own window starts at
// the break, 1-Apr-2023: the first date whose last completed year (FY23) was at the new level after the FY15-FY22 losses and
// near-zero year (GVT&D analogue: 1-Apr-2024 after FY24) and whose forward EPS (FY25) was too. It pairs with the peers' move over
// the same window. Since-2021 median = sensitivity; windows from 1-Apr-2022, 1-Apr-2024 and 1-Apr-2025 and the last 12 months too.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const SYM = 'SCHNEIDER';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01', W22 = '2022-04-01', W24 = '2024-04-01', W25 = '2025-04-01', R12 = '2025-10-01';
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
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'], EE_ELECTRICAL = ['CGPOWER', 'THERMAX'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`SCHNEIDER: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const EE_EXCLUDED = Object.fromEntries(Object.entries(D.peers.excluded).filter(([s]) => s !== SYM));

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'];
const blSum = y => BL[y].domestic + BL[y].exports;
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`SCHNEIDER businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('SCHNEIDER FY26 business lines');

// 2) Own one-year-forward P/E (Screener reported EPS history, our FY27-29E EPS; house grid = every 5th weekly close)
const FM = forwardMedian(SYM, M); // since Apr-2021, no trough years: sensitivity (turnaround rule)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const series = pts => pts.map(([d, p]) => [d, epsRep[fyOf(d)] > 0 ? Math.round(p / epsRep[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(grid), fwdW = series(weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid (GVT&D / POWERINDIA precedent)
const OWNW = stat(fwdW, BREAK), OWN22 = stat(fwd, W22), OWN24 = stat(fwd, W24), OWN25 = stat(fwd, W25), OWN12 = stat(fwdW, R12);
const OWN21 = { med: FM.median, medAll: FM.medianAll };
const byFY = fy => stat(fwd, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const SET = EE_SET, ALL = [...SET, ...Object.keys(EE_EXCLUDED).filter(s => s !== 'ENRIN')];
const PEERS = peersAsOf([SYM, ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries([SYM, ...ALL].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drB = mvF(BREAK), dr22 = mvF(W22), dr24 = mvF(W24), dr25 = mvF(W25), dr12 = mvF(R12), evB = mvF(BREAK, 'ev');
const med5 = Object.fromEntries([SYM, ...ALL].map(s => [s, medFrom(s, FIVE)])), medB = Object.fromEntries([SYM, ...ALL].map(s => [s, medFrom(s, BREAK)]));
const setMed = dr => qmed(SET.map(s => dr[s]));
const sectorB = setMed(drB), sector5 = setMed(dr5), sectorEv = setMed(evB);
const subsets = { w22: setMed(dr22), w24: setMed(dr24), w25: setMed(dr25), r12: setMed(dr12), electricalB: qmed(EE_ELECTRICAL.map(s => drB[s])), capgoodsB: qmed(SET.filter(s => !EE_ELECTRICAL.includes(s)).map(s => drB[s])), withExclB: qmed(ALL.map(s => drB[s])) };
const k = 1 + sectorB / 100, k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ SCHNEIDER: 'Schneider Electric Infra', 'GVT&D': 'GE Vernova T&D', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', ABB: 'ABB India', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', BHEL: 'BHEL', KEC: 'KEC International', ENRIN: 'Siemens Energy India' }[s] || s);

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W22, W24, W25, R12, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, A26, A25, Q1, FY26, b, price, shares, mcap, sep,
  EE_SET, EE_ELECTRICAL, EE_EXCLUDED, BL, YRS, blSum, FM, fyOf, epsRep, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWN22, OWN24, OWN25, OWN12, OWN21, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, ALL, PEERS, P, dr5, drB, dr22, dr24, dr25, dr12, evB, med5, medB, sectorB, sector5, sectorEv, subsets, k, k5, kEv, shortName });
Object.assign(module.exports, require('./SCHNEIDER.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'W', OWNW.med, 'w22', OWN22.med, 'w24', OWN24.med, 'w25', OWN25.med, 'r12', OWN12.med, 'house', FM.median, FM.troughYears);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drB', JSON.stringify(Object.fromEntries(Object.entries(drB).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sectorB', sectorB.toFixed(2), '5y', sector5.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
