// NETWEB Q2FY27 results update (dated 26-Oct-2026, the trading day after the Saturday 24-Oct-2026 results).
// Writes data/raw/NETWEB/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/NETWEB.json; old estimates are the initiation's (history.json events[0]).
// Usage: node src/model.js NETWEB && node tools/authoring/NETWEB.update-Q2FY27.js && node src/model.js NETWEB
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NETWEB', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NETWEB.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-26';
if (M.meta.asOf !== DATE) throw new Error(`NETWEB model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 26-Oct-2026 close). Results and presentation filed 24-Oct-2026 (Saturday board meeting);
// the earnings call was held 26-Oct-2026 at 15:30 IST (transcript filed 29-Oct-2026: cited for the call held 26-Oct).
const SRC = {
  ppt: { t: 'Netweb Q2FY27 earnings presentation, filed with BSE/NSE 24-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/df5b0829-df53-4ff0-9c30-b303ab1a323c.pdf' },
  call: { t: 'Netweb Q2FY27 earnings call, 26-Oct-2026 15:30 IST (hosted by ICICI Securities; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=81c829a3-b884-41a9-92ec-2e75367dc142.pdf' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series', url: 'https://www.screener.in/company/NETWEB/' },
};

// GAM's implied Q2FY27 estimate (initiation, assumptions._revenueWhy / _marginWhy / _otherIncomeWhy / _interestWhy):
// organic revenue +35% YoY on Q2FY26's ₹304 cr (all organic; the strategic orders began in Q3FY26) = ₹410 cr, plus one
// third of the ₹1,200 cr of strategic orders left after Q1 (₹1,629 cr FY27E strategic less Q1's ~₹430 cr) = ₹400 cr;
// EBITDA margin 13.4% (GPU pass-through in Q2-Q3); other income ~₹4 cr deposits + ~₹6 cr on QIP cash for ~1.3 months;
// finance cost ~₹5 cr; D&A ~₹3.5 cr; tax 25.5%; EPS on 5.9446 cr post-QIP shares.
const est = { rev: 304 * 1.35 + 400 };
est.ebitda = est.rev * 0.134; est.pbt = est.ebitda + 10 - 5 - 3.5; est.pat = est.pbt * 0.745; est.eps = est.pat / sh;
const act = { rev: 1323.3, ebitda: 197.3, oi: 12.9, int: 23.8, pbt: 182.6, pat: 136.7, eps: 22.99 };
const q1 = { rev: 819.7, ebitda: 120.5, oi: 8.5, int: 11.5, pbt: 114.1, pat: 85.3, eps: 14.98 };
const q2fy26 = { rev: 303.7, ebitda: 45.5, oi: 0.9, int: 0.9, pbt: 42.0, pat: 31.4, eps: 5.55 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 10, c: null, y: q2fy26.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: organic revenue +35% YoY (₹410 cr) plus one third of the ~₹1,200 cr of strategic AI orders left after Q1 (₹400 cr), EBITDA margin 13.4%, other income ₹10 cr, finance cost ₹5 cr, tax 25.5%, EPS on 5.9446 cr post-QIP shares. Finance cost ₹23.8 cr vs our ₹5 cr (Q1 ₹11.5 cr, Q2FY26 ₹0.9 cr): the main drag below EBITDA. Actual EPS is reported basic (diluted ₹23.54 on weighted shares). No pre-results consensus figure was found by the update date. Operating EBITDA as reported (excludes other income).',
  src: [SRC.ppt, SRC.scr],
};

// Revenue by offering: Q2FY27 from the CMD's commentary (AI ₹773.1 cr, HPC ₹248.2 cr, private cloud ₹244.8 cr);
// Q1FY27 = H1 shares (59.9% / 17.4% / 17.7% of ₹2,143 cr) less Q2; AI YoY from the stated +1,068%.
const ops = {
  verticals: [['AI systems (₹773 cr, 58% of revenue)', r1((773.1 / (0.599 * 2143 - 773.1) - 1) * 100), 1068.1], ['HPC / supercomputing (₹248 cr)', r1((248.2 / (0.174 * 2143 - 248.2) - 1) * 100), null], ['Private cloud & HCI (₹245 cr)', r1((244.8 / (0.177 * 2143 - 244.8) - 1) * 100), null], ['Storage, servers, software & others (₹57 cr)', null, null], ['Total revenue (₹1,323 cr)', 61.4, 335.7]],
  geos: [['Order book (₹2,629 cr)', r1((2629 / 2500 - 1) * 100), null], ['Pipeline (₹11,152 cr)', r1((11152 / 10410 - 1) * 100), null], ['L1 positions (₹653 cr)', null, null]],
  kpis: [
    ['Order book (₹ cr)', '2,629', '~2,500', 'Rose after billing ₹1,323 cr; plus L1 ₹653 cr'],
    ['Pipeline (₹ cr)', '11,152', '10,410', 'Enterprise now larger than government (CMD)'],
    ['Gross margin (%)', '20.1', '21.2', 'Large GPU deals; EBITDA held by fixed-cost leverage'],
    ['Cash conversion cycle (days)', '94', '84 (Mar-26)', 'Receivables 62, inventory 117, payables 85; guided 90-110'],
    ['Net cash (₹ cr)', '14', '124 (Mar-26)', 'Plus ~₹403 cr of unspent QIP money'],
    ['QIP proceeds used (₹ cr)', '767', '-', 'Of ₹1,200 cr raised ~20-Aug-2026'],
    ['ROE / ROCE (%)', '31.4 / 38.6', '-', 'Diluted by the QIP equity'],
    ['New customers (H1FY27)', '449', '-', 'Top-5 customers 81% of revenue in Q1'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sanjay Lodha, CMD', 'I can only assure you one thing that we are targeting to achieve INR4,000 crores of revenue this particular financial year.', 'call'],
  ['Sanjay Lodha, CMD', 'We have a conversion ratio of around 60% of the pipeline ... So that gives us a confidence that basically we\'ll keep on growing at the same rate of 30% to 40%.', 'call'],
  ['Management, on the order book', 'After billing about INR1,300-plus crores, we are actually above the last quarter\'s order ... we cannot have a confirmed order for the whole of next year right away.', 'call'],
  ['Management, on margins', 'What we have said that 13%, 14%, we have slightly crossed that in this H1, but not to be quoted for the entire year.', 'call'],
  ['Ankit Kumar Singhal, CFO', 'What we anticipate that our cash conversion cycle will operate between 90 to 110 days.', 'call'],
  ['Sanjay Lodha, CMD', 'Our Board has also approved the establishment of a wholly owned subsidiary of Netweb in Taiwan for advancing our R&D efforts.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { rg: [75, 2, 26], om: [13.7, 13.5, 13.7], oi: [53.5, 36, 23], int: [26.5, 20, 24] };
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Revenue growth (%)', oldA.rg, A.revenueGrowth],
    ['Other income (₹ cr)', oldA.oi, A.otherIncome],
    ['Finance cost (₹ cr)', oldA.int, A.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside), rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'NETWEB', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-24', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A blow-out quarter and a ₹4,000 cr FY27 target: we lift FY28-29E EPS 12-14% and the target 13%, but the price still runs ahead of earnings. SELL retained',
  verdict: `Big beat: revenue ₹${n0(act.rev)} cr was 63% above our path, margin 14.9%. We raise FY27E revenue 3%, FY28E 17% and FY29E 16%; higher finance costs and less QIP interest hold FY27E PAT flat. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+336% YoY, +61% QoQ) vs our ₹${n0(est.rev)} cr; AI systems ₹773 cr (58%), HPC ₹248 cr, private cloud ₹245 cr. H1 ₹2,143 cr is already 56% of our old FY27E.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 14.9% (our 13.4%; Q1 14.7%) despite a ~20% gross margin: overheads did not scale with the GPU deals. PAT ₹${n0(act.pat)} cr vs our ₹${n0(est.pat)} cr; finance cost doubled QoQ to ₹23.8 cr on inventory build.`,
    'Visibility improved: order book ₹2,629 cr (above Q1 after billing ₹1,323 cr), L1 ₹653 cr, pipeline ₹11,152 cr. The CMD targets ~₹4,000 cr of FY27 revenue and 30-40% growth for 2-3 years.',
    `What changed: FY28 no longer looks like a flat year. We move FY28E growth from +2% to +15% and keep the 40.5x Sep-28E P/E; the stock at ₹${n0(M.price.last)} trades at ~${r1(M.price.last / pe.metric)}x our Sep-28E EPS of ₹${r1(pe.metric)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that FY27 is inflated by ~₹1,600 cr of one-off strategic AI orders (IndiaAI Mission, a distributor GPU order) and that FY28 would struggle to grow on that base. Q2 weakens the second half of that view: the order book was rebuilt to ₹2,629 cr without a new announced strategic order, the pipeline grew 7% QoQ and management says enterprise demand now outweighs government. We still do not underwrite the 30-40% guide for FY28 off a base that includes the one-offs, but +15% (₹4,546 cr) is now our base case, up from +2%.',
    'Margin is better than we feared: 14.9% in Q2 and 15.1% in H1, above the 13-14% framework, because large deals carry fixed costs lightly. The CFO asked us not to extrapolate H1; we model 14.4% for FY27E (H2 ~13.8%) and 13.7% / 13.8% for FY28-29E (+20 bp / +10 bp).',
    'Below EBITDA the news is worse. Working capital is heavier (inventory 117 days, cash cycle 94 days, guided 90-110), so ₹767 cr of the QIP money is already in inventory and receivables and finance costs ran at ₹23.8 cr a quarter. We double FY27E finance cost to ₹55 cr and cut other income to ₹38 cr; FY27E PAT is unchanged at ~₹399 cr even with EBITDA up 9%, and FY28-29E EPS rise 12-14%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (40.5x P/E on Sep-28E EPS: Netweb's own 58.8x median forward P/E since Feb-2024 less the IT peers' 31% de-rating over the same window); the quarter changes the earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${Math.round((V.tp / prev.tp - 1) * 100)}%), ${Math.abs(Math.round(V.upside))}% below the 26-Oct-2026 close of ₹${n0(M.price.last)}. The stock has fallen from ₹4,548 at initiation and from ₹5,068 on 14-Oct; it closed 1.1% lower on 26-Oct after the call. At the price the market pays ~${r1(M.price.last / pe.metric)}x Sep-28E EPS, below its own 58.8x median but 27% above our 40.5x: it is pricing the 30-40% guide, which we do not yet model off FY27's one-off base.`,
    scen: [['Bear', SC.bear.tp, '32.5x; strategic orders do not repeat, growth 12 pt lower, margin below 13%'], ['Base', V.tp, '40.5x Sep-28E EPS'], ['Bull', SC.bull.tp, '49.5x; pipeline converts at 60%, growth 10 pt higher, margin at the top of 13-14%']],
  },
  risks: [
    'Upside: management delivers 30-40% growth in FY28 off ₹4,000 cr (our FY28E is +15%); each 10 pt of FY28 growth adds ~10% to Sep-28E EPS.',
    'Upside: new IndiaAI Mission GPU tranches, C-DAC / NSM 2.0 tenders or Neocloud orders (Yotta, E2E) land at FY27 scale.',
    'Downside: working capital: inventory at 117 days and LC charges keep finance costs high; more equity may be needed.',
    'Concentration: top-5 customers ~81% of revenue, ~half government; a single order slipping moves a quarter.',
    'NVIDIA allocation and Vera Rubin transition timing; component inflation compressing the ~20% gross margin.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 26-Oct-2026: the 24-Oct-2026 results and earnings presentation, the 26-Oct-2026 earnings call, and the 26-Oct close (₹4,286, Screener daily series). Broker reports published after 26-Oct are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NETWEB Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} / PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
