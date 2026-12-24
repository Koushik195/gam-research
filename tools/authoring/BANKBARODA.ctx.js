// Bank of Baroda initiation: shared context for Part B (research.js, part2-6). As of 30-Sep-2026, Q1FY27 basis.
// Method follows the PSU-bank set note at the top of SBIN.ctx.js (numbers from SBIN.psuset.js, read only) and the bank
// mapping note at the top of FEDERALBNK.ctx.js. Differences from those notes (say why):
//  - No share-issue adjustment: paid-up capital was ₹1,036 cr from Mar-2021 to Jun-2026 (no QIP, OFS-free), so the own
//    forward P/B series since Apr-2021 is already share-issue-neutral (the 'QIPs of ... BANKBARODA' in the SBIN note were
//    before the window: FY20-FY21).
//  - The Q1FY27 NMC settlement (₹5,680 cr pre-tax, exceptional) is in FY27E other income, so FY27E EPS and book carry it.
//  - ECL transition (~₹9,500-10,000 cr net, management) is NOT deducted from book in the base (the street's 0.9x ABV
//    targets do not appear to deduct it); shown as a sensitivity row, as is the planned ₹8,500 cr equity raise.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BANKBARODA', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BANKBARODA.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const K = C.quarterlyKpis, AK = C.annualKpis, Q1 = C.q1fy27, G27 = C.fy27Guidance, ECL = C.ecl;

const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

// Own forward P/B and P/E on every weekly close (exact, not rounded): price ÷ book / EPS of the next-but-one March.
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))];
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'BANKBARODA', 'screener.json'), 'utf8'));
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPb = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: PS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PB24 = stat(fwdPb, '2024-04-01'), PE21 = stat(fwdPe, PS.FROM);
const fmPb = forwardMedianPb('BANKBARODA', M), fmPe = forwardMedian('BANKBARODA', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// PSU-bank set (SBIN.psuset.js): P/B move excluding Bank of Baroda itself; sensitivities
const SET = PS.setMove('BANKBARODA'), SET5 = PS.setMove('BANKBARODA', { five: true });
const LARGE = PS.setMove('BANKBARODA', { syms: PS.LARGE }), ALL = PS.setMove('BANKBARODA', { syms: PS.MEMBERS });
const own = PS.bank('BANKBARODA');
const NAMES = { SBIN: 'State Bank of India', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National Bank', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank of India', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank of India', IOB: 'Indian Overseas Bank', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' };
const shortName = s => NAMES[s] || s;
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= PS.FROM && d <= ASOF && v > 0);
  if (!s.length) return null; const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / PS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = PS.med(SET.syms.map(peMove));

// Multiple derivation (house rule): own forward P/B median since Apr-2021 × set move; bull = own upper quartile × move,
// bear = own median, no re-rating. Rounded to 0.05x. P/E cross-check the same way (half-turns).
const r05 = v => Math.round(v * 20) / 20, rh = v => Math.round(v * 2) / 2;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(SET.move >= 0 ? PB21.med : PB21.p25 * (1 + SET.move / 100));
// P/E: the set's P/E move is negative, so 'own median, no move' would sit above the base; bear = lower quartile × move.
const peDerived = rh(PE21.med * (1 + setPe / 100)), peBull = rh(PE21.p75 * (1 + setPe / 100)), peBear = rh(PE21.p25 * (1 + setPe / 100));
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`BANKBARODA: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
// Sensitivities: other windows/sets, and the two balance-sheet events the base leaves out (ECL, equity raise)
const eclPs = 9750 / shares26, raiseSh = 8500 / price, bvRaise = (bvSep28 * shares26 + 8500) / (shares26 + raiseSh);
const sensRows = [['Five-year window (since 30-Sep-2021), five-year set move', PB5.med * (1 + SET5.move / 100), bvSep28], ['All thirteen PSU banks (no distortion exclusions)', PB21.med * (1 + ALL.move / 100), bvSep28],
  ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100), bvSep28], ['No sector factor (own median)', PB21.med, bvSep28], ['Since Apr-2024 (post-re-rating window), no factor', PB24.med, bvSep28],
  [`ECL transition off book (~₹9,750 cr, ₹${n1(eclPs)}/share)`, pbDerived, bvSep28 - eclPs], [`₹8,500 cr equity raise at the 30-Sep price (+${n1(raiseSh)} cr shares)`, pbDerived, bvRaise]].map(([k, x, bk]) => [k, x, x * bk]);

const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = PS.med(tps);
const SRC = 'Bank of Baroda presentations to analysts (Q4FY22, Q4FY24, Q4FY26, Q1FY27), Q1FY27 analyst-meet transcript, Screener.in (consolidated), GAM Research';

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, K, AK, Q1, G27, ECL, PS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, fwdPb, fwdPe, PB21, PB5, PB24, PE21, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, LARGE, ALL, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows, eclPs, raiseSh,
  rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed };

if (require.main === module) console.log({ PB21, PB5, PB24, PE21, fmPb: fmPb.median, set: SET.move, setSyms: SET.syms, set5: SET5.move, large: LARGE.move, all: ALL.move, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, tpMed, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]) });
