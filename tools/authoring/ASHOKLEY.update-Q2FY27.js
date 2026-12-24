// Ashok Leyland Q2FY27 results update (dated 16-Nov-2026: results were released on Saturday 14-Nov-2026; 16-Nov is the next
// trading day and the day of the 11:00 IST earnings call). Writes data/raw/ASHOKLEY/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/ASHOKLEY.json; old estimates are the
// initiation's, from history.json. Usage: node src/model.js ASHOKLEY && node tools/authoring/ASHOKLEY.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ASHOKLEY', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ASHOKLEY.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`ASHOKLEY model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 16-Nov-2026 close). Standalone basis throughout (the street's basis and our model's).
const SRC = {
  call: { t: 'Ashok Leyland Q2FY27 earnings call, 16-Nov-2026 11:00 IST (hosted by Kotak Securities; transcript later filed with NSE/BSE)', url: 'https://www.ashokleyland.com/en/investors' },
  acp: { t: 'Autocar Professional, 14-Nov-2026: Q2FY27 results (standalone and consolidated P&L, volumes, dividend, auditors\' disclaimer on the consolidated results)', url: 'https://www.autocarpro.in/news/ashok-leyland-q2-consolidated-revenue-jumps-35-percent-to-rs-17030-crore-profit-up-88-percent-135924' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit)', url: 'https://www.screener.in/company/ASHOKLEY/' },
  rel: { t: 'Ashok Leyland monthly sales releases, July and August 2026 (volumes known at initiation)', url: 'https://www.ashokleyland.com/en/investors' },
};

// GAM's implied Q2 estimate = the initiation path (assumptions _why / _marginWhy as of 30-Sep-2026): volumes = July 19,590 +
// August 21,038 (released) + September at August's run-rate; revenue per vehicle = FY26 Rs19.96 lakh +1.5%; EBITDA margin
// ~11.5% (Q2 on the path Q1 10.1% -> H2 ~13%); depreciation and finance cost at Q1's run-rate (Rs183 cr, Rs42 cr); other
// income a quarter of FY27E (~Rs77 cr); tax 25.5%.
const est = { vol: 19590 + 21038 * 2 };
est.rpv = 19.96 * 1.015; est.rev = est.vol * est.rpv / 100; est.ebitda = est.rev * 0.115;
est.pbt = est.ebitda - 183 - 42 + 77; est.pat = est.pbt * (1 - 0.255); est.eps = est.pat / sh;
const act = { vol: 64677, rev: 13364, ebitda: 1350, pbt: 1187, pat: 869, eps: 1.48 };
const q1 = { vol: 48763, rev: 9634, ebitda: 970, pbt: 830, pat: 609, eps: 1.04 };
const ly = { vol: 49116, rev: 9588, ebitda: 1162, pbt: 1043, pat: 771, eps: 1.31 };
for (const o of [est, act, q1, ly]) o.rpv = o.rev / o.vol * 100;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volumes (units)', a: act.vol, e: est.vol, c: null, y: ly.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹ lakh)', a: act.rpv, e: est.rpv, c: null, y: ly.rpv, q: q1.rpv, f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone. GAM est. = the quarterly path implied by the initiation: July and August wholesales as released plus September at August's rate (${n0(est.vol)} units), revenue per vehicle FY26 +1.5%, EBITDA margin 11.5%, Q1 run-rate depreciation and finance cost, 25.5% tax. No pre-results consensus poll was found on file. Q2FY26 other income included ~₹50 cr of fair-value gains on subsidiaries (CFO).`,
  src: [SRC.acp, SRC.scr, SRC.rel],
};

const ops = {
  // Page gap: the two tables are headed "Industry vertical" / "Geography" with "QoQ CC" / "YoY CC" columns (TCS pilot).
  // Here they carry volume growth by segment (left) and revenue / profit growth by line (right), in % QoQ and % YoY.
  verticals: [
    ['Volumes: domestic CV excl. defence', r1((59575 / (105877 - 59575) - 1) * 100), 34],
    ['  of which domestic M&HCV', null, 44],
    ['  of which domestic LCV (21,371 units)', null, 21],
    ['Volumes: exports (5,102 units)', r1((5102 / 2461 - 1) * 100), 7],
    ['Volumes: total (64,677 units)', r1((act.vol / q1.vol - 1) * 100), r1((act.vol / ly.vol - 1) * 100)],
  ],
  geos: [
    ['Revenue (standalone)', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)],
    ['Domestic aftermarket revenue', null, 20],
    ['Power Solutions revenue', null, 33],
    ['Defence revenue (incl. subsidiary, ~₹400 cr)', null, 66],
    ['EBITDA', r1((act.ebitda / q1.ebitda - 1) * 100), r1((act.ebitda / ly.ebitda - 1) * 100)],
    ['PAT', r1((act.pat / q1.pat - 1) * 100), r1((act.pat / ly.pat - 1) * 100)],
  ],
  kpis: [
    ['Domestic M&HCV market share (%)', '32.1', '', '+120 bp YoY; trucks +150 bp (HIPPO tractors, TAURUS tippers)'],
    ['LCV VAHAN share, addressable (%)', '13.6', '', '+30 bp YoY'],
    ['Material cost (% of revenue)', '74.9', '71.5', '+340 bp QoQ: steel, natural rubber, forex, fuel'],
    ['EBITDA per vehicle (₹ lakh)', (act.ebitda / act.vol * 100).toFixed(2), (q1.ebitda / q1.vol * 100).toFixed(2), 'Up QoQ despite the cost spike: price, mix, operating leverage'],
    ['Multi-axle share of truck volumes (%)', '25', '20', 'CFO: favours the new premium products'],
    ['Capacity utilisation (%)', '~90', '', 'Debottlenecking now; greenfield plant planned'],
    ['Capex / investment in subsidiaries (₹ cr)', '240 / 472', '153 / 11', 'Subsidiaries: ₹324 cr Switch UK loan repayment, ₹150 cr OHM'],
    ['Net cash (₹ cr)', n0(3546), n0(2252), '+₹2,556 cr YoY'],
    ['Interim dividend (₹/share)', '1.0', '', 'Record date 20-Nov-2026'],
  ],
  src: [SRC.call, SRC.acp],
};

const quotes = [
  ['Shenu Agarwal, MD & CEO', 'As far as the numbers are concerned, for the year, we do think that it will be double digit. We also think that it could go to mid-teen kind of a growth for the whole year for the CV industry, especially M&HCV.', 'call'],
  ['Shenu Agarwal, MD & CEO', 'Q2 itself was very, very strong, beyond even our expectations, because the M&HCV industry grew by 38%, 39%, and we all were hoping possibly that it will grow 20% to 25%.', 'call'],
  ['K.M. Balaji, CFO', 'We should temporarily stop looking at the margins in terms of percentage of revenue ... on the margin side, it is significantly pressurized because of this higher commodity cost movements.', 'call'],
  ['Shenu Agarwal, MD & CEO', 'Right now, it seems that quarter three would also be a bad quarter in terms of inflation ... in quarter four, the material cost pressures recede, we would have in our hands a lot of price increase, which is not getting reflected in the P&L.', 'call'],
  ['Shenu Agarwal, MD & CEO', 'In Q3 also, we are trying to take about 100 to 150 basis points of price increase. Q4, we will go ahead with one more, most likely.', 'call'],
  ['Shenu Agarwal, MD & CEO', 'The current auditors of HLF have pointed out certain discrepancies in transactions and loan balances between the various underlying systems of the company. The impact of these on financial statements is currently not ascertainable.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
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
    ['Volume growth (%)', [10.1, 7.0, 3.1], [13.8, 6.0, 3.0]],
    ['Revenue per vehicle growth (%)', [1.5, 2.0, 2.5], [2.5, 2.5, 2.5]],
    ['EBITDA margin (%)', [12.2, 13.0, 13.0], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ASHOKLEY', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-14', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes far ahead, margin stuck at 10%: more trucks, thinner profit. Target ₹155 held; SELL after the rally',
  verdict: `Beat on volumes and revenue, missed on margin and profit. We raise FY27E volumes but cut margins: FY27E EPS ${r1((ne[0] / oe[0] - 1) * 100)}%, FY28E ${r1((ne[1] / oe[1] - 1) * 100)}%, FY29E +${r1((ne[2] / oe[2] - 1) * 100)}%. Sep-28E EBITDA is barely changed, so the target stays ₹${n0(V.tp)}; at ₹${M.price.last.toFixed(2)} the stock trades ${Math.round((M.price.last / V.tp - 1) * 100)}% above it (${r1(V.upside)}% downside): SELL (was HOLD).`,
  takeaways: [
    `Wholesales 64,677 (+32% YoY; our path ~${n0(est.vol)}): domestic M&HCV +44% against an industry +39%, share 32.1% (+120 bp); LCV +21%; exports +7% despite a 20% fall in GCC. Revenue ₹${n0(act.rev)} cr (+39% YoY) beat our ₹${n0(est.rev)} cr by ${Math.round((act.rev / est.rev - 1) * 100)}%, helped by realisation (₹${act.rpv.toFixed(2)} lakh per vehicle) and fast-growing aftermarket, power solutions and defence.`,
    `EBITDA margin 10.1%, flat QoQ and 200 bp lower YoY (our path 11.5%): material cost jumped to 74.9% of revenue (+340 bp QoQ) on steel and rubber. EBITDA ₹${n0(act.ebitda)} cr (−${Math.round((1 - act.ebitda / est.ebitda) * 100)}% vs our path) and PAT ₹${act.pat} cr (+13% YoY; −${Math.round((1 - act.pat / est.pat) * 100)}% vs our path).`,
    'Outlook: management now sees double-digit to mid-teens M&HCV industry growth in FY27 with a strong October, but says Q3 will be another bad inflation quarter; price rises of 100-150 bp in Q3 and likely another in Q4. Net cash rose to ₹3,546 cr.',
    'New risk: HLF\'s auditors found discrepancies in loan balances and the consolidated results carry a disclaimer of conclusion; impact "not ascertainable" until a 4-6 week review. We keep HLF in the SOTP unchanged for now and flag it.',
  ],
  results, ops, quotes,
  view: [
    'The volume cycle is stronger than we assumed. We had H2 volumes up only ~2% on the GST-cut base; the industry grew ~39% in Q2, October was strong on that base and management talks of mid-teens FY27 growth. We now model FY27E wholesales of ~250.9k (+13.8%, was +10.1%) with H2 +8%, and trim FY28E to +6% (was +7%) on the higher base. Revenue per vehicle grows 2.5% a year (was 1.5-2.5%): price rises are sticking and non-truck lines grow faster.',
    'The margin is the problem, and it is not ours alone to fix: steel and rubber inflation is running ahead of price rises, freight to dealers is up ~50% per vehicle in a year and management expects Q3 to be no better. We cut EBITDA margin to 10.9% for FY27E (H2 ~11.5%; was 12.2%), 12.3% for FY28E (was 13.0%) and 12.8% for FY29E (was 13.0%), still short of the 13.0% FY26 record and well short of the mid-teens aspiration management keeps.',
    'Net, FY27E EPS falls ~7%, FY28E ~2% and FY29E rises ~2%; Sep-28E EBITDA is within 0.5% of our initiation, so the target does not move. What changed is the price: up ~9% since 30-Sep, it now discounts the stronger cycle and part of a margin recovery we do not yet see. HLF adds an uncertainty the price does not reflect.',
  ],
  valuation: {
    rows: [
      ['SOTP (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr (9.5x operating + HLF less Switch UK debt and OHM losses) + treasury`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (9.5x operating EV/EBITDA on Sep-28E, derived at initiation from Ashok Leyland's own forward EV/EBITDA since 2023 and the auto-OEM peers' de-rating; HLF at the NDL Ventures proxy less 20%); the implied SOTP multiple moves from 10.264x to ${ev.mult}x only because Sep-28E EBITDA changed. Target ₹${n0(V.tp)} (unchanged), ${Math.abs(up)}% below the 16-Nov-2026 close of ₹${M.price.last.toFixed(2)}: SELL on the house rule. The stock closed at ₹169.20 on 13-Nov before the results and slipped 1% on 16-Nov.`,
    scen: [['Bear', SC.bear.tp, '9x: the cycle turns in FY28, margin ~11%'], ['Base', V.tp, `${ev.mult}x SOTP, Sep-28E`], ['Bull', SC.bull.tp, '10.5x: upcycle runs to FY29, margin toward 14%']],
  },
  risks: [
    'Upside: commodity prices ease in Q4 and the unrealised price rises lift margins back to 12-13% sooner; the volume upcycle runs longer than FY27.',
    'Commodities: steel and natural rubber stay high into FY28 and price rises do not keep up.',
    'Cycle: higher diesel prices and possible rate hikes squeeze fleet economics; CV volumes have fallen 50-60% peak to trough before.',
    'HLF: the loan-balance review could cut HLF\'s value (in our SOTP at ~₹9 a share) or need capital; the NDL merger and listing could slip.',
    'Exports: the West Asia conflict and shipping disruption at the Ras Al Khaimah plant; subsidiaries (Switch, OHM) keep needing cash.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 14-Nov-2026 results and results-day news, the 16-Nov-2026 earnings call, monthly sales releases and the 16-Nov closing price (Screener.in daily series). Broker notes published after 16-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ASHOKLEY Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
