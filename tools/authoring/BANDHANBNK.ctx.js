// Bandhan Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and
// the built model and computes the valuation inputs once. As of 30-Sep-2026 (Q1FY27 basis).
// BANK SET AND METHOD: follows the note at the top of FEDERALBNK.ctx.js (set computed by FEDERALBNK.bankset.js, read
// only). Bandhan is one of the five members excluded as distorted (FY22 EPS ₹0.78, P/E ~416x; FY26 EPS halved), so it is
// OUTSIDE the set and uses the move of all four usable banks (FEDERALBNK, AUBANK, CUB, KARURVYSYA): +37.1% since Apr-2021.
// Same P/B method (own forward P/B median since Apr-2021 × set move, Sep-28E book). Per LENDER-NOTES (and the lead's review,
// 21-Dec-2026), the P/B median has NO trough years removed (forwardMedianPb as written). The trough rule (PLAYBOOK §4) would
// remove FY26 (EPS ₹7.60 < half of FY25's ₹17.04), i.e. dates Apr-2024 to Mar-2025; that trimmed median is a sensitivity row
// only (cutting depressed-multiple years raises a P/B median). FY22 (EPS ₹0.78) is also a trough by the
// rule but no date in the window has FY22 as its forward year (the series starts at FY23 for Apr-2021 dates).
const fs = require('fs');
const path = require('path');
const { forwardSeries, forwardMedian, forwardMedianPb } = require('./valuation-blend');
const BS = require('./FEDERALBNK.bankset');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANDHANBNK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANDHANBNK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BANDHANBNK', 'screener.json'), 'utf8'));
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
const Q1 = C.q1fy27, G = C.guidance;
const med = a => { const s = a.filter(x => x != null).slice().sort((x, y) => x - y), m = s.length / 2; return !s.length ? null : s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], bvpsJun26 = Q1.bvps;
const trailPbNow = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pbSep28Now = price / bvSep28;
// Reported-basis PPOP and cost-to-income (the engine treats other income as non-operating, bank-set note §3)
const ppopRep = F.ppop.map((p, i) => p + F.otherIncome[i]), ciRep = F.opex.map((o, i) => o / (F.nii[i] + F.otherIncome[i]) * 100);
const ppop26 = A.sales[b] - A.interest[b] + A.otherIncome[b] - (A.expenses[b] - C.annualKpis.find(r => r.fy === 'FY26').provisions + A.dep[b]);

// Own forward P/B (house tool) and the trough rule
const fmPe = forwardMedian('BANDHANBNK', M), fmPb = forwardMedianPb('BANDHANBNK', M);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const trough = new Set(fmPe.troughYears.map(y => 2000 + +y.slice(2)));
const houseMed = (s, f = () => true) => { const v = s.filter(f).map(x => x[1]).sort((x, y) => x - y); return v.length ? v[Math.floor(v.length / 2)] : null; };
const pbAll = fmPb.median, pbExTrough = houseMed(fmPb.series, ([d]) => !trough.has(fyOf(d)));
const pbPre = houseMed(fmPb.series, ([d]) => d < '2024-04-01'), pbPost = houseMed(fmPb.series, ([d]) => d >= '2024-04-01'), pbLast12 = houseMed(fmPb.series, ([d]) => d >= '2025-10-01');
const fwdPb = forwardSeries('BANDHANBNK', M, 'bvps').filter(x => x[0] >= '2018-10-01');
const fwdPe = forwardSeries('BANDHANBNK', M, 'eps').filter(x => x[0] >= '2018-10-01');
// Exact weekly forward P/B (all weekly closes, unrounded) as a precision check on the house series
const bookBy = {}; A.labels.forEach((l, i) => (bookBy[2000 + +l.slice(2, 4)] = A.bvps[i])); F.years.forEach((y, i) => (bookBy[2000 + +y.slice(2, 4)] = F.bvps[i]));
const exact = S.charts.price.Price.filter(([d]) => d >= '2021-04-01' && d <= ASOF).map(([d, p]) => [d, p / bookBy[fyOf(d)]]);
const exactAll = med(exact.map(x => x[1])), exactEx = med(exact.filter(([d]) => !trough.has(fyOf(d))).map(x => x[1]));
const byFy = [2023, 2024, 2025, 2026, 2027, 2028].map(fy => [`FY${String(fy).slice(2)}`, med(exact.filter(([d]) => fyOf(d) === fy).map(x => x[1]))]);

// Bank set (FEDERALBNK.bankset.js): Bandhan outside the set → all four usable banks
const SET = BS.setMove('BANDHANBNK'), setMove = SET.move, setMove5 = BS.setMove('BANDHANBNK', { five: true }).move;
const largeMove = BS.setMove('BANDHANBNK', { syms: BS.LARGE }).move, nineMove = BS.setMove('BANDHANBNK', { syms: BS.MEMBERS }).move;
const winMove = (from, to = '9999') => med(SET.syms.map(s => { const r = BS.bank(s), m = med(r.trail.filter(([d]) => d >= from && d < to).map(x => x[1])); return (r.pbNow / m - 1) * 100; }));
const movePost = winMove('2024-04-01'), moveLast12 = winMove('2025-10-01');
const self = BS.bank('BANDHANBNK'), selfMove = self.moveTrail;
const peerRows = [...BS.MEMBERS, ...BS.LARGE].map(s => BS.bank(s));
const nameOf = s => ({ FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance Bank', IDFCFIRSTB: 'IDFC First Bank', RBLBANK: 'RBL Bank', BANDHANBNK: 'Bandhan Bank', CUB: 'City Union Bank', KARURVYSYA: 'Karur Vysya Bank', INDUSINDBK: 'IndusInd Bank', YESBANK: 'Yes Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra Bank' }[s] || s);

// Multiple derivation and sensitivity values (₹ per share on Sep-28E book)
const r01 = x => Math.round(x * 10) / 10;
const pbDerived = r01(pbAll * (1 + setMove / 100));
if (Math.abs(pbDerived - pbMult) > 0.05) console.warn(`BANDHANBNK: derived P/B ${pbDerived}x differs from assumptions ${pbMult}x`);
const tpAt = x => Math.round(x * bvSep28 / 10) * 10;
const sens = [
  ['Trough year FY26 removed (PLAYBOOK §4 trough rule; not used for P/B)', pbExTrough, setMove],
  ['Exact weekly series, all dates', exactAll, setMove],
  ['Five-year set move', pbAll, setMove5],
  ['Large four banks as the set', pbAll, largeMove],
  ['All nine mid-size banks (excl. Bandhan)', pbAll, nineMove],
  ['No sector factor', pbAll, 0],
  ['Post-break window since Apr-2024 × same-window set move', pbPost, movePost],
  ['Last 12 months × same-window set move', pbLast12, moveLast12],
  ['Bandhan\'s own move applied (not the rule; §7c)', pbAll, selfMove],
].map(([k, base, mvv]) => { const x = r01(base * (1 + mvv / 100)); return { k, base, move: mvv, mult: x, tp: tpAt(x), up: (tpAt(x) / price - 1) * 100 }; });

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 10) * 10, sellAbove = Math.round(sellAt(V.tp) / 10) * 10;
// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, CONS = D.street.consensus;
const tps = ST.map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = med(tps);
const streetMult = tpMed / bvSep28;
const streetOnOurs = tpAt(1.2); // JM Financial's 1.2x on our Sep-28E book
const underwrite = sens[7].tp; // last-12-months window × same-window set move: the value we would underwrite (valuation chapter)

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, shortDate, b, Q1, G, med,
  price, shares, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, bvpsJun26, trailPbNow, fwdPbNow, fwdPeNow, pbSep28Now, ppopRep, ciRep, ppop26,
  fmPe, fmPb, trough, pbAll, pbExTrough, pbPre, pbPost, pbLast12, fwdPb, fwdPe, exactAll, exactEx, byFy,
  SET, setMove, setMove5, largeMove, nineMove, movePost, moveLast12, self, selfMove, peerRows, nameOf, pbDerived, tpAt, sens,
  rating, buyBelow, sellAbove, ST, CONS, tpHi, tpLo, tpMed, streetMult, streetOnOurs, underwrite, BS };
