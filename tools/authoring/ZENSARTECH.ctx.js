// ZENSARTECH (Zensar Technologies) initiation: shared context for the Part B files. Loads the research JSONs, the built model
// and the valuation derivation (ZENSARTECH.mult.js), checks the USD revenue build (four verticals x realised rate) and the
// other-income build against the model, and computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./ZENSARTECH.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ZENSARTECH', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ZENSARTECH.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Zensar results, presentations, earnings calls and annual report (BSE filings); GAM Research';

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, EX = C.exceptionalItems, MD = C.megaDeal, RPG = C.rpg, HIST = C.history;
const SEGS = ['bfs', 'mcs', 'tmt', 'hls'], SN = { bfs: 'Banking & Financial Services', mcs: 'Manufacturing & Consumer Services', tmt: 'Technology, Media & Telecom', hls: 'Healthcare & Life Sciences' };

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b];
const epsCagrFwd = (Math.pow(eps[2] / EPS26, 1 / 3) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, OT = AS.otherTreasury.base;
const netCash0 = grossCash0 + OT - debt0;
if (Math.abs(OT - FY26.ncDepositsCr) > 0.5) throw new Error('ZENSARTECH otherTreasury should be the >12-month bank deposits');
if (Math.abs(grossCash0 + OT - FY26.treasuryCr) > 2) throw new Error(`ZENSARTECH treasury ${grossCash0 + OT} vs AR ${FY26.treasuryCr}`);

// USD build: FY26 vertical levels x growth x realised INR/USD must equal model revenue
const UB = ASJ.usdBuild;
const usd = (() => { let lv = { ...UB.baseUsdM }; return [0, 1, 2].map(i => { lv = Object.fromEntries(SEGS.map(k => [k, lv[k] * (1 + UB.growthPct[k][i] / 100)])); const tot = SEGS.reduce((s, k) => s + lv[k], 0); return { ...lv, tot, inr: tot * UB.inrPerUsd[i] / 10 }; }); })();
const baseUsd = SEGS.reduce((s, k) => s + UB.baseUsdM[k], 0);
const usdGrowth = usd.map((u, i) => (u.tot / (i ? usd[i - 1].tot : baseUsd) - 1) * 100);
const fxGrowth = UB.inrPerUsd.map((x, i) => (x / (i ? UB.inrPerUsd[i - 1] : UB.inrPerUsdFy26) - 1) * 100);
usd.forEach((u, i) => { const gap = Math.abs(u.inr / F.sales[i] - 1); if (gap > 0.002) throw new Error(`ZENSARTECH USD build ${F.years[i]}: Rs${Math.round(u.inr)} cr vs model Rs${F.sales[i]} cr (${(gap * 100).toFixed(2)}%)`); });
if (Math.abs(baseUsd - FY26.usdRevM) > 0.2) throw new Error(`ZENSARTECH FY26 USD base ${baseUsd} vs ${FY26.usdRevM}`);

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { addBack: [5, 5, 5], fx: [10, 8, 8], misc: [12, 12, 12], writeBacks: [7, 7, 7] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`ZENSARTECH non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`ZENSARTECH other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
if (Math.abs(OI_PARTS.addBack[0] - TY[0] / 100 * FY26.leaseLiabCr) > 1) throw new Error(`ZENSARTECH add-back ${OI_PARTS.addBack[0]} vs ${n1(TY[0] / 100 * FY26.leaseLiabCr)}`);
const op = FY26.otherIncomeParts, treIncFy26 = op.bankInterest + op.amortisedInterest + op.fvtplGain + op.amortisedIncome + op.saleOfInvestments;
const tre25 = FY25.treasuryCr, tre26 = FY26.treasuryCr, avgTre26 = (tre25 + tre26) / 2, yld26 = treIncFy26 / avgTre26 * 100;
const miscFy26 = op.misc + op.otherInterest + op.provisionsWrittenBack + op.assetSale + op.earnoutFvGain;

// Peers: IT set at the as-of close, mid-cap names; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  const ok = i >= 4 && j > 0 && j3 >= 0;
  return { q1yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null, cagr3: ok ? (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100 : null, fy26: j > 0 ? (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100 : null, opm: i >= 0 ? q.rows['OPM %'][i] : null, salesFy26: j > 0 ? pl.rows.Sales[j] : null }; };
const PG = Object.fromEntries([...new Set(['ZENSARTECH', ...X.PEERS, ...X.SET])].map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', BSOFT: 'Birlasoft', HEXT: 'Hexaware', CYIENT: 'Cyient', ZENSARTECH: 'Zensar' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps);
const stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => s.multiple).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * eps[1] / 10) * 10;

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, A25, Q1, FY26, FY25, EX, MD, RPG, HIST, SEGS, SN, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, epsCagrFwd, ebitM, grossCash0, debt0, OT, netCash0, UB, usd, baseUsd, usdGrowth, fxGrowth, TY, OI_PARTS, OI_BUILD, op, treIncFy26, tre25, tre26, avgTre26, yld26, miscFy26,
  PG, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, at, SENSV, streetMult, streetAtOurs };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps, 'sep28', n1(epsSep28), 'ebitM', ebitM.map(n1), 'mcap', n0(mcap));
  console.log('usd', usd.map(u => n1(u.tot)), usdGrowth.map(n1), 'OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.net)]), 'yld26', n1(yld26), 'tre', n0(tre25), n0(tre26), 'misc26', n1(miscFy26));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), 'mult', streetMult, streetAtOurs);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [v.fy26 && n1(v.fy26), v.q1yoy && n1(v.q1yoy), v.opm, v.salesFy26 && n0(v.salesFy26), v.cagr3 && n1(v.cagr3)]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('scen', SC.bull.tp, n1(SC.bull.upside), SC.bear.tp, n1(SC.bear.upside), 'ev', Math.round(mv('ev').value), 'dcf', Math.round(mv('dcf').value));
}
