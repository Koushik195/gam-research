// SONATSOFTW (Sonata Software) initiation: shared context for the Part B files. Loads the research JSONs, the built model
// and the valuation derivation (SONATSOFTW.mult.js), checks the two-business build (international US$ x rate x margin;
// domestic billing, gross contribution and EBITDA) and the other-income build against the model, and computes peers, street
// aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
// IT peer set (PLAYBOOK 7c, as ZENSARTECH / BSOFT / CYIENT): TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS;
// TECHM excluded. Sonata is outside the set: factor = median of all nine, P/E -31.30%, EV/EBITDA -34.60%.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./SONATSOFTW.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SONATSOFTW', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SONATSOFTW.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Sonata Software results, investor presentations, earnings calls and annual report (BSE filings); GAM Research';

// Operating data and company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), Q1 = C.q1fy27, QI = Q1.intl, QD = Q1.dom, FY26 = C.fy26, FY25 = C.fy25, BS = FY26.balance, EX = FY26.exceptional, HIST = C.history, INT = C.international, DOM = C.domestic;
const SH = C.profile.sharesIssuedCr;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = X.EPS26ADJ;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, netCash0 = grossCash0 - debt0;
if (Math.abs(debt0 - (BS.termLoanCr + BS.leaseLiabCr)) > 2) throw new Error(`SONATSOFTW borrowings ${debt0} vs AR ${BS.termLoanCr + BS.leaseLiabCr}`);
if (Math.abs(grossCash0 - (BS.cashCr + BS.otherBankCr + BS.currentInvCr)) > 5) throw new Error(`SONATSOFTW cash ${grossCash0} vs AR`);

// Two-business build: must equal model revenue and EBITDA
const SB = ASJ.segBuild;
const SEG = (() => { let dr = SB.domRevFy26, gc = SB.domGcFy26; return [0, 1, 2].map(i => { const intl = SB.usdM[i] * SB.inrPerUsd[i] / 10; dr *= 1 + SB.domGrowthPct[i] / 100; gc *= 1 + SB.domGcGrowthPct[i] / 100;
  const intlE = intl * SB.intlMarginPct[i] / 100, domE = gc * SB.domEbitdaPctOfGc[i] / 100;
  return { y: F.years[i], usd: SB.usdM[i], fx: SB.inrPerUsd[i], intl, intlE, intlM: SB.intlMarginPct[i], dom: dr, gc, gcPct: gc / dr * 100, domE, domM: domE / dr * 100, elim: SB.elimCr[i], rev: intl + dr + SB.elimCr[i], ebitda: intlE + domE }; }); })();
SEG.forEach((s, i) => {
  if (Math.abs(s.rev / F.sales[i] - 1) > 0.002) throw new Error(`SONATSOFTW build revenue ${s.y}: Rs${n0(s.rev)} cr vs model Rs${n0(F.sales[i])} cr`);
  if (Math.abs(s.ebitda - F.ebitda[i]) > 3) throw new Error(`SONATSOFTW build EBITDA ${s.y}: Rs${n0(s.ebitda)} cr vs model Rs${n0(F.ebitda[i])} cr`);
});
const usdGrowth = SB.usdM.map((u, i) => (u / (i ? SB.usdM[i - 1] : SB.usdMFy26) - 1) * 100);
const fxGrowth = SB.inrPerUsd.map((x, i) => (x / (i ? SB.inrPerUsd[i - 1] : SB.inrPerUsdFy26) - 1) * 100);
const intlShareE = SEG.map(s => s.intlE / s.ebitda * 100);

// Other-income build (assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield, OIP = ASJ.otherIncomeParts;
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = OIP.addBack[i] + OIP.forex[i] + OIP.misc[i]; return { y: F.years[i], open, tre, addBack: OIP.addBack[i], forex: OIP.forex[i], misc: OIP.misc[i], nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 0.6) throw new Error(`SONATSOFTW non-treasury other income ${o.y}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`SONATSOFTW other income ${o.y}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
if (Math.abs(OIP.addBack[0] - TY[0] / 100 * grossCash0) > 1) throw new Error(`SONATSOFTW add-back ${OIP.addBack[0]} vs ${n1(TY[0] / 100 * grossCash0)}`);
const op = FY26.otherIncomeParts, treInc26 = op.interest + op.mfGains, fxNet26 = op.fxGain + op.derivativeLoss, misc26 = op.writeBacks + op.leaseTermination + op.misc;
const avgCash26 = (A.cashAndInvestments[b] + A.cashAndInvestments[b - 1]) / 2, yld26 = treInc26 / avgCash26 * 100;

// Peers: IT set at the as-of close plus small and mid-cap names; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  const ok = i >= 4 && j > 0 && j3 >= 0;
  return { q1yoy: i >= 4 ? (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100 : null, cagr3: ok ? (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100 : null, fy26: j > 0 ? (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100 : null, opm: i >= 0 ? q.rows['OPM %'][i] : null, salesFy26: j > 0 ? pl.rows.Sales[j] : null }; };
const PG = Object.fromEntries([...new Set(['SONATSOFTW', ...X.PEERS, ...X.SET])].map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', BSOFT: 'Birlasoft', HEXT: 'Hexaware', CYIENT: 'Cyient', ZENSARTECH: 'Zensar', SONATSOFTW: 'Sonata' }[s] || s);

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
const EMK = ST.find(s => /Emkay/.test(s.broker)), ICI = ST.find(s => /ICICI/.test(s.broker));

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, A25, A24, Q1, QI, QD, FY26, FY25, BS, EX, HIST, INT, DOM, SH, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26ADJ, epsCagrFwd, grossCash0, debt0, netCash0, SB, SEG, usdGrowth, fxGrowth, intlShareE, TY, OIP, OI_BUILD, op, treInc26, fxNet26, misc26, avgCash26, yld26,
  PG, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, withEps, stEps, at, SENSV, streetMult, streetAtOurs, EMK, ICI };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps, 'sep28', n1(epsSep28), 'mcap', n0(mcap), 'cagr', n1(epsCagrFwd));
  console.log('SEG', SEG.map(s => [s.y, n0(s.intl), n0(s.intlE), n0(s.dom), n1(s.gc), n2(s.gcPct), n0(s.domE), n2(s.domM), n0(s.rev), n0(s.ebitda)].join(' ')).join(' | '), 'usdG', usdGrowth.map(n1), 'intlShare', intlShareE.map(n1));
  console.log('OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.total)]), 'yld26', n1(yld26), 'tre26', n1(treInc26), 'fx26', n1(fxNet26), 'misc26', n1(misc26), 'netCash0', n0(netCash0), n0(grossCash0), n0(debt0));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), 'mult', streetMult, streetAtOurs);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [v.fy26 && n1(v.fy26), v.q1yoy && n1(v.q1yoy), v.opm, v.salesFy26 && n0(v.salesFy26), v.cagr3 && n1(v.cagr3)]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('scen', SC.bull.tp, n1(SC.bull.upside), SC.bear.tp, n1(SC.bear.upside), 'ev', Math.round(mv('ev').value), 'dcf', Math.round(mv('dcf').value));
}
