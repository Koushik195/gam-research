// Swiggy Q2FY27 results update (dated 23-Oct-2026, the trading day after the 22-Oct-2026 results and call).
// Writes data/raw/SWIGGY/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/SWIGGY.json; old estimates are the initiation's (history.json); old segment
// drivers are the initiation's assumptions (copied to scratch before the revision).
// Usage: node src/model.js SWIGGY && node tools/authoring/SWIGGY.update-Q2FY27.js && node src/model.js SWIGGY
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SWIGGY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SWIGGY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-23';
if (M.meta.asOf !== DATE) throw new Error(`SWIGGY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, S = F.seg;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 23-Oct-2026 close).
const SRC = {
  sl: { t: 'Swiggy Q2FY27 shareholders\' letter and results, 22-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=32a9db53-5a56-46fd-84b6-2b5ddf39f995.pdf' },
  call: { t: 'Swiggy Q2FY27 earnings call, 22-Oct-2026 (transcript filed with BSE/NSE 29-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2744a099-bb7d-4563-91e9-42034f60c527.pdf' },
  inc42: { t: 'Inc42, "Swiggy shares plunge 17% to 52-week low after Q2, brokerages cut price targets", 23-Oct-2026', url: 'https://inc42.com/buzz/swiggy-shares-plunge-17-to-52-week-low-after-q2-brokerages-cut-price-targets/' },
  gr: { t: 'Goodreturns, ICICI Securities keeps Buy (TP ₹400), 23-Oct-2026', url: 'https://www.goodreturns.in/personal-finance/swiggy-share-price-outlook-after-crashes-16-to-52-week-low-icici-securities-keeps-buy-sees-127-upsid-1543323.html' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share price', url: 'https://www.screener.in/company/SWIGGY/consolidated/' },
};

// GAM Q2 estimate = the path stated in the 30-Sep-2026 initiation (assumptions.json _why notes):
//  Food GOV = Q2FY26 x (1 + 17.5% FY27E growth); revenue 23.3% of GOV; adjusted EBITDA 3.4% of GOV (FY27E).
//  Instamart GOV = Q1FY27 7,907 x 1.106 (the double-digit QoQ path that gives +30% for FY27E); revenue at Q1's
//  15.6% of GOV (inventory ownership not before H2); adjusted EBITDA at the FY27E -9.2% of GOV.
//  Out-of-home GOV = Q2FY26 x 1.35, revenue 8.5%, EBITDA 0.8% of GOV. Supply chain at Q1's run-rate (₹3,195 cr,
//  -1.5%). Platform innovations revenue ₹85 cr on the path to FY27E ₹349 cr, at -190%.
//  Reported EBITDA = adjusted - ESOP (₹720 cr/4) + Ind AS 116 rent (₹740 cr/4). PAT adds Q1 other income (₹211 cr),
//  less interest (₹215 cr/4), depreciation ~₹300 cr and associate loss; no tax.
const e = {};
e.foodGov = 10054 / 1.177 * 1.175; e.imGov = 7907 * 1.106; e.oohGov = 1508 / 1.349 * 1.35;
e.gov = e.foodGov + e.imGov + e.oohGov;
e.rev = e.foodGov * 0.233 + e.imGov * 0.156 + e.oohGov * 0.085 + 3195 + 85;
e.food = e.foodGov * 0.034; e.im = -0.092 * e.imGov;
e.adj = e.food + e.im + e.oohGov * 0.008 - 48 - 0.019 * 85 * 100;
e.ebitda = e.adj - 180 + 185; e.pat = e.ebitda + 211 - 54 - 300 - 1; e.eps = e.pat / sh;
const a = { gov: 20793, foodGov: 10054, imGov: 9230, rev: 7571, food: 341, im: -895, adj: -760, ebitda: -772, pat: -922, eps: -3.34 };
const q = { gov: 18926, foodGov: 9490, imGov: 7907, rev: 6812, food: 292, im: -778, adj: -651, ebitda: -651, pat: -791, eps: -2.87 };
const y = { gov: 16683, foodGov: 10054 / 1.177, imGov: 9230 / 1.314, rev: 5561, food: 240, im: -849, adj: -695, ebitda: -799, pat: -1092, eps: -4.38 };
const pg = (o, k, g) => o[k] / o[g] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'B2C GOV (₹ cr)', a: a.gov, e: e.gov, c: null, y: y.gov, q: q.gov, f: 'n0' },
    { k: 'Food delivery GOV (₹ cr)', a: a.foodGov, e: e.foodGov, c: null, y: y.foodGov, q: q.foodGov, f: 'n0' },
    { k: 'Instamart GOV (₹ cr)', a: a.imGov, e: e.imGov, c: null, y: y.imGov, q: q.imGov, f: 'n0' },
    { k: 'Instamart NOV growth QoQ (%)', a: 13.4, e: 10.6, c: 16, y: null, q: 2.5, f: 'pct', pp: true, note: 'Consensus = Citi\'s expectation; GAM = GOV path' },
    { k: 'Revenue from operations (₹ cr)', a: a.rev, e: e.rev, c: null, y: y.rev, q: q.rev, f: 'n0' },
    { k: 'Food adj. EBITDA (₹ cr)', a: a.food, e: e.food, c: null, y: y.food, q: q.food, f: 'n0' },
    { k: 'Food adj. EBITDA (% of GOV)', a: pg(a, 'food', 'foodGov'), e: 3.4, c: null, y: pg(y, 'food', 'foodGov'), q: pg(q, 'food', 'foodGov'), f: 'n2', bp: true },
    { k: 'Instamart adj. EBITDA loss (₹ cr)', a: -a.im, e: null, c: null, y: -y.im, q: -q.im, f: 'n0' },
    { k: 'Instamart adj. EBITDA (% of GOV)', a: pg(a, 'im', 'imGov'), e: -9.2, c: null, y: pg(y, 'im', 'imGov'), q: pg(q, 'im', 'imGov'), f: 'n2', bp: true },
    { k: 'Consolidated adj. EBITDA loss (₹ cr)', a: -a.adj, e: null, c: null, y: -y.adj, q: -q.adj, f: 'n0' },
    { k: 'Adj. EBITDA (% of revenue)', a: pg(a, 'adj', 'rev'), e: pg(e, 'adj', 'rev'), c: null, y: pg(y, 'adj', 'rev'), q: pg(q, 'adj', 'rev'), f: 'n2', bp: true },
    { k: 'Reported EBITDA loss (₹ cr)', a: -a.ebitda, e: null, c: null, y: -y.ebitda, q: -q.ebitda, f: 'n0' },
    { k: 'Net loss (₹ cr)', a: -a.pat, e: null, c: null, y: -y.pat, q: -q.pat, f: 'n0' },
    { k: 'Net profit (% of revenue)', a: pg(a, 'pat', 'rev'), e: pg(e, 'pat', 'rev'), c: null, y: pg(y, 'pat', 'rev'), q: pg(q, 'pat', 'rev'), f: 'n2', bp: true },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: food GOV +17.5% YoY at a 23.3% take rate and 3.4% adj. EBITDA margin; Instamart GOV +10.6% QoQ at −9.2% of GOV; out-of-home +35%; supply chain and new bets at the Q1 run-rate. Losses are shown as positive ₹ figures (YoY/QoQ = change in the loss); beat/miss on losses is tagged on the margin rows. GAM est. of the losses: Instamart ₹${n0(-e.im)} cr, adjusted EBITDA ₹${n0(-e.adj)} cr, reported EBITDA ₹${n0(-e.ebitda)} cr, net loss ₹${n0(-e.pat)} cr (EPS ₹${e.eps.toFixed(2)}; actual ₹${a.eps.toFixed(2)}). No published revenue/EBITDA consensus was found.`,
  src: [SRC.sl, SRC.scr, SRC.inc42],
};

const lossChg = (a1, b1) => (a1 - b1) / Math.abs(b1) * 100; // negative = loss widened / profit fell
const ops = {
  verticals: [
    ['GOV: Food delivery', 5.9, 17.7], ['GOV: Instamart', 16.7, 31.4], ['GOV: Out-of-home', r1((1508 / 1529 - 1) * 100), 34.9],
    ['Revenue: Food delivery', r1((2338 / 2208 - 1) * 100), r1((2338 / 1923 - 1) * 100)], ['Revenue: Instamart', r1((1306 / 1232 - 1) * 100), r1((1306 / 980 - 1) * 100)],
    ['Revenue: Supply chain', r1((3690 / 3195 - 1) * 100), 44.1], ['Revenue: Platform innovations', r1((106 / 51 - 1) * 100), r1((106 / 12 - 1) * 100)],
  ],
  geos: [
    ['Adj. EBITDA: Food delivery', r1(lossChg(341, 292)), r1(lossChg(341, 240))], ['Adj. EBITDA: Instamart', r1(lossChg(-895, -778)), r1(lossChg(-895, -849))],
    ['Adj. EBITDA: Out-of-home', r1(lossChg(8, 14)), r1(lossChg(8, 6))], ['Adj. EBITDA: Supply chain', r1(lossChg(-51, -48)), r1(lossChg(-51, -46))],
    ['Adj. EBITDA: Platform innov.', r1(lossChg(-162, -131)), r1(lossChg(-162, -46))], ['Adj. EBITDA: Consolidated', r1(lossChg(-760, -651)), r1(lossChg(-760, -695))],
  ],
  kpis: [
    ['Platform monthly transacting users (mn)', '27.8', '26.2', '+21% YoY; B2C orders 334 mn (308 mn)'],
    ['Food: take rate / contribution (% GOV)', '26.1 / 7.7', 'n.a. / 7.6', 'Take rate a record; Bolt + 99-Store >25% of volumes'],
    ['Food MTU (mn)', '19.8', '19.2', 'September GOV growth 20%+ (ex-Toing)'],
    ['Instamart orders (mn) / AOV (₹)', '130.3 / 708', '114.5 / 691', 'Orders +29% YoY; NOV ₹6,594 cr (+34.8% YoY)'],
    ['Instamart contribution margin (% GOV)', '(1.0)', '(0.2)', 'Guided range 0 to -1%; take rate -140 bp QoQ'],
    ['Dark stores / orders per store per day', '1,240 / 1,192', '1,171 / 1,089', '+69 stores, 133 cities, 5.2 mn sq ft'],
    ['Platform innovations adj. revenue (₹ cr)', '138', '69', 'Toing in 50+ cities; loss ₹162 cr (₹131 cr)'],
    ['B2C adj. EBITDA (% of B2C GOV)', '(2.6)', '(2.5)', '+99 bp YoY'],
    ['Cash burn / closing cash (₹ cr)', '708 / 13,662', '695 / 14,367', 'Lynks sold to Udaan for ~₹500 cr (Sep-26)'],
  ],
  src: [SRC.sl, SRC.call],
};
ops.src[0] = { t: `${SRC.sl.t}. Segment tables: QoQ and YoY change in %, for EBITDA on the absolute base (negative = loss widened or profit fell)`, url: SRC.sl.url };

const quotes = [
  ['Shareholders\' letter (management perspectives)', 'We believe the Adjusted EBITDA losses to have peaked out in Q2FY27.', 'sl'],
  ['Shareholders\' letter (management perspectives)', 'With the double-digit sequential NOV growth, we expect the Adjusted EBITDA margin as % of GOV improving by ~100 bps QoQ in Q3FY27.', 'sl'],
  ['Shareholders\' letter (management perspectives)', 'Competitive intensity in the sector remains high, and we do not expect it to ease in the near-term with horizontal e-commerce majors also participating actively through the festive quarter.', 'sl'],
  ['Rohit Kapoor, CEO Food Marketplace', 'In Sep-26 we were back on 20% plus growth just talking about Swiggy. And we see us maintaining the 18-20% stand-alone guidance on Swiggy.', 'call'],
  ['Sriharsha Majety, MD & Group CEO', 'In the short term, as we\'ve mentioned, we continue to iterate the investments, continue to be range bound, but we do expect growth.', 'call'],
  ['Shareholders\' letter (management perspectives)', 'The IOCC transition will start from mid-Q3 FY27, and we expect it to complete over the next 2-3 quarters.', 'sl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OS = { im: [-3408, -2371, -1195], pi: [-662, -502, -390] }; // initiation build (public/frozen/SWIGGY.json)
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Net profit / (loss) (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Food GOV growth (%)', [17.5, 18, 17], [17.5, 18, 17]],
    ['Food adj. EBITDA margin (% GOV)', [3.4, 3.9, 4.3], [3.4, 3.9, 4.3]],
    ['Instamart GOV growth (%)', [30, 28, 26], [34, 28, 26]],
    ['Instamart revenue (% GOV)', [17, 45, 55], [16, 40, 55]],
    ['Instamart adj. EBITDA margin (% GOV)', [-9.2, -5, -2], [-9.2, -5.5, -2.5]],
    ['Instamart adj. EBITDA (₹ cr)', OS.im, S.im.adjEbitda],
    ['Supply chain revenue growth (%)', [15, -55, -20], [5, -55, -20]],
    ['Platform innovations adj. EBITDA (₹ cr)', OS.pi, S.pi.adjEbitda],
  ],
};

const parts = V.parts, ps = n => parts.find(p => p.name.startsWith(n)), gov = V.blend.methods.find(m => m.key === 'gov');
const out = {
  symbol: 'SWIGGY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-22', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Instamart grows again but burns more; food on track. Target trimmed to ₹' + n0(V.tp) + ' and the 30% fall makes it a BUY',
  verdict: `Mixed: food delivery exactly on our path, Instamart GOV 6% ahead but its loss 11% worse, so the net loss (₹922 cr) was 15% wider than our path. We raise Instamart growth but deepen its FY28-29E losses (FY28E EBITDA −₹${n0(old.ebitda[1]-F.ebitda[1])} cr) and trim the target 2% to ₹${n0(V.tp)}; after a 16% fall on 23-Oct the stock (₹${n0(M.price.last)}) offers ${Math.round(V.upside)}% upside: upgrade to BUY.`,
  takeaways: [
    `Instamart turned: GOV +16.7% QoQ to ₹9,230 cr (NOV +13.4%, orders +13.8%), after a flat Q1, ahead of our +10.6% path though short of Citi's 16% NOV. The price was a wider loss: adjusted EBITDA −₹895 cr (−9.7% of GOV) versus our −₹805 cr, contribution margin −1.0% (−82 bp QoQ) on pricing to reactivate users and 69 new stores.`,
    `Food delivery was on our numbers: GOV +17.7% YoY to ₹10,054 cr, a record adjusted EBITDA of ₹341 cr (3.4% of GOV, +58 bp YoY), take rate 26.1%. September grew 20%+ and the 18-20% guidance stands. Toing (new bets) lost ₹162 cr on ₹138 cr of adjusted revenue.`,
    `Revenue ₹7,571 cr (+36% YoY) beat our ₹${n0(e.rev)} cr mostly on low-margin supply-chain sales (Lynks consolidated for the last time); consolidated adjusted EBITDA −₹760 cr (our −₹${n0(-e.adj)} cr); net loss ₹922 cr; cash ₹13,662 cr after a ₹708 cr burn.`,
    'What changed: Instamart grows faster than we assumed but the path to breakeven is costlier. We raise FY27E Instamart GOV growth to 34% (from 30%) and cut FY28-29E Instamart margins by 50 bp; inventory ownership starts mid-Q3, later than our revenue mix assumed. SOTP method and multiples unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter split the thesis in two. Food delivery, ~80% of our value, did what we modelled: 17.7% growth, a 3.4% margin and a credible 5% target. Instamart answered the growth question (double-digit QoQ again, guided for Q3 too) but at a cost: management chose to spend (pricing, speed, stores) inside its 0 to −1% contribution range, and says competition, including horizontal e-commerce, is not easing. The market sold the stock 16% on results day, mostly on Instamart losses (brokers).',
    `Estimates: FY27E Instamart GOV rises 3% to ₹${n0(S.im.driver[0])} cr but revenue falls (inventory ownership only from mid-Q3: 16% of GOV, was 17%; FY28E 40%, was 45%), and supply-chain revenue drops as Lynks leaves. Group revenue is ${Math.round((1 - F.sales[0] / old.sales[0]) * 100)}% lower in FY27E with little EBITDA effect (low-margin sales). FY28E Instamart losses rise to ₹${n0(-S.im.adjEbitda[1])} cr (was ₹${n0(-OS.im[1])} cr) as we cut the margin to −5.5%. Toing losses stay "range bound" at ~₹630 cr a year. Net result: an FY28E EBITDA loss of ₹${n0(-F.ebitda[1])} cr (was ₹${n0(-old.ebitda[1])} cr). For loss lines in the table a positive change means a larger loss.`,
    'Valuation and rating: food is 73% of the SOTP and unchanged, so the target moves only 2%. The rating changes because the price did: at ₹176 the market pays roughly our food value alone (₹203 a share) less cash burn, i.e. nothing for Instamart, out-of-home and net cash. We upgrade to BUY by the house rule, but the call rests on Instamart losses peaking as guided; a second quarter of wider losses would put the bear case (₹' + n0(SC.bear.tp) + ') in play.',
  ],
  valuation: {
    rows: [
      ['Food delivery', `30x FY28E adj. EBITDA ₹${n0(ps('Food').metric)} cr`, ps('Food').perShare],
      ['Instamart', `0.2x FY28E GOV ₹${n0(ps('Instamart').metric)} cr less ₹4,500 cr of losses to fund (was ₹3,500 cr)`, ps('Instamart').perShare],
      ['Out-of-home', `0.6x FY28E GOV ₹${n0(ps('Out-of-home').metric)} cr`, ps('Out-of-home').perShare],
      ['Supply chain', '0.2x FY28E revenue', ps('Supply').perShare],
      ['Platform innovations', `3 years of FY28E losses (₹${n0(-ps('Platform').metric)} cr)`, ps('Platform').perShare],
      ['Net cash FY27E + lease add-back', 'Model forecast, Mar-27', ps('Net cash').perShare + ps('Add back').perShare],
      ['SOTP (primary)', `${n0(sh)} cr shares`, V.tp],
      ['EV/GOV (cross-check)', `${gov.mult}x FY28E B2C GOV`, Math.round(gov.value)],
    ],
    text: `We keep the method (sum of the parts on FY28E) and every multiple; only Instamart's funding adjustment rises, with its lower FY28-29E margins. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 23-Oct-2026 close of ₹${n0(M.price.last)}. The stock fell 16% on 23-Oct (BSE close ₹176.70, from ~₹211). Post-results broker targets ₹230 (Macquarie) to ₹400 (ICICI Securities); ours sits in the range.`,
    scen: [['Bear', SC.bear.tp, '22x food on share loss; Instamart slows and keeps burning (worth less than nothing)'], ['Base', V.tp, 'SOTP: 30x FY28E food EBITDA, 0.2x Instamart GOV less ₹4,500 cr'], ['Bull', SC.bull.tp, '38x food at ~5% margin; Instamart faster and leaner at 0.5x GOV; Toing shut']],
  },
  risks: [
    'Instamart losses do not peak: competition (Blinkit, Zepto, horizontal e-commerce) keeps pricing investment high through the festive quarter.',
    'Toing cannibalises the core app or its losses stay unbounded; food share loss to Zomato.',
    'Inventory-ownership (IOCC) transition from mid-Q3: execution, working capital and supplier disruption.',
    'Cash burn (~₹700 cr a quarter) against ₹13,662 cr of cash; GST and gig-worker regulation.',
    'Upside risk: faster Instamart breakeven (needs ~2.3x today\'s NOV) or a re-rating of quick commerce.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 23-Oct-2026: the 22-Oct-2026 results, shareholders\' letter and earnings call, results-day broker reactions, and the 23-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SWIGGY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(e.rev)} adj ${Math.round(e.adj)} pat ${Math.round(e.pat)} vs act ${a.rev} ${a.adj} ${a.pat}`);
