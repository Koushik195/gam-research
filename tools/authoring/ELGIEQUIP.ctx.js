// Elgi Equipments initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET (thin-peer rule): the listed Indian compressor makers are Ingersoll-Rand (India) (INGERRAND) and Kirloskar Pneumatic
// (KIRLPNU, Screener standalone page: its consolidated page starts in FY25 and its consolidated P/E series before 2025 is broken,
// 100-335x); Atlas Copco India is unlisted. Two usable names are fewer than three, so we widen to the capital-goods set written
// at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), as TIMKEN, AIAENG and CARBORUNIV did.
// Base = the two compressor makers + the six (eight names; Elgi is in neither list). Excluded: KIRLOSENG (engines; standalone EPS
// cut by the Oct-2025 pumps transfer; 74.5x vs a 30x five-year median), SHAKTIPUMP (boom-bust EPS). Sensitivity rows: the two
// compressor makers; the six alone; pump makers (KSB, KIRLOSBROS).
// OWN MULTIPLE (PLAYBOOK §4): one-year-forward P/E since 1-Apr-2021 on the house grid (every 5th weekly close). One-offs are
// material in FY23 (Rs85 cr after tax, the Pattons US property sale: 23% of PAT) and smaller in FY26 (+Rs12.1 cr net: US property
// gain less labour-code charge and JV divestment loss) and Q1FY27 (-Rs5.4 cr restructuring), so per the A18 batch practice the base
// uses EPS before them; the house forwardMedian on reported EPS is a sensitivity row. No minorities (no patch).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ELGIEQUIP', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ELGIEQUIP.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ELGIEQUIP', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2023-04-01';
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

// 0) Peer sets: the capital-goods six must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`ELGIEQUIP: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const NAT = ['INGERRAND', 'KIRLPNU'], SET = [...NAT, ...EE_SET], PUMPS = ['KSB', 'KIRLOSBROS'], XCL = ['KIRLOSENG', 'SHAKTIPUMP'];
if (SET.join() !== D.peers.base.join()) throw new Error('ELGIEQUIP: deep.json peers.base differs from ctx');

// 1) Regional build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['india', 'americas', 'europe', 'australia', 'others', 'otherOp'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`ELGIEQUIP businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('ELGIEQUIP FY26 business lines');

// 2) Own one-year-forward P/E. Base = EPS before one-offs (after tax, per share); reported EPS (house forwardMedian) and all
//    weekly closes = sensitivities.
const FM = forwardMedian('ELGIEQUIP', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const pl = S.tables['profit-loss'], excS = S.schedules['profit-loss']['Net Profit']['Exceptional items AT'];
const epsRep = {}, shBy = {};
pl.periods.forEach((p, i) => { if (/^Mar \d{4}$/.test(p)) epsRep[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
A.labels.forEach((l, i) => { shBy[2000 + +l.slice(2)] = A.shares[i]; });
const EXC = Object.fromEntries(C.oneOffs.filter(o => !o.q).map(o => [o.fy, o.pat])); // FY22 9, FY23 85, FY26 12.1 (Rs cr, after tax)
const epsCore = {};
Object.keys(epsRep).forEach(y => { const ex = EXC[y] != null ? EXC[y] : (excS[`Mar ${y}`] || 0); epsCore[y] = epsRep[y] - ex / (shBy[y] || shares); });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; epsCore[2000 + +y.slice(2, 4)] = F.eps[i]; });
const troughOf = eps => fy => { const pk = Math.max(...[eps[fy - 1], eps[fy - 2], eps[fy - 3]].filter(v => v != null)); return !(eps[fy] > 0) || eps[fy] < 0.5 * pk; };
const trRep = troughOf(epsRep), trCore = troughOf(epsCore);
const weekly = S.charts.price.Price.filter(([d]) => d <= ASOF), grid = weekly.filter((_, i) => i % 5 === 0);
const weeklyX = weekly.at(-1)[0] < ASOF ? [...weekly, [ASOF, price]] : weekly;
const series = (eps, pts, tr) => pts.map(([d, p]) => [d, eps[fyOf(d)] > 0 && !(tr && tr(fyOf(d))) ? Math.round(p / eps[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2016-04-01');
const fwd = series(epsRep, grid, trRep), fwdCore = series(epsCore, grid, trCore), fwdCoreW = series(epsCore, weeklyX, trCore);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWNR = stat(fwd, FROM);
if (Math.abs(OWNR.med - FM.median) > 0.05) throw new Error(`ELGIEQUIP own median ${OWNR.med} vs house ${FM.median}`);
const OWN = stat(fwdCore, FROM), OWNW = stat(fwdCoreW, FROM), OWNP = stat(fwdCore, POST);
const coreTroughs = [...new Set(grid.filter(([d]) => d >= FROM).map(([d]) => fyOf(d)).filter(fy => trCore(fy)))].map(y => `FY${String(y).slice(2)}`);
const byFY = fy => stat(fwdCoreW, `${fy - 1}-04-01`, `${fy}-03-31`); // dates inside fiscal year fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians (sector-factor.js method)
const ALL = ['ELGIEQUIP', ...SET, ...PUMPS, ...XCL];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
// asof-peers reads only March years: fill KSB's (December year-end) CY2025 revenue, margin and ROE from its own data
{ const SS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KSB', 'screener.json'), 'utf8')), pl2 = SS.tables['profit-loss'], bs2 = SS.tables['balance-sheet'];
  const i = pl2.periods.indexOf('Dec 2025'), nw = p => { const j = bs2.periods.indexOf(p); return bs2.rows['Equity Capital'][j] + bs2.rows.Reserves[j]; };
  if (P.KSB && i >= 0) Object.assign(P.KSB, { fy: 'CY25', revenue: pl2.rows.Sales[i], ebitdaMargin: Math.round(pl2.rows['Operating Profit'][i] / pl2.rows.Sales[i] * 1000) / 10, roe: Math.round(pl2.rows['Net Profit'][i] / ((nw('Dec 2025') + nw('Dec 2024')) / 2) * 1000) / 10 }); }
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const subsets = { compressors: qmed(NAT.map(s => dr5[s])), capgoods: qmed(EE_SET.map(s => dr5[s])), pumps: qmed(PUMPS.map(s => dr5[s])), withPumps: qmed([...SET, ...PUMPS].map(s => dr5[s])) };
const k = 1 + sector5 / 100;
const shortName = s => ({ ELGIEQUIP: 'Elgi Equipments', INGERRAND: 'Ingersoll-Rand (India)', KIRLPNU: 'Kirloskar Pneumatic', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', KSB: 'KSB', KIRLOSBROS: 'Kirloskar Brothers', KIRLOSENG: 'Kirloskar Oil Engines', SHAKTIPUMP: 'Shakti Pumps' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26,
  EE_SET, NAT, SET, PUMPS, XCL, BL, YRS, BLK, blSum, FM, fyOf, epsRep, epsCore, EXC, weekly, grid, fwd, fwdCore, fwdCoreW, stat, OWN, OWNR, OWNW, OWNP, coreTroughs, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  ALL, PEERS, P, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, subsets, k, shortName };
Object.assign(module.exports, require('./ELGIEQUIP.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN core', OWN, 'reported(house)', FM.median, FM.troughYears, 'coreTroughs', coreTroughs, 'allweekly', OWNW.med, 'post23', OWNP.med);
  console.log('epsCore', JSON.stringify(Object.fromEntries(Object.entries(epsCore).filter(([y]) => y >= 2020).map(([y, v]) => [y, +v.toFixed(2)]))));
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2), JSON.stringify(subsets));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
