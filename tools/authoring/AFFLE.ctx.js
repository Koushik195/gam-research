// AFFLE (Affle 3i) initiation: shared context for the Part B files. Loads the research JSONs, the built model and the
// valuation derivation (AFFLE.mult.js), checks the CPCU revenue build (conversions x rate) and the other-income build
// against the model, and computes peers, street aggregates, warrant dilution and the rating. As of 30-Sep-2026 (Q1FY27).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./AFFLE.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AFFLE', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFFLE.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Affle 3i results, presentations, earnings calls and annual report (NSE/BSE filings); GAM Research';

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, CAP = D.capital, OWN_D = D.ownership;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], epsCagrFwd = (Math.pow(eps[2] / EPS26, 1 / 3) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, OT = AS.otherTreasury.base;
const netCash0 = grossCash0 + OT - debt0;
const TRE = FY26.treasury, INV = FY26.investments;
if (Math.abs(OT - (TRE.depositsOver12mCurrentCr + TRE.depositsOver12mNonCurrentCr - INV.explurgerCr)) > 0.5) throw new Error('AFFLE otherTreasury should be the >12-month deposits less the Explurger stake');

// CPCU build: FY26 conversions x CPCU rate, grown by the assumption paths, must give the model's revenue growth
const CB = ASJ.cpcuBuild;
const conv = [], cpcu = []; let cv = CB.conversionsM, cr = CB.cpcuRs;
[0, 1, 2].forEach(i => { cv *= 1 + CB.conversionsGrowthPct[i] / 100; cr *= 1 + CB.cpcuGrowthPct[i] / 100; conv.push(cv); cpcu.push(cr); });
const cpcuRev = conv.map((c, i) => c * cpcu[i] / 10); // Rs cr (m conversions x Rs)
cpcuRev.forEach((r, i) => { const want = F.sales[i] * CB.cpcuSharePct / 100; if (Math.abs(r / want - 1) > 0.003) throw new Error(`AFFLE CPCU build ${F.years[i]}: Rs${Math.round(r)} cr vs ${Math.round(want)} cr (99.2% of model revenue)`); });

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { warrant: [11, 14, 14], fx: [6, 6, 6], misc: [2, 2, 2] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`AFFLE non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`AFFLE other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const W = CAP.warrants, warrantYield = OI_PARTS.warrant[1] / W.upfrontCr * 100;
if (Math.abs(OI_PARTS.warrant[0] - W.upfrontCr * 0.05 * 9.5 / 12) > 0.6) throw new Error('AFFLE warrant income FY27E should be 5% x 9.5 months on the upfront money');
const op = FY26.otherIncome, treIncFy26 = op.bankInterest + op.overnightFunds, tre25 = FY25.treasuryCr, tre26 = TRE.totalCr;
const avgTre26 = (tre25 + tre26) / 2, yld26 = treIncFy26 / avgTre26 * 100, miscFy26 = op.securityDeposit + op.writeBacks + op.misc + op.badDebtRecovered + op.assetSale;

// Full warrant dilution (sensitivity): 7,365,036 warrants convert at Rs1,115.25 each (Rs821 cr) and the cash earns the yield
const dilSh = W.outstanding / 1e7, dilCash = W.outstanding * W.balancePerWarrant / 1e7, sh = F.shares;
const patSep28 = (F.pat[1] + F.pat[2]) / 2, dilPat = patSep28 + dilCash * TY[1] / 100 * (1 - AS.taxRate[1] / 100);
const epsSep28Dil = dilPat / (sh + dilSh), tpDil = Math.round(peMult * epsSep28Dil / 10) * 10;

// Peers: IT set and internet names at the as-of close; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const PG = Object.fromEntries(['AFFLE', ...X.INT, ...X.SET].map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', AFFLE: 'Affle 3i', NAUKRI: 'Info Edge (Naukri)', INDIAMART: 'IndiaMART', JUSTDIAL: 'Just Dial', MATRIMONY: 'Matrimony.com' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/i.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/i.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/i.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps), stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => s.multiple).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * eps[1] / 10) * 10;

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, A25, Q1, FY26, FY25, CAP, OWN_D, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, epsCagrFwd, ebitM, grossCash0, debt0, OT, netCash0, TRE, INV, CB, conv, cpcu, cpcuRev, TY, OI_PARTS, OI_BUILD, W, warrantYield, op, treIncFy26, tre25, tre26, avgTre26, yld26, miscFy26,
  dilSh, dilCash, patSep28, epsSep28Dil, tpDil, PG, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, at, SENSV, streetMult, streetAtOurs };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps, 'sep28', n1(epsSep28), 'ebitM', ebitM.map(n1), 'mcap', n0(mcap));
  console.log('conv', conv.map(n1), 'cpcu', cpcu.map(n1), 'OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.net)]), 'yld26', n1(yld26), 'tre', n0(tre25), n0(tre26), 'misc26', n1(miscFy26));
  console.log('dil', n1(dilSh), n0(dilCash), n1(epsSep28Dil), tpDil, 'street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), 'mult', streetMult, streetAtOurs);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  console.log('P', JSON.stringify(Object.fromEntries(['AFFLE', ...X.INT].map(s => [s, [X.P[s].mcapCr, X.P[s].pe, X.P[s].evEbitda, X.P[s].ebitdaMargin, X.P[s].roe]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
}
