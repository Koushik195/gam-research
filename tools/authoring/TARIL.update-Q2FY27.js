// TARIL Q2FY27 results update (dated 14-Oct-2026, the trading day after the 13-Oct-2026 results and earnings call).
// Writes data/raw/TARIL/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/TARIL.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js TARIL && node tools/authoring/TARIL.update-Q2FY27.js
// Price: Screener's stored series is weekly; the 12/13/14-Oct-2026 daily closes (Screener daily chart, fetched
// 22-Dec-2026) were added to data/raw/TARIL/screener.json so the model prices at the 14-Oct close (Rs349.50).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TARIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TARIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-14';
if (M.meta.asOf !== DATE) throw new Error(`TARIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 14-Oct-2026 close). The NSE copy of the investor presentation did not respond to an
// automated download; the call (13-Oct-2026, evening) is cited by date, its transcript was filed with BSE on 21-Oct.
const SRC = {
  call: { t: 'TARIL Q2 & H1 FY27 earnings call, 13-Oct-2026 (held live; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/c6ea7143-b11b-476d-b641-f95e60046a6c.pdf' },
  gr: { t: 'Goodreturns, 13-Oct-2026 18:16 IST (standalone results, order inflow and order book)', url: 'https://www.goodreturns.in/news/taril-q2-results-good-or-bad-347-yoy-jump-in-net-profit-to-rs-75-crore-revenue-climbs-66-1541167.html' },
  bnt: { t: 'Business News Today, 14-Oct-2026 (consolidated results, profit to owners, H1 order inflow, share-price move)', url: 'https://business-news-today.com/transformers-and-rectifiers-nse-taril-q2-profit-jumps-118-as-rs-7237cr-order-book-sparks-share-rally/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA excludes other income) and daily closes', url: 'https://www.screener.in/company/TARIL/consolidated/' },
};

// Q2FY27 actual vs our implied Q2 estimate. GAM's Q2 estimate is the initiation's FY27E path applied to the quarter:
// revenue +20% YoY on Q2FY26 (Rs460 cr), EBITDA margin 15.5%, a quarter of FY27E other income (Rs30 cr),
// interest (Rs65 cr) and ~Rs7.5 cr depreciation, and 28% for tax plus minorities (the initiation's _taxWhy).
// PAT is attributable to owners; EPS on 30.02 cr shares.
const est = { rev: 460.03 * 1.2 };
est.ebitda = est.rev * 0.155; est.pbt = est.ebitda + 30 / 4 - 65 / 4 - 7.5; est.pat = est.pbt * 0.72; est.eps = est.pat / 30.02;
const act = { rev: 739.44, ebitda: 129, pbt: 110, pat: 79.8, eps: 2.66 };
const q1 = { rev: 572.34, ebitda: 93, pbt: 88, pat: 61.5, eps: 2.05 };
const q2fy26 = { rev: 460.03, ebitda: 52, pbt: 45, pat: 33.91, eps: 1.13 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated. GAM est. = the initiation\'s FY27E path for the quarter: revenue +20% YoY, EBITDA margin 15.5% (excl. other income, Screener basis), a quarter of FY27E other income, interest and depreciation, 28% for tax and minorities. PAT is after minorities (Rs1.6 cr in Q2). Standalone: revenue ₹709 cr (+66%), EBITDA ₹114 cr (16.1%), PAT ₹75 cr. No pre-results consensus was found.',
  src: [SRC.bnt, SRC.gr, SRC.scr],
};

// The page's two small tables are headed "Industry vertical" / "Geography" with QoQ / YoY columns; TARIL has one
// segment, so they carry consolidated and standalone P&L growth, and order growth (row labels say which).
const ops = {
  verticals: [
    ['Revenue, consolidated', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / q2fy26.rev - 1) * 100)],
    ['EBITDA, consolidated', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / q2fy26.ebitda - 1) * 100)],
    ['PAT to owners, consolidated', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / q2fy26.pat - 1) * 100)],
    ['Revenue, standalone', 26.8, 65.5],
    ['EBITDA, standalone', 53, 203],
  ],
  geos: [
    ['Order inflow (₹1,169 cr)', r1((1169 / 2114 - 1) * 100), 97],
    ['Unexecuted order book (₹7,237 cr)', r1((7237 / 6630 - 1) * 100), r1((7237 / 5472 - 1) * 100)],
    ['H1 revenue, consolidated (₹1,312 cr)', null, 33],
  ],
  kpis: [
    ['Order book / inflow (₹ cr)', '7,237 / 1,169', '6,630 / 2,114', '18-24 months to execute; Q1 inflow = H1 ₹3,283 cr less Q2'],
    ['Enquiries under negotiation (₹ cr)', '~21,000', '', '80% domestic, 20% export; half government, half private'],
    ['Production (MVA)', '~9,500', '', '~56% of power transformers executed at 400 kV+; 55-60% of the order book'],
    ['Exports, share of revenue / order book', '~8% / ~15%', '', 'First UK subsidiary set up Sep-2026'],
    ['Capacity after expansion (MVA)', '75,000', '', 'Changodar to 35,000 MVA (₹150 cr), commissioning around Diwali'],
    ['Net working capital, standalone (days)', '154', '', 'Inventory 93, receivables 117, payables 56; target 110-120'],
    ['Debt / cash, standalone (₹ cr)', '575 / 77', '', 'Debt/equity 0.35x; no further fund-raising planned'],
    ['Price variation in revenue growth', '7-8 pts', '', 'Pass-through billed every quarter; no list-price increase'],
    ['New orders of note', 'NPCIL Kaiga 5-6', '', 'First nuclear order (generator transformers, 400 kV+); also MEIL, APTRANSCO, DVC, GETCO'],
  ],
  src: [SRC.call, SRC.gr, SRC.bnt],
};

const quotes = [
  ['Satyen Mamtora, MD & CEO', 'TARIL\'s Q2 FY27 performance reflects better execution, improved capacity utilization, and operating leverage across manufacturing facilities.', 'call'],
  ['Satyen Mamtora, MD & CEO', 'Following our Q2 performance, we remain confident of achieving FY27 guidance and continue to remain on track with our growth plans for the full year.', 'call'],
  ['Mehul Shah, CFO', 'Yes, I think we are maintaining our, you know, INR3,200 crores, so I think we are good at that.', 'call'],
  ['Satyen Mamtora, MD & CEO', 'So, our target is to reach a growth of 25% and beyond. So, we are keeping it the same.', 'call'],
  ['Mehul Shah, CFO', 'We are looking at around 200 basis point to 300 basis point margin expansion through this backward integration ... FY28 and then the FY29, so it will gradually increase.', 'call'],
  ['Management (CTC plant)', 'By Diwali, the plant will be commissioned ... And by quarter four this year, we should be commercially manufacturing CTC, but this CTC will be only for TARIL transformers currently.', 'call'],
  ['Satyen Mamtora, MD & CEO', 'I don\'t see there is a huge price war or lowering of margins by competitors. Everybody has enough orders in hand.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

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
    ['Revenue growth (%)', [20, 25, 22], F.salesGrowth.slice(-3).map(r1)],
    ['EBITDA margin (%)', [15.5, 16.5, 17.0], [16.5, 17.0, 17.5]],
    ['Other income (₹ cr)', [30, 28, 28], [28, 28, 28]],
  ],
};
const ch = i => r1((ne[i] / oe[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'TARIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-13', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Execution finally shows up: a big beat on revenue and margin. We raise EPS 8-15%, but the 15% rally takes the stock past our target',
  verdict: `A clear beat: revenue ₹${n0(act.rev)} cr (+61% YoY) vs our ₹${n0(est.rev)} cr and PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr. We raise FY27-29E EPS by ${ch(0)}% / ${ch(1)}% / ${ch(2)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} (+15% on the day) the stock is ${Math.abs(Math.round(V.upside))}% above it: ${rating} (was ${prev.rating}).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +61% YoY and +29% QoQ, 34% above our implied ₹${n0(est.rev)} cr: Moraiya utilisation rose and the execution slippage of FY26 and Q1FY27 reversed. Price variation added 7-8 pts of growth (CFO).`,
    `EBITDA margin 17.4% (Q1 16.2%, Q2FY26 11.3%; our 15.5%) on operating leverage: other expenses fell to 9% of revenue from 12%. PAT to owners ₹${n0(act.pat)} cr (+135% YoY). H1 revenue ₹1,312 cr (+33%).`,
    'Order book ₹7,237 cr (+32% YoY, +9% QoQ), inflow ₹1,169 cr including the first nuclear order (NPCIL Kaiga); ₹21,000 cr of enquiries. Changodar (to 35,000 MVA; group 75,000 MVA) commissions around Diwali; the CTC plant slips to commercial output in Q4FY27.',
    `What changed: the execution risk behind our below-guidance forecast has eased. We now model FY27E at management's ~₹3,200 cr (+27%) and margins 50-100 bp higher; the 22x Sep-28E P/E is unchanged. Working capital (154 days) still absorbs the cash.`,
  ],
  results, ops, quotes,
  view: [
    'At initiation we stayed below the +25% FY27 guidance because the company had missed its FY26 revenue and order-book guidance and Q1FY27 grew only 8%. Q2 answers most of that: revenue +61%, H1 +33%, and H2 now needs only ~₹1,870 cr (+23% on FY26 H2) to reach ~₹3,200 cr, with Changodar adding capacity from November. We move FY27E revenue growth to +27% (was +20%); FY28-29E to +24% / +20% (was +25% / +22%) on the higher base, as 75,000 MVA at ~₹7 lakh/MVA caps transformer revenue near ₹4,500-4,700 cr until the Moraiya EHV expansion and third-party sales from the backward-integration plants.',
    'Margin: 17.4% is above the ~16% management still guides, and H2 carries high-cost copper and CRGO inventory (mostly under price-variation clauses). We take FY27E to 16.5% (H2 ~16.3%) and FY28-29E to 17.0% / 17.5%, half of the 200-300 bp the backward-integration plants are guided to add, phased FY28-29 (the CTC plant moved from Q2 to Q4FY27).',
    'The beat raises FY27-29E EPS by 8-15%, and our target by 8%. But the stock rose 15% on 14-Oct to ₹350, already ~24x our Sep-28E EPS against our 22x; at the house rule\'s thresholds that is a SELL. The rating change is about price, not the quarter. Cash conversion remains the weak point: standalone debt rose to ~₹575 cr and working capital to 154 days, with positive free cash flow promised only from FY27 year-end.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (22x P/E on Sep-28E EPS, derived at initiation from TARIL's own forward-P/E median since 2021 adjusted for the capital-goods peers' re-rating): two weeks on, the quarter changes earnings, not the evidence for the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 14-Oct-2026 close of ₹${n0(M.price.last)} (13-Oct: ₹304.00). We found no broker target revisions published by 14-Oct.`,
    scen: [['Bear', SC.bear.tp, '10.5x: execution slips again, working capital absorbs cash, prices fall as capacity rises'], ['Base', V.tp, '22x Sep-28E'], ['Bull', SC.bull.tp, '37.5x: full backward-integration margin, exports and nuclear/HVDC orders scale']],
  },
  risks: [
    'Upside: execution keeps running at Q2\'s pace (H2 > ₹1,870 cr), order inflow from the ₹21,000 cr pipeline, early backward-integration gains, nuclear and HVDC qualification.',
    'Execution: Changodar ramp-up, CTC/pressboard/bushing plants slipping further (CTC already moved a quarter).',
    'Working capital (154 days) and debt (~₹575 cr standalone) keep rising; retention money ~₹200 cr.',
    'Raw materials: copper, CRGO and transformer oil stay high; fixed-price orders are exposed.',
    'Competition: new capacity (300+ Indian makers, MNC expansions, new listings) erodes pricing once the shortage eases.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 14-Oct-2026: the 13-Oct-2026 results and earnings call, results-day news, and the 14-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TARIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs ${act.rev}; est EBITDA ${Math.round(est.ebitda)} vs ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
