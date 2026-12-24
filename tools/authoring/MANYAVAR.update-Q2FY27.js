// Vedant Fashions (Manyavar) Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results).
// Writes data/raw/MANYAVAR/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MANYAVAR.json; the old estimates are the initiation's, from history.json.
// Usage: node src/model.js MANYAVAR && node tools/authoring/MANYAVAR.update-Q2FY27.js && node src/model.js MANYAVAR
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANYAVAR', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANYAVAR.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`MANYAVAR model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => r1(v).toFixed(1);
// Price: NSE bhavcopy close (ClsPric) on 6-Nov-2026. The engine's series has no 6-Nov point (it prices off 30-Oct).
const PRICE = 472.8, PRICE_PREV = 505.7;

// Sources (all public by 6-Nov-2026). Results approved at a board meeting held 14:50-16:10 IST on 5-Nov-2026, after the
// close; the call was held at 15:30 IST on 6-Nov-2026 (we cite the call; its transcript was filed with the exchanges later).
const SRC = {
  res: { t: 'Vedant Fashions unaudited standalone results, quarter and half-year to 30-Sep-2026 (outcome of board meeting, 5-Nov-2026, 14:50-16:10 IST)', url: 'https://vedantfashions.com/wp-content/uploads/2026/11/OutcomeofBM05112026Signed.pdf' },
  ppt: { t: 'Vedant Fashions investor presentation, Nov-2026 (filed with NSE/BSE 5-Nov-2026): slides 13-20', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=756812c7-e72c-4664-aa92-18ddbf5f30ea.pdf' },
  call: { t: 'Vedant Fashions Q2 FY27 earnings call, 6-Nov-2026 15:30 IST (Vedant Modi, CRO; Rahul Murarka, CFO; host IIFL Capital)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=ffba4ec4-ce76-419d-8711-4b07ad86d412.pdf' },
  news: { t: 'Multibagg Market Pulse, 5-Nov-2026 19:58 IST (results and presentation)', url: 'https://www.multibagg.ai/market-pulse/articles/vedant-q2-ebitda-retail-sales-ppt-cmw3n5efm00e52kqq9o119kh0' },
  pre: { t: 'Cofacto results preview, 4-Nov-2026 (no numeric estimates)', url: 'https://cofacto.ai/market-news/manyavar-q2-fy27-earnings-preview' },
  scr: { t: 'Screener.in standalone quarterly results (standalone = whole company; EBITDA before other income)', url: 'https://www.screener.in/company/MANYAVAR/' },
  nse: { t: 'NSE bhavcopies, 5 and 6-Nov-2026 (closing prices, ClsPric)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261106_F_0000.csv.zip' },
};

// Actuals (Rs cr). EBITDA on Screener's basis = revenue less materials (incl. inventory change), employee and other costs;
// the company's EBITDA adds non-treasury other income (Q2 Rs107.5 cr / 39.9%). cs = customer sales (retail value, slide 17).
const q2 = { cs: 351.5, rev: 269.37, gm: 64.9, mat: 77.9, emp: 17.4, oth: 69.0, oi: 23.3, fin: 12.8, dep: 41.4, pat: 56.22, csG: 0.6 };
const q1 = { cs: 419.5, rev: 301.37, gm: 65.7, mat: 88.6, emp: 15.2, oth: 66.6, oi: 29.7, fin: 13.0, dep: 42.2, pat: 80.61, csG: 3.4 };
const ly = { cs: 349.4, rev: 263.15, gm: 65.2, mat: 74.7, emp: 16.5, oth: 61.3, oi: 19.9, fin: 15.0, dep: 41.7, pat: 56.08, csG: null };
for (const o of [q2, q1, ly]) { o.ebitda = o.rev - o.mat - o.emp - o.oth; o.m = o.ebitda / o.rev * 100; o.eps = o.pat / 24.30; }
q2.ebitda = 105.1; ly.ebitda = 110.7; for (const o of [q2, ly]) o.m = o.ebitda / o.rev * 100; // filing, Rs mn: 1,051 and 1,107
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(v).toFixed(1)}`; // signed, typographic minus

// GAM's implied Q2 estimate = the initiation's FY27E less Q1 actual, spread on last year's Q2-Q4 shape (no quarterly split was
// published). Revenue: FY27E Rs1,504 cr less Q1 Rs301.4 cr = Rs1,202.6 cr for Q2-Q4, +4.18% on FY26's Rs1,154.4 cr (Rs1,435.5 cr
// less Q1FY26 Rs281.1 cr). EBITDA margin: Q2-Q4 at 43.50% (FY27E Rs654 cr less Q1 Rs130.9 cr) vs 43.97% a year earlier, so
// Q2 = Q2FY26's 42.07% less 47 bp. Customer sales: FY27E +5.5% less Q1 = +6.03% for Q2-Q4. Other income, finance cost and
// depreciation = FY27E (Rs100 / 53 / 171 cr) less Q1, a third each; tax 24.5%; 24.32 cr shares.
const i0 = H.events[0].estimates, g9 = (i0.sales[0] - q1.rev) / (1435.5 - 281.1), dm = (i0.ebitda[0] - q1.ebitda) / (i0.sales[0] - q1.rev) * 100 - 507.55 / 1154.4 * 100;
const est = { cs: ly.cs * 1.0603, csG: 6.0, rev: ly.rev * g9, m: ly.m + dm, oi: (100 - q1.oi) / 3, fin: (53 - q1.fin) / 3, dep: (171 - q1.dep) / 3 };
est.ebitda = est.rev * est.m / 100; est.pat = (est.ebitda + est.oi - est.fin - est.dep) * 0.755; est.eps = est.pat / sh;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Customer sales (₹ cr)', a: q2.cs, e: est.cs, c: null, y: ly.cs, q: q1.cs, f: 'n1' },
    { k: 'Customer sales growth YoY (%)', a: q2.csG, e: est.csG, c: null, y: null, q: q1.csG, f: 'pct', pp: true },
    { k: 'Revenue (₹ cr)', a: q2.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'Gross margin (%)', a: q2.gm, e: null, c: null, y: ly.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: q2.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: q2.m, e: est.m, c: null, y: ly.m, q: q1.m, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: q2.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: q2.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: q2.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actual, on last year's Q2-Q4 shape: revenue +${n1((g9 - 1) * 100)}% YoY, EBITDA margin ${Math.round(-dm * 100)} bp below Q2FY26, customer sales +6.0%. EBITDA before all other income (Screener basis); company EBITDA ₹107.5 cr, 39.9% (Q2FY26 ₹112.9 cr, 42.9%). Gross margin as the company defines it (incl. job charges). No pre-results consensus was found in public sources.`,
  src: [SRC.res, SRC.ppt, SRC.scr, SRC.pre],
};

const g = (a, b) => (a / b - 1) * 100;
const ops = {
  verticalsHead: 'Sales and network (Q2FY27)', geosHead: 'Costs and profit (Q2FY27)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Customer sales', g(q2.cs, q1.cs), g(q2.cs, ly.cs)],
    ['Revenue from operations', g(q2.rev, q1.rev), g(q2.rev, ly.rev)],
    ['H1FY27 customer sales (vs H1FY26)', null, g(771.0, 755.1)],
    ['H1FY27 revenue (vs H1FY26)', null, 4.8],
    ['Domestic EBOs (497)', null, g(497, 508)],
    ['Domestic EBO area (1.67 mn sq ft)', 0.3, 0.0],
  ],
  geos: [
    ['Material cost (excl. job charges)', g(q2.mat, q1.mat), g(q2.mat, ly.mat)],
    ['Employee cost', g(q2.emp, q1.emp), g(q2.emp, ly.emp)],
    ['Other expenses (incl. advertising)', g(q2.oth, q1.oth), g(q2.oth, ly.oth)],
    ['EBITDA (before other income)', g(q2.ebitda, q1.ebitda), g(q2.ebitda, ly.ebitda)],
    ['PAT', g(q2.pat, q1.pat), g(q2.pat, ly.pat)],
  ],
  kpis: [
    ['Domestic SSSG (%)', '−5.8', '3.8', 'H1FY27 −0.3%; positive without the last 10 days of Q2 (Shradh), per the CRO; Navratri moved into Q3'],
    ['Customer sales (₹ cr)', '351.5', '419.5', '+0.6% YoY; H1 ₹771.0 cr (+2.1%)'],
    ['Revenue / customer sales (%)', n1(q2.rev / q2.cs * 100), n1(q1.rev / q1.cs * 100), 'H1 74.0% vs 72.1% a year ago: MBO and marketplace primaries ran ahead of a later festive season'],
    ['Gross margin, company basis (%)', '64.9', '65.7', '65.2% a year ago; H1 65.3% (66.1%)'],
    ['EBITDA margin, company basis (%)', '39.9', '44.6', '42.9% a year ago; Screener basis 39.0%, the lowest of the 23 quarters on file (previous low 42.1%, Q2FY26)'],
    ['Domestic EBOs (area, mn sq ft)', '497 (1.67)', '– (~1.665)', 'Net +4.9k sq ft in Q2; 508 EBOs on the same area a year ago; openings back-ended to H2; ~90% of sales from EBOs'],
    ['Cash conversion, TTM (%)', '93', '101', 'Operating cash flow / PAT excluding finance income (CFO)'],
    ['Cash and investments (₹ cr)', '~1,295', '1,225 (Mar-26)', 'Incl. ~₹199 cr of a fund redemption received on 1-Oct (in other current assets); lease liabilities ₹411 cr (₹458 cr)'],
    ['Mohey share of revenue', 'just above 10%', '', '6-7 exclusive Mohey EBOs; Diwas to cross ₹100 cr in FY27; MBO channel met 100% of its Q2 budget (CRO)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Vedant Modi, CRO', 'While Navratri commenced in September during FY 2026, the festive season moved to Q3 in FY 2027, and at the same time, the last 10 days of quarter two, this year were actually a Shradh period.', 'call'],
  ['Vedant Modi, CRO', 'I think the easiest thing which I can leave you with is if we remove the last 10 days of Q2, then we were positive SSG.', 'call'],
  ['Vedant Modi, CRO', 'If we look at overall the next three quarters, I think the ambition is to definitely work towards achieving very good SSG. High single-digit to double-digit sort of a number is definitely what we aim to achieve.', 'call'],
  ['Vedant Modi, CRO', 'We expect to open around mid-single-digit sort of a fleet this financial year. We will continue in a similar fashion next year, maybe improving a little bit from here on.', 'call'],
  ['Rahul Murarka, CFO', 'Broadly, it\'s a sort of operating deleverage, and this quarter represents a very small quarter from a full financial year prospect and revenue prospect.', 'call'],
  ['Vedant Modi, CRO', 'Our internal data shows a little bit of consolidation from a quarter-on-quarter perspective for the last two quarters now.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const IA = { cs: [5.5, 8.5, 7.5], conv: [71, 71, 71], m: [43.5, 44.2, 44.5] }; // initiation drivers (assumptions as of 30-Sep-2026)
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
    ['Customer sales growth (%)', IA.cs, AS.build.customerSalesGrowth],
    ['Revenue / customer sales (%)', IA.conv, AS.build.conversionPct],
    ['EBITDA margin (%)', IA.m, AS.ebitdaMargin],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = (V.tp / PRICE - 1) * 100, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100), chg = [0, 1, 2].map(epsChg);
const fall = r1((PRICE / PRICE_PREV - 1) * 100), post = 28.5 * pe.metric, l12 = 24.5 * pe.metric;
const out = {
  symbol: 'MANYAVAR', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A calendar-hit quarter and a margin that slipped to 39%: H2 has to deliver. Estimates trimmed 2-3%, BUY retained',
  verdict: `A miss: revenue ${Math.abs(r1(g(q2.rev, est.rev)))}% below our path, EBITDA ${Math.abs(Math.round(g(q2.ebitda, est.ebitda)))}% and PAT ${Math.abs(Math.round(g(q2.pat, est.pat)))}% below. We cut FY27-29E EPS by ${Math.min(...chg.map(Math.abs))}-${Math.max(...chg.map(Math.abs))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${PRICE.toFixed(2)} the stock offers ${Math.round(up)}% upside: ${rating}.`,
  takeaways: [
    `Customer sales ₹${q2.cs} cr (+0.6% YoY) against our +6.0% path; domestic SSSG −5.8% (H1 −0.3%). Navratri moved into Q3 and the quarter's last ten days were Shradh; the CRO says SSSG was positive without them. Revenue ₹${n1(q2.rev)} cr (+2.4%) was only ${Math.abs(r1(g(q2.rev, est.rev)))}% below our path as MBO and marketplace primaries ran ahead of the festive season.`,
    `EBITDA ₹${n1(q2.ebitda)} cr (${sg(g(q2.ebitda, ly.ebitda))}% YoY), margin ${n1(q2.m)}% (our ${n1(est.m)}%; ${n1(ly.m)}% a year ago), the lowest in 23 quarters: gross margin −30 bp, other expenses +${n1(g(q2.oth, ly.oth))}% (marketing push), employees +${n1(g(q2.emp, ly.emp))}%. Higher other income and lower finance cost held PAT flat at ₹${n1(q2.pat)} cr (+0.2%), ${Math.abs(Math.round(g(q2.pat, est.pat)))}% below our ₹${n1(est.pat)} cr.`,
    'H2 carries the year: management aims for high single-digit to double-digit SSSG over the next three quarters, with H2 "very November, December, January heavy", and store openings back-ended (mid-single-digit this year and next, double-digit by FY29). Its own survey shows competing stores consolidating for two quarters.',
    `What changed: FY27E customer sales +4.5% (was +5.5%) with a slightly higher revenue share; EBITDA margin cut by 70 / 40 / 30 bp for FY27-29E as the cost of the growth push looks lasting. EPS ${chg.map(c => `${sg(c)}%`).join(' / ')}; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) on the unchanged 47.5x Sep-28E P/E. After a ${Math.abs(fall)}% fall on 6-Nov, ₹${PRICE.toFixed(2)} gives ${Math.round(up)}% upside: ${rating} retained.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation bet on a turn in growth (SSSG 1.8% in 9MFY26, 4.6% in Q4, 3.8% in Q1FY27) and a better 2027 wedding calendar. Q2 neither proves nor breaks that bet: most of the −5.8% SSSG is the calendar (Navratri and the pre-Navratri buying moved into October; Andhra Pradesh and Telangana had wedding dates in Q2 last year and none this year). But H1 SSSG of −0.3% means the "very good" FY27 now rests wholly on H2. We assume H2 customer sales +5.9%, below management\'s high single-digit to double-digit ambition; Q3 (Navratri and Diwali, but fewer wedding dates than last year) is the real test.',
    `Margin is the bigger change. Revenue is on our path for H1 (+4.8%, our FY27E +4.8%); the miss is cost. Vedant is spending to restart growth: Twamev's "Truly You" campaign, hundreds of influencers, ~150 short videos run through its own AI tools on Meta and Google, a store-level incentive scheme, a first loyalty programme (1% back in points) and six collections in Q3. We think most of this stays, so we cut FY27E EBITDA margin to ${AS.ebitdaMargin[0]}% (H2 about 80 bp below last year) and FY28-29E to ${AS.ebitdaMargin[1]}% / ${AS.ebitdaMargin[2]}%; management says full-year margins will be "strong".`,
    'The balance sheet is untouched: TTM cash conversion 93%, cash and investments ~₹1,295 cr including a fund redemption received on 1-Oct, lease liabilities down to ₹411 cr as leases ran off and stores closed, no bank debt. Management says no acquisition is in the pipeline but it is open to Indian-wear assets as weaker rivals struggle.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (47.5x Sep-28E EPS: Vedant's own one-year-forward P/E median since 1-Jun-2022 times the retail peers' move over the same window, set at initiation). Five weeks on, the quarter changes the earnings path, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 6-Nov-2026 NSE close of ₹${PRICE.toFixed(2)}; the stock fell ${Math.abs(fall)}% that day. As at initiation, the target rests on the rule restoring much of the old premium: the post-break window (28.5x) gives ~₹${n0(post)} and the last 12 months (24.5x) ~₹${n0(l12)}, near the price, and the DCF ₹${n0(dcf.value)}.`,
    scen: [['Bear', SC.bear.tp, 'SSSG 0-3%, closures continue, margin towards 40%; 31.5x'], ['Base', V.tp, '47.5x Sep-28E'], ['Bull', SC.bull.tp, 'High single-digit SSSG, area +5% a year, Mohey and Twamev outgrow; 66x']],
  },
  risks: [
    'H2 falls short: a weak Q3 (fewer wedding dates than last year) would make FY27 a fourth year without real growth and test the FY28-29E recovery.',
    'Margin: marketing, incentive and loyalty costs stay up without the growth they are meant to buy; Q2 was the lowest margin in 23 quarters.',
    'Competition and GST: regional and new ethnic brands, and 18% GST on most of the range, keep pressure on price points above ₹2,500.',
    'Network: closures outpace openings; Twamev\'s build-to-suit stores take about two years each to open.',
    'Valuation: the target needs a re-rating to 47.5x; on the post-break or last-12-month multiples the stock is near fair value.',
  ],
  estimates,
  keyFinNote: 'Standalone accounts (the whole company since the Nov-2024 amalgamation); EBITDA before all other income (Screener basis); no minorities; EPS on 24.32 crore shares.',
  asOfNote: 'Written with information public by 6-Nov-2026: the 5-Nov-2026 results (board meeting ended 16:10 IST, after the close), investor presentation and results-day news, the earnings call held at 15:30 IST on 6-Nov-2026, and the 6-Nov NSE closing price (bhavcopy). The stock rose 1.8% on 5-Nov before the results.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MANYAVAR Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n1(est.rev)} EBITDA ${n1(est.ebitda)} (${n1(est.m)}%) PAT ${n1(est.pat)} vs act ${n1(q2.rev)}/${n1(q2.ebitda)} (${n1(q2.m)}%)/${n1(q2.pat)}; EPS chg ${chg.join('/')}; post ${n0(post)} l12 ${n0(l12)}`);
