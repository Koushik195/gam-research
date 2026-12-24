/* ==================================================================================================================
   PNB METHOD NOTE (22-Dec-2026; as of 30-Sep-2026). Follows the PSU-bank set note at the top of SBIN.ctx.js (members,
   distortion screen and moves computed in SBIN.psuset.js; read only) and the bank-row mapping at the top of
   FEDERALBNK.ctx.js. Where PNB differs, and why:
   - Basis: CONSOLIDATED (Screener default; other reports read data/raw/PNB/screener.json as a peer). Brokers value the
     standalone bank on P/ABV; consolidated book includes PNB Housing (28%), PNB MetLife (30%) and the RRBs at equity-
     accounted book (~₹5/share more than standalone at Mar-2026) and net NPA is only ~₹3/share, so P/B ≈ P/ABV here.
   - Window: since Apr-2021. PNB had no loss year FY21-FY26 (consolidated profit ₹2,695 cr in FY21), so the turnaround
     rule does not apply; P/B has no trough years (LENDER-NOTES). The 2023-24 re-rating (forward P/B 0.4x → 1.0x as ROE
     went 3% → 15%) is a regime break: published on the rule, post-break window (since Apr-2024, paired with the set's
     same-window move) shown as a flagged sensitivity row.
   - Share issues inside the window: QIP May-2021 (53.3 cr shares at ₹33.75, ~0.4x book: below book) and QIP in the
     Sep-2024 quarter (48.2 cr shares at ₹103.75, ~1.0x book). The Sep-2024 issue is at/above book, so the base median is
     share-issue-neutral for it (GODREJPROP / FEDERALBNK method: before the issue add proceeds per share to price, and to
     forward book where that book is pre-issue); "rule as written" is the first sensitivity row. The May-2021 issue falls
     in the window's first weeks and is below book: left as traded.
   ================================================================================================================== */
// PNB initiation: shared context for Part B (research.js, part2-6).
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PNB', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PNB.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'PNB', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'PNB annual reports FY22-FY26, analyst presentations Q4FY26 and Q1FY27, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, K = C.quarterlyKpis, AK = C.annualKpis, QIP = C.capitalHistory.find(x => x.date === '2024-09');
const kq = q => K.find(k => k.q === q);

const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

// Forward P/B and P/E on every weekly close, exact book: price ÷ book (EPS) of the next-but-one March.
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))], shOf = fy => fin.sharesOut[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
// Sep-2024 QIP (allotted in the Sep-2024 quarter; cut-off 30-Sep-2024): forward books FY25 onward contain it.
const QCUT = '2024-09-30', proceeds = QIP.amountCr;
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy), sh = shOf(fy); if (!(bv > 0)) return null; if (d > QCUT) return [d, p / bv];
  const inBook = fy >= 2025 ? proceeds : 0; return [d, (p + proceeds / sh) / (bv + (proceeds - inBook) / sh)]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const BRK = '2024-04-01'; // post-re-rating window (sensitivity)
const PB21 = stat(fwdPb, PS.FROM), PB21raw = stat(fwdPbRaw, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PBbrk = stat(fwdPb, BRK), PB16 = stat(fwdPb, '2016-04-01');
const PEbrk = stat(fwdPe, BRK), PE21 = stat(fwdPe, PS.FROM);
const fmPb = forwardMedianPb('PNB', M), fmPe = forwardMedian('PNB', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// PSU-bank set (SBIN.psuset.js): move excluding PNB; sensitivities
const SET = PS.setMove('PNB'), SET5 = PS.setMove('PNB', { five: true }), SETbrk = PS.setMove('PNB', { from: BRK });
const LARGE = PS.setMove('PNB', { syms: PS.LARGE }), ALL = PS.setMove('PNB', { syms: PS.MEMBERS });
const own = PS.bank('PNB');
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'PNB', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);
// Peer P/E move for the P/E cross-check: Screener trailing P/E now vs own median over the same window as PNB's P/E window
function peMove(sym, from) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= from && d <= ASOF && v > 0);
  if (!s.length) return null; const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / PS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = PS.med(SET.syms.map(s => peMove(s, BRK)));

// Multiple derivation: share-issue-neutral own forward P/B median since Apr-2021 × set move; bull = upper quartile ×
// move; bear = own median without the (positive) move. P/E cross-check (bear = lower quartile × move): own forward P/E since Apr-2024 (turnaround-like EPS break
// FY23→FY25: EPS ₹3.04 → ₹16.08) × the set's P/E move over the same window.
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(Math.min(PB21.med, PB21.med * (1 + SET.move / 100)));
const peDerived = Math.round(PEbrk.med * (1 + setPe / 100) * 2) / 2, peBull = Math.round(PEbrk.p75 * (1 + setPe / 100) * 2) / 2, peBear = Math.round(PEbrk.p25 * (1 + setPe / 100) * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`PNB: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const sensRows = [
  ['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)],
  ['Five-year window (since 30-Sep-2021)', PB5.med * (1 + SET5.move / 100)],
  ['Post-re-rating window since Apr-2024 × same-window set move (flagged)', PBbrk.med * (1 + SETbrk.move / 100)],
  ['Post-re-rating window since Apr-2024, no factor', PBbrk.med],
  ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)],
  ['All twelve other PSU banks (no exclusions)', PB21.med * (1 + ALL.move / 100)],
  ['No sector factor', PB21.med],
].map(([k, x]) => [k, x, x * bvSep28]);

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = PS.med(tps);
const tpMedAlt = PS.med(ST.map(s => (s.broker === 'JM Financial' ? 120 : s.tp)));
// ECL transition (management: ₹9,500-10,000 cr gross; floating provisions ₹2,435 cr at Jun-2026 plus ~₹390 cr a quarter)
const eclFloatMar27 = Q1.floatingProvTotal + 3 * Q1.floatingProvQ1, eclNet = 9750 - eclFloatMar27, eclPerShareAfterTax = eclNet * (1 - 0.2517) / shares26;

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, K, kq, AK, QIP, PS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB5, PBbrk, PB16, PEbrk, PE21, fmPb, fmPe, BRK,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, SETbrk, LARGE, ALL, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows,
  rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed, tpMedAlt, eclFloatMar27, eclNet, eclPerShareAfterTax };

if (require.main === module) console.log({ PB21, PB21raw: PB21raw.med, PB5: PB5.med, PBbrk: PBbrk.med, PEbrk, PE21: PE21.med, fmPb: fmPb.median, fmPe: fmPe.median, set: SET.move, set5: SET5.move, setBrk: SETbrk.move, large: LARGE.move, all: ALL.move, setPe, excluded: PS.EXCLUDED, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, tpMed, tpMedAlt, eclNet, eclPerShareAfterTax, sens: sensRows.map(r => [r[0], r[1].toFixed(3), Math.round(r[2])]) });
