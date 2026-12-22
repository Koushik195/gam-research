// ABB India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q2CY26 basis), December year.
// PEER SET: the house electrical-equipment / capital-goods set from BHEL.ctx.js (CGPOWER, THERMAX, LT, CUMMINSIND, KPIL,
// TRITURBINE); ABB is outside the set, so the sector move is the median of all six (P/E -2.45%, EV/EBITDA -4.15%: Team A's
// factors, reproduced 22-Dec-2026 with tools/authoring/sector-factor.js). Read from BHEL.ctx.js's text and checked.
// OWN MULTIPLE (PLAYBOOK §4, §7c, §7d): one-year-forward P/E (price / next full calendar year EPS) median since 1-Apr-2021, every
// 5th weekly close (the house forwardMedian grid). EPS BEFORE EXCEPTIONAL ITEMS: CY21 (+Rs121 cr gains on the Dodge business and
// property) and CY22 (+Rs339 cr turbocharger sale) carry large one-offs (17% and 25% of PBT), and CY26E carries the Rs1,442 cr
// Robotics gain; the base median uses Screener's "Profit excl Excep" (CY20-CY25) and our CY26E EPS before the Robotics gain,
// then our CY27E-CY28E EPS. The house forwardMedian on reported EPS is a sensitivity row. Trough rule: no trough years.
// Basis: Screener STANDALONE (the consolidated page is sparse; standalone = consolidated, see ABB.patch.js).
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ABB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ABB.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'ABB', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-01-01', R12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); };
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // CY25 index
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = 0.25 x CY27E + 0.75 x CY28E
const GAIN = 1442; // Robotics discontinued profit after tax, Q1CY26 (ABB.patch.js Q1GAIN)
const pat26core = F.pat[0] - GAIN, eps26core = pat26core / shares; // CY26E before the Robotics gain
const EPS_CORE = [eps26core, F.eps[1], F.eps[2]];

// 0) Peer set: must match BHEL.ctx.js
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`ABB: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const PWR = ['SIEMENS', 'POWERINDIA', 'ENRIN', 'HONAUT']; // power-equipment sensitivity set
const PWR_NOTE = { SIEMENS: 'September year (18-month period to Mar-2026); energy demerged Apr-2025', POWERINDIA: 'March year; listed Mar-2020', ENRIN: 'September year; listed 19-Jun-2025 (66 weekly points)', HONAUT: 'March year; listed for decades' };

// 1) Segment build must sum to model revenue
['CY26E', 'CY27E', 'CY28E'].forEach((y, i) => { const s = Object.values(F.seg).reduce((t, g) => t + g.revenue[i], 0); if (Math.abs(s / F.sales[i] - 1) > 0.001) throw new Error(`ABB segments ${y}`); });
if (Math.abs(A.sales[b] - 12503) > 2) throw new Error(`ABB: CY25 base ${A.sales[b]} is not the continuing Rs12,503 cr (patch not applied?)`);

// 2) Own one-year-forward P/E. Core EPS (before exceptional items) by calendar year; reported EPS for the sensitivity.
const sch = S.schedules['profit-loss']['Net Profit']['Profit excl Excep'], SH = 21.1908375;
const EPSX = {}; for (let y = 2019; y <= 2025; y++) EPSX[y] = sch[`Dec ${y}`] / SH;
EPSX[2026] = eps26core; EPSX[2027] = F.eps[1]; EPSX[2028] = F.eps[2];
const EPSR = {}; const pl = S.tables['profit-loss'];
pl.periods.forEach((p, i) => { if (/^Dec \d{4}$/.test(p)) EPSR[+p.slice(-4)] = pl.rows['EPS in Rs'][i]; });
F.years.forEach((y, i) => { EPSR[2000 + +y.slice(2, 4)] = F.eps[i]; });
const fyOf = d => +d.slice(0, 4) + 1; // December year: any date in year y looks at CY(y+1)
const trough = (E, fy) => { const pk = Math.max(...[E[fy - 1], E[fy - 2], E[fy - 3]].filter(v => v != null)); return !(E[fy] > 0) || E[fy] < 0.5 * pk; };
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const grid = weekly.filter((_, i) => i % 5 === 0 || i === weekly.length - 1); // house grid (every 5th weekly close)
const mk = (pts, E) => pts.map(([d, p]) => [d, E[fyOf(d)] > 0 ? Math.round(p / E[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null);
const fwd = mk(weekly, EPSX).filter(x => x[0] >= '2019-01-01'), fwdGrid = mk(grid, EPSX), fwdRep = mk(weekly, EPSR);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const troughFy = [...new Set(fwdGrid.filter(([d]) => d >= FROM && trough(EPSX, fyOf(d))).map(([d]) => `CY${String(fyOf(d)).slice(2)}`))];
const OWN = stat(fwdGrid.filter(([d]) => !trough(EPSX, fyOf(d))), FROM); // base: house grid since Apr-2021, core EPS
const FM = forwardMedian('ABB', M); // house function on Screener's reported EPS (CY21-22 with gains, CY26E with Robotics gain)
const OWNW = stat(fwd, FROM), OWNP = stat(fwd, POST), OWN12 = stat(fwd, R12), OWNREP = stat(fwdRep, FROM);
const byCY = y => stat(fwd, `${y}-01-01`, `${y}-12-31`); // dates inside calendar year y (forward = CY(y+1))
const fwdNow = price / F.eps[1], fwd26 = price / eps26core, sepNow = price / sep(F.eps);
const qEps = M.quarterly.eps.slice(-4), trailEps = qEps.reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their medians since 30-Sep-2021 (sector-factor.js)
const SET = EE_SET, ALL = ['ABB', ...SET, ...PWR];
const PEERS = peersAsOf(ALL, ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (scr(sym).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), dr12 = mvF(R12), ev5 = mvF(FIVE, 'ev');
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)])), evMed5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE, 'ev')]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sector12 = qmed(SET.map(s => dr12[s])), sectorEv = qmed(SET.map(s => ev5[s]));
const pwr5 = qmed(PWR.map(s => dr5[s])), pwrEv = qmed(PWR.map(s => ev5[s]));
const elec5 = qmed(['CGPOWER', 'THERMAX', 'CUMMINSIND'].map(s => dr5[s])), cap5 = qmed(['LT', 'KPIL', 'TRITURBINE'].map(s => dr5[s]));
// Team A's published factors (sector-factor.js on 22-Dec-2026, quartile median of the six rounded moves): used as the base;
// our in-file recomputation (unrounded inputs) must agree to within 0.1 point.
const FACTOR = { pe: -2.45, ev: -4.15 };
if (Math.abs(sector5 - FACTOR.pe) > 0.1 || Math.abs(sectorEv - FACTOR.ev) > 0.1) throw new Error(`ABB: sector factor drift ${sector5} / ${sectorEv}`);
const k = 1 + FACTOR.pe / 100, kEvF = 1 + FACTOR.ev / 100;
const shortName = s => ({ ABB: 'ABB India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', SIEMENS: 'Siemens', POWERINDIA: 'Hitachi Energy India', ENRIN: 'Siemens Energy India', HONAUT: 'Honeywell Automation' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, R12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, yr, b, price, shares, mcap, sep, GAIN, pat26core, eps26core, EPS_CORE,
  EE_SET, PWR, PWR_NOTE, EPSX, EPSR, fyOf, weekly, fwd, fwdGrid, fwdRep, stat, troughFy, OWN, FM, OWNW, OWNP, OWN12, OWNREP, byCY, fwdNow, fwd26, sepNow, trailEps, trailPe,
  SET, ALL, PEERS, P, dr5, drP, dr12, ev5, med5, evMed5, sector5, sectorP, sector12, sectorEv, pwr5, pwrEv, elec5, cap5, FACTOR, k, kEvF, shortName };
Object.assign(module.exports, require('./ABB.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'house(rep)', FM.median, 'weekly', OWNW.med, 'post', OWNP.med, '12m', OWN12.med, 'rep', OWNREP.med, 'trough', troughFy, FM.troughYears);
  console.log('byCY', [2021, 2022, 2023, 2024, 2025, 2026].map(y => `${y}:${byCY(y).med}`).join(' '), 'now CY26 core', n1(fwd26), 'CY27', n1(fwdNow), 'Sep28', n1(sepNow), 'trail', n1(trailPe), n1(trailEps));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'P', sectorP.toFixed(2), '12', sector12.toFixed(2), 'ev', sectorEv.toFixed(2), 'pwr', pwr5.toFixed(1), pwrEv.toFixed(1));
  console.log('EPSX', JSON.stringify(Object.fromEntries(Object.entries(EPSX).map(([y, v]) => [y, +v.toFixed(2)]))));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
