// BSOFT (Birlasoft) initiation: shared context for the Part B files. Loads the research JSONs, the built model and the
// valuation derivation (BSOFT.mult.js), checks the USD revenue build (four verticals x realised rate) and the other-income
// build against the model, and computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./BSOFT.mult');
const { SHARES_ASOF } = require('./BSOFT.patch');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BSOFT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BSOFT.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Birlasoft investor updates, earnings calls and annual report (BSE filings, company website); GAM Research';

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, FY24 = C.fy24, FY23 = C.fy23, FY22 = C.fy22, EX = C.exceptionalItems;
const SEGS = ['mfg', 'bfsi', 'eu', 'lss'], SN = { mfg: 'Manufacturing', bfsi: 'BFSI', eu: 'Energy & Utilities', lss: 'Life Sciences & Services' };

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * SHARES_ASOF;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = FY26.epsAdj;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, netCash0 = grossCash0 - debt0;
const cashPerSh = Q1.cashCr / SHARES_ASOF, cashPct = cashPerSh / price * 100;
if (Math.abs(grossCash0 - FY26.cashCr) > 3) throw new Error(`BSOFT Mar-26 cash + investments ${grossCash0} vs company ${FY26.cashCr}`);

// USD build: FY26 vertical levels x growth x realised INR/USD must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let lv = { ...UB.baseUsdM }; return [0, 1, 2].map(i => { lv = Object.fromEntries(SEGS.map(k => [k, lv[k] * (1 + UB.growthPct[k][i] / 100)])); const tot = SEGS.reduce((s, k) => s + lv[k], 0); return { ...lv, tot, inr: tot * UB.inrPerUsd[i] / 10 }; }); })();
const baseUsd = SEGS.reduce((s, k) => s + UB.baseUsdM[k], 0);
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : baseUsd) - 1) * 100);
const fxGrowth = UB.inrPerUsd.map((x, i) => (x / (i ? UB.inrPerUsd[i - 1] : UB.inrPerUsdFy26) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`BSOFT USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr (${(gap * 100).toFixed(2)}%)`); });
if (Math.abs(baseUsd - FY26.usdRevM) > 0.2) throw new Error(`BSOFT FY26 USD base ${baseUsd} vs ${FY26.usdRevM}`);

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { otherInterest: [7.5, 7.5, 7.5], misc: [3, 3, 3], fx: [-20, -10, -10] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 0.6) throw new Error(`BSOFT non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`BSOFT other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const OI26 = { deposits: 68.89, mfGains: 13.96, fvGains: 32.95, otherInterest: 7.59, fx: -64.66, ppeGain: 2.87, insurance: 0.67, misc: 2.53, total: 64.81 }; // AR FY26 note 24, Rs cr
const OI25 = { deposits: 61.84, mfGains: 11.39, fvGains: 30.52, otherInterest: 7.76, fx: -11.77, ppeGain: 0, insurance: 4.58, misc: 4.22, total: 108.54 };
const treInc26 = OI26.deposits + OI26.mfGains + OI26.fvGains, avgTre26 = (FY25.cashCr + FY26.cashCr) / 2, yld26 = treInc26 / avgTre26 * 100;

// Peers: growth and margin from each screener.json; valuation from peersAsOf (X.P)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const MIDP = ['BSOFT', 'COFORGE', 'PERSISTENT', 'MPHASIS', 'LTTS', 'ZENSARTECH', 'CYIENT', 'KPITTECH'];
const PG = Object.fromEntries(MIDP.map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', BSOFT: 'Birlasoft', ZENSARTECH: 'Zensar', CYIENT: 'Cyient', KPITTECH: 'KPIT Technologies', TATAELXSI: 'Tata Elxsi', HEXT: 'Hexaware' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps);
const stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const stAvg = y => { const a = withEps.map(s => s.eps[y]).filter(v => v != null); return a.reduce((s, x) => s + x, 0) / a.length; };
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => s.multiple).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * epsSep28 / 10) * 10;
// Ex-cash view at the as-of date: market value less Jun-2026 cash, over FY28E profit less after-tax treasury income
const exCashPe = (mcap - Q1.cashCr) / (F.pat[1] - OI_BUILD[1].tre * (1 - AS.taxRate[1] / 100));

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, Q1, FY26, FY25, FY24, FY23, FY22, EX, SEGS, SN, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28, SHARES_ASOF,
  EPS26, EPS26ADJ, epsCagrFwd, ebitM, grossCash0, debt0, netCash0, cashPerSh, cashPct, UB, usd, baseUsd, usdGrowth, fxGrowth, TY, OI_PARTS, OI_BUILD, OI26, OI25, treInc26, avgTre26, yld26,
  PG, MIDP, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, stAvg, at, SENSV, streetMult, streetAtOurs, exCashPe };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28', n1(epsSep28), 'ebitM', ebitM.map(n1), 'mcap', n0(mcap), 'cash/sh', n1(cashPerSh), n1(cashPct), 'exCashPe', n1(exCashPe));
  console.log('usd', usd.map(u => n1(u.tot)), usdGrowth.map(n1), 'OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.total)]), 'yld26', n1(yld26), 'treInc26', n1(treInc26));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), stEps('FY29E'), 'avg', n1(stAvg('FY27E')), n1(stAvg('FY28E')), 'mult', streetMult, streetAtOurs);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  console.log('P', JSON.stringify(Object.fromEntries(MIDP.map(s => [s, X.P[s] ? [X.P[s].mcapCr, X.P[s].pe, X.P[s].evEbitda, X.P[s].ebitdaMargin, X.P[s].roe] : null]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
}
