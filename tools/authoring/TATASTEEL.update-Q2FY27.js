// Tata Steel Q2FY27 results update (dated 8-Nov-2026: the Diwali Muhurat session, the first trading session after the
// results and earnings call on Saturday 7-Nov-2026). Writes data/raw/TATASTEEL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/TATASTEEL.json; the old estimates are the
// initiation's, from history.json. Usage: node src/model.js TATASTEEL && node tools/authoring/TATASTEEL.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATASTEEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATASTEEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-08';
if (M.meta.asOf !== DATE) throw new Error(`TATASTEEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the close on 8-Nov-2026).
const SRC = {
  pr: { t: 'Tata Steel press release and 2QFY27 results presentation, 7-Nov-2026 (filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5a739d21-7ea5-4c1a-b220-45f77e240c2e.pdf' },
  call: { t: 'Tata Steel 2QFY27 earnings call, 7-Nov-2026 14:00 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/eeedbcb3-2b63-4718-b5b7-b498eedf2b4e.pdf' },
  bt: { t: 'Business Today Q2 preview, 6-Nov-2026 (Bloomberg consensus; Nuvama estimates)', url: 'https://www.businesstoday.in/markets/stocks/story/tata-steel-q2-earnings-preview-revenue-pegged-at-rs-64152-crore-stock-trading-flat-566138-2026-11-06' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/TATASTEEL/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated at initiation (assumptions _why/_marginWhy, versions/2026-09-30):
// consolidated revenue = (FY27E ₹2,62,500 cr less Q1 ₹60,794 cr) / 3; India EBITDA = (24 Mt less Q1 5.17 Mt) / 3 = 6.28 Mt
// x ₹16,400/t ("~₹16,400 for Q2-Q4") + ₹188 cr other India; Netherlands (₹2,000 cr less Q1 ₹39 cr) / 3; UK (−₹650 cr less
// Q1 −₹341 cr) / 3; Others −₹500 cr / 4. PAT: Screener EBITDA (less the ₹125 cr bridge) + other income ₹425 cr − D&A ₹3,663 cr
// − finance cost ₹1,800 cr, at 30% tax.
const est = { indiaDel: (24 - 5.17) / 3, indiaPerT: 16400 };
est.rev = (262500 - 60794) / 3;
est.india = est.indiaDel * est.indiaPerT / 10 + 750 / 4;
est.nl = (2000 - 39) / 3; est.uk = (-650 + 341) / 3; est.oth = -500 / 4;
est.ebitda = est.india + est.nl + est.uk + est.oth;
est.pat = (est.ebitda - 125 + 1700 / 4 - 14651 / 4 - 7200 / 4) * 0.7; est.eps = est.pat / sh;
// Actuals: press release / presentation (company EBITDA) and Screener (EPS to owners). PAT before exceptional items =
// pre-exceptional PBT less tax (exceptional: ₹349 cr gain in Q2 on the TMILL fair valuation, net of the India separation scheme).
const act = { rev: 65436, ebitda: 10665, pat: 3700, patx: 5106 - 1756, eps: 2.94, indiaDel: 5.98, indiaPerT: 17790 };
const q1 = { rev: 60794, ebitda: 9370, pat: 2385, patx: 4183 - 1452, eps: 1.86, indiaDel: 5.17, indiaPerT: 19162 };
const q2fy26 = { rev: 58689, ebitda: 9106, pat: 3183, patx: 4643 - 1039, eps: 2.48, indiaDel: 5.55, indiaPerT: 15580 };
const cons = { rev: 64152, ebitda: 10007, patx: 3254 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'India deliveries (Mt)', a: act.indiaDel, e: est.indiaDel, c: 5.97, y: q2fy26.indiaDel, q: q1.indiaDel, f: 'n2', note: 'Consensus = Nuvama' },
    { k: 'India EBITDA (₹/t)', a: act.indiaPerT, e: est.indiaPerT, c: null, y: q2fy26.indiaPerT, q: q1.indiaPerT, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT before exceptionals (₹ cr)', a: act.patx, e: est.pat, c: cons.patx, y: q2fy26.patx, q: q1.patx, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Reported EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: revenue (FY27E less Q1) / 3; India ${r1(est.indiaDel)} Mt at ₹16,400/t; Netherlands ₹${n0(est.nl)} cr, UK (₹${n0(-est.uk)} cr), Others (₹125 cr); PAT at 30% tax. Consensus = Bloomberg (revenue, EBITDA, net income) and Nuvama (India deliveries), as published 6-Nov-2026. EBITDA is the company's (Screener operating profit: ₹10,533 cr). Reported PAT includes a ₹349 cr net exceptional gain (Q1: ₹345 cr loss); GAM EPS is before exceptional items (actual ₹${(act.patx / sh).toFixed(2)}).`,
  src: [SRC.pr, SRC.bt, SRC.scr],
};

const ops = {
  // page columns read "QoQ CC / YoY CC": here they are QoQ / YoY change (%) in volume (India channels) and deliveries (geographies)
  verticals: [['Hi-end automotive sales', null, 26], ['Branded products (retail + MSME)', 17, 11], ['Tata Tiscon (retail rebar)', null, 13], ['Tinplate', null, 17], ['Tata Steel Colors', null, 49], ['Ready-to-use construction solutions', null, 32], ['E-commerce GMV (Aashiyana, DigECA)', 35, 50]],
  geos: [['India deliveries', pct(5.98, 5.17), pct(5.98, 5.55)], ['Netherlands deliveries', pct(1.30, 1.40), pct(1.30, 1.54)], ['UK deliveries', pct(0.38, 0.48), pct(0.38, 0.57)], ['Consolidated deliveries', pct(7.92, 7.27), pct(7.92, 7.91)]],
  kpis: [
    ['India EBITDA (₹/t)', '17,790', '19,162', 'Raw material +₹4,128/t (logistics, coke and scrap, inventory drawdown), conversion cost −₹3,317/t'],
    ['Standalone EBITDA (₹ cr)', '10,315', '9,409', '₹17,257/t; NINL ₹318 cr at a 21% margin'],
    ['Netherlands EBITDA (€ m)', '72', '4', '~€56/t; Direct Sheet Plant back at rated capacity from early August'],
    ['UK EBITDA (£ m)', '(56)', '(27)', 'Deliveries 0.38 Mt (0.48): import overhang, inventories ~865 kt'],
    ['Consolidated EBITDA (₹/t)', '13,462', '12,898', 'Margin 16.3% (15.4%)'],
    ['Capex (₹ cr)', '3,280', '3,580', 'H1 ₹6,860 cr; NINL 4.8 MTPA in execution (FY2030)'],
    ['Net debt (₹ cr)', '91,423', '–', 'Gross ₹1,02,368 cr (Jun-26 ₹97,985 cr); net debt/EBITDA 2.4x'],
    ['Cost take-out (₹ cr)', '~1,800 (H1)', '', 'FY27 target ₹7,140 cr unchanged, weighted to H2'],
  ],
  src: [SRC.pr, SRC.call],
};

const quotes = [
  ['T V Narendran, CEO & MD', 'We expect the second half to be stronger than the first half ... we have come into this quarter at a reasonably high level of prices, and normally January to June is always the best period for the steel business.', 'call'],
  ['T V Narendran, CEO & MD', 'In India, we expect the realisations to be about Rs. 3,500 to 3,600 per ton higher in 3Q compared to 2Q ... the coking coal impact is expected to be about $15 a ton, both in the Netherlands and in India.', 'call'],
  ['T V Narendran, CEO & MD', 'We are selling only about 400,000 tons a quarter, as against the 600,000 tons a quarter that we want to be selling in the UK ... we are expecting that by 4Q we will be close to breakeven.', 'call'],
  ['Koushik Chatterjee, ED & CFO', 'For the full year we should target more around 6.5 MTPA and deliveries around 6 MTPA. That would effectively mean that the next two quarters we will go back to the average of what we normally do, 1.7 million tons.', 'call'],
  ['Koushik Chatterjee, ED & CFO', 'Given the extent of these uncertainties ... realising any change in the carrying value of the business at this time would not faithfully represent the company\'s position. We expect greater clarity by 1st March 2027.', 'call'],
  ['Koushik Chatterjee, ED & CFO', 'We have always said our debt should be less than 3x. We are comfortable at 2.3x to 2.4x ... I honestly don\'t see us going to 1.5x in a hurry, because then we would have to stop part of our growth.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ia = A.indiaBuild;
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
    ['India deliveries (Mt)', [24, 25, 25.6], ia.volume],
    ['India EBITDA (₹ 000/t)', [17, 15.5, 15], ia.ebitdaPerT.map(v => v / 1000)],
    ['Netherlands EBITDA (₹ 000 cr)', [2.0, 2.8, 3.0], [2.5, 3.0, 3.1]],
    ['UK EBITDA (₹ 000 cr)', [-0.65, -0.3, 0], [-1.55, -0.4, 0]],
  ],
};

const P = V.sotp.parts, pv = re => P.find(p => re.test(p.name));
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), so = V.blend.methods.find(m => m.key === 'sotp');
const ind = pv(/^India/), nl = pv(/Netherlands/), nd = pv(/net debt at/), od = pv(/overrun/);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'TATASTEEL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-07', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India carries the quarter; Europe and the balance sheet hold the stock back. Target to ₹190, HOLD retained',
  verdict: `A street beat but a small miss against our path: EBITDA ₹${n0(act.ebitda)} cr was 7% above consensus and 2% below us, and PAT before exceptionals ₹${n0(act.patx)} cr was 17% below us (UK, finance cost, tax). We raise India and cut Europe: FY27-29E EPS moves by −1.5% to +0.6%. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) after we deduct the H1 net-debt overrun; at ₹${n0(M.price.last)} it is fully valued: HOLD.`,
  takeaways: [
    `India did the work: deliveries 5.98 Mt (+16% QoQ, +8% YoY, a best-ever Q2) at ₹17,790/t EBITDA (Q1 ₹19,162; our path ₹16,400). Revenue ₹${n0(act.rev)} cr (+11.5% YoY, +7.6% QoQ), 2% above consensus and 3% below our path on lower India volume.`,
    'Netherlands recovered as the Direct Sheet Plant restarted (EBITDA €72m vs €4m in Q1). The UK got worse: −£56m on 0.38 Mt as imports booked before the safeguard filled the market; management now sees breakeven only "close to" Q4.',
    `Below EBITDA the quarter was weak: finance cost ₹2,005 cr (+13% QoQ, TMILL leases), D&A ₹3,782 cr, tax 34%. Net debt rose to ₹91,423 cr (Mar-26 ₹80,144 cr) on the ~₹5,000 cr dividend, working capital and leases.`,
    'What changed: Q3 India prices +₹3,500-3,600/t, so we lift FY27E India EBITDA/t to ₹18,400 (was ₹17,000) and FY28-29E by ₹500/t; we widen UK losses (FY27E −₹1,550 cr) and raise interest and tax. Multiples unchanged (7.5x India, 4.5x Netherlands).',
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that India earns the group\'s value and Europe decides how much of it reaches shareholders. Q2 reinforced both halves. India delivered more volume than its production growth (inventory drawdown) and held EBITDA near ₹17,800/t despite ~₹4,100/t of cost inflation from West Asia freight, coal and scrap; Q3 opens with prices ₹3,500/t higher. The Netherlands is back to a ~€55/t run-rate. But the UK is losing ~₹700 cr a quarter, and the Dutch questions (coke-plant closure, slag, the extended Joint Letter of Intent to March 2027) are unresolved, and the Board chose not to change the Netherlands carrying value until they are.',
    `Estimates: FY27E India ${ia.volume[0]} Mt (was 24) at ₹72,800/t revenue and ₹18,400/t EBITDA; Netherlands ₹2,500 cr (was ₹2,000 cr) on ~6 Mt; UK −₹1,550 cr (was −₹650 cr), −₹400 cr in FY28E, breakeven in FY29E. Finance cost +₹700 cr a year (leases, higher gross debt), D&A +₹500 cr, tax 33% in FY27E. EBITDA rises ~5% in FY27E but PAT falls ${Math.abs(r1(pct(F.pat[0], old.pat[0])))}%: the gains are absorbed below the line. Our H2 needs EBITDA of ~₹24,400 cr (H1 ₹20,035 cr), consistent with management's "second half stronger" and the Q3 price guide.`,
    `The balance sheet is the new issue. Our model had net debt falling in FY27 from cash generation; instead it rose ₹11,279 cr in H1. We now deduct ₹10,000 cr (₹${n0(-od.perShare)}/share) of that overrun from the SOTP (leases are permanent; part of the working capital should reverse). Management is "comfortable at 2.3x to 2.4x" net debt/EBITDA with ~₹20,000 cr a year of capex, so de-leveraging is not a near-term catalyst.`,
  ],
  valuation: {
    rows: [
      ['India + Others (EV)', `${ind.mult}x Sep-28E EBITDA ₹${n0(ind.metric)} cr, less Others and the bridge`, Math.round(ind.perShare + pv(/^Others/).perShare + pv(/unallocated/).perShare)],
      ['Netherlands (EV)', `${nl.mult}x Sep-28E EBITDA ₹${n0(nl.metric)} cr`, Math.round(nl.perShare)],
      ['UK', 'PV of losses to breakeven', Math.round(pv(/UK/).perShare)],
      ['Net debt, Sep-27E (model)', 'Investments at book inside', Math.round(nd.perShare)],
      ['H1FY27 net-debt overrun', '₹10,000 cr carried to Sep-27E', Math.round(od.perShare)],
      ['Minorities', 'Mar-26 book', Math.round(pv(/minorities/).perShare)],
      ['SOTP (primary)', 'Equity value per share', Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiples (SOTP on Sep-28E EBITDA: 7.5x India from Tata Steel's own forward EV/EBITDA history, 4.5x the Netherlands at 61.5% of India, the street's median ratio): five weeks on, the evidence for the multiples has not changed. Higher India and Netherlands EBITDA add ~₹8/share and our model's net debt ~₹1; the H1 net-debt overrun takes ₹8 back, and the rounding does the rest. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% from the 8-Nov-2026 close of ₹${n0(M.price.last)}: HOLD. The stock ran up 13% in the week to the results (₹167.60 on 30-Oct) and now prices in our base case.`,
    scen: [['Bear', SC.bear.tp, 'India ~₹13,000/t as imports return; Dutch coke plants close early; UK losses to the EAF; full ₹15,650 cr debt overrun; 7x'], ['Base', V.tp, '7.5x India / 4.5x Netherlands, Sep-28E'], ['Bull', SC.bull.tp, 'India ~₹17,400/t in FY28; TSN at ~€60/t; UK breakeven in Q4; half the debt overrun reverses']],
  },
  risks: [
    'India steel prices: the safeguard duty steps down (11% to Apr-2028) while new capacity arrives; Chinese exports run above 100 Mt a year.',
    'Coking coal and freight: the West Asia conflict lifted spot coal to US$280/t and freight ~40%; each US$10/t of coal is ~₹700-800 cr a year of India EBITDA.',
    'Netherlands: forced coke-plant closure, slag disposal, carrying value; decisions due around 1-Mar-2027 (JLoI extended).',
    'UK: imports keep volumes near 0.4 Mt a quarter for longer; EU quotas on UK exports; EAF grid delay and capex creep.',
    'Leverage: net debt ₹91,423 cr (2.4x) with ~₹20,000 cr a year of capex; NINL 4.8 MTPA (₹33,873 cr) to FY2030.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 8-Nov-2026 (the Diwali Muhurat session, the first trading session after the Saturday 7-Nov-2026 results): the results, press release and presentation, the 7-Nov earnings call (transcript filed later with the exchanges), the 6-Nov results preview, and the 8-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATASTEEL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} vs act ${act.ebitda}; est PAT ${Math.round(est.pat)} vs act ${act.patx}`);
