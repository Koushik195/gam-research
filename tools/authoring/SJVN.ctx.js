// SJVN initiation: shared context for the Part B files. Loads the research JSONs, the built model and the multiple
// derivation (SJVN.mult.js); checks the business, other-income and dividend builds (SJVN.build.js) against the model and
// that P/B x Sep-28E book reproduces the engine target; computes peers, street aggregates and the rating. As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const X = require('./SJVN.mult');
const BLD = require('./SJVN.build');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SJVN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SJVN.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'SJVN annual report FY26, FY26 investor presentation, Q4FY26 earnings call, Q1FY27 results (BSE/NSE filings); GAM Research';

// Company facts and operating data
const CAP = C.capacity, PL = C.plants, PR = C.projects, CX = C.capex, INC = C.incentivesCr, RCV = C.receivables, DIV = C.dividends;
const DEBT = C.debt, BKV = C.book, GRP = C.group, PROF = C.profile, OWN = C.ownership, Q1 = C.q1fy27, SA = C.standalone, SUBS = C.subsidiariesFY26;
const SEGB = SG.build, SQ = SG.quarters, qq = q => SQ.find(x => x.q === q), seg = k => SEGB.find(s => s.seg === k);
const proj = name => PR.find(p => p.name.startsWith(name)), plant = name => PL.find(p => p.name.startsWith(name));

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = X.SH, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, pbMult = mv('pb').mult, peMult = mv('pe').mult;
const EPS26 = A.eps[b], EPS26ADJ = X.ADJ[2026], EPS25ADJ = X.ADJ[2025], PAT26ADJ = EPS26ADJ * SH;
const debt0 = A.borrowings[b], cash0 = (A.cash[b] || 0) + (A.investments[b] || 0), netDebt0 = debt0 - cash0;

// Build checks: business build, other income and dividends must agree with the model; P/B x Sep-28E book = target
const SEGS = BLD.segments(ASJ), OI = BLD.otherIncome(ASJ);
SEGS.forEach((s, i) => {
  if (Math.abs(s.rev - F.sales[i]) > 3) throw new Error(`SJVN revenue ${s.y}: build ${n0(s.rev)} vs model ${n0(F.sales[i])}`);
  if (Math.abs(s.ebitda - F.ebitda[i]) > 3) throw new Error(`SJVN EBITDA ${s.y}: build ${n0(s.ebitda)} vs model ${n0(F.ebitda[i])}`);
});
OI.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`SJVN other income ${o.y}: build ${n0(o.total)} vs model ${n0(F.otherIncome[i])}`); });
ASJ.dpsBuild.dps.forEach((d, i) => { if (Math.abs(d - F.dps[i]) > 0.01) throw new Error(`SJVN DPS ${F.years[i]}: build ${d} vs model ${n2(F.dps[i])}`); });
const rnd = v => Math.round(v);
if (rnd(X.MULT.pb.base * bvSep28) !== V.tp) throw new Error(`SJVN P/B ${X.MULT.pb.base}x x ${n2(bvSep28)} does not reproduce the engine target ${V.tp}`);
['bull', 'bear'].forEach(c => { const m = SC[c].blend.methods.find(x => x.key === 'pb'); if (rnd(X.MULT.pb[c] * m.metric) !== SC[c].tp) throw new Error(`SJVN ${c}: ${X.MULT.pb[c]}x x ${n2(m.metric)} vs engine ${SC[c].tp}`); });
const row = (k0, v, m) => { const r = rnd(v); return { k: k0, m, v: r, up: (r / price - 1) * 100 }; };
const SENSV = X.SENS.map(s => row(s.k, s.m * bvSep28, `${n2(s.m)}x`));
const PESENS = [
  row(`P/E on reported EPS (own median ${n1(X.HPE_R.med)}x × factor)`, X.half(X.HPE_R.med * X.k(X.REF.pe)) * epsSep28, `${X.half(X.HPE_R.med * X.k(X.REF.pe))}x`),
  row(`P/E since the 2023 re-rating (own median ${n1(X.HPE_RR.med)}x × factor; flag)`, X.half(X.HPE_RR.med * X.k(X.REF.pe)) * epsSep28, `${X.half(X.HPE_RR.med * X.k(X.REF.pe))}x`),
];
const pbImplied = price / bvSep28, pbTrail = price / A.bvps[b], pbFwd = price / F.bvps[0];

// Peers: the power set at the as-of close (asof-peers) with exact-book P/B
const NAMES = { NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' };
const shortName = s => NAMES[s] || s;
const pbNow = Object.fromEntries([...X.PB5.rows, X.OWNPB].map(r => [r.s, r]));

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const tpBuy = price * (1 + RULE.buy / 100), tpSell = price * (1 + RULE.sell / 100);
const pbForBuy = tpBuy / bvSep28, pbForSell = tpSell / bvSep28;

// Street as it stood on 30-Sep-2026 (latest note per broker; superseded notes kept for history)
const ST = D.street.brokers.filter(s => s.date <= ASOF && !s.superseded), withTp = ST.filter(s => s.tp), VER = ST.filter(s => s.verified);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|OUTPERFORM)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell;
const BK = name => D.street.brokers.find(s => s.broker === name);
const streetEps = ST.filter(s => s.eps && s.eps.FY28E);

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, SRC,
  CAP, PL, PR, CX, INC, RCV, DIV, DEBT, BKV, GRP, PROF, OWN, Q1, SA, SUBS, SEGB, SQ, qq, seg, proj, plant, price, b, SH, mcap, eps, BM, mv,
  bvSep28, epsSep28, pbMult, peMult, EPS26, EPS26ADJ, EPS25ADJ, PAT26ADJ, debt0, cash0, netDebt0, SEGS, OI, BLD, rnd, SENSV, PESENS, pbImplied, pbTrail, pbFwd,
  NAMES, shortName, pbNow, rating, ratingFor, RULE, buyBelow, sellAbove, tpBuy, tpSell, pbForBuy, pbForSell, ST, withTp, VER, tps, medTp, avgTp,
  nBuy, nHold, nSell, BK, streetEps };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n2), 'sep28 eps', n2(epsSep28), 'bv', n2(bvSep28), 'adj26', n2(EPS26ADJ), 'adj25', n2(EPS25ADJ), 'mcap', n0(mcap));
  console.log('pb implied', n2(pbImplied), 'trail', n2(pbTrail), 'fwd', n2(pbFwd), 'forBuy', n2(pbForBuy), 'forSell', n2(pbForSell), 'netDebt0', n0(netDebt0));
  console.log('street', tps, medTp, n0(avgTp), nBuy, nHold, nSell, 'streetEps', streetEps.map(s => [s.broker, s.eps.FY27E, s.eps.FY28E]));
  [...SENSV, ...PESENS].forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('DCF', n0(mv('dcf').value), 'PE', n0(mv('pe').value), 'bull', SC.bull.tp, 'bear', SC.bear.tp, 'ADJ', [2021, 2022, 2023, 2024, 2025, 2026].map(y => n2(X.ADJ[y])));
}
