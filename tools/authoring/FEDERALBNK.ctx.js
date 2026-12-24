/* ==================================================================================================================
   BANK SET NOTE (written by the FEDERALBNK agent, 21-Dec-2026; as of 30-Sep-2026). AUBANK, IDFCFIRSTB, RBLBANK and
   BANDHANBNK read this before fixing their set and method; say where and why you differ. Numbers: run
   `node tools/authoring/FEDERALBNK.bankset.js` (all computed there; require it, read only: BS.setMove('<YOU>')).

   1. MEMBERS. Mid-size private banks: FEDERALBNK, AUBANK, IDFCFIRSTB, RBLBANK, BANDHANBNK, CUB, KARURVYSYA,
      INDUSINDBK, YESBANK (all screener.json fetched 21-Dec; consolidated where Screener has it, standalone for AUBANK,
      BANDHANBNK, CUB, KARURVYSYA which have no subsidiaries). Large four (HDFCBANK, ICICIBANK, AXISBANK, KOTAKBANK)
      fetched for the thin-peer rule / sensitivity only.
      DISTORTED, excluded (PLAYBOOK §7c power/pharma rule: a loss year or P/E above 100x inside the window; evidence in
      bankset.js EXCLUDED): IDFCFIRSTB (FY22 EPS ₹0.21, P/E ~312x; IDFC Ltd merger Oct-2024), RBLBANK (FY22 loss; ENBD
      issue), BANDHANBNK (FY22 EPS ₹0.78, P/E ~416x; FY26 EPS halved), INDUSINDBK (loss quarters Q4FY25 and Q2FY26; FY26
      EPS 90% below FY24), YESBANK (FY21 loss inside the window, P/E up to ~121x). USABLE: FEDERALBNK, AUBANK, CUB,
      KARURVYSYA. Each report excludes itself: FEDERALBNK and AUBANK use the other three (thin-peer floor of three is
      met, so no widening in the base); the three excluded banks are outside the set and use all four.

   2. P/B HISTORY. Book per share = Screener charts.pb "Book value" (steps on each results date, split/bonus-adjusted
      like price, not rounded; Screener's own P/B series is rounded to 0.1x, too coarse at 1-2x). Trailing P/B = price ÷
      last book published on or before the date (no look-ahead). Own FORWARD P/B (house rule, forwardMedianPb: price ÷
      the next-but-one March book, our FY27E/FY28E for recent dates) needs our forecasts, so for peers the move is
      measured on trailing P/B vs the same bank's trailing median; the ratio is what we use, and trailing and forward
      ratios differ only by the change in book growth. Realised-book forward P/B medians (Apr-2021 to Mar-2025, the
      last dates whose forward March book is published) are printed for reference.
      At 30-Sep-2026 (exact NSE close ÷ last published book) vs own median since Apr-2021 [five-year in brackets]:
        FEDERALBNK 1.95x vs 1.37x +42.5% [+40.6%]   AUBANK 3.78x vs 4.07x −6.9% [−5.6%]
        CUB        2.12x vs 1.61x +31.7% [+38.4%]   KARURVYSYA 2.23x vs 1.46x +52.1% [+43.7%]
        (excluded) IDFCFIRSTB 1.45x −3.6%; RBLBANK 1.49x +61.1%; BANDHANBNK 1.12x −33.9%; INDUSINDBK 1.07x −35.5%;
        YESBANK 1.25x +1.9%. Large four: HDFCBANK 1.81x −37.4%; ICICIBANK 2.51x −17.3%; AXISBANK 1.72x −15.8%;
        KOTAKBANK 2.29x −23.1%.
      SET MOVE (median, excluding yourself, since-Apr-2021 window to match the own window):
        FEDERALBNK +31.7% (AUBANK, CUB, KVB) · AUBANK +42.5% (FED, CUB, KVB) · outside the set +37.1% (all four).
      Sensitivity rows to show: five-year window (FED +38.4%), large four (−20.2%), all nine members excl. self (FED
      −0.9%), no sector factor. Flag it: mid-size old-private banks re-rated in 2025-26 while the large four de-rated;
      the base follows the rule as written (1-Dec regime-break practice: publish on the rule, flag, show sensitivities).

   3. MAPPING SCREENER'S BANK ROWS INTO THE LENDER ENGINE (no bank layout; src/forecast-lender.js unchanged).
      - Screener Revenue = interest earned (loans + investments + inter-bank) → engine "interest income";
        yieldOnAum = interest earned ÷ average ADVANCES, so it overstates the loan yield by the investment book (say so).
      - AUM = closing net advances (history.aum, from the company's results; not on Screener).
      - Screener Interest = interest expended → engine interest; the engine already sums Deposits + Borrowing as the
        funding line (balancing item) → costOfFunds = interest expended ÷ average (deposits + borrowings).
      - Screener Expenses = operating expenses excl. depreciation + provisions & contingencies (excl. tax);
        history.provisions = P&L provisions (results), opex = Expenses − provisions + Depreciation.
      - Screener Other Income = fees, commissions, treasury gains, recoveries → NOT feeIncome (keep history.feeIncome
        empty and feeIncomePct 0, so Revenue ties out); forecast it in the engine's otherIncome (₹ cr per year), built
        from fee growth + treasury, sourced. Consequence: the engine's costToIncome excludes other income from income,
        so compute the reported cost-to-income in your ctx and show that; NIM from the engine is on advances.
      - Liquidity = investments + cash (Screener schedules), loans & other assets = the rest; held as % of advances.
      - Minorities (e.g., Fedfina in FEDERALBNK): engine uses Screener "Profit for EPS"; minorityPct from FY26.
      - Not modelled: CASA, CRR/SLR, RWA, CET1/CRAR, GNPA/NNPA, PCR. Put them in company.json annualKpis /
        quarterlyKpis (cited) and say so in the report.
      - Screener now carries the Sep-2026 quarter and a Sep-2026 half-year balance sheet (published Oct-2026): the
        model freezes quarters at Q1FY27; never cite those columns. The TTM column includes Q2FY27: don't use it.

   4. STREET METHOD. Brokers value these banks on P/B or P/ABV (ABV = book − net NPA) of FY27E/FY28E or Sep-27E/
      Mar-28E book, with subsidiaries added at value where material (FEDERALBNK: Fedfina, Ageas Federal Life).
      Verify yours from dated notes (≤ 30-Sep-2026). House rule: own forward P/B median since Apr-2021 × set move,
      on Sep-28E book (roll FY28E/FY29E 0.5); justified P/B ((ROE − g) ÷ (Ke − g)) and residual income as cross-checks.
      Equity raises inside the window (warrants, preferential, QIP): see GODREJPROP.mult.js / PRESTIGE.mult.js for the
      share-issue-neutral median; FEDERALBNK's Blackstone warrants (25% paid in FY26) are handled in this file.
   ================================================================================================================== */
// Federal Bank initiation: shared context for Part B (research.js, part2-6). Loads the research JSONs and the built
// model, and computes the valuation inputs once: precise forward P/B / P/E history (share-issue-neutral for the
// Blackstone warrants), the bank set's move (FEDERALBNK.bankset.js), the multiple derivation and the street table.
const fs = require('fs');
const path = require('path');
const { forwardMedian, forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor } = require('../../src/ratings');
const BS = require('./FEDERALBNK.bankset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FEDERALBNK', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = rd('deep.json'), SG = rd('segments.json');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FEDERALBNK.json'), 'utf8'));
const S = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', 'FEDERALBNK', 'screener.json'), 'utf8'));
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'Federal Bank annual reports FY22-FY26, investor presentations Q4FY26, Q1FY27 and Sep-2026, Screener.in (consolidated), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, W = C.warrants, K = C.quarterlyKpis, AK = C.annualKpis;

// Price and model outputs
const price = M.price.last, shares26 = F.shares, mcap = price * shares26;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);
const pbMult = mv('pb').mult, bvSep28 = mv('pb').metric, peMult = mv('pe').mult, epsSep28 = mv('pe').metric;
const bvps26 = A.bvps[b], eps26 = A.eps[b];
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100; // company-style cost-to-income (other income in income)
const ppopCo = i => fin.nii[i] + fin.otherIncome[i] - fin.opex[i];

// Forward P/B and P/E, all weekly closes, exact (not rounded): price ÷ book / EPS of the next-but-one March.
// Share-issue-neutral (17-Dec rule): before the board approval (24-Oct-2025) add the warrant proceeds per share to
// price, and to book the part of the proceeds that book does not yet contain (FY26/FY27E book holds the 25% paid).
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))], epsOf = fy => fin.eps[fi(lab(fy))], shOf = fy => fin.sharesOut[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const ANN = W.boardApproved, proceeds = W.totalCr, paid = W.paidCr;
const fwdPbRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const fwdPb = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy), sh = shOf(fy); if (!(bv > 0)) return null; if (d >= ANN || fy >= 2028) return [d, p / bv];
  const inBook = fy >= 2026 ? paid : 0; return [d, (p + proceeds / sh) / (bv + (proceeds - inBook) / sh)]; }).filter(Boolean);
const fwdPe = px.map(([d, p]) => { const e = epsOf(fyOf(d)); return e > 0 ? [d, p / e] : null; }).filter(Boolean);
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: BS.med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const PB21 = stat(fwdPb, BS.FROM), PB21raw = stat(fwdPbRaw, BS.FROM), PB24 = stat(fwdPb, '2024-10-01'), PB16 = stat(fwdPb, '2016-04-01'), PE21 = stat(fwdPe, BS.FROM);
const fmPb = forwardMedianPb('FEDERALBNK', M), fmPe = forwardMedian('FEDERALBNK', M);
const fwdPbNow = price / F.bvps[1], fwdPeNow = price / F.eps[1], trailPbNow = price / bvps26, pe27 = price / F.eps[0];

// The bank set (note at the top of this file): P/B move excluding Federal itself, and sensitivities
const SET = BS.setMove('FEDERALBNK'), SET5 = BS.setMove('FEDERALBNK', { five: true });
const LARGE = BS.setMove('FEDERALBNK', { syms: BS.LARGE }), ALL9 = BS.setMove('FEDERALBNK', { syms: BS.MEMBERS });
const own = BS.bank('FEDERALBNK');
const shortName = s => ({ FEDERALBNK: 'Federal Bank', AUBANK: 'AU Small Finance', IDFCFIRSTB: 'IDFC First', RBLBANK: 'RBL Bank', BANDHANBNK: 'Bandhan Bank', CUB: 'City Union', KARURVYSYA: 'Karur Vysya', INDUSINDBK: 'IndusInd', YESBANK: 'Yes Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);
// Peer P/E move (Screener trailing P/E vs own median since Apr-2021, same set) for the P/E cross-check
function peMove(sym) { const P = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')); const s = (P.charts.pe?.['Price to Earning'] || []).filter(([d, v]) => d >= BS.FROM && d <= ASOF && v > 0);
  const wk = P.charts.price.Price.filter(([d]) => d <= ASOF).at(-1)[1], k = (BS.bank(sym).close) / wk; return (s.at(-1)[1] * k / BS.med(s.map(x => x[1])) - 1) * 100; }
const setPe = BS.med(SET.syms.map(peMove));

// Multiple derivation: own share-issue-neutral forward P/B median since Apr-2021 × set move; bull = own +25% quartile
// lifted by the move, bear = own median without the move (no re-rating). P/E cross-check the same way.
const r05 = v => Math.round(v * 20) / 20;
const pbDerived = r05(PB21.med * (1 + SET.move / 100)), pbBull = r05(PB21.p75 * (1 + SET.move / 100)), pbBear = r05(PB21.med);
const peDerived = Math.round(PE21.med * (1 + setPe / 100) * 2) / 2, peBull = Math.round(PE21.p75 * (1 + setPe / 100) * 2) / 2, peBear = Math.round(PE21.med * 2) / 2;
const chk = (a, x, t) => { if (Math.abs(a - x) > 1e-6) console.warn(`FEDERALBNK: ${t} should be ${x} (assumptions ${a})`); };
const pbM = AS.valuation.blend.methods.find(m => m.key === 'pb').multiple, peM = AS.valuation.blend.methods.find(m => m.key === 'pe').multiple;
chk(pbM.base, pbDerived, 'P/B base'); chk(pbM.bull, pbBull, 'P/B bull'); chk(pbM.bear, pbBear, 'P/B bear');
chk(peM.base, peDerived, 'P/E base'); chk(peM.bull, peBull, 'P/E bull'); chk(peM.bear, peBear, 'P/E bear');
const sensRows = [['Rule as written (no share-issue adjustment)', PB21raw.med * (1 + SET.move / 100)], ['Five-year window (since 30-Sep-2021)', stat(fwdPb, BS.FROM5).med * (1 + SET5.move / 100)], ['Large four banks as the set', PB21.med * (1 + LARGE.move / 100)], ['All nine mid-size members (no exclusions)', PB21.med * (1 + ALL9.move / 100)], ['No sector factor', PB21.med], ['Since Oct-2024 (re-rating window), no factor', PB24.med]].map(([k, x]) => [k, x, x * bvSep28]);

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
// Street as it stood on 30-Sep-2026
const ST = D.street.brokers, tps = ST.filter(s => s.tp).map(s => s.tp), tpHi = Math.max(...tps), tpLo = Math.min(...tps), tpMed = BS.med(tps);
const warrantDil = { newShares: W.count, sharesAfter: shares26 + W.count, stakePct: W.count / (shares26 + W.count) * 100 };

module.exports = { ROOT, RD, C, D, SG, M, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, W, K, AK, BS,
  price, shares26, mcap, mv, pbMult, bvSep28, peMult, epsSep28, bvps26, eps26, ctiCo, ppopCo, fwdPb, fwdPbRaw, fwdPe, PB21, PB21raw, PB24, PB16, PE21, fmPb, fmPe,
  fwdPbNow, fwdPeNow, trailPbNow, pe27, SET, SET5, LARGE, ALL9, own, shortName, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, sensRows,
  rating, buyBelow, sellAbove, ST, tps, tpHi, tpLo, tpMed, warrantDil };

if (require.main === module) console.log({ PB21, PB21raw, PB24, PE21, fmPb: fmPb.median, set: SET.move, set5: SET5.move, large: LARGE.move, all9: ALL9.move, setPe, pbDerived, pbBull, pbBear, peDerived, peBull, peBear, tp: V.tp, upside: V.upside, rating, fwdPbNow, trailPbNow, tpMed, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]) });
