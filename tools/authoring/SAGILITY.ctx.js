// SAGILITY initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model and
// SAGILITY.mult.js, checks the US$ revenue build, the EBITDA build (adjusted EBITDA less earn-outs and share-based pay), the
// other-income build (incl. its gross-cash path against the engine) and the interest build against the engine, and computes
// peers, street and rating once. As of 30-Sep-2026; results basis Q1FY27.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SAGILITY', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SAGILITY.json'), 'utf8'));
const MX = require('./SAGILITY.mult');
const { SHARES_SEP26 } = require('./SAGILITY.patch');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const L = M.fin.labels, b = A.labels.length - 1, YRS = F.years, AL = A.labels, ai = l => AL.indexOf(l);
const fin = (k, from = 'FY23', to) => { const i0 = L.indexOf(from), i1 = to ? L.indexOf(to) + 1 : L.length; return { x: L.slice(i0, i1), v: M.fin[k].slice(i0, i1) }; };
const price = M.price.last, shares = F.shares, mcap = price * SHARES_SEP26;
const Q1 = C.q1fy27, Y26 = C.fy26, BM26 = C.balanceMar26, UB = ASJ.usdBuild;

// 1) Revenue and EBITDA build: steady-state US$ (+ssQoQ a quarter) + seasonal, at the house rupee path; adjusted margin less
//    earn-outs, SARs and ESOS = engine EBITDA (FX sits in other income)
const g = 1 + UB.ssQoQPct / 100, u2 = UB.q1Fy27UsdM * g, u3 = u2 * g, u4 = u3 * g, FX = UB.inrPerUsd;
const usd = [UB.q1Fy27UsdM + u2 + u3 + u4 + UB.seasonalUsdM[0] + UB.seasonalUsdM[1]]; usd[1] = usd[0] * (1 + UB.growthPct[1] / 100); usd[2] = usd[1] * (1 + UB.growthPct[2] / 100);
const revM = [UB.q1Fy27RevM + u2 * FX.q2Fy27 + (u3 + UB.seasonalUsdM[0]) * FX.h2Fy27 + (u4 + UB.seasonalUsdM[1]) * FX.h2Fy27, usd[1] * FX.fy28, usd[2] * FX.fy29];
const adjM = [UB.q1AdjEbitdaM + UB.adjMarginPct[0] / 100 * (revM[0] - UB.q1Fy27RevM), UB.adjMarginPct[1] / 100 * revM[1], UB.adjMarginPct[2] / 100 * revM[2]];
const BUILD = YRS.map((y, i) => ({ y, usd: usd[i], usdGrowth: (usd[i] / (i ? usd[i - 1] : UB.fy26UsdM) - 1) * 100, fx: revM[i] / usd[i], sales: revM[i] / 10, adj: adjM[i] / 10, adjPct: adjM[i] / revM[i] * 100,
  earnouts: UB.earnoutsM[i] / 10, sar: UB.sarM[i] / 10, esos: UB.esosM[i] / 10, ebitda: (adjM[i] - UB.earnoutsM[i] - UB.sarM[i] - UB.esosM[i]) / 10 }));
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.002) throw new Error(`SAGILITY revenue build ${r.y}: Rs${Math.round(r.sales)} cr vs model Rs${Math.round(F.sales[i])} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.003) throw new Error(`SAGILITY EBITDA build ${r.y}: Rs${Math.round(r.ebitda)} cr vs model Rs${Math.round(F.ebitda[i])} cr`);
});

// 2) Other-income build (sourced parts; _otherIncomeWhy). Must equal assumptions and the engine (treasury yield is zero), and its
//    average gross cash must match the engine's path (opening gross cash; closing = engine net cash + lease liabilities).
const OB = ASJ.otherIncomeBuild;
const OI = YRS.map((y, i) => { const treas = i ? OB.avgGrossCashCr[i] * OB.yieldPct / 100 : OB.q1Fy27ExFxCr + OB.avgGrossCashCr[0] * OB.yieldPct / 100 * 0.75;
  return { y, treas, dep: OB.securityDepositCr[i], fx: OB.fxCr[i], exc: OB.exceptionalCr[i], total: treas + OB.securityDepositCr[i] + OB.fxCr[i] + OB.exceptionalCr[i] }; });
const grossEnd = F.treasury.map((t, i) => t + OB.leasesEndCr[i]), grossAvg = grossEnd.map((e, i) => ((i ? grossEnd[i - 1] : OB.grossCashMar26Cr) + e) / 2);
OI.forEach((o, i) => {
  if (Math.abs(o.total - AS.otherIncome[i]) > 0.6) throw new Error(`SAGILITY other income ${o.y}: parts ${o.total.toFixed(1)} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`SAGILITY other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
  if (Math.abs(grossAvg[i] - OB.avgGrossCashCr[i]) > 15) throw new Error(`SAGILITY gross cash ${o.y}: build ${OB.avgGrossCashCr[i]} vs engine path ${grossAvg[i].toFixed(0)}`);
});

// 3) Interest build: 8% promoter bonds (redeemed Jul-2026 and Jan-2027) + lease interest
const IB = ASJ.interestBuild, INT = YRS.map((y, i) => ({ y, ncb: IB.ncbCr[i], lease: IB.leaseCr[i], total: IB.ncbCr[i] + IB.leaseCr[i] }));
INT.forEach((r, i) => { if (Math.abs(r.total - F.interest[i]) > 0.6) throw new Error(`SAGILITY interest ${r.y}: build ${r.total.toFixed(1)} vs model ${F.interest[i]}`); });
const daTarget = [518, 543, 562], amort = YRS.map(y => { const j = SG.goForward.y.indexOf(y.replace('E', '')); return (SG.goForward.amortCarveOut[j] + SG.goForward.amortAcquisitions[j]) / 10; });

// 4) Peers at the 30-Sep-2026 close (from SAGILITY.mult.js) + Jun-26 quarter revenue growth; Sagility's own row
const P = MX.P, PEERS = MX.PEERS, HCP = MX.HCP, SET = MX.SET, HC = MX.HC;
const shortName = s => ({ SAGILITY: 'Sagility', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', IKS: 'IKS Health', FSL: 'Firstsource', ECLERX: 'eClerx' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries([...SET, ...HC].map(s => { const R = raw(s), q = R.tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.SAGILITY = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap + A.borrowings[b] - A.cash[b] - A.investments[b]) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 5) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = 1/2 FY28E + 1/2 FY29E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps);
const nPos = ST.filter(s => /Buy|Add|Positive|Outperform|Overweight/i.test(s.rating || '')).length, mosl = ST.find(s => /Motilal/.test(s.broker)), emkay = ST.find(s => /Emkay/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // FY23-26
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
const adjEps = YRS.map((y, i) => MX.ADJ[2027 + i]);

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, shares, mcap, SHARES_SEP26,
  Q1, Y26, BM26, UB, BUILD, OI, INT, grossEnd, grossAvg, daTarget, amort, P, PEERS, HCP, SET, HC, shortName, PG, OWN, trailEps, trailEbitda, BM, mv, idx, sep, epsSep28, peMult, evMult,
  ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, buyBelow, sellAbove, ST, tps, medTp, nPos, mosl, emkay, epsCagrHist, epsCagrFwd, adjEps };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, 'US$', n1(r.usd), pc1(r.usdGrowth), 'fx', n2(r.fx), '| sales', n0(r.sales), '| adj', n0(r.adj), n1(r.adjPct) + '%', '| EBITDA', n0(r.ebitda)));
  console.log('OI', OI.map(o => n1(o.total)), 'grossAvg', grossAvg.map(n0), 'INT', INT.map(r => n1(r.total)), 'dep', F.dep, 'daTarget', daTarget, 'amort', amort);
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'adj', adjEps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med', medTp, 'n', tps.length, 'pos', nPos, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'own', JSON.stringify(OWN), 'PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, v.yoy == null ? null : +v.yoy.toFixed(1)]))));
}
