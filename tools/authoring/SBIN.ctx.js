/* ==================================================================================================================
   PSU-BANK SET NOTE (written by the SBIN agent, 22-Dec-2026; as of 30-Sep-2026). BANKBARODA, PNB, CANBK, UNIONBANK,
   INDIANB, BANKINDIA, CENTRALBK, IOB, UCOBANK, MAHABANK, IDBI and J&KBANK read this before fixing their set and method;
   say where and why you differ. Numbers: run `node tools/authoring/SBIN.psuset.js` (all computed there from each
   member's screener.json; require it, read only: const PS = require('./SBIN.psuset'); PS.setMove('<YOU>')).

   1. MEMBERS. All thirteen listed PSU banks: SBIN, BANKBARODA, PNB, CANBK, UNIONBANK, INDIANB, BANKINDIA, CENTRALBK,
      IOB, UCOBANK, MAHABANK, IDBI, J&KBANK (screener.json fetched 22-Dec by the SBIN agent with the default identity,
      consolidated where Screener has it). Each report EXCLUDES ITSELF. Large four private banks (HDFCBANK, ICICIBANK,
      AXISBANK, KOTAKBANK; FEDERALBNK.bankset.js LARGE) only for the thin-peer rule / a sensitivity row.

   2. DISTORTION SCREEN (PLAYBOOK §7c power/pharma rule, as FEDERALBNK applied it to the private set): a loss year
      FY21-FY26 (FY21's loss falls inside the window: trailing EPS negative into mid-2021) or a trailing P/E above 100x
      since Apr-2021 → excluded from the set's MOVE. Computed in SBIN.psuset.js (EXCLUDED, with the evidence string),
      not typed. RESULT (all 13 fetched): EXCLUDED = CENTRALBK (FY21 loss, ₹−995 cr) and UCOBANK (trailing P/E up to
      114x since Apr-2021; FY21 profit only ₹167 cr). IOB PASSES and is IN the set (no loss year FY21-FY26 on Screener: its
      FY20 loss is outside the window; its P/E series starts Jun-2022 and peaks at ~54x)
      but is the outlier on level (trailing median 2.2x book, the highest in the set). USABLE (11): SBIN, BANKBARODA, PNB,
      CANBK, UNIONBANK, INDIANB, BANKINDIA, IOB, MAHABANK, IDBI, J&KBANK. An excluded bank is still valued: it uses the
      set's move of all usable members (it is outside the set, so nothing to exclude), and if it had loss years inside
      the window its OWN window starts per the turnaround rule (1-Apr after the first full profit year; RBLBANK
      precedent), paired with the usable members' move over that same window (setMove(sym, {from}) — see psuset.js).
      P/B itself has no trough years (LENDER-NOTES).

   3. P/B HISTORY. Book per share = Screener charts.pb "Book value" (steps on each results date, split/bonus-adjusted
      like price, unrounded). Trailing P/B = price ÷ last book published on or before the date. Peers have no forecasts
      of ours, so each member's move = trailing P/B at the 30-Sep-2026 NSE close vs its own trailing median since
      Apr-2021 (five-year window as a sensitivity). The own-stock multiple is the FORWARD P/B median (house rule,
      forwardMedianPb, on our own forecasts), lifted or cut by the set's move, applied to Sep-28E book (roll FY28E/FY29E
      0.5). Figures per member (P/B now, median, move, exclusion reason): printout of SBIN.psuset.js. At 30-Sep-2026
      (trailing P/B vs own median since Apr-2021; consolidated book unless marked standalone):
        SBIN (sa) 1.56x vs 1.63x −4.3%   BANKBARODA 0.71x vs 0.86x −17.5%   PNB 0.83x vs 0.81x +2.9%
        CANBK 0.88x vs 0.82x +6.6%       UNIONBANK 0.93x vs 0.82x +14.2%    INDIANB 1.29x vs 1.01x +27.7%
        BANKINDIA 0.65x vs 0.64x +2.3%   IOB 1.53x vs 2.18x −29.9%          MAHABANK 1.71x vs 1.40x +21.8%
        IDBI 1.29x vs 1.37x −6.2%        J&KBANK 0.90x vs 0.76x +18.1%
        (excluded) CENTRALBK 0.67x −20.9%; UCOBANK (sa) 0.86x −27.7%. Large four −20.1% (median).
      SET MOVE (median of the usable members, excluding yourself; re-run psuset.js, members' files may be refreshed):
        SBIN +3.8% (ten names); members' own values via PS.setMove('<YOU>'); banks outside the set (CENTRALBK, UCOBANK)
        use all eleven. Five-year window SBIN +0.7%. Sensitivity rows to show: five-year window, large four (−20.1%),
        all twelve other PSU banks with no exclusions, no sector factor. Read-across: PSU banks as a group trade close
        to their 2021-26 medians (mid-size names re-rated, BANKBARODA and IOB de-rated); the large private four de-rated.

   4. STREET METHOD. Brokers value PSU banks on P/ABV (ABV = book − net NPA) or P/B of FY28E / Sep-27E book; SBI as a
      SOTP: standalone bank on P/ABV plus subsidiaries (SBI Life, SBI Card, SBI Funds Management, SBI General, SBI
      Caps, others) at market or a broker multiple, less a holding discount (typically 10-20%). The smaller PSU banks
      have no listed subsidiaries of weight: P/ABV of the bank. Verify yours from dated notes (≤ 30-Sep-2026).
      House rule on the street's method: own forward P/B median since Apr-2021 × PSU set move (excluding yourself);
      justified P/B ((ROE − g) ÷ (Ke − g)) and residual income as cross-checks. Big share issues inside the window
      (SBI QIP Jul-2025; QIPs of PNB, UNIONBANK, BANKBARODA, CANBK, BANKINDIA, IOB, UCOBANK, CENTRALBK, MAHABANK for
      minimum public shareholding; IDBI's strategic sale) → share-issue-neutral own median if large (GODREJPROP /
      RBLBANK method); state the government stake (Jun-2026) and any MPS deadline as disclosed.

   5. SBI ITSELF (how this report applies it). data/raw/SBIN/screener.json is the STANDALONE fetch (the bank the street
      values); the consolidated copy is research/screener-consolidated.json. SBI's price contains its listed
      subsidiaries, so its own history is a CORE-BANK forward P/B: (price − 80% of SBI's share of SBI Life, SBI Card and
      SBI MF at market) ÷ next-but-one March standalone book, share-issue-neutral for the Jul-2025 QIP. Median since
      Apr-2021 0.97x × (1 + 3.8%) → 1.0x on Sep-28E book, plus the three listed subsidiaries at our targets / market
      less 20% (SBIN.sotp.js carries the SOTP into the engine as an implied multiple).
   ================================================================================================================== */
// State Bank of India initiation: shared context for Part B (research.js, part2-6). Loads the research JSONs and the
// built model, and computes the valuation once: the core-bank forward P/B history (price less the listed subsidiaries
// at market after a 20% holding discount, share-issue-neutral for the Jul-2025 QIP), the PSU set's move
// (SBIN.psuset.js), the bank multiple, and the sum of the parts carried into the engine by SBIN.sotp.js.
const fs = require('fs');
const path = require('path');
const { forwardMedianPb } = require('./valuation-blend');
const { buyBelow: buyAt, sellAbove: sellAt, ratingFor, ruleText } = require('../../src/ratings');
const PS = require('./SBIN.psuset');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SBIN', 'research');
const rd = f => JSON.parse(fs.readFileSync(path.join(RD, f), 'utf8'));
const C = rd('company.json'), D = fs.existsSync(path.join(RD, 'deep.json')) ? rd('deep.json') : { street: { brokers: [] } };
const SG = fs.existsSync(path.join(RD, 'segments.json')) ? rd('segments.json') : {};
const jm = f => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const M = jm('data/models/SBIN.json'), S = jm('data/raw/SBIN/screener.json');
const F = M.forecast.F, V = M.forecast.dcf, A = M.annual, AS = M.forecast.assumptions, SC = M.forecast.scenarios, fin = M.fin;
const ASOF = '2026-09-30', ASOF_TXT = '30-Sep-2026';
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const n2 = v => (Math.round(v * 100) / 100).toFixed(2);
const pc = v => `${v >= 0 ? '+' : '−'}${Math.abs(Math.round(v))}%`;
const pc1 = v => `${v >= 0 ? '+' : '−'}${Math.abs(v).toFixed(1)}%`;
const SRC = 'SBI results press releases and broker result notes (FY22-FY26, Q1FY27), Screener.in (standalone), GAM Research';
const fi = l => fin.labels.indexOf(l);
const b = A.labels.length - 1; // FY26
const Q1 = C.q1fy27, G27 = C.fy27Guidance, K = C.quarterlyKpis, AK = C.annualKpis, QIP = C.qip, SUB = C.subsidiaries;
const closes = jm(`data/market/closes/${ASOF}.json`).closes;
const price = M.price.last, shares = F.shares, mcap = price * shares;
const BM = V.blend.methods, mv = key => BM.find(m => m.key === key);

// ---- Subsidiaries: listed values at each date (history) and at the target (SOTP) ---------------------------------
const HOLD = 20; // holding discount, % (Motilal Oswal 20%; PL ~15%; PLAYBOOK §7c "market less 20%" for listed stakes)
const pxSeries = sym => jm(`data/raw/${sym}/screener.json`).charts.price.Price.filter(([d, v]) => v > 0 && d <= ASOF);
const at = (ser, d) => { let v = null; for (const [x, p] of ser) { if (x <= d) v = p; else break; } return v; };
const LIFE = pxSeries('SBILIFE'), CARD = pxSeries('SBICARD'), AMC = pxSeries('HDFCAMC');
const lifeSh = jm('data/models/SBILIFE.json').forecast.F.shares, cardSh = jm('data/models/SBICARD.json').forecast.F.shares;
const mfSh = SUB.mf.shares, mfClose = closes.SBIFUNDS, amcClose = closes.HDFCAMC;
// SBI MF was unlisted until 21-Jul-2026: its value at past dates = its 30-Sep-2026 market value moved with HDFC AMC's
// share price (largest listed AMC; our proxy, flagged). SBI's stake 61.88% before the pre-IPO sale (10-Jul-2026).
const subsGross = d => {
  const life = SUB.life.stake / 100 * lifeSh * (d >= ASOF ? closes.SBILIFE : at(LIFE, d));
  const card = SUB.card.stake / 100 * cardSh * (d >= ASOF ? closes.SBICARD : at(CARD, d));
  const mf = (d >= '2026-07-10' ? SUB.mf.stake : SUB.mf.stakePre) / 100 * mfSh * mfClose * (d >= ASOF ? 1 : at(AMC, d) / amcClose);
  return { life, card, mf, total: life + card + mf };
};
const sh0 = QIP.sharesBefore, sh1 = QIP.sharesAfter, QIPD = '2025-07-21', Q = QIP.amountCr;
const shOn = d => (d >= QIPD ? sh1 : sh0);

// ---- Core-bank forward P/B history: (price − listed subs after the holding discount) ÷ next-but-one March book ----
const fyOf = d => { const dt = new Date(d); return dt.getMonth() >= 3 ? dt.getFullYear() + 2 : dt.getFullYear() + 1; };
const lab = fy => `FY${String(fy).slice(2)}${fy >= 2027 ? 'E' : ''}`;
const bvOf = fy => fin.bvps[fi(lab(fy))];
const px = S.charts.price.Price.filter(([d, v]) => d >= '2016-04-01' && d <= ASOF && v > 0);
const coreMcap = (d, p) => p * shOn(d) - (1 - HOLD / 100) * subsGross(d).total;
const fwdCoreRaw = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 && d >= '2020-04-01' ? [d, coreMcap(d, p) / shOn(d) / bv] : null; }).filter(Boolean);
// Share-issue-neutral (17-Dec rule): before the QIP add the ₹25,000 cr to market value, and to book while the forward
// book (FY25 and earlier) does not yet contain it; books from FY26 are per post-QIP share.
const fwdCore = px.map(([d, p]) => { const fy = fyOf(d), bv = bvOf(fy); if (!(bv > 0) || d < '2020-04-01') return null; const cm = coreMcap(d, p);
  if (d >= QIPD) return [d, cm / sh1 / bv]; return [d, (cm + Q) / (fy < 2026 ? bv * sh0 + Q : bv * sh1)]; }).filter(Boolean);
const fwdTotal = px.map(([d, p]) => { const bv = bvOf(fyOf(d)); return bv > 0 ? [d, p / bv] : null; }).filter(Boolean);
const med = PS.med;
const stat = (s, from, to = '9999') => { const v = s.filter(x => x[0] >= from && x[0] <= to).map(x => x[1]).sort((a, c) => a - c); return { med: med(v), p25: v[Math.floor(v.length * 0.25)], p75: v[Math.floor(v.length * 0.75)], min: v[0], max: v.at(-1), n: v.length }; };
const CORE21 = stat(fwdCore, PS.FROM), CORE21raw = stat(fwdCoreRaw, PS.FROM), CORE5 = stat(fwdCore, PS.FROM5), TOT21 = stat(fwdTotal, PS.FROM);
const fmPb = forwardMedianPb('SBIN', M);
const subsNow = subsGross(ASOF), subsNowPs = subsNow.total / shares, coreNowPs = price - (1 - HOLD / 100) * subsNowPs;
const fwdCoreNow = coreNowPs / F.bvps[1], fwdTotalNow = price / F.bvps[1], trailPbNow = price / A.bvps[b];

// ---- The PSU set (note at the top of this file): P/B move excluding SBI itself, and sensitivities ----------------
const SET = PS.setMove('SBIN'), SET5 = PS.setMove('SBIN', { five: true });
const LARGE = PS.setMove('SBIN', { syms: PS.LARGE }), ALLPSU = PS.setMove('SBIN', { syms: PS.MEMBERS });
const own = PS.bank('SBIN');
const shortName = s => ({ SBIN: 'SBI', BANKBARODA: 'Bank of Baroda', PNB: 'Punjab National', CANBK: 'Canara Bank', UNIONBANK: 'Union Bank', INDIANB: 'Indian Bank', BANKINDIA: 'Bank of India', CENTRALBK: 'Central Bank', IOB: 'Indian Overseas', UCOBANK: 'UCO Bank', MAHABANK: 'Bank of Maharashtra', IDBI: 'IDBI Bank', 'J&KBANK': 'J&K Bank', HDFCBANK: 'HDFC Bank', ICICIBANK: 'ICICI Bank', AXISBANK: 'Axis Bank', KOTAKBANK: 'Kotak Mahindra' }[s] || s);

// ---- Bank multiple: own core forward P/B median since Apr-2021 (share-issue-neutral) × set move; bull = upper
// quartile × move; bear = median, no move. Rounded to 0.05x (PLAYBOOK §7c).
const r05 = v => Math.round(v * 20) / 20;
const bankMult = { base: r05(CORE21.med * (1 + SET.move / 100)), bull: r05(CORE21.p75 * (1 + SET.move / 100)), bear: r05(CORE21.med) };

// ---- Sum of the parts at the 12-month target (Sep-28E bank book; subsidiaries at our published targets) ----------
const lifeM = jm('data/models/SBILIFE.json').forecast, cardM = jm('data/models/SBICARD.json').forecast;
const subTp = { life: { base: lifeM.dcf.tp, bull: lifeM.scenarios.bull.tp, bear: lifeM.scenarios.bear.tp }, card: { base: cardM.dcf.tp, bull: cardM.scenarios.bull.tp, bear: cardM.scenarios.bear.tp } };
const sep28 = a => (a[1] + a[2]) / 2;
const bvCase = k => (k === 'base' ? F.bvps : SC[k].bvps);
function sotp(k) {
  const bv28 = sep28(bvCase(k));
  const parts = [
    { key: 'bank', name: 'SBI standalone bank', method: `P/B ${n2(bankMult[k])}x Sep-28E book`, value: bankMult[k] * bv28 * shares },
    { key: 'life', name: `SBI Life (${SUB.life.stake}%)`, method: `GAM target ₹${n0(subTp.life[k])}`, value: SUB.life.stake / 100 * lifeSh * subTp.life[k] },
    { key: 'card', name: `SBI Card (${SUB.card.stake}%)`, method: `GAM target ₹${n0(subTp.card[k])}`, value: SUB.card.stake / 100 * cardSh * subTp.card[k] },
    { key: 'mf', name: `SBI Funds Management (${SUB.mf.stake}%)`, method: `Market, ₹${n1(mfClose)} (30-Sep)`, value: SUB.mf.stake / 100 * mfSh * mfClose },
  ];
  const subsG = parts.slice(1).reduce((s, p) => s + p.value, 0), disc = subsG * HOLD / 100;
  parts.forEach(p => (p.perShare = p.value / shares));
  const equity = parts[0].value + subsG - disc, perShare = equity / shares;
  return { k, bv28, parts, subsG, subsGPs: subsG / shares, disc, discPs: disc / shares, equity, perShare, implied: perShare / bv28, bankPs: parts[0].perShare, subsNetPs: (subsG - disc) / shares };
}
const SOTP = { base: sotp('base'), bull: sotp('bull'), bear: sotp('bear') };
const SB = SOTP.base, part = key => SB.parts.find(p => p.key === key);
// Inside the bank multiple, as in its history (not added separately): SBI General, SBI Caps, DFHI, pension, Yes Bank 10.78%,
// UTI AMC 10%. Street value of these, for the sensitivity row: Yes Bank and UTI at the 30-Sep close, General and Caps per broker.
const yesM = jm('data/models/YESBANK.json').forecast.F.shares, utiM = jm('data/models/UTIAMC.json').forecast.F.shares;
const otherStreetPs = (SUB.yes.stake / 100 * yesM * closes.YESBANK + SUB.uti.stake / 100 * utiM * closes.UTIAMC) / shares + (SUB.general.streetPs.MOSL + SUB.general.streetPs.PL) / 2 + SUB.caps.streetPs.PL;
const sensRows = [
  ['Rule as written (no QIP adjustment)', CORE21raw.med * (1 + SET.move / 100)],
  ['Five-year window (since 30-Sep-2021)', CORE5.med * (1 + SET5.move / 100)],
  ['Large four private banks as the set', CORE21.med * (1 + LARGE.move / 100)],
  ['All twelve other PSU banks (no exclusions)', CORE21.med * (1 + ALLPSU.move / 100)],
  ['No sector factor', CORE21.med],
].map(([k, m]) => [k, m, (m * SB.bv28 * shares + SB.subsG - SB.disc) / shares]);
const sotpWith = (o = {}) => { const h = o.hold ?? HOLD, sg = SB.subsG; return SB.bankPs + (sg * (1 - h / 100)) / shares + (o.others || 0); };
const sensSotp = [['Holding discount 15% (PL)', sotpWith({ hold: 15 })], ['No holding discount', sotpWith({ hold: 0 })], ['Holding discount 30%', sotpWith({ hold: 30 })], ['Add SBI General, Caps, Yes Bank, UTI at street value', sotpWith({ others: otherStreetPs })]];

// Rating from the house rule (never typed)
const rating = ratingFor(V.upside);
const buyBelow = Math.round(buyAt(V.tp) / 5) * 5, sellAbove = Math.round(sellAt(V.tp) / 5) * 5;
const ST = D.street.brokers || [], tps = ST.filter(s => s.tp).map(s => s.tp), tpMed = tps.length ? med(tps) : null, tpHi = tps.length ? Math.max(...tps) : null, tpLo = tps.length ? Math.min(...tps) : null;
const ctiCo = i => fin.opex[i] / (fin.nii[i] + fin.otherIncome[i]) * 100;

module.exports = { ROOT, RD, C, D, SG, M, S, F, V, A, AS, SC, fin, fi, ASOF, ASOF_TXT, n0, n1, n2, pc, pc1, SRC, b, Q1, G27, K, AK, QIP, SUB, PS, closes,
  price, shares, mcap, mv, HOLD, subsGross, subsNow, subsNowPs, coreNowPs, fwdCore, fwdCoreRaw, fwdTotal, CORE21, CORE21raw, CORE5, TOT21, fmPb, fwdCoreNow, fwdTotalNow, trailPbNow,
  SET, SET5, LARGE, ALLPSU, own, shortName, bankMult, subTp, SOTP, SB, part, otherStreetPs, sensRows, sensSotp, rating, ruleText, buyBelow, sellAbove, ST, tps, tpMed, tpHi, tpLo, ctiCo, mfClose, lifeSh, cardSh, mfSh };

if (require.main === module) console.log({ CORE21, CORE21raw, CORE5, TOT21, fmPb: fmPb.median, set: SET.move, setSyms: SET.syms, set5: SET5.move, large: LARGE.move, allpsu: ALLPSU.move, bankMult,
  sotp: Object.fromEntries(Object.entries(SOTP).map(([k, s]) => [k, { ps: n1(s.perShare), bank: n1(s.bankPs), subsNet: n1(s.subsNetPs), implied: s.implied.toFixed(4), bv28: n1(s.bv28) }])),
  fwdCoreNow, fwdTotalNow, trailPbNow, subsNowPs, coreNowPs, tp: V.tp, upside: V.upside, rating, tpMed, otherStreetPs, sens: sensRows.map(r => [r[0], r[1].toFixed(2), Math.round(r[2])]), sensSotp: sensSotp.map(r => [r[0], Math.round(r[1])]) });
