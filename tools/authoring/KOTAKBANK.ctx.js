/* ==================================================================================================================
   KOTAKBANK METHOD NOTE (22-Dec-2026; as of 30-Sep-2026, Q1FY27 basis). Follows the large-four set note at the top of
   HDFCBANK.ctx.js (members HDFCBANK, ICICIBANK, AXISBANK, SBIN; Kotak excluded as self; standalone books; move =
   trailing P/B now vs own median since Apr-2021; LS.setMove('KOTAKBANK')). Where we differ, and why:
   1. SOTP as the street does it: standalone bank on P/B of CORE book (standalone book less the cost of investments in
      subsidiaries, ₹3,387 cr) + subsidiaries at the street's value (median of the four notes that disclose it, net of
      their holding discount: ₹150 a share). Kotak's subsidiaries are all unlisted, so the "core bank" history (HDFCBANK
      note §5) cannot subtract a market value: we subtract the subsidiaries' book per share (consolidated − standalone
      book, Screener steps, no look-ahead) × k, where k = today's street value ÷ today's subsidiaries' book (3.16x). The
      as-traded standalone P/B (rule as written, subsidiaries inside the multiple) is the first sensitivity row.
   2. Engine: the lender engine runs on CONSOLIDATED Screener data (data/raw/KOTAKBANK/screener.json stays consolidated:
      published bank reports read it as a large-four peer). It has no SOTP method, so the SOTP value is carried by the
      primary method as an equivalent multiple of Sep-28E consolidated book (to 2 decimals, per scenario; each still rounds to the same ₹5 target); the standalone book
      at Sep-28E = consolidated book × the standalone share of consolidated net worth at Jun-2026 (74.9%; 74.4-74.9%
      at every March since FY22 on Screener's book series). Standalone copy: research/screener-standalone.json.
   ================================================================================================================== */
const fs = require('fs');
const path = require('path');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const LS = require('./HDFCBANK.largeset');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KOTAKBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json'), SA = rd('screener-standalone.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KOTAKBANK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'KOTAKBANK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026', FROM = '2021-04-01', FROM5 = '2021-09-30';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Kotak Mahindra Bank annual reports FY25-FY26, Q4FY26 and Q1FY27 presentations, Screener.in (consolidated and standalone), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, K = C.quarterlyKpis, AK = C.annualKpis, GP = C.groupPat;
const med = BS.med;

// Price and model outputs
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const consSep28 = mv('sotp').metric, bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

// SOTP inputs
const R_SA = Q1.nwSa / Q1.nwCons;                                  // standalone share of consolidated net worth, Jun-2026
const INV = C.investmentInSubsCost.value / shares;                 // cost of investments in subsidiaries per share (₹3.41)
const SUBS = D.street.subsValues.median, SUBS_HI = Math.max(...Object.values(D.street.subsValues).filter(Number.isFinite)), SUBS_LO = Math.min(...Object.values(D.street.subsValues).filter(Number.isFinite));
const subsBookNow = (Q1.nwCons - Q1.nwSa) / shares, KSUB = SUBS / subsBookNow;
const coreOf = cons => cons * R_SA - INV;                          // core (standalone less investments) book per share

// Book steps (Screener charts.pb "Book value", no look-ahead) and forward books (next-but-one March)
const stepsOf = X => { const s = []; X.charts.pb['Book value'].filter(([d, v]) => d <= ASOF && v > 0).forEach(([d, v]) => { if (!s.length || s.at(-1)[1] !== v) s.push([d, v]); }); return s; };
const cSt = stepsOf(S), sSt = stepsOf(SA);
const at = (st, d) => { let x = null; for (const [t, v] of st) { if (t <= d) x = v; else break; } return x; };
const marBook = (st, fy) => (st.find(([x]) => x >= `${fy}-04-01` && x <= `${fy}-07-31`) || [])[1] ?? null;
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const consFwd = fy => (fy >= 2027 ? fin.bvps[fi(lab(fy))] : marBook(cSt, fy));
const saFwd = fy => (fy >= 2027 ? fin.bvps[fi(lab(fy))] * R_SA : marBook(sSt, fy));
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const ser = fn => px.map(([d, p]) => { const v = fn(d, p); return v > 0 && isFinite(v) ? [d, v] : null; }).filter(Boolean);
const subsVal = d => KSUB * (at(cSt, d) - at(sSt, d));
const fwdCore = ser((d, p) => (p - subsVal(d)) / (saFwd(fyOf(d)) - INV));   // base: core bank, forward
const fwdSa = ser((d, p) => p / saFwd(fyOf(d)));                            // rule as written: standalone, as traded
const fwdCons = ser((d, p) => p / consFwd(fyOf(d)));                        // consolidated, as traded
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const CORE21 = stat(fwdCore, FROM), CORE5 = stat(fwdCore, FROM5), CORE24 = stat(fwdCore, '2025-02-12'), SA21 = stat(fwdSa, FROM), CONS21 = stat(fwdCons, FROM);
const coreNow = (price - KSUB * subsBookNow) / (coreOf(F.bvps[1])), fwdConsNow = price / F.bvps[1], trailConsNow = price / bvps26;

// The large-four set (HDFCBANK.largeset.js): move excluding Kotak; sensitivities
const SET = LS.setMove('KOTAKBANK'), SET5 = LS.setMove('KOTAKBANK', { five: true }), MID = BS.setMove('KOTAKBANK');
const own = LS.bank('KOTAKBANK');
const shortName = s => ({ HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', SBIN: 'State Bank of India', KOTAKBANK: 'Kotak Mahindra', FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance', CUB: 'City Union', KARURVYSYA: 'Karur Vysya' }[s] || s);

// Multiple derivation (P/B rounded to 0.05x): base = own core median × set move; bull = upper quartile × move; bear = lower quartile × move
const r05 = v => Math.round(v * 20) / 20, f = 1 + SET.move / 100;
const pbCore = r05(CORE21.med * f), pbCoreBull = r05(CORE21.p75 * f), pbCoreBear = r05(CORE21.p25 * f);
const pbCons = r05(CONS21.med * f), pbConsBull = r05(CONS21.p75 * f), pbConsBear = r05(CONS21.p25 * f);
const bookCase = k => (k === 'base' ? consSep28 : SC[k].blend.methods.find(m => m.key === 'sotp').metric);
const sotpOf = (k, m = { base: pbCore, bull: pbCoreBull, bear: pbCoreBear }[k], subs = { base: SUBS, bull: SUBS_HI, bear: SUBS_LO }[k]) => { const cons = bookCase(k), core = coreOf(cons); return { cons, sa: cons * R_SA, core, m, bank: m * core, subs, value: m * core + subs, eq: (m * core + subs) / cons }; };
const SOTP = { base: sotpOf('base'), bull: sotpOf('bull'), bear: sotpOf('bear') };
const tpR = v => Math.round(v / 5) * 5;   // nearest 2-decimal multiple of group book giving the same rounded target
const EQ = k => { const s = SOTP[k], c0 = Math.round(s.eq * 100); return [c0, c0 - 1, c0 + 1].map(c => c / 100).find(x => tpR(x * s.cons) === tpR(s.value)) ?? Math.round(s.eq * 1e6) / 1e6; };
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`KOTAKBANK: ${t} should be ${x} (assumptions ${a})`); };
const mOf = key => AS.valuation.blend.methods.find(m => m.key === key).multiple;
['base', 'bull', 'bear'].forEach(k => { chk(mOf('sotp')[k], EQ(k), `SOTP-equivalent multiple ${k}`); chk(mOf('pbc')[k], { base: pbCons, bull: pbConsBull, bear: pbConsBear }[k], `consolidated P/B ${k}`); });
const sb = SOTP.base;
const val = (m, subs = SUBS, core = sb.core) => m * core + subs;
const sensRows = [
  ['Rule as written: as-traded standalone P/B (subsidiaries inside the multiple), no SOTP', SA21.med * f * sb.sa],
  ['Five-year window (since 30-Sep-2021)', val(r05(CORE5.med * (1 + SET5.move / 100)))],
  ['Mid-size bank set instead (FEDERALBNK set, all four)', val(r05(CORE21.med * (1 + MID.move / 100)))],
  ['No sector factor', val(r05(CORE21.med))],
  ['Since the RBI restrictions were lifted (12-Feb-2025), no factor', val(r05(CORE24.med))],
  ['Subsidiaries at PL\'s gross ₹181 (no holding discount)', val(pbCore, 181)],
  ['Subsidiaries at the low end (ICICI Direct ₹127)', val(pbCore, SUBS_LO)],
].map(([k, v]) => [k, v, (v / price - 1) * 100]);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = med(tps);

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, K, AK, GP, LS, BS,
  price, shares, mcap, mv, consSep28, bvps26, eps26, ctiCo, R_SA, INV, SUBS, SUBS_HI, SUBS_LO, subsBookNow, KSUB, coreOf,
  fwdCore, fwdSa, fwdCons, CORE21, CORE5, CORE24, SA21, CONS21, coreNow, fwdConsNow, trailConsNow, SET, SET5, MID, own, shortName,
  pbCore, pbCoreBull, pbCoreBear, pbCons, pbConsBull, pbConsBear, SOTP, EQ, sensRows, rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed };

if (require.main === module) console.log(JSON.stringify({ R_SA, INV, SUBS, KSUB, subsBookNow, CORE21, CORE5, CORE24, SA21, CONS21, set: SET.move, set5: SET5.move, mid: MID.move, setSyms: SET.syms, basis: SET.basis,
  pbCore, pbCoreBull, pbCoreBear, pbCons, pbConsBull, pbConsBear, SOTP, EQ: { base: EQ('base'), bull: EQ('bull'), bear: EQ('bear') }, tp: V.tp, upside: V.upside, rating, coreNow, fwdConsNow, trailConsNow, tpMed,
  sens: sensRows.map(r => [r[0], Math.round(r[1]), r[2].toFixed(1)]) }, null, 1));
