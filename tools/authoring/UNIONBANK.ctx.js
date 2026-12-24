/* Union Bank of India initiation (as of 30-Sep-2026, Q1FY27 basis): shared context for Part B (research.js, part2-6).
   PSU-bank set and method: the note at the top of SBIN.ctx.js (SBIN.psuset.js, read only). We follow it as written:
   members = the thirteen listed PSU banks; Union excludes itself; CENTRALBK (FY21 loss) and UCOBANK (P/E up to 114x)
   are excluded by the distortion screen; the set's move for Union = median of the other ten usable members' trailing
   P/B on 30-Sep-2026 vs their own median since Apr-2021 (PS.setMove('UNIONBANK')). No difference from SBIN's note,
   except one point it leaves to each bank: Union issued equity three times inside the window (QIPs May-2021,
   Aug-2023, Feb-2024; +19% shares in all), so the own forward P/B median is share-issue-neutral (GODREJPROP /
   RBLBANK method): before each issue the proceeds are added to market value and, where the forward March book does
   not yet hold them, to book; both are spread over today's 763.36 cr shares. The unadjusted median is a sensitivity row.
   Turnaround rule: Union lost money in FY18-FY20 (consolidated ₹-5,212 / -2,922 / -3,121 cr) and earned ₹2,863 cr in
   FY21, the first full profit year, so the window starts 1-Apr-2021: the same as the standard window. P/B has no
   trough years (LENDER-NOTES). */
const fs = require('fs');
const path = require('path');
const { forwardMedianPb, forwardMedian } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'UNIONBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), SG = rd('segments.json');
const D = fs.existsSync(path.join(RD, 'deep.json')) ? rd('deep.json') : { street: { brokers: [] }, ownership: {} };
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'UNIONBANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'UNIONBANK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, FY26 = C.fy26, G27 = C.fy27Guidance, K = C.quarterlyKpis || [], AK = C.annualKpis || [];

// Price and model outputs
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100; // company-style cost-to-income
const ppopCo = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];

// Equity issues inside the window (filings in company.json): share counts and proceeds
const SHARES_NOW = 763.36;
const ISSUES = [
  { date: '2021-05-21', fy: 2022, proceeds: 1447.17, newShares: 42.790311, price: 33.82, label: 'QIP May-2021' },
  { date: '2023-08-21', fy: 2024, proceeds: 5000, newShares: 57.7700751, price: 86.55, label: 'QIP Aug-2023' },
  { date: '2024-02-20', fy: 2024, proceeds: 3000, newShares: 22.115739, price: 135.65, label: 'QIP Feb-2024' },
];
const sharesAt = d => SHARES_NOW - ISSUES.filter(x => x.date > d).reduce((s, x) => s + x.newShares, 0);

// Forward P/B and P/E on every weekly close: price ÷ book (EPS) of the next-but-one March (Apr-25 → Mar-27).
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const nwOf = fy => fin.netWorth[fi(lab(fy))], bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
// Share-issue-neutral: market value + proceeds of later issues; forward book + proceeds of later issues it does not yet hold;
// both over today's share count.
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), nw = nwOf(fy); if (!(nw > 0)) return null;
  const later = ISSUES.filter(x => x.date > d), mv0 = p * sharesAt(d) + later.reduce((s, x) => s + x.proceeds, 0);
  const bk = nw + later.filter(x => x.fy > fy).reduce((s, x) => s + x.proceeds, 0); return [d, mv0 / bk]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: BS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, PS.FROM), PB21raw = stat(fwdPbRaw, PS.FROM), PB5 = stat(fwdPb, PS.FROM5), PB24 = stat(fwdPb, '2024-04-01'), PB16 = stat(fwdPb, '2016-04-01'), PE21 = stat(fwdPe, PS.FROM);
const fmPb = forwardMedianPb('UNIONBANK', M), fmPe = forwardMedian('UNIONBANK', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// The PSU-bank set (note at the top of SBIN.ctx.js): P/B move excluding Union itself, and sensitivities
const SET = PS.setMove('UNIONBANK'), SET5 = PS.setMove('UNIONBANK', { five: true }), SET24 = PS.setMove('UNIONBANK', { from: '2024-04-01' });
const LARGE = PS.setMove('UNIONBANK', { syms: PS.LARGE }), ALL12 = PS.setMove('UNIONBANK', { syms: PS.MEMBERS });
const own = PS.bank('UNIONBANK');
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'PNB', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);
// Peer P/E move (Screener trailing P/E at the 30-Sep close vs own median since Apr-2021) for the P/E cross-check
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= PS.FROM && d <= ASOF && v > 0);
  if (!s.length) return null; const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = PS.bank(sym).close / wk; return (s.at(-1)[1] * k / BS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = BS.med(SET.syms.map(peMove));

// Multiple derivation: own share-issue-neutral forward P/B median since Apr-2021 × set move; bull = own upper quartile
// lifted by the move; bear = own median without the move or the base, whichever is lower. P/E cross-check the same way. Rounded to 0.05x / 0.5x.
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = Math.min(r05(PB21.med), pbDerived);
const peDerived = Math.round(PE21.med * (1 + setPe / 100) * 2) / 2, peBull = Math.round(PE21.p75 * (1 + setPe / 100) * 2) / 2, peBear = Math.min(Math.round(PE21.med * 2) / 2, peDerived);
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`UNIONBANK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const sensRows = [['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)], ['Five-year window (since 30-Sep-2021)', PB5.med * (1 + SET5.move / 100)],
  ['Since Apr-2024 (post re-rating) × set move over the same window', PB24.med * (1 + SET24.move / 100)], ['Large four private banks as the set', PB21.med * (1 + LARGE.move / 100)],
  ['All twelve other PSU banks (no exclusions)', PB21.med * (1 + ALL12.move / 100)], ['No sector factor', PB21.med]].map(([k, x]) => [k, x, x * bvSep28]);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
// Value we would underwrite (cover, HAVELLS/BANDHANBNK pattern): own forward P/B median since Apr-2024 (after the re-rating), no set factor
const uwMult = Math.round(PB24.med * 100) / 100, uw = Math.round(PB24.med * bvSep28 / 5) * 5;
const ST = D.street.brokers || [], tps = ST.filter(s => s.tp).map(s => s.tp);
const tpHi = tps.length ? Math.max(...tps) : null, tpLo = tps.length ? Math.min(...tps) : null, tpMed = tps.length ? BS.med(tps) : null;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, b, Q1, FY26, G27, K, AK, PS, BS, ISSUES, SHARES_NOW,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, ppopCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB5, PB24, PB16, PE21, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, SET24, LARGE, ALL12, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows,
  rating, buyBelow, sellAbove, uw, uwMult, ST, tps, tpHi, tpLo, tpMed };

if (require.main === module) console.log({ PB21, PB21raw, PB5, PB24, PE21, fmPb: fmPb.median, set: SET.move, setSyms: SET.syms.join(','), set5: SET5.move, set24: SET24.move, large: LARGE.move, all12: ALL12.move, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, ownMove: own.moveTrail, tpMed, sens: sensRows.map(r => [r[0], r[1].toFixed(3), Math.round(r[2])]) });
