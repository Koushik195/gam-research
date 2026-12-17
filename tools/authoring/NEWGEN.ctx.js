// NEWGEN (Newgen Software Technologies) initiation: shared context for the Part B files. Loads the research JSONs, the built
// model and the valuation derivation (NEWGEN.mult.js), checks the revenue-stream build and the other-income build against the
// model, and computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
// IT peer set (PLAYBOOK 7c, as INTELLECT / OFSS / SONATSOFTW): TCS, INFY, HCLTECH, WIPRO, LTM, PERSISTENT, COFORGE, MPHASIS, LTTS;
// TECHM excluded (trough-distorted). Newgen is outside the set: factor = median of all nine, P/E -31.30%, EV/EBITDA -34.60%.
// Software-product sub-set (OFSS, INTELLECT) is a sensitivity row only (two names; thin).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./NEWGEN.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NEWGEN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NEWGEN.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Newgen results, investor presentations, earnings calls and annual report (BSE filings); GAM Research';

// Operating data and company facts
const SQ = SG.quarterly, SA = SG.annual, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const Q1 = C.q1fy27, FY26 = C.fy26, FY25 = C.fy25, BS = FY26.balance, BS25 = FY25.balance, REC = C.receivables, GEO = C.segmentsGeo, PROF = C.profile, MG = C.management, HIST = C.history;
const STREAMS = ['products', 'implementation', 'ats', 'support', 'saas'], SN = { products: 'Products (licences)', implementation: 'Implementation and other services', ats: 'ATS/AMC', support: 'Support', saas: 'SaaS' };
const SH = PROF.sharesIssuedCr;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26ADJ = X.EPS26ADJ;
const epsCagrFwd = (Math.pow(eps[2] / EPS26ADJ, 1 / 3) - 1) * 100;
const grossCash0 = (A.cash[b] || 0) + (A.investments[b] || 0), debt0 = A.borrowings[b] || 0, OT = AS.otherTreasury.base;
const netCash0 = grossCash0 + OT - debt0;
if (Math.abs(grossCash0 + OT - FY26.cashCo) > 1.5) throw new Error(`NEWGEN gross treasury ${grossCash0 + OT} vs company.json ${FY26.cashCo}`);
if (Math.abs(SH - A.pat[b] / A.eps[b]) > 0.03) throw new Error(`NEWGEN implied shares ${(A.pat[b] / A.eps[b]).toFixed(4)} vs ${SH}`);
const unroundedTp = peMult * epsSep28, unroundedUp = (unroundedTp / price - 1) * 100;

// Revenue build: five streams x growth; total must equal the model's revenue
const RB = ASJ.revenueBuild;
const build = (() => { let lv = { ...RB.baseFy26 }; let prev = STREAMS.reduce((s, k) => s + lv[k], 0); return [0, 1, 2].map(i => { lv = Object.fromEntries(STREAMS.map(k => [k, lv[k] * (1 + RB.growthPct[k][i] / 100)])); const tot = STREAMS.reduce((s, k) => s + lv[k], 0); const g = (tot / prev - 1) * 100; prev = tot; return { ...lv, tot, g, annuity: lv.ats + lv.support + lv.saas }; }); })();
build.forEach((u, i) => { if (Math.abs(u.g - F.salesGrowth[i]) > 0.1) throw new Error(`NEWGEN revenue build ${F.years[i]}: ${u.g.toFixed(2)}% vs model ${F.salesGrowth[i].toFixed(2)}%`); });
const annuityShare = build.map(u => u.annuity / u.tot * 100);

// Other-income build (sourced parts; assumptions _treasuryWhy / _otherIncomeWhy). Must sum to the model.
const TY = AS.treasuryYield, OIP = ASJ.otherIncomeParts;
const OI_BUILD = [0, 1, 2].map(i => { const open = i ? F.treasury[i - 1] : netCash0, tre = TY[i] / 100 * Math.max(open, 0); const nonT = OIP.addBack[i] + OIP.writeBacks[i] + OIP.misc[i]; return { y: F.years[i], open, tre, nonT, total: tre + nonT, net: tre + nonT - F.interest[i] }; });
OI_BUILD.forEach((o, i) => {
  if (Math.abs(o.nonT - AS.otherIncome[i]) > 0.6) throw new Error(`NEWGEN non-treasury other income ${o.y}: parts ${o.nonT} vs assumptions ${AS.otherIncome[i]}`);
  if (Math.abs(o.total - F.otherIncome[i]) > 1.5) throw new Error(`NEWGEN other income ${o.y}: build ${n1(o.total)} vs model ${F.otherIncome[i]}`);
});
const oi = C.otherIncome26, treInc26 = oi.depositInterest + oi.bondInterest + oi.mfGains + oi.fairValueGains;
const yld26 = treInc26 / ((FY25.cashCo + FY26.cashCo) / 2) * 100;
const oiTtm = 13.22 + 20.05 + 4.35 + Q1.otherIncomeCr; // Screener 'other income normal', Sep-25 to Jun-26 quarters

// Quality facts
const recDays = o => (o.receivablesNetCr + o.contractAssetsCr) / (o === BS ? A.sales[b] : A.sales[b - 1]) * 365;
const esopSwingPp = (FY26.esopCostFy25Cr - FY26.esopCostCr) / A.sales[b] * 100;
const fcf5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].reduce((s, l) => { const i = A.labels.indexOf(l); return { cfo: s.cfo + A.cfo[i], capex: s.capex + (A.capex[i] || 0), pat: s.pat + A.pat[i], div: s.div + (A.dividendsPaid[i] || 0) }; }, { cfo: 0, capex: 0, pat: 0, div: 0 });

// Peers: software-product names and the IT set at the as-of close; growth from each screener.json
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const PEERS = ['NEWGEN', 'OFSS', 'INTELLECT', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS', 'INFY', 'TCS'];
const PG = Object.fromEntries(PEERS.map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services', OFSS: 'Oracle Financial Services', NEWGEN: 'Newgen Software', INTELLECT: 'Intellect Design Arena', TECHM: 'Tech Mahindra' }[s] || s);
const trailPe = X.P.NEWGEN.pe; // one trailing P/E in the report: asof-peers (Screener basis, EPS before exceptional items)

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified), CORE = withTp.filter(s => !s.outlier);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), medTpCore = medI(CORE.map(s => s.tp)), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const withEps = ST.filter(s => s.eps);
const stEps = y => medI(withEps.map(s => s.eps[y]).filter(v => v != null));
const ICI = ST.find(s => /ICICI Direct/.test(s.broker));
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const streetMult = medI(ST.filter(s => s.multiple).map(s => parseFloat(s.multiple)));
const streetAtOurs = Math.round(streetMult * eps[1]);

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, shortDate, SRC,
  SQ, SA, yr, qq, Q1, FY26, FY25, BS, BS25, REC, GEO, PROF, MG, HIST, STREAMS, SN, SH, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26ADJ, epsCagrFwd, grossCash0, debt0, OT, netCash0, unroundedTp, unroundedUp, RB, build, annuityShare, TY, OIP, OI_BUILD, oi, treInc26, yld26, oiTtm,
  recDays, esopSwingPp, fcf5, PG, PEERS, shortName, trailPe, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt,
  ST, withTp, VER, CORE, tps, medTp, medTpCore, avgTp, nBuy, nHold, nSell, withEps, stEps, ICI, at, SENSV, streetMult, streetAtOurs };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'unrounded', n1(unroundedTp), n1(unroundedUp), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28', n1(epsSep28), 'mcap', n0(mcap), 'net0', n0(netCash0), 'cagr', n1(epsCagrFwd));
  console.log('build', build.map(u => [n0(u.tot), n1(u.g), n0(u.annuity)]), 'annuity%', annuityShare.map(n1), 'OI', OI_BUILD.map(o => [n0(o.open), n1(o.tre), o.nonT, n1(o.total)]), 'yld26', n1(yld26), 'oiTtm', n1(oiTtm));
  console.log('street', tps, medTp, medTpCore, n0(avgTp), nBuy, nHold, nSell, 'eps med', stEps('FY27E'), stEps('FY28E'), 'mult', streetMult, streetAtOurs, 'recDays', n0(recDays(BS)), n0(recDays(BS25)), 'esop pp', n1(esopSwingPp), 'fcf5', JSON.stringify(fcf5), 'trailPe', trailPe);
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  console.log('P', JSON.stringify(Object.fromEntries(PEERS.map(s => [s, [X.P[s]?.mcapCr, X.P[s]?.pe, X.P[s]?.evEbitda, X.P[s]?.ebitdaMargin, X.P[s]?.roe]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('scen', SC.bull.tp, n1(SC.bull.upside), SC.bear.tp, n1(SC.bear.upside), 'ev', Math.round(mv('ev').value), 'dcf', Math.round(mv('dcf').value));
}
