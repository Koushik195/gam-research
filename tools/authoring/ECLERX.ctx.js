// ECLERX (eClerx Services) initiation: shared context for the Part B files. Loads the research JSONs, the built model and the
// valuation derivation (ECLERX.mult.js), checks the US$ revenue build (with the hedge book), the EBITDA build and the
// other-income build against the engine, and computes peers, street aggregates and the rating once. As of 30-Sep-2026.
// Peer set: IT set (PLAYBOOK 7c, nine names, TECHM out), as FSL / INDGN / SONATSOFTW; eClerx is outside it, so the factor is
// the full set's five-year median (P/E -31.30%, EV/EBITDA -34.60%). FSL.ctx.js (built at the same time) uses the same base and
// the same BPM sensitivity set (IKS, SAGILITY, INDGN plus the other of FSL / ECLERX): consistent.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ECLERX', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ECLERX.json'), 'utf8'));
const MX = require('./ECLERX.mult');
const { SHARES_ASOF } = require('./ECLERX.patch');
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
const Q1 = C.q1fy27, Y26 = C.fy26, BM26 = C.balanceMar26Cr, UB = ASJ.usdBuild, PR = C.profile;

// 1) Revenue build: Q1FY27 actual + Q2-Q4 at +qoq%; realised rate = spot - hedged share x (spot - hedge rate); then yearly
//    US$ growth. EBITDA = Q1 actual + Q2-Q4 revenue x quarterly margins, then the yearly margin.
const g = UB.qoqPct.map(x => 1 + x / 100), SP = UB.spotInrPerUsd;
const qu = []; UB.qoqPct.reduce((u, _, i) => (qu[i] = u * g[i]), UB.q1Fy27UsdM);
const qfx = qu.map((u, i) => { const [h, r] = UB.hedgesQ2Q4Fy27[i]; return SP.q2q4Fy27 - h / u * (SP.q2q4Fy27 - r); });
const qRev = qu.map((u, i) => u * qfx[i] / 10);
const usd = [UB.q1Fy27UsdM + qu.reduce((s, x) => s + x, 0)]; usd[1] = usd[0] * (1 + UB.usdGrowthPct[1] / 100); usd[2] = usd[1] * (1 + UB.usdGrowthPct[2] / 100);
const fx28 = SP.fy28 - UB.hedgesFy28[0] / usd[1] * (SP.fy28 - UB.hedgesFy28[1]), fx29 = SP.fy29;
const rev = [UB.q1Fy27InrCr + qRev.reduce((s, x) => s + x, 0), usd[1] * fx28 / 10, usd[2] * fx29 / 10];
const ebd = [UB.q1Fy27EbitdaCr + qRev.reduce((s, r, i) => s + r * UB.marginQ2Q4Pct[i] / 100, 0), rev[1] * ASJ.ebitdaMargin[1] / 100, rev[2] * ASJ.ebitdaMargin[2] / 100];
const BUILD = YRS.map((y, i) => ({ y, usd: usd[i], usdGrowth: (usd[i] / (i ? usd[i - 1] : UB.fy26UsdM) - 1) * 100, fx: rev[i] * 10 / usd[i], sales: rev[i], ebitda: ebd[i], pct: ebd[i] / rev[i] * 100 }));
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.002) throw new Error(`ECLERX revenue build ${r.y}: Rs${Math.round(r.sales)} cr vs model Rs${Math.round(F.sales[i])} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.003) throw new Error(`ECLERX EBITDA build ${r.y}: Rs${Math.round(r.ebitda)} cr vs model Rs${Math.round(F.ebitda[i])} cr`);
});
const QB = [['Q1FY27 (actual)', UB.q1Fy27UsdM, Q1.realisedInrPerUsd, UB.q1Fy27InrCr, UB.q1Fy27EbitdaCr], ...qu.map((u, i) => [`Q${i + 2}FY27E`, u, qfx[i], qRev[i], qRev[i] * UB.marginQ2Q4Pct[i] / 100])];
// Constant-currency view: FY27E revenue at FY26's realised rate, to show how much of rupee growth is the hedge run-off
const ccGrowth27 = (usd[0] * Y26.realisedInrPerUsd / 10 / A.sales[b] - 1) * 100;

// 2) Other-income build: 5% on average gross treasury (engine net cash + leases); FY27E = Q1 actual + 5% x 0.75 x average.
const OB = ASJ.otherIncomeBuild, grossEnd = F.treasury.map(t => t + OB.leasesCr);
const OI = YRS.map((y, i) => { const avg = ((i ? grossEnd[i - 1] : OB.openingGrossCr) + grossEnd[i]) / 2; const total = i ? OB.yieldPct / 100 * avg : OB.q1Fy27Cr + OB.yieldPct / 100 * 0.75 * avg;
  return { y, avg, total, perShare: total * (1 - ASJ.taxRate[i] / 100) / F.shares }; });
OI.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 0.6) throw new Error(`ECLERX other income ${o.y}: build ${o.total.toFixed(1)} vs model ${F.otherIncome[i]}`); });
const netCash26 = A.cash[b] + A.investments[b] - A.borrowings[b] + ASJ.otherTreasury.base;
if (Math.abs(netCash26 + BM26.leaseLiabilities - BM26.treasuryOurBasis) > 2) throw new Error(`ECLERX Mar-26 cash bridge: engine ${netCash26.toFixed(1)}`);
const EPSX = YRS.map((y, i) => ({ y, eps: F.eps[i], oi: OI[i].perShare, ex: F.eps[i] - OI[i].perShare, share: OI[i].perShare / F.eps[i] * 100 }));
const cashPs = BM26.treasuryOurBasis / SHARES_ASOF, netCashPs = netCash26 / SHARES_ASOF;

// 3) Peers at the 30-Sep-2026 close + Jun-26 quarter revenue growth
const P = MX.P, SET = MX.SET, PEERS = [...SET, ...MX.HC].map(s => P[s]);
const shortName = s => ({ ECLERX: 'eClerx', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', IKS: 'IKS Health', SAGILITY: 'Sagility', FSL: 'Firstsource', INDGN: 'Indegene', KPITTECH: 'KPIT Technologies', CYIENT: 'Cyient', ZENSARTECH: 'Zensar', BSOFT: 'Birlasoft' }[s] || s);
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const PG = Object.fromEntries([...SET, ...MX.HC].map(s => { const q = raw(s).tables.quarters, i = q.periods.indexOf('Jun 2026'); return [s, { yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null }]; }));
PG.ECLERX = { yoy: (Q.sales.at(-1) / Q.sales.at(-5) - 1) * 100 };
const trailEps = Q.eps.slice(-4).reduce((s, x) => s + x, 0), trailEbitda = Q.ebitda.slice(-4).reduce((s, x) => s + x, 0);
const OWN = { mcapCr: Math.round(mcap), revenue: A.sales[b], ebitdaMargin: Math.round(A.ebitdaMargin[b] * 10) / 10, pe: price / trailEps, evEbitda: (mcap + A.borrowings[b] - A.cash[b] - A.investments[b]) / trailEbitda, roe: Math.round(A.roe[b] * 10) / 10 };

// 4) Valuation outputs and rating (house rule, never typed)
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key), idx = k => BM.findIndex(m => m.key === k);
const sep = a => (a[1] + a[2]) / 2;
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric, netCashSep28 = sep(F.treasury);
const fwdNow = price / F.eps[1], peSepNow = price / epsSep28, fwd27 = price / F.eps[0];
const rating = ratingFor(V.upside), buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const ST = D.street.brokers.filter(s => s.date <= ASOF), tps = ST.map(s => s.tp).sort((a, c) => a - c), medTp = MX.medI(tps);
const EM = ST.find(s => /Emkay/.test(s.broker));
const epsCagrHist = (Math.pow(A.eps[b] / A.eps[b - 3], 1 / 3) - 1) * 100; // FY23-26
const epsCagrFwd = (Math.pow(F.eps[2] / A.eps[b], 1 / 3) - 1) * 100; // FY26-29E
const sensVal = r => r.m * epsSep28;
const flagged = MX.SENS.filter(r => /^FLAGGED/.test(r.k)), alt = MX.SENS.slice(1);
const altTps = alt.map(sensVal), altMin = Math.min(...altTps), altMax = Math.max(...altTps);
const UNDER = { m: 15, why: 'between the BPM-set reading (14x) and the brokers\' 16-17.6x, and at a 7% discount to eClerx\'s own five-year median (16.1x)' }; UNDER.v = UNDER.m * epsSep28;
const exCashPe = (price - netCashPs) / EPSX[1].ex;
if (Math.abs(peMult * epsSep28 - mv('pe').value) > 0.5) throw new Error('ECLERX P/E value does not equal multiple x Sep-28E EPS');

module.exports = { fs, path, ROOT, RD, C, D, SG, ASJ, M, MX, F, V, A, AS, SC, Q, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, sd, L, b, YRS, AL, ai, fin, price, shares, mcap, SHARES_ASOF,
  Q1, Y26, BM26, UB, PR, BUILD, QB, qfx, fx28, ccGrowth27, OI, OB, grossEnd, netCash26, EPSX, cashPs, netCashPs, P, PEERS, SET, shortName, PG, OWN, trailEps, trailEbitda, BM, mv, idx, sep,
  epsSep28, peMult, evMult, ebitdaSep28, netCashSep28, fwdNow, peSepNow, fwd27, rating, buyBelow, sellAbove, ST, tps, medTp, EM, epsCagrHist, epsCagrFwd, sensVal, flagged, alt, altMin, altMax, UNDER, exCashPe, ratingFor };

if (require.main === module) {
  BUILD.forEach(r => console.log(r.y, 'US$', n1(r.usd), pc1(r.usdGrowth), 'fx', n2(r.fx), '| sales', n0(r.sales), '| EBITDA', n0(r.ebitda), n1(r.pct) + '%'));
  console.log('QB', JSON.stringify(QB.map(q => q.map(v => typeof v === 'number' ? +v.toFixed(2) : v))), 'fx28', n2(fx28), 'cc27', n1(ccGrowth27));
  console.log('OI', OI.map(o => [n1(o.total), n0(o.avg), n2(o.perShare)]), 'netCash26', n1(netCash26), 'EPSX', JSON.stringify(EPSX.map(e => [n2(e.eps), n2(e.ex), n1(e.share)])), 'cash/share', n1(cashPs), n1(netCashPs), 'exCashPe', n1(exCashPe));
  console.log('tp', V.tp, n1(V.upside), rating, 'buy<', buyBelow, 'sell>', sellAbove, 'eps', F.eps.map(n2), 'sep28', n2(epsSep28), 'methods', BM.map(m => [m.key, n1(m.value)]), 'scen', SC.bull.tp, SC.bear.tp);
  console.log('street med', medTp, 'n', tps.length, 'fwdNow', n1(fwdNow), 'fwd27', n1(fwd27), 'peSep', n1(peSepNow), 'own', JSON.stringify(OWN), 'hist/fwd', n1(epsCagrHist), n1(epsCagrFwd), 'trail', n2(trailEps), 'alt', n0(altMin), n0(altMax), 'under', n0(UNDER.v));
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, v.yoy == null ? null : +v.yoy.toFixed(1)]))));
}
