// FSL (Firstsource Solutions) initiation: shared context for the Part B files. Loads the research JSONs, the built model and
// the valuation derivation (FSL.mult.js), checks the US$ revenue and EBITDA build and the interest build against the model,
// and computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
// Peer set: IT set (PLAYBOOK 7c, nine names, TECHM out), as INDGN / SONATSOFTW; FSL is outside it, so the factor is the full
// set's five-year median (P/E -31.30%, EV/EBITDA -34.60%). INDGN's healthcare-services/BPM set (IKS, SAGILITY, ECLERX, INDGN)
// is a sensitivity row: only eClerx has five years of history.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./FSL.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FSL', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FSL.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Firstsource results, earnings presentations, earnings calls and annual report (BSE filings); GAM Research';

// Company facts (Rs mn -> Rs cr)
const cr = mn => mn / 10;
const Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, PR = C.profile, BS = C.balanceMar26Mn, GD = C.guidance, SH = PR.sharesIssuedCr;
const SA = SG.annual, SQ = SG.quarterly, qq = q => SQ.find(x => x.q === q), A26 = SA.find(a => a.fy === 'FY26'), A25 = SA.find(a => a.fy === 'FY25');

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = X.EPS26ADJ;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, netCash0 = grossCash0 - debt0;
// Screener borrowings = bank borrowings + lease liabilities (company balance sheet, Mar-26)
const debtCo = cr(BS.ltBorrowings + BS.stBorrowings + BS.leaseNc + BS.leaseC);
if (Math.abs(debt0 - debtCo) > 3) throw new Error(`FSL borrowings ${debt0} vs company ${n1(debtCo)}`);
const netDebtCo26 = cr(BS.ltBorrowings + BS.stBorrowings - BS.cash - BS.otherBank - BS.currentInv);

// US$ build: Q1FY27 actual + Q2-Q4 at +qoq% a quarter, then yearly US$ growth; EBITDA = Q1 actual + Q2-Q4 revenue x margins
const UB = ASJ.usdBuild, FX = UB.inrPerUsd, g = UB.qoqPct.map(x => 1 + x / 100);
const q2 = UB.q1Fy27UsdM * g[0], q3 = q2 * g[1], q4 = q3 * g[2];
const usd = [UB.q1Fy27UsdM + q2 + q3 + q4]; usd[1] = usd[0] * (1 + UB.usdGrowthPct[1] / 100); usd[2] = usd[1] * (1 + UB.usdGrowthPct[2] / 100);
const qRev = [q2, q3, q4].map(u => u * FX.q2q4Fy27 / 10);
const rev = [UB.q1Fy27InrCr + qRev.reduce((s, x) => s + x, 0), usd[1] * FX.fy28 / 10, usd[2] * FX.fy29 / 10];
const ebd = [UB.q1Fy27EbitdaCr + qRev.reduce((s, r, i) => s + r * UB.marginQ2Q4Pct[i] / 100, 0), rev[1] * AS.ebitdaMargin[1] / 100, rev[2] * AS.ebitdaMargin[2] / 100];
const BUILD = F.years.map((y, i) => ({ y, usd: usd[i], usdGrowth: (usd[i] / (i ? usd[i - 1] : UB.fy26UsdM) - 1) * 100, fx: rev[i] * 10 / usd[i], sales: rev[i], ebitda: ebd[i], pct: ebd[i] / rev[i] * 100 }));
BUILD.forEach((r, i) => {
  if (Math.abs(r.sales / F.sales[i] - 1) > 0.002) throw new Error(`FSL revenue build ${r.y}: Rs${n0(r.sales)} cr vs model Rs${n0(F.sales[i])} cr`);
  if (Math.abs(r.ebitda / F.ebitda[i] - 1) > 0.003) throw new Error(`FSL EBITDA build ${r.y}: Rs${n0(r.ebitda)} cr vs model Rs${n0(F.ebitda[i])} cr`);
});
const QB = [['Q1FY27 (actual)', UB.q1Fy27UsdM, UB.q1Fy27InrCr, UB.q1Fy27EbitdaCr], ['Q2FY27E', q2, qRev[0], qRev[0] * UB.marginQ2Q4Pct[0] / 100], ['Q3FY27E', q3, qRev[1], qRev[1] * UB.marginQ2Q4Pct[1] / 100], ['Q4FY27E', q4, qRev[2], qRev[2] * UB.marginQ2Q4Pct[2] / 100]];
const fxGrowth = [BUILD[0].fx / FX.fy26 - 1, FX.fy28 / BUILD[0].fx - 1, FX.fy29 / FX.fy28 - 1].map(x => x * 100);

// Interest build: FY27E run-rate; FY28E-29E ~7% on average gross debt (engine net debt + cash kept ~Rs385 cr)
const CASH_KEPT = 385, avgGross = [1, 2].map(i => (-F.treasury[i - 1] - F.treasury[i]) / 2 + CASH_KEPT), intRate = avgGross.map((a, j) => F.interest[j + 1] / a * 100);
intRate.forEach((r, j) => { if (r < 6.3 || r > 7.6) throw new Error(`FSL interest build ${F.years[j + 1]}: implied ${n1(r)}% on Rs${n0(avgGross[j])} cr`); });

// Peers: IT set, healthcare/BPM set and mid-caps at the as-of close; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null, cagr3: j > 0 && j3 >= 0 ? (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100 : null, fy26: j > 0 ? (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100 : null, opm: i >= 0 ? q.rows['OPM %'][i] : null, salesFy26: j > 0 ? pl.rows.Sales[j] : null }; };
const PG = Object.fromEntries([...new Set(['FSL', ...X.HC, ...X.SET, ...X.MID])].map(s => [s, growthOf(s)]));
const shortName = s => ({ FSL: 'Firstsource', TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', IKS: 'IKS Health', SAGILITY: 'Sagility', ECLERX: 'eClerx', INDGN: 'Indegene', KPITTECH: 'KPIT Technologies', CYIENT: 'Cyient', ZENSARTECH: 'Zensar', BSOFT: 'Birlasoft' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps);
const stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => /^\d/.test(s.multiple || '')).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * eps[1] / 10) * 10;
const EMK = ST.find(s => /Emkay/.test(s.broker)), ICI = ST.find(s => /ICICI/.test(s.broker)), ARI = ST.find(s => /Arihant/.test(s.broker));

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC, cr,
  Q1, FY26, FY25, PR, BS, GD, SH, SA, SQ, qq, A26, A25, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28, EPS26, EPS26ADJ, epsCagrFwd,
  grossCash0, debt0, netCash0, debtCo, netDebtCo26, UB, FX, BUILD, QB, fxGrowth, CASH_KEPT, avgGross, intRate, PG, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt,
  ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, at, SENSV, streetMult, streetAtOurs, EMK, ICI, ARI };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n2), 'sep28', n2(epsSep28), 'mcap', n0(mcap), 'cagr', n1(epsCagrFwd), 'netDebtCo26', n0(netDebtCo26), 'debt0', debt0, 'grossCash0', grossCash0);
  BUILD.forEach(r => console.log(r.y, 'US$', n1(r.usd), pc1(r.usdGrowth), 'fx', n2(r.fx), '| sales', n0(r.sales), '| EBITDA', n0(r.ebitda), n1(r.pct) + '%'));
  console.log('fxG', fxGrowth.map(n1), 'int', avgGross.map(n0), intRate.map(n1));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), stEps('FY29E'), 'mult', streetMult, streetAtOurs);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [v.fy26 && n1(v.fy26), v.q1yoy && n1(v.q1yoy), v.opm, v.salesFy26 && n0(v.salesFy26), v.cagr3 && n1(v.cagr3)]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('scen', SC.bull.tp, n1(SC.bull.upside), SC.bear.tp, n1(SC.bear.upside), 'ev', Math.round(mv('ev').value), 'dcf', Math.round(mv('dcf').value), 'P', JSON.stringify(X.P.FSL));
}
