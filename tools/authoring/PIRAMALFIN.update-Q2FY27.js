// Piramal Finance Q2FY27 results update (dated 21-Oct-2026: results and earnings call on Monday 19-Oct-2026; Tuesday 20-Oct-2026
// was a market holiday (Dussehra: no NSE close in Screener's daily series), so Wednesday 21-Oct-2026 is the next trading day).
// Writes data/raw/PIRAMALFIN/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/PIRAMALFIN.json; the old (initiation) figures from the frozen initiation model public/frozen/PIRAMALFIN.json and history.json.
// Usage: node src/model.js PIRAMALFIN && node tools/authoring/PIRAMALFIN.update-Q2FY27.js && node src/model.js PIRAMALFIN
// Do NOT run tools/authoring/PIRAMALFIN.js (or its parts) after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'PIRAMALFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-21';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Piramal Finance Q2 FY27 investor presentation, 19-Oct-2026 (consolidated income statement, balance sheet, asset classification; copy from the BSE filing of the same deck)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cd1a8c4f-6062-4df7-a835-3f7eb456dffe.pdf' },
  call: { t: 'Piramal Finance Q2 and H1 FY27 earnings call, 19-Oct-2026 (webcast; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=6523388e-f071-4417-af18-463eae5bc618.pdf' },
  news: { t: 'Kotak Neo, "Piramal Finance Q2 FY27 results: profit jumps 67% to ₹545 crore" (results day, 19-Oct-2026)', url: 'https://www.kotakneo.com/news/stocks/piramal-finance-q2-fy-27-results/' },
  mosl: { t: 'Motilal Oswal, Piramal Finance Q2FY27 result update (BUY, ₹2,470, Sep-28E SoTP), via Investment Guru India, 21-Oct-2026', url: 'https://investmentguruindia.com/newsdetail/buy-piramal-finance-ltd-for-the-target-rs-2-470-by-motilal-oswal-financial-services-ltd785556' },
  emkay: { t: 'Emkay Global, Piramal Finance Q2FY27 result update (ADD, ₹2,100, 1.3x Sep-28E book), via Investment Guru India, 21-Oct-2026', url: 'https://investmentguruindia.com/newsdetail/add-piramal-finance-ltd-for-the-target-rs-2-100-by-emkay-global-financial-services-ltd472607' },
  scr: { t: 'Screener.in (consolidated quarterly results; daily closing price for 21-Oct-2026)', url: 'https://www.screener.in/company/PIRAMALFIN/consolidated/' },
};

// Actuals on the company's consolidated income statement (presentation p41; ₹ cr). Total income = NII + other income
// (fees, dividends, other). PBT includes associates (Pramerica Life, alternatives). Q1FY27 interest income and provisions as
// restated (~₹5 cr lower each). Q2FY26 PBT before ₹81 cr of exceptional items (merger costs, a one-off tax); its AUM is derived
// from the reported +24% YoY. EPS from Screener (QIP shares from 31-Aug-2026).
const act = { aum: 113112, ii: 3358, ie: 1828, oi: 237, opex: 921, prov: 302, assoc: 37, pbt: 580, pat: 545, eps: 22.76 };
const q1 = { aum: 106900, ii: 3174, ie: 1736, oi: 251, opex: 889, prov: 455, assoc: 99, pbt: 443, pat: 461, eps: 20.25 };
const q2fy26 = { aum: Math.round(113112 / 1.24), ii: 2702, ie: 1570, oi: 196, opex: 813, prov: 248, assoc: 63, pbt: 330, pat: 327, eps: 14.42 };
q1.avg = (101230 + q1.aum) / 2; act.avg = (q1.aum + act.aum) / 2; q2fy26.avg = (q1.aum / 1.25 + q2fy26.aum) / 2; // Mar-26 ₹1,01,230 cr; Jun-25 = Jun-26 / 1.25
for (const o of [q1, q2fy26, act]) { o.nii = o.ii - o.ie; o.ti = o.nii + o.oi; o.ppop = o.ti - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): AUM compounds evenly from the Q1 actual to the FY27E ₹1,26,538 cr.
// Each line = (FY27E total − Q1 actual) spread over Q2-Q4 in proportion to average AUM. Engine basis = Screener: Q1 revenue
// ₹3,356 cr, finance cost ₹1,734 cr, opex (expenses + depreciation − provisions) ₹884 cr, non-operating income ₹160 cr; the
// company's Q1 lines match within ~₹5 cr except other income (Screener puts ~₹60 cr of it below the line). Tax 0% (initiation).
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const aumQ = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + aumQ[0]) / 2, (aumQ[0] + aumQ[1]) / 2, (aumQ[1] + aumQ[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: aumQ[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.ie = (F0.interest[0] - 1734) * share;
est.nti = (F0.nti[0] - (3356 - 1734)) * share; est.opex = (F0.opex[0] - 884) * share; est.prov = (F0.provisions[0] - q1.prov) * share;
est.nonop = (F0.otherIncome[0] - 160) / 3; est.assoc = est.nonop * q1.assoc / 160;
est.pbt = est.nti - est.opex - est.prov + est.nonop; est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / F0.sharesOut[0];
est.nii = est.ii - est.ie; est.ppop = est.pbt + est.prov - est.assoc; est.ti = est.ppop + est.opex;
const ann = (o, k) => o[k] * 4 / o.avg * 100;
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Interest expense (₹ cr)', a: act.ie, e: est.ie, c: null, y: q2fy26.ie, q: q1.ie, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Total income (₹ cr)', a: act.ti, e: est.ti, c: null, y: q2fy26.ti, q: q1.ti, f: 'n0' },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Provisions & FV loss (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: ann(q2fy26, 'prov'), q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT incl. associates (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'GNPA (%)', a: 2.4, e: null, c: null, y: 2.6, q: null, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+25%); each line = FY27E less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); associates at Q1's share of non-operating income; tax 0%; ${r1(F0.sharesOut[0])} cr shares. Actuals are the company's consolidated income statement (total income = NII + fees and other income; PBT includes associates). Q2FY26 PBT before ₹81 cr of exceptional items; Q2FY26 AUM derived from the reported +24% YoY. Credit cost is GAM's calculation on total AUM (company: 1.1%, growth business 1.5%). Higher is worse for interest expense, opex, provisions, credit cost and GNPA: read their tags inversely. No pre-results consensus poll was found; Motilal Oswal called PAT and NII in line with its estimates, PPOP ~10% below.`,
  src: [SRC.ppt, SRC.scr, SRC.mosl],
};

// AUM by book and disbursements (₹ cr). The page labels the tables "Industry vertical" and "Geography" and the columns
// "QoQ CC" / "YoY CC": here they are AUM by book and Q2 disbursements, growth QoQ and YoY in %.
const ops = {
  verticals: [
    ['Retail (₹97,462 cr)', r1(v(97462, 91249)), 30.0],
    ['  of which mortgages: HL + LAP (₹64,650 cr)', null, 27.0],
    ['  of which unsecured: PL, UBL, digital, micro (₹23,764 cr)', null, 46.0],
    ['Wholesale 2.0 (₹13,978 cr; RE : mid-market 68 : 32)', r1(v(13978, 106900 - 91249 - 2453)), 24.0],
    ['Legacy (₹1,673 cr; 1.5% of AUM)', -32.0, -69.0],
    ['Total AUM (₹1,13,112 cr)', r1(v(act.aum, q1.aum)), 24.0],
  ],
  geos: [
    ['Retail disbursements', null, 34.0],
    ['Wholesale disbursements (₹2,615 cr; repayments ₹1,889 cr)', null, 28.0],
  ],
  kpis: [
    ['Net income margin, company / growth (%)', '6.5 / 6.8', '6.5 / 6.8', '+35 bp YoY; legacy run-off closes the gap'],
    ['Cost of borrowing, stock (%)', '8.79', '8.80', 'Incremental long-term 8.46% in H1FY27 (8.67% H2FY26)'],
    ['Retail opex / AUM (%)', '3.48', '3.53', '−41 bp YoY; company cost-to-income 52.1% (Q2FY26 61.2%)'],
    ['Growth-business credit cost (%)', '1.5', '1.6', 'Company 1.1% after ₹90 cr legacy write-backs'],
    ['GNPA / NNPA (%)', '2.4 / 1.7', '', 'Q2FY26 GNPA 2.6%; retail 90+ dpd 0.7%'],
    ['Growth-business RoAUM, ann. (%)', '2.0', '', 'Q2FY26 1.7%; FY27 exit-quarter target ~2.5%'],
    ['Net worth (₹ cr) / CRAR (%)', '31,180 / 20.1', '28,906 / 18.85', 'QIP ₹2,100 cr; promoter warrants ₹1,750 cr (25% paid)'],
    ['AUM / equity (x)', '3.6', '3.7', 'Medium-term goal 4.5-5x'],
    ['Branches (gold / rural)', '838 (100 / 203)', '(67 / 178)', '200 gold branches targeted by Mar-27'],
    ['Customers (m)', '6.5', '', '+26% YoY; 30% of unsecured disbursements from cross-sell'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Jairam Sridharan, MD & CEO', 'With our Growth AUM at 98.5% of the total AUM now and scaling up at 30-plus percent year-on-year for the past several quarters, we remain on track for our FY27 and FY28 AUM growth expectations.', 'call'],
  ['Jairam Sridharan, MD & CEO', 'Despite the way market rates have moved in recent months and the RBI\'s recent and likely upcoming repo hikes, we believe that our overall cost of borrowing at Piramal Finance on a stock basis will continue to be at similar or lower levels over the next 12 months.', 'call'],
  ['Jairam Sridharan, MD & CEO', 'If the consultation paper is implemented as it is with an effective date of 1st April 2027, we estimate a gross reduction in insurance commissions, potentially having 18 to 24 basis points of impact on FY28 return on assets.', 'call'],
  ['Jairam Sridharan, MD & CEO', 'In the near term, the company remains confident of meeting our earlier stated FY27 profit growth guidance of 50% profit growth year-on-year.', 'call'],
  ['Jairam Sridharan, MD & CEO', 'Today, presence of a gold loan on files is not yet an indicator of higher risk in the portfolio. However, we believe that these data points that I just shared are worth noting and tracking.', 'call'],
  ['Vikash Singhla, CFO', 'In Q2, along with the reduction in legacy book, we had a profit of INR90 crores from recovery in legacy business. With this, the company\'s overall credit cost was at 1.1% versus 1.8% in Q1 FY27.', 'call'],
  ['Yesh Nadkarni, CEO, Wholesale Lending', 'The strong prepayment trend continues as we have seen over the past few quarters as well and is proving to be a growth headwind for our wholesale business, but it also highlights robust portfolio performance.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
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
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Fee income (bp of avg. AUM)', F0.feePct.map(x => x * 100), F.feePct.map(x => x * 100)],
    ['Opex (bp of avg. AUM)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Tax rate (%)', F0.taxRate, F.taxRate],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-19', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Growth on track, legacy write-backs flatter credit cost; costs and tax trim FY28-29E ~12%. SELL, target ₹${n0(V.tp)}`,
  verdict: `In line on PBT, a miss on PAT and PPOP: PBT ₹${n0(act.pbt)} cr vs our ₹${n0(est.pbt)} cr, PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (a ₹35 cr tax charge), with ₹90 cr of legacy write-backs covering higher opex. We cut PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E; book barely moves, so the target eases to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)}, ${Math.round(upside)}% downside: SELL retained.`,
  takeaways: [
    `AUM ₹${n0(act.aum)} cr, +24% YoY and +${r1(v(act.aum, q1.aum))}% QoQ, exactly on our path (₹${n0(est.aum)} cr). Retail +30% YoY (unsecured +46%, now 21% of AUM; mortgages +27%), disbursements +34%; wholesale +24% despite repayments at 72% of disbursements; legacy down 32% QoQ to ₹1,673 cr.`,
    `NII ₹${n0(act.nii)} cr (+35% YoY), ${r1(v(act.nii, est.nii))}% above our path; NIM 6.5% flat QoQ. But opex ₹${n0(act.opex)} cr (${sp(v(act.opex, est.opex))} vs ours) and lower other income left PPOP ₹${n0(act.ppop)} cr ${r1(Math.abs(v(act.ppop, est.ppop)))}% below. Provisions ₹${n0(act.prov)} cr (credit cost ${ann(act, 'prov').toFixed(2)}%, our ${ann(est, 'prov').toFixed(2)}%) include ~₹90 cr of legacy write-backs; growth-book credit cost 1.5%.`,
    `Asset quality steady: GNPA 2.4% / NNPA 1.7%, retail 90+ at 0.7%. Watch-points from the CEO: IT-sector home loans in South India (persisting, not spreading) and the spread of outside gold loans on customer files (>35%).`,
    `What changed: we lower FY27-29E PAT by ${r1(Math.abs(chgPat[0]))}% / ${r1(Math.abs(chgPat[1]))}% / ${r1(Math.abs(chgPat[2]))}%: opex +5-15 bp, cost of funds +5-15 bp, fees −10 bp from FY28 (IRDAI commission caps: 18-24 bp gross ROA hit per management), lower associate income and a 2% tax charge, partly offset by lower FY27-28E credit cost. Method and 1.2x Sep-28E P/B unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the growth half of the thesis and none of the valuation half. AUM, disbursements and asset quality were on or ahead of our path; the legacy book is nearly gone and, as management says, the reduction was PBT-neutral. Management reiterated ~25% AUM growth, ~50% PAT growth and a ~2.5% exit RoAUM for FY27, and expects the stock cost of borrowing to hold as ₹37,500 cr of older debt matures over 18 months, a real hedge in a hiking cycle.',
    `The quality of earnings is weaker than the headline. Credit cost of 1.1% relied on ~₹90 cr of legacy write-backs (used, per the CEO, "to create other buffers elsewhere"); on the growth book it was 1.5%. Opex is not falling as fast as we assumed: H1 company opex is ~3.38% of AUM against our 3.15% for FY27E, while 100 more gold branches are coming. Associates fell (alternatives a loss), and Q2 carried a ₹35 cr tax charge outside the DHFL-loss shield. From FY28 the proposed IRDAI caps take 18-24 bp of ROA gross; the Pramerica Life stake and lower sales incentives recoup part, so we take ~10 bp net.`,
    `Net, PAT ${sp(chgPat[0])} / ${sp(chgPat[1])} / ${sp(chgPat[2])} for FY27-29E and ROE of ${r1(F.roe[0])}% / ${r1(F.roe[1])}% / ${r1(F.roe[2])}%: still well below our 13.7% cost of equity. FY27E PAT of ₹${n0(F.patAttrib[0])} cr is +${r1((F.patAttrib[0] / 1506 - 1) * 100)}% YoY, a little short of the ~50% guidance. Book per share barely changes (₹${r1(pb.metric)} Sep-28E vs ₹${r1(pb0.metric)}), and so neither does a book-based target. The stock rose 3.6% on 21-Oct to ₹${n0(M.price.last)}, 1.3x FY28E book.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 13 − g 10) ÷ (Ke ${r1(V.ke)} − g 10)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 13%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (the stock's own forward P/B median since listing, adjusted for the lender set's de-rating; bull 1.4x, bear 0.95x). The quarter does not change that evidence: ROE stays in high single digits against a 13.7% cost of equity. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside))}% below the 21-Oct-2026 close of ₹${n0(M.price.last)}. The post-results broker targets we found are all above ours: Emkay ADD ₹2,100 (1.3x Sep-28E book) and Motilal Oswal BUY ₹2,470 (Sep-28E sum of the parts); the street pays for the growth and the ROA path to ~2.5%, we pay for the ROE.`,
    scen: [['Bear', SC.bear.tp, '0.95x: credit cycle turns on unsecured, MSME and IT-salaried books, credit cost ~2.3%, growth mid-teens'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.4x: AUM +28/24/23%, funding and opex fall faster, credit cost ~1.3%; long-run ROE 15%']],
  },
  risks: [
    'Upside: guidance delivered (25% AUM, 50% PAT growth, 2.5% exit RoAUM) and the market keeps paying 1.3-1.6x book for growth, as the street does; non-dilutive regulatory capital release lifts ROE.',
    'Credit: IT-sector home-loan stress in South India, rising outside gold loans on customer files, and fast unsecured growth (+46% YoY) could lift growth-book credit cost above 1.5% once legacy write-backs end.',
    'Fees: the IRDAI cap on loan-linked insurance commissions (consultation of 23-Sep-2026) could cost more than the ~10 bp net we assume from FY28.',
    'Rates: further repo hikes; one-third of borrowings are market-linked, and loan pricing lags funding by ~1 year.',
    'Capital: warrants (₹1,750 cr) convert within 18 months; leverage at 3.6x keeps ROE low until it rises towards 4.5-5x.',
  ],
  estimates,
  asOfNote: `Written with information public by the close on 21-Oct-2026: the 19-Oct-2026 results and investor presentation, the earnings call held on 19-Oct-2026 (quoted for the call; the transcript was filed later), results-day news, two broker notes of 21-Oct-2026 and the 21-Oct-2026 closing price (Screener.in daily series; 20-Oct-2026 was a market holiday). The Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric) and is on Screener\'s consolidated basis; its EPS divides PAT by the 30-Sep share count (22.67 cr); our EPS on the post-QIP share count (23.7 cr, 24.5 cr after the warrants) is in Change in Estimates (₹${r1(F.eps[0])} / ${r1(F.eps[1])} / ${r1(F.eps[2])}). The footnote under the table on FY26 one-offs is the page template\'s and does not apply to Piramal Finance (FY26 PAT ₹1,506 cr included ~₹1,326 cr of Imaging and Shriram Life gains offset by ~₹1,168 cr of legacy provisions); the sidebar\'s Bloomberg code and \'P/E\' method label are template defaults: the method is P/B on Sep-28E book.`,
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; PBT ${Math.round(est.pbt)} vs ${act.pbt}; NII ${Math.round(est.nii)} vs ${act.nii}; TI ${Math.round(est.ti)} vs ${act.ti}; opex ${Math.round(est.opex)} vs ${act.opex}; prov ${Math.round(est.prov)} vs ${act.prov}; PPOP ${Math.round(est.ppop)} vs ${act.ppop}; AUM ${Math.round(est.aum)}; chgPat ${chgPat.map(r1)}`);
