// INTELLECT (Intellect Design Arena) initiation: shared context for the Part B files. Loads the research JSONs, the built model and
// the valuation derivation (INTELLECT.mult.js), checks the revenue build (four streams) and the other-income build against the
// model, and computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./INTELLECT.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INTELLECT', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INTELLECT.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Intellect results, presentations, earnings calls and annual reports (BSE filings); GAM Research';

// Operating data and company facts
const SQ = SG.quarterly, SA = SG.annual, Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, CAP = C.capitalisation, ST_ = C.streams, GEO = C.geography;
const STREAMS = ['license', 'platform', 'amc', 'implementation'], SN = { license: 'Licence', platform: 'Platform (SaaS, transaction)', amc: 'AMC (maintenance)', implementation: 'Implementation' };

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = X.EPS26ADJ;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;
const ebitM = F.sales.map((s, i) => (F.ebitda[i] - F.dep[i]) / s * 100);
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, OT = AS.otherTreasury.base;
const netCash0 = grossCash0 + OT - debt0;
if (Math.abs(grossCash0 + OT - FY26.cashCo) > 1 || Math.abs(OT - (FY26.ncBankDeposits - FY26.associateCr)) > 0.05) throw new Error('INTELLECT gross treasury should equal the company cash position');

// Revenue build: four streams x growth; total growth must equal the model's revenue growth
const RB = ASJ.revenueBuild;
const build = (() => { let lv = { ...RB.baseFy26 }; const base = STREAMS.reduce((s, k) => s + lv[k], 0); let prev = base; return [0, 1, 2].map(i => { lv = Object.fromEntries(STREAMS.map(k => [k, lv[k] * (1 + RB.growthPct[k][i] / 100)])); const tot = STREAMS.reduce((s, k) => s + lv[k], 0); const g = (tot / prev - 1) * 100; prev = tot; return { ...lv, tot, g }; }); })();
build.forEach((u, i) => { if (Math.abs(u.g - F.salesGrowth[i]) > 0.1) throw new Error(`INTELLECT revenue build ${F.years[i]}: ${u.g.toFixed(2)}% vs model ${F.salesGrowth[i].toFixed(2)}%`); });
const linkedShare = build.map(u => (u.license + u.platform + u.amc) / u.tot * 100);

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield;
const OI_PARTS = { leaseAddBack: [7, 7, 7], receivableInterest: [22, 22, 22], fx: [5, 0, 0], misc: [9, 9, 9] };
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 1) throw new Error(`INTELLECT non-treasury other income ${F.years[i]}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`INTELLECT other income ${F.years[i]}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const oi = FY26.oi, treIncFy26 = oi.bondInterest + oi.depositInterest + oi.saleGain + oi.fvGain;
const yld26 = treIncFy26 / ((FY25.cashCo + FY26.cashCo) / 2) * 100;
const oiCoFy26 = Object.entries(oi).filter(([k2]) => k2 !== 'rentInMisc').reduce((s, [, x]) => s + x, 0);

// Capitalisation and quality facts
const rdTotal26 = FY26.rAndE + CAP.additions[2], rdPct26 = rdTotal26 / FY26.revenueCo * 100;
const capBoost = CAP.additions.map((a, i) => a - CAP.amortisation[i]);
const ruDays = o => (o.receivables + o.contractAssets) / (o === FY26 ? A.sales[b] : A.sales[b - 1]) * 365;
const optionsPct = (D.ownership.optionsOutstandingMar26.isop2016 + D.ownership.optionsOutstandingMar26.otherPlan) / 1e7 / C.profile.sharesIssuedCr * 100;

// Peers: banking-software names and the IT set at the as-of close; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const PEERS = ['INTELLECT', 'OFSS', 'NEWGEN', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS', 'INFY', 'TCS'];
const PG = Object.fromEntries(PEERS.map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', OFSS: 'Oracle Financial Services', NEWGEN: 'Newgen Software', INTELLECT: 'Intellect Design Arena' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026 (current views only; superseded notes kept for history)
const ALL = D.street.brokers.filter(s => s.date <= ASOF), ST = ALL.filter(s => !s.superseded), withTp = ST.filter(s => s.tp), VER = ST.filter(s => /PDF/.test(s.verified || ''));
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps);
const stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const at = (m, e = epsSep28) => Math.round(m * e / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m, s.eps || epsSep28); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => s.multiple).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * eps[1] / 10) * 10;

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, shortDate, SRC,
  SQ, SA, Q1, FY26, FY25, CAP, ST_, GEO, STREAMS, SN, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, epsCagrFwd, ebitM, grossCash0, debt0, OT, netCash0, RB, build, linkedShare, TY, OI_PARTS, OI_BUILD, treIncFy26, yld26, oiCoFy26,
  rdTotal26, rdPct26, capBoost, ruDays, optionsPct, PG, PEERS, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt,
  ALL, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, at, SENSV, streetMult, streetAtOurs };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28', n1(epsSep28), 'ebitM', ebitM.map(n1), 'mcap', n0(mcap), 'net0', n0(netCash0));
  console.log('build', build.map(u => [n0(u.tot), n1(u.g)]), 'linked', linkedShare.map(n1), 'OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.total)]), 'yld26', n1(yld26), 'oiCo', n1(oiCoFy26));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), 'mult', streetMult, streetAtOurs, 'rd', n1(rdTotal26), n1(rdPct26), 'boost', capBoost.map(n1), 'ru', n0(ruDays(FY26)), n0(ruDays(FY25)), 'opt', n1(optionsPct));
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  console.log('P', JSON.stringify(Object.fromEntries(PEERS.map(s => [s, [X.P[s]?.mcapCr, X.P[s]?.pe, X.P[s]?.evEbitda, X.P[s]?.ebitdaMargin, X.P[s]?.roe]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
}
