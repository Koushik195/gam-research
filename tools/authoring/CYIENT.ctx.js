// CYIENT (Cyient) initiation: shared context for the Part B files. Loads the research JSONs, the built model, the valuation
// derivation (CYIENT.mult.js) and the SOTP (CYIENT.val.js); checks the segment, other-income and tax-plus-minorities builds
// (CYIENT.build.js) against the model; computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./CYIENT.mult');
const BLD = require('./CYIENT.build');
const VAL = require('./CYIENT.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CYIENT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CYIENT.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Cyient results, investor presentations, earnings calls and annual report (BSE/NSE filings); GAM Research';

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, DET = C.det, CAP = C.capital;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = 10.4726, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26REP = 38.51, EPS26ADJ = FY26.epsNormalised;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, netCash0 = grossCash0 - debt0;

// Builds: segment sum, other income and tax-plus-minorities must agree with the model
const { as: ASB, F: FB } = BLD.load();
const SEG = BLD.segments(ASB), OI = BLD.otherIncome(ASB, FB), TX = BLD.taxMi(ASB, FB);
SEG.forEach((s, i) => {
  if (Math.abs(s.rev / F.sales[i] - 1) > 0.002) throw new Error(`CYIENT segment revenue ${s.y}: build Rs${n0(s.rev)} cr vs model Rs${n0(F.sales[i])} cr`);
  if (Math.abs(s.ebitda - F.ebitda[i]) > 3) throw new Error(`CYIENT segment EBITDA ${s.y}: build Rs${n0(s.ebitda)} cr vs model Rs${n0(F.ebitda[i])} cr`);
});
OI.forEach((o, i) => {
  if (Math.abs(o.extra - AS.otherIncome[i]) > 0.6) throw new Error(`CYIENT other-income parts ${o.y}: ${o.extra} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`CYIENT other income ${o.y}: build ${n1(o.total)} vs model ${n1(F.otherIncome[i])}`);
});
TX.forEach((t, i) => { if (Math.abs(t.rate - AS.taxRate[i]) > 0.3) throw new Error(`CYIENT tax+minorities ${t.y}: build ${n1(t.rate)}% vs ${AS.taxRate[i]}%`); });
const OP26 = FY26.otherIncome, treInc26 = OP26.interestDeposits + OP26.interestBondsLoans + OP26.mfGains + OP26.fairValueGains;

// SOTP (base, bull, bear and sensitivity rows); must reproduce the engine's target
const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, VAL.sotpOf(X, ASJ, M, c)]));
const rnd10 = v => Math.round(v / 10) * 10;
if (rnd10(R.base.total) !== V.tp) throw new Error(`CYIENT SOTP Rs${n1(R.base.total)} does not reproduce the engine target Rs${V.tp}`);
const SENSV = X.SENS.map(s => { const r = VAL.sotpOf(X, ASJ, M, 'base', s.m), v = rnd10(r.total); return { ...s, v, up: (v / price - 1) * 100 }; });
const semisMark = (pctOwned, haircut) => 500 * pctOwned * ASB.segBuild.fx[0] / 10 * (1 - haircut) / SH; // US$500 mn post-money (EAAA)
const SEMIS_ROWS = [
  ['Semiconductors at the EAAA round (US$500 mn post-money, Cyient ~94%) less 20%', semisMark(0.94, 0.2)],
  ['Semiconductors at the EAAA round less 50% (Choice\'s haircut)', semisMark(0.94, 0.5)],
].map(([k0, add]) => { const v = rnd10(R.base.total - R.base.semis + add); return { k: k0, add, v, up: (v / price - 1) * 100 }; });
const CONS_PE = X.MULT.svc.base, consAt = rnd10(CONS_PE * epsSep28); // consolidated P/E (no SOTP) at the same multiple

// Peers: IT set at the as-of close, ER&D names; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const Rr = raw(s), q = Rr.tables.quarters, pl = Rr.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const ERD = ['CYIENT', 'TATAELXSI', 'KPITTECH', 'LTTS', 'TATATECH'];
const PG = Object.fromEntries([...ERD, ...X.SET.filter(s => s !== 'LTTS')].map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', TATAELXSI: 'Tata Elxsi', KPITTECH: 'KPIT Technologies', CYIENT: 'Cyient', TATATECH: 'Tata Technologies' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /BUY|ACCUMULATE|OVERWEIGHT/i.test(s.rating || '')).length, nHold = ST.filter(s => /HOLD|NEUTRAL/i.test(s.rating || '')).length, nSell = ST.filter(s => /SELL|REDUCE|UNDERWEIGHT/i.test(s.rating || '')).length;
const EMK = ST.find(s => s.broker === 'Emkay Global'), PLB = ST.find(s => s.broker === 'Prabhudas Lilladher'), CHO = ST.find(s => s.broker === 'Choice Institutional');
const streetSvc = medI([10, 12, 12, 11, 11, 9]); // DET P/E used by Choice, PL, Emkay, Nuvama, Antique, MOSL
const streetAtOurs = rnd10(R.base.total - R.base.svc + streetSvc * R.base.svcEps);

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, A25, Q1, FY26, FY25, DET, CAP, price, b, SH, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26REP, EPS26ADJ, ebitM, grossCash0, debt0, netCash0, SEG, OI, TX, OP26, treInc26, R, rnd10, SENSV, SEMIS_ROWS, CONS_PE, consAt,
  PG, ERD, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, EMK, PLB, CHO, streetSvc, streetAtOurs };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28', n1(epsSep28), 'ebitM', ebitM.map(n1), 'mcap', n0(mcap));
  console.log('SOTP', ['base', 'bull', 'bear'].map(c => [c, n1(R[c].svcEps), R[c].mult, n0(R[c].svc), n0(R[c].dlm), n1(R[c].semis), n0(R[c].total), R[c].composite.toFixed(2)]));
  console.log('OI', OI.map(o => [o.y, n1(o.engine), o.extra, n1(o.total), n0(o.grossCash)]), 'tre26', n1(treInc26), 'TX', TX.map(t => [t.y, n1(t.tax), n1(t.mi), n1(t.rate)]));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'svc', streetSvc, streetAtOurs, 'cons', CONS_PE, consAt);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  console.log('P', JSON.stringify(Object.fromEntries(ERD.map(s => [s, [X.P[s].mcapCr, X.P[s].pe, X.P[s].evEbitda, X.P[s].ebitdaMargin, X.P[s].roe]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k)); SEMIS_ROWS.forEach(s => console.log(' ', n0(s.add), s.v, n1(s.up), s.k));
  console.log('DCF', V.perShare && n0(V.perShare), mv('dcf').value && n0(mv('dcf').value), 'EV', n0(mv('ev').value), 'bull', SC.bull.tp, 'bear', SC.bear.tp);
}
