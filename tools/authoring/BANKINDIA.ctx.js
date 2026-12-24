// Bank of India initiation: shared context for Part B (research.js, part2-6). Loads the research JSONs and the built model
// and computes the valuation inputs once. PSU-bank set and method: note at the top of SBIN.ctx.js (figures in
// SBIN.psuset.js, read only: PS.setMove('BANKINDIA')). Bank-row mapping into the lender engine: note at the top of
// FEDERALBNK.ctx.js (followed as written). As of 30-Sep-2026, Q1FY27 basis.
// Where we differ from the SBIN note: nothing in method. Three equity issues fall inside the own window (GoI preferential
// 11-Jun-2021, QIP 31-Aug-2021, QIP 11-Dec-2023), together +39% shares, so the own forward P/B median is computed on a
// share-issue-neutral series (GODREJPROP / RBLBANK method: for dates before an issue whose money is inside the forward
// book, add the proceeds to market value; P/B = (price × shares then + later proceeds) ÷ (forward book per share × shares
// of that book)). The rule-as-written median is shown as the first sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANKINDIA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANKINDIA.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BANKINDIA', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, K = SG.quarterly, AK = SG.annual;

// Price and model outputs
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100; // company-style cost-to-income
const ppopCo = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];

// Equity issues inside the window (AR FY22 p.107-110; Q2FY22 deck p.3; allotment notice 11-Dec-2023)
const ISSUES = [
  { date: '2021-06-11', what: 'Government of India preferential', shares: 42.1170854, price: 71.23, cr: 3000 },
  { date: '2021-08-31', what: 'QIP', shares: 40.5471866, price: 62.89, cr: 2550.01 },
  { date: '2023-12-11', what: 'QIP', shares: 44.9101796, price: 100.2, cr: 4500 },
];
const SH0 = 327.8; // crore shares before 11-Jun-2021 (Screener equity capital ₹3,278 cr at ₹10)
const sharesAt = d => SH0 + ISSUES.filter(x => x.date <= d).reduce((s, x) => s + x.shares, 0);
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy); if (!(bv > 0)) return null; const bookDate = `${fy}-03-31`;
  const later = ISSUES.filter(x => x.date > d && x.date <= bookDate); const shBook = sharesAt(bookDate);
  return [d, (p * sharesAt(d) + later.reduce((s, x) => s + x.cr, 0)) / (bv * shBook)]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB21raw = stat(fwdPbRaw, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PB24 = stat(fwdPb, '2024-04-01'), PE21 = stat(fwdPe, PS.FROM);
const fmPb = forwardMedianPb('BANKINDIA', M), fmPe = forwardMedian('BANKINDIA', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// The PSU set (note at the top of SBIN.ctx.js): P/B move excluding Bank of India itself, and sensitivities
const SET = PS.setMove('BANKINDIA'), SET5 = PS.setMove('BANKINDIA', { five: true });
const LARGE = PS.setMove('BANKINDIA', { syms: PS.LARGE }), ALL = PS.setMove('BANKINDIA', { syms: PS.MEMBERS });
const own = PS.bank('BANKINDIA');
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'PNB', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);
// Peer P/E move (Screener trailing P/E vs own median since Apr-2021, same set) for the P/E cross-check
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= PS.FROM && d <= ASOF && v > 0);
  const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / PS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = PS.med(SET.syms.map(peMove));

// Multiple derivation: own share-issue-neutral forward P/B median since Apr-2021 × set move; bull = own upper quartile
// lifted by the move; bear = own lower quartile lifted by the move (symmetric). P/E cross-check the same way.
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.p25 * (1 + SET.move / 100));
const peDerived = Math.round(PE21.med * (1 + setPe / 100) * 2) / 2, peBull = Math.round(PE21.p75 * (1 + setPe / 100) * 2) / 2, peBear = Math.round(PE21.p25 * (1 + setPe / 100) * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`BANKINDIA: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const sensRows = [['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)], ['Five-year window (since 30-Sep-2021)', PB5.med * (1 + SET5.move / 100)],
  ['Since Apr-2024 (after the last QIP; ROE above 12%), no factor', PB24.med], ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)],
  ['All PSU members (no distortion screen)', PB21.med * (1 + ALL.move / 100)], ['No sector factor', PB21.med]].map(([k, x]) => [k, x, x * bvSep28]);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp)), sellAbove = Math.round(sellAt(V.tp));
// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = PS.med(tps);
const SRC = 'Bank of India results presentations FY21-Q1FY27, Annual Report FY22, Sep-2026 investor presentation, Screener.in (consolidated), GAM Research';

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, K, AK, PS, ISSUES, sharesAt,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, ppopCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB5, PB24, PE21, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, LARGE, ALL, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows,
  rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed };

if (require.main === module) console.log({ PB21, PB21raw, PB5, PB24, PE21, fmPb: fmPb.median, fmPe: fmPe.median, set: SET.syms.join(','), move: SET.move, set5: SET5.move, large: LARGE.move, all: ALL.move, excluded: PS.EXCLUDED, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, own: [own.pbNow, own.medTrail, own.moveTrail], tpMed, sens: sensRows.map(r => [r[0], r[1].toFixed(3), Math.round(r[2])]) });
