// Mahindra & Mahindra Financial Services Q2FY27 results update (dated 22-Oct-2026: results and presentation filed with
// NSE/BSE on 21-Oct-2026 at 18:00 IST, after market hours; earnings call 18:30-19:43 IST the same evening; Thursday
// 22-Oct-2026 is the next trading day). Writes data/raw/M&MFIN/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/M&MFIN.json; the old (initiation) figures from the frozen
// initiation model public/frozen/M&MFIN.json and history.json.
// Usage: node src/model.js M&MFIN && node tools/authoring/M&MFIN.update-Q2FY27.js && node src/model.js M&MFIN
// Do NOT run tools/authoring/M&MFIN.js (or its parts) after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'M&MFIN';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-22';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);

const SRC = {
  ppt: { t: 'Mahindra Finance Q2FY27 results presentation ("Result Update, Quarter ended Sep\'26"), filed with NSE/BSE on 21-Oct-2026 (18:00 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8a5a001f-7d95-42d1-8c82-253d988e74da.pdf' },
  call: { t: 'Mahindra Finance Q2FY27 earnings call, 21-Oct-2026 18:30 IST (transcript filed with NSE/BSE on 27-Oct-2026; quoted for the call)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=67225874-a234-4d91-b15c-05c9c9038abe.pdf' },
  kotak: { t: 'Kotak Neo, "Mahindra Finance Q2 FY27 Results: Consolidated Profit Rises 61% To ₹911 Crore", 21-Oct-2026', url: 'https://www.kotakneo.com/news/stocks/mahindra-finance-share-price-and-q2-fy-27-results/' },
  brk: { t: 'EconoTimes citing NDTV Profit, broker views after Q2FY27 (Citi, Jefferies), 22-Oct-2026', url: 'https://econotimes.com/Mahindra-Finance-Net-Interest-Margin-Falls-to-7-in-Q2-FY27-1760203' },
  emkay: { t: 'Emkay Global result update (Buy, Sep-27 target ₹370 from ₹410), 22-Oct-2026, via DSIJ', url: 'https://insights.dsij.in/markets/reports/report-details/mahindra-mahindra-financial-services-ltd/45779' },
  scr: { t: 'Screener.in (consolidated quarterly results; 22-Oct-2026 close from the daily price series)', url: 'https://www.screener.in/company/M&MFIN/consolidated/' },
};

// Consolidated quarterly P&L (presentation p39; ₹ cr). rev = revenue from operations (interest + fee, broking, lease income);
// int = finance cost; opex = employee + other expenses + depreciation (incl. MIBL commission payouts); prov = impairment;
// oi = other income + share of associates (Screener's 'other income', as in the model); pbt and pat as reported.
// aum = group AUM on the initiation's definition: MMFSL standalone business assets + MRHFL net loans.
const q2fy26 = { aum: null, disb: 13514, rev: 5026, int: 2198, opex: 603 + 644 + 94, prov: 768, oi: 23 + 15, pbt: 759, pat: 566, eps: 4.06, gs3: 3.94, nimCo: 7.0 };
const q1 = { aum: 137449 + 8976, disb: 15564, rev: 5718, int: 2372, opex: 673 + 793 + 99, prov: 567, oi: 7 + 22, pbt: 1242, pat: 927, eps: 6.66, gs3: 3.45, nimCo: 7.3, avg: (142416 + 137449 + 8976) / 2 };
const act = { aum: 146512 + 9602, disb: 16499, rev: 5936, int: 2523, opex: 666 + 833 + 109, prov: 629, oi: 26 + 22, pbt: 1223, pat: 911, eps: 6.54, gs3: 3.42, nimCo: 7.0 };
act.avg = (q1.aum + act.aum) / 2;
for (const o of [q2fy26, q1, act]) { o.nii = o.rev - o.int; o.ppop = o.nii + o.oi - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): group AUM compounds evenly from the Q1 actual (₹1,46,425 cr) to the
// FY27E ₹1,62,354 cr (+14%). Each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average
// AUM; tax 25.2%, minorities 0.2%; EPS on 138.955 cr shares.
const g = Math.pow(F0.aum[0] / q1.aum, 1 / 3);
const bk = [q1.aum * g, q1.aum * g * g, F0.aum[0]];
const avgQ = [(q1.aum + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { aum: bk[0], avg: avgQ[0] };
est.rev = (F0.sales[0] - q1.rev) * share; est.int = (F0.interest[0] - q1.int) * share;
est.opex = (F0.opex[0] - q1.opex) * share; est.prov = (F0.provisions[0] - q1.prov) * share; est.oi = (F0.otherIncome[0] - q1.oi) * share;
est.nii = est.rev - est.int; est.ppop = est.nii + est.oi - est.opex; est.pbt = est.ppop - est.prov;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat * (1 - 0.002) / F0.shares;
const ann = (o, k) => (o.avg ? o[k] * 4 / o.avg * 100 : null);
const v = (a, e) => (a / e - 1) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Group AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
    { k: 'Disbursements, standalone (₹ cr)', a: act.disb, e: null, c: null, y: q2fy26.disb, q: q1.disb, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'NII incl. fees (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'NII incl. fees, % avg. AUM (ann.)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: null, q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Operating expenses (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Credit cost (₹ cr)', a: act.prov, e: est.prov, c: null, y: q2fy26.prov, q: q1.prov, f: 'n0' },
    { k: 'Credit cost, % avg. AUM (ann.)', a: ann(act, 'prov'), e: ann(est, 'prov'), c: null, y: null, q: ann(q1, 'prov'), f: 'n2', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'NIM, standalone, % avg. assets', a: act.nimCo, e: null, c: null, y: q2fy26.nimCo, q: q1.nimCo, f: 'n2', bp: true },
    { k: 'Gross Stage 3, standalone (%)', a: act.gs3, e: null, c: null, y: q2fy26.gs3, q: q1.gs3, f: 'n2', bp: true },
  ],
  note: `GAM est. = the initiation's FY27E path: group AUM compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+14%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average AUM (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%. Consolidated lines (presentation p39); NII includes fee and MIBL broking income (opex includes MIBL payouts); pre-provision profit includes other income and associates (company PPOP ₹1,830 cr excludes associates). Group AUM = MMFSL business assets + MRHFL net loans (company 'total lending AUM' ₹1,56,311 cr); MMFSL business assets +15% YoY. Ratios on GAM's average group AUM (Sep-2025 group AUM not disclosed on this basis). Higher is worse for finance cost, opex, credit cost and Stage 3: read their tags inversely. No pre-results consensus poll was found.`,
  src: [SRC.ppt, SRC.kotak, SRC.scr],
};

// The page labels the two tables "Industry vertical" and "Geography" and the columns "QoQ CC" / "YoY CC": here they are
// standalone disbursements by product and book/subsidiary lines, growth QoQ and YoY in %.
const disb = [['Passenger vehicles', 6525, 6826, 5348], ['Pre-owned vehicles', 2526, 2834, 2473], ['CV & CE', 2291, 2657, 2293], ['Tractors', 2480, 1979, 1746], ['3-wheelers', 539, 664, 503], ['SME', 683, 831, 736], ['Others (PL, implements, housing)', 520, 708, 415], ['Total disbursements', 15564, 16499, 13514]];
const gr = ([k, a, b, c]) => [`${k} (₹${n0(b)} cr)`, r1((b / a - 1) * 100), c ? r1((b / c - 1) * 100) : null];
const ops = {
  verticals: disb.map(gr),
  geos: [
    ['MMFSL business assets (₹1,46,512 cr)', r1(v(146512, 137449)), 15.0],
    ['MRHFL net loans (₹9,602 cr)', r1(v(9602, 8976)), r1(v(9602, 7106))],
    ['MRHFL disbursements (₹1,126 cr)', r1(v(1126, 2269 - 1126)), r1(v(1126, 598))],
    ['MIBL net premium (₹1,272 cr)', r1(v(1272, 2433 - 1272)), r1(v(1272, 940))],
    ['MIBL PAT (₹49 cr)', r1(v(49, 87 - 49)), r1(v(49, 20))],
    ['Consolidated PAT (₹911 cr)', r1(v(911, 927)), r1(v(911, 566))],
  ],
  kpis: [
    ['GS2 / GS3 / NS3, standalone (%)', '4.70 / 3.42 / 1.51', '4.87 / 3.45 / 1.48', 'GS2+GS3 8.1% (9.7% a year ago), an all-time low; Stage 3 cover 56.6% (58.1%)'],
    ['Credit cost, % avg. assets (standalone)', '1.55', '1.50', 'Q2FY26 2.17%; H1 1.52% vs 2.05%; ₹852 cr overlay untouched'],
    ['NIM, % avg. assets (standalone)', '7.0', '7.3', 'Loan income 11.1% (11.5%): liquidity buffer and festive trade advances'],
    ['Interest cost, % avg. assets', '5.8', '5.8', 'Flat QoQ; 48% of borrowings floating; CFO guides costs up'],
    ['Opex, % avg. assets (standalone)', '2.6', '2.7', 'Cost-to-income 36.7% in H1 (39.4% H1FY26)'],
    ['ROA, standalone (%)', '2.2', '2.4', 'H1 ROA 2.3%, RONW 14.2% (10.3% in H1FY26)'],
    ['Collection efficiency (%)', '97', '95', 'Q2FY26 96%'],
    ['Liquidity buffer (₹ cr)', '16,150', '14,650', 'Doubled YoY (₹8,550 cr); a drag on yield'],
    ['CRAR / Tier 1 (%)', '18.0 / 16.2', '18.5 / 16.5', 'Debt/equity 5.49x (4.99x a year ago)'],
    ['Book value per share, standalone (₹)', '183.7', '–', 'Sep-2025 ₹165.6'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Raul Rebello, MD & CEO', 'We\'ve turned the corner in terms of the volatility in inter-quarter GS2, GS3 numbers.', 'call'],
  ['Raul Rebello, MD & CEO', 'I do not see any near-term to long-term challenge to that front ... I don\'t want to kind of change any guidance in terms of our zip codes of 1.3 to 1.7 credit cost.', 'call'],
  ['Pradeep Agrawal, CFO', 'Overall, I believe that the cost of funds for us will be towards an upward trajectory.', 'call'],
  ['Raul Rebello, MD & CEO', 'It\'s not going to be, I would say, an extremely easy environment to get NIM expansion.', 'call'],
  ['Raul Rebello, MD & CEO', 'It\'s a fall from last year, the underlying commerce as well as the underlying unit disbursements for the first 10 days. ... maybe tractor has seen a little more decline than last year.', 'call'],
  ['Raul Rebello, MD & CEO', 'If it comes as is, there will be a shave-off in our fee income. ... let\'s wait for the final thing ... for us to give you a quantification.', 'call'],
  ['Raul Rebello, MD & CEO', 'The PAT growth is not sustainable at the 70% levels. ... if the loan book is going to grow 16% to 18%, you can almost look at that as a proxy of the income growth.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Group AUM (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' }, // keep at index 4: the page's EPS sidebar reads rows[4]
    { k: 'Credit cost (₹ cr)', old: F0.provisions, neu: F.provisions, f: 'n0' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  // Rate drivers in bp so the page's one-decimal format shows the changes.
  drivers: [
    ['AUM growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on AUM (bp)', F0.yieldOnAum.map(x => x * 100), F.yieldOnAum.map(x => x * 100)],
    ['Cost of funds (bp)', F0.costOfFunds.map(x => x * 100), F.costOfFunds.map(x => x * 100)],
    ['Credit cost (bp of avg. AUM)', F0.creditCost.map(x => x * 100), F.creditCost.map(x => x * 100)],
    ['Opex (bp of avg. AUM)', F0.opexPct.map(x => x * 100), F.opexPct.map(x => x * 100)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k);
const pb = mth('pb'), jpb = mth('jpb'), ri = mth('ri'), pe = mth('pe');
const pb0 = M0.forecast.dcf.blend.methods.find(m => m.key === 'pb');
const upside = V.upside, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const chgPat = F.patAttrib.map((x, i) => (x / F0.patAttrib[i] - 1) * 100);
const h1pat = 927 + 911;
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-21', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Low credit cost delivers a beat; dearer funding takes it back in FY28. HOLD, target ₹${n0(V.tp)} unchanged`,
  verdict: `A beat on credit cost: PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr (${sp(v(act.pat, est.pat))}); funding cost and margins were a little worse than our path. We raise FY27E PAT ${sp(chgPat[0])} (lower credit cost) but cut FY28-29E ${sp(chgPat[1])} / ${sp(chgPat[2])} (cost of funds up 10-15 bp). Target ₹${n0(V.tp)} (unchanged); after a 12% fall since our initiation the stock, at ₹${n0(M.price.last)}, offers ${r1(upside)}% upside, just short of our BUY threshold: HOLD.`,
  takeaways: [
    `Growth was strong: standalone disbursements ₹${n0(act.disb)} cr (+22% YoY) with PV +28%, CV/CE +16%, tractors +13% and non-wheels +52%; group AUM ₹${n0(act.aum)} cr, +${r1(v(act.aum, q1.aum))}% QoQ (our path +${r1((g - 1) * 100)}%), partly festive trade advances that are seasonal.`,
    `Asset quality was the surprise: credit cost ₹${n0(act.prov)} cr, ${ann(act, 'prov').toFixed(2)}% of average AUM (our path ${ann(est, 'prov').toFixed(2)}%); GS3 3.42% and GS2+GS3 8.1%, the lowest on record, with no Q1-to-Q2 seasonal rise and the ₹852 cr overlay untouched. PBT ₹${n0(act.pbt)} cr was ${sp(v(act.pbt, est.pbt))} vs our estimate.`,
    `Margins slipped: finance cost +6% QoQ (${sp(v(act.int, est.int))} vs our path), standalone NIM 7.0% (Q1 7.3%) on a doubled liquidity buffer and non-earning trade advances. The CFO expects the cost of funds to keep rising after the October repo hike; most loans are fixed-rate.`,
    `What changed: FY27E credit cost lower (1.60% from 1.75%), AUM growth 15% (14%), cost of funds 10-15 bp higher; FY28E absorbs the higher funding cost. Sep-28E book ₹${r1(pb.metric)} (was ₹${r1(pb0.metric)}) at 1.4x gives an unchanged ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The quarter beat our path for one reason: credit cost. H1 provisions were 1.60% of average AUM annualised against our 1.75% for the year, and the stage-wise data (GS2 down 17 bp QoQ, GS3 down 3 bp) back the MD's claim that underwriting and collections have damped the usual Q1-Q2 spike. We take FY27E down to 1.60%, the H1 run-rate, but do not assume the usual seasonal fall in H2: tractor borrowers pay half-yearly after harvest price discovery (December-January), 282 districts are drought-declared, and the MD said the first ten days of Navratri were weaker than last year, more so in tractors. FY28E stays at 1.75%.`,
    `Funding is the new drag. Finance cost rose 6% QoQ against 2% revenue growth, and the CFO guided to an "upward trajectory": a 25 bp repo hike reprices about 10 bp of the stock within a quarter (48% of borrowings are floating) and refinancing is dearer. The book is mostly fixed-rate wheels lending, so pass-through lags; we raise cost of funds by 10 bp (FY27E), 15 bp (FY28E) and 10 bp (FY29E). The liquidity buffer (₹16,150 cr) and festive trade advances depressed Q2 yield; both should ease in H2, so we leave the yield unchanged.`,
    `Net, FY27E PAT rises ${sp(chgPat[0])} to ₹${n0(F.patAttrib[0])} cr (H1 already ₹${n0(h1pat)} cr, so H2 is assumed roughly flat on H1), while FY28E and FY29E fall ${sp(chgPat[1])} / ${sp(chgPat[2])}. ROE is 12-13%, still below our 13.4% cost of equity. The IRDAI draft on insurance commission (MD: "a shave-off in our fee income" if adopted as is) is still unquantified; we keep the initiation's ~13 bp fee cut from FY28E.`,
  ],
  valuation: {
    rows: [
      ['P/B (primary)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
      ['Justified P/B (cross-check)', `${r1(jpb.mult)}x Sep-27E book: (ROE 14 − g 9) ÷ (Ke ${r1(V.ke)} − g 9)`, Math.round(jpb.value)],
      ['Residual income (cross-check)', `Ke ${r1(V.ke)}%, ROE fading to 14%`, Math.round(ri.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and multiple unchanged: ${pb.mult}x Sep-28E book (bull 1.8x, bear 1.1x), M&M Finance's own median forward P/B since 2021 adjusted for the sector's de-rating. The quarter does not change the evidence: ROE stays below the cost of equity in our forecasts, and the beat came from credit cost that we do not extrapolate. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside)}% above the 22-Oct-2026 close of ₹${n0(M.price.last)} (−3.3% on the day; −11.5% since our 30-Sep initiation). Brokers after the results: Citi Buy ₹420 (from ₹440), Emkay Buy ₹370 (from ₹410), Jefferies Hold ₹330 (from ₹365); our target equals the lowest.`,
    scen: [['Bear', SC.bear.tp, '1.1x: drought hits tractor and small-transport borrowers, credit cost ~2.3%, AUM +10-11%, insurance commission capped'], ['Base', V.tp, `${pb.mult}x Sep-28E book`], ['Bull', SC.bull.tp, '1.8x: AUM +17-18%, credit cost ~1.4%, IRDAI caps softened, ROA toward 2.5%']],
  },
  risks: [
    'Upside: credit cost holds near 1.5% through the drought (the H1 pattern) and the overlay is released; the stock is within 1 pt of our BUY threshold.',
    'Upside: liquidity buffer and trade advances unwind faster, lifting the yield; IRDAI final rules softer than the draft.',
    'Downside: drought in 282 districts shows up in tractor half-yearly collections (Dec-Jan), forcing use of the ₹852 cr overlay.',
    'Downside: repeated repo hikes on a fixed-rate wheels book compress NIM below 7%; weaker festive demand slows disbursements.',
    'Regulation: IRDAI caps on loan-linked and motor insurance commission (corporate agency and MIBL).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 22-Oct-2026: the 21-Oct-2026 results and investor presentation, the earnings call held on the evening of 21-Oct-2026 (the transcript was filed on 27-Oct-2026 and is quoted for the call), results-day news and broker notes of 22-Oct-2026, and the 22-Oct-2026 closing price (Screener.in daily series). Note: the Key financials table is the engine\'s generic layout (its \'EBITDA\' is an engine proxy, not a lender metric; its footnote on FY26 one-offs is the pilot\'s text and does not apply to M&M Finance, whose FY26 included a ₹133 cr labour-code exceptional charge). The model does not yet contain the September quarter (the engine treats results as public 45 days after quarter-end); the quarter\'s figures are in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; est PBT ${Math.round(est.pbt)} vs ${act.pbt}; NII ${Math.round(est.nii)} vs ${act.nii}; prov ${Math.round(est.prov)} vs ${act.prov}; opex ${Math.round(est.opex)} vs ${act.opex}; int ${Math.round(est.int)} vs ${act.int}; AUM ${Math.round(est.aum)} vs ${act.aum}; chg PAT ${chgPat.map(r1)}`);
