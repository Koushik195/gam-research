// NETWEB (Netweb Technologies India) initiation: shared context for the Part B files. Loads the research JSONs, the built
// model and the valuation derivation (NETWEB.mult.js), checks the revenue build (organic + large strategic orders) and the
// other-income build against the model, adds back the QIP cash the engine cannot hold, and computes peers, street
// aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const X = require('./NETWEB.mult');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NETWEB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NETWEB.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Netweb results, presentations, earnings calls and annual report (BSE filings); GAM Research';

// Company facts
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24'), Q1 = C.q1fy27, Q1P = C.q1fy26, FY26 = C.fy26, FY25 = C.fy25, IPO = C.ipo, QIPD = C.qip, BAL = C.balance, CUS = C.customers, L1 = SG.q1fy27Lines, SO = SG.strategicExecution;
const LINES = [['hpc', 'HPC (supercomputing) systems'], ['cloud', 'Private cloud & HCI'], ['ai', 'AI systems (GPU servers)'], ['dcServers', 'Data-centre servers'], ['hps', 'High-performance storage'], ['softwareOther', 'Software, services, spares & other']];

// Model outputs
const price = M.price.last, b = A.labels.length - 1, mcap = price * C.profile.sharesIssuedCr;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const epsSep28 = mv('pe').metric, peMult = mv('pe').mult, evMult = mv('ev').mult, ebitdaSep28 = mv('ev').metric;
const EPS26 = A.eps[b], EPS26REP = X.rep[2026];
const epsCagrFwd = (Math.pow(eps[2] / EPS26, 1 / 3) - 1) * 100;

// Revenue build: organic (FY26 Rs1,624.8 cr ex-strategic) x growth + large strategic AI orders must equal model revenue
const RB = { organicBase: FY26.organicRevCr, organicGrowth: [35, 30, 30], large: [SO.remainingMar26, 1045, 1200] };
const REV = (() => { let o = RB.organicBase; return [0, 1, 2].map(i => { o *= 1 + RB.organicGrowth[i] / 100; return { organic: o, large: RB.large[i], tot: o + RB.large[i] }; }); })();
REV.forEach((r, i) => { const gap = Math.abs(r.tot / F.sales[i] - 1); if (gap > 0.003) throw new Error(`NETWEB revenue build ${F.years[i]}: Rs${Math.round(r.tot)} cr vs model Rs${Math.round(F.sales[i])} cr`); });

// Other-income build (sourced parts; assumptions _otherIncomeWhy). treasuryYield is zero, so the parts are the model line
const OI_PARTS = { q1: [8.5, 0, 0], deposits: [12, 16, 20], qip: [33, 20, 3], fx: [0, 0, 0] };
const OI_BUILD = [0, 1, 2].map(i => { const tot = Object.values(OI_PARTS).reduce((s, a) => s + a[i], 0); return { tot, net: tot - F.interest[i] }; });
OI_BUILD.forEach((o, i) => { if (Math.abs(o.tot - F.otherIncome[i]) > 0.5 || Math.abs(o.tot - AS.otherIncome[i]) > 0.5) throw new Error(`NETWEB other income ${F.years[i]}: parts ${o.tot} vs model ${F.otherIncome[i]}`); });
const depRate = FY26.otherIncomeParts.depositInterest / FY26.revenueCr; // 0.40% of revenue
[[(F.sales[0] - Q1.revenueCr) * depRate, OI_PARTS.deposits[0]], [F.sales[1] * depRate, OI_PARTS.deposits[1]], [F.sales[2] * depRate, OI_PARTS.deposits[2]]].forEach(([c, p], i) => { if (Math.abs(c - p) > 1) throw new Error(`NETWEB deposit interest ${F.years[i]}: ${c.toFixed(1)} vs ${p}`); });
if (Math.abs(840 * 0.065 * 7.3 / 12 - OI_PARTS.qip[0]) > 1) throw new Error('NETWEB QIP interest FY27E off');
if (AS.treasuryYield.some(y => y !== 0)) throw new Error('NETWEB: treasury yield must stay zero (other income is built line by line)');

// QIP cash the engine cannot hold (no share-issue line): added back to the EV and DCF cross-checks in the text
const QIP_PS = X.QIP_NET / F.shares, evAdj = mv('ev').value + QIP_PS, dcfAdj = mv('dcf').value + QIP_PS;
const owcNow = F.owcPct, owcGuide = 25, wcExtra = (owcGuide - owcNow) / 100 * F.sales[0], wcExtraPs = wcExtra / F.shares;

// Peers: growth and margins from each screener.json (latest quarter public by 30-Sep: Jun-2026)
const raw = s => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', s, 'screener.json'), 'utf8'));
const growthOf = s => { const R = raw(s), q = R.tables.quarters, pl = R.tables['profit-loss'], i = q.periods.indexOf('Jun 2026'), j = pl.periods.indexOf('Mar 2026'), j3 = pl.periods.indexOf('Mar 2023');
  return { q1yoy: (q.rows.Sales[i] / q.rows.Sales[i - 4] - 1) * 100, cagr3: (Math.pow(pl.rows.Sales[j] / pl.rows.Sales[j3], 1 / 3) - 1) * 100, fy26: (pl.rows.Sales[j] / pl.rows.Sales[j - 1] - 1) * 100, opm: q.rows['OPM %'][i], salesFy26: pl.rows.Sales[j] }; };
const HW = ['NETWEB', 'DIXON', 'KAYNES', 'SYRMA', 'PGEL', 'AMBER'];
const PG = Object.fromEntries(HW.map(s => [s, growthOf(s)]));
const shortName = s => ({ TCS: 'TCS', INFY: 'Infosys', HCLTECH: 'HCLTech', WIPRO: 'Wipro', TECHM: 'Tech Mahindra', LTM: 'LTM (LTIMindtree)', PERSISTENT: 'Persistent', COFORGE: 'Coforge', MPHASIS: 'Mphasis', LTTS: 'L&T Technology Services',
  DIXON: 'Dixon Technologies', KAYNES: 'Kaynes Technology', SYRMA: 'Syrma SGS', PGEL: 'PG Electroplast', AMBER: 'Amber Enterprises', HAVELLS: 'Havells', BLUESTARCO: 'Blue Star', WHIRLPOOL: 'Whirlpool of India', POLYCAB: 'Polycab', NETWEB: 'Netweb Technologies' }[s] || s);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const medI = X.medI, tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /Buy|Add|Accumulate|Overweight/.test(s.rating || '')).length, nHold = ST.filter(s => /Hold|Neutral/.test(s.rating || '')).length, nSell = ST.filter(s => /Sell|Reduce|Underweight/.test(s.rating || '')).length;
const MN = ST.find(s => /MNCL/.test(s.broker)), IC = ST.find(s => s.broker === 'ICICI Securities'), MNPS = mn => mn * X.SH_PRE / F.shares; // MNCL EPS on post-QIP shares
const at = m => Math.round(m * epsSep28 / 10) * 10;
const SENSV = X.SENS.map(s => { const v = at(s.m); return { ...s, v, up: (v / price - 1) * 100 }; });
const peNow = price / epsSep28;

module.exports = { ...X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, A26, A25, A24, Q1, Q1P, FY26, FY25, IPO, QIPD, BAL, CUS, L1, SO, LINES, price, b, mcap, eps, BM, mv, epsSep28, peMult, evMult, ebitdaSep28,
  EPS26, EPS26REP, epsCagrFwd, RB, REV, OI_PARTS, OI_BUILD, depRate, QIP_PS, evAdj, dcfAdj, owcNow, owcGuide, wcExtra, wcExtraPs,
  PG, HW, shortName, rating, ratingFor, buyBelow, sellAbove, buyAt, sellAt, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, MN, IC, MNPS, at, SENSV, peNow };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n1), 'sep28', n1(epsSep28), 'peNow', n1(peNow), 'cagr', n1(epsCagrFwd));
  console.log('rev', REV.map(r => [n0(r.organic), n0(r.large), n0(r.tot)]), 'OI', OI_BUILD.map(o => [o.tot, n1(o.net)]), 'QIP/sh', n1(QIP_PS), 'evAdj', n0(evAdj), 'dcfAdj', n0(dcfAdj), 'owc', n1(owcNow), 'wcExtra', n0(wcExtra), n0(wcExtraPs));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'MN post-QIP', ['FY27E', 'FY28E', 'FY29E'].map(y => n1(MNPS(MN.eps[y]))));
  console.log('PG', JSON.stringify(Object.fromEntries(Object.entries(PG).map(([k, v]) => [k, [n1(v.fy26), n1(v.q1yoy), v.opm, n0(v.salesFy26), n1(v.cagr3)]]))));
  SENSV.forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('scen', JSON.stringify(Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, [v.tp, n1(v.upside)]]))), 'ev', n0(mv('ev').value), 'dcf', n0(mv('dcf').value));
}
