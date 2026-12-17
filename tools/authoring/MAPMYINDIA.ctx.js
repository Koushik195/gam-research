// MAPMYINDIA initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model
// and MAPMYINDIA.mult.js, checks the product build (Map-led + IoT-led) and the other-income build against the engine, and
// computes peers, street and rating once. As of 30-Sep-2026; results basis Q1FY27 (Apr-Jun 2026).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MAPMYINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MAPMYINDIA.json'), 'utf8'));
const MX = require('./MAPMYINDIA.mult');
const { SHARES_MAR26 } = require('./MAPMYINDIA.patch');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const L = M.fin.labels, b = A.labels.length - 1, YRS = F.years, AL = A.labels, ai = l => AL.indexOf(l);
const fin = (k, from = 'FY21', to) => { const i0 = L.indexOf(from), i1 = to ? L.indexOf(to) + 1 : L.length; return { x: L.slice(i0, i1), v: M.fin[k].slice(i0, i1) }; };
const price = M.price.last, shares = F.shares, mcap = price * SHARES_MAR26;
const Q1 = C.q1fy27, Y26 = C.fy26, PB = ASJ.productBuild;

// 1) Product build: Map-led and IoT-led revenue and EBITDA (company basis), less the JV loss = Screener-basis EBITDA
const BUILD = []; let mp = PB.fy26.mapLed, io = PB.fy26.iotLed;
YRS.forEach((y, i) => {
  const m0 = mp, i0 = io; mp *= 1 + PB.mapGrowthPct[i] / 100; io *= 1 + PB.iotGrowthPct[i] / 100;
  const me = mp * PB.mapMarginPct[i] / 100, ie = io * PB.iotMarginPct[i] / 100;
  BUILD.push({ y, map: mp, iot: io, mapG: PB.mapGrowthPct[i], iotG: PB.iotGrowthPct[i], sales: mp + io, growth: ((mp + io) / (m0 + i0) - 1) * 100, mapE: me, iotE: ie, mapM: PB.mapMarginPct[i], iotM: PB.iotMarginPct[i],
    ebitdaCo: me + ie, jv: PB.jvLossCr[i], ebitda: me + ie - PB.jvLossCr[i], pctCo: (me + ie) / (mp + io) * 100, pct: (me + ie - PB.jvLossCr[i]) / (mp + io) * 100, iotShare: io / (mp + io) * 100 });
});
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.003) throw new Error(`MAPMYINDIA revenue build ${r.y}: Rs${r.sales.toFixed(1)} cr vs model Rs${F.sales[i].toFixed(1)} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.004) throw new Error(`MAPMYINDIA EBITDA build ${r.y}: Rs${r.ebitda.toFixed(1)} cr vs model Rs${F.ebitda[i].toFixed(1)} cr`);
});

// 2) Other-income build: yield on average treasury (engine net cash less start-up/strategic stakes) + small items; FY27E keeps
//    the Q1 actual. Must equal assumptions and the engine (engine treasury yield is zero).
const OB = ASJ.otherIncomeBuild;
const netCash26 = A.cash[b] + A.investments[b] - A.borrowings[b] + ASJ.otherTreasury.base;
const treasEnd = [netCash26, ...F.treasury].map(t => t - OB.strategicCr);
const OI = YRS.map((y, i) => {
  const avg = (treasEnd[i] + treasEnd[i + 1]) / 2;
  const treas = i ? OB.yieldPct / 100 * avg : OB.yieldPct / 100 * 0.75 * avg;
  const q1 = i ? 0 : OB.q1Fy27Total;
  return { y, treas, q1, misc: OB.miscCr[i], total: treas + q1 + OB.miscCr[i], avg };
});
OI.forEach((o, i) => {
  if (Math.abs(o.total - AS.otherIncome[i]) > 1) throw new Error(`MAPMYINDIA other income ${o.y}: build ${o.total.toFixed(1)} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`MAPMYINDIA other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
});
if (Math.abs(netCash26 + A.borrowings[b] - Y26.cashCr.total) > 3) throw new Error(`MAPMYINDIA Mar-26 cash bridge: engine ${netCash26.toFixed(1)}`);
// EPS with and without other income (after tax at the year's rate, on the year's shares)
const shOf = i => A.pat[i] / A.eps[i];
const EPSX = [...['FY24', 'FY25', 'FY26'].map(y => { const i = ai(y), oi = A.otherIncome[i] * (1 - A.taxPct[i] / 100) / shOf(i); return { y, eps: A.eps[i], oi, core: A.eps[i] - oi }; }),
  ...YRS.map((y, i) => { const oi = F.otherIncome[i] * (1 - AS.taxRate[i] / 100) / shares; return { y, eps: F.eps[i], oi, core: F.eps[i] - oi }; })];

// 3) Peers at the 30-Sep-2026 close (from MAPMYINDIA.mult.js) + Jun-26 quarter revenue growth; own row
const P = MX.P, PEERS = MX.PEERS, PRODP = MX.PRODP, SET = MX.SET, PROD = MX.PROD;
const shortName = s => ({ MAPMYINDIA: 'MapmyIndia', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', KPITTECH: 'KPIT Technologies', TATAELXSI: 'Tata Elxsi', INTELLECT: 'Intellect Design', NEWGEN: 'Newgen Software' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries([...SET, ...PROD].map(s => { const R = raw(s), q = R.tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.MAPMYINDIA = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap - netCash26) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = 1/2 FY28E + 1/2 FY29E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28;
const tpRaw = peMult * epsSep28, upRaw = (tpRaw / price - 1) * 100;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps);
const STN = ST.filter(s => s.date >= '2026-05-19'), medTpNew = MX.medOf(STN.map(s => s.tp)); // since the FY26 results
const nPos = ST.filter(s => /Buy|Add|Positive|Outperform|Overweight/i.test(s.rating || '')).length, jm = ST.find(s => /JM/.test(s.broker)), ari = ST.find(s => /Arihant/.test(s.broker));
const CONS = D.street.estimates['Bloomberg consensus (in JM\'s note)'], JME = D.street.estimates['JM Financial'];
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // FY23-26
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
if (Math.abs(peMult * epsSep28 - mv('pe').value) > 0.5) throw new Error('MAPMYINDIA P/E value does not equal multiple x Sep-28E EPS');

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, shares, mcap, SHARES_MAR26,
  Q1, Y26, PB, BUILD, OI, OB, treasEnd, netCash26, EPSX, P, PEERS, PRODP, SET, PROD, shortName, PG, OWN, trailEps, trailEbitda, BM, mv, idx, sep, epsSep28, peMult, evMult,
  ebitdaSep28, netCashSep28, fwdNow, peSepNow, tpRaw, upRaw, rating, buyBelow, sellAbove, ST, STN, tps, medTp, medTpNew, nPos, jm, ari, CONS, JME, epsCagrHist, epsCagrFwd };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, 'map', n1(r.map), 'iot', n1(r.iot), '| sales', n1(r.sales), pc1(r.growth), '| EBITDA co', n1(r.ebitdaCo), n1(r.pctCo) + '%', 'scr', n1(r.ebitda), r.pct.toFixed(4) + '%'));
  console.log('OI', OI.map(o => [n1(o.treas), n1(o.q1), n1(o.total), n0(o.avg)]), 'treasEnd', treasEnd.map(n0), 'netCash26', n1(netCash26));
  console.log('tp', V.tp, n1(V.upside), rating, 'raw', n1(tpRaw), n1(upRaw), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med', medTp, 'new', medTpNew, 'n', tps.length, 'pos', nPos, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'own', JSON.stringify(OWN), 'EPSX', JSON.stringify(EPSX.map(e => [e.y, n2(e.eps), n2(e.oi), n2(e.core)])));
}
