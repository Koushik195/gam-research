// Federal Bank Q2FY27 results update (dated 19-Oct-2026, the trading day after the Friday 16-Oct-2026 results and call).
// Writes data/raw/FEDERALBNK/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/FEDERALBNK.json; the old (initiation) estimates from public/frozen/FEDERALBNK.json
// (the 30-Sep-2026 model) and history.json. Usage: node src/model.js FEDERALBNK && node tools/authoring/FEDERALBNK.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'FEDERALBNK', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'FEDERALBNK.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'FEDERALBNK.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`FEDERALBNK model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.meta.asOf !== '2026-09-30') throw new Error('public/frozen/FEDERALBNK.json is not the 30-Sep-2026 initiation');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, O = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 19-Oct-2026 close). Results, press release and presentation were filed on 16-Oct-2026
// during market hours; the call was held the same afternoon (transcript posted on federal.bank.in).
const SRC = {
  pr: { t: 'Federal Bank Q2FY27 press release (16-Oct-2026), as carried by InvestmentGuruIndia / Motilal Oswal newswire', url: 'https://investmentguruindia.com/newsdetail/federal-bank-q2-profit-rises-45-10-to-record-rs-1-386-cr-gross-and-net-npa-at-decadal-lowstotal-business-crosses-rs6-lakh-crore-gross-advances-cross-rs3-lakh-crore-nii-up-26-casa-up-23-fee-income-at-all-time-high-up-32-roa-at-1-32-104677' },
  call: { t: 'Federal Bank Q2FY27 earnings call, 16-Oct-2026 (transcript on federal.bank.in)', url: 'https://www.federal.bank.in/documents/10180/0/Earnings+Call+Transcript_Q2FY27.pdf/527958cc-0d06-64e5-a169-bd1a69116f75?t=1792159944025' },
  nt: { t: 'NiftyTrader, 16-Oct-2026 14:43 IST (results detail: slippage ratio, credit cost, PCR, segment growth)', url: 'https://www.niftytrader.in/markets/federal-bank-q2-fy27-results-profit-nim-npa/' },
  mosl: { t: 'Motilal Oswal Q2FY27 result note, 16-Oct-2026 (beat vs its estimates, provisions ₹340 cr, slippages ₹426 cr; BUY ₹385)', url: 'https://investmentguruindia.com/newsdetail/buy-federal-bank-ltd-for-the-target-rs-385-by-motilal-oswal-financial-services-ltd396097' },
  bt: { t: 'Business Today, 19-Oct-2026 12:16 IST (share move; Axis Securities, JM Financial, Anand Rathi targets)', url: 'https://www.businesstoday.in/markets/stocks/story/federal-bank-shares-rise-as-npas-hit-decadal-low-brokerages-on-price-targets-562396-2026-10-19' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing price (19-Oct-2026 ₹348.85)', url: 'https://www.screener.in/company/FEDERALBNK/consolidated/' },
};

// GAM's Q2 estimate (consolidated, the model's basis) = the initiation's FY27E (30-Sep model) less Q1FY27 actuals
// (Screener consolidated), the remaining three quarters split in proportion to average advances on the initiation's
// loan path (Mar-26 ₹2,77,381 cr compounding evenly to the FY27E Mar-27 ₹3,21,762 cr: +3.8% a quarter).
// Opex and provisions are combined because the consolidated Q1 split is not published (Screener 'Expenses').
// PAT at the initiation's FY27E PAT/PBT ratio.
const m26 = 277381, mar = O.aum[0], q = (mar / m26) ** 0.25;
const ends = [0, 1, 2, 3, 4].map(i => m26 * q ** i), avg = [1, 2, 3].map(i => (ends[i] + ends[i + 1]) / 2), sh2 = avg[0] / (avg[0] + avg[1] + avg[2]);
const q1 = { ii: 7862, ie: 4538, oi: 1082, cost: 2665, pbt: 1741, pat: 1302, eps: 5.09 };
q1.nii = q1.ii - q1.ie;
const est = { ii: (O.interestIncome[0] - q1.ii) * sh2, ie: (O.interest[0] - q1.ie) * sh2, oi: (O.otherIncome[0] - q1.oi) * sh2, cost: (O.opex[0] + O.provisions[0] - q1.cost) * sh2 };
est.nii = est.ii - est.ie; est.pbt = est.nii + est.oi - est.cost; est.pat = est.pbt * O.pat[0] / O.pbt[0]; est.eps = est.pat / sh;
const act = { ii: 8383, ie: 4783, oi: 1521, cost: 2998, pbt: 2122, pat: 1568, eps: 6.06 }; act.nii = act.ii - act.ie;
const y = { ii: 7216, ie: 4429, oi: 1105, cost: 2519, pbt: 1373, pat: 1023, eps: 4.03 }; y.nii = y.ii - y.ie;
// Standalone (bank) lines as reported; Q1FY27 and Q2FY26 derived from the reported QoQ / YoY changes where the
// press release gives only the change (stated in the note). Provisions: Motilal Oswal (₹3.4bn, +8% QoQ, −6% YoY).
const sa = { nii: 3153.4, oi: 1490.44, fee: 1167.71, op: 2225.37, prov: 340, pat: 1386.09, nim: 3.32, ci: 52.08, gnpa: 1.32, nnpa: 0.17, cc: 0.31, adv: 301688, dep: 342694, casa: 32.04, roa: 1.32 };
const saq = { nii: 3153.4 / 1.07, oi: 1048, fee: 957, op: 2225.37 / 1.1729, prov: 340 / 1.08, pat: 1386.09 / 1.1777, nim: 3.33, ci: 52.5, gnpa: 1.52, nnpa: 0.18, cc: 0.41, adv: 301688 / 1.0727, dep: 342694 / 1.07, casa: 32.23, roa: 1.22 };
const say = { nii: 2495.24, oi: 1490.44 / 1.3773, fee: 1167.71 / 1.3186, op: 2225.37 / 1.3535, prov: 340 / 0.94, pat: 955.26, nim: 3.06, ci: 54.04, gnpa: 1.83, nnpa: 0.48, cc: 0.50, adv: 301688 / 1.2166, dep: 342694 / 1.1861, casa: 31.01, roa: 1.09 };
const moslPat = 1386.09 / 1.10, moslOi = 1490.44 / 1.27;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Consolidated: net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: y.nii, q: q1.nii, f: 'n0' },
    { k: 'Consolidated: other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: `Consolidated: opex + provisions (₹ cr; GAM ${n0(est.cost)})`, a: act.cost, e: null, c: null, y: y.cost, q: q1.cost, f: 'n0' },
    { k: 'Consolidated: PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Consolidated: PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'Consolidated: EPS (₹, quarterly)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
    { k: 'Bank: net interest income (₹ cr)', a: sa.nii, e: null, c: null, y: say.nii, q: saq.nii, f: 'n0', note: 'MOSL: in line' },
    { k: 'Bank: other income (₹ cr)', a: sa.oi, e: null, c: moslOi, y: say.oi, q: saq.oi, f: 'n0' },
    { k: 'Bank: operating profit (₹ cr)', a: sa.op, e: null, c: sa.op / 1.08, y: say.op, q: saq.op, f: 'n0' },
    { k: 'Bank: provisions (₹ cr)', a: sa.prov, e: null, c: null, y: say.prov, q: saq.prov, f: 'n0' },
    { k: 'Bank: PAT (₹ cr)', a: sa.pat, e: null, c: moslPat, y: say.pat, q: saq.pat, f: 'n0' },
    { k: 'Bank: gross advances (₹ cr)', a: sa.adv, e: null, c: null, y: say.adv, q: saq.adv, f: 'n0' },
    { k: 'Bank: NIM, reported (%)', a: sa.nim, e: null, c: 3.18, y: say.nim, q: saq.nim, f: 'n2', bp: true },
    { k: 'Bank: credit cost, company (%)', a: sa.cc, e: null, c: null, y: say.cc, q: saq.cc, f: 'n2', bp: true },
    { k: 'Bank: gross NPA (%)', a: sa.gnpa, e: null, c: null, y: say.gnpa, q: saq.gnpa, f: 'n2', bp: true },
    { k: 'Bank: net NPA (%)', a: sa.nnpa, e: null, c: null, y: say.nnpa, q: saq.nnpa, f: 'n2', bp: true },
  ],
  note: `GAM est. (consolidated, the model's basis) = initiation FY27E less Q1FY27 actuals, the remaining three quarters split by average advances on the initiation's loan path (Q2 share ${r1(sh2 * 100)}%; +${r1((q - 1) * 100)}% a quarter to ₹${n0(mar)} cr at Mar-27); PAT at the initiation's PAT/PBT ratio. Opex + provisions is one line because the consolidated split is not published; our estimate is in the label (actual ${r1(pct(act.cost, est.cost))}% above, adverse, on faster growth and the ESOP charge). Consolidated = bank + Fedbank Financial Services (61%) + associates (Screener). Consensus = Motilal Oswal's pre-results estimates, implied from its stated variances (PAT +10%, other income +27%, operating profit +8%, NIM 3.18%); no published poll found. Bank Q1FY27 and Q2FY26 values for operating profit, provisions, gross advances and Q1 NII are derived from the reported QoQ/YoY changes. Q2 opex includes a one-time ₹32.7 cr (PAT ₹24.5 cr) charge from moving all ESOPs to fair-value accounting.`,
  src: [SRC.pr, SRC.call, SRC.mosl, SRC.scr],
};

// Operating metrics. The page's two tables are headed like TCS's (vertical / geography, QoQ / YoY): here loan and
// deposit segments with plain QoQ / YoY growth (%), labelled in the row.
const ops = {
  verticals: [
    ['Loans: gross advances', 7.3, 21.7], ['Loans: retail', null, 17.9], ['Loans: gold', 6.7, 37.1], ['Loans: LAP', null, 32.2], ['Loans: credit cards', null, 28.3],
    ['Loans: commercial banking', 7.0, 25.5], ['Loans: CV/CE', null, 21.7], ['Loans: corporate & institutional', null, 17.2], ['Loans: business banking', 7.5, 12.4],
  ],
  geos: [
    ['Deposits: total', 7.0, 18.6], ['Deposits: CASA', 6.4, 22.6], ['Deposits: current account', 14.0, 33.0], ['Deposits: savings', 4.0, 19.6],
    ['Deposits: NR (NRE + NRO)', 13.3, 26.6], ['Deposits: FCNR(B)', null, 239.1], ['Fee income', 22.0, 31.9], ['Operating profit', 17.3, 35.4],
  ],
  kpis: [
    ['NIM, reported (%)', '3.32', '3.33', '−1bp QoQ, +26bp YoY; FCNR(B) special-window deposits diluted margin (CEO)'],
    ['Cost of deposits (%)', '5.18', '5.21', '−3bp QoQ (−22bp in Q1): the easing has passed through'],
    ['CASA ratio (%)', '32.04', '32.23', '+103bp YoY; average CASA crossed ₹1 lakh cr'],
    ['Cost-to-income (%)', '52.1', '52.5', 'Incl. ₹32.7 cr ESOP fair-value charge; guidance ~52%'],
    ['Fee income / avg. assets (%)', '1.11', '–', 'All-time high; fees ₹1,168 cr (+22% QoQ, +32% YoY)'],
    ['Slippage ratio (%)', '0.59', '–', '0.94% a year earlier; slippages ₹426 cr (MOSL), −27% YoY'],
    ['PCR excl. / incl. technical w/o (%)', '86.8 / 94.5', '87.4', 'Restructured book ₹1,390 cr (0.46% of advances)'],
    ['CRAR / Tier I (%)', '16.84 / 15.76', '–', '+113bp / +139bp YoY; Blackstone warrant balance still to come'],
    ['RoA / RoE, annualised (%)', '1.32 / 13.57', '1.22', 'RoA guidance: +3-4bp a quarter on average'],
    ['Book value per share (₹)', '166.3', '–', '+17.5% YoY'],
    ['Average CD ratio / LCR (%)', '86.2 / 110-120', '–', 'Branches 1,662 (+12 in the quarter)'],
  ],
  src: [SRC.pr, SRC.call, SRC.nt, SRC.mosl],
};

const quotes = [
  ['KVS Manian, MD & CEO', 'A stronger liability franchise combined with disciplined asset growth is helping sustain our NIM trajectory, and we remain confident in its underlying resilience.', 'call'],
  ['KVS Manian, MD & CEO', 'Broadly, I would say for the year we gave a broad guidance that it will be 5-6 basis points per quarter improvement, and we had said that it will not be linear.', 'call'],
  ['KVS Manian, MD & CEO', 'We continue to maintain what we had guided: mid-teens as the growth-rate guidance.', 'call'],
  ['Venkatraman V, Executive Director', 'With the October rate increase, the externally benchmarked part of our loan book will reprice ahead of deposits ... We also expect competition for deposits to intensify once the liquidity situation normalizes.', 'call'],
  ['KVS Manian, MD & CEO', 'To some extent it is a good trading quarter. Whether we can assume that the same will repeat -- yes, it may not repeat.', 'call'],
  ['KVS Manian, MD & CEO', 'We have not seen any impact on our asset quality from the environment ... our microfinance book -- we have not pushed the pedal on that.', 'call'],
  ['KVS Manian, MD & CEO', 'Whatever we do, we must see it as accretive, and we are very disciplined about that.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = 30-Sep initiation model (public/frozen), new = this build. EPS on the model share count.
const ppop = X => X.nii.map((v, i) => v + X.otherIncome[i] - X.opex[i]);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Net interest income (₹ cr)', old: O.nii, neu: F.nii, f: 'n0' },
    { k: 'Operating profit / PPOP (₹ cr)', old: ppop(O), neu: ppop(F), f: 'n0' },
    { k: 'Provisions (₹ cr)', old: O.provisions, neu: F.provisions, f: 'n0' },
    { k: 'PAT (₹ cr)', old: O.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: O.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
    { k: 'Book value per share (₹)', old: O.bvps, neu: F.bvps, f: 'n0' },
  ],
  drivers: [
    ['Loan growth (%)', O.aumGrowth, F.aumGrowth],
    ['Yield on advances, our basis (%)', O.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', O.costOfFunds, F.costOfFunds],
    ['Credit cost (bp of loans)', O.creditCost.map(v => v * 100), F.creditCost.map(v => v * 100)],
    ['Other income (₹ \'000 cr)', O.otherIncome.map(v => v / 1000), F.otherIncome.map(v => v / 1000)],
    ['RoE (%)', O.roe.map(r1), F.roe.map(r1)],
  ],
};

const ups = F.pat.map((p, i) => pct(p, O.pat[i])), epsUp = `${Math.min(...ups).toFixed(0)}-${Math.max(...ups).toFixed(0)}%`;
const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'FEDERALBNK', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter on fees, trading and low credit cost; we raise EPS but the price has run ahead. SELL retained',
  verdict: `A clear beat: consolidated PAT ₹${n0(act.pat)} cr was ${r1(pct(act.pat, est.pat))}% above our path, on NII ${r1(pct(act.nii, est.nii))}% ahead (faster loan growth) and other income ${Math.round(pct(act.oi, est.oi))}% ahead, partly offset by higher opex and provisions combined (+${Math.round(pct(act.cost, est.cost))}%). We raise FY27-29E EPS by ${epsUp} and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), but at ₹${n0(M.price.last)} (+${r1(pct(M.price.last, prev.price))}% since initiation) the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Growth accelerated: gross advances +7.3% QoQ / +21.7% YoY to ₹${n0(sa.adv)} cr (gold +37%, LAP +32%, cards +28%, commercial banking +25%), deposits +18.6% YoY with CASA +22.6% and current accounts +33%. Management still guides "mid-teens", so H2 should slow.`,
    `Margins flat, not rising: bank NIM 3.32% (−1bp QoQ) as FCNR(B) special-window money diluted yields; bank NII +26% YoY; consolidated NII ${r1(pct(act.nii, est.nii))}% above our path, all from volume. Cost of deposits fell only 3bp; the October repo hike helps loan yields first (45% of the book is floating) but deposit competition is expected to rise.`,
    `The beat came from other income and credit: consolidated other income ₹${n0(act.oi)} cr (+38% YoY) on record fees (₹1,168 cr, +32%) and a strong trading quarter management says "may not repeat"; credit cost 0.31% (company), slippage ratio 0.59%, GNPA 1.32% / NNPA 0.17%, both decade lows. Opex ran ahead (cost-to-income 52.1%, ESOP charge ₹33 cr).`,
    `What changed: FY27E loan growth to 19% (was 16%), credit cost to 0.45% (was 0.55%), other income +₹0.5-0.55k cr a year, opex ratio +6-8bp, yield +5-10bp with the rate hike. EPS +${epsUp}; FY27E RoE 14.1%. Method and 1.4x Sep-28E P/B unchanged, so the target moves only ₹5; every post-results broker target (₹330-406) is above ours.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that Federal is executing well (CASA, fees, mix shift to medium-yield loans, clean book) but that the stock already priced a re-rating: at ₹317 it traded at ~1.5x our Sep-28E book against our 1.4x, with RoE stuck near 12-13%. Q2 strengthens the execution half: RoA 1.32% (+10bp QoQ), RoE 13.6%, record fees, decade-low NPAs.',
    `But the quality of the beat is mixed. Of the ₹${n0(act.pbt - est.pbt)} cr consolidated PBT beat versus our path, other income explains ₹${n0(act.oi - est.oi)} cr and NII ₹${n0(act.nii - est.nii)} cr, while opex and provisions together took back ₹${n0(act.cost - est.cost)} cr; part of the other income is trading gains the CEO does not expect to repeat; credit cost of 0.31% is well below the 50-60bp through-cycle guidance and will normalise with the ECL transition from FY28. NIM was flat: the 5-6bp-a-quarter expansion management guides has not shown up in H1. The rate hike is a modest positive for FY28 (we add ~5bp to yield, net of dearer deposits).`,
    `So we raise near-term earnings more than long-term value: FY27E PAT +${r1(ups[0])}% but FY29E +${r1(ups[2])}%, and Sep-28E book per share +${r1(pct(F.bvps[1] * 0.5 + F.bvps[2] * 0.5, O.bvps[1] * 0.5 + O.bvps[2] * 0.5))}%. Sustainable RoE of 14% is unchanged. Unconfirmed reports of an MFI/small-finance-bank acquisition (management: "nothing to discuss") are a risk to that RoE path and are not in our numbers.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult.toFixed(2)}x Sep-28E BVPS ₹${n0(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E BVPS ₹${n0(jpb.metric)}; Ke ${r1(V.ke)}%, ROE 14%, g 9%`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to ${V.sustainableRoe}%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: 1.4x P/B on Sep-28E book (own forward P/B median since 2021 lifted by the peer set's re-rating); the quarter changes earnings and book, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 19-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 3.2% on the day from ₹338. Post-results broker targets: JM Financial ₹330 (Reduce, 1.6x FY28E book), Motilal Oswal ₹385 (Buy, 1.9x FY28E ABV), Elara ₹385, Axis Securities ₹405, Anand Rathi ₹406 (1.7x + subsidiaries). All are above ours because the street capitalises Federal at 1.6-1.9x book against our 1.4x; our cross-checks (justified P/B, residual income, P/E) sit lower still at ₹${Math.round(Math.min(jpb.value, ri.value, pe.value))}-${Math.round(Math.max(jpb.value, ri.value, pe.value))}.`,
    scen: [['Bear', SC.bear.tp, '1.05x: MSME/MFI stress, credit cost ~0.9%, growth 12-15%, deposit costs +15bp'], ['Base', V.tp, `${pb.mult.toFixed(2)}x Sep-28E book`], ['Bull', SC.bull.tp, '1.55x: NIM expansion resumes, credit cost stays ~0.35-0.45%, growth ~20%, long-run ROE 15.5%']],
  },
  risks: [
    'Upside risk to our SELL: the street values Federal at 1.6-1.9x book; continued RoA gains of 3-4bp a quarter would push RoE toward 15% and justify more than our 1.4x.',
    'Margin: FCNR(B)-funded lending, gold-loan price competition from PSU banks and dearer deposits after the October hike could keep NIM flat instead of +5-6bp a quarter.',
    'Credit: credit cost of 0.31% is below through-cycle; inflation (CPI 5.5% in September), MSME and agri stress, and the ECL transition from FY28 (impact <2% of net worth).',
    'Acquisition: reports of an MFI/SFB deal; a large or dilutive acquisition would change capital, growth and risk.',
    'Other income: Q2 trading gains may reverse with higher bond yields (G-sec yields +40bp).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results, press release and earnings call, results-day news and broker notes, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`FEDERALBNK Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; est OI ${Math.round(est.oi)} vs ${act.oi}; est cost ${Math.round(est.cost)} vs ${act.cost}; PBT ${Math.round(est.pbt)} vs ${act.pbt}`);
