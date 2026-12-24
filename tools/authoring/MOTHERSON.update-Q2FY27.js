// MOTHERSON (Samvardhana Motherson International) Q2FY27 results update, dated 6-Nov-2026: the trading day after
// the 5-Nov-2026 results (board meeting 12:00-14:50 IST, call 5-Nov evening). Writes
// data/raw/MOTHERSON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MOTHERSON.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MOTHERSON && node tools/authoring/MOTHERSON.update-Q2FY27.js && node src/model.js MOTHERSON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MOTHERSON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MOTHERSON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`MOTHERSON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);

// Sources, all public by the close on 6-Nov-2026.
const SRC = {
  ppt: { t: 'SAMIL Q2FY27 results, investor presentation and divisional annexure, filed with BSE/NSE 5-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=e2713ad9-a14b-414b-8dac-a5f60346bf71.pdf' },
  call: { t: 'SAMIL Q2FY27 earnings call, 5-Nov-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=27c691f8-7b5a-4aba-a9c1-9e8135d0579c.pdf' },
  acp: { t: 'Autocar Professional, 5-Nov-2026: "Samvardhana Motherson Q2 FY27 net profit rises 44% as revenue grows 27%"', url: 'https://www.autocarpro.in/news/samvardhana-motherson-q2-fy27-net-profit-rises-44-percent-as-revenue-grows-27-percent-135756' },
  tl: { t: 'Trendlyne broker-report log: ICICI Securities BUY, target ₹205, 5-Nov-2026', url: 'https://trendlyne.com/research-reports/stock/878/MOTHERSON/samvardhana-motherson-international-ltd' },
  scr: { t: 'Screener.in quarterly results (consolidated) and NSE daily closes', url: 'https://www.screener.in/company/MOTHERSON/consolidated/' },
};

// Divisional revenue / EBITDA (economic, incl. 100% of JVs), Rs crore, from the presentation annexure (Q1 = H1 less Q2).
const div = {
  wh: { n: 'Wiring Harness', q2: [14382, 1432], q1: [11280, 1253], y: [8550, 894] },
  mpp: { n: 'Modules & Polymer Products', q2: [15956, 1324], q1: [16695, 1144], y: [15374, 1138] },
  vs: { n: 'Vision Systems', q2: [5418, 499], q1: [5654, 520], y: [5084, 469] },
  ia: { n: 'Integrated Assemblies', q2: [2650, 325], q1: [2949, 372], y: [2580, 315] },
  eb: { n: 'Emerging Businesses', q2: [6452, 543], q1: [4796, 405], y: [4001, 380] },
  elim: { q2: [-1303, 18], q1: [-1382, 9], y: [-1210, 95] },
  jv: { n: 'Equity-accounted JVs (deducted)', q2: [-5275, -789], q1: [-4748, -598], y: [-4206, -572] },
};

// GAM's implied Q2FY27 estimate = the initiation path (assumptions.json at 30-Sep-2026):
//  revenue: Q2FY26 divisional revenue x the stated Q2-Q4 organic growth (WH +15%, MPP +6%, VS +8%, IA +6%, EB +25%,
//  eliminations +20%, JVs +15%) plus the acquisitions (Autoelectric ~₹2,000 cr a quarter; Yutaka Giken ~₹7,350 cr over
//  21-Jul..Mar = ~₹885 cr a month, ~2.3 months in Q2 = ~₹2,050 cr);
//  EBITDA: FY27E divisional margins less each division's FY26 Q2-vs-full-year seasonal gap (WH -0.3, MPP -0.7, VS -0.5,
//  IA -1.4, EB -1.2, JV -0.6 pt);
//  below EBITDA: (FY27E initiation - Q1 actual) / 3 for depreciation (₹6,147 cr), other income (₹950 cr) and
//  finance cost (₹1,850 cr); tax + minorities 29% of PBT.
const e = {
  wh: 8550 * 1.15 + 2000, mpp: 15374 * 1.06, vs: 5084 * 1.08, ia: 2580 * 1.06, eb: 4001 * 1.25 + 2050, elim: -1210 * 1.2, jv: -4206 * 1.15,
};
const em = { wh: 9.9, mpp: 7.6, vs: 9.1, ia: 11.6, eb: 8.1, elim: 0, jv: 12.9 };
const est = { rev: Object.values(e).reduce((a, b) => a + b, 0) };
est.ebitda = Object.keys(e).reduce((a, k) => a + e[k] * em[k] / 100, 0);
est.pbt = est.ebitda - (6147 - 1358) / 3 + (950 - 254) / 3 - (1850 - 459) / 3;
est.pat = est.pbt * 0.71; est.eps = est.pat / sh;
// Actuals: reported revenue/EBITDA (company), PBT (Screener), PAT = profit attributable to owners (normalised = reported in Q2FY27).
const act = { rev: 38280, ebitda: 3353, pbt: 1705, pat: 1175, eps: 1.11 };
const q1 = { rev: 35244, ebitda: 3104, pbt: 1533, pat: 1032, eps: 0.98 };
const yq = { rev: 30173, ebitda: 2719, pbt: 1237, pat: 856, eps: 0.81 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'Economic revenue incl. JVs (₹ cr)', a: 43555, e: est.rev - e.jv, c: null, y: 34379, q: 39992, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners, normalised (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0', note: 'Q2FY26 before ₹29 cr post-tax restructuring cost' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: Q2FY26 divisional revenue grown at the stated organic rates (Wiring Harness +15%, MPP +6%, Vision +8%, IA +6%, Emerging +25%) plus ~₹2,000 cr of Autoelectric and ~₹2,050 cr of Yutaka Giken; FY27E divisional margins less the FY26 Q2 seasonal gap; depreciation, other income and finance cost at (FY27E − Q1)/3; tax plus minorities 29%. No pre-results consensus was found on public sources (gap). Q2FY26 PAT and EPS are normalised (reported ₹827 cr).',
  src: [SRC.ppt, SRC.acp, SRC.scr],
};

const D = ['wh', 'mpp', 'vs', 'ia', 'eb', 'jv'].map(k => div[k]);
const ops = {
  // The page labels these columns "QoQ CC" / "YoY CC" (built for TCS): here they are QoQ / YoY reported rupee revenue growth by division,
  // and YoY production growth for the industry (no QoQ figure disclosed).
  verticals: D.map(d => [d.n.replace(' (deducted)', ''), g(d.q2[0], d.q1[0]), g(d.q2[0], d.y[0])]),
  geos: [['Global light vehicles (production)', null, -2.3], ['China LV', null, -5.5], ['North America LV', null, -3.8], ['Europe LV', null, -0.6], ['India LV', null, 15.0], ['Global CV', null, 7.6], ['North America CV', null, 43.6], ['India CV', null, 18.9]],
  kpis: [
    ['Growth columns above', 'Reported', '–', 'Divisions: ₹ revenue growth incl. 100% of JVs (not constant currency). Industry: Q2 production YoY (S&P Mobility/GlobalData via company)'],
    ['Wiring Harness EBITDA margin (%)', r1(1432 / 14382 * 100) + '', r1(1253 / 11280 * 100) + '', 'Autoelectric (full quarter) dilutes; ~1/3 of the +68% YoY growth was acquired'],
    ['MPP EBITDA margin (%)', r1(1324 / 15956 * 100) + '', r1(1144 / 16695 * 100) + '', '+90 bp YoY: European restructuring, automation, despite polymer +44% YoY'],
    ['Emerging Businesses EBITDA margin (%)', r1(543 / 6452 * 100) + '', r1(405 / 4796 * 100) + '', 'Yutaka Giken consolidated for two months; aerospace >20% YoY'],
    ['JV EBITDA margin (%)', '15.0', '12.6', 'JV revenue +25% YoY (India-led)'],
    ['Booked business (US$ bn)', '106', '–', 'All-time high (FY26: 96); excludes consumer electronics'],
    ['Capex (₹ cr)', '1,971', '1,614', 'H1 ₹3,585 cr; FY27 guidance ₹6,000 cr ±10%'],
    ['Effective net debt (₹ cr)', '11,292', '9,757', 'Copper-led working capital, capex, acquired leases; leverage 0.8x'],
    ['LME copper (US$/t, average)', '14,121', '13,324', '+6% QoQ, +44% YoY; pass-through lag ~3 months'],
    ['₹/€ (average)', '109.97', '110.03', 'Q2FY26: 102.03 (+8% YoY translation tailwind)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Laksh Vaaman Sehgal, Director', 'In Q2 FY 2027, our revenue stood at INR38,280 crores, registering a year-on-year growth of 27% ... primarily driven by the integration of Autoelectric and Yutaka Giken, along with robust performance in our wiring harness business.', 'call'],
  ['Gandharv Tongia, Group CFO', 'Broadly speaking, out of the total growth, we can roughly assume one-third came from acquisition and balance came from other reasons.', 'call'],
  ['Gandharv Tongia, Group CFO', 'As of now, it is slightly a shade lighter than what we enjoy at the group level, and we anticipate in times to come, both of these businesses will have a better profitability.', 'call'],
  ['Laksh Vaaman Sehgal, Director', 'We don\'t really guide on margins. It\'s a moving target for us. We do have pass-throughs in some commodities ... There are some things that are still pending.', 'call'],
  ['Pankaj Mital, Whole-Time Director', 'There is a pass-through of the commodity prices, which has a lag of about three months. In some cases, six, but mostly three.', 'call'],
  ['Gandharv Tongia, Group CFO', 'Effective net debt increased to INR11,292 crores ... primarily attributable to higher working capital on account of copper price increase, higher capex, and lease liabilities.', 'call'],
  ['Laksh Vaaman Sehgal, Director', 'Of course, volumes in Europe are contracting. Again, I think it\'s only a pass-through kind of a phase till the customer product lines all get fixed up.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Wiring Harness revenue growth (%)', [35, 12.5, 9], [48, 9, 9]],
    ['MPP revenue growth (%)', [7, 6, 6], [5, 5, 6]],
    ['MPP EBITDA margin (%)', [8.3, 8.7, 9.0], [8.6, 8.9, 9.1]],
    ['Emerging Businesses growth (%)', [69, 30, 15], [63, 29, 15]],
    ['Emerging Businesses EBITDA margin (%)', [9.3, 10.0, 10.5], [8.8, 9.6, 10.2]],
    ['JV revenue growth (%, deducted)', [15, 12, 11], [22, 12, 11]],
    ['Finance cost (₹ cr)', [1850, 1800, 1750], F.interest],
    ['Tax + minorities (% of PBT)', [29, 29, 29], [31, 30.5, 30]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const chg = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'MOTHERSON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Copper and trucks lift Wiring Harness; acquisitions dilute margins. A beat on our path, but the target barely moves: SELL retained',
  verdict: `A beat on revenue (+${r1((act.rev / est.rev - 1) * 100)}%), EBITDA and PAT against our path, led by Wiring Harness. Higher finance cost, depreciation of the new assets and minorities offset most of it: FY27E EPS ${chg(0) >= 0 ? '+' : ''}${chg(0)}%, FY28E ${chg(1)}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+27% YoY, +9% QoQ), ${r1((act.rev / est.rev - 1) * 100)}% above our path. Wiring Harness +68% YoY (₹14,382 cr): only a third is Autoelectric; the rest is North American Class-8 trucks (+44% production), India and copper pass-through. MPP +3.8% and IA +2.7%: Europe is still shrinking in euro terms.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 8.8% (−20 bp YoY; our path ${r1(mg(est))}%): Autoelectric and Yutaka Giken dilute ("a shade lighter" than group); MPP margin +90 bp YoY to 8.3% on restructuring is the real positive. PAT to owners ₹${n0(act.pat)} cr (+37% YoY normalised) vs our ₹${n0(est.pat)} cr.`,
    'Balance sheet is the cost of growth: effective net debt rose ₹1,535 cr QoQ to ₹11,292 cr (copper working capital, capex ₹1,971 cr, acquired leases); finance cost ₹525 cr (+14% QoQ). Booked business US$106 bn (FY26: US$96 bn).',
    `What changed: Wiring Harness FY27E growth to 48% (was 35%), MPP margin +30 bp, but Emerging Businesses margin −50 bp, a larger JV deduction, finance cost +₹200 cr and tax plus minorities 31% (was 29%). Net: FY27E EPS ${chg(0) >= 0 ? '+' : ''}${chg(0)}%, FY28E ${chg(1)}%, FY29E ${chg(2)}%. 19x Sep-28E P/E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the two halves of our initiation thesis. Growth is real and broad: record revenue, a US$106 bn order book, India and North American trucks, and two acquisitions that add about US$2 bn of annual revenue. But conversion into earnings per share is weak: margin 8.8% is below FY26\'s 9.5%, and each rupee of acquired revenue carries more debt, depreciation, leases and minorities.',
    'Wiring Harness is the upside surprise and the risk: Q2 organic growth of ~45% leans on a North American CV upcycle and copper prices (+44% YoY) that are passed through with a 3-6 month lag. We take FY27E to +48% but only +9% for FY28E, as copper and the truck cycle normalise. MPP margins are improving on restructuring, not volume; Europe keeps contracting.',
    'Emerging Businesses grew 61% but organic growth was ~17%, below our 25%, and margin 8.4% (Yutaka, start-up plants). Consumer electronics GF3 starts commercial production only in Q4FY27, so the margin step-up we had assumed moves out by about two quarters. JVs (MSWIL, lighting) grew 25%: good for value, but outside consolidated EBITDA.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${(Math.round(pe.metric * 100) / 100).toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (19x Sep-28E EPS, derived at initiation from SAMIL's own forward-P/E history and peers, below the street's 23-26x) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 6-Nov-2026 close of ₹${M.price.last}. The stock closed at ₹168 on 5-Nov (results came out during market hours) and gave the gain back on 6-Nov. The street is far more positive: ICICI Securities BUY ₹205 (5-Nov); our view differs on the multiple, not on growth.`,
    scen: [['Bear', SC.bear.tp, '16.5x: European volumes keep falling, copper recovery slips, acquisitions slow to earn; margin ~9%'], ['Base', V.tp, '19x Sep-28E'], ['Bull', SC.bull.tp, '21x: Autoelectric/Yutaka turned around like PKC, consumer electronics ramps fast; margin ~10.5%']],
  },
  risks: [
    'Upside: the street\'s 23-26x multiple holds (SAMIL has re-rated on growth before) and the order book converts faster than we assume.',
    'Upside: copper and polymer pass-through recovers margins faster in H2 (3-month lag) and the North American truck cycle lasts.',
    'Upside: consumer electronics (₹7,500 cr programme) and aerospace scale to the "multiples of US$1 bn" management targets.',
    'Downside to our numbers: a further European production fall, rupee appreciation (translation), integration slippage at Autoelectric and Yutaka Giken.',
    'More acquisitions: management says "many such opportunities are live"; each adds debt and starts below group margin.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results, presentation and earnings call, results-day news, a broker-report log and the 6-Nov closing price (NSE, via Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MOTHERSON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}%`);
