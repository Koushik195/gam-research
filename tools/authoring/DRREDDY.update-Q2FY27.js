// Dr. Reddy's Q2FY27 results update (dated 26-Oct-2026, the trading day after the 23-Oct-2026 results and call).
// Writes data/raw/DRREDDY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/DRREDDY.json; old estimates from history.json (initiation event). Old drivers are the
// initiation's assumptions (versions/2026-09-30-initiation.json).
// Usage: node src/model.js DRREDDY && node tools/authoring/DRREDDY.update-Q2FY27.js && node src/model.js DRREDDY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'DRREDDY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'DRREDDY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`DRREDDY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.research.assumptions, BL = A.businessLines;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). drreddys.com's press-release PDF for the quarter was not found at the
// usual path; figures are from the call (financial highlights read by the CFO), Screener's quarterly table (Ind AS)
// and results-day news.
const SRC = {
  call: { t: "Dr. Reddy's Q2FY27 earnings call, 23-Oct-2026 19:30 IST (Zoom; recording and transcript on drreddys.com)", url: 'https://www.drreddys.com/cms/sites/default/files/2026-10/EarningsCallTranscriptQ2FY27.pdf' },
  gr: { t: 'Goodreturns, 23-Oct-2026 21:32 IST (results: revenue, segments, EBITDA, PAT)', url: 'https://www.goodreturns.in/news/dr-reddy-s-q2-results-net-profit-falls-36-to-rs-925-crore-as-us-sales-decline-margins-recover-to-1543073.html' },
  sahi: { t: 'Sahi, 24-Oct-2026 10:48 IST (H1 India and EM revenue; FY27 margin guidance)', url: 'https://www.sahi.com/news/dr-reddy-s-reports-q2-margins-at-20-6-reaffirms-fy27-ebitda-margin-forecast-above-20' },
  bt: { t: 'Business Today, 26-Oct-2026 15:52 IST (share price; post-results broker ratings and targets)', url: 'https://www.businesstoday.in/markets/trending-stocks/story/dr-reddys-labs-share-price-pat-falls-36-in-q2-should-you-buy-sell-or-hold-check-targets-563703-2026-10-26' },
  scr: { t: 'Screener.in quarterly results (consolidated Ind AS; profit attributable to equity holders; 26-Oct close from the daily price series)', url: 'https://www.screener.in/company/DRREDDY/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E revenue Rs35,106 cr less Q1 Rs8,100 cr and ~Rs1,500 cr of semaglutide
// (Nov-Mar only) leaves Rs25,506 cr for three quarters, ~Rs8,500 cr a quarter; EBITDA margin 15.5% (mid of the "15-16% base
// with bosutinib exclusivity in Q2-Q3" in _marginWhy); other income, D&A and finance cost at a quarter of FY27E
// (Rs952 / 2,193 / 490 cr); tax 24% of PBT plus a quarter of the Rs30 cr minority share of JV losses.
const est = { rev: 8500 }; est.ebitda = est.rev * 0.155; est.oi = 952 / 4;
est.pbt = est.ebitda + est.oi - 2193 / 4 - 490 / 4; est.pat = est.pbt * 0.76 + 7.5; est.eps = est.pat / sh;
const act = { rev: 8698, ebitda: 1723, oi: 156, pbt: 1228, pat: 925, eps: 11.08 };
const q1 = { rev: 8100, ebitda: 860, oi: 356, pbt: 553, pat: 444, eps: 5.32 };
const q2fy26 = { rev: 8828, ebitda: 2010, oi: 330, pbt: 1745, pat: 1347, eps: 16.14 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Ind AS, Screener basis (EBITDA before other income, after impairments). GAM est. = the path implied by the initiation: FY27E revenue less Q1 and H2 semaglutide spread over Q2-Q4 (~₹8,500 cr a quarter), EBITDA margin 15.5%, other income/D&A/interest at a quarter of FY27E, tax 24%. No pre-results consensus found. The company reports on IFRS: revenue ₹8,671 cr (−1.5% YoY), EBITDA incl. other income ₹1,783 cr (20.6%), PAT ₹925 cr (−36% YoY on IFRS). Q1FY27 includes a ₹240 cr semaglutide API provision.',
  src: [SRC.scr, SRC.call, SRC.gr],
};

const ops = {
  verticals: [['North America generics (US$ m 264)', 12, -29], ['Europe incl. NRT (€ m 127)', -3, -6], ['India (₹1,851 cr)', 8, 17], ['Emerging Markets (₹2,059 cr)', 12, 24], ['PSAI (US$ m 88)', -3, -19]],
  geos: [['Revenue, IFRS (₹ cr 8,671)', 7.4, -1.5], ['Revenue, Ind AS (₹ cr 8,698)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)], ['EBITDA, Screener basis (₹ cr)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)], ['SG&A (₹2,808 cr)', -3, 6], ['R&D (₹524 cr)', -9, -16]],
  kpis: [
    ['Branded share of revenue (India + EM + NRT, %)', '53', '', 'Mix is the main margin driver (CEO)'],
    ['Gross margin (%)', '52.1', '46.5', '+562 bp QoQ, −254 bp YoY; Global Generics 56.2%, PSAI 11.8%'],
    ['R&D (% of revenue)', '6.0', '~7.1', 'Guided back to 7-8% in coming quarters (CFO)'],
    ['Effective tax rate (%)', '25.6', '21.3', 'Adverse jurisdictional mix'],
    ['Net cash surplus (₹ cr)', '2,502', '3,057', 'US$50 mn SSA (lenalidomide) claim paid in Q2'],
    ['Capex, cash (₹ cr)', '186', '307', 'FY27 now ₹1,600-1,700 cr (was ~₹1,800 cr)'],
    ['India: MQT growth vs IPM (IQVIA Sep-26, %)', '21.0 vs 14.7', '', 'IPM rank 8 for the quarter'],
    ['Semaglutide: countries approved', '10', '', 'Relaunch Nov-2026 subject to validation; 6-7 mn pens FY27 reiterated; 89 markets targeted'],
  ],
  src: [SRC.call, SRC.gr, SRC.scr],
};

const quotes = [
  ['Erez Israeli, CEO', 'Subject to successful validation, we expect to re-launch semaglutide, both directly as well as through our partners, in November 2026, consistent with the timelines communicated earlier.'],
  ['Erez Israeli, CEO', 'So, Kunal, the main driver is actually the business mix ... India, EM, and the NRT ... went to 53% of revenues.'],
  ['Erez Israeli, CEO', 'We will have 20% plus. And if we will launch successfully the way I believe semaglutide, it will be more. It will be 21% plus.'],
  ['M. V. Narasimham, CFO', 'This quarter\'s R&D is low ... in the coming quarters, we believe our R&D is going to be in the range of 7-8%.'],
  ['M. V. Narasimham, CFO', 'Overall, it has an impact close to 100 basis points on the EBITDA ... this trend will continue for Q3 and Q4 as well.'],
  ['Erez Israeli, CEO', 'The run rate of 12 to 15 million pens that we discussed in the past, is still my estimate ... take it as a very tentative number.'],
].map(([who, text]) => ({ who, text, src: SRC.call.t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['North America (US$ m)', [1060, 1200, 1300], BL.naUsdMn],
    ['India growth (%)', [15, 12, 12], BL.indiaGrowth],
    ['Emerging Markets growth (%)', [17, 12, 10], BL.emGrowth],
    ['Europe growth (%)', [9, 8, 8], BL.europeGrowth],
    ['PSAI growth (%)', [5, 8, 8], BL.psaiGrowth],
    ['EBITDA margin (%)', [16, 19, 20], A.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'DRREDDY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-23', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Base business clears 20% margin before semaglutide; EPS raised 2-8%, but the rally has priced it: HOLD',
  verdict: `A clear beat: EBITDA ₹${n0(act.ebitda)} cr was ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% above our path on a better mix. We raise FY27-29E EPS by 2-8% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}); after a 6.6% jump to ₹${n0(M.price.last)} the stock is ${Math.abs(up)}% above it: HOLD, at the edge of the band.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (Ind AS; −1.5% YoY on IFRS, +7.4% QoQ) was 2% above our path. Lenalidomide's end still shows in North America (US$264 mn, −29% YoY) but launches lifted it 12% QoQ; India +17% and Emerging Markets +24% offset Europe (−6% in euros) and PSAI (−19% in US$).`,
    `EBITDA margin 19.8% on our basis (IFRS 20.6% incl. other income) vs our ~15.5%: gross margin 52.1% (+562 bp QoQ) on mix (branded India, EM and NRT now 53% of revenue) and high-margin bosutinib/sugammadex, with SG&A down 3% QoQ and R&D at only 6% of revenue. PAT ₹${n0(act.pat)} cr vs our ~₹${n0(est.pat)} cr.`,
    'Semaglutide relaunch is on track for November (subject to drug-product validation), 6-7 mn pens in FY27 reiterated, 12-15 mn a year from Apr-2027 "very tentative"; abatacept goal date ~22-Dec-2026 with the Bachupally EIR pending.',
    `What changed: the base business earns ~18-19% before semaglutide and abatacept, not 15-16%. FY27E margin +130 bp to 17.3%, FY28E +100 bp to 20%; Europe and PSAI cut. Method and 21x Sep-28E P/E unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that FY27 is a trough year and the recovery rests on semaglutide and abatacept. Q2 shows the trough was shallower than we modelled: with semaglutide still absent, the business earned a 19.8% EBITDA margin (Screener basis) against our 15-16% base. The drivers look durable rather than one-off: branded markets are now over half of revenue and growing in the high teens, and US launches (bosutinib, sugammadex) carry above-average gross margins.',
    'Not all of it carries forward. R&D was unusually low at 6% of revenue and is guided back to 7-8% (−1 to −2 points of margin), Q2 had Russian milestone income and a bendamustine deal, about 100 bp of Middle East input and freight costs persist, and bosutinib\'s 180-day SKU fades in H2. We therefore model ~19% for H2 (semaglutide from November offsetting the R&D step-up) and 17.3% for FY27E. FY28E rises to 20.0% and FY29E to 20.5%, still below management\'s "famous 25%" aspiration.',
    'Revenue barely changes (FY27E +0.2%, FY28-29E −1%): we raise India (+16%) and Emerging Markets (+22%) but cut Europe to +2% (generic price erosion, the NRT operating-model change) and PSAI to −2% (API volumes), which also lowers the FY28-29E base. North America rises slightly to US$1,095 mn. Lower forex gains cut FY27E other income by ₹150 cr.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (21x P/E on Sep-28E EPS: Dr. Reddy's own forward-P/E median since Apr-2021 x the pharma sector factor, set at initiation); the quarter changes earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(up)}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}: HOLD under the house rule (−5% to +15%), close to the SELL line. The stock rose 6.6% on 26-Oct from ₹1,229.50 on 23-Oct; post-results broker targets span ₹1,150 (Goldman Sachs, Sell) to ₹1,730 (Nomura, Buy).`,
    scen: [['Bear', SC.bear.tp, '17x: semaglutide validation fails or Canada prices collapse; abatacept slips; margin back to ~16%'], ['Base', V.tp, '21x Sep-28E'], ['Bull', SC.bull.tp, '25.5x: semaglutide 7 mn+ pens in H2, abatacept on time, IFRS margin toward 25%']],
  },
  risks: [
    'Semaglutide: drug-product validation (pending at the call), Canadian price competition as more generics enter, and partner execution in Brazil (launch "beginning of Q4") and other markets.',
    'Abatacept: FDA approval hinges on the Bachupally EIR; a delay pushes the main FY28-29 US driver out.',
    'US base erosion after bosutinib exclusivity, and further generic price erosion in Europe.',
    'Margin give-back: R&D to 7-8% of revenue, Middle East input/freight costs, absence of one-off milestones.',
    'Rupee appreciation (North America, Europe and EM are ~70% of revenue); Russia exposure.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 23-Oct-2026 results and earnings call, results-day news and post-results broker targets reported on 26-Oct, and the 26-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`DRREDDY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${ne.map((v, i) => r1((v / oe[i] - 1) * 100)).join('/')}%`);
