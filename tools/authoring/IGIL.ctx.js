// IGIL initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model and
// IGIL.mult.js, checks the category revenue build and the other-income build against the engine, and computes peers, street and
// rating once. As of 30-Sep-2026; results basis Q1FY27 (Apr-Jun 2026).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IGIL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IGIL.json'), 'utf8'));
const MX = require('./IGIL.mult');
const { SHARES } = require('./IGIL.patch');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const L = M.fin.labels, b = A.labels.length - 1, YRS = F.years, AL = A.labels, ai = l => AL.indexOf(l);
const fin = (k, from = 'Dec23', to) => { const i0 = L.indexOf(from), i1 = to ? L.indexOf(to) + 1 : L.length; return { x: L.slice(i0, i1), v: M.fin[k].slice(i0, i1) }; };
const price = M.price.last, mcap = price * F.shares; // engine shares (FY26 PAT / EPS), as the cover
const Q1 = C.q1fy27, Y26 = C.fy26, BM26 = C.balanceMar26, SQ = SG.quarterly, SA = SG.annual;

// 1) Category revenue build: FY26 category revenue x category growth; growth of the total must equal the engine's revenueGrowth
const RB = ASJ.revenueBuild, KEYS = Object.keys(RB.base);
const BUILD = []; let cur = { ...RB.base }, tot0 = KEYS.reduce((s, k) => s + RB.base[k], 0);
YRS.forEach((y, i) => {
  const nx = Object.fromEntries(KEYS.map(k => [k, cur[k] * (1 + RB.growth[k][i] / 100)])), tot = KEYS.reduce((s, k) => s + nx[k], 0);
  const g = (tot / tot0 - 1) * 100;
  if (Math.abs(g - AS.revenueGrowth[i]) > 0.06) throw new Error(`IGIL revenue build ${y}: ${g.toFixed(2)}% vs revenueGrowth ${AS.revenueGrowth[i]}%`);
  BUILD.push({ y, ...nx, total: tot, growth: g, sales: F.sales[i], lgdShare: nx.lgd / tot * 100 + nx.lgdj / tot * 100 }); cur = nx; tot0 = tot;
});
const BASE_TOT = KEYS.reduce((s, k) => s + RB.base[k], 0);

// 2) Other-income build: yield on average gross cash (engine net cash + leases). Must equal assumptions and the engine.
const OB = ASJ.otherIncomeBuild, grossEnd = F.treasury.map(t => t + OB.leasesCr), y = OB.yieldPct / 100;
const OI = YRS.map((yy, i) => { const avg = i ? (grossEnd[i - 1] + grossEnd[i]) / 2 : (OB.grossCashMar26Cr + grossEnd[0]) / 2;
  const treas = i ? y * avg : OB.q1Fy27Cr + y * 0.75 * avg; return { y: yy, avg, total: treas }; });
OI.forEach((o, i) => {
  if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`IGIL other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
});
const netCash26 = A.cash[b] + (A.investments[b] || 0) - A.borrowings[b] + ASJ.otherTreasury.base;
if (Math.abs(netCash26 + OB.leasesCr - OB.grossCashMar26Cr) > 3) throw new Error(`IGIL Mar-26 cash bridge: engine ${netCash26.toFixed(1)}`);

// 3) Peers at the 30-Sep-2026 close (IGIL.mult.js) + Jun-26 quarter revenue growth; IGI's own row
const P = MX.P, PEERS = MX.PEERS;
const shortName = s => ({ IGIL: 'IGI', TITAN: 'Titan', KALYANKJIL: 'Kalyan Jewellers', DMART: 'DMart', TRENT: 'Trent', METROBRAND: 'Metro Brands', BATAINDIA: 'Bata India', PAGEIND: 'Page Industries', SENCO: 'Senco Gold', CDSL: 'CDSL', BSE: 'BSE', MCX: 'MCX', CAMS: 'CAMS', KFINTECH: 'KFin Technologies', CRISIL: 'CRISIL', ICRA: 'ICRA', CARERATING: 'CARE Ratings' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const ALLP = [...MX.SET, ...MX.CAP, ...MX.RAT];
const PG = Object.fromEntries(ALLP.map(s => { const q = raw(s).tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.IGIL = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap - netCash26) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2;
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps);
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
if (Math.abs(peMult * epsSep28 - mv('pe').value) > 0.5) throw new Error('IGIL P/E value does not equal multiple x Sep-28E EPS');

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, mcap, SHARES,
  Q1, Y26, BM26, SQ, SA, RB, KEYS, BUILD, BASE_TOT, OI, OB, grossEnd, netCash26, P, PEERS, shortName, PG, OWN, trailEps, trailEbitda, BM, mv, idx, sep, epsSep28, peMult, evMult,
  ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, buyBelow, sellAbove, ST, tps, medTp, epsCagrFwd };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, n1(r.total), pc1(r.growth), 'model', n0(r.sales), 'lab-grown share', n1(r.lgdShare)));
  console.log('OI', OI.map(o => [n1(o.total), n0(o.avg)]), 'grossEnd', grossEnd.map(n0), 'netCash26', n1(netCash26));
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med', medTp, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'own', JSON.stringify(OWN), 'trailEps', n2(trailEps), 'PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, v.yoy == null ? null : +v.yoy.toFixed(1)]))));
}
