// NTPC initiation: shared context for the Part B files. Loads the research JSONs, the built model, the multiple derivation
// (NTPC.mult.js) and the SOTP (NTPC.val.js); checks the other-income and tax-plus-minorities builds (NTPC.build.js)
// against the model; computes peers, street aggregates and the rating. As of 30-Sep-2026 (Q1FY27 basis).
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./NTPC.mult');
const BLD = require('./NTPC.build');
const VAL = require('./NTPC.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NTPC', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NTPC.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'NTPC results, operational & financial snapshots, earnings calls, analysts meet and annual report (BSE/NSE filings); GAM Research';

// Company facts and operating data
const SA = SG.annual, SQ = SG.quarterly, yr = fy => SA.find(a => a.fy === fy), qq = q => SQ.find(x => x.q === q);
const CAP = C.capacityMw, OPS = C.operations, RE = C.regulatedEquity, STD = C.standalone, BR = C.bridge, NG = C.ngel, K = C.capital, Q1 = C.q1fy27, C26 = C.consolidatedFY26, C25 = C.consolidatedFY25;

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = VAL.SH, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, peMult = mv('pe').mult;
const EPS26 = A.eps[b], EPS26ADJ = X.ADJ[2026], EPS25ADJ = X.ADJ[2025];
const debt0 = A.borrowings[b], cash0 = (A.cash[b] || 0) + (A.investments[b] || 0), netDebt0 = debt0 - cash0;

// Builds: other income and tax-plus-minorities must agree with the model
const OI = BLD.otherIncome(ASJ), TX = BLD.taxMi(ASJ, F);
OI.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`NTPC other income ${o.y}: build ${n0(o.total)} vs model ${n0(F.otherIncome[i])}`); });
TX.forEach((t, i) => { if (Math.abs(t.rate - AS.taxRate[i]) > 0.3) throw new Error(`NTPC tax+minorities ${t.y}: build ${n1(t.rate)}% vs ${AS.taxRate[i]}%`); });

// SOTP (base, bull, bear and sensitivity rows); must reproduce the engine's target
const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, VAL.sotpOf(X, ASJ, M, c)]));
const rnd10 = v => Math.round(v / 10) * 10;
if (rnd10(R.base.total) !== V.tp) throw new Error(`NTPC SOTP Rs${n1(R.base.total)} does not reproduce the engine target Rs${V.tp}`);
['bull', 'bear'].forEach(c => { if (rnd10(R[c].total) !== SC[c].tp) throw new Error(`NTPC ${c} SOTP Rs${n1(R[c].total)} vs engine ${SC[c].tp}`); });
const B0 = R.base, row = (k0, v, m) => { const r = rnd10(v); return { k: k0, m, v: r, up: (r / price - 1) * 100 }; };
const SENSV = X.SENS.map(s => row(s.k, VAL.sotpOf(X, ASJ, M, 'base', s.m).total, `${n2(s.m)}x`));
const NGROWS = [
  row('NGEL at market, no holding-company discount', B0.coreVal + B0.ngelMkt / SH, `${n2(B0.mult)}x`),
  row('NGEL at a 25% discount (MOSL, PL, Axis)', B0.coreVal + B0.ngelMkt * 0.75 / SH, `${n2(B0.mult)}x`),
  row(`NGEL at the core multiple on its own book (₹${n1(B0.ngelBv)} a share), not at market`, B0.mult * B0.cons, `${n2(B0.mult)}x`),
];
const coreImplied = (price - B0.ngel) / B0.core; // core P/B in today's price, NGEL as in the base
const coreAt = tp => (tp - B0.ngel) / B0.core; // core P/B on our Sep-28E core book implied by a target (NGEL as in our base)

// Peers: the power set at the as-of close (asof-peers) with exact-book P/B
const NAMES = { NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' };
const shortName = s => NAMES[s] || s;
const pbNow = Object.fromEntries([...X.PB5.rows, X.OWNPB].map(r => [r.s, r]));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
const tpBuy = price * (1 + RULE.buy / 100), tpSell = price * (1 + RULE.sell / 100);
const coreForBuy = (tpBuy - B0.ngel) / B0.core, coreForSell = (tpSell - B0.ngel) / B0.core;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const nBuy = ST.filter(s => /BUY|OUTPERFORM|OVERWEIGHT/i.test(s.rating || '')).length, nHold = ST.filter(s => /HOLD|NEUTRAL/i.test(s.rating || '')).length, nSell = ST.filter(s => /SELL|UNDERPERFORM|UNDERWEIGHT/i.test(s.rating || '')).length;
const BK = name => ST.find(s => s.broker === name);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC,
  SA, SQ, yr, qq, CAP, OPS, RE, STD, BR, NG, K, Q1, C26, C25, price, b, SH, mcap, eps, BM, mv, bvSep28, epsSep28, peMult, EPS26, EPS26ADJ, EPS25ADJ,
  debt0, cash0, netDebt0, OI, TX, R, B0, rnd10, SENSV, NGROWS, coreImplied, coreAt, NAMES, shortName, pbNow, rating, ratingFor, RULE,
  buyBelow, sellAbove, tpBuy, tpSell, coreForBuy, coreForSell, ST, withTp, VER, tps, medTp, avgTp, nBuy, nHold, nSell, BK };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n2), 'sep28 eps', n2(epsSep28), 'bv', n2(bvSep28), 'adj26', n2(EPS26ADJ), 'mcap', n0(mcap));
  console.log('SOTP', ['base', 'bull', 'bear'].map(c => [c, n2(R[c].cons), n2(R[c].core), R[c].mult, n0(R[c].coreVal), n1(R[c].ngel), n0(R[c].total), R[c].composite.toFixed(3)]));
  console.log('OI', OI.map(o => [o.y, n0(o.nonJv), o.jv]), 'TX', TX.map(t => [t.y, n0(t.tax), t.mi, n2(t.rate)]));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'coreImplied', n2(coreImplied), 'street median core', n2(coreAt(medTp)), 'coreForBuy', n2(coreForBuy), 'coreForSell', n2(coreForSell));
  [...SENSV, ...NGROWS].forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('DCF', V.tp, n0(V.perShare), mv('dcf').value && n0(mv('dcf').value), 'PE', n0(mv('pe').value), 'bull', SC.bull.tp, 'bear', SC.bear.tp);
}
