// Schaeffler India initiation: shared context for the Part B files. As of 30-Sep-2026 (Q2CY26 basis; December year-end).
// PEER SET (thin-peer rule, mirrors the published TIMKEN report): Timken India is the only usable listed bearing peer (SKF India's
// FY26 EPS halves on the Jul-2025 industrial demerger; NRB's FY24/FY25 exceptional items distort its P/E), so the set widens to the
// six capital-goods names written at the top of BHEL.ctx.js. Base = TIMKEN + the six. Timken's consolidated Screener P/E series is
// negative before Feb-2026 (standalone "(S)" columns), so its five-year median uses Screener's standalone series, saved in
// data/raw/SCHAEFFLER/research/peer-TIMKEN-standalone.json (fetched with --standalone into scratch; data to 30-Sep-2026 used only).
// Sensitivities: raw sector-factor.js on the consolidated files, capital-goods six only, SKF India added, auto-components set
// (UNOMINDA/SONACOMS/RKFORGE reports less Schaeffler, BHARATFORG and GABRIEL excluded as there).
// OWN MULTIPLE (PLAYBOOK §4, §7d): house forwardMedian('SCHAEFFLER') = price / next full calendar year's EPS, every 5th weekly
// close since 1-Apr-2021. Every point inside the window uses CY22 or later EPS (Screener's consolidated columns); the standalone
// "(S)" columns (CY14-CY21) feed only points before Apr-2021. No trough years. Percentiles from the same series.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SCHAEFFLER', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SCHAEFFLER.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'SCHAEFFLER', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2023-01-01', L12 = '2025-10-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const medOf = arr => { const s = [...arr].sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1; // CY25 index
const ix = l => A.labels.indexOf(l);
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => a[1] * 0.25 + a[2] * 0.75; // Sep-28E = ¼ CY27E + ¾ CY28E
const H1 = C.h1cy26, CY = C.cy25, RP = C.relatedParty;

// 0) Peer sets: capital-goods six must match BHEL.ctx.js; base must match deep.json
const EE_SET = ['CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE'];
const bhelTxt = fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8');
const bhelSet = JSON.parse((bhelTxt.match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhelSet.join() !== EE_SET.join()) throw new Error(`SCHAEFFLER: peer set differs from BHEL.ctx.js: ${bhelSet}`);
const BEAR = ['TIMKEN'], SET = [...BEAR, ...EE_SET];
if (SET.join() !== D.peers.base.join()) throw new Error('SCHAEFFLER: deep.json peers.base differs from ctx');
const AUTO = D.peers.autoSet, BEAR_X = ['SKFINDIA'];

// 1) Division build must sum to model revenue
const BL = AS.businessLines, YRS = ['CY26E', 'CY27E', 'CY28E'], BLK = ['at', 'vls', 'bis', 'icx', 'other'];
const blSum = y => BLK.reduce((s, k) => s + BL[y][k], 0);
YRS.forEach((y, i) => { if (Math.abs(blSum(y) / F.sales[i] - 1) > 0.003) throw new Error(`SCHAEFFLER businessLines ${y} ${blSum(y)} vs ${F.sales[i]}`); });
if (Math.abs(blSum('CY25') - A.sales[b]) > 2) throw new Error('SCHAEFFLER CY25 business lines');

// 2) Own one-year-forward P/E (house): next full calendar year's EPS; our CY26E-CY28E for forecast years
const FM = forwardMedian('SCHAEFFLER', M);
const fyOf = d => +d.slice(0, 4) + 1;
const epsBy = {}; A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const fwd = weekly.map(([d, p]) => [d, epsBy[fyOf(d)] > 0 ? Math.round(p / epsBy[fyOf(d)] * 10) / 10 : null]).filter(x => x[1] != null && x[0] >= '2019-01-01');
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(FM.series, FROM), OWNP = stat(FM.series, POST), OWN12 = stat(FM.series, L12), OWNW = stat(fwd, FROM);
if (OWN.med !== FM.median) throw new Error(`SCHAEFFLER: own median ${OWN.med} vs house ${FM.median}`);
const byCY = y => stat(fwd, `${y}-01-01`, `${y}-12-31`);
const fwd26 = price / F.eps[0], fwd27 = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians over the window (sector-factor.js)
const ALL = [...SET, ...AUTO, ...BEAR_X];
const PEERS = peersAsOf(['SCHAEFFLER', ...ALL], ASOF), P = Object.fromEntries(PEERS.map(p => [p.symbol, p]));
const scr = (sym, raw) => JSON.parse(fs.readFileSync(sym === 'TIMKEN' && !raw ? path.join(RD, 'peer-TIMKEN-standalone.json') : path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe', raw) => { const v = (scr(sym, raw).charts?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe', raw) => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m, raw), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), ev5 = mvF(FIVE, 'ev'), dr12 = mvF(L12);
const timkenRaw = (P.TIMKEN.pe / medFrom('TIMKEN', FIVE, 'pe', true) - 1) * 100;
const med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const sector5 = qmed(SET.map(s => dr5[s])), sectorP = qmed(SET.map(s => drP[s])), sectorEv = qmed(SET.map(s => ev5[s])), sector12 = qmed(SET.map(s => dr12[s]));
const sectorRaw = qmed([timkenRaw, ...EE_SET.map(s => dr5[s])]);
const cg5 = qmed(EE_SET.map(s => dr5[s])), auto5 = qmed(AUTO.map(s => dr5[s])), skf5 = qmed([...SET, ...BEAR_X].map(s => dr5[s]));
const k = 1 + sector5 / 100;
const shortName = s => ({ TIMKEN: 'Timken India', SCHAEFFLER: 'Schaeffler India', SKFINDIA: 'SKF India', CUMMINSIND: 'Cummins India', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', MOTHERSON: 'Samvardhana Motherson', BOSCHLTD: 'Bosch', UNOMINDA: 'Uno Minda', SONACOMS: 'Sona BLW', ENDURANCE: 'Endurance Tech', MSUMI: 'Motherson Sumi Wiring', TIINDIA: 'Tube Investments', ZFCVINDIA: 'ZF CV Systems' }[s] || s);

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, L12, n0, n1, n2, pc, pc1, half, medOf, qmed, SA, SQ, QL, yr, b, ix, price, shares, mcap, sep, H1, CY, RP,
  EE_SET, BEAR, SET, AUTO, BEAR_X, BL, YRS, BLK, blSum, FM, fyOf, epsBy, weekly, fwd, stat, OWN, OWNP, OWN12, OWNW, byCY, fwd26, fwd27, sepNow, trailEps, trailPe,
  ALL, PEERS, P, dr5, drP, ev5, dr12, med5, timkenRaw, sector5, sectorP, sectorEv, sector12, sectorRaw, cg5, auto5, skf5, k, shortName };
Object.assign(module.exports, require('./SCHAEFFLER.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports;
  console.log('OWN', OWN, 'post23', OWNP.med, 'last12', OWN12.med, 'weekly', OWNW.med, 'house', FM.median, FM.series.length, 'trough', FM.troughYears);
  console.log('byCY', [2021, 2022, 2023, 2024, 2025, 2026].map(y => `${y}:${byCY(y).med}`).join(' '), 'now', n1(fwd26), n1(fwd27), n1(sepNow), 'trail', n1(trailPe));
  console.log('dr5', JSON.stringify(Object.fromEntries(Object.entries(dr5).map(([s, v]) => [s, v && +v.toFixed(1)]))), 'sector5', sector5.toFixed(2), 'raw', sectorRaw.toFixed(2), 'timkenRaw', timkenRaw.toFixed(1), 'P', sectorP.toFixed(2), '12m', sector12.toFixed(2), 'ev', sectorEv.toFixed(2), 'cg', cg5.toFixed(2), 'auto', auto5.toFixed(2), 'skf', skf5.toFixed(2));
  console.log('MULT', X.MULT, 'ALT', X.ALT, 'altTp', JSON.stringify(X.altTp), 'EV', X.EVS.med, X.evMULT, 'epsSep', X.epsSep, 'tp', V.tp, 'up', V.upside.toFixed(1), X.rating, 'medTp', X.medTp);
}
