// IndusInd Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
// BANK SET AND METHOD: follows the note at the top of FEDERALBNK.ctx.js (set computed by FEDERALBNK.bankset.js, read only).
// IndusInd is one of the five members excluded as distorted (loss quarters Q4FY25 and Q2FY26; FY26 EPS ₹11.41 vs ₹115.34
// in FY24), so it is OUTSIDE the set and uses the move of all four usable banks (FEDERALBNK, AUBANK, CUB, KARURVYSYA):
// +37.1% since Apr-2021. Same P/B method as the published bank reports (own forward P/B median since Apr-2021 from
// forwardMedianPb, all dates, × the set move, on Sep-28E book). P/B has no trough years (LENDER-NOTES; lead's BANDHANBNK
// review). TURNAROUND RULE: not applied. FY25 (EPS ₹33.06) and FY26 (₹11.41) were profitable years with loss quarters;
// the break is downward (the opposite of a turnaround) and Q1FY27 is not yet a full recovery year, so there is no
// "1 April after the first full recovery year" inside the window (RBLBANK precedent applies only to loss years).
// Regime break (10-Mar-2025 derivatives disclosure): published on the rule; the post-break window × same-window set move
// is the bear case and the value we would underwrite (BANDHANBNK / HAVELLS pattern), shown on the cover.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardSeries } = require('./valuation-blend');
const BS = require('./FEDERALBNK.bankset');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDUSINDBK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INDUSINDBK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'INDUSINDBK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', BREAK = '2025-03-10';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G = C.guidance, GV = C.governance, K = C.quarterlyKpis, AK = C.annualKpis;
const med = a => { const s = a.filter(x => x != null && isFinite(x)).slice().sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const trailPbNow = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pbSep28Now = price / bvSep28;
const abv26 = bvps26 - AK.find(r => r.fy === 'FY26').nnpaAmt / shares; // book less net NPA per share
// Reported-basis PPOP and cost-to-income (the engine treats other income as non-operating, bank-set note §3)
const ppopRep = F.ppop.map((p, i) => p + F.otherIncome[i]), ciRep = F.opex.map((o, i) => o / (F.nii[i] + F.otherIncome[i]) * 100);
const ciHist = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

// Own forward P/B (house tool, all dates since Apr-2021) and windows
const fmPb = forwardMedianPb('INDUSINDBK', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const win = (from, to = '9999') => med(fmPb.series.filter(([d]) => d >= from && d < to).map(x => x[1]));
const pbAll = fmPb.median, pbPre = win('2021-04-01', BREAK), pbPost = win(BREAK), pbCeo = win('2025-08-25');
const sortedAll = fmPb.series.map(x => x[1]).sort((x, y) => x - y), pbP75 = sortedAll[Math.floor(sortedAll.length * 0.75)];
// Exact weekly forward P/B (all weekly closes, unrounded) as a precision check on the house series
const bookBy = {}; A.labels.forEach((l, i) => (bookBy[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bookBy[2000 + +y.slice(2, 4)] = F.bvps[i]));
const exact = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, p]) => [d, p / bookBy[fyOf(d)]]);
const exactAll = med(exact.map(x => x[1]));
const fwdPb = forwardSeries('INDUSINDBK', M, 'bvps').filter(x => x[0] >= '2018-10-01');
const byFy = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => [`FY${String(fy).slice(2)}`, med(exact.filter(([d]) => fyOf(d) === fy).map(x => x[1]))]);

// Bank set (FEDERALBNK.bankset.js): IndusInd outside the set → all four usable banks
const SET = BS.setMove('INDUSINDBK'), setMove = SET.move, setMove5 = BS.setMove('INDUSINDBK', { five: true }).move;
const largeMove = BS.setMove('INDUSINDBK', { syms: BS.LARGE }).move, nineMove = BS.setMove('INDUSINDBK', { syms: BS.MEMBERS }).move;
const winMove = (from, to = '9999') => med(SET.syms.map(s => { const r = BS.bank(s), m = med(r.trail.filter(([d]) => d >= from && d < to).map(x => x[1])); return (r.pbNow / m - 1) * 100; }));
const movePost = winMove(BREAK), moveCeo = winMove('2025-08-25');
const self = BS.bank('INDUSINDBK'), selfMove = self.moveTrail;
const peerRows = [...BS.MEMBERS, ...BS.LARGE].map(s => BS.bank(s));
const nameOf = s => ({ FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance Bank', IDFCFIRSTB: 'IDFC First Bank', RBLBANK: 'RBL Bank', BANDHANBNK: 'Bandhan Bank', CUB: 'City Union Bank', KARURVYSYA: 'Karur Vysya Bank', INDUSINDBK: 'IndusInd Bank', YESBANK: 'Yes Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra Bank' }[s] || s);

// Multiple derivation (0.05x rounding, PLAYBOOK §7c) and sensitivity values (₹ per share on Sep-28E book)
const r05 = x => Math.round(x * 20) / 20;
const pbDerived = r05(pbAll * (1 + setMove / 100)), pbBull = r05(pbP75 * (1 + setMove / 100)), pbBear = r05(pbPost * (1 + movePost / 100));
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`INDUSINDBK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const sens = [
  ['Exact weekly series, all dates', exactAll, setMove],
  ['Five-year set move', pbAll, setMove5],
  ['Large four banks as the set', pbAll, largeMove],
  ['All nine mid-size banks (excl. IndusInd)', pbAll, nineMove],
  ['No sector factor', pbAll, 0],
  ['Post-break window since 10-Mar-2025 × same-window set move', pbPost, movePost],
  ['Since the new CEO (25-Aug-2025) × same-window set move', pbCeo, moveCeo],
  ['IndusInd\'s own move applied (not the rule; §7c)', pbAll, selfMove],
].map(([k, base, mvv]) => { const x = r05(base * (1 + mvv / 100)); return { k, base, move: mvv, mult: x, tp: tpAt(x), up: (tpAt(x) / price - 1) * 100 }; });
const underwrite = sens[5].tp; // post-break window × same-window move: the value we would underwrite (cover, valuation chapter)
const underwriteMult = sens[5].mult;
// ECL sensitivity: one-time transition hit 1-1.5% of loans at 1-Apr-2027 (guidance), after tax at 25.2%, per share
const eclHit = [1, 1.5].map(p => F.aum[0] * p / 100 * (1 - 0.252) / shares);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = med(tps);
const streetMult = tpMed / bvSep28;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, BREAK, n0, n1, n2, pc, pc1, b, Q1, G, GV, K, AK, med,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, abv26, trailPbNow, fwdPbNow, fwdPeNow, pbSep28Now, ppopRep, ciRep, ciHist,
  fmPb, fwdPb, pbAll, pbPre, pbPost, pbCeo, pbP75, exactAll, byFy, SET, setMove, setMove5, largeMove, nineMove, movePost, moveCeo, self, selfMove, peerRows, nameOf,
  pbDerived, pbBull, pbBear, tpAt, sens, underwrite, underwriteMult, eclHit, rating, buyBelow, sellAbove, ST, CONS, tps, tpHi, tpLo, tpMed, streetMult, BS };

if (require.main === module) console.log({ pbAll, pbPre, pbPost, pbCeo, pbP75, exactAll, byFy, setMove, setMove5, largeMove, nineMove, movePost, moveCeo, selfMove, pbDerived, pbBull, pbBear,
  tp: V.tp, upside: V.upside, rating, bvSep28, underwrite, tpMed, streetMult, eclHit, abv26, trailPbNow, sens: sens.map(s => [s.k, s.mult, s.tp, s.up.toFixed(1)]) });
