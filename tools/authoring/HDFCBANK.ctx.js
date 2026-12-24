/* ==================================================================================================================
   LARGE-FOUR BANK SET NOTE (written by the HDFCBANK agent, 22-Dec-2026; as of 30-Sep-2026, Q1FY27 basis). ICICIBANK,
   KOTAKBANK, AXISBANK (and SBIN for its large-bank sensitivity row) read this before fixing their set and method; say
   where and why you differ. Numbers: `node tools/authoring/HDFCBANK.largeset.js` (all computed there; require it, read
   only: const LS = require('./HDFCBANK.largeset'); LS.setMove('<YOU>') excludes the caller).

   1. MEMBERS. HDFCBANK, ICICIBANK, KOTAKBANK, AXISBANK, SBIN; each report excludes itself (four names remain, above the
      thin-peer floor of three, so no widening). SBIN is state-owned but is the only other bank of comparable size and
      is in every broker's large-bank comparison table. Distortion screen (PLAYBOOK §7c: loss year or P/E > 100x inside
      the window): none of the five fails it (evidence printed by largeset.js: loss years, max P/E since Apr-2021).

   2. BASIS: STANDALONE. The street values the large banks as standalone bank on P/ABV or P/B plus subsidiaries (SOTP).
      So the set uses each bank's STANDALONE book per share. Standalone Screener copies (fetched 22-Dec-2026 with
      `--standalone --out`) are kept in data/raw/HDFCBANK/research/largeset/<SYM>/screener.json so that nobody's own
      screener.json changes basis (the four existing consolidated files are peers in FEDERALBNK.bankset.js). Price
      series and the exact 30-Sep-2026 close (data/market/closes/2026-09-30.json) are the same as consolidated.

   3. MOVE PER MEMBER = trailing P/B now ÷ the bank's own trailing-P/B median since 1-Apr-2021 − 1. Trailing P/B =
      price ÷ the last standalone book per share published on or before that date (Screener charts.pb "Book value",
      split/bonus-adjusted, steps on results dates; no look-ahead), the same construction as FEDERALBNK.bankset.js.
      Price includes the subsidiaries' value; we use the as-traded ratio for the MOVE (a ratio vs the bank's own
      history; listed subsidiaries moved broadly with the parents). Forward P/B for peers would need forecasts we do
      not have: realised-book forward medians (dates to Mar-2025) are printed for reference only.
      The set move for a report = median of the other four members' moves (since-Apr-2021 window, matching the own
      window); five-year window (since 30-Sep-2021) is a sensitivity row.

   4. HDFCBANK REGIME BREAK (merger with HDFC Ltd, effective 1-Jul-2023). Book per share and share count were re-based.
      HDFCBANK's history (as a member and for its own multiple) is SHARE-ISSUE-NEUTRAL (GODREJPROP/PRESTIGE/RBLBANK
      method): for dates before 1-Jul-2023 market value adds the shares issued to HDFC Ltd's holders net of the HDFC
      Bank shares HDFC Ltd held (cancelled) at that date's price, and book adds the net worth the merger brought in
      (both from the standalone balance sheet; figures and sources in largeset.js MERGER). The rule-as-written series is
      shown as a sensitivity row. Other members: no large issues in the window except as noted in largeset.js
      (Screener adjusts splits/bonuses: HDFCBANK 1:1 bonus Aug-2025, etc.).

   FIGURES AT 30-Sep-2026 (FINAL, 22-Dec 10:20: all five STANDALONE copies fetched into research/largeset/<SYM>/;
      trailing P/B, exact NSE close ÷ last published standalone book, vs own median since Apr-2021 [five-year]):
        HDFCBANK  1.89x vs 3.01x −37.2% [−36.4%] (merger-neutral; rule as written 2.98x, −36.7%)
        ICICIBANK 2.70x vs 3.26x −17.1% [−17.6%]   KOTAKBANK 3.07x vs 3.96x −22.6% [−20.7%]
        AXISBANK  1.80x vs 2.12x −14.9% [−14.1%]   SBIN      1.56x vs 1.63x  −4.3%  [−5.0%]
      Max P/E since Apr-2021 (Screener, standalone): HDFCB 29, ICICI 32, KOTAK 59, AXIS 87 (Q4FY23 Citi-deal loss), SBIN 23:
      none above 100x, no loss year: no exclusions.
      SET MOVE (median of the other four; five-year in brackets): HDFCBANK −16.0% [−15.8%] · ICICIBANK −18.7% [−17.4%] ·
      KOTAKBANK −16.0% [−15.8%] · AXISBANK −19.9% [−19.2%] · SBIN (large-bank row) −19.9% [−19.2%].
      Every member trades BELOW its own median: the large four de-rated in 2025-26
      while mid-size private banks re-rated (FEDERALBNK note: mid-size set +31.7% to +42.5%). HDFCBANK's own de-rating
      (−38%) is the largest: merger digestion (LDR, deposit costs), i.e. a stock-specific de-rating (HAVELLS/BANDHANBNK
      pattern) — HDFCBANK publishes on the rule and shows the post-merger window as a flagged row.

   5. OWN MULTIPLE (SOTP convention). Each report: standalone bank P/B (or P/ABV) = own median since Apr-2021 × set
      move on Sep-28E standalone book; subsidiaries added per share at our published targets where we have them
      (HDFCLIFE 710, HDFCAMC 3,440, ICICILIFE 530, ICICIGI 2,000, ICICIAMC 3,080; HDBFS Team A's target), else market
      value / the street's value, less the holding discount the street uses. To avoid counting subsidiaries twice, the
      own median should be on the CORE bank (price less listed subsidiaries' value per share at market, ÷ standalone
      book) where it can be built; HDFCBANK does this (see HDFCBANK.mult.js) and shows the as-traded median as a row.
      Justified P/B ((ROE − g) ÷ (Ke − g)) and residual income as cross-checks; P/B has no trough years (LENDER-NOTES).
      Sensitivity rows: five-year window, mid-size set (FEDERALBNK.bankset.js), no sector factor.
   ================================================================================================================== */
// HDFC Bank initiation: shared context for Part B. (Company context below is filled in after the set note.)
// Loads the research JSONs and the built model; computes the valuation inputs once (core-bank P/B history and SOTP in
// HDFCBANK.mult.js, the large-four set in HDFCBANK.largeset.js) and the street table.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const LS = require('./HDFCBANK.largeset');
const MU = require('./HDFCBANK.mult');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HDFCBANK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HDFCBANK.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, K = C.quarterlyKpis, AK = C.annualKpis, SUB = C.subsidiaries;
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;
// Core bank and SOTP
const coreMult = MU.coreBase, coreValue = coreMult * bvSep28, subsNet = MU.subsOursNet, subsGross = MU.subsOursGross;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`HDFCBANK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
const scM = (c, k) => SC[c].blend.methods.find(m => m.key === k).metric;
chk(pbM.base, MU.sotpMult(MU.coreBase, bvSep28), 'P/B base'); chk(pbM.bull, MU.sotpMult(MU.coreBull, scM('bull', 'pb')), 'P/B bull'); chk(pbM.bear, MU.sotpMult(MU.coreBear, scM('bear', 'pb'), MU.subsMktNet), 'P/B bear');
chk(peM.base, MU.sotpMultPe(MU.peBase, epsSep28), 'P/E base'); chk(peM.bull, MU.sotpMultPe(MU.peBull, scM('bull', 'pe')), 'P/E bull'); chk(peM.bear, MU.sotpMultPe(MU.peBear, scM('bear', 'pe'), MU.subsMktNet), 'P/E bear');
const SET = MU.SET, SET5 = MU.SET5, own = LS.bank('HDFCBANK'), ownRaw = LS.bank('HDFCBANK', { raw: true });
const MID = BS.setMove('HDFCBANK', { syms: BS.MEMBERS.filter(s => !BS.EXCLUDED[s]) });
const shortName = s => ({ HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', KOTAKBANK: 'Kotak Mahindra', AXISBANK: 'Axis Bank', SBIN: 'State Bank of India', FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance', CUB: 'City Union', KARURVYSYA: 'Karur Vysya' }[s] || s);
const val = (core, subs = subsNet) => core * bvSep28 + subs;
const sensRows = [
  ['Rule as written (no merger adjustment)', r05x(MU.PB21raw.med * (1 + SET.move / 100))],
  ['Five-year window (since 30-Sep-2021)', r05x(MU.PB5.med * (1 + SET5.move / 100))],
  ['Post-merger window only (since 1-Jul-2023), × set move (regime break)', r05x(MU.PBpost.med * (1 + SET.move / 100))],
  ['Mid-size bank set instead (FEDERALBNK note)', r05x(MU.PB21.med * (1 + MID.move / 100))],
  ['No sector factor (own core median)', r05x(MU.PB21.med)],
  ['Core at today\'s multiple (no re-rating)', MU.coreNow / F.bvps[1]],
].map(([k, x]) => [k, x, val(x)]);
function r05x(v) { return Math.round(v * 20) / 20; }
const subsRows = [['HDFC Life', 'HDFCLIFE', 'Our target ₹710'], ['HDFC AMC', 'HDFCAMC', 'Our target ₹3,440'], ['HDB Financial', 'HDBFS', 'Team A target ₹680'], ['HDFC ERGO', 'ERGO', 'Brokers\' median'], ['HDFC Securities', 'HSL', 'Brokers\' median']]
  .map(([n, k, basis]) => [n, basis, MU.subsOurs[k], MU.subsMkt[k]]);
const discountSens = [0, 10, 20, 30].map(dd => [dd, coreValue + subsGross * (1 - dd / 100)]);
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = LS.med(tps);
const trailPbNow = price / bvps26, fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], pe27 = price / F.eps[0];
const fmPb = forwardMedianPb('HDFCBANK', M);
const SRC = 'HDFC Bank annual report FY26, Q4FY26 and Q1FY27 results and presentations, Screener.in (standalone), GAM Research';

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, K, AK, SUB, LS, MU, BS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, coreMult, coreValue, subsNet, subsGross, SET, SET5, MID, own, ownRaw,
  shortName, sensRows, subsRows, discountSens, rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed, trailPbNow, fwdPbNow, fwdPeNow, pe27, fmPb };

if (require.main === module) console.log({ core: coreMult, coreValue, subsNet, tp: V.tp, upside: V.upside, rating, tpMed, trailPbNow, fwdPbNow, set: SET.move, mid: MID.move, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]), discountSens, fmPb: fmPb.median, cti: [fi('FY26'), fi('FY27E')].map(ctiCo) });
