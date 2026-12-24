// Canara Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the
// built model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis). STANDALONE bank (the street's
// basis); the consolidated Screener copy is in data/raw/CANBK/research/screener-consolidated.json.
// SET AND METHOD: follows the PSU-bank note at the top of SBIN.ctx.js (set computed by SBIN.psuset.js, read only):
// all thirteen PSU banks, Canara excluded as self, CENTRALBK and UCOBANK excluded as distorted → ten usable members.
// Own FORWARD P/B median since Apr-2021 × the set's trailing-P/B move, on Sep-28E book. P/B has no trough years
// (LENDER-NOTES). Precision: the house forwardSeries rounds to 0.1x (too coarse at ~0.7x), so the base median uses the
// exact weekly series (all weekly closes, unrounded), as FEDERALBNK.ctx.js does; the house value is printed beside it.
// Differences from SBIN: no SOTP in the base. SBI's subsidiaries are worth a large share of its value and the street
// adds them; for Canara only Motilal Oswal adds them (₹13 a share), PL Capital does not, and Canara's own P/B history
// is measured on a price that already contains the market's value of its listed stakes, so adding them on top of an
// own-history multiple would count them twice. The SOTP (listed stakes at the 30-Sep close less 20%, §7c) is a
// cross-check row. Share issues: one ₹2,500 cr QIP in Q2FY22 (~3% of book): the "excluding Apr-Sep 2021" row shows
// that a share-issue-neutral series would barely move the median.
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const PS = require('./SBIN.psuset');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CANBK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CANBK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'CANBK', 'screener.json'), 'utf8'));
const CLOSE = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'market', 'closes', '2026-09-30.json'), 'utf8')).closes;
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const shortDate = d => { const [y, m, dd] = d.split('-'); const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]; return dd ? `${+dd}-${mon}-${y.slice(2)}` : `${mon}-${y.slice(2)}`; };
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G = C.guidance, AK = C.annualKpis, QK = C.quarterlyKpis;
const med = PS.med;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const trailPbNow = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pbSep28Now = price / bvSep28;
const coBv = Q1.bvps; // company-reported book (excludes revaluation reserves etc.): ₹120.48 at Jun-26
// Reported-basis PPOP and cost-to-income (the engine treats other income as non-operating, bank-set note §3)
const ppopRep = F.ppop.map((p, i) => p + F.otherIncome[i]), ciRep = F.opex.map((o, i) => o / (F.nii[i] + F.otherIncome[i]) * 100);
const ppop26 = fin.nii[fi('FY26')] + fin.otherIncome[fi('FY26')] - fin.opex[fi('FY26')];

// Own forward P/B: price ÷ book of the next-but-one March (FY27E/FY28E book for recent dates), all weekly closes, exact
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const bookBy = {}, epsBy = {};
A.labels.forEach((l, i) => { bookBy[2000 + +l.slice(2, 4)] = A.bvps[i]; epsBy[2000 + +l.slice(2, 4)] = A.eps[i]; });
F.years.forEach((y, i) => { bookBy[2000 + +y.slice(2, 4)] = F.bvps[i]; epsBy[2000 + +y.slice(2, 4)] = F.eps[i]; });
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPb = px.map(([d, p]) => (bookBy[fyOf(d)] > 0 ? [d, p / bookBy[fyOf(d)]] : null)).filter(Boolean);
const fwdPe = px.map(([d, p]) => (epsBy[fyOf(d)] > 0 ? [d, p / epsBy[fyOf(d)]] : null)).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PBpost = stat(fwdPb, '2024-04-01'), PB12 = stat(fwdPb, '2025-10-01'), PBpre = stat(fwdPb, PS.FROM, '2023-03-31');
const PBexQip = stat(fwdPb, '2021-10-01'), PE21 = stat(fwdPe, PS.FROM);
const fmPb = forwardMedianPb('CANBK', M), fmPe = forwardMedian('CANBK', M);
const byFy = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => [`FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`, med(fwdPb.filter(([d]) => d >= PS.FROM && fyOf(d) === fy).map(x => x[1]))]);
const fwdPbChart = forwardSeries('CANBK', M, 'bvps').filter(x => x[0] >= '2016-10-01');

// PSU-bank set (SBIN.psuset.js): Canara excluded as self
const SET = PS.setMove('CANBK'), setMove = SET.move, setMove5 = PS.setMove('CANBK', { five: true }).move;
const largeMove = PS.setMove('CANBK', { syms: PS.LARGE }).move, allMove = PS.setMove('CANBK', { syms: PS.MEMBERS }).move;
const movePost = PS.setMove('CANBK', { from: '2024-04-01' }).move, move12 = PS.setMove('CANBK', { from: '2025-10-01' }).move;
const self = PS.bank('CANBK'), selfMove = self.moveTrail;
const peerRows = [...PS.MEMBERS, ...PS.LARGE].filter(PS.have).map(s => PS.bank(s));
const nameOf = s => ({ SBIN: 'State Bank of India', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National Bank', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank of India', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank of India', IOB: 'Indian Overseas Bank', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra Bank' }[s] || s);

// Multiple derivation (rounded to 0.05x, §7c): base = own median × set move; bull = own 75th percentile × move;
// bear = own 25th percentile × move. P/E cross-check: own forward P/E
// median since Apr-2021 rounded to the half-turn (no factor: the set move is measured on P/B).
const r05 = x => Math.round(x * 20) / 20;
const pbDerived = r05(PB21.med * (1 + setMove / 100)), pbBull = r05(PB21.p75 * (1 + setMove / 100)), pbBear = r05(PB21.p25 * (1 + setMove / 100));
const peDerived = Math.round(PE21.med * 2) / 2, peBull = Math.round(PE21.p75 * 2) / 2, peBear = Math.round(PE21.p25 * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`CANBK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const tpAt = x => Math.round(x * bvSep28 / 5) * 5;

// SOTP cross-check: listed stakes at the 30-Sep-2026 close less 20% (§7c), net of their carrying cost in the bank's book
const STAKES = [
  { sym: 'CRAMC', name: 'Canara Robeco AMC', pct: 38, sharesCr: 19.94, src: 'equity capital ₹199 cr of ₹10 shares (Screener)' },
  { sym: 'CANHLIFE', name: 'Canara HSBC Life', pct: 36.5, sharesCr: 95.0, src: 'equity capital ₹950 cr of ₹10 shares (Screener)' },
  { sym: 'CANFINHOME', name: 'Can Fin Homes', pct: 29.99, sharesCr: 13.32, src: 'FY26 profit ÷ EPS (Screener)' },
].map(s => ({ ...s, close: CLOSE[s.sym], mv: CLOSE[s.sym] * s.sharesCr * s.pct / 100 }));
const stakeMv = STAKES.reduce((t, s) => t + s.mv, 0), stakeCost = C.subsidiaries.investmentInSubsJvCr;
const sotpAdd = (stakeMv * 0.8 - stakeCost) / shares;

// Sensitivities (₹ per share on Sep-28E book)
const sens = [
  ['House series (0.1x-rounded, every 5th week)', fmPb.median, setMove],
  ['Five-year window (from 30-Sep-2021, i.e. after the Q2FY22 QIP) × five-year move', PB5.med, setMove5],
  ['Since Apr-2024 (after the PSU re-rating) × same-window move', PBpost.med, movePost],
  ['Last 12 months × same-window move', PB12.med, move12],
  ['All twelve other PSU banks (no exclusions)', PB21.med, allMove],
  ['Large four private banks as the set', PB21.med, largeMove],
  ['No sector factor', PB21.med, 0],
  ['Canara\'s own move applied (not the rule; §7c)', PB21.med, selfMove],
].map(([k, base, mvv]) => { const x = r05(base * (1 + mvv / 100)); return { k, base, move: mvv, mult: x, tp: tpAt(x), up: (tpAt(x) / price - 1) * 100 }; });

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
// Street as it stood on 30-Sep-2026; ABV-basis conversion: street multiples are on the company's book less net NPA
const ST = D.street.brokers, CONS = D.street.consensus;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = med(tps);
const streetMult = tpMed / bvSep28;
const coAbv = Q1.bvps - Q1.nnpaCr / shares; // company book less net NPA per share, Jun-26
const abvRatio = coAbv / self.bookNow; // ÷ Screener book at Jun-26 (net worth incl. revaluation and other reserves the bank excludes)
const streetOnOurs = tpAt(1.0 * abvRatio); // PL Capital's 1.0x ABV, restated on our (Screener) book basis

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, G, AK, QK, med,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, coBv, trailPbNow, fwdPbNow, fwdPeNow, pbSep28Now, ppopRep, ciRep, ppop26,
  fwdPb, fwdPe, fwdPbChart, PB21, PB5, PBpost, PB12, PBpre, PBexQip, PE21, fmPb, fmPe, byFy,
  SET, setMove, setMove5, largeMove, allMove, movePost, move12, self, selfMove, peerRows, nameOf, PS,
  pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tpAt, sens, STAKES, stakeMv, stakeCost, sotpAdd,
  rating, buyBelow, sellAbove, ST, CONS, tps, tpHi, tpLo, tpMed, streetMult, coAbv, abvRatio, streetOnOurs };

if (require.main === module) console.log({ PB21, PB5, PBpost, PB12, PBpre, PBexQip, PE21, house: fmPb.median, fmPe: [fmPe.median, fmPe.medianAll, fmPe.troughYears], byFy, setMove, setMove5, largeMove, allMove, movePost, move12, selfMove,
  pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, bvSep28, fwdPbNow, trailPbNow, tpMed, streetMult, abvRatio, streetOnOurs,
  stakes: STAKES.map(s => [s.sym, s.close, Math.round(s.mv)]), stakeMv: Math.round(stakeMv), sotpAdd, sens: sens.map(s => [s.k, n2(s.base), n1(s.move), s.mult, s.tp, Math.round(s.up)]) });
