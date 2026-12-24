// EXIDEIND Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results).
// Writes data/raw/EXIDEIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/EXIDEIND.json; old estimates are the initiation's (history.json). Standalone basis throughout.
// Usage: node src/model.js EXIDEIND && node tools/authoring/EXIDEIND.update-Q2FY27.js && node src/model.js EXIDEIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'EXIDEIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'EXIDEIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`EXIDEIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'Exide Industries Q2FY27 investor presentation, filed with BSE/NSE 4-Nov-2026 (standalone financials)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/660daf15-6e1a-4ccd-8ee9-b4fef9285260.pdf' },
  call: { t: 'Exide Industries Q2FY27 earnings call, 5-Nov-2026 (audio filed 5-Nov; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8b33122d-6995-4c4b-a788-64e981867279.pdf' },
  upstox: { t: 'Upstox, "Exide Industries Q2 results: net profit soars 75.1% YoY", 4-Nov-2026 14:04 IST', url: 'https://upstox.com/news/market-news/earnings/exide-industries-q2-results-net-profit-soars-75-1-yo-y-to-386-crore-price-hikes-help-ebitda-margin-expansion/article-202964/' },
  tb: { t: 'Trade Brains, "Exide Industries surges 8% as Q2 profit jumps 65%", 4-Nov-2026 16:05 IST (consolidated figures, H1 cash flow)', url: 'https://tradebrains.in/indian-markets/exide-industries-surges-8-as-q2-profit-jumps-65-can-its-new-lithium-ion-plant-boost-growth-12782926' },
  scr: { t: 'Screener.in quarterly results, standalone (EBITDA = operating profit); daily closing prices', url: 'https://www.screener.in/company/EXIDEIND/' },
};

// GAM's Q2 estimate = the path implied by the initiation (30-Sep-2026): FY27E revenue Rs19,498 cr less Q1FY27 actual
// Rs5,305 cr leaves Rs14,193 cr for Q2-Q4, +11.2% on the Q2-Q4FY26 base (Rs12,759 cr), applied evenly to Q2FY26
// (Rs4,178 cr). EBITDA margin = the Q2-Q4 remainder (FY27E Rs2,262 cr less Q1 Rs655 cr = 11.3%). Other income,
// finance cost and depreciation = FY27E less Q1, spread evenly; tax 25.3%; 85.00 cr shares.
const I = { sales: 19498.4, ebitda: 2261.8, oi: 58.3, int: 34, dep: 479.8 };
const q1 = { rev: 5305, ebitda: 655, oi: 14, int: 8, dep: 118, pbt: 543, pat: 407, eps: 4.79 };
const q2fy26 = { rev: 4178, ebitda: 395, oi: 42, int: 9, dep: 131, pbt: 298, pat: 221, eps: 2.60 };
const act = { rev: 5026, ebitda: 606, oi: 42, int: 9, dep: 118, pbt: 522, pat: 386, eps: 4.55 };
const g3 = (I.sales - q1.rev) / (4178 + 4030 + 4551);
const est = { rev: 4178 * g3, mg: (I.ebitda - q1.ebitda) / (I.sales - q1.rev) };
est.ebitda = est.rev * est.mg; est.oi = (I.oi - q1.oi) / 3; est.int = (I.int - q1.int) / 3; est.dep = (I.dep - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.253); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (the lead-acid business; the lithium-ion subsidiary EESL is valued separately). GAM est. = the path implied by the initiation: Q2-Q4 revenue +${r1((g3 - 1) * 100)}% YoY (FY27E less Q1 actual), EBITDA margin ${r1(est.mg * 100)}%, FY27E other income, finance cost and depreciation less Q1, spread evenly, tax 25.3%. No pre-results consensus was found (marked n/a). Consolidated: revenue ₹5,292 cr (+21.3%), EBITDA ₹562 cr (10.6%), PAT ₹287 cr (+65%); the gap to standalone is mostly EESL start-up costs.`,
  src: [SRC.ppt, SRC.scr, SRC.upstox, SRC.tb],
};

// Business-line growth (YoY, %): management, 5-Nov-2026 call. QoQ not disclosed.
const ops = {
  verticals: [['Auto OEM (YoY)', null, 25], ['Auto replacement, 2W + 4W (YoY: "double digit")', null, 10], ['Home inverters (YoY)', null, 20], ['Solar (YoY: "40%+")', null, 40], ['Industrial infra ex-telecom (YoY: "high single digit")', null, 8]],
  geos: [['Exports (YoY: "over 20%")', null, 20], ['Total standalone revenue', -5.3, 20.3], ['H1FY27 standalone revenue', null, 18.9]],
  kpis: [
    ['EBITDA margin (%)', '12.1', '12.3', '+270 bp YoY on a weak base (Q2FY26 production cut before GST 2.0); corridor 12-12.5%'],
    ['H1FY27 EBITDA margin (%)', '12.2', '10.9 (H1FY26)', '+130 bp YoY; H1 PBT +46.5%'],
    ['Cumulative price increases, Jan-Oct 2026', '4W 9-10%, 2W ~5%', '', 'Plus OEM increases outside the lead formula and tubular/inverter batteries; another round in October'],
    ['Auto OEM share', '~60%', '', '100% of business on MG Hector Tomahawk (EV/PHEV auxiliary) and Tata Aeris (CNG)'],
    ['EESL: cumulative equity invested (₹ cr)', '5,352', '4,902 (Jul-26)', '₹550 cr in FY27 so far; 6 GWh plant commissioned 23-Sep-2026; LFP revenue from October'],
    ['Consolidated H1 cash from operations (₹ cr)', '438', '1,423 (H1FY26)', 'Working capital for the cell plant; capex ₹592 cr'],
    ['Core capex (₹ cr a year)', '400-500', '', '"Close to our depreciation"; debottlenecking + automation'],
  ],
  src: [SRC.call, SRC.ppt, SRC.tb],
};

const quotes = [
  ['Avik Roy, MD & CEO', 'The automotive OEM business grew by over 25% for the fourth consecutive quarter, as vehicle makers stepped up production and dispatches.', 'call'],
  ['Avik Roy, MD & CEO', 'At the current exchange rupee and lead level, we have decided that we will try to remain within our corridor of 12%-12.5%.', 'call'],
  ['Avik Roy, MD & CEO', 'In percentage terms, I still feel I should take a cautious view that it might come down moderate to maybe low double-digit growth. But still at a very high level.', 'call'],
  ['Avik Roy, MD & CEO', 'Between January and October ... about 9%-10% on four-wheeler and about 5% in two-wheeler.', 'call'],
  ['Avik Roy, MD & CEO', 'We still have a 5%-10% cost gap with imported Chinese on landed basis, based on the form factor and chemistry.', 'call'],
  ['Avik Roy, MD & CEO', 'Our plan is we have to make it cash neutral in two to three years\' time.', 'call'],
  ['Manoj Kumar Agarwal, CFO', 'There is a mark-to-market loss on HDFC Life in this six months of around INR600 crore.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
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
    ['Standalone revenue growth (%)', [12.9, 9.4, 9.1], A.segments[0].growth.map(r1)],
    ['Auto (OEM + replacement) growth (%)', [14, 9, 9], A.build.growth.autoDomestic],
    ['Solar growth (%)', [15, 14, 12], A.build.growth.solar],
    ['EBITDA margin (%)', [11.6, 11.9, 12.0], A.segments[0].marginPct],
  ],
};

const pct = (a, b) => Math.round((a / b - 1) * 100);
const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const P = A.valuation.parts;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'EXIDEIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margin holds at 12% in the lean quarter; FY27E EPS +11%. Upgrade to BUY on the rule',
  verdict: `A clear beat: revenue +20% and EBITDA margin 12.1% against our 11.3% path; PAT ₹${n0(act.pat)} cr was ${pct(act.pat, est.pat)}% above our estimate. We raise FY27-29E EPS by ${pct(ne[0], oe[0])}% / ${pct(ne[1], oe[1])}% / ${pct(ne[2], oe[2])}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${r1(M.price.last)} the upside is ${r1(V.upside)}%: BUY (was HOLD).`,
  takeaways: [
    `Standalone revenue ₹${n0(act.rev)} cr (+20.3% YoY, ${pct(act.rev, est.rev)}% above our path): auto OEM +25% for a fourth quarter, replacement double digit, home inverters +20%, solar +40%+, exports +20%+. Only government-tender industrial (railways, power) stayed weak. H1 revenue crossed ₹10,000 cr for the first time.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+53.6%), margin 12.1% (Q2FY26: 9.4%, our path 11.3%): price increases of 9-10% on 4W and ~5% on 2W since January, volume leverage and cost programmes outran rupee lead, antimony and crude-linked costs. PAT ₹${n0(act.pat)} cr (+75%).`,
    'Management guides a 12-12.5% margin corridor for the next two quarters and sees OEM growth moderating to "low double digit" in H2 on a high base, with the aftermarket holding its H1 pace; October was "even stronger than September".',
    `EESL: 6 GWh plant commissioned 23-Sep; LFP revenue from October, NMC 2W OEM supplies expected from Q4FY27. Consolidated PAT ₹287 cr shows the start-up drag; depreciation steps up in H2. Rating moves to BUY because the stock fell 12% since initiation while estimates rose; the upside (${r1(V.upside)}%) is only just above the 15% line.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that the core is a steady ~9-10% grower at 11.5-12% margins, with value at risk in the cell plant. Q2 makes the core stronger than we assumed: a 12.1% margin in the seasonally weakest quarter (no inverter season) and management\'s stated 12-12.5% corridor mean FY27E EBITDA margin of 12.2% (was 11.6%), not a stretch.',
    'Revenue: H1FY27 is ₹10,331 cr (+18.9%). For H2 we assume +12% (OEM low double digit, aftermarket double digit, price increases of 9-10% on 4W rolling into the base), giving FY27E revenue +15.6% (was +12.9%). FY28-29E line-by-line growth is unchanged (~9%): the high OEM base and lithium substitution in telecom and e-rickshaw cap the out-years; the replacement wave from the FY26-27 OEM surge is upside we do not model yet.',
    'EESL and HDFC Life are unchanged in our sum of the parts. The cell plant is on time but has no approvals from the large 2W OEMs yet, a 5-10% landed-cost gap to Chinese cells, and Phase 2 capex unannounced; we keep the loss path and book-less-PV value. HDFC Life stays at the 30-Sep mark (CFO: ~₹600 cr H1 mark-to-market loss, already in that price).',
  ],
  valuation: {
    rows: [
      ['Lead-acid core (SOTP)', `15.5x Sep-28E core EPS (bull 17x, bear 10x)`, Math.round(P[0].adj.base / sh)],
      ['HDFC Life stake (SOTP)', '8.70 cr shares at the 30-Sep-2026 price, less 20%', Math.round(P[1].adj.base / sh)],
      ['EESL lithium-ion (SOTP)', 'Book at Sep-27E less PV of losses to breakeven', Math.round(P[2].adj.base / sh)],
      ['Other investments (SOTP)', 'Book value', Math.round(P[3].adj.base / sh)],
      ['Sum of the parts (primary)', 'Per share, rounded to ₹10', Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult || 19}x Sep-28E standalone EPS`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; investments at book`, Math.round(dcf.value)],
    ],
    text: `We keep the method (sum of the parts) and every multiple: the 15.5x core P/E was derived at initiation from Exide's own core forward-P/E median since the Exide Life sale (17x) less the auto-component de-rating, and five weeks of results do not change that evidence. Only the Sep-28E EPS rises (₹${r1((F.eps[1] + F.eps[2]) / 2)} from ₹${r1((old.eps[1] + old.eps[2]) / 2)}). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% above the 5-Nov-2026 close of ₹${r1(M.price.last)}: BUY on the house rule (≥ +15%). The stock had fallen to ₹346 before the results (3-Nov) and rose 6% on results day (₹368.4), easing to ₹362.5 on 5-Nov.`,
    scen: [['Bear', SC.bear.tp, '10x core P/E, margin back to ~11.4%, growth −3 pts; EESL at 0.5x book, HDFC Life at a 30% discount'], ['Base', V.tp, '15.5x Sep-28E core EPS + HDFC Life + EESL + other investments'], ['Bull', SC.bull.tp, '17x core P/E, margin ~12.7%, growth +2 pts; EESL breakeven sooner; HDFC Life at a 10% discount']],
  },
  risks: [
    'H2 base: auto OEM grew 25%+ for four quarters; a sharper slowdown than "low double digit" would hit volumes and operating leverage.',
    'Input costs: rupee lead, antimony, sulphur and crude-linked items; the 12-12.5% corridor depends on further price increases sticking.',
    'EESL: OEM approvals (NMC 2W, telecom) slip, yields ramp slowly, the 5-10% cost gap to Chinese cells persists; more equity infusions and Phase 2 capex (capex plan to be presented to the board next quarter).',
    'Lithium substitution in telecom, e-rickshaw and, over time, 2W/3W starter applications.',
    'HDFC Life price (₹4.5k cr stake; ~₹600 cr H1 mark-to-market loss) and government-tender delays in industrial.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation, the 5-Nov-2026 earnings call, results-day news, and the 5-Nov closing price (Screener.in daily series). Standalone basis.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`EXIDEIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(est.mg * 100)}%) PAT ${Math.round(est.pat)} vs act ${act.pat}`);
