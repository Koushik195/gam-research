// BEL Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 earnings call; the board
// approved the results on 30-Oct-2026 after market hours). Writes data/raw/BEL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target/scenarios come from data/models/BEL.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js BEL && node tools/authoring/BEL.update-Q2FY27.js && node src/model.js BEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`BEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close).
const SRC = {
  call: { t: 'BEL Q2FY27 earnings call, 3-Nov-2026 16:00 IST, hosted by ICICI Securities (audio filed with BSE/NSE 3-Nov; transcript filed 6-Nov)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/36a2e0d5-579c-4743-a7f8-01af0e2358fc.pdf' },
  res: { t: 'BEL unaudited standalone and consolidated results for the quarter ended 30-Sep-2026 (board meeting 30-Oct-2026, 14:00-16:40), as reported by Indian Masterminds (30-Oct-2026)', url: 'https://indianmasterminds.com/news/bel-q2-fy27-results-profit-rises-19-8-percent-revenue-order-book-246859/' },
  cai: { t: 'CompoundingAI, BEL Q2FY27 results analysis (30-Oct-2026): standalone EBITDA margin, other income, employee cost', url: 'https://compoundingai.in/market-news/bel-q2-fy27-results-analysis' },
  cons: { t: 'Business Today, 30-Oct-2026 10:09 IST: Bloomberg consensus and broker previews (Kotak, MOFSL, Nuvama)', url: 'https://www.businesstoday.in/markets/stocks/story/bel-shares-fall-ahead-of-q2-results-key-expectations-targets-ahead-of-earnings-564694-2026-10-30' },
  bt: { t: 'Business Today, 2-Nov-2026 08:25 IST: post-results broker targets (Macquarie, Nomura, UBS, JM, Axis, Arihant)', url: 'https://www.businesstoday.in/markets/stocks/story/bel-share-price-targets-nomura-axis-ubs-says-buy-this-defence-stock-what-macquarie-says-565014-2026-11-02' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/BEL/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E path. Revenue = Q2FY26 x FY27E growth (16.5%); EBITDA margin =
// what Q2-Q4 needed after Q1's 25.0% to reach FY27E's 27.8% ((8,944 - 1,388) / (32,171 - 5,547) = 28.4%);
// PAT adds Q1 other income (Rs170 cr), less Q1-run-rate depreciation (Rs165 cr) and interest (Rs2 cr), 25.5% tax.
const est = { rev: 5792 * 1.1652, mg: (8944 - 1388) / (32171 - 5547) * 100 };
est.ebitda = est.rev * est.mg / 100; est.pat = (est.ebitda + 170 - 165 - 2) * 0.745; est.eps = est.pat / sh;
// Consolidated (Screener). Consensus = Bloomberg (standalone; standalone revenue Rs7,291 cr, PAT Rs1,541 cr).
const act = { rev: 7328, ebitda: 2041, oi: 187, pbt: 2054, pat: 1540, eps: 2.11 };
const q1 = { rev: 5547, ebitda: 1388, oi: 170, pbt: 1396, pat: 1055, eps: 1.44 };
const yy = { rev: 5792, ebitda: 1702, oi: 154, pbt: 1728, pat: 1287, eps: 1.76 };
const mg = o => o.ebitda / o.rev * 100;
const cons = { rev: 6528, ebitda: 1792, pat: 1346 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yy.rev, q: q1.rev, f: 'n0', note: 'Consensus = Bloomberg (standalone basis)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mg, c: cons.ebitda / cons.rev * 100, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 170, c: null, y: yy.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pat / 0.745, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated (Screener basis: EBITDA = operating profit before other income). GAM est. = the initiation path: Q2FY26 revenue x 1.165 (FY27E growth) and the 28.4% Q2-Q4 margin needed to reach FY27E 27.8% after Q1\'s 25.0%. Consensus = Bloomberg poll, standalone (BEL\'s subsidiaries add ~0.5% to revenue). Standalone: revenue ₹7,291 cr, PAT ₹1,541 cr, EBITDA margin 28.0%.',
  src: [SRC.res, SRC.scr, SRC.cons, SRC.cai],
};

// The page's two small tables are labelled for IT services (vertical / geography, "QoQ CC / YoY CC"); BEL reports
// one segment, so they carry P&L growth (Q2) and the half-year (H1, YoY only).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Q2 revenue', g(act.rev, q1.rev), g(act.rev, yy.rev)],
    ['Q2 EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, yy.ebitda)],
    ['Q2 other income', g(act.oi, q1.oi), g(act.oi, yy.oi)],
    ['Q2 PAT', g(act.pat, q1.pat), g(act.pat, yy.pat)],
    ['Order book (1-Oct vs 1-Jul)', g(68717, 72258), null],
  ],
  geos: [
    ['H1 revenue (₹12,875 cr)', null, g(12875, 10232)],
    ['H1 EBITDA (₹3,429 cr)', null, g(1388 + 2041, 1238 + 1702)],
    ['H1 PAT (₹2,595 cr)', null, g(2595, 2256)],
    ['H1 standalone revenue (₹12,824 cr)', null, g(12824, 10180)],
  ],
  kpis: [
    ['Order book (₹ cr, 1-Oct)', '68,717', '72,258', '2.5x FY26 revenue; down 4.9% QoQ as execution ran ahead of inflow'],
    ['Order inflow, FY27 to 1-Oct (₹ cr)', '7,334', 'n.a.', 'Guidance ₹25,000 cr ex-QRSAM, ₹50,000-55,000 cr with it'],
    ['EBITDA margin, H1 (%)', '26.6', '25.0 (Q1)', 'Standalone (company figures) 26.7%; guidance ~28% for FY27'],
    ['Employee cost / revenue, Q2 (%)', '10.4', 'n.a.', 'Standalone; wage revision due from Jan-2027'],
    ['Largest orders in the book (₹ cr)', 'EW 4,200; LCA Mk1 3,200; LRSAM 2,900', '', 'BMP-2 upgrade 2,600; Ashwini radar 2,500; Mi-17 EW 2,200; one export order 1,700'],
    ['NGC (corvettes) BEL content (₹ cr)', '~20,000', '', 'Shipyard contracts signed 2-Nov; BEL orders expected over ~6 months, executed over 3.5-4 years'],
    ['FY27 guidance', 'Revenue 15%+; EBITDA ~28%', 'Unchanged', 'R&D ₹2,200 cr+, capex ~₹1,200 cr, defence:non-defence 90:10'],
  ],
  src: [SRC.call, SRC.res, SRC.scr],
};

const quotes = [
  ['Manoj Jain, CMD', 'Although the growth looks 20-plus percent overall still H1, but that is based on our strategy of making as much uniform our production as possible across quarters ... overall, we are planning as of now between 15% to 20%, more than 15% growth.', 'call'],
  ['Manoj Jain, CMD', 'Around INR20,000 crores worth of orders we are expecting in a staggered way ... as on today, it looks like all the line items of NGC, we may get order before March.', 'call'],
  ['Manoj Jain, CMD', 'So total INR25,000 crores without QRSAM and with QRSAM INR55,000 crores, which was our guidance, we are sticking to that.', 'call'],
  ['Manoj Jain, CMD', 'This program, as of now and more than 99%, I am confident it is coming to us very soon.', 'call'],
  ['Manoj Jain, CMD', 'Whether it is nomination or competition, more or less similar margins will be there ... In nomination, we don\'t get higher margins.', 'call'],
  ['Manoj Jain, CMD', 'Maybe P-75I may slip to next year. I\'m not fully sure.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const growth = s => s.map((v, i) => (v / (i ? s[i - 1] : 27610) - 1) * 100);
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
    ['Revenue growth (%)', growth(old.sales).map(r1), growth(F.sales).map(r1)],
    ['Defence revenue (₹ \'000 cr)', [27.27, 31.11, 35.43], [27.8, 31.35, 35.7]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Execution sprints ahead (+27%), but the book shrinks and the price already pays for QRSAM. SELL retained',
  verdict: `A clear beat: revenue 9% and PAT 8% above our path, 12-14% above consensus. We raise FY27E revenue 1.7% but trim margin 30 bp; EPS rises 0.6-0.7% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock trades at ${r1(M.price.last / pe.metric)}x Sep-28E EPS: ${Math.round(V.upside)}% downside, SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+27% YoY, +32% QoQ) against our ₹${n0(est.rev)} cr and the Bloomberg ₹6,528 cr; H1 +26% against guidance of 15%+. Management says this is mainly phasing: output is being spread evenly instead of loaded into Q4, so H2 growth will be slower.`,
    `EBITDA margin 27.9% (our 28.4%, Q2FY26 29.4%): H1 26.6%. PAT ₹${n0(act.pat)} cr (+20% YoY) beat the poll by 14% on volume; other income ₹187 cr helped.`,
    'Order book fell to ₹68,717 cr (2.5x FY26 revenue) from ₹72,258 cr in July: FY27 inflow to 1-Oct was only ₹7,334 cr against ₹25,000 cr guided ex-QRSAM. NGC (~₹20,000 cr of BEL content) is now likely by March; QRSAM (~₹30,000 cr) is still awaited.',
    `What changed: FY27E revenue +1.7% (to +18.5% growth), FY28-29E +0.7-0.8%, FY27E margin −30 bp. The 28x Sep-28E P/E is unchanged; the stock at ~35x already prices the order pipeline in.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter was strong on execution and supports the initiation\'s revenue path (we had FY27E +16.5%, above the 15% guidance). But much of the H1 beat is timing: management kept FY27 guidance at "15%+" and said the even phasing is a deliberate correction of Q4 loading. We raise FY27E revenue to ₹32,720 cr (+18.5%), which still implies H2 +13% YoY on a high Q4FY26 base.',
    'The order book is the real debate. It shrank for a second quarter (₹72,258 cr to ₹68,717 cr) because inflow is waiting on three large approvals: NGC (signed by the shipyards on 2-Nov; BEL\'s ~₹20,000 cr to follow within six months), QRSAM (CMD "more than 99%" confident, but already delayed 7-8 months) and Shatrughat/Samaghat/HAMMER. P-75I may slip to FY28. Large platform orders add revenue only after ~2 years, so we trim FY28-29E growth to 14.0%/14.5% and our FY29E revenue rises just 0.7%.',
    'Margin: Q2\'s 27.9% recovered from Q1\'s 25.0% on mix, but the January wage revision and R&D of ₹2,200 cr+ remain ahead. We trim FY27E to 27.5% (Screener basis; ~28.3% on the company\'s turnover basis, in line with guidance) and keep FY28-29E at 27.5%. Management says competitive bids earn similar margins to nominated orders, which removes one bear point but does not lift our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 28x Sep-28E P/E (derived at initiation from BEL's own forward-P/E history and peers): the quarter changed the timing of revenue, not the earnings power or the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% below the 4-Nov-2026 close of ₹${n0(M.price.last)}. The stock rose 7.6% from ₹369.9 (30-Oct, results day) to ₹398 after the call. Every post-results broker target we found is BUY at ₹478-550: our view is that the price discounts QRSAM, NGC and P-75I being won and executed on time, while our numbers already include 14-18% growth.`,
    scen: [['Bear', SC.bear.tp, 'QRSAM/naval orders slip a year, private wins in radars/EW, margin ~25.5%, growth ~9%'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, 'QRSAM, NGC, Shatrughat/Samaghat and P-75I signed in FY27, faster execution, margin ~29%']],
  },
  risks: [
    'Upside: QRSAM (~₹30,000 cr) and NGC (~₹20,000 cr) signed by March and executed faster than our ~2-year lag; FY27 inflow above ₹55,000 cr.',
    'Upside: execution keeps running ahead of guidance (H1 +26%); exports (counter-drone) win large orders.',
    'Upside: the defence re-rating persists; the street\'s targets (₹478-550) imply 43-49x our Sep-28E EPS.',
    'Downside to estimates: wage revision from Jan-2027 costs more than assumed; private competition (Adani, L&T, Tata) in radars and EW.',
    'Order book: a third quarter of decline would cut FY29E revenue.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 30-Oct-2026 results, the 3-Nov-2026 earnings call (audio filed 3-Nov; we quote the transcript filed 6-Nov, which records the same call), results-day news and broker notes, and the 4-Nov closing price (Screener.in daily series). Orders announced after 4-Nov (₹909 cr on 6-Nov, ₹619 cr on 13-Nov) are not included.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS old ${oe.map(r1)} new ${ne.map(r1)}`);
