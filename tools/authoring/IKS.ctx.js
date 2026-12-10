// IKS initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model and
// IKS.mult.js, checks the two-part revenue build (legacy IKS + TruBridge), the EBITDA build, the other-income build and the
// interest build against the engine, and computes peers, street and rating once. As of 30-Sep-2026; results basis Q1FY27.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IKS', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IKS.json'), 'utf8'));
const MX = require('./IKS.mult');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, Q = M.quarterly;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };
const L = M.fin.labels, b = A.labels.length - 1, YRS = F.years, AL = A.labels, ai = l => AL.indexOf(l);
const fin = (k, from = 'FY20', to) => { const i0 = L.indexOf(from), i1 = to ? L.indexOf(to) + 1 : L.length; return { x: L.slice(i0, i1), v: M.fin[k].slice(i0, i1) }; };
const price = M.price.last, shares = F.shares, mcap = price * require('./IKS.patch').SHARES_MAR26;
const Q1 = C.q1fy27, Y26 = C.fy26, TB = C.truBridge, BM26 = C.balanceMar26;

// 1) Revenue and EBITDA build: legacy IKS (US$ x effective hedged rate) + TruBridge (US$ x spot) = engine
const UB = ASJ.usdBuild, g = 1 + UB.legacyQoQPct / 100;
const legUsd = [UB.legacyQ1Fy27UsdM * (1 + g + g * g + g * g * g)]; legUsd[1] = legUsd[0] * (1 + UB.legacyGrowthPct[1] / 100); legUsd[2] = legUsd[1] * (1 + UB.legacyGrowthPct[2] / 100);
const LF = UB.legacyInrPerUsd, legInr = [UB.legacyQ1Fy27InrCr + (legUsd[0] - UB.legacyQ1Fy27UsdM) * LF.q2q4Fy27 / 10, legUsd[1] * LF.fy28 / 10, legUsd[2] * LF.fy29 / 10];
const tbInr = UB.truBridgeUsdM.map((u, i) => u * UB.truBridgeInrPerUsd[i] / 10);
const legEb = [UB.legacyQ1EbitdaCr + (legInr[0] - UB.legacyQ1Fy27InrCr) * UB.legacyMarginPct[0] / 100 - 0.75 * UB.associateLossCr[0] - UB.q2IntegrationCostCr,
  legInr[1] * UB.legacyMarginPct[1] / 100 - UB.associateLossCr[1], legInr[2] * UB.legacyMarginPct[2] / 100 - UB.associateLossCr[2]];
const tbEb = tbInr.map((v, i) => v * UB.truBridgeMarginPct[i] / 100);
const BUILD = YRS.map((y, i) => ({ y, legUsd: legUsd[i], legInr: legInr[i], tbUsd: UB.truBridgeUsdM[i], tbInr: tbInr[i], sales: legInr[i] + tbInr[i], legEb: legEb[i], tbEb: tbEb[i], ebitda: legEb[i] + tbEb[i] }));
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.002) throw new Error(`IKS revenue build ${r.y}: Rs${Math.round(r.sales)} cr vs model Rs${Math.round(F.sales[i])} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.003) throw new Error(`IKS EBITDA build ${r.y}: Rs${Math.round(r.ebitda)} cr vs model Rs${Math.round(F.ebitda[i])} cr`);
});
const legUsdGrowth = legUsd.map((u, i) => (u / (i ? legUsd[i - 1] : UB.fy26LegacyUsdM) - 1) * 100);
const totUsd = BUILD.map(r => r.legUsd + r.tbUsd);

// 2) Other-income build (sourced parts; _otherIncomeWhy). Must equal assumptions and the engine (treasury yield is zero).
const OB = ASJ.otherIncomeBuild;
const OI = YRS.map((y, i) => { const interest = i ? OB.grossCashCr[i] * OB.yieldPct / 100 : OB.q1Fy27 + OB.grossCashCr[0] * OB.yieldPct / 100 * 0.75;
  return { y, interest, misc: OB.unwindingMiscCr[i], total: interest + OB.unwindingMiscCr[i] }; });
OI.forEach((o, i) => {
  if (Math.abs(o.total - AS.otherIncome[i]) > 0.6) throw new Error(`IKS other income ${o.y}: parts ${o.total.toFixed(1)} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`IKS other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
});

// 3) Interest build on the engine's net-debt path: gross borrowings = -treasury + gross cash + investments - leases
const IB = ASJ.interestBuild, gClose = IB.debtAtCloseUsdM * IB.inrPerUsdAtClose / 10;
const grossDebt = F.treasury.map((t, i) => -t + OB.grossCashCr[i] + IB.investmentsCr - IB.leasesCr);
const avgDebt = [(gClose + grossDebt[0]) / 2, (grossDebt[0] + grossDebt[1]) / 2, (grossDebt[1] + grossDebt[2]) / 2];
const INT = YRS.map((y, i) => ({ y, avg: avgDebt[i], rate: IB.ratePct[i], loan: avgDebt[i] * IB.ratePct[i] / 100 * (i ? 1 : 265 / 365), q1: i ? 0 : IB.q1Fy27, lease: IB.leaseInterestCr[i], fees: IB.feeAmortisationCr[i] }))
  .map(r => ({ ...r, total: r.loan + r.q1 + r.lease + r.fees }));
INT.forEach((r, i) => { if (Math.abs(r.total - F.interest[i]) > 3) throw new Error(`IKS interest ${r.y}: build ${r.total.toFixed(1)} vs model ${F.interest[i]}`); });
const netDebtExLeases = grossDebt.map((d, i) => d - OB.grossCashCr[i]);
const daTarget = [140 + 18.8 * 95.8 / 10, 146 + 26 * 96.9 / 10, 152 + 26.5 * 98.35 / 10];

// 4) Peers at the 30-Sep-2026 close (from IKS.mult.js) + Jun-26 quarter revenue growth; IKS's own row
const P = MX.P, PEERS = MX.PEERS, HCP = MX.HCP, SET = MX.SET, HC = MX.HC;
const shortName = s => ({ IKS: 'IKS Health', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', FSL: 'Firstsource', ECLERX: 'eClerx', SAGILITY: 'Sagility' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries([...SET, ...HC].map(s => { const R = raw(s), q = R.tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.IKS = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap + A.borrowings[b] - A.cash[b] - A.investments[b]) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 5) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = 1/2 FY28E + 1/2 FY29E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28, at = m => Math.round(m * epsSep28 / 10) * 10;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers.filter(s => s.date <= ASOF), STP = ST.filter(s => s.postDeal), tps = STP.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps), medAll = MX.medOf(ST.map(s => s.tp));
const nPos = ST.filter(s => /Buy|Add|Positive|Outperform/i.test(s.rating || '')).length, idir = ST.find(s => /ICICI Direct/.test(s.broker)), mosl = ST.find(s => /Motilal/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // FY23-26
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
const restTop10 = [Q1.revenueCr - Q1.top10Cr, C.q1fy27.q1Fy26.revenueCr - Q1.top10Q1Fy26Cr];

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, shares, mcap,
  Q1, Y26, TB, BM26, UB, BUILD, legUsdGrowth, totUsd, OI, INT, grossDebt, netDebtExLeases, daTarget, P, PEERS, HCP, SET, HC, shortName, PG, OWN, trailEps, BM, mv, idx, sep, epsSep28, peMult, evMult,
  ebitdaSep28, netCashSep28, fwdNow, peSepNow, at, rating, buyBelow, sellAbove, ST, STP, tps, medTp, medAll, nPos, idir, mosl, epsCagrHist, epsCagrFwd, restTop10 };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, 'leg US$', n1(r.legUsd), 'Rs', n0(r.legInr), '| TB US$', r.tbUsd, 'Rs', n0(r.tbInr), '| sales', n0(r.sales), '| EBITDA leg', n0(r.legEb), 'TB', n0(r.tbEb), '=', n0(r.ebitda)));
  console.log('legUsdGrowth', legUsdGrowth.map(n1), 'OI', OI.map(o => n1(o.total)), 'INT', INT.map(r => `${n0(r.total)} (avg ${n0(r.avg)})`), 'grossDebt', grossDebt.map(n0), 'ndExL', netDebtExLeases.map(n0), 'daTarget', daTarget.map(n0), 'eng dep', F.dep);
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, Math.round(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med post', medTp, 'all', medAll, 'n', tps.length, 'pos', nPos, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'own', JSON.stringify(OWN), 'PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, v.yoy == null ? null : +v.yoy.toFixed(1)]))), 'rest', restTop10);
}
