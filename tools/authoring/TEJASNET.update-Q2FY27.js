// TEJASNET Q2FY27 results update (dated 19-Oct-2026, the trading day after the 16-Oct-2026 results and call).
// Writes data/raw/TEJASNET/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TEJASNET.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js TEJASNET && node tools/authoring/TEJASNET.update-Q2FY27.js && node src/model.js TEJASNET
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TEJASNET', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TEJASNET.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-19';
if (M.meta.asOf !== DATE) throw new Error(`TEJASNET model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 19-Oct-2026 close). The call was held on 16-Oct-2026 (transcript filed 22-Oct-2026).
const SRC = {
  ppt: { t: 'Tejas Networks Q2FY27 earnings call presentation, filed with NSE/BSE 16-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=c9e0674e-ace3-4792-937b-3e019836abb5.pdf' },
  call: { t: 'Tejas Networks Q2FY27 earnings call, 16-Oct-2026 (hosted by Emkay Global; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=12a0a32c-4113-40b7-9071-4b17d6847293.pdf' },
  news: { t: 'Sahi.com results-day report, 16-Oct-2026 (revenue ₹406 cr, order book ₹2,315 cr)', url: 'https://www.sahi.com/news/tejas-networks-q2-fy27-revenue-grows-to-406-crore-order-book-reaches-2-315-crore' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income) and daily closes', url: 'https://www.screener.in/company/TEJASNET/consolidated/' },
};

// GAM's Q2 estimate = the initiation path. Non-BSNL revenue FY27E ₹1,790 cr less Q1's ₹402 cr leaves ₹1,388 cr for
// Q2-Q4; a steady QoQ ramp g with 402(x + x² + x³) = 1,388 gives x = 1.0725, so Q2 ≈ ₹431 cr. BSNL add-on: none in
// Q2 (initiation: ₹800 cr of deliveries in H2FY27). EBITDA = 42% contribution on non-BSNL less a quarter of the
// ₹1,100 cr FY27E fixed costs; other income, interest and D&A a quarter of FY27E (₹35 / 380 / 371 cr); reported PAT
// after the ~25% deferred-tax credit Tejas books on losses (our engine books none).
let x = 1; for (let i = 0; i < 60; i++) x -= (402 * (x + x * x + x ** 3) - 1388) / (402 * (1 + 2 * x + 3 * x * x));
const est = { rev: 402 * x };
est.ebitda = est.rev * 0.42 - 1100 / 4; est.pbt = est.ebitda + 35 / 4 - 380 / 4 - 371 / 4; est.pat = est.pbt * 0.75; est.eps = est.pat / 17.8;
const act = { rev: 406, ebitda: -107, pbt: -277, pat: -207, eps: -11.62, oi: 8, int: 87, dep: 91 };
const q1 = { rev: 402, ebitda: -100, pbt: -271, pat: -202, eps: -11.36 };
const yy = { rev: 262, ebitda: -294, pbt: -473, pat: -307, eps: -17.36 };
const m = (o, k) => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA margin (%)', a: m(act, 'ebitda'), e: m(est, 'ebitda'), c: null, y: m(yy, 'ebitda'), q: m(q1, 'ebitda'), f: 'pct', bp: true },
    { k: 'PBT margin (%)', a: m(act, 'pbt'), e: m(est, 'pbt'), c: null, y: m(yy, 'pbt'), q: m(q1, 'pbt'), f: 'pct', bp: true },
    { k: `EBITDA (₹ cr; GAM est. (${Math.round(-est.ebitda)}))`, a: act.ebitda, e: null, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: `PBT (₹ cr; GAM est. (${Math.round(-est.pbt)}))`, a: act.pbt, e: null, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: `PAT (₹ cr; GAM est. (${Math.round(-est.pat)}))`, a: act.pat, e: null, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: null, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation path: non-BSNL revenue ramping ~7% a quarter to FY27E ₹1,790 cr (Q2 ₹${n0(est.rev)} cr), no BSNL add-on revenue until H2, 42% contribution, ₹275 cr a quarter of fixed costs; PAT after a ~25% deferred-tax credit. Loss lines carry no variance tag (a % on a negative number misleads): the margin rows carry the beat/miss; for losses, YoY/QoQ % are changes in the size of the loss (bracketed = smaller loss). Company EBITDA ₹(108) cr. No consensus found for a loss-making, thinly covered stock.`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page's two small tables are labelled for IT services ("QoQ CC / YoY CC"); Tejas reports one segment, so they
  // carry P&L and balance-sheet growth (Q2) and the half-year (H1, YoY only).
  verticals: [
    ['Q2 revenue', g(406, 402), g(406, 262)],
    ['Order book (₹2,315 cr)', g(2315, 1529), null],
    ['Net working capital (₹4,235 cr)', g(4235, 4478), null],
    ['Inventory (₹2,314 cr)', g(2314, 2358), null],
    ['Net debt (₹4,384 cr)', g(4384, 4277), null],
  ],
  geos: [
    ['H1 revenue (₹808 cr)', null, g(808, 464)],
    ['Q2 India revenue (~88%)', null, null],
    ['Q2 international revenue (~12%)', null, null],
    ['Order book: India 96%, intl. 4%', null, null],
  ],
  kpis: [
    ['Order book (₹ cr)', '2,315', '1,529', 'Includes part of the ₹1,537 cr BSNL add-on LoI (POs come site by site); "most of it" by Dec-26'],
    ['Revenue mix, India / international (%)', '88 / 12', '~50 / 50', 'Q2: BSNL add-on and first South-America 5G RAN shipments; Q1 was half international'],
    ['EBITDA, company basis (₹ cr)', '(108)', '(99)', 'Screener basis (107) / (100); flat QoQ on flat revenue'],
    ['Trade receivables, net of advances (₹ cr)', '2,042', '2,232', 'Collections, non-recourse discounting; big BSNL milestone collections expected in Q3'],
    ['Inventory (₹ cr)', '2,314', '2,358', '"Significant portion" for the BSNL add-on; to fall to normal levels "over the next few quarters"'],
    ['Cash and equivalents (₹ cr)', '451', '589', ''],
    ['Net debt (₹ cr)', '4,384', '4,277', 'Up on operating losses and capex; above FY26 net worth'],
    ['Interest / D&A (₹ cr)', '87 / 91', '85 / 94', 'Other income ₹8 cr (Q1 ₹9 cr)'],
    ['Patents filed (cumulative)', '748', '722', '26 filed in Q2; 266 are 5G-Advanced/6G standards-related'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['AVS Prasad, CFO', 'The high levels of inventory, we expect a significant portion of the inventories would be utilized in executing the BSNL 4G order in the coming quarters, for which the deliveries have already started in Q2 FY27.', 'call'],
  ['Arnob Roy, MD', 'This is the quarter when we will see a significant amount of collections coming from BSNL, which are connected to the milestones that we have achieved. So I cannot specify the exact number, but it is going to substantially reduce our receivables.', 'call'],
  ['Arnob Roy, MD', 'All of INR1,500 crores is not there in the order book yet, but they will come -- most of it, we expect to come by the end of this quarter.', 'call'],
  ['Arnob Roy, MD', 'By the time we were delivering BSNL, a lot of the Indian operators had already built their 4G and 5G networks ... So in the next expansion phase, that\'s going to happen.', 'call'],
  ['Arnob Roy, MD', 'From a debt point of view, we\'re going to see a significant reduction ... both inventory and debt is going to come down significantly with the order.', 'call'],
  ['Presentation, focus areas', 'Achieve quarterly positive EBITDA financial performance.', 'ppt'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS = pre-tax loss per share (no tax booked).
const old = init.estimates, ob = A.build;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT, pre-tax basis (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS, pre-tax basis (₹)', old: old.pat.map(p => p / sh), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Non-BSNL revenue (₹ cr)', [1790, 2240, 2800], ob.nonBsnl],
    ['BSNL add-on + AMC revenue (₹ cr)', [800, 837, 150], ob.bsnl.map((v, i) => v + ob.amc[i])],
    ['Fixed costs, unchanged (₹ cr)', ob.fixed, ob.fixed],
  ],
};

const ev = V.blend.methods.find(x => x.key === 'evs'), peer = V.blend.methods.find(x => x.key === 'peer'), dcf = V.blend.methods.find(x => x.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'TEJASNET', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-16', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Order book up 51%, but revenue outside BSNL stalls. Non-BSNL cut ~10%, target to ₹${n0(V.tp)}: ${rating === 'SELL' ? 'downgrade to SELL' : rating}`,
  verdict: `A miss on revenue and margin: ₹406 cr (flat QoQ) against our ~₹${n0(est.rev)} cr path, with BSNL add-on shipments only just starting. We cut non-BSNL revenue by 9-11% a year and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} that is ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'downside' : 'upside'}: ${rating}${rating !== prev.rating ? ` (was ${prev.rating})` : ''}.`,
  takeaways: [
    `Revenue ₹406 cr (+55% YoY, +1% QoQ) was ~6% below our ₹${n0(est.rev)} cr path, even though it already includes initial BSNL add-on and South-America 5G RAN shipments: the non-BSNL business (optical, IP, FTTx) did not grow QoQ. India was 88% of revenue (Q1: about half international).`,
    `EBITDA ₹(107) cr, margin (26.4%) vs our (${Math.abs(r1(m(est, 'ebitda')))}%): costs held at ~₹275 cr a quarter, so the shortfall is all revenue. PBT ₹(277) cr was close to our ₹(${Math.round(-est.pbt)}) cr only because interest and D&A were lower; PAT ₹(207) cr after deferred tax.`,
    'Order book ₹2,315 cr (Q1 ₹1,529 cr), 96% India: the BSNL add-on POs (TCS LoI ₹1,537 cr) arrive site by site, "most" by Dec-26. New wins: BharatNet III routers (3 states), L1 in a pan-India strategic OTN tender, GPON for ISPs, a pan-African 400G DWDM operator.',
    'Balance sheet: working capital fell to ₹4,235 cr (₹4,478 cr) on collections and discounting, but net debt rose again to ₹4,384 cr. Management promises "significant" collections from BSNL in Q3 and lower inventory and debt as the add-on ships; no numbers.',
  ],
  results, ops, quotes,
  view: [
    'The BSNL leg of the thesis is on track: the add-on LoI became POs and shipments started in Q2, so our ₹800 cr of FY27E add-on revenue (H2) stands, and the inventory and debt release we treat as cash-like (₹2,991 cr of excess working capital) has begun: receivables net of advances fell ₹190 cr QoQ.',
    `The non-BSNL leg is weaker than we modelled. We had non-BSNL revenue ramping ~7% a quarter to ₹1,790 cr in FY27E (+62%); two quarters in, total revenue is flat at ~₹400 cr a quarter with BSNL and the first South-America 5G shipments inside it, and international fell from about half of revenue to 12%. We cut non-BSNL to ₹1,600 / 2,050 / 2,560 cr for FY27-29E (9-11% lower); FY27E revenue falls to ₹${n0(F.sales[0])} cr. The order-book additions (OTN, BharatNet routers, GPON, Africa DWDM) support the H2 step-up we still need (~₹800 cr of non-BSNL).`,
    `Margins follow revenue: on unchanged contribution margins and ~₹1,100 cr of fixed costs, EBITDA margin is now (${Math.abs(r1(F.ebitda[0] / F.sales[0] * 100))}%) / (${Math.abs(r1(F.ebitda[1] / F.sales[1] * 100))}%) / ${r1(F.ebitda[2] / F.sales[2] * 100)}% for FY27-29E, so EBITDA breakeven moves from FY28E to FY29E, behind management's aim of quarterly positive EBITDA. The pre-tax loss widens to ₹${n0(-F.pat[0])} cr in FY27E (was ₹${n0(-old.pat[0])} cr); in the table, a positive % change on a loss means a larger loss.`,
  ],
  valuation: {
    rows: [
      ['EV/Sales (primary)', `${ev.mult}x Sep-28E revenue ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['EV/Sales at peer median (cross-check)', `${peer.mult}x Sep-28E revenue`, Math.round(peer.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (4.5x EV/Sales on Sep-28E revenue, derived at initiation from Tejas's own forward EV/Sales history and the telecom-equipment peer set's de-rating): three weeks on, only revenue and the losses that fund the balance sheet change. Sep-28E revenue falls to ₹${n0(ev.metric)} cr (was ₹${n0((old.sales[1] + old.sales[2]) / 2)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% ${V.upside < 0 ? 'below' : 'above'} the 19-Oct-2026 close of ₹${n0(M.price.last)}; the stock fell 4.5% on 19-Oct from ₹474.75 on 16-Oct. The rule gives ${rating}${rating !== prev.rating ? `, a downgrade from ${prev.rating}` : ''}; the DCF (negative equity value at 138.8% working capital on growth) and the peer multiple both sit far below, so the risk is skewed down unless international wireless scales.`,
    scen: [['Bear', SC.bear.tp, '2.5x: add-on slips, international stays small, inventory written down, equity raise'], ['Base', V.tp, '4.5x Sep-28E revenue'], ['Bull', SC.bull.tp, '4.5x on ~10pp faster growth: international 5G/optical scale, further BSNL phase']],
  },
  risks: [
    'Upside: BSNL milestone collections and add-on shipments cut net debt faster than we assume; a new BSNL phase or a 5G upgrade; a private-operator 4G/5G radio win (trials under way).',
    'Upside: international wireless (NEC radio partnership, South-America 5G, North America/APAC POCs, Tier-1 custom radios) converts into large orders.',
    'Downside: non-BSNL revenue stays near ₹400 cr a quarter; EBITDA stays negative and net debt (₹4,384 cr) keeps rising, forcing an equity raise.',
    'Downside: inventory bought for the add-on (₹2,314 cr) is not fully used, or BSNL acceptances and payments slip again.',
    'Customer concentration: BSNL via TCS remains the single largest source of revenue and receivables.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 19-Oct-2026: the 16-Oct-2026 results, presentation and earnings call, results-day news, and the 19-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TEJASNET Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} vs act ${act.rev}; est PBT ${Math.round(est.pbt)} vs act ${act.pbt}`);
