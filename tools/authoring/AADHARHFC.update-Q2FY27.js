// Aadhar Housing Finance Q2FY27 results update, dated 6-Nov-2026. The board approved the results on Thursday 5-Nov-2026
// (investor presentation filed 16:48 IST, after market hours) and the earnings call was held that evening at 18:00 IST.
// Friday 6-Nov-2026 is the next trading day; close ₹429.65 (Screener.in daily series). The engine's price for 6-Nov is the
// weekly 30-Oct point (₹420.10) because no exchange-close file for 6-Nov holds AADHARHFC, so price and upside here use CLOSE.
// Writes data/raw/AADHARHFC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/AADHARHFC.json; the old (initiation) figures from the frozen initiation model public/frozen/AADHARHFC.json
// and history.json. Usage: node src/model.js AADHARHFC && node tools/authoring/AADHARHFC.update-Q2FY27.js && node src/model.js AADHARHFC
// tools/authoring/AADHARHFC.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'AADHARHFC';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 429.65, PREV_CLOSE = 438.25; // 6-Nov and 5-Nov-2026 closes, Screener.in daily series (NSE)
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

const IR = 'https://aadharhousing.com/investor-relations/financial-results';
const SRC = {
  deck: { t: 'Aadhar Housing Finance Q2FY27 unaudited results and investor presentation (H1FY27), board meeting 5-Nov-2026, filed with BSE/NSE 5-Nov-2026 16:48 IST: P&L p37, balance sheet and capital adequacy p38, ECL stages p39, AUM and disbursement mix p6, yield and spread p7', url: IR },
  call: { t: 'Aadhar Housing Finance Q2FY27 earnings call hosted by Nomura, 5-Nov-2026 18:00 IST (transcript filed with BSE/NSE later)', url: IR },
  q1: { t: 'Aadhar Housing Finance Q1FY27 investor presentation and earnings call, 31-Jul-2026 (Jun-26 comparatives: AUM mix, borrowings, ECL stages, branches, liquidity)', url: IR },
  news: { t: 'Ventura Securities, "Aadhar Housing Finance Q2 profit rises 15.7% to ₹308 crore", 6-Nov-2026 (results-day coverage)', url: 'https://www.venturasecurities.com/news/stocks/aadhar-housing-finance-q2-profit-rises-15-7-to-308-crore/' },
  cons: { t: 'Univest, Aadhar Housing Finance Q2 results FY27 preview (8-Sep-2026): no verified analyst or consensus estimate in the public domain', url: 'https://univest.in/blogs/aadhar-housing-finance-q2-results-fy27-preview-date-expectations' },
  scr: { t: 'Screener.in (daily share price, NSE: 5-Nov-2026 close ₹438.25, 6-Nov-2026 close ₹429.65)', url: 'https://www.screener.in/company/AADHARHFC/consolidated/' },
};

// Quarter lines in ₹ cr from the company P&L (p37, ₹ mn ÷ 10). Interest income = interest on loans + other interest and
// investment income; fees = non-interest income + upfront income on fresh assignment (the initiation's definitions, which
// reproduce its Q1FY27 ratios: yield 11.53%, fees 1.35%, opex 2.91%, credit cost 0.41% of average AUM).
const mk = o => { o.nii = o.ii - o.ie; o.nti = o.nii + o.fee; o.ppop = o.nti - o.opex; o.pbt = o.ppop - o.prov; return o; };
const q2fy26 = mk({ aum: 27553.7, open: 26524.1, ii: 771.43 + 32.04, ie: 341.62, fee: 51.71 + 44.08, opex: 201.74, prov: 13.16, pat: 266.47, eps: 6.0, disb: 2110.4, gnpa: 1.42, nnpa: 0.97 });
const q1 = mk({ aum: 31364.0, open: 30571.3, ii: 857.97 + 34.58, ie: 376.39, fee: 54.70 + 49.94, opex: 225.50, prov: 31.67, pat: 282.36, eps: 6.4, disb: 2035.8, gnpa: 1.31, nnpa: 0.87 });
const act = mk({ aum: 32643.3, open: 31364.0, ii: 897.88 + 32.53, ie: 389.07, fee: 52.08 + 65.38, opex: 237.51, prov: 24.24, pat: 308.31, eps: 6.9, disb: 2577.3, gnpa: 1.34, nnpa: 0.88 });
for (const o of [q2fy26, q1, act]) o.avg = (o.open + o.aum) / 2;
// GAM's implied Q2 estimate: the initiation's FY27E ratios to average AUM (frozen model) applied to the quarter. AUM path: Q1
// actual compounding evenly to the initiation's FY27E AUM (₹36,379 cr, +19%). Tax 22.4%.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const ratio = k => F0[k][0] / F0.avgAum[0] / 4;
const est = { aum: q1.aum * g };
est.avg = (q1.aum + est.aum) / 2;
est.ii = est.avg * ratio('interestIncome'); est.ie = est.avg * ratio('interest'); est.fee = est.avg * ratio('feeIncome');
est.opex = est.avg * ratio('opex'); est.prov = est.avg * ratio('provisions'); mk(est);
est.pat = est.pbt * (1 - 0.224);
const nim = o => o.nii * 4 / o.avg * 100, ci = o => o.opex / o.nti * 100, cc = o => o.prov * 4 / o.avg * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. AUM, ann. (%)', a: nim(act), e: nim(est), c: null, y: nim(q2fy26), q: nim(q1), f: 'n2', bp: true },
    { k: 'Fees & assignment income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Cost-to-income (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0', lowerBetter: true },
    { k: 'Credit cost, % avg. AUM (ann.)', a: cc(act), e: cc(est), c: null, y: cc(q2fy26), q: cc(q1), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, diluted (₹)', a: act.eps, e: null, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
    { k: 'Net NPA (%)', a: act.nnpa, e: null, c: null, y: q2fy26.nnpa, q: q1.nnpa, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+19%), with FY27E interest income ${(F0.interestIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, interest expense ${(F0.interest[0] / F0.avgAum[0] * 100).toFixed(2)}%, fees ${(F0.feeIncome[0] / F0.avgAum[0] * 100).toFixed(2)}%, opex ${(F0.opex[0] / F0.avgAum[0] * 100).toFixed(2)}% and provisions ${(F0.provisions[0] / F0.avgAum[0] * 100).toFixed(2)}% of average AUM, tax 22.4%. Ratios are on AUM, which includes ~19% of loans assigned off the balance sheet. Opex includes a ₹14.2 cr ESOP charge (Q1 ₹14.0 cr), already in our path; Q2FY26 had none. Q1FY27 disbursements are on the new cheque-realisation basis (~₹350 cr lower than the old basis). EPS as reported (diluted, one decimal). Gross NPA as reported; net NPA = Stage 3 less its ECL provision ÷ gross loans (ECL table). No pre-results consensus was published.`,
  src: [SRC.deck, SRC.q1, SRC.cons],
};

const mix = { hl: [23778.4, 22824.2, 20099.3], ol: [8864.9, 8539.8, 7454.4], dh: [1901.1, 1544.8, 1456.7], dn: [676.2, 491.0, 653.7] }; // [Q2FY27, Q1FY27, Q2FY26]
const qy = a => [pc(a[0], a[1]), pc(a[0], a[2])];
const ops = {
  verticalsHead: 'AUM and disbursements by product', geosHead: 'Income, funding and capital', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`AUM: home loans (₹${n0(mix.hl[0])} cr, 73%)`, ...qy(mix.hl)],
    [`AUM: other mortgage loans, mainly LAP (₹${n0(mix.ol[0])} cr)`, ...qy(mix.ol)],
    [`AUM: total (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)],
    [`Disbursements: home loans (₹${n0(mix.dh[0])} cr)`, ...qy(mix.dh)],
    [`Disbursements: other mortgage (₹${n0(mix.dn[0])} cr, 26% of total)`, ...qy(mix.dn)],
    [`Disbursements: total (₹${n0(act.disb)} cr)`, pc(act.disb, q1.disb), pc(act.disb, q2fy26.disb)],
  ],
  geos: [
    ['Net interest income', pc(act.nii, q1.nii), pc(act.nii, q2fy26.nii)],
    ['Fees & assignment income (upfront ₹65 cr)', pc(act.fee, q1.fee), pc(act.fee, q2fy26.fee)],
    ['Operating expenses (incl. ₹14 cr ESOP)', pc(act.opex, q1.opex), pc(act.opex, q2fy26.opex)],
    ['PAT (ESOP-adjusted ~₹319 cr, +20% YoY)', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    ['Borrowings (₹20,440 cr; Sep-25 ~₹17,600 cr)', pc(20440.4, 20009.3), pc(20440.4, 17600)],
    ['Net worth (₹8,202 cr)', pc(8201.5, 7852.8), null],
  ],
  kpis: [
    ['Portfolio yield / cost of borrowing / spread (%)', '13.4 / 7.7 / 5.7', '13.5 / 7.7 / 5.8', 'Exit spread 5.73%; Q2FY26 13.8 / 7.9 / 5.9; Q2 borrowing ₹1,550 cr at 7.5%'],
    ['Gross / net NPA (%)', '1.34 / 0.88', '1.31 / 0.87', 'Home loans ~1.0%, other ~2.0%; guide 1.10-1.15% by Mar-27'],
    ['Stage 2 (% of loans) / Stage 3 cover (%)', '3.55 / 34.5', '3.27 / 34.1', 'Sep-25: 3.50 / 34.3; management: seasonal, no state stands out'],
    ['Credit cost, annualised (bp of avg. AUM)', `${Math.round(cc(act) * 100)}`, `${Math.round(cc(q1) * 100)}`, 'FY27 guide 25 bp of loans (~22-23 bp of AUM)'],
    ['Cost-to-income (%)', '36.1', '36.3', 'Ex-ESOP 33.9% (−230 bp YoY)'],
    ['ROA / ROE, annualised (%)', '4.2 / 15.2', '4.0 / 14.7', 'Ex-ESOP 4.4 / 15.8'],
    ['CRAR / Tier 1 (%)', '42.2 / 41.7', '43.4 / 42.9', 'Liquidity ₹2,040 cr (Q1 ₹2,371 cr)'],
    ['Balance-transfer outflow, annualised (%)', '5.1', '5.0', 'Q2FY26 5.5%; collection efficiency 99%'],
    ['Branches / employees', '632 / 6,112', '628 / 5,671', 'FY27 guide 40-50 new branches; ~40 in the pipeline'],
    ['Long-term rating: CARE / ICRA / India Ratings', 'AA+ / AA+ / AA+', 'AA+ / AA / AA', 'ICRA and India Ratings upgraded to AA+/Stable in Q2'],
  ],
  src: [SRC.deck, SRC.call, SRC.q1],
};

// Verbatim from the 5-Nov-2026 call (speaker attribution from the transcript's turn order).
const quotes = [
  ['Rishi Anand, MD & CEO', 'We remain confident of delivering our medium-term guidance of 20% AUM and PAT growth, sustained profitability, and industry-leading asset quality while staying alert on the environment around us.'],
  ['Rishi Anand, MD & CEO', 'October numbers, we are very comfortable. From an average of about INR800, we moved upward to about close to about INR900, so numbers are stacking up good. In terms of disbursement growth for the quarter, we are looking at a minimum of 20% growth for Q3.'],
  ['Rajesh Viswanathan, CFO', 'So, to a great extent, our spreads will not be really impacted because of this interest rate scenario. There could be an impact of maybe a quarter, which is an interim timing effect.'],
  ['Rajesh Viswanathan, CFO', 'No decision on rate hike as of now. We will have a meeting of the ALCO probably in the third quarter, probably in December or January, and we will take a call at that point of time.'],
  ['Rajesh Viswanathan, CFO', 'I think we are quite confident as we end the year, our credit cost will be aligned with the 25 basis points, and the headline NPA would be in the range of about 1.10%-1.15%.'],
  ['Rajesh Viswanathan, CFO', 'In terms of GS2, I think it is more of a seasonality sort of a moment. We are not seeing any specific state or any cause of undue worry in terms of this 30 basis points moment on the GS2.'],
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
    ['NII / avg. AUM (bp)', bp(F0.nim), bp(F.nim)],
    ['Opex / avg. AUM (bp)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost, avg. AUM (bp)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgPat = F.patAttrib.map((v, i) => (v / F0.patAttrib[i] - 1) * 100);
const vs = (act.pat / est.pat - 1) * 100, dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 7 / 12; // book at Oct-27E, one year forward
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth on track, credit cost still above the guide; FY27E trimmed ${Math.abs(Math.round(chgEps[0]))}%, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `In line, a shade light: PAT ₹${n0(act.pat)} cr was ${rel(vs)} our ₹${n0(est.pat)} cr path (no consensus was published). Growth and margin were on plan; credit cost (${Math.round(cc(act) * 100)} bp) was again above the 25 bp guide. We cut FY27E EPS by ${Math.abs(r1(chgEps[0])).toFixed(1)}% (credit cost, opex, funding cost after the repo hike) and leave FY28-29E almost unchanged (${sg(chgEps[1])} / ${sg(chgEps[2])}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${CLOSE.toFixed(2)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Growth: AUM ₹${n0(act.aum)} cr, ${sp(pc(act.aum, q2fy26.aum))} YoY (+20% like-for-like for the cheque-realisation change) and ${sp(pc(act.aum, q1.aum))} QoQ, ${rel(pc(act.aum, est.aum))} our path. Disbursements ₹${n0(act.disb)} cr, ${sp(pc(act.disb, q2fy26.disb))}: home loans ${sp(qy(mix.dh)[1])}, other mortgage loans only ${sp(qy(mix.dn)[1])} after last year's tightening. October ran at ~₹900 cr a month; management guides 20%+ disbursement growth in H2.`,
    `Margin and costs: NII ₹${n0(act.nii)} cr, ${sp(pc(act.nii, q2fy26.nii))} YoY; NII ${nim(act).toFixed(2)}% of average AUM (our path ${nim(est).toFixed(2)}%). Spread slipped to 5.7% from 5.8% as the portfolio yield fell to 13.4%. Fees ₹${n0(act.fee)} cr, ${sp(pc(act.fee, q2fy26.fee))}, on ₹65 cr of upfront assignment income. Cost-to-income ${ci(act).toFixed(1)}% (33.9% before the ₹14 cr ESOP charge).`,
    `Asset quality: provisions ₹${n0(act.prov)} cr = ${Math.round(cc(act) * 100)} bp of AUM (Q1 ${Math.round(cc(q1) * 100)} bp; our path ${Math.round(cc(est) * 100)} bp). Gross NPA 1.34% (Q1 1.31%, Q2FY26 1.42%), but Stage 2 rose to 3.55% from 3.27%. Management calls it seasonal and guides 25 bp of loans for the year with gross NPA back to 1.10-1.15% by March.`,
    `What changed: the October repo hike (to 5.5%) reaches Aadhar's floating borrowings first; lending rates move only after the Dec/Jan ALCO. The AA+ upgrades by ICRA and India Ratings (all three agencies now AA+) soften it. We lift FY27E credit cost, opex and funding cost (FY27E PAT ${sg(chgPat[0])}) and model the rate rise passing through from FY28E (spread-neutral). Target ₹${n0(prev.tp)} -> ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter keeps the initiation thesis intact: a steady ~20% compounder (ESOP-adjusted PAT +20%) at a 15-16% ROE. Against our path, PPOP was ${rel(pc(act.ppop, est.ppop))}: AUM and NII were ${Math.abs(r1(pc(act.aum, est.aum))).toFixed(1)}% and ${Math.abs(r1(pc(act.nii, est.nii))).toFixed(1)}% short and opex ${rel(pc(act.opex, est.opex))}, mostly offset by fees ${rel(pc(act.fee, est.fee))} (assignment income). The gap to our PAT is credit cost: ₹${n0(act.prov)} cr against ₹${n0(est.prov)} cr. H1 credit cost is ${Math.round((q1.prov + act.prov) * 2 / ((q1.avg + act.avg) / 2) * 10000)} bp of AUM, well above the 22-23 bp management now guides on AUM, so H2 has to be clean.`,
    `FY27E: credit cost 0.26% -> 0.28% of AUM (H2 at ~0.22%, still above H2FY26's ~0.19%), opex 2.90% -> 2.95% (H1 2.94%; most of the 40-50 new branches open in H2) and cost of funds 7.75% -> 7.80% (the repo hike reaches ~80% floating borrowings before lending rates move). Fees, yield and AUM growth (19%) stay: H1 is on our path and H2 is seasonally stronger. FY28-29E: the rate rise passes through, yield +10 bp and cost of funds +15 bp, net neutral; the share count is 0.25% higher. EPS changes ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}; FY27E PAT ₹${n0(F.patAttrib[0])} cr is a little below management's ~20% ESOP-adjusted growth guide.`,
    `What would change our view: upward, H2 credit cost back at ~20 bp with Stage 2 falling, and a clean lending-rate pass-through in Q4; downward, Stage 2 or bounce rates rising in the El Niño districts (~5-6% of AUM), or competition forcing Aadhar to absorb the rate rise. Nothing in the quarter changes the evidence behind the 1.75x P/B multiple, so method and multiple stay.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 16 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book, the street's method, set at initiation from Aadhar's own one-year-forward P/B median since 15-Nov-2024 (2.30x) × the housing-finance set's 24% de-rating over the same window. Sep-28E book per share moves from ₹${r1(mth0('pb').metric)} to ₹${r1(pb.metric)} (lower FY27E profit, 0.25% more shares). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the 6-Nov-2026 close of ₹${CLOSE.toFixed(2)}: ${rating}. The stock fell ${Math.abs(dayMove).toFixed(1)}% on the day after results (from ₹${PREV_CLOSE.toFixed(2)}) and is ${rel(sinceInit)} our initiation price (₹${prev.price}); at ~${r1(CLOSE / fwdBook)}x one-year-forward book it pays fairly for a 15-16% ROE against our ${r1(V.ke)}% cost of equity. The cross-checks (justified P/B ₹${Math.round(jpb.value)}, residual income ₹${Math.round(ri.value)}, P/E ₹${Math.round(pe.value)}) bracket the target.`,
    scen: [['Bear', SC.bear.tp, '1.5x: competition and a low-income stress cycle; AUM +14-15%, yield 25 bp lower, credit cost ~0.5%, long-run ROE 14%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.3x: AUM +21-22%, emerging-market mix lifts yield 10 bp, opex and credit cost 5 bp lower, ROE to 17-18%']],
  },
  risks: [
    'Asset quality in a low-income book (61% EWS/LIG): Stage 2 rose 28 bp in the quarter, H1 credit cost ran at ~36 bp of AUM against a 25 bp guide, and ~5-6% of AUM is in El Niño priority districts.',
    'Rates: the repo hike reaches floating borrowings (~80%) before Aadhar can lift lending rates (Dec/Jan ALCO at the earliest); competition and balance-transfer outflows could force it to absorb part of it.',
    'Fee income: draft IRDAI rules on insurance distribution could cut cross-sell income; assignment gains depend on banks\' appetite and are booked upfront.',
    'Growth: H2 must add ~11% to AUM and 20%+ disbursement growth; other mortgage loans (27% of AUM) grew disbursements only 3%.',
    'Ownership and governance: further sales by the Blackstone promoter can weigh on the price; the chairman died in October and an interim chairman is in place.',
  ],
  estimates,
  keyFinNote: 'Lender layout: Revenue = interest income plus fees and assignment income; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric. FY26 PAT ₹1,096 cr is after a one-off Labour Code charge (₹1,108 cr before it).',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the Q2FY27 results and investor presentation (filed 5-Nov-2026 after market hours), the earnings call (5-Nov-2026 18:00 IST; quotes from the transcript filed later), results-day news, and the 6-Nov-2026 closing price (Screener.in daily series). No pre-results consensus was published; broker notes after the call are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vs)}); NII est ${r1(est.nii)} act ${r1(act.nii)}; PPOP est ${r1(est.ppop)} act ${r1(act.ppop)}; prov est ${r1(est.prov)} act ${act.prov}; AUM est ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}; fwd P/B ${r1(CLOSE / fwdBook)}x`);
