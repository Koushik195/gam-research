// Zen Technologies initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
//
// ===== METHOD ==================================================================================================
// PRIMARY: P/E on Sep-28E EPS (½ FY28E + ½ FY29E), the street's method: every broker that discloses one uses P/E on FY28E or
//   Sep-28E EPS (ICICI Direct 40x, Choice 35x, Elara 32x, Motilal Oswal 30x Sep-28E; Antique n.d.).
// PEER SET: the final defence/aerospace set at the top of HAL.ctx.js (04-Dec-2026): HAL, BEL, BDL, MAZDOCK, GRSE, SOLARINDS,
//   MIDHANI. ZENTEC is not in it, so all seven are used (COCHINSHIP, BEML trough-distorted; DATAPATTNS recent listing).
// OWN MULTIPLE (turnaround rule, PLAYBOOK §7c, 24-Nov-2026): EPS was near zero in FY21 (Rs0.39) and FY22 (Rs0.25), then broke
//   structurally upward: FY23 Rs5.38, FY24 Rs15.22, FY25 Rs31.04, FY26 Rs21.43. The house trough rule removes only forward years
//   FY21-22 (dates before Apr-2021, outside the window), so the since-Apr-2021 median keeps Apr-2021 to Mar-2023 dates, when the
//   market priced a company with almost no earnings and the realised forward P/E was ~13x (FY24 EPS jumped 2.8x): it is dragged
//   down. The own window starts at the break, 1-Apr-2023: the first date whose last completed year (FY23, 20x FY22) was at the new
//   level and whose forward year (FY25) was too (SCHNEIDER / GVT&D analogue). It pairs with the peers' move over the same window.
//   House grid (every 5th weekly close, as forwardMedian) for the base; all weekly closes, the since-2021 median (with the
//   five-year peer move) and the 2024 / 2025 / last-12-month windows are sensitivity rows.
// TROUGH CHECK (FY26): EPS fell 31% to Rs21.43, but that is above half the best of FY23-25 (Rs15.52), so FY26 is not a trough year.
// SHARE COUNT: CCD preferential (Nov-2021, 40.6 lakh shares at Rs213, converted by May-2023) and the QIP (23-Aug-2024, 62.46 lakh
//   shares at Rs1,601, Rs1,000 cr). Screener's annual EPS uses weighted shares, so the P/E series needs no patch; the EV series
//   uses shares implied by each year's EPS and adds the QIP cash (Rs979.5 cr net) until the Mar-2025 book is public.
// ================================================================================================================
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const { DEF_SET, DEF_EXCLUDED } = require('./HAL.ctx');
const SYM = 'ZENTEC';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const CL = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', BREAK = '2023-04-01', W24 = '2024-04-01', W25 = '2025-04-01', R12 = '2025-10-01', QIP = '2024-08-23';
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
const Q1 = C.q1fy27, FY26 = C.fy26, G = C.guidance;
const b = A.labels.length - 1; // FY26 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
if (Math.abs(price - CL[SYM]) > 0.01) throw new Error(`${SYM} price ${price} vs close ${CL[SYM]}`);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E

// 1) Business-line build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], LINES = ['equipment', 'amc', 'subsidiaries'];
const LNAME = { equipment: 'Equipment (Zen standalone: simulators, counter-drone, hardware)', amc: 'AMC and services', subsidiaries: 'Subsidiaries (ARI, UTS, others)' };
const blSum = y => LINES.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`${SYM} businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error(`${SYM} FY26 business lines`);

// 2) Own one-year-forward P/E (Screener reported EPS history, our FY27-29E EPS; house grid = every 5th weekly close)
const FM = forwardMedian(SYM, M); // since Apr-2021: sensitivity (turnaround rule)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const trough = fy => { const pk = Math.max(...[epsRep[fy - 1], epsRep[fy - 2], epsRep[fy - 3]].filter(v => v != null)); return !(epsRep[fy] > 0) || epsRep[fy] < 0.5 * pk; };
const fy26Trough = trough(2026);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyAsof = weekly.filter(([d]) => d < ASOF).concat([[ASOF, CL[SYM]]]);
const series = pts => pts.filter(([d]) => !trough(fyOf(d))).map(([d, p]) => [d, Math.round(p / epsRep[fyOf(d)] * 10) / 10]).filter(x => x[0] >= '2019-04-01');
const fwd = series(grid), fwdW = series(weeklyAsof);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwd, BREAK); // base: since the break, house grid (SCHNEIDER / GVT&D precedent)
const OWNW = stat(fwdW, BREAK), OWN21 = stat(fwd, FROM), OWN24 = stat(fwd, W24), OWN25 = stat(fwd, W25), OWN12 = stat(fwdW, R12), OWNPRE = stat(fwd, FROM, '2023-03-31');
const byFY = fy => stat(fwdW, `${fy - 2}-04-01`, `${fy - 1}-03-31`); // dates whose forward year is fy
const fwdNow = price / F.eps[1], sepNow = price / sep(F.eps), fwd27 = price / F.eps[0];
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const SET = DEF_SET.filter(s => s !== SYM), EXCL = Object.keys(DEF_EXCLUDED), ALL = [...SET, ...EXCL];
const PEERS = peersAsOf([SYM, ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries([SYM, ...ALL].map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const drB = mvF(BREAK), dr5 = mvF(FIVE), dr24 = mvF(W24), dr25 = mvF(W25), dr12 = mvF(R12), evB = mvF(BREAK, 'ev');
const medB = Object.fromEntries([SYM, ...ALL].map(s => [s, medFrom(s, BREAK)])), med5 = Object.fromEntries([SYM, ...ALL].map(s => [s, medFrom(s, FIVE)]));
const setMed = dr => qmed(SET.map(s => dr[s]));
const sectorB = setMed(drB), sector5 = setMed(dr5), sectorEv = setMed(evB);
const subsets = { w24: setMed(dr24), w25: setMed(dr25), r12: setMed(dr12), noShipyards: qmed(SET.filter(s => !['MAZDOCK', 'GRSE'].includes(s)).map(s => drB[s])), electronics: qmed(['BEL', 'HAL', 'BDL'].map(s => drB[s])), withExcl: qmed(ALL.map(s => drB[s])) };
const k = 1 + sectorB / 100, k5 = 1 + sector5 / 100, kEv = 1 + sectorEv / 100;
const shortName = s => ({ ZENTEC: 'Zen Technologies', HAL: 'Hindustan Aeronautics', BEL: 'Bharat Electronics', BDL: 'Bharat Dynamics', MAZDOCK: 'Mazagon Dock', GRSE: 'Garden Reach Shipbuilders', SOLARINDS: 'Solar Industries', MIDHANI: 'Mishra Dhatu Nigam', COCHINSHIP: 'Cochin Shipyard', BEML: 'BEML', DATAPATTNS: 'Data Patterns' }[s] || s);

Object.assign(module.exports, { SYM, ROOT, RD, C, D, SG, M, S, CL, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, BREAK, W24, W25, R12, QIP, n0, n1, n2, pc, pc1, rup, half, medOf, qmed, sd, SA, SQ, QL, yr, Q1, FY26, G, b, price, shares, mcap, sep,
  BL, YRS, LINES, LNAME, blSum, FM, fyOf, epsRep, trough, fy26Trough, weekly, grid, fwd, fwdW, stat, OWN, OWNW, OWN21, OWN24, OWN25, OWN12, OWNPRE, byFY, fwdNow, sepNow, fwd27, trailEps, trailPe,
  SET, EXCL, ALL, DEF_EXCLUDED, PEERS, P, drB, dr5, dr24, dr25, dr12, evB, medB, med5, sectorB, sector5, sectorEv, subsets, k, k5, kEv, shortName });
Object.assign(module.exports, require('./ZENTEC.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'W', OWNW.med, '21', OWN21.med, 'house', FM.median, FM.troughYears, 'w24', OWN24.med, 'w25', OWN25.med, 'r12', OWN12.med, 'pre', OWNPRE.med, 'fy26Trough', fy26Trough);
  console.log('byFY', [2023, 2024, 2025, 2026, 2027, 2028].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('drB', JSON.stringify(Object.fromEntries(Object.entries(drB).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sectorB', sectorB.toFixed(2), '5y', sector5.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
