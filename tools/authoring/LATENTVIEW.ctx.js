// LATENTVIEW initiation: shared context for the Part B files (research.js, part2-4b). Loads the research JSONs, the built model
// and LATENTVIEW.mult.js, checks the US$ revenue build, the EBITDA build and the other-income build (incl. its treasury path)
// against the engine, and computes peers, street and rating once. As of 30-Sep-2026; results basis Q1FY27 (Apr-Jun 2026).
// IT peer set: PLAYBOOK §7c (TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS; TECHM excluded).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LATENTVIEW', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LATENTVIEW.json'), 'utf8'));
const MX = require('./LATENTVIEW.mult');
const { SHARES_ASOF } = require('./LATENTVIEW.patch');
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
const price = M.price.last, shares = F.shares, mcap = price * SHARES_ASOF;
const Q1 = C.q1fy27, Y26 = C.fy26, BM26 = C.balanceMar26, UB = ASJ.usdBuild, DP = C.decisionPoint;

// 1) Revenue and EBITDA build: Q1FY27 actual + Q2-Q4 at +qoq% a quarter (house rupee path), then yearly US$ growth; EBITDA =
//    Q1 actual + Q2-Q4 revenue x quarterly margins, then the yearly margin (Screener basis)
const g = UB.qoqPct.map(x => 1 + x / 100), q2 = UB.q1Fy27UsdM * g[0], q3 = q2 * g[1], q4 = q3 * g[2], FX = UB.inrPerUsd;
const usd = [UB.q1Fy27UsdM + q2 + q3 + q4]; usd[1] = usd[0] * (1 + UB.usdGrowthPct[1] / 100); usd[2] = usd[1] * (1 + UB.usdGrowthPct[2] / 100);
const qRev = [q2, q3, q4].map(u => u * FX.q2q4Fy27 / 10);
const rev = [UB.q1Fy27InrCr + qRev.reduce((s, x) => s + x, 0), usd[1] * FX.fy28 / 10, usd[2] * FX.fy29 / 10];
const ebd = [UB.q1Fy27EbitdaCr + qRev.reduce((s, r, i) => s + r * UB.marginQ2Q4Pct[i] / 100, 0), rev[1] * ASJ.ebitdaMargin[1] / 100, rev[2] * ASJ.ebitdaMargin[2] / 100];
const BUILD = YRS.map((y, i) => ({ y, usd: usd[i], usdGrowth: (usd[i] / (i ? usd[i - 1] : UB.fy26UsdM) - 1) * 100, fx: rev[i] * 10 / usd[i], sales: rev[i], ebitda: ebd[i], pct: ebd[i] / rev[i] * 100 }));
const QB = [['Q1FY27 (actual)', UB.q1Fy27UsdM, UB.q1Fy27InrCr, UB.q1Fy27EbitdaCr], ['Q2FY27E', q2, qRev[0], qRev[0] * UB.marginQ2Q4Pct[0] / 100], ['Q3FY27E', q3, qRev[1], qRev[1] * UB.marginQ2Q4Pct[1] / 100], ['Q4FY27E', q4, qRev[2], qRev[2] * UB.marginQ2Q4Pct[2] / 100]];
const guideUsd = UB.fy26UsdM * 1.12, cqgrNeeded = (() => { let lo = 0, hi = 0.2; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2, t = UB.q1Fy27UsdM * (1 + (1 + m) + (1 + m) ** 2 + (1 + m) ** 3); if (t < guideUsd) lo = m; else hi = m; } return lo * 100; })();
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.002) throw new Error(`LATENTVIEW revenue build ${r.y}: Rs${Math.round(r.sales)} cr vs model Rs${Math.round(F.sales[i])} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.003) throw new Error(`LATENTVIEW EBITDA build ${r.y}: Rs${Math.round(r.ebitda)} cr vs model Rs${Math.round(F.ebitda[i])} cr`);
});

// 2) Other-income build: 5% on average gross treasury (engine net cash + leases). Must equal assumptions and the engine
//    (engine treasury yield is zero).
const OB = ASJ.otherIncomeBuild;
const grossEnd = F.treasury.map(t => t + OB.leasesCr);
const OI = YRS.map((y, i) => {
  const avg = ((i ? grossEnd[i - 1] : OB.openingGrossCr) + grossEnd[i]) / 2;
  const total = i ? OB.yieldPct / 100 * avg : OB.q1Fy27Cr + OB.yieldPct / 100 * 0.75 * avg;
  return { y, avg, total, afterTax: total * (1 - ASJ.taxRate[i] / 100), perShare: total * (1 - ASJ.taxRate[i] / 100) / F.shares };
});
OI.forEach((o, i) => {
  if (Math.abs(o.total - AS.otherIncome[i]) > 0.6) throw new Error(`LATENTVIEW other income ${o.y}: parts ${o.total.toFixed(1)} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`LATENTVIEW other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`);
});
// Mar-26 bridge: Screener cash + investments + other deposits = company treasury; less leases, redemption liability, Healtheon
const netCash26 = A.cash[b] + A.investments[b] - A.borrowings[b] + ASJ.otherTreasury.base;
if (Math.abs(netCash26 + BM26.leasesCr + BM26.redemptionLiabilityCr + C.healtheon.amountCr - BM26.treasuryCr) > 3) throw new Error(`LATENTVIEW Mar-26 cash bridge: engine ${netCash26.toFixed(1)}`);
// EPS with and without treasury income (after tax), and the price net of cash
const EPSX = YRS.map((y, i) => ({ y, eps: F.eps[i], oi: OI[i].perShare, ex: F.eps[i] - OI[i].perShare, share: OI[i].perShare / F.eps[i] * 100 }));
const oi26 = Y26.otherIncomeCr * (1 - Y26.etrPct / 100) / (A.pat[b] / A.eps[b]);
const cashPs = BM26.treasuryCr / SHARES_ASOF, netCashPs = netCash26 / SHARES_ASOF;

// 3) Peers at the 30-Sep-2026 close (from LATENTVIEW.mult.js) + Jun-26 quarter revenue growth; Latent View's own row
const P = MX.P, PEERS = MX.PEERS, SET = MX.SET;
const shortName = s => ({ LATENTVIEW: 'Latent View', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', KPITTECH: 'KPIT Technologies', CYIENT: 'Cyient', ZENSARTECH: 'Zensar', BSOFT: 'Birlasoft' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries(SET.map(s => { const R = raw(s), q = R.tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.LATENTVIEW = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap + A.borrowings[b] - A.cash[b] - A.investments[b]) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2; // Sep-28E = 1/2 FY28E + 1/2 FY29E
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28;
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medOf(tps);
const nPos = ST.filter(s => /Buy|Add|Positive|Outperform|Overweight|Accumulate/i.test(s.rating || '')).length, pl = ST.find(s => /Prabhudas/.test(s.broker)), idr = ST.find(s => /ICICI Direct/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // FY23-26
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
const flagged = MX.SENS.filter(r => /^FLAGGED/.test(r.k)), flagTps = flagged.map(r => r.tp), claimPs = (DP.dispute.claimCr - DP.dispute.recognisedCr) / SHARES_ASOF;
const exCashPe = (price - netCashPs) / EPSX[1].ex; // price net of Mar-26 net cash over FY28E EPS before treasury income
if (Math.abs(peMult * epsSep28 - mv('pe').value) > 0.5) throw new Error('LATENTVIEW P/E value does not equal multiple x Sep-28E EPS');

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, shares, mcap, SHARES_ASOF,
  Q1, Y26, BM26, UB, DP, BUILD, QB, guideUsd, cqgrNeeded, OI, OB, grossEnd, netCash26, EPSX, oi26, cashPs, netCashPs, P, PEERS, SET, shortName, PG, OWN, trailEps, trailEbitda, BM, mv, idx, sep, epsSep28, peMult, evMult,
  ebitdaSep28, netCashSep28, fwdNow, peSepNow, rating, buyBelow, sellAbove, ST, tps, medTp, nPos, pl, idr, epsCagrHist, epsCagrFwd, flagged, flagTps, claimPs, exCashPe };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, 'US$', n1(r.usd), pc1(r.usdGrowth), 'fx', n2(r.fx), '| sales', n0(r.sales), '| EBITDA', n0(r.ebitda), n1(r.pct) + '%'));
  console.log('OI', OI.map(o => [n1(o.total), n0(o.avg), n2(o.perShare)]), 'grossEnd', grossEnd.map(n0), 'netCash26', n1(netCash26), 'cqgr', n1(cqgrNeeded), 'EPSX', JSON.stringify(EPSX.map(e => [n2(e.eps), n2(e.ex), n1(e.share)])), 'oi26/share', n2(oi26), 'cash/share', n1(cashPs), n1(netCashPs), 'exCashPe', n1(exCashPe), 'claim/share', n1(claimPs));
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med', medTp, 'n', tps.length, 'pos', nPos, 'fwdNow', n1(fwdNow), 'peSep', n1(peSepNow), 'netCashSep28', n0(netCashSep28), 'own', JSON.stringify(OWN), 'PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, v.yoy == null ? null : +v.yoy.toFixed(1)]))), 'hist/fwd', n1(epsCagrHist), n1(epsCagrFwd), 'trail', n2(trailEps));
}
