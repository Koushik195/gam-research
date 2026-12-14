// Grindwell Norton (GNO) initiation: shared context for the Part B files. As of 30-Sep-2026 (Q1FY27 basis).
// PEER SET (thin-peer rule; decided before any multiple was computed). The natural set is the listed abrasives companies: CARBORUNIV
// (left out under the trough rule: trailing EPS is less than half of its three-year high, so its P/E is on depressed profit), Wendt
// India and Orient Abrasives (small, not in our data). That leaves no usable name, so the set widens to the capital-goods six used by
// the mirror report (CARBORUNIV.ctx.js, AIAENG.ctx.js): CGPOWER, THERMAX, LT, CUMMINSIND, KPIL, TRITURBINE (BHEL.ctx.js). Both
// brokers place GNO in a capital-goods coverage list. Every other reasonable group is a sensitivity row.
// OWN MULTIPLE (PLAYBOOK §4): one-year-forward P/E since 1-Apr-2021 on the house grid (valuation-blend forwardMedian) on reported
// EPS: no exceptional items of note, no trough years in the window.
const fs = require('fs');
const path = require('path');
const { forwardMedian } = require('./valuation-blend');
const { peersAsOf } = require('./asof-peers');
const ME = 'GRINDWELL', ROOT = path.join(__dirname, '..', '..'), RD = path.join(ROOT, 'data', 'raw', ME, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${ME}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', ME, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FIVE = '2021-09-30', POST = '2024-04-01', POST5 = '2025-04-01';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const dTxt = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][m - 1]}-${y}`; };
const half = x => Math.round(x * 2) / 2; // PLAYBOOK §7c: nearest half-turn
const qmed = a => { const s = [...a].filter(x => x != null).sort((x, y) => x - y); if (!s.length) return null; const i = (s.length - 1) / 2, lo = Math.floor(i); return s[lo] + (s[Math.ceil(i)] - s[lo]) * (i - lo); }; // sector-factor.js median
const SA = SG.annual, SQ = SG.quarterly, QL = SQ.map(q => q.q), yr = fy => SA.find(a => a.fy === fy);
const b = A.labels.length - 1, ix = l => A.labels.indexOf(l); // b = FY26
const price = M.price.last, shares = F.shares, mcap = price * shares;
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = ½ FY28E + ½ FY29E
const Q1 = C.q1fy27, F26 = C.fy26;

// 1) Segments must sum to model revenue
F.sales.forEach((s, i) => { const t = Object.values(F.seg).reduce((x, g) => x + g.revenue[i], 0); if (Math.abs(t / s - 1) > 0.002) throw new Error(`GRINDWELL segments ${i}: ${t} vs ${s}`); });

// 2) Own one-year-forward P/E
const FM = forwardMedian(ME, M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const epsBy = {}; A.labels.forEach((l, i) => { epsBy[2000 + +l.slice(2)] = A.eps[i]; }); F.years.forEach((y, i) => { epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const weekly = [...S.charts.price.Price.filter(([d]) => d < ASOF), [ASOF, price]];
const fe = ([d, p]) => [d, Math.round(p / epsBy[fyOf(d)] * 10) / 10], ok = x => x[0] >= FROM && Number.isFinite(x[1]);
const fwd = weekly.map(fe).filter(ok), house = S.charts.price.Price.filter(([d]) => d <= ASOF).filter((_, i) => i % 5 === 0).map(fe).filter(ok);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: v[Math.floor(v.length / 2)], p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const OWN = stat(house, FROM), OWNW = stat(fwd, FROM), OWNP = stat(fwd, POST), OWN5 = stat(fwd, POST5);
if (Math.abs(OWN.med - FM.median) > 0.06) throw new Error(`GRINDWELL own median ${OWN.med} vs house ${FM.median}`);
const byFY = fy => stat(fwd, `${fy - 1}-04-01`, `${fy}-03-31`);
const fwd27 = price / F.eps[0], fwdNow = price / F.eps[1], sepNow = price / sep(F.eps);
const trailEps = M.quarterly.eps.slice(-4).reduce((s, x) => s + x, 0), trailPe = price / trailEps;

// 3) Sector move: peers' trailing P/E (EV/EBITDA) at the 30-Sep close vs their own medians since 2021-09-30
const SIX = D.peers.set, CUMI = 'CARBORUNIV';
const bhel = JSON.parse((fs.readFileSync(path.join(__dirname, 'BHEL.ctx.js'), 'utf8').match(/const EE_SET = (\[[^\]]*\])/) || [])[1]?.replace(/'/g, '"') || '[]');
if (bhel.join() !== SIX.join()) throw new Error(`GRINDWELL: capital-goods set differs from BHEL.ctx.js: ${bhel}`);
const NEAR = ['HONAUT', 'PIDILITIND', 'SCHAEFFLER'], MMM = '3MINDIA', MNC = ['HONAUT', 'SCHAEFFLER', 'CUMMINSIND', 'BOSCHLTD', 'INGERRAND', 'KSB', 'VESUVIUS'], EXPO = ['AIAENG', 'ELGIEQUIP', 'TIMKEN'];
const ALL = [...new Set([ME, ...SIX, CUMI, ...NEAR, MMM, ...MNC, ...EXPO])];
const P = Object.fromEntries(peersAsOf(ALL, ASOF).map(p => [p.symbol, p]));
const PEERS = [ME, ...SIX, CUMI].map(s => P[s]);
// Schaeffler's five-year series is the standalone one saved by TIMKEN (its consolidated P/E starts Feb-2023), as 3MINDIA.ctx.js does
const scr = sym => JSON.parse(fs.readFileSync(sym === 'SCHAEFFLER' ? path.join(ROOT, 'data', 'raw', 'TIMKEN', 'research', 'peer-SCHAEFFLER-standalone.json') : path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8'));
const CH = Object.fromEntries(ALL.map(s => [s, scr(s).charts]));
const SER = { pe: ['pe', 'Price to Earning', 'pe'], ev: ['evEbitda', 'EV Multiple', 'evEbitda'] };
const medFrom = (sym, from, m = 'pe') => { const v = (CH[sym]?.[SER[m][0]]?.[SER[m][1]] || []).filter(([d, x]) => d >= from && d <= ASOF && x > 0).map(x => x[1]); return v.length ? qmed(v) : null; };
const mvF = (from, m = 'pe') => Object.fromEntries(ALL.map(s => { const md = medFrom(s, from, m), cur = P[s]?.[SER[m][2]]; return [s, cur && md ? (cur / md - 1) * 100 : null]; }));
const dr5 = mvF(FIVE), drP = mvF(POST), drP5 = mvF(POST5), ev5 = mvF(FIVE, 'ev'), med5 = Object.fromEntries(ALL.map(s => [s, medFrom(s, FIVE)]));
const mq = (set, dr = dr5) => qmed(set.map(s => dr[s]));
const sector5 = mq(SIX), sectorP = mq(SIX, drP), sectorP5 = mq(SIX, drP5), sectorEv = mq(SIX, ev5);
const alt5 = { cumi: mq([...SIX, CUMI]), timken: mq([...SIX, 'SCHAEFFLER']), near: mq(NEAR), nearMmm: mq([...NEAR, MMM]), wide: mq([...SIX, ...NEAR, MMM]), mnc: mq(MNC), expo: mq(EXPO) };
const k = 1 + sector5 / 100;
const NAMES = { GRINDWELL: 'Grindwell Norton', '3MINDIA': '3M India', HONAUT: 'Honeywell Automation', PIDILITIND: 'Pidilite', SCHAEFFLER: 'Schaeffler India', CARBORUNIV: 'Carborundum Universal', CGPOWER: 'CG Power', THERMAX: 'Thermax', LT: 'Larsen & Toubro', CUMMINSIND: 'Cummins India', KPIL: 'Kalpataru Projects', TRITURBINE: 'Triveni Turbine', BOSCHLTD: 'Bosch', INGERRAND: 'Ingersoll Rand', KSB: 'KSB', VESUVIUS: 'Vesuvius India', AIAENG: 'AIA Engineering', ELGIEQUIP: 'Elgi Equipments', TIMKEN: 'Timken India' };
const shortName = s => NAMES[s] || s;

module.exports = { dTxt, ME, ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, ASOF, ASOF_TXT, FROM, FIVE, POST, POST5, n0, n1, n2, pc, pc1, half, qmed, SA, SQ, QL, yr, b, ix, price, shares, mcap, sep, Q1, F26,
  FM, fyOf, epsBy, weekly, fwd, house, stat, OWN, OWNW, OWNP, OWN5, byFY, fwd27, fwdNow, sepNow, trailEps, trailPe, SIX, CUMI, NEAR, MMM, MNC, EXPO, ALL, P, PEERS, dr5, drP, ev5, med5, sector5, sectorP, sectorP5, sectorEv, alt5, k, shortName };
Object.assign(module.exports, require('./GRINDWELL.ctx2')(module.exports));

if (require.main === module) {
  const X = module.exports, r = o => JSON.stringify(o, (kk, v) => (typeof v === 'number' ? +v.toFixed(2) : v));
  console.log('OWN', r(OWN), 'weekly', OWNW.med, 'post', r(OWNP), 'house', FM.median, FM.troughYears);
  console.log('byFY', [2022, 2023, 2024, 2025, 2026, 2027].map(y => `FY${y - 2000}:${n1(byFY(y).med)}`).join(' '), 'now', n1(fwd27), n1(fwdNow), n1(sepNow), 'trail', n1(trailPe), n2(trailEps));
  console.log('dr5', r(dr5), 'cur', r(Object.fromEntries(ALL.map(s => [s, P[s]?.pe]))), 'sector5', r(sector5), 'P', r(sectorP), 'ev', r(sectorEv), r(alt5));
  console.log('MULT', r(X.MULT), 'ALT', r(X.ALT), 'altTp', r(X.altTp), 'EV', r(X.EVS), r(X.evMULT), 'epsSep', r(X.epsSep), 'tp', V.tp, 'up', n1(V.upside), X.rating, 'buy', X.buyBelow, 'sell', X.sellAbove, 'blend', r(V.blend.methods.map(m => [m.key, m.value])));
  console.log('shares', n2(shares), 'mcap', n0(mcap));
}
