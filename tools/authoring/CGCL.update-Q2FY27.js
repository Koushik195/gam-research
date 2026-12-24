// Capri Global Capital Q2FY27 results update (dated 30-Oct-2026: results and investor presentation filed with BSE/NSE on
// 28-Oct-2026 at 15:49 IST, revised presentation 29-Oct 11:22 IST, earnings call 29-Oct-2026 after market hours, concluding
// 17:07 IST; Friday 30-Oct-2026 is the first trading day after the call).
// Writes data/raw/CGCL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/CGCL.json; the old (initiation) figures from the frozen initiation model public/frozen/CGCL.json and
// history.json. Usage: node src/model.js CGCL && node tools/authoring/CGCL.update-Q2FY27.js && node src/model.js CGCL
// Do NOT run tools/authoring/CGCL.js (or its parts) after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'CGCL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Capri Global Capital, "Q2 & H1 FY27 Earnings Presentation", filed with BSE/NSE 28-Oct-2026 (revised 29-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/75114651-d1e6-4ee8-b2e2-e2949637831a.pdf' },
  call: { t: 'Capri Global Capital Q2FY27 earnings call, 29-Oct-2026 (transcript filed with BSE/NSE on 3-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/07797bfa-11f9-4ef5-a831-ebeae4fd7a24.pdf' },
  scr: { t: 'Screener.in (consolidated quarterly results; closing price)', url: 'https://www.screener.in/company/CGCL/consolidated/' },
};

// Quarterly P&L on the engine's basis (consolidated, Screener; ₹ cr). Revenue = interest income + fees and other operating
// income (car-loan fees gross); opex = Screener expenses + depreciation − provisions (includes car-loan payouts);
// provisions = ECL + write-offs (presentation p31). PBT reconciles to the reported figure within ₹1 cr.
// AUM = on-book loans ('assets under financing activities', presentation p32), the model's basis.
const q1 = { aum: 31286, rev: 1576, ii: 1323, int: 587, opex: 496 + 29 - 62, prov: 62, oi: 5, pbt: 470, pat: 353, eps: 3.67 };
const q2fy26 = { aum: 20822, rev: 1122, ii: 885, int: 406, opex: 378 + 26 - 31, prov: 31, oi: 2, pbt: 314, pat: 236, eps: 2.45 };
const act = { aum: 34079, rev: 1786, ii: 1465, int: 652, opex: 548 + 30 - 79, prov: 79, oi: 2, pbt: 557, pat: 418, eps: 4.35 };
q1.avg = (28150 + q1.aum) / 2; act.avg = (q1.aum + act.aum) / 2; // Mar-26 on-book ₹28,150 cr
for (const o of [q1, q2fy26, act]) { o.nii = o.rev - o.int; o.ppop = o.nii - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): on-book loans compound evenly from the Q1 actual to the FY27E
// ₹39,410 cr (+40%). Each P&L line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average loans; other income a third.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.rev - est.int; est.ppop = est.nii - est.opex; est.pbt = est.ppop - est.prov + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
const ann = (o, k) => (o.avg ? o[k] * 4 / o.avg * 100 : null);
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'On-book loans (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Revenue incl. fees (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net income incl. fees (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Net income / avg. loans, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: null, q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions incl. write-offs (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. loans (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: null, q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Gross Stage 3 (%)', a: 1.25, e: null, c: null, y: 1.28, q: 1.06, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: on-book loans compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+40%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average loans (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, ${r1(F0.sharesOut[0])} cr shares. Lines are consolidated (Screener basis: car-loan fees gross, their payouts in opex) with provisions (ECL + write-offs) from the presentation; opex includes depreciation. Ratios are GAM's on average on-book loans (company: NIM 9.6%, credit cost 0.8% of average total assets). Gross Stage 3 = ₹434 cr ÷ gross loans ₹34,794 cr (company rounds to 1.2%). Headline AUM incl. co-lending: ₹43,879 cr (+62% YoY, +9% QoQ). Higher is worse for finance cost, opex, provisions, credit cost and Stage 3: read their tags inversely. No pre-results consensus was found (web search unavailable to us on the day).`,
  src: [SRC.ppt, SRC.scr],
};

// AUM by product (₹ cr, incl. co-lending/DA): Q1FY27, Q2FY27, Q2FY26. The page labels the two tables "Industry vertical" and
// "Geography" and the columns "QoQ CC" / "YoY CC": here they are AUM by product and co-lending/DA AUM, growth QoQ and YoY in %.
const aum = [['Gold loans', 19179, 21004, 10407], ['Housing (CGHFL)', 7815, 8325, 5972], ['Construction finance', 6332, 7503, 4969], ['MSME (incl. micro-LAP, solar)', 6779, 7016, 5602], ['Total AUM', 40112, 43879, 27040]];
const clm = [['Gold co-lending', 5649, 6305, 3760], ['MSME co-lending', 1403, 1495, 1092], ['Housing co-lending', 1075, 1283, 825], ['Total co-lending/DA', 8126, 9083, 5677], ['On-book loans', 31286, 34079, 20822]];
const gr = ([k, a, b, c]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), r1((b / c - 1) * 100)];
const ops = {
  verticals: aum.map(gr),
  geos: clm.map(gr),
  kpis: [
    ['Yield on net advances, company (%)', '17.5', '17.0', 'Gold 19.1% (18.8%); MSME 16.7%; housing 13.7%'],
    ['Cost of borrowings, company (%)', '9.2', '9.1', 'After a 25 bp repo hike; US$300 m GMTN bond raised in H1'],
    ['NIM / spread, company (%)', '9.6 / 8.3', '9.7 / 7.9', 'NIM on average interest-earning assets'],
    ['Cost-to-income, company (%)', '41.4', '44.0', 'Q2FY26 49.4%; 176 branches and 1,477 staff added'],
    ['Credit cost, % avg. total assets', '0.8', '0.7', 'Guide 0.6-0.9% "on a sustainable basis"'],
    ['Gross / net Stage 3 (%)', '1.2 / 0.8', '1.1 / 0.6', 'Gold Stage 3 up ₹126 cr; construction finance ~0%'],
    ['Stage 2, % gross loans', '7.1', '3.8', 'Up ₹1,266 cr, all gold (short-tenure products, discontinued)'],
    ['Stage 3 coverage (%)', '33.3', '43.2', 'Gold 19%, MSME 45%, housing 38%, CF 50%'],
    ['RoAE / RoAA (%)', '21.6 / 4.4', '19.1 / 4.1', 'Q2FY26 14.4 / 4.0'],
    ['CRAR standalone / D/E (x)', '22.7% / 3.8', '24.7% / 3.7', 'Housing subsidiary CRAR 27.8%'],
    ['Branches (gold)', '1,609 (1,154)', '1,433 (1,000)', '~500 gold branches planned in FY27'],
    ['Car-loan originations (₹ cr)', '3,601', '3,283', '+27% YoY'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rajesh Sharma, MD', 'So FY\'27 guideline in terms of AUM, we are maintaining guidance at about Rs. 50,000 crores. Since we have already reached about Rs. 44,000 crores AUM, we may slightly do better ... And as far as the profit after tax is concerned, I think we will be about Rs. 1,600 crores.', 'call'],
  ['Rajesh Sharma, MD', 'Our gross Stage-2 assets spiked by Rs. 1,266 crores, which is entirely attributable to gold loan Stage-2 spike by similar levels and is temporal in nature.', 'call'],
  ['Rajesh Sharma, MD', 'We are quite confident that by end of the next quarter, this will significantly come down because those schemes where repayment or interest due was between 1, 2 and 3 months, those have been reduced.', 'call'],
  ['Rajesh Sharma, MD', 'Our credit costs for the quarter stood at 0.8%, and we expect to maintain credit costs in the range of 0.6% to 0.9% level on a sustainable basis going forward.', 'call'],
  ['Sanjeev Srivastava, CRO', 'As far as gold loan is concerned, obviously the branches that are in semi-urban and rural areas, we have seen initial signs of some stress there.', 'call'],
  ['Rajesh Sharma, MD', 'If implemented, the new draft guidelines, while FY \'27 may not likely see much impact, we expect return on average equity for FY \'28 and \'29 to decline by about 1% at consolidated level.', 'call'],
  ['Rajesh Sharma, MD', 'So MCLR goes up by 15-20 basis, to that extent yes, it will increase.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'On-book loans (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Provisions (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['On-book loan growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on loans (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Fee income (bp of avg. loans)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Opex (bp of avg. loans)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. loans)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Record profit, but gold Stage 2 doubles: FY27E up 9%, FY28-29E trimmed; target ₹${n0(V.tp)} unchanged, upgrade to BUY on price`,
  verdict: `A clear beat on profit: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (+${r1(v(act.pat, est.pat))}%) on faster growth, higher yields and fees and lower opex, with a weaker quality signal (gold Stage 2 7.1% of loans). We raise FY27E PAT ${sp(chgPat[0])} to management's ~₹1,600 cr but trim FY28-29E ${sp(chgPat[1])} / ${sp(chgPat[2])} for higher credit and funding costs. Target ₹${n0(V.tp)} (unchanged); the stock has fallen to ₹${r1(M.price.last)}, ${Math.round(upside)}% upside: BUY (from HOLD).`,
  takeaways: [
    `PAT ₹${n0(act.pat)} cr (+${r1(v(act.pat, q2fy26.pat))}% YoY, +${r1(v(act.pat, q1.pat))}% QoQ), ${r1(v(act.pat, est.pat))}% above our path; RoAE 21.6%. Headline AUM ₹43,879 cr (+62% YoY, +9% QoQ), gold +102% YoY to ₹21,004 cr; on-book loans +${r1(v(act.aum, q1.aum))}% QoQ (our path +${r1((g - 1) * 100)}%). Yield on advances 17.5% (Q1 17.0%), cost of borrowings 9.2% (9.1%).`,
    `Operating leverage: opex +${r1(v(act.opex, q1.opex))}% QoQ against net income +${r1(v(act.nii, q1.nii))}%, cost-to-income 41.4% (Q1 44.0%) despite 176 new branches. Fees ₹${n0(act.rev - act.ii)} cr (Screener basis) helped by insurance (+82% YoY) and ₹21 cr of treasury gains.`,
    `The blemish is gold asset quality: Stage 2 rose ₹1,266 cr to 7.1% of loans (3.8%), Stage 3 to 1.2% (1.1%) and coverage fell to 33% (43%), blamed on short-tenure gold products launched after the RBI's April-2026 rules (now discontinued); the CRO sees "initial signs of some stress" in rural gold branches. Provisions ₹${act.prov} cr = ${ann(act, 'prov').toFixed(2)}% of average loans (Q1 ${ann(q1, 'prov').toFixed(2)}%).`,
    `What changed: we raise FY27E growth, yield and fees and lower opex (FY27E PAT ₹${n0(F.patAttrib[0])} cr, in line with the ~₹1,600 cr guided), but lift credit cost 10-15 bp and cost of funds 10-20 bp and cut FY28-29E fees 10 bp (co-lending income now spread over the loan life; IRDAI draft). Sep-28E book is unchanged, so is the ${pb.mult}x P/B target; the 7% fall in the share price since 30-Sep moves the rating to BUY.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the earnings half of our initiation thesis. Profit is running ahead of the path we drew: H1 PAT ₹771 cr is 52% of our old FY27E, yields rose instead of easing, and the operating leverage we expected from the 2023-25 branch build is arriving faster (cost-to-income 41% vs a 44-45% guide). Management now guides ~₹1,600 cr of FY27 PAT; our FY27E moves to that level.',
    'It weakens the risk half a little. We flagged gold as the swing factor; Stage 2 doubled in one quarter. The explanation (monthly and bi-monthly repayment products tripping overdue buckets) is plausible and other gold lenders reported the same, and with portfolio LTV ~70% losses should be small. But Stage 3 coverage on gold is only 19%, rural stress has started, and the company is adding ~500 gold branches this year whose books are unseasoned. We assume credit cost of 1.0% of average loans for FY27-28E (was 0.85-0.9%) and will look for Stage 2 to fall in Q3, as management promised.',
    `Funding and fees are the other changes. About 70% of borrowings are bank loans on MCLR, so the repo hike reaches Capri over 6-12 months (management: +15-20 bp per MCLR reset); and from FY28 co-lending income is booked over the loan life while the IRDAI draft could cost ~1 pp of ROE (management). Net, FY28-29E PAT falls ${Math.abs(r1(chgPat[1]))}-${Math.abs(r1(chgPat[2]))}%, ROE stays ~20%, and FY28E book per share is ₹${r1(F.bvps[1])} (was ₹${r1(F0.bvps[1])}): the target does not move. The stock does: it is ${r1((1 - M.price.last / prev.price) * 100)}% below our 30-Sep price, so the same target now gives ${Math.round(upside)}% upside.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 18 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 18%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 2.6x, bear 2.0x), set at initiation from Capri's own issue-neutral forward P/B history and the listed-lender de-rating. The quarter does not change that evidence: ROE ~20% is inside the range the multiple was set on, and the better near-term earnings are offset by the higher gold-credit risk. Sep-28E book is ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 30-Oct-2026 close of ₹${r1(M.price.last)}; implied ~${r1(V.tp / pe.metric)}x Sep-28E EPS. The stock closed ₹235.8 on 23-Oct and ₹230.2 on 30-Oct (Screener weekly series): the market weighed the Stage 2 rise against the profit beat. We found no post-results broker target (web search unavailable to us on the day).`,
    scen: [['Bear', SC.bear.tp, '2.0x: gold-price fall and rural stress, credit cost ~1.5%, growth +30/20/15%; long-run ROE 14%'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '2.6x: ₹65,000 cr AUM by FY28 with faster on-book growth, Stage 2 normalises in Q3, credit cost 0.7-0.8%; long-run ROE 20%']],
  },
  risks: [
    'Gold asset quality: Stage 2 at 7.1% of loans must fall in Q3 as guided; a gold-price correction (LTV on new loans 74%) or rural drought stress would turn it into Stage 3 with only 19% coverage on gold.',
    'Branch expansion: ~500 new gold branches in FY27 carry cost before they earn and unseasoned books.',
    'Rates: ~70% of borrowings reprice with MCLR over 6-12 months; further repo hikes would squeeze spreads.',
    'Regulation: the IRDAI draft on loan-linked insurance (management: ~1 pp of FY28-29 ROE), co-lending income now booked over the loan life.',
    'Capital: leverage rises toward ~4.9x loans to equity by FY29E with no equity raise in our numbers; a raise would dilute EPS and ROE.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the results and investor presentation filed on 28-Oct-2026 (revised 29-Oct), the earnings call held on 29-Oct-2026 (the transcript was filed on 3-Nov-2026 and is quoted for the call held on 29-Oct) and the 30-Oct-2026 closing price (Screener.in). No consensus or broker figures are used. On the call the MD said the results were announced on 27-Oct; the exchange filings are dated 28-Oct, which we use. Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; AUM ${Math.round(est.aum)}; rev ${Math.round(est.rev)} vs ${act.rev}`);
