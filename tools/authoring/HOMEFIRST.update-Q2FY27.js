// Home First Finance Q2FY27 results update, dated 29-Oct-2026. The reviewed results and investor presentation were filed with
// BSE/NSE on Tuesday 27-Oct-2026; the earnings call was held on the evening of Wednesday 28-Oct-2026 (after the close), so the
// note is dated the trading day after the call (as UBL, RADICO and ABDL). Close ₹1,062.90 on 29-Oct-2026 (NSE bhavcopy,
// ClsPric). No exchange-close file for 29-Oct holds HOMEFIRST, so the engine's price is an older weekly point and price and
// upside here use CLOSE. Writes data/raw/HOMEFIRST/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/HOMEFIRST.json; the old (initiation) figures from the frozen initiation model
// public/frozen/HOMEFIRST.json and history.json.
// Usage: node src/model.js HOMEFIRST && node tools/authoring/HOMEFIRST.update-Q2FY27.js && node src/model.js HOMEFIRST
// tools/authoring/HOMEFIRST.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'HOMEFIRST';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 1062.9, PREV_CLOSE = 1014.4, RES_CLOSE = 1016.7; // 29-Oct, 28-Oct and 27-Oct-2026 closes, NSE bhavcopy (ClsPric)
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
const n2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const IR = 'https://homefirstindia.com/files/HomeFirstQ2FY27.mp3';
const SRC = {
  deck: { t: 'Home First Finance Q2FY27 investor presentation on the reviewed results for the quarter and half-year to 30-Sep-2026, filed with BSE/NSE 27-Oct-2026: P&L p42, ROE tree p43, ratios p44, balance sheet p45, AUM and disbursements p28, mix p29, spreads p30, asset quality p33, funding p34, assignment and co-lending p36, liquidity p37, ECL p40, state mix p13', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c80dce47-aa17-4ab5-bccf-0ef6fb28f70d.pdf' },
  call: { t: 'Home First Finance Q2FY27 earnings call, 28-Oct-2026 evening (audio posted on the company website the same day; transcript filed with BSE/NSE later)', url: IR },
  q1: { t: 'Home First Finance Q1FY27 investor presentation, 27-Jul-2026 (Jun-26 comparatives: balance sheet p32, AUM p27, ECL stages p39)', url: 'https://nsearchives.nseindia.com/corporate/HOMEFIRST_27072026175804_Investor_Presentation_-_Q1FY27.pdf' },
  cons: { t: 'multibagg.ai, "Home First Q2 profit preview", 27-Oct-2026: brokerages\' mean net-profit estimate ₹174 cr (range ₹164-222 cr; Antique, 360 ONE, Yes Securities, IDBI Capital); its NII estimates (₹261-344 cr) mix definitions and are not used', url: 'https://www.multibagg.ai/market-pulse/articles/home-first-q2-profit-preview-cmvqny0fr000t2gmko99b39q4' },
  irdai: { t: 'Business Today, "Insurance commissions may fall: what IRDAI\'s new distribution rules mean for policyholders", 24-Sep-2026: IRDAI consultation paper proposing commission limits for insurance distributors by segment and channel, comments due 25-Oct', url: 'https://businesstoday.in/personal-finance/story/insurance-commissions-may-fall-what-irdais-new-distribution-rules-mean-for-policyholders-557491-2026-09-24' },
  nse: { t: 'NSE bhavcopy (CM, ClsPric): HOMEFIRST closes 27-Oct-2026 ₹1,016.70, 28-Oct-2026 ₹1,014.40, 29-Oct-2026 ₹1,062.90', url: 'https://www.nseindia.com/all-reports' },
};

// Quarter lines in ₹ cr from the company P&L (p42, ₹ mn ÷ 10), on the initiation's definitions: interest income = interest on
// term loans; fees = net gain on assignment (DA) + income other than interest on term loans (fees, insurance commission,
// interest on deposits, fair-value gains). Interest expense excludes lease interest, which the company books in opex.
// These reproduce the initiation's Q1FY27 ratios (yield 10.71%, fees 2.45%, opex 2.65%, credit cost 0.39% of average AUM).
const mk = o => { o.nii = o.ii - o.ie; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex; o.pbt = o.ppop - o.prov; return o; };
const q2fy26 = mk({ aum: 14178.1, open: 13478.7, ii: 388.56, ie: 201.99, fee: 24.95 + 65.54, opex: 88.58, prov: 15.24, pat: 131.85, eps: 12.5, disb: 1289.4, gnpa: 1.93, nnpa: 1.54 });
const q1 = mk({ aum: 16937.9, open: 15877.7, ii: 439.25, ie: 207.71, fee: 36.48 + 64.11, opex: 108.60, prov: 15.90, pat: 159.85, eps: 15.2, disb: 1628.4, gnpa: 1.77, nnpa: 1.37 });
const act = mk({ aum: 18009.8, open: 16937.9, ii: 469.91, ie: 223.83, fee: 35.05 + 62.08, opex: 105.59, prov: 15.41, pat: 170.19, eps: 16.1, disb: 1704.8, gnpa: 1.74, nnpa: 1.34 });
for (const o of [q2fy26, q1, act]) o.avg = (o.open + o.aum) / 2;
// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter. AUM path: Q1
// actual compounding evenly to the initiation's FY27E AUM (₹19,848 cr, +25%). The engine's interest line (Screener) includes
// lease interest: FY26 ₹796 cr against the company's ₹789.6 cr, so the estimate's interest is scaled by that ratio to sit on
// the company's basis (the initiation's opex ratio is already on the company's basis). Tax 23.5%.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
const LEASE = 789.62 / 796;
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest') * LEASE; est.fee = est.avg * ratio('feeIncome');
est.opex = est.avg * ratio('opex'); est.prov = est.avg * ratio('provisions'); mk(est);
est.pat = est.pbt * (1 - 0.235);
const CONS_PAT = 174;
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100, cc = o => o.prov * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest on loans (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, ann. (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Fees & assignment income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Cost-to-income (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0', lowerBetter: true },
    { k: 'Credit cost, % avg. AUM (ann.)', a: cc(act), e: cc(est), c: null, y: cc(q2fy26), q: cc(q1), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: CONS_PAT, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: null, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
    { k: 'Net Stage 3 (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `Standalone (no subsidiaries). GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+25%), with FY27E interest on loans ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100 * LEASE).toFixed(2)}% (before lease interest), fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and credit cost ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average AUM, tax 23.5%. Ratios are on AUM, which includes ~17% of loans assigned or co-lent off the balance sheet. Consensus: brokers' mean PAT before results (₹174 cr; published NII estimates use mixed definitions and are left out). EPS as reported (diluted, one decimal). Stage 3 = gross and net Stage 3 loans ÷ principal outstanding (ECL table p40).`,
  src: [SRC.deck, SRC.q1, SRC.cons],
};

// State mix: share of gross loan assets (Q2 deck p13 for Sep-26 and Sep-25; Q1 deck p12 for Jun-26) × loans principal
// outstanding (ECL tables): Sep-26 ₹15,036.7 cr, Jun-26 ₹14,094.9 cr, Sep-25 ₹11,897.4 cr. Growth from rounded shares (±0.5%).
const GL = { s26: 15036.68, j26: 14094.87, s25: 11897.43 };
const st = (name, s26, j26, s25) => [`${name} (${s26.toFixed(1)}% of loans)`, pc(s26 * GL.s26, j26 * GL.j26), pc(s26 * GL.s26, s25 * GL.s25)];
const ops = {
  verticalsHead: 'Loan book by state (share of gross loans, Sep-26)', geosHead: 'Business, income and capital', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    st('Gujarat', 28.6, 28.6, 28.6),
    st('Maharashtra', 15.4, 15.2, 14.5),
    st('Madhya Pradesh', 11.2, 10.7, 9.1),
    st('Tamil Nadu', 10.0, 10.4, 12.1),
    st('Telangana', 7.6, 7.9, 8.4),
    st('Rajasthan', 6.8, 6.7, 6.3),
    st('Uttar Pradesh & Uttarakhand', 6.2, 6.2, 6.3),
    [`Gross loans on the books (₹${n0(GL.s26)} cr)`, pc(GL.s26, GL.j26), pc(GL.s26, GL.s25)],
  ],
  geos: [
    [`AUM (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)],
    [`Disbursements (₹${n0(act.disb)} cr)`, pc(act.disb, q1.disb), pc(act.disb, q2fy26.disb)],
    ['Net interest income', pc(act.nii, q1.nii), pc(act.nii, q2fy26.nii)],
    ['Fees & assignment income (DA gain ₹35 cr)', pc(act.fee, q1.fee), pc(act.fee, q2fy26.fee)],
    ['Operating expenses', pc(act.opex, q1.opex), pc(act.opex, q2fy26.opex)],
    ['Total funding incl. DA and co-lending (₹15,289 cr)', pc(15289.1, 13721.1), pc(15289.1, 11971.6)],
    ['Net worth (₹4,665 cr)', pc(4665.1, 4482.7), pc(4665.1, 4014.4)],
  ],
  kpis: [
    ['Portfolio yield / cost of borrowing / spread, ex co-lending (%)', '13.0 / 7.8 / 5.2', '13.1 / 7.8 / 5.3', 'Origination yield 13.0%, marginal borrowing cost 7.5%; spread guide 5.0-5.2%; no PLR rise yet'],
    ['Gross / net Stage 3 (%)', '1.74 / 1.34', '1.77 / 1.37', 'Sep-25: 1.93 / 1.54; management aims to hold ~1.7%'],
    ['Stage 2 (% of loans) / Stage 3 cover (%)', '1.42 / 23.6', '1.43 / 23.4', 'Cover incl. management overlays 46.4% (Jun-26 45.3%)'],
    ['1+ DPD / 30+ DPD (%)', '4.7 / 3.2', '4.7 / 3.2', '30+ DPD 3.7% a year ago; October bounce rate up on calendar effects, below Oct-25 (CEO)'],
    ['Credit cost, annualised (bp of avg. AUM)', `${Math.round(cc(act) * 100)}`, `${Math.round(cc(q1) * 100)}`, 'Company: 40 bp on its own basis; target ~40 bp'],
    ['Cost-to-income (%) / opex to assets (%)', '30.8 / 2.6', '32.7 / 2.8', 'Q2 is a hiring lull; guide 2.6% for FY27, then 10 bp lower a year'],
    ['ROA / ROE, annualised (%)', '4.2 / 14.9', '4.2 / 14.5', 'Exit-ROE target 15% for FY27 and 16% for FY28'],
    ['CRAR / Tier 1 (%)', '39.8 / 39.4', '42.6 / 42.2', 'Book value per share ₹446.2; liquidity buffer ₹2,666 cr'],
    ['Balance-transfer outflow, annualised (%)', '4.4', '4.5', 'Guide 4-6%'],
    ['Branches / employees', '181 / 2,014', '175 / 1,988', '10-15 more branches in H2; co-lending book ₹593 cr (3.3% of AUM)'],
  ],
  src: [SRC.deck, SRC.call, SRC.q1],
};

// Verbatim from the 28-Oct-2026 call (the transcript's speaker labels).
const quotes = [
  ['Manoj Viswanathan, MD & CEO', 'We are running a fully floating rate book, and we are committed to maintaining a 5.0% to 5.2% spread, which is what we have always articulated. If the borrowing cost moves up, we will pass it on to the customer eventually.'],
  ['Manoj Viswanathan, MD & CEO', 'So, when there is maybe a 10 to 15 basis points movement in our borrowing cost, at that point, we will take a decision to change the PLR and transmit it to the customer.'],
  ['Manoj Viswanathan, MD & CEO', 'The final impact on our ROA is about ~35 basis points. So, we have to basically make up for the 35 bps. We are hopeful that out of that 35 bps, about maybe 10 bps will eventually come back as a concession from the insurance authorities.'],
  ['Manoj Viswanathan, MD & CEO', 'We are working towards a 25% growth target, which effectively means that we have to hit a Rs. 20,000 crore number by Mar 2027.'],
  ['Manoj Viswanathan, MD & CEO', 'But our target is 15% exit for this year and 16% exit for next year.'],
  ['Manoj Viswanathan, MD & CEO', 'We should definitely see an uptick in numbers in the co-lending in Q3.'],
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
    ['Interest on loans / avg. AUM (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds, avg. borrowings (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Fees & assignment income / avg. AUM (bp)', bp(F0.feePct), bp(F.feePct)],
    ['Opex / avg. AUM (bp)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost, avg. AUM (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const tnY = pc(10.0 * GL.s26, 12.1 * GL.s25), tgY = pc(7.6 * GL.s26, 8.4 * GL.s25), apY = pc(5.3 * GL.s26, 5.6 * GL.s25), glY = pc(GL.s26, GL.s25); // YoY, Sep-26 vs Sep-25 state shares (p13)
const vs = (act.pat / est.pat - 1) * 100, vsC = (act.pat / CONS_PAT - 1) * 100, dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 7 / 12; // book at Oct-27E, one year forward
// NII margin on period-end balances: Q2 yield (interest on loans ÷ average AUM) on Sep-26 AUM less the Q2 cost of borrowing
// (interest expense ÷ average borrowings, ₹10,817.8 cr Jun-26 and ₹12,246.1 cr Sep-26) on Sep-26 borrowings.
const BOR = { j26: 10817.82, s26: 12246.11 }, cobQ2 = act.ie * 4 / ((BOR.j26 + BOR.s26) / 2);
const spotNim = (act.ii * 4 / act.avg * act.aum - cobQ2 * BOR.s26) / act.aum * 100;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth and costs beat, fees slip; estimates barely move, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `Ahead of our path, a shade below the street: PAT ₹${n0(act.pat)} cr was ${rel(vs)} our ₹${n0(est.pat)} cr and ${rel(vsC)} the ₹${CONS_PAT} cr consensus. Growth and costs beat; fees missed. EPS moves ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])} (FY27-29E): faster growth and lower opex offset dearer funding after the October repo hike and a cut to insurance fees for IRDAI's draft rules. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after a ${Math.abs(dayMove).toFixed(1)}% rise on 29-Oct to ₹${n2(CLOSE)}, upside is ${sg(upside)}: ${rating}.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, ${sp(pc(act.aum, q2fy26.aum))} YoY and ${sp(pc(act.aum, q1.aum))} QoQ, ${rel(pc(act.aum, est.aum))} our path; record disbursements ₹${n0(act.disb)} cr, ${sp(pc(act.disb, q2fy26.disb))}. Madhya Pradesh, Maharashtra and Gujarat led; Tamil Nadu (10% of loans) grew only ${tnY.toFixed(1)}% YoY. Balance-transfer outflow 4.4%. Management targets ₹20,000 cr by Mar-2027 (+26%).`,
    `Margin and costs: NII ₹${n0(act.nii)} cr, ${sp(pc(act.nii, q2fy26.nii))} YoY, ${nim(act).toFixed(2)}% of average AUM (our path ${nim(est).toFixed(2)}%); spread ex co-lending 5.2% (−10 bp QoQ). Fees ₹${n0(act.fee)} cr were ${rel(pc(act.fee, est.fee))} our path: co-lending stalled (₹1.8 cr) under new RBI rules. Opex fell ${Math.abs(pc(act.opex, q1.opex)).toFixed(1)}% QoQ in the hiring lull: cost-to-income ${ci(act).toFixed(1)}% (Q1 ${ci(q1).toFixed(1)}%).`,
    `Asset quality: credit cost ₹${n0(act.prov)} cr = ${Math.round(cc(act) * 100)} bp of AUM (our path ${Math.round(cc(est) * 100)} bp). Gross Stage 3 1.74% (Q1 1.77%, a year ago 1.93%), 30+ DPD flat at 3.2%; Stage 3 cover 23.6%, 46.4% with overlays. Management sees little exposure to the drought districts of Gujarat and MP.`,
    `What changed: the RBI's 25 bp October repo hike adds ~10 bp to HomeFirst's borrowing cost, and the PLR rises only after a 10-15 bp move, so spreads dip before they recover. IRDAI's draft insurance-distribution rules would cost ~35 bp of ROA before offsets (CEO). We lift FY27E AUM growth to 26% and cut opex; we raise funding costs and trim fees. Target ₹${n0(prev.tp)} → ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
};
out.view = [
  `The quarter beat our path on profit, but part of the beat will not repeat. PPOP was ${rel(pc(act.ppop, est.ppop))} our path: NII ${rel(pc(act.nii, est.nii))} and opex ${Math.abs(r1(pc(act.opex, est.opex))).toFixed(1)}% lower, against fees ${rel(pc(act.fee, est.fee))}. Two of the gains are timing. Borrowings rose 13% in Q2 (to ₹12,246 cr) as liquidity was rebuilt, so the quarter's average flatters the margin: on Sep-26 balances NII is ~${spotNim.toFixed(1)}% of AUM, not ${nim(act).toFixed(1)}%. Q2 is also the low point of HomeFirst's campus-hiring cycle. We do not carry the quarter's margin or cost ratio forward.`,
  `FY27E: AUM growth 25% → 26%, the company's ₹20,000 cr target; opex 2.62% → 2.53% of AUM (the H1 level); fees 2.42% → 2.33% (H1); cost of funds 7.72% → 7.75%. FY28-29E: the repo hike passes through, so cost of funds +10 bp and yield +10 bp. Opex falls 7-8 bp a year (guide: 10 bp). Fees are 19 bp lower: the FY27E base plus 10 bp of the insurance hit that we assume HomeFirst cannot recover. EPS changes ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}. Our FY28E ROE of ${r1(F.roe[1]).toFixed(1)}% sits below management's 16% exit target for FY28: we assume leverage rebuilds slowly and part of the insurance hit sticks.`,
  `What would change our view: upward, a PLR rise with no jump in balance-transfer outflows, co-lending and assignment income back in Q3, or softer final IRDAI rules; downward, more repo hikes before the PLR moves, insurance income lost without offset, or Tamil Nadu (10% of loans) staying at single-digit growth. Nothing in the quarter changes the evidence behind the 1.7x P/B multiple, so method and multiple stay.`,
];
out.valuation = {
  rows: [
    ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
    ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 16 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
    ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
    ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ['P/B without the QIP adjustment (sensitivity)', `2.0x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(2.0 * pb.metric)],
  ],
  text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book, the street's method. The initiation set it from HomeFirst's own one-year-forward P/B median since Apr-2021 on a QIP-neutral basis (2.40x) × the housing-finance set's 29.0% de-rating against five-year medians. Sep-28E book per share moves from ₹${r1(mth0('pb').metric)} to ₹${r1(pb.metric)}: more AUM and ₹33 cr of ESOP-related equity, against 0.2% more shares and slightly lower profit. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the 29-Oct-2026 close of ₹${n2(CLOSE)}: ${rating}. The stock rose ${Math.abs(dayMove).toFixed(1)}% on the day after the call and is ${rel(sinceInit)} our initiation price (₹${n2(prev.price)}). At ~${r1(CLOSE / fwdBook)}x one-year-forward book it pays for a ~15% ROE against our ${r1(V.ke)}% cost of equity. The cross-checks (justified P/B ₹${n0(jpb.value)}, residual income ₹${n0(ri.value)}, P/E ₹${n0(pe.value)}) still put fair value near today's price, as at initiation; the ${rating} comes from the sector de-rating in our rule. Without the QIP adjustment the rule gives 2.0x and ₹${n0(2.0 * pb.metric)} (${sg((2.0 * pb.metric / CLOSE - 1) * 100)}, ${(2.0 * pb.metric / CLOSE - 1) * 100 >= 15 ? 'BUY' : (2.0 * pb.metric / CLOSE - 1) * 100 >= -5 ? 'HOLD' : 'SELL'}).`,
  scen: [['Bear', SC.bear.tp, '1.6x: AUM growth 7 pp lower, yield 25 bp lower, credit cost ~0.75% of AUM, long-run ROE 13%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.8x: AUM growth 3 pp higher, spread at the top of the band, opex 5 bp and credit cost 10 bp lower, long-run ROE 18%']],
};
out.risks = [
  'Spreads in a rising-rate cycle: the October repo hike lifts borrowing costs (~30% of borrowings are linked to external benchmarks) before HomeFirst can raise its PLR, and the RBI\'s draft rate-setting rules may slow repricing. A PLR rise that banks do not match could lift balance-transfer outflows from 4.4%.',
  'Insurance fee income: IRDAI\'s draft distribution rules would cost ~35 bp of ROA before offsets (CEO, 28-Oct call). The offsets (more LAP, more assignment, pricing) carry their own risks.',
  'Asset quality in an informal-income book: 32% of AUM is to self-employed borrowers, and Gujarat is 29% of loans. Gross Stage 3 is low (1.74%), but Stage 3 cover is only 23.6% before overlays.',
  `Growth mix: the south is lagging. Loans grew ${glY.toFixed(1)}% YoY in all, but Tamil Nadu ${tnY.toFixed(1)}%, Telangana ${tgY.toFixed(1)}% and Andhra Pradesh ${apY.toFixed(1)}% (~23% of loans together, from rounded state shares). Co-lending, a planned growth and fee channel, stalled in Q2.`,
  'Management: a new CFO from 27-Oct-2026 (the previous CFO left on 31-Aug). The CEO again addressed questions on his tenure (term to Jul-2028, available for reappointment). ESOPs in force are 3.9% of capital.',
];
out.estimates = estimates;
out.keyFinNote = 'Lender layout, standalone: Revenue = interest on loans plus fees and assignment income; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric. The engine\'s interest line includes lease interest (~₹6 cr a year) that the company books in operating expenses.';
out.asOfNote = 'Written with information public by the close on 29-Oct-2026: the Q2FY27 results and investor presentation (filed 27-Oct-2026), the earnings call (evening of 28-Oct-2026; quotes from the transcript filed later), a pre-results consensus (27-Oct-2026), the IRDAI consultation paper (Sep-2026) and the 29-Oct-2026 closing price (NSE bhavcopy). Broker notes after the call are not used.';
out.sources = Object.values(SRC);
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vs)}; vs cons ${sp(vsC)}); NII est ${r1(est.nii)} act ${r1(act.nii)}; PPOP est ${r1(est.ppop)} act ${r1(act.ppop)}; fee est ${r1(est.fee)} act ${r1(act.fee)}; opex est ${r1(est.opex)} act ${r1(act.opex)}; AUM est ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}; spot NIM ${spotNim.toFixed(2)}; fwd P/B ${r1(CLOSE / fwdBook)}x`);
