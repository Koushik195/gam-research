// J&K Bank initiation: shared context for the Part B files (research.js, part2-6). Loads the research JSONs and the built
// model and computes the valuation inputs once: exact one-year-forward P/B and P/E history (weekly closes,
// share-issue-neutral for the 2021-2023 issues), the PSU-bank set's move (SBIN.psuset.js), the multiple derivation,
// bank-style cost-to-income and the street table. As of 30-Sep-2026 (Q1FY27 basis).
//
// METHOD NOTE vs the PSU-bank set note (top of SBIN.ctx.js): same members, same distortion screen, same trailing-P/B move
// definition (PS.setMove('J&KBANK') excludes J&K itself → ten usable names), same Screener mapping as the FEDERALBNK note.
// Points specific to J&K Bank:
// (1) Peer set. The bank is classified as an old private-sector bank (IAR FY26) but is controlled by the J&K and Ladakh
//     administrations (59.4%) and is the government's banker. Its multiple (0.8-1.0x book) trades with the PSU banks, not
//     with mid-size private banks (1.9-2.2x); we keep it in the PSU set as the house note does, and show the mid-size
//     private set (FEDERALBNK.bankset.js, all four usable members) as a sensitivity row.
// (2) Turnaround rule. Loss years FY17 and FY20 (consolidated −₹1,633 cr, −₹1,183 cr). The first full profit year after
//     the FY20 loss is FY21, so the own window starts on 1-Apr-2021 (settled practice: the April after the first full
//     recovery year) — the same as the default window. FY21-FY22 ROE was only ~7%, so a window from 1-Apr-2023 (after
//     the first year of double-digit ROE) is shown as a flagged sensitivity row, paired with the set's move since then.
// (3) Share issues inside the window (all at or below ~0.35x book except the Dec-2023 QIP): 16-Sep-2021 ₹500 cr to the
//     J&K Government at ₹29.82; 24-Sep-2021 ₹150 cr ESPS at ₹28.97; 1-Apr-2022 ₹93.5 cr QIP at ₹32.70; 21-Mar-2023 ₹338.31
//     cr ESPS; 15-Dec-2023 ₹750 cr QIP at ₹107.60. Base = share-issue-neutral series (GODREJPROP/RBLBANK method: before
//     each issue add the proceeds to market value, and to book where the forward book is still pre-issue); the rule as
//     written (unadjusted) is the first sensitivity row.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const BS = require('./FEDERALBNK.bankset');
const SYM = 'J&KBANK';
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', SYM, 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, QK = C.quarterlyKpis;
const AK = Object.fromEntries(C.annualKpis.map(r => [r.fy, r]));
const med = PS.med;

// Price and model outputs
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b], nw26 = A.netWorth[b];
// Bank-style ratios (other income counted as income)
const bankCI = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100, bankPpop = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];
const ppopF = [0, 1, 2].map(i => F.nii[i] + F.otherIncome[i] - F.opex[i]), ciF = [0, 1, 2].map(i => F.opex[i] / (F.nii[i] + F.otherIncome[i]) * 100);

// One-year-forward P/B (price ÷ next-but-one March book, house definition) on every weekly close to the as-of date
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], nwOf = fy => fin.netWorth[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d <= ASOF && v > 0); if (px.at(-1)[0] < ASOF) px.push([ASOF, price]);
// Share issues (crore shares, ₹ crore): AR FY22 notes 4.3-4.4 and p37; AR FY23 p39; AR FY24 p45
const ISSUES = [
  { d: '2021-09-16', sh: 16.7672702, cr: 500.00, what: 'Preferential to the J&K Government at ₹29.82' },
  { d: '2021-09-24', sh: 5.1762954, cr: 149.96, what: 'ESPS 2021 at ₹28.97' },
  { d: '2022-04-01', sh: 2.8593267, cr: 93.50, what: 'QIP at ₹32.70' },
  { d: '2023-03-21', sh: 7.0, cr: 338.31, what: 'ESPS 2023' },
  { d: '2023-12-15', sh: 6.9702602, cr: 750.00, what: 'QIP at ₹107.60' },
];
const SH0 = 110.1182463 - ISSUES.reduce((a, i) => a + i.sh, 0); // 71.35 cr after the FY20 preferential issue
const shAt = d => SH0 + ISSUES.filter(i => i.d <= d).reduce((a, i) => a + i.sh, 0);
const fwdPbRaw = px.filter(([d]) => d >= '2016-04-01').map(([d, p]) => [d, p / bvOf(fyOf(d))]).filter(x => isFinite(x[1]) && x[1] > 0);
const fwdPb = px.filter(([d]) => d >= '2016-04-01').map(([d, p]) => { const fy = fyOf(d); if (d < '2020-04-01') return [d, p / bvOf(fy)];
  const pend = ISSUES.filter(i => d < i.d), fyEnd = `${fy}-03-31`;
  const mkt = p * shAt(d) + pend.reduce((a, i) => a + i.cr, 0), book = nwOf(fy) + pend.filter(i => i.d > fyEnd).reduce((a, i) => a + i.cr, 0);
  return [d, mkt / book]; }).filter(x => isFinite(x[1]) && x[1] > 0);
const fwdPe = px.filter(([d]) => d >= '2016-04-01').map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c);
  return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, '2021-04-01'), PB21raw = stat(fwdPbRaw, '2021-04-01'), PB23 = stat(fwdPb, '2023-04-01'), PB5 = stat(fwdPb, PS.FROM5), PB16 = stat(fwdPbRaw, '2016-04-01', '2020-03-31');
const PE21 = stat(fwdPe, '2021-04-01'), PE23 = stat(fwdPe, '2023-04-01');
const fmPb = forwardMedianPb(SYM, M), fmPe = forwardMedian(SYM, M);
const fwdPbNow = price / F.bvps[1], trailPbNow = price / bvps26, pbJun26 = price / (Q1.netWorth / Q1.sharesCr), pabvJun26 = price / Q1.abvPerShare, fwdPeNow = price / F.eps[1];

// PSU-bank set (SBIN.psuset.js): excluding J&K itself; sensitivities
const SET = PS.setMove(SYM), SET5 = PS.setMove(SYM, { five: true }), SET23 = PS.setMove(SYM, { from: '2023-04-01' });
const LARGE = PS.setMove(SYM, { syms: PS.LARGE }), ALL12 = PS.setMove(SYM, { syms: PS.MEMBERS });
const MIDPVT = BS.setMove(SYM); // FEDERALBNK, AUBANK, CUB, KARURVYSYA (J&K is outside that set)
const own = PS.bank(SYM);
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.p25 * (1 + SET.move / 100));
const peDerived = Math.round(PE21.med * 2) / 2, peBull = Math.round(PE21.p75 * 2) / 2, peBear = Math.round(PE21.p25 * 2) / 2;
const sensRows = [
  ['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)],
  ['Five-year window (since 30-Sep-2021), five-year set move', PB5.med * (1 + SET5.move / 100)],
  ['Turnaround window from 1-Apr-2023 (after FY23), same-window set move', PB23.med * (1 + SET23.move / 100)],
  ['All twelve other PSU banks (no exclusions)', PB21.med * (1 + ALL12.move / 100)],
  ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)],
  ['Mid-size private banks as the set (FEDERALBNK note)', PB21.med * (1 + MIDPVT.move / 100)],
  ['No sector factor', PB21.med],
].map(([k, x]) => [k, x, x * bvSep28]);
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`${SYM}: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');

// Peers table rows (PSU set + large four), from SBIN.psuset.js
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra', FEDERALBNK: 'Federal Bank', AUBANK: 'AU SFB', CUB: 'City Union', KARURVYSYA: 'Karur Vysya' }[s] || s);
const PEERS = PS.MEMBERS.filter(PS.have).map(s => { const r = PS.bank(s); let roe = null; try { const PM = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', s + '.json'), 'utf8')); roe = PM.fin.roe[PM.fin.labels.indexOf('FY26')]; } catch (e) { /* model not built */ }
  return { sym: s, name: shortName(s), pb: r.pbNow, med21: r.medTrail, mv21: r.moveTrail, roe: isFinite(roe) ? roe : null, excluded: PS.EXCLUDED[s] || (s === SYM ? 'this report' : null) }; });

// Rating (rule, never typed) and street
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const tpAt = x => Math.round(x * bvSep28 / 5) * 5;
const ST = D.street.brokers, tps = ST.map(s => s.tp), tpMed = med(tps);
const ecl = -AS.capitalRaise[1];

module.exports = { SYM, ROOT, RD, C, D, SG, M, S, F, V, A, AS, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, b, Q1, G27, QK, AK, PS, BS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, nw26, bankCI, bankPpop, ppopF, ciF, ISSUES,
  fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB23, PB5, PB16, PE21, PE23, fmPb, fmPe, fwdPbNow, trailPbNow, pbJun26, pabvJun26, fwdPeNow,
  SET, SET5, SET23, LARGE, ALL12, MIDPVT, own, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows, PEERS, shortName,
  rating, buyBelow, sellAbove, tpAt, ST, tpMed, ecl };

if (require.main === module) console.log({ PB21, PB21raw: PB21raw.med, PB23: PB23.med, PB5: PB5.med, PB16: PB16.med, PE21, PE23: PE23.med, fmPb: fmPb.median, fmPe: fmPe.median,
  set: SET.move, set5: SET5.move, set23: SET23.move, large: LARGE.move, all12: ALL12.move, midpvt: MIDPVT.move, syms: SET.syms.join(','), pbDerived, pbBull, pbBear, peDerived, peBull, peBear,
  tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, pbJun26, pabvJun26, bvSep28, sens: sensRows.map(r => [r[0], r[1].toFixed(3), Math.round(r[2])]), own: { pb: own.pbNow, med: own.medTrail } });
