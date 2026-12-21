// NLC India initiation: shared context for the Part B files. Loads the research JSONs, the built model and the multiple
// derivation (NLCINDIA.mult.js); checks the other-income and tax-plus-minorities builds (NLCINDIA.build.js) against the
// model and that the SOTP (NLCINDIA.val.js) reproduces the engine target in all three cases; computes the SOTP pieces,
// sensitivities, peers, price history, street aggregates and the rating (never typed). As of 30-Sep-2026.
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, RULE } = require('../../src/ratings');
const { peersAsOf } = require('./asof-peers');
const X = require('./NLCINDIA.mult');
const BLD = require('./NLCINDIA.build');
const VAL = require('./NLCINDIA.val');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NLCINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), ASJ = rd('assumptions.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NLCINDIA.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const SRC = 'NLC India annual report FY26, FY26 corporate presentation and Q1FY27 results (BSE/NSE filings); GAM Research';

// Company facts and operating data
const PER = SG.periods, seg = p => PER.find(x => x.p === p), Q1 = SG.q1fy27Lines, L26 = SG.fy26Lines, L25 = SG.fy25Lines;
const CAP = C.capacity, STN = C.stations, GEN = C.generation, MIN = C.mining, PR = C.projects, CX = C.capex, RCV = C.receivables;
const DIV = C.dividends, DEBT = C.debt, BKV = C.book, GRP = C.group, PROF = C.profile, TRF = C.tariff, NIRLF = C.nirl, GOV = C.governance, OFS = C.ofs, ONE = C.oneOffsFY26;
const stn = re => STN.find(s => re.test(s.name)), proj = re => PR.find(p => re.test(p.name)), grp = re => GRP.find(g => re.test(g.entity));

// Model outputs
const price = M.price.last, b = A.labels.length - 1, SH = X.SH, mcap = price * SH;
const eps = F.eps, BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const bvSep28 = mv('pb').metric, epsSep28 = mv('pe').metric, compMult = mv('pb').mult, peMult = mv('pe').mult;
const EPS26 = A.eps[b], EPS26ADJ = X.ADJ[2026], EPS25ADJ = X.ADJ[2025], PAT26ADJ = X.CORE26.pat;
const debt0 = A.borrowings[b], cash0 = (A.cash[b] || 0) + (A.investments[b] || 0), netDebt0 = debt0 - cash0;

// Build checks: other income and tax-plus-minorities must agree with the model; the SOTP must reproduce the engine target
const OI = BLD.otherIncome(ASJ), TX = BLD.taxMi(ASJ, F), NR = BLD.nirl(ASJ);
OI.forEach((o, i) => { if (Math.abs(o.total - F.otherIncome[i]) > 1) throw new Error(`NLCINDIA other income ${o.y}: build ${n0(o.total)} vs model ${n0(F.otherIncome[i])}`); });
TX.forEach((t, i) => { if (Math.abs(t.pat - F.pat[i]) > 5) throw new Error(`NLCINDIA PAT ${t.y}: build ${n0(t.pat)} vs model ${n0(F.pat[i])}`); });
const R = Object.fromEntries(['base', 'bull', 'bear'].map(c => [c, VAL.sotpOf(X, ASJ, M, c)]));
const tpOf = c => (c === 'base' ? V.tp : SC[c].tp);
['base', 'bull', 'bear'].forEach(c => { if (Math.round(R[c].total / 10) * 10 !== tpOf(c)) throw new Error(`NLCINDIA SOTP ${c}: Rs${n1(R[c].total)} does not reproduce the engine target ${tpOf(c)}`); });
const S0 = R.base, MULT = X.MULT;

// Sensitivities (value per share; the target stays the base SOTP)
const row = (k0, v, m) => ({ k: k0, m, v: Math.round(v), up: (Math.round(v) / price - 1) * 100 });
const SENSV = X.SENS.map(s => row(s.k, s.m * S0.core + S0.nirl, `core ${n2(s.m)}x`));
const nirlAt = em => (em * NR.ebitda - NR.netDebt) / SH;
const nirlPlan = (() => { const p = CAP.reMw.plan, R0 = ASJ.reBuild, s27 = (p.FY27 + p.FY28) / 2, s28 = (p.FY28 + p.FY29) / 2, ebitda = (s27 + s28) / 2 * R0.ebitdaPerMw;
  const netDebt = NR.netDebt + (s27 - NR.mwSep27) * R0.capexPerMw; return { s27, s28, ebitda, netDebt, eq: S0.em * ebitda - netDebt, costMult: R0.capexPerMw / R0.ebitdaPerMw }; })();
const NIRLSENS = [
  row('NIRL at Axis\'s 6.5x EV/EBITDA instead of our 9.5x', S0.coreVal + nirlAt(6.5), 'NIRL 6.5x'),
  row('NIRL at book × the core multiple (one P/B for the whole group)', S0.mult * S0.cons, `${S0.mult}x all book`),
  row(`NIRL at the company's capacity plan (${n0(CAP.reMw.plan.FY27)} / ${n0(CAP.reMw.plan.FY28)} / ${n0(CAP.reMw.plan.FY29)} MW), the extra plants debt-funded`, S0.coreVal + nirlPlan.eq / SH, `NIRL ${S0.em}x`),
];
const peAt = m => X.half(m * X.k(X.REF.pe));
const PESENS = [
  row(`P/E on reported EPS (own median ${n1(X.HPE_R.med)}x × factor; reported EPS includes regulatory income)`, peAt(X.HPE_R.med) * epsSep28, `${peAt(X.HPE_R.med)}x`),
  row(`P/E keeping the FY24 trough points (own median ${n1(X.HPE_ALL.med)}x × factor)`, peAt(X.HPE_ALL.med) * epsSep28, `${peAt(X.HPE_ALL.med)}x`),
];
const pbImplied = price / bvSep28, pbTrail = price / A.bvps[b], coreImplied = (price - S0.nirl) / S0.core;

// Peers: the power set at the as-of close (asof-peers) with exact-book P/B
const NAMES = { NTPC: 'NTPC', POWERGRID: 'Power Grid', TATAPOWER: 'Tata Power', JSWENERGY: 'JSW Energy', NHPC: 'NHPC', TORNTPOWER: 'Torrent Power', NLCINDIA: 'NLC India', SJVN: 'SJVN', CESC: 'CESC', NAVA: 'Nava' };
const shortName = s => NAMES[s] || s;
const PEERS = peersAsOf(['NLCINDIA', ...X.SET], ASOF);
const pbNow = Object.fromEntries([...X.PB5.rows, X.OWNPB].map(r => [r.s, r]));

// Price history to the as-of date
const PX = M.price.series.filter(([d]) => d <= ASOF), pxOn = d => X.pxAt(PX, d);
const yr1 = PX.filter(([d]) => d > '2025-09-30'), hi52 = Math.max(...yr1.map(x => x[1])), lo52 = Math.min(...yr1.map(x => x[1]));
const chg1y = (price / pxOn('2025-09-30') - 1) * 100, chg5y = (price / pxOn('2021-09-30') - 1) * 100, athPx = PROF.allTimeHigh.price;

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
const tpBuy = price * (1 + RULE.buy / 100), tpHold = price * (1 + RULE.sell / 100);
const coreForBuy = (tpBuy - S0.nirl) / S0.core, coreForHold = (tpHold - S0.nirl) / S0.core;

// Street as it stood on 30-Sep-2026
const ST = D.street.brokers.filter(s => s.date <= ASOF), withTp = ST.filter(s => s.tp);
const tps = withTp.map(s => s.tp).sort((a, c) => a - c), medTp = X.medI(tps), avgTp = tps.reduce((s, x) => s + x, 0) / tps.length;
const isBuy = r => /^(BUY|ADD|OUTPERFORM|ACCUMULATE)/i.test(r || ''), isSell = r => /^(SELL|REDUCE|UNDERPERFORM)/i.test(r || '');
const nBuy = ST.filter(s => isBuy(s.rating)).length, nSell = ST.filter(s => isSell(s.rating)).length, nHold = ST.length - nBuy - nSell;
const BK = name => ST.find(s => s.broker === name), AX = BK('Axis Securities'), SB = BK('SBI Securities'), CONS = SB.consensus;

module.exports = { ...X, X, fs, path, ROOT, RD, C, D, SG, ASJ, M, F, V, A, AS, SC, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, rup, shortDate, SRC,
  PER, seg, Q1, L26, L25, CAP, STN, GEN, MIN, PR, CX, RCV, DIV, DEBT, BKV, GRP, PROF, TRF, NIRLF, GOV, OFS, ONE, stn, proj, grp,
  price, b, SH, mcap, eps, BM, mv, bvSep28, epsSep28, compMult, peMult, EPS26, EPS26ADJ, EPS25ADJ, PAT26ADJ, debt0, cash0, netDebt0,
  OI, TX, NR, BLD, R, S0, MULT, SENSV, NIRLSENS, nirlPlan, PESENS, pbImplied, pbTrail, coreImplied, NAMES, shortName, PEERS, pbNow,
  PX, hi52, lo52, chg1y, chg5y, athPx, rating, ratingFor, RULE, buyBelow, sellAbove, tpBuy, tpHold, coreForBuy, coreForHold,
  ST, withTp, tps, medTp, avgTp, nBuy, nHold, nSell, BK, AX, SB, CONS };
if (require.main === module) {
  console.log('rating', rating, V.tp, n1(V.upside), 'buy<', buyBelow, 'sell>', sellAbove, 'eps', eps.map(n2), 'sep28 eps', n2(epsSep28), 'bv', n2(bvSep28), 'adj26', n2(EPS26ADJ), 'adj25', n2(EPS25ADJ));
  console.log('SOTP', ['base', 'bull', 'bear'].map(c => [c, n1(R[c].core), R[c].mult, n1(R[c].coreVal), R[c].em, n1(R[c].nirl), n1(R[c].total), tpOf(c)]));
  console.log('NIRL', JSON.stringify(NR, (k, v) => (typeof v === 'number' ? Math.round(v) : v)), 'pb implied', n2(pbImplied), 'trail', n2(pbTrail), 'core implied', n2(coreImplied), 'forBuy', n2(coreForBuy), 'forHold', n2(coreForHold));
  console.log('px', n1(hi52), n1(lo52), n1(chg1y), n1(chg5y), 'street', tps, medTp, nBuy, nHold, nSell);
  [...SENSV, ...NIRLSENS, ...PESENS].forEach(s => console.log(' ', s.m, s.v, n1(s.up), ratingFor(s.up), s.k));
  console.log('DCF', V.intrinsicTp, n0(mv('dcf').value), 'PE', n0(mv('pe').value), 'bull', SC.bull.tp, 'bear', SC.bear.tp);
  console.log('peers', PEERS.map(p => [p.symbol, p.mcapCr, p.pe, p.evEbitda, p.roe]).join(' '));
}
