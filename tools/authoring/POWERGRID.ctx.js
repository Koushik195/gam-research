// POWERGRID initiation: shared context for the Part B files. Loads the research JSONs, the built model and the multiple
// derivation (POWERGRID.mult.js); checks the other-income build (POWERGRID.build.js) against the model and that P/B x
// Sep-28E book reproduces the engine target; computes peers, street aggregates and the rating. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./POWERGRID.mult');
const BLD = require('./POWERGRID.build');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POWERGRID', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POWERGRID.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'Power Grid results presentations, earnings calls and annual report FY26 (BSE/NSE filings); GAM Research';

// Company facts and operating data
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const NET = C.network, OPS = C.operations, CX = C.capex, OB = C.orderBook, TB = C.tbcb, RE = C.regulatedEquityPL, BIZ = C.businessFY, C26 = C.consolidatedFY26, C25 = C.consolidatedFY25;
const Q1 = C.q1fy27, OO = C.oneOffs, STD = C.standalone, BS = C.balanceMar26, K = C.capital, GOV = C.governance;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = X.SH, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, pbMult = mv('pb').mult, peMult = mv('pe').mult;
const EPS26 = A.eps[b], EPS26ADJ = X.ADJ[2026], EPS25ADJ = X.ADJ[2025], PAT26ADJ = EPS26ADJ * SH;
const debt0 = A.borrowings[b], cash0 = (A.cash[b] || 0) + (A.investments[b] || 0), netDebt0 = debt0 - cash0;

// Build checks: other income must agree with the model; P/B x Sep-28E book must reproduce the engine target
const OI = BLD.otherIncome(ASJ);
OI.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`POWERGRID other income ${o.y}: build ${n0(o.total)} vs model ${n0(F.otherIncome[i])}`); });
const rnd10 = v => Math.round(v / 10) * 10;
if (rnd10(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`POWERGRID P/B ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);
['bull', 'bear'].forEach(c => { const m = SC[c].blend.methods.find(x => x.key === 'pb'); if (rnd10(X.MULT.pb[c] * m.metric) !== SC[c].tp) throw new Error(`POWERGRID ${c}: ${X.MULT.pb[c]}x x ${n2(m.metric)} vs engine ${SC[c].tp}`); });
const row = (k0, v, m) => { const r = rnd10(v); return { k: k0, m, v: r, up: (r / price - 1) * 100 }; };
const SENSV = X.SENS.map(s => row(s.k, s.m * bvSep28, `${n2(s.m)}x`));
const PESENS = [
  row(`P/E on reported EPS (own median ${n1(X.HPE_R.med)}x × factor)`, X.half(X.HPE_R.med * X.k(X.REF.pe)) * epsSep28, `${X.half(X.HPE_R.med * X.k(X.REF.pe))}x`),
  row(`P/E since the 2023 re-rating (own median ${n1(X.HPE_RR.med)}x × factor; flag)`, X.half(X.HPE_RR.med * X.k(X.REF.pe)) * epsSep28, `${X.half(X.HPE_RR.med * X.k(X.REF.pe))}x`),
];
const pbImplied = price / bvSep28, pbTrail = price / A.bvps[b];

// Peers: the power set at the as-of close (asof-peers) with exact-book P/B
const NAMES = { NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' };
const shortName = s => NAMES[s] || s;
const pbNow = Object.fromEntries([...X.PB5.rows, X.OWNPB].map(r => [r.s, r]));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const tpBuy = price * (1 + RULE.buy / 100), tpSell = price * (1 + RULE.sell / 100);
const pbForBuy = tpBuy / bvSep28, pbForSell = tpSell / bvSep28;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /BUY|OUTPERFORM|OVERWEIGHT/i.test(s.rating || '')).length, nHold = ST.filter(s => /HOLD|NEUTRAL/i.test(s.rating || '')).length, nSell = ST.filter(s => /SELL|UNDERPERFORM|UNDERWEIGHT|REDUCE/i.test(s.rating || '')).length;
const BK = name => ST.find(s => s.broker === name);
const streetEps = ST.filter(s => s.eps && s.eps.FY28E && s.verified);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, NET, OPS, CX, OB, TB, RE, BIZ, C26, C25, Q1, OO, STD, BS, K, GOV, price, b, SH, mcap, eps, BM, mv, bvSep28, epsSep28, pbMult, peMult,
  EPS26, EPS26ADJ, EPS25ADJ, PAT26ADJ, debt0, cash0, netDebt0, OI, BLD, rnd10, SENSV, PESENS, pbImplied, pbTrail, NAMES, shortName, pbNow, rating, ratingFor, RULE,
  buyBelow, sellAbove, tpBuy, tpSell, pbForBuy, pbForSell, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, BK, streetEps };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n2), 'sep28 eps', n2(epsSep28), 'bv', n2(bvSep28), 'adj26', n2(EPS26ADJ), 'adj25', n2(EPS25ADJ), 'mcap', n0(mcap));
  console.log('pb implied', n2(pbImplied), 'trail', n2(pbTrail), 'forBuy', n2(pbForBuy), 'forSell', n2(pbForSell), 'netDebt0', n0(netDebt0));
  console.log('OI', OI.map(o => [o.y, n0(o.nonJv), o.jv]));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'streetEps', streetEps.map(s => [s.broker, s.eps.FY27E, s.eps.FY28E]));
  [...SENSV, ...PESENS].forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('DCF', V.intrinsicTp, n0(mv('dcf').value), 'PE', n0(mv('pe').value), 'bull', SC.bull.tp, 'bear', SC.bear.tp);
}
