// Can Fin Homes Q2FY27 results update, dated 12-Oct-2026. The board approved the Q2/H1 FY27 results on Friday 9-Oct-2026 and
// the investor presentation was filed the same day (results-day coverage from the evening; the 9-Oct volume shows no reaction).
// Monday 12-Oct-2026 is the next trading day; the earnings call (hosted by Investec) was held that afternoon. Close ₹735.00
// (NSE bhavcopy ClsPric; 9-Oct ₹718.15). The engine's price for 12-Oct is the weekly 9-Oct point (₹718.15) because no
// exchange-close file for 12-Oct holds CANFINHOME, so price and upside here use CLOSE.
// Writes data/raw/CANFINHOME/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CANFINHOME.json; the old (initiation) figures from the frozen initiation model public/frozen/CANFINHOME.json
// and history.json. Usage: node src/model.js CANFINHOME && node tools/authoring/CANFINHOME.update-Q2FY27.js && node src/model.js CANFINHOME
// tools/authoring/CANFINHOME.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CANFINHOME';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-12';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M0.research.assumptions.asOf !== '2026-09-30') throw new Error(`public/frozen/${SYM}.json is not the 30-Sep-2026 initiation model`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 735.0, PREV_CLOSE = 718.15; // 12-Oct and 9-Oct-2026 closes, NSE bhavcopy (ClsPric)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v)).toFixed(1)}%)` : `+${r1(v).toFixed(1)}%`);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`; // prose: signed, true minus
const rel = v => `${Math.abs(r1(v)).toFixed(1)}% ${v < 0 ? 'below' : 'above'}`;
const pc = (a, b) => r1((a / b - 1) * 100);

const SRC = {
  deck: { t: 'Can Fin Homes, Investor Presentation Q2FY27, filed with NSE/BSE 9-Oct-2026: IT-migration impact slide 20, Q2 highlights and key ratios slides 22-25, loan book by segment slide 37, funding slide 38, yield and annual-reset share slide 41, delinquency pool slide 42, provisions slides 44-45, run-down slide 46', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=caa7d276-fde8-4808-80b3-969b5e66de76.pdf' },
  call: { t: 'Can Fin Homes Q2FY27 earnings call, 12-Oct-2026, afternoon (hosted by Investec Capital; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a77ba4cc-9f08-48fb-9b12-57b7d783f6a8.pdf' },
  pl: { t: 'PL Capital, Can Fin Homes Q2FY27 result update, 12-Oct-2026: BUY, TP ₹1,090 (1.7x Sep-28E P/ABV); its pre-results Q2FY27E and the Q1FY27/Q2FY26 income lines (exhibit 2)', url: 'https://plindia.com/ResReport/CANF-12-10-26-PL.pdf' },
  news: { t: 'Univest, "Can Fin Homes Q2 results FY27: PAT ₹275 crore", 9-Oct-2026, 21:33 IST (results-day coverage)', url: 'https://univest.in/blogs/can-fin-homes-q2-results-fy27-pat-275-crore' },
  nse: { t: 'NSE equity bhavcopy (closing prices), 9-Oct and 12-Oct-2026: Can Fin Homes ₹718.15 / ₹735.00 and listed housing financiers', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261012_F_0000.csv.zip' },
  scr: { t: 'Screener.in (standalone quarterly results: revenue, interest, expenses, depreciation, profit)', url: 'https://www.screener.in/company/CANFINHOME/' },
};

// Quarter lines in ₹ cr (standalone = the whole company). nii = company NII (deck slide 24; PL exhibit 2); interest expense
// from Screener / results; interest income = NII + interest expense; fee = fees and other income (PL 'other income');
// opex includes depreciation; ppop = nii + fee − opex; provisions = ECL charge. PBT, PAT and EPS as reported.
const mk = o => { o.ii = o.nii + o.int; o.ppop = o.nii + o.fee - o.opex; o.pbt = o.ppop - o.prov; o.avg = (o.open + o.aum) / 2; return o; };
const q2fy26 = mk({ aum: 39657, open: 38773, disb: 2545, nii: 404.6, int: 638.58, fee: 6.3, opex: 76.2, prov: 3.1, pat: 251.43, eps: 18.88, gnpa: 0.94, nnpa: 0.48, cnim: 4.02, days: 92 });
const q1 = mk({ aum: 42961, open: 42209, disb: 2609, nii: 427.6, int: 659.1, fee: 9.3, opex: 85.3, prov: 13.1, pat: 267.8, eps: 20.12, gnpa: 0.87, nnpa: 0.40, cnim: 3.81, days: 91 });
const act = mk({ aum: 43539, open: 42961, disb: 2373, nii: 431.5, int: 690.16, fee: 9.5, opex: 86.41, prov: 7.39, pat: 274.61, eps: 20.62, gnpa: 0.90, nnpa: 0.42, cnim: 3.89, days: 92 });

// GAM's implied Q2 estimate (initiation, frozen model). FY27E AUM +13% (₹47,696 cr): AUM compounds evenly from the Q1 actual;
// each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (as in the APTUS and FIVESTAR
// updates); tax 21% (FY27E). The initiation's FY27E path: yield 10.15%, cost of funds 6.90%, opex 0.84%, credit cost 0.12%.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const bk = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: bk[0], avg: avgQ[0], days: 92 };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.int = (F0.interest[0] - q1.int) * share; est.nii = est.ii - est.int;
est.fee = (F0.feeIncome[0] - q1.fee) * share; est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.ppop = est.nii + est.fee - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
// Consensus column = PL Capital's pre-results Q2FY27E (printed in its 12-Oct result note); no poll was published.
const pl = { aum: 44327.6, nii: 443.1, ppop: 364.3, prov: 15.4, pbt: 349.0, pat: 270.5 };
const ann = (o, k) => o[k] / o.avg * 365 / o.days * 100, ci = o => o.opex / (o.nii + o.fee) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan book (₹ cr)', a: act.aum, e: est.aum, c: pl.aum, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0', lowerBetter: true },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: pl.nii, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII / avg. loans, annualised (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: ann(q2fy26, 'nii'), q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Fees & other income (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n1' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0', lowerBetter: true },
    { k: 'Cost-to-income (%)', a: ci(act), e: ci(est), c: null, y: ci(q2fy26), q: ci(q1), f: 'pct', bp: true, lowerBetter: true },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: pl.ppop, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions (₹ cr)', a: act.prov, e: est.prov, c: pl.prov, y: q2fy26.prov, q: q1.prov, f: 'n1', lowerBetter: true },
    { k: 'Credit cost, % avg. loans (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true, lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: pl.pbt, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: pl.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM, company basis (%)', a: act.cnim, e: null, c: null, y: q2fy26.cnim, q: q1.cnim, f: 'n2', bp: true },
    { k: 'Gross NPA (%)', a: act.gnpa, e: null, c: null, y: q2fy26.gnpa, q: q1.gnpa, f: 'n2', bp: true, lowerBetter: true },
  ],
  note: `Standalone (Can Fin has no subsidiaries). GAM est. = the initiation's FY27E path: loan book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+13%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average loans (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Interest income = company NII + interest expense (includes interest on the ~₹2,300 cr liquidity book); opex includes depreciation; ratios on the average of opening and closing loans, annualised on 92 days (Q1 91). Consensus = PL Capital's pre-results Q2FY27E, printed in its 12-Oct result note (no poll was published). Disbursements are net of ₹29 cr of cancelled demand drafts under a new NHB reporting rule.`,
  src: [SRC.deck, SRC.pl, SRC.scr, SRC.news],
};

// Loan book by segment (deck slide 37: Sep-26 / Jun-26 / Sep-25; staff loans excluded) and P&L/asset-quality lines.
const seg = { sal: [29224, 29048, 27586], senp: [14279, 13873, 12040], hl: [24388 + 10409, 24241 + 10113, 24255 + 9317] };
seg.oth = [0, 1, 2].map(i => seg.sal[i] + seg.senp[i] - seg.hl[i]);
const qy = a => [pc(a[0], a[1]), pc(a[0], a[2])];
const ops = {
  verticalsHead: 'Loan book, disbursements and run-down', geosHead: 'Income, costs and asset quality', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Loan book: total (₹${n0(act.aum)} cr)`, pc(act.aum, q1.aum), pc(act.aum, q2fy26.aum)],
    [`Salaried & professionals (₹${n0(seg.sal[0])} cr, 67%)`, ...qy(seg.sal)],
    [`Self-employed & non-professionals (₹${n0(seg.senp[0])} cr, 33%)`, ...qy(seg.senp)],
    [`Housing loans (₹${n0(seg.hl[0])} cr, 80%)`, ...qy(seg.hl)],
    [`Other loans: repairs, mortgage, top-up, sites (₹${n0(seg.oth[0])} cr)`, ...qy(seg.oth)],
    [`Disbursements (₹${n0(act.disb)} cr)`, pc(act.disb, q1.disb), pc(act.disb, q2fy26.disb)],
    ['Sanctions (₹2,604 cr)', pc(2604, 2795), pc(2604, 2680)],
    ['Prepayment + amortisation (₹1,795 cr)', pc(1795, 1857), pc(1795, 1661)],
  ],
  geos: [
    [`Interest income (₹${n0(act.ii)} cr)`, pc(act.ii, q1.ii), pc(act.ii, q2fy26.ii)],
    [`Interest expense (₹${n0(act.int)} cr)`, pc(act.int, q1.int), pc(act.int, q2fy26.int)],
    [`Net interest income (₹${n0(act.nii)} cr)`, pc(act.nii, q1.nii), pc(act.nii, q2fy26.nii)],
    [`Operating expenses (₹${n0(act.opex)} cr; depreciation ₹7.1 cr)`, pc(act.opex, q1.opex), pc(act.opex, q2fy26.opex)],
    [`Pre-provision op. profit (₹${n0(act.ppop)} cr)`, pc(act.ppop, q1.ppop), pc(act.ppop, q2fy26.ppop)],
    [`PAT (₹${n0(act.pat)} cr)`, pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    ['Gross NPA (₹392 cr)', pc(392, 376), pc(392, 373)],
    ['Borrowings (₹39,078 cr)', pc(39078, 38641), pc(39078, 36107)],
  ],
  kpis: [
    ['Loan yield / cost of borrowing / spread (%)', '9.84 / 7.03 / 2.81', '9.81 / 6.98 / 2.83', 'Q2FY26 10.08 / 7.17 / 2.91; FY27 guide: spread 2.75%+, NIM 3.75%+'],
    ['NIM / cost-to-income (%), company', '3.89 / 19.6', '3.81 / 19.5', 'Q2FY26 4.02 / 18.6'],
    ['Run-down, % of opening book', '4.17', '4.40', 'Q2FY26 4.28%; prepayments ₹655 cr in July, under ₹600 cr a month in Aug-Sep (MD)'],
    ['Disbursement loss in a branch\'s migration month', '70-75%', '–', '152 old branches migrated in Aug-Sep, 93 more on 1-Oct (slide 20)'],
    ['Gross / net NPA (%)', '0.90 / 0.42', '0.87 / 0.40', 'Sep-25 0.94 / 0.48; incremental NPA ₹35 cr in H1 (₹40 cr in H1FY26)'],
    ['Delinquency pool, % of loans', '8.41', '8.01', 'Sep-25 9.58%; SMA-0 up as the new system flags overdues daily'],
    ['Stage 3 cover: ECL / + overlay / + restructured (%)', '53 / 68 / 78', '–', 'Total provisions ₹526 cr (₹495 cr a year ago)'],
    ['Borrowings mix (%)', 'Banks 65, NCD 14, NHB 14, CP 6, deposits 1', '–', 'Sep-25: banks 57, NCD 22; undrawn lines ~₹2,500 cr; NHB ₹1,350 cr sanctioned at 6.6-6.7%'],
    ['ROA / ROE, annualised (%)', '2.42 / 17.1', '2.39 / 17.2', 'Q2FY26 2.46 / 18.4; debt-to-equity 6.1x (6.2x)'],
    ['Annual-reset loans, % of AUM', '12.4', '13.2', 'The rest reset quarterly: the 10 bp rate rise reaches them by 1-Jan-27'],
  ],
  src: [SRC.deck, SRC.call, SRC.pl],
};

// Verbatim from the 12-Oct-2026 call (Suresh Iyer, MD & CEO; transcript filed later).
const quotes = [
  'The month in which the implementation has happened, the disbursements, they have dropped in that particular branches by about 70% to 75%, and then the next month, again, it pushes back and it comes back to almost 80%-90% of the old disbursement.',
  'We are targeting for about INR3,500 crores in this quarter, and the balance in the next quarter.',
  'Some of the business is definitely lost, but some of it is already booked in and we are sitting on that, which will help us in the coming quarter.',
  'Obviously, the impact would be resultant would be around 12, 13 basis points, but we have done 10 this time. Maybe next time, we\'ll do 15 for a equivalent 25 basis points increase',
  'Overall, our credit costs, we have guided for 10 basis points and for the quarter, end of the quarter, it is about 9 basis points.',
  'See, next year at least we are internally looking at around INR16,000 crores disbursement for FY28. So that should translate to around 15% plus AUM growth for next year.',
  'It will have an impact where construction may slow down a little bit.',
].map(text => ({ who: 'Suresh Iyer, MD & CEO', text, src: SRC.call.t }));

const bp = a => a.map(v => Math.round(v * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan book (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income excl. fees (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rates in basis points (the page prints drivers to one decimal).
  drivers: [
    ['Loan-book growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Interest income / avg. loans, engine basis (bp)', bp(F0.yieldOnAum), bp(F.yieldOnAum)],
    ['Cost of funds, engine basis (bp)', bp(F0.costOfFunds), bp(F.costOfFunds)],
    ['Spread, engine basis (bp)', bp(F0.spread), bp(F.spread)],
    ['Opex (bp of avg. loans)', bp(F0.opexPct), bp(F.opexPct)],
    ['Credit cost (bp of avg. loans)', bp(F0.creditCost), bp(F.creditCost)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), mth0 = k => M0.forecast.dcf.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100);
const vsPat = pc(act.pat, est.pat), vsPl = pc(act.pat, pl.pat), vsOpex = pc(act.opex, est.opex), vsAum = pc(act.aum, est.aum), vsPpop = pc(act.ppop, est.ppop);
const dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const fwdBook = F.bvps[0] + (F.bvps[1] - F.bvps[0]) * 6.5 / 12; // book at Oct-27E, one year forward
const h1Pat = q1.pat + act.pat, h1Disb = q1.disb + act.disb, h2Need = 13000 - h1Disb, h2fy26 = 2727 + 3246;
const sprd = a => a.map(x => x.toFixed(2)).join(' / ');
const pbNow = CLOSE / pb.metric; // price ÷ our Sep-28E book, the target's basis
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-09', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `A core-system migration costs a quarter of growth; margins and costs hold. Loan growth cut to ${F.aumGrowth[0]}%, target ₹${n0(V.tp)}: ${rating}`,
  verdict: `Beat on profit, miss on growth. PAT ₹${n0(act.pat)} cr was ${rel(vsPat)} our ₹${n0(est.pat)} cr path and ${rel(vsPl)} PL Capital's ₹${n0(pl.pat)} cr, on a steady yield, lower costs and ₹7 cr of provisions; but the loan book grew only ${pc(act.aum, q1.aum)}% QoQ as the IT migration cut disbursements ${Math.abs(pc(act.disb, q2fy26.disb))}% YoY. We cut FY27E loan growth to ${F.aumGrowth[0]}% (was ${F0.aumGrowth[0]}%) and add the October repo hike to funding costs: EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])} for FY27-29E. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${CLOSE.toFixed(2)}, ${sg(upside)} to target: ${rating}.`,
  takeaways: [
    `Growth: loan book ₹${n0(act.aum)} cr, ${sg(pc(act.aum, q2fy26.aum))} YoY and ${sg(pc(act.aum, q1.aum))} QoQ (our path ${sg((g - 1) * 100)}). Disbursements ₹${n0(act.disb)} cr, ${sg(pc(act.disb, q2fy26.disb))} YoY: 152 branches moved to the new loan system in Aug-Sep (business falls 70-75% in a branch's migration month) and ₹29 cr of cancelled drafts were netted off under a new NHB rule. Run-down eased to 4.17% (Q1 4.40%). The ₹13,000 cr FY27 guide is kept: it needs ₹${n0(h2Need)} cr in H2, ${sg(pc(h2Need, h2fy26))} on H2FY26.`,
    `Margins and costs: NII ₹${n0(act.nii)} cr, ${sg(pc(act.nii, q2fy26.nii))} YoY; company NIM 3.89% (Q1 3.81%, a year ago 4.02%), loan yield 9.84% (+3 bp QoQ), cost of borrowing 7.03% (+5 bp). Opex ₹${n0(act.opex)} cr (cost-to-income 19.6%) was ${rel(vsOpex)} our path even as depreciation rose 79% YoY with the new system. PPOP ₹${n0(act.ppop)} cr, ${sg(pc(act.ppop, q2fy26.ppop))} YoY and ${rel(vsPpop)} our path.`,
    `Asset quality: provisions ₹${act.prov.toFixed(1)} cr (${ann(act, 'prov').toFixed(2)}% of loans, annualised; guide ~10 bp); gross NPA ${act.gnpa.toFixed(2)}% (Q1 ${q1.gnpa.toFixed(2)}%), net ${act.nnpa.toFixed(2)}%. The delinquency pool rose to 8.41% of loans (8.01%), partly because the new system flags overdues daily. PAT ₹${n0(act.pat)} cr, ${sg(pc(act.pat, q2fy26.pat))} YoY; EPS ₹${act.eps.toFixed(2)}.`,
    `What changed: the RBI raised the repo rate 25 bp on 7-Oct; Can Fin raised housing-loan rates 10 bp (decided 8-Oct, effective 12-Oct) against a 12-13 bp rise in its funding cost, and may pass 15 bp on the next hike. Management added an FY28 outlook (₹16,000 cr of disbursements, 15%+ loan growth). We cut FY27E loan growth to ${F.aumGrowth[0]}% and raise funding costs; lower opex and credit cost offset them in FY27E. Method and ${pb.mult}x Sep-28E book unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter confirms the initiation's growth problem, with a new cause: the book grew ${pc(act.aum, 42209)}% in H1 (H1FY26 3.8%) because the core-system migration cut disbursements, while run-down fell to 4.17% of the opening book. Profit was ${rel(vsPat)} our path: the loan yield held, opex was ${rel(vsOpex)} our path and provisions were ₹7 cr. H1 PAT ₹${n0(h1Pat)} cr is ${r1(h1Pat / F0.patAttrib[0] * 100)}% of our old FY27E.`,
    `Management needs ₹${n0(h2Need)} cr of H2 disbursements to hold its guide, and October is also hit (93 branches migrated on 1-Oct). We build ~₹2,950 cr in Q3 and ~₹3,950 cr in Q4 (FY27 ~₹11,850 cr, +12.5%) with ~4% run-down: loan growth ${F.aumGrowth.join(' / ')}% (was ${F0.aumGrowth.join(' / ')}%). The repo hike lifts funding cost ~12.5 bp by Q4 against 10 bp on loans: engine spread ${sprd(F.spread)}% (was ${sprd(F0.spread)}%). Opex falls 1-2 bp (IT staff move to sales without new hiring); FY27E credit cost 0.10%. EPS ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}; ROE ${F.roe.map(x => x.toFixed(1)).join(' / ')}%.`,
    `Upward: Q3 disbursements near the ₹3,500 cr target with run-down below 4%, or the next hike passed on at 15 bp. Downward: a second weak quarter, a spread below the 2.75% guide, or drought-led delinquencies. At ${pbNow.toFixed(2)}x our Sep-28E book the stock is fairly priced for ${F.aumGrowth[0]}-14% growth and a ~16% ROE.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric).toFixed(1)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${jpb.mult.toFixed(2)}x Sep-27E book: (ROE 16 − g 8) ÷ (Ke ${r1(V.ke)} − g 8)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 16%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book = Can Fin's own forward P/B median since Apr-2021 (1.78x) × the housing-finance set's 35.4% de-rating; slower growth changes earnings, not that evidence. BVPS ₹${mth0('pb').metric.toFixed(1)} → ₹${pb.metric.toFixed(1)}; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${rel(upside)} the ₹${CLOSE.toFixed(2)} close: ${rating}. The stock rose ${dayMove.toFixed(1)}% on 12-Oct, with LIC Housing (+3.0%) and PNB Housing (+3.6%). PL Capital (BUY ₹1,090, 1.7x) is far above us: the sector-relative multiple, flagged at initiation.`,
    scen: [['Bear', SC.bear.tp, `0.95x: loan growth ${F.aumGrowth.map(x => x - 4).join('/')}%, yield −15 bp, credit cost +15 bp; ROE 14%`], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, `1.3x: loan growth ${F.aumGrowth.map(x => x + 3).join('/')}%, yield +10 bp, opex and credit cost −3 bp; ROE 18%`]],
  },
  risks: [
    'Growth: Q3 needs ~₹3,500 cr (+28% YoY) with 93 branches migrating in October; another weak quarter takes FY27 below 10%.',
    'Funding: ~65% of borrowings float; the hike costs 12-13 bp against 10 bp passed on; new NCDs cost ~8.3%.',
    'Asset quality: delinquency pool 8.41%; drought in Karnataka and Maharashtra; self-employed share up to 33%.',
    `Upside: higher rates cut prepayments; IT-led productivity; a sector re-rating (each 0.1x of P/B is ~₹${Math.round(pb.metric / 10)}).`,
  ],
  estimates,
  keyFinNote: 'Lender layout: Revenue = interest income plus fees; "EBITDA" is the engine\'s proxy (profit after credit cost, before depreciation and tax), not a lender metric.',
  asOfNote: 'Written with information public by the close on 12-Oct-2026: the Q2FY27 results and investor presentation (filed 9-Oct-2026), results-day news, the earnings call held on the afternoon of 12-Oct-2026 (quotes from the transcript filed later), PL Capital\'s 12-Oct-2026 result note (its pre-results Q2 estimate is the consensus column) and the 12-Oct-2026 closing price (NSE bhavcopy). The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${r1(est.pat)} vs act ${act.pat} (${sp(vsPat)}); vs PL ${sp(vsPl)}; est NII ${r1(est.nii)} act ${act.nii}; est opex ${r1(est.opex)}; est prov ${r1(est.prov)}; est AUM ${Math.round(est.aum)}; EPS chg ${chgEps.map(r1).join('/')}; fwd P/B ${r1(CLOSE / fwdBook)}x`);
