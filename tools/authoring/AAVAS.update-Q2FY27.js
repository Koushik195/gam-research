// Aavas Financiers Q2FY27 results update, dated 27-Oct-2026. The board approved the results on Monday 26-Oct-2026 (meeting
// ended 16:47 IST, after market hours; investor presentation filed the same day) and the earnings call was held that evening at
// 18:30 IST. Tuesday 27-Oct-2026 is the next trading day; close ₹1,137.50 (NSE bhavcopy, ClsPric). No exchange-close file for
// 27-Oct holds AAVAS, so the engine's price is an older weekly point and price and upside here use CLOSE.
// Standalone basis (Aavas has no subsidiaries), as the initiation. Writes data/raw/AAVAS/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/AAVAS.json; the old (initiation) figures from the
// frozen initiation model public/frozen/AAVAS.json and history.json.
// Usage: node src/model.js AAVAS && node tools/authoring/AAVAS.update-Q2FY27.js && node src/model.js AAVAS
// tools/authoring/AAVAS.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'AAVAS';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 1137.5, PREV_CLOSE = 1126.1; // 27-Oct and 26-Oct-2026 closes, NSE bhavcopy (ClsPric)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`; // prose: signed, true minus
const rel = v => `${Math.abs(r1(v)).toFixed(1)}% ${v < 0 ? 'below' : 'above'}`;
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  deck: { t: 'Aavas Financiers Q2FY27 / H1FY27 unaudited results and investor presentation, board meeting 26-Oct-2026 (ended 16:47 IST), filed with BSE/NSE the same day: executive summary p4, AUM and disbursements p17, mix p18-19, yield and spread p20, cost and returns p21, asset quality p23, borrowings and ratings p25, liquidity p26, P&L p28, balance sheet p29, ECL stages p30', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1736e0d5-f8f2-4f0f-bd7b-5289e34aefae.pdf' },
  call: { t: 'Aavas Financiers Q2FY27 earnings call, 26-Oct-2026 18:30 IST (audio on the company website the same day; transcript filed with BSE/NSE later)', url: 'https://www.aavas.in/uploads/pdf/aavasfinancialcall26octcompressed-58321465.mp3' },
  q1: { t: 'Aavas Financiers Q1FY27 investor presentation and earnings call, 21-Jul-2026 (Jun-26 comparatives: borrowings, ECL stages, branches, employees; FY27 guidance of 17-18% AUM and 22-23% disbursement growth)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=de5c9a5d-ee9f-4b4d-985b-ec225c2d453f.pdf' },
  pl: { t: 'Prabhudas Lilladher (PL), Aavas Financiers Q2FY27 result update, 27-Oct-2026: PL\'s own Q2FY27 estimates (PAT ₹173.4 cr, PPOP ₹235.8 cr, net revenue ₹424.2 cr, provisions ₹12.0 cr, AUM ₹24,750 cr), used here as the consensus; no pre-results poll for the quarter was published', url: 'https://plindia.com/ResReport/AAVAS-27-10-26-PL.pdf' },
  news: { t: 'Trade Brains, "Aavas Financiers Q2: net profit up 10.7% YoY to ₹181.52 Cr on total income of ₹736.77 Cr", 27-Oct-2026 13:48 IST (results-day coverage)', url: 'https://tradebrains.in/indian-markets/aavas-financiers-q2-net-profit-up-107-yoy-to-18152-cr-on-total-income-of-73677-cr-12757007' },
  nse: { t: 'NSE bhavcopy (CM, ClsPric): AAVAS closes 26-Oct-2026 ₹1,126.10 (before the results) and 27-Oct-2026 ₹1,137.50', url: 'https://www.nseindia.com/all-reports' },
};

// Quarter lines in ₹ cr from the company P&L (p28, ₹ mn ÷ 10), on the initiation's definitions: interest income = interest on
// loans (incl. processing fees) + interest on fixed deposits; fees = non-interest income + upfront income on fresh assignment −
// reversal on earlier assignments (net assignment gains). Interest income + fees = Screener revenue (₹736.8 cr in Q2).
// Opex is the company's (incl. depreciation); the engine's Screener basis runs ~₹1-2 cr a quarter higher.
const mk = o => { o.nii = o.ii - o.ie; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex; o.pbt = o.ppop - o.prov; return o; };
const q2fy26 = mk({ aum: 21356.6, open: 20740, ii: 577.29 + 30.93, ie: 278.47, fee: 33.72 + 70.11 - 44.59, opex: 169.80, prov: 7.96, pat: 163.93, eps: 20.6, disb: 1559.9, gnpa: 1.24, nnpa: 0.85 });
const q1 = mk({ aum: 23930.6, open: 23451.7, ii: 633.51 + 29.87, ie: 295.21, fee: 33.10 + 59.52 - 46.91, opex: 180.99, prov: 12.80, pat: 171.27, eps: 21.5, disb: 1613.9, gnpa: 1.11, nnpa: 0.71 });
const act = mk({ aum: 24801.1, open: 23930.6, ii: 650.19 + 29.12, ie: 305.96, fee: 36.37 + 70.48 - 49.39, opex: 181.77, prov: 13.44, pat: 181.52, eps: 22.8, disb: 1891.1, gnpa: 1.11, nnpa: 0.70 });
for (const o of [q2fy26, q1, act]) o.avg = (o.open + o.aum) / 2;
// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter. AUM path: Q1
// actual compounding evenly to the initiation's FY27E AUM (₹27,556 cr, +17.5%). Tax 22.2%. EPS on 7.928 cr shares.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest'); est.fee = est.avg * ratio('feeIncome');
est.opex = est.avg * ratio('opex'); est.prov = est.avg * ratio('provisions'); mk(est);
est.pat = est.pbt * (1 - 0.222); est.eps = est.pat / 7.928;
const pl = { aum: 24750.2, nti: 424.2, ppop: 235.8, prov: 12.0, pbt: 223.8, pat: 173.4 }; // PL's Q2FY27E (₹ mn ÷ 10)
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100, cc = o => o.prov * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: pl.aum, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, ann. (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Fees & net assignment gains (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Net total income (₹ cr)', a: act.nti, e: est.nti, c: pl.nti, y: q2fy26.nti, q: q1.nti, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Cost-to-income (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: pl.ppop, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: pl.prov, y: q2fy26.prov, q: q1.prov, f: 'n0', lowerBetter: true },
    { k: 'Credit cost, % avg. AUM (ann.)', a: cc(act), e: cc(est), c: null, y: cc(q2fy26), q: cc(q1), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: pl.pbt, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
    { k: 'Net Stage 3 (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `Standalone (Aavas has no subsidiaries). GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+17.5%), with FY27E interest income ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100).toFixed(2)}%, fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and provisions ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average AUM, tax 22.2%. Ratios are on AUM, which includes ~22% of loans assigned or co-lent off the balance sheet. Fees = non-interest income + upfront assignment income − reversals on earlier assignments. Opex as reported (incl. depreciation). Consensus = PL's own Q2 estimates (27-Oct-2026 note; net revenue on PL's basis); no pre-results poll was published. EPS as reported (diluted, one decimal).`,
  src: [SRC.deck, SRC.q1, SRC.pl],
};

const bor = { q2: 21590, q1: 20710, q2fy26: 18690 }; // total borrowings incl. direct assignment, ₹ cr (p25: ₹215.9 / 207.1 / 186.9 bn)
const nw = { q2: 5398.5, q1: 5220.0 }; // net worth, ₹ cr (p29; Q1FY27 presentation)
const ops = {
  verticalsHead: 'Growth and balance sheet', geosHead: 'Income and costs', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`AUM (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)],
    [`Disbursements, Q2 (₹${n0(act.disb)} cr)`, pc(act.disb, q1.disb), pc(act.disb, q2fy26.disb)],
    ['Disbursements, H1 (₹3,506 cr)', null, pc(3505.6, 2705.3)],
    [`Borrowings incl. assignment (₹${n0(bor.q2)} cr)`, pc(bor.q2, bor.q1), pc(bor.q2, bor.q2fy26)],
    [`Net worth (₹${n0(nw.q2)} cr)`, pc(nw.q2, nw.q1), 15.4],
  ],
  geos: [
    ['Net interest income', pc(act.nii, q1.nii), pc(act.nii, q2fy26.nii)],
    ['Fees & net assignment gains', pc(act.fee, q1.fee), pc(act.fee, q2fy26.fee)],
    ['Net total income', pc(act.nti, q1.nti), pc(act.nti, q2fy26.nti)],
    ['Operating expenses', pc(act.opex, q1.opex), pc(act.opex, q2fy26.opex)],
    ['Pre-provision operating profit', pc(act.ppop, q1.ppop), pc(act.ppop, q2fy26.ppop)],
    ['PAT', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
  ],
  kpis: [
    ['Yield / cost of borrowing / spread (%)', '12.66 / 7.64 / 5.02', '12.70 / 7.64 / 5.06', 'Spread guided above 5%; ₹1,679 cr raised at 7.66% in Q2; no PLR change yet after the October repo hike'],
    ['Gross / net Stage 3 (%)', '1.11 / 0.70', '1.11 / 0.71', 'Sep-25: 1.24 / 0.85; Stage 3 cover 36.8%'],
    ['Stage 2 (% of loans) / 1+ DPD (%)', '1.43 / 3.81', '1.44 / 3.76', 'Mar-26: 1.28 / 3.17; Sep-25: 1.53 / 3.99'],
    ['Credit cost, annualised (bp of avg. AUM)', `${Math.round(cc(act) * 100)}`, `${Math.round(cc(q1) * 100)}`, 'Company: 24bp in H1 on its basis; guide below 25bp'],
    ['Cost-to-income (%) / opex to AUM (%)', `${ci(act).toFixed(1)} / ${(act.opex * 4 / act.avg * 100).toFixed(2)}`, `${ci(q1).toFixed(1)} / ${(q1.opex * 4 / q1.avg * 100).toFixed(2)}`, 'Medium-term aim: cost-to-income below 40%, opex to assets below 3%'],
    ['ROA / ROE, annualised (%)', '3.28 / 13.63', '3.19 / 13.34', 'Company basis (average total assets / net worth)'],
    ['Disbursement mix, H1: home / MSME / LAP (%)', '55 / 24 / 21', '58 / 30 / 12 (H1FY26)', 'Top-ups to existing customers (~5% of disbursements) and stricter HL tagging are booked as LAP'],
    ['AUM mix: home loans / MSME / LAP (%)', '63 / 23 / 14', '67 / 20 / 13 (Sep-25)', 'Target 65:35 home : non-home on AUM'],
    ['RO productivity (files a month)', '1.2', '1.1', 'September 1.3; aim 1.5 by Mar-27, then 2'],
    ['CRAR (%) / liquidity (₹ cr)', '43.77 / 1,956', '44.66 / 1,880', 'Liquidity = cash and unavailed CC limits; plus ₹300 cr of undrawn sanctions'],
    ['Branches / employees', '443 / 7,549', '440 / 7,706', '21,500+ customers added in H1; AUM: Rajasthan 33%, Maharashtra 19%'],
  ],
  src: [SRC.deck, SRC.call, SRC.q1],
};

// Verbatim from the 26-Oct-2026 call (speaker attribution from the transcript's turn order).
const quotes = [
  ['Manu Singh, MD & CEO', 'Following the 25-bps repo rate increase announced by the RBI earlier this month, we expect our cost of borrowing to increase. However, we are confident of maintaining spreads above 5%.'],
  ['Manu Singh, MD & CEO', 'No, not currently. We are examining it, and as and when we feel the need of a PLR change, we will make it happen.'],
  ['Ghanshyam Gupta, Interim CFO', 'We have optimum mix of various benchmarks of interest rates such as around 30% of borrowings linked to Repo and balance borrowings are linked to other benchmarks like MCLR and Fixed Rated Instruments.'],
  ['Manu Singh, MD & CEO', 'The trajectory at Q1-Q2, and as we look at October today, is in the right direction. Hence, our commitment of growing disbursements upwards of 20% stands.'],
  ['Manu Singh, MD & CEO', 'From what we see on our exposures, and we have a very keen eye and ear to the ground on these, all my lead indicators are actually getting better, as the months are progressing.'],
  ['Manu Singh, MD & CEO', 'Roughly about 50% of what one stands to lose mathematically because of the regulation coming in from 1st of April next year, we are very confident of pulling that through by making sure that our attachment percentages come in line with what competition is.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

const bp = a => a.map(v => Math.round(v * 1000) / 10);
const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    // rates shown in basis points: the page prints drivers to one decimal
    ['Interest income / avg. AUM (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds, avg. borrowings (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Fees / avg. AUM (bp)', bp(F0.feePct), bp(F.feePct)],
    ['Opex / avg. AUM (bp)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost, avg. AUM (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const vs = (act.pat / est.pat - 1) * 100, vsPl = (act.pat / pl.pat - 1) * 100, dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 7 / 12; // book at Oct-27E, one year forward
const watch = 1.65 * pb.metric; // the post-watch multiple the initiation said it would underwrite
const h1Pat = q1.pat + act.pat, patGr27 = (F.patAttrib[0] / 654.9 - 1) * 100; // FY26 PAT ₹654.9 cr (company)
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `In line, with better costs; growth guide trimmed to 16-17%. Estimates broadly unchanged, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `In line: PAT ₹${act.pat.toFixed(1)} cr was ${rel(vs)} our ₹${est.pat.toFixed(1)} cr path and ${rel(vsPl)} PL's ₹${pl.pat} cr estimate (no pre-results poll was published). Lower opex offset slightly slower AUM growth and a higher credit cost. We change FY27-29E EPS by ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${CLOSE.toFixed(2)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, ${sp(pc(act.aum, q2fy26.aum))} YoY and ${sp(pc(act.aum, q1.aum))} QoQ, ${rel(pc(act.aum, est.aum))} our path. Disbursements ₹${n0(act.disb)} cr, ${sp(pc(act.disb, q2fy26.disb))} (H1 +30%), on higher productivity (1.2 files per RO a month, 1.3 in September). But management trimmed FY27 AUM guidance to 16-17% (17-18% in July) and disbursement growth to "upwards of 20%" (22-23%), as repayments normalised to ~17% a year.`,
    `Margin and costs: NII ₹${n0(act.nii)} cr, ${sp(pc(act.nii, q2fy26.nii))} YoY; yield 12.66% (−4bp QoQ), cost of borrowing flat at 7.64%, spread 5.02%. Fees ₹${n0(act.fee)} cr (assignment income is Q4-weighted). Opex rose only ${sp(pc(act.opex, q2fy26.opex))} YoY, so cost-to-income fell to ${ci(act).toFixed(1)}% (Q1 ${ci(q1).toFixed(1)}%) and PPOP of ₹${n0(act.ppop)} cr (${sp(pc(act.ppop, q2fy26.ppop))} YoY) was ${rel(pc(act.ppop, est.ppop))} our path and ${rel(pc(act.ppop, pl.ppop))} PL's.`,
    `Asset quality steady: provisions ₹${act.prov.toFixed(1)} cr = ${Math.round(cc(act) * 100)} bp of AUM (our path ${Math.round(cc(est) * 100)} bp; guide below 25bp). Gross / net Stage 3 1.11% / 0.70% (Sep-25 1.24% / 0.85%), 1+ DPD 3.81% (+5bp QoQ, −18bp YoY), Stage 2 1.43% (Mar-26 1.28%). Management sees no stress from the weak monsoon in Rajasthan (33% of AUM) and Maharashtra (19%).`,
    `What changed: the October repo hike lifts funding cost before lending rates (no PLR rise yet), though management commits to a spread above 5%; IRDAI's insurance-distribution rules from April 2027 put ~4% of PBT at risk (half recoverable, says the CEO). We cut FY27E AUM growth to 16.5%, lower opex, pass the rate rise through in FY28-29E and trim fees: small EPS changes, target ₹${n0(prev.tp)} -> ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was a clean rural mortgage franchise in a bad patch (four senior exits, an NHB penalty, a rating watch), priced as if the patch were permanent. The new team's second quarter supports the franchise half: disbursements +21%, productivity up, cost-to-income down ~150bp QoQ, asset quality flat. Against our path, PPOP was ${rel(pc(act.ppop, est.ppop))}: opex ${rel(pc(act.opex, est.opex))} more than offset NII ${Math.abs(r1(pc(act.nii, est.nii))).toFixed(1)}% short (AUM ${Math.abs(r1(pc(act.aum, est.aum))).toFixed(1)}% short); provisions were ${rel(pc(act.prov, est.prov))}. The amber flags did not move: the deck shows the CARE and ICRA AA ratings without an update on the watch, and nothing new was disclosed on the NHB matter.`,
    `FY27E: AUM growth 17.5% -> 16.5% (middle of the new guide; H2 must add ~10%, as in H2FY26), opex 3.10% -> 3.00% of AUM (H1 ~3.0%, H2 ~8% higher for the new incentive plan and branches), funding cost 7.30% -> 7.35% (repo hike) and yield 11.05% -> 11.00% (no PLR rise yet), tax 22.5%; credit cost stays at 0.21%. FY28-29E: the rate rise passes through (yield +15bp, cost of funds +20bp / +15bp: roughly spread-neutral on loans), opex 2.92% / 2.85% and fees 5bp lower for the insurance rules. EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}; FY27E PAT ₹${n0(F.patAttrib[0])} cr (${sp(patGr27)}; H1 ₹${h1Pat.toFixed(1)} cr), ROE ${r1(F.roe[0])}%.`,
    `What would change our view: upward, AUM growth back towards 19-20% on 1.5 files per RO, the rating watch resolved and cost-to-income heading to 40%; downward, the spread slipping below 5% if lending rates lag funding costs, drought-related slippage in Rajasthan and Maharashtra, or the LAP and top-up surge (21% of H1 disbursements) seasoning badly. Nothing in the quarter changes the evidence behind the 1.95x P/B multiple, so method and multiple stay.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 15 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 15%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book, the street's method, set at initiation from Aavas's own one-year-forward P/B median since Apr-2021 (2.78x) × the housing-finance set's −29.4% move against its five-year medians. Sep-28E book per share moves from ₹${r1(mth0('pb').metric)} to ₹${r1(pb.metric)}. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the 27-Oct-2026 close of ₹${CLOSE.toFixed(2)}: ${rating}. The stock rose ${dayMove.toFixed(1)}% on the day after results (from ₹${PREV_CLOSE.toFixed(2)}) and is ${rel(sinceInit)} our initiation price (₹${prev.price}); it trades at ~${r1(CLOSE / fwdBook)}x one-year-forward book for a ~14% ROE. As at initiation, the cross-checks sit below the target (justified P/B ₹${Math.round(jpb.value)}, residual income ₹${Math.round(ri.value)}, P/E ₹${Math.round(pe.value)}) because ROE is close to our ${r1(V.ke)}% cost of equity; on the 1.65x post-watch multiple the initiation would underwrite, value is ₹${n0(watch)} (${sp((watch / CLOSE - 1) * 100)}), still a BUY.`,
    scen: [['Bear', SC.bear.tp, '1.45x: management churn and the NHB review slow AUM growth to 11.5-14%, yields 20bp lower, credit cost ~0.35-0.4%, long-run ROE 13%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.8x: AUM +18.5-21% on productivity, spread near 5%, opex and credit cost lower, long-run ROE 17%']],
  },
  risks: [
    'Funding cost before lending rates: ~30% of borrowings reprice with the repo rate and more follow via MCLR, while Aavas has not yet raised its PLR; large HFCs and banks pushing into near-prime loans could make a pass-through harder.',
    'Asset quality: a deficient monsoon in Rajasthan (33% of AUM) and Maharashtra (19%); Stage 2 up to 1.43% from 1.28% in March; LAP and top-ups were 21% of H1 disbursements and have not seasoned.',
    'Growth: guidance was cut a notch; H2 needs ~10% AUM growth with repayments at ~17% a year; the CFO and CRO are still interim.',
    'Fee income: IRDAI insurance-distribution rules from April 2027 put ~4% of PBT at risk; recovering half depends on higher attachment rates.',
    'Regulatory and governance: the rating watch and the NHB refinance matter are open; CVC (48.9%) controls the board and may sell down over time.',
  ],
  estimates,
  keyFinNote: 'Lender layout, standalone: Revenue = interest income plus fees and net assignment gains; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the Q2FY27 results and investor presentation (filed 26-Oct-2026 after market hours), the earnings call (26-Oct-2026 18:30 IST; quotes from the transcript filed later), results-day news, PL\'s result note of 27-Oct-2026 (its pre-results Q2 estimates only), and the 27-Oct-2026 NSE closing price. No pre-results consensus poll was published.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vs)}), vs PL ${sp(vsPl)}; NII est ${r1(est.nii)} act ${r1(act.nii)}; PPOP est ${r1(est.ppop)} act ${r1(act.ppop)}; opex est ${r1(est.opex)} act ${act.opex}; prov est ${r1(est.prov)} act ${act.prov}; AUM est ${Math.round(est.aum)}; EPS est ${est.eps.toFixed(2)}; EPS chg ${chgEps.map(r1).join('/')}; fwd P/B ${r1(CLOSE / fwdBook)}x; post-watch ${Math.round(watch)}`);
