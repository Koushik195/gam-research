// BHEL Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results).
// Writes data/raw/BHEL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/BHEL.json; old estimates are the initiation's (history.json events[0]); the
// implied quarterly estimate uses the frozen initiation model (public/frozen/BHEL.json).
// Usage: node src/model.js BHEL && node tools/authoring/BHEL.update-Q2FY27.js && node src/model.js BHEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BHEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BHEL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BHEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`BHEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 15-Oct-2026). BHEL held no earnings call that we could find for Q2FY27;
// the company's commentary is its supplementary information filed with BSE/NSE on 14-Oct-2026.
const SRC = {
  si: { t: 'BHEL Q2 FY2027 Results: Supplementary Information, filed with BSE/NSE 14-Oct-2026 (standalone financials, order book, execution)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/10a2bb48-72eb-423a-8d45-d9bf54e8e5f2.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and daily closes', url: 'https://www.screener.in/company/BHEL/consolidated/' },
  psu: { t: 'PSU Connect, 14-Oct-2026 (H1FY27 segment revenue)', url: 'https://www.psuconnect.in/Financial/bhel-q2-net-profit-jumps-120-to-810-crore-h1-profit-at-1192-crore' },
  btp: { t: 'Business Today results preview, 14-Oct-2026 09:49 IST (Kotak, PL Capital, JM Financial Q2 estimates; pre-results targets)', url: 'https://www.businesstoday.in/markets/trending-stocks/story/bhel-q2-results-today-check-preview-key-expectations-growth-monitorables-price-targets-561424-2026-10-14' },
  bt: { t: 'Business Today, 15-Oct-2026 15:15 IST (post-results broker views: CLSA, Jefferies, Axis Capital, PL, Macquarie, ICICI Securities, JM Financial; segment margins)', url: 'https://www.businesstoday.in/markets/stocks/story/bhel-target-price-stock-falls-6-even-as-brokerage-ups-estimates-should-you-buy-sell-or-hold-561824-2026-10-15' },
  ao: { t: 'Angel One, 15-Oct-2026 (results summary; 15-Oct close)', url: 'https://www.angelone.in/news/stocks/bhel-share-price-in-focus-reports-120-rise-in-q2-fy27-net-profit' },
};

// Q2FY27 actual (consolidated, Screener basis) vs our implied Q2 estimate and the street.
// GAM's Q2 estimate = the initiation's FY27E path applied to the quarter: revenue = Q2FY26 x (1 + FY27E growth 22.0%);
// EBITDA margin = Q2FY26 margin + the FY27E YoY expansion (10.5% FY27E less 7.6% FY26); other income, interest and
// depreciation = a quarter of the initiation's FY27E lines; tax 25.5%; EPS on 347.8 m shares.
const q2fy26 = { rev: 7512, ebitda: 581, oi: 189, pbt: 499, pat: 375, eps: 1.08 };
const q1 = { rev: 7698, ebitda: 504, oi: 226, pbt: 508, pat: 377, eps: 1.08 };
const act = { rev: 9300, ebitda: 1026, oi: 271, pbt: 1089, pat: 821, eps: 2.36 };
const fy26m = FZ.annual.ebitda.at(-1) / FZ.annual.sales.at(-1) * 100;
const est = { rev: q2fy26.rev * (F0.sales[0] / FZ.annual.sales.at(-1)) };
est.m = q2fy26.ebitda / q2fy26.rev * 100 + (F0.ebitdaMargin[0] - fy26m);
est.ebitda = est.rev * est.m / 100; est.oi = F0.otherIncome[0] / 4;
est.pbt = est.ebitda + est.oi - F0.interest[0] / 4 - F0.dep[0] / 4; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
// Consensus = simple average of the three published previews (Kotak, PL Capital, JM Financial; Business Today 14-Oct).
const cons = { rev: (10658.6 + 9563.1 + 9015) / 3, ebitda: (1042.3 + 985 + 676.7) / 3, pat: (778.7 + 713.7 + 509.6) / 3 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA excludes other income; the company's standalone EBITDA of ₹1,286 cr includes it). GAM est. = the initiation's FY27E path for the quarter: Q2FY26 revenue +22.0% and margin +${r1(F0.ebitdaMargin[0] - fy26m)} pt (FY27E 10.5% vs FY26 ${r1(fy26m)}%), a quarter of FY27E other income, interest and depreciation, 25.5% tax. Consensus = average of the Kotak, PL Capital and JM Financial previews (revenue ₹9,015-10,659 cr, PAT ₹510-779 cr).`,
  src: [SRC.scr, SRC.si, SRC.btp],
};

// Segments: Q2FY27 standalone (Power ₹6,637.9 cr, Industry ₹2,662.5 cr; YoY +17% / +45%), Q1FY27 Power ₹5,920 cr,
// Industry ₹1,778 cr (H1 Power ₹12,557 cr, Industry ₹4,441 cr). Order book ₹2,57,571 cr (Q1: ₹2,60,255 cr; Q2FY26 ₹2,19,641 cr).
const pw = 6637.9, ind = 2662.45;
const ops = {
  verticals: [
    [`Power revenue (₹${n0(pw)} cr)`, r1((pw / 5920 - 1) * 100), 17.0],
    [`Industry revenue (₹${n0(ind)} cr)`, r1((ind / 1778 - 1) * 100), 45.0],
    [`Total revenue (₹${n0(act.rev)} cr)`, r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)],
    ['EBITDA (consolidated, ₹1,026 cr)', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)],
  ],
  geos: [
    ['Order book (₹2,57,571 cr)', r1((257571 / 260255 - 1) * 100), r1((257571 / 219641 - 1) * 100)],
    ['Order inflow (~₹4,000 cr)', r1((4000 / 26000 - 1) * 100), -82],
    ['Customer collections (₹13,179 cr)', null, 33.0],
    ['Gross operating margin (₹3,549 cr)', null, 46.4],
  ],
  kpis: [
    ['Tables above', 'Segments', 'Orders, cash', 'Growth QoQ / YoY in rupees (the page header reads "CC": not applicable to BHEL). Standalone segment data; EBITDA consolidated'],
    ['Order book (₹ cr)', '2,57,571', '2,60,255', 'First QoQ decline in three years (CLSA); 6.1x our new FY27E revenue'],
    ['Order inflow (₹ cr)', '~4,000', '~26,000', 'H1 ~₹30,000 cr; Q2: Heo and Tato-I hydro, 265 traction transformers, FR6B gas turbine'],
    ['Non-thermal order book (₹ cr)', '~78,500', 'n.a.', 'Transportation ~16,400, transmission ~13,600, nuclear ~12,800, coal gasification ~9,000, defence ~7,300, hydro ~6,400'],
    ['Segment result margin: Power / Industry (%)', '12.9 / 19.5', 'n.a.', '+250 bp / +420 bp YoY (Jefferies, via Business Today)'],
    ['Gross margin YoY', '+595 bp', '+202 bp', 'Jefferies (Q2) / JM Financial (Q1): newer, better-priced orders in execution'],
    ['Receivable days', '94', '120 (Q2FY26)', 'Trade receivables ₹9,718 cr (+1.3% YoY) on revenue +24%'],
    ['Capacity added (MW)', '660', '1,600', 'Udangudi Unit 1 (TANGEDCO); H1 2,260 MW vs FY27 target 4,790 MW'],
    ['Interest cost (₹ cr)', '125', '140', 'Borrowings falling as collections rise'],
  ],
  src: [SRC.si, SRC.psu, SRC.bt, SRC.scr],
};

// No earnings call found; commentary is the company's own (supplementary information) plus broker views on results day.
const quotes = [
  ['BHEL, supplementary information', 'Disciplined execution enabling targeted topline and margins.', 'si'],
  ['BHEL, supplementary information', 'Growing order book across sectors created potential; conversion in value through disciplined execution.', 'si'],
  ['BHEL, supplementary information', 'Overall, 2,260 MW capacity addition achieved during H1 FY27, against a target of 4,790 MW in FY27.', 'si'],
  ['BHEL, supplementary information', 'Converting a substantial order backlog into cash through steady execution, timely billing and collections.', 'si'],
  ['CLSA (Underperform, TP ₹351), as reported', 'Competition caused the first quarter-on-quarter backlog decline in three years; the backlog appears to have peaked.', 'bt'],
  ['Macquarie (upgraded to Neutral, TP ₹420), as reported', 'Q2 order intake fell 82% YoY, but only 13% YoY in H1; estimates raised on execution and margins.', 'bt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = FZ.forecast.assumptions || {};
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
    ['Revenue growth (%)', [22.0, 20, 16], F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', F0.ebitdaMargin, F.ebitdaMargin],
    ['Interest cost (₹ cr)', F0.interest, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'BHEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin breaks out to 11%; order intake stalls. Estimates up ~8%, HOLD retained',
  verdict: `A clear beat on margin and profit, revenue in line. We raise FY27-29E EPS by ${r1(Math.min(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}-${r1(Math.max(...ne.map((v, i) => (v / oe[i] - 1) * 100)))}% and the target by ${r1((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${up}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+23.8% YoY, +20.8% QoQ), 1.5% above our ₹${n0(est.rev)} cr path but 4.6% below the average of three previews. Industry was the surprise: +45% YoY to ₹${n0(ind)} cr (transportation, transmission, defence), Power +17% to ₹${n0(pw)} cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 11.0% (+330 bp YoY; our ${r1(est.m)}%, previews ${r1(mg(cons))}%): gross margin +595 bp as orders won since FY24 at better prices enter execution. PAT ₹${n0(act.pat)} cr (+119% YoY), ${r1((act.pat / est.pat - 1) * 100)}% above our path and ${r1((act.pat / cons.pat - 1) * 100)}% above the previews.`,
    'Cash improved: collections ₹13,179 cr (+33% YoY), receivable days 94 (120), interest cost down to ₹125 cr.',
    'The worry is orders: Q2 inflow only ~₹4,000 cr (Q1 ~₹26,000 cr) and the book slipped 1% QoQ to ₹2.58 lakh cr, the first fall in three years. The stock fell 6.4% on 15-Oct after a 4.9% rise on results day. We raise FY27E revenue growth to 25% and margins by 30-50 bp; the 32x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the initiation\'s central call, that margins would rise as the FY24-26 supercritical orders (won at better prices) reach heavy execution and fixed employee costs are spread over more revenue. Q2 margin of 11.0% (Q2FY26: 7.7%) was earned outside the seasonally strong Q4. What we cannot yet see is how much came from provision write-backs: the supplementary information gives no cost breakdown, so we keep a discount to the most bullish broker margins.',
    `Revenue: H1FY27 revenue was ₹16,998 cr (+31% YoY), which made our old FY27E (+22%) look conservative: it needed only +16.5% in H2. We now model +25% for FY27E (₹${n0(F.sales[0])} cr, H2 +21%) with Industry growing 23% (was 13%), and leave FY28-29E growth at 20% / 16%. Margin: FY27E 11.0% (was 10.5%), FY28E 12.0% (11.5%), FY29E 12.8% (12.5%). Lower borrowings cut FY27E interest by ₹60 cr. EPS rises ${r1((ne[0] / oe[0] - 1) * 100)}% / ${r1((ne[1] / oe[1] - 1) * 100)}% / ${r1((ne[2] / oe[2] - 1) * 100)}%.`,
    'Orders are the new debate. A weak Q2 (~₹4,000 cr) after a large Q1 matters less for FY27-29 revenue (the book is 6x revenue) than for the length of the cycle: CLSA argues the backlog has peaked as JSW-Toshiba, L&T, Thermax and Chinese vendors compete harder. Thermal awards are lumpy, so one quarter does not settle it; we do not raise FY29E growth until intake recovers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (32x P/E on Sep-28E EPS, set at initiation from BHEL's 33.9x forward-P/E median since Apr-2024, adjusted for the peers' de-rating) and roll nothing forward: two weeks on, only earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 15-Oct-2026 close of ₹${n0(M.price.last)}: HOLD. The DCF (₹${n0(dcf.value)}) still says the price discounts a long, profitable cycle that cash flows do not yet show. Post-results broker targets run from ₹305 (Axis Capital, Sell) to ₹550 (ICICI Securities, Buy); ours sits mid-range.`,
    scen: [['Bear', SC.bear.tp, '26x: execution slips, revenue ~+10% a year, margin near 8%, thermal ordering fades after FY28'], ['Base', V.tp, '32x Sep-28E'], ['Bull', SC.bull.tp, '34x: revenue +25-30%, margin ~14% by FY29E, nuclear and HVDC orders']],
  },
  risks: [
    'Order intake: a second weak quarter would support the "peak backlog" view and compress the multiple (downside).',
    'Margin quality: if Q2 included provision write-backs, the run-rate is lower; fixed-price EPC contracts carry overrun and LD risk (LD claims ₹3,673 cr in contingent liabilities, Mar-2026).',
    'Execution: H1 capacity addition was 2,260 MW against a 4,790 MW FY27 target; site and vendor delays recur.',
    'Upside risk: faster execution of the ₹2.58 lakh cr book, nuclear (700 MW fleet) and HVDC awards, or further private and state thermal orders.',
    'Government ownership (58.2% after the FY26 offer for sale): a further OFS would add supply.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results and supplementary information (BSE/NSE), results-day and next-day news and broker views, and the 15-Oct closing price (Screener.in daily series). No earnings call for the quarter was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BHEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} m ${r1(est.m)} PAT ${Math.round(est.pat)} vs act ${act.pat}; cons PAT ${Math.round(cons.pat)}`);
