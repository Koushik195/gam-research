// Timken India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET (thin-peer rule): brokers group Timken with the bearing makers (MNCL: automotive components; ICICI Direct: capital
// goods). Of SKFINDIA, SCHAEFFLER and NRBBEARING only Schaeffler is usable: SKF India's FY26 EPS halves on the Jul-2025
// industrial demerger (SKFINDUS listed 2025), NRB's FY24 Rs144 cr exceptional gain / FY25 Rs35 cr charge distort its P/E series.
// Schaeffler's consolidated Screener P/E series starts Feb-2023 (standalone periods before are not charted: the same break as
// Timken's own), so its five-year median uses Screener's standalone series, saved in data/raw/TIMKEN/research/
// peer-SCHAEFFLER-standalone.json (standalone = the group before 2023; the two series agree since). One usable bearing name is
// fewer than three, so we widen to capital goods (BSE 500 Capital Goods; ICICI Direct capital-goods coverage): the set written
// by BHEL at the top of BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE), as AIAENG and HONAUT applied it.
// Base = Schaeffler + the six (all seven count; Timken is in neither). Sub-sets (capital goods only, auto components per
// MOTHERSON.ctx.js) are sensitivity rows.
// OWN MULTIPLE (PLAYBOOK §4): the house forwardMedian cannot read Timken's Screener data (annual columns to FY24 are labelled
// "Mar 2024 (S)", which its parser turns into NaN, so it returns only post-Apr-2023 points: FM.median below). We compute the
// same one-year-forward P/E on the same grid (every 5th weekly close to the as-of date, since 1-Apr-2021) with the suffix handled.
// No trough years (FY21 Rs19.0 is outside the window). One-off: FY25 EPS includes Rs7.66 a share of APA revenue and a tax
// reversal (AR FY25), so the base uses EPS before it (A18 batch practice); the reported-EPS median is a sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TIMKEN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TIMKEN.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'TIMKEN', 'screener.json'), 'utf8'));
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
const Q1 = C.q1fy27, FY26 = C.fy26, ONE = C.fy25OneOffs;

// 0) Peer sets: capital-goods six must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`TIMKEN: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const BEAR = ['SCHAEFFLER'], SET = [...BEAR, ...EE_SET];
if (SET.join() !== D.peers.base.join()) throw new Error('TIMKEN: deep.json peers.base differs from ctx');
const AUTO = D.peers.autoSet, BEAR_X = ['SKFINDIA', 'NRBBEARING'];

// 1) End-market build must sum to model revenue
const BL = AS.businessLines, YRS = ['FY27E', 'FY28E', 'FY29E'], BLK = ['rail', 'mobile', 'distribution', 'process', 'exports', 'other'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`TIMKEN businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('FY26') - A.sales[b]) > 2) throw new Error('TIMKEN FY26 business lines');

// 2) Own one-year-forward P/E (house method, suffix-safe): EPS by fiscal year from Screener (consolidated from FY25, standalone
//    = the whole company before), our FY27-29E; core = FY25 less the APA/tax one-off.
const FM = forwardMedian('TIMKEN', M); // broken on this data: post-Apr-2023 points only (shown for transparency)
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsRep = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { const m = p.match(/^Mar (\d{4})( \(S\))?$/); if (m) epsRep[+m[1]] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { epsRep[2000 + +y.slice(2, 4)] = F.eps[i]; });
const epsCore = { ...epsRep, 2025: epsRep[2025] - ONE.epsImpact };
const trough = (E, fy) => { const prev = [E[fy - 1], E[fy - 2], E[fy - 3]].filter(v => v != null); const pk = prev.length ? Math.max(...prev) : null; return !(E[fy] > 0) || (pk > 0 && E[fy] < 0.5 * pk); };
const grid = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0); // = house forwardSeries grid
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const series = (E, pts) => pts.map(([d, p]) => [d, E[fyOf(d)] > 0 ? Math.round(p / E[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2019-04-01');
const fwdCoreG = series(epsCore, grid).filter(([d]) => !trough(epsCore, fyOf(d))), fwdRepG = series(epsRep, grid).filter(([d]) => !trough(epsRep, fyOf(d)));
const troughYears = [...new Set(series(epsCore, grid).filter(([d]) => d >= FROM && trough(epsCore, fyOf(d))).map(([d]) => `FY${String(fyOf(d)).slice(2)}`))];
const fwd = series(epsCore, weekly), fwdRep = series(epsRep, weekly);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(fwdCoreG, FROM), OWNR = stat(fwdRepG, FROM), OWNP = stat(fwdCoreG, POST), OWNW = stat(fwd, FROM);
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`); // dates inside fiscal year fy
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over a window (sector-factor.js)
const ALL = ['TIMKEN', ...SET, ...AUTO, ...BEAR_X];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
// asof-peers reads only March years: fill Schaeffler's (December year-end) CY2025 revenue, margin and ROE from its own data
{ const SS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SCHAEFFLER', 'screener.json'), 'utf8')), pl2 = SS.tables['profit-loss'], bs2 = SS.tables['balance-sheet'];
  const i = pl2.periods.indexOf('Dec 2025'), nw = p => { const j = bs2.periods.indexOf(p); return bs2.rows['Equity Capital'][j] + bs2.rows.Reserves[j]; };
  if (P.SCHAEFFLER && i >= 0) Object.assign(P.SCHAEFFLER, { fy: 'CY25', revenue: pl2.rows.Sales[i], ebitdaMargin: Math.round(pl2.rows['Operating Profit'][i] / pl2.rows.Sales[i] * 1000) / 10, roe: Math.round(pl2.rows['Net Profit'][i] / ((nw('Dec 2025') + nw('Dec 2024')) / 2) * 1000) / 10 }); }
const scr = sym => JSON.parse(fs.readFileSync(sym === 'SCHAEFFLER' ? path.join(RD, 'peer-SCHAEFFLER-standalone.json') : sym === 'TIMKEN' ? path.join(ROOT, 'data', 'raw', 'TIMKEN', 'screener.json') : path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.filter(s => s !== 'TIMKEN').map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALL.filter(s => s !== 'TIMKEN').map(s => [s, medFrom(s, FIVE)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const cg5 = qmed(EE_SET.map(s => dr5[s])), auto5 = qmed(AUTO.map(s => dr5[s])), autoBear5 = qmed([...AUTO, ...BEAR].map(s => dr5[s]));
const k = 1 + sector5 / 100;
const shortName = s => ({ TIMKEN: 'Timken India', SCHAEFFLER: 'Schaeffler India', SKFINDIA: 'SKF India', NRBBEARING: 'NRB Bearings', CUMMINSIND: 'Cummins India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', UNOMINDA: 'Uno Minda', SONACOMS: 'Sona BLW', ENDURANCE: 'Endurance Tech', MSUMI: 'Motherson Sumi Wiring', TIINDIA: 'Tube Investments', ZFCVINDIA: 'ZF CV Systems' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, price, shares, mcap, sep, Q1, FY26, ONE,
  EE_SET, BEAR, SET, AUTO, BEAR_X, BL, YRS, BLK, blSum, FM, fyOf, epsRep, epsCore, weekly, grid, fwd, fwdRep, stat, OWN, OWNR, OWNP, OWNW, troughYears, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe,
  ALL, PEERS, P, dr5, drP, ev5, med5, sector5, sectorP, sectorEv, cg5, auto5, autoBear5, k, shortName };
Object.assign(module.exports, require('./TIMKEN.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'rep', OWNR.med, 'post23', OWNP.med, 'weekly', OWNW.med, 'houseBroken', FM.median, FM.series.length, 'trough', troughYears);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${byFY(y).med}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), 'ev', sectorEv.toFixed(2), 'cg', cg5.toFixed(2), 'auto', auto5.toFixed(2), 'autoBear', autoBear5.toFixed(2));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
