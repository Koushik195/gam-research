// Hitachi Energy India Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results).
// Writes data/raw/POWERINDIA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/POWERINDIA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js POWERINDIA && node tools/authoring/POWERINDIA.update-Q2FY27.js && node src/model.js POWERINDIA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'POWERINDIA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'POWERINDIA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`POWERINDIA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 13-Nov-2026).
const SRC = {
  pr: { t: 'Hitachi Energy India Q2FY27 press release, 12-Nov-2026', url: 'https://www.hitachienergy.com/at/de/news-and-events/press-releases/2026/11/hitachi-energy-india-limited-delivers-strong-q2fy27-performance-strong-market-momentum-drives-orders-revenue-growth-and-record-backlog' },
  call: { t: 'Hitachi Energy India Q2FY27 earnings call, as summarised in Prabhudas Lilladher (PL) result update, 13-Nov-2026', url: 'https://plindia.com/ResReport/POWERIND-13-11-26-PL.pdf' },
  pl: { t: 'PL Q2FY27 result update, 13-Nov-2026 (Q2 estimates; rating Buy, TP ₹37,725)', url: 'https://plindia.com/ResReport/POWERIND-13-11-26-PL.pdf' },
  up: { t: 'Upstox, 13-Nov-2026 11:10 IST (share move; Nomura, Jefferies, JP Morgan, Goldman Sachs comments)', url: 'https://upstox.com/news/market-news/stocks/hitachi-energy-india-shares-rally-12-after-robust-q2-earnings-check-what-nomura-jefferies-other-analysts-said/article-203410/' },
  ipo: { t: 'IndiaIPO, 13-Nov-2026 (MOSL upgrade to Buy, TP ₹35,800; Jefferies Buy ₹45,790; Ambit Buy ₹33,000)', url: 'https://www.indiaipo.in/news/detail/hitachi-energy-soars-12-motilal-upgrades-jefferies-sees-48-upside-time-to-buy' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit, including FX/commodity timing gains and losses)', url: 'https://www.screener.in/company/POWERINDIA/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (revenue ₹11,321 cr, EBITDA ₹1,868 cr) less Q1 actual
// (₹2,494 cr, ₹364 cr) spread over Q2-Q4 in FY26's seasonality (Q2 1,833 / Q3 2,082 / Q4 2,754 = 27.5% in Q2);
// EBITDA margin = the remaining-year margin (₹1,504 / 8,827 cr = 17.0%, Screener basis, no FX loss assumed);
// other income = FY27E ₹242 cr / 4, depreciation ₹118 cr / 4, interest ₹3.5 cr, tax 25.2%.
const est = { rev: (11321 - 2494) * 1833 / (1833 + 2082 + 2754) };
est.ebitda = est.rev * (1868 - 364) / (11321 - 2494); est.oi = 242 / 4; est.pbt = est.ebitda + est.oi - 118 / 4 - 3.5;
est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const act = { rev: 2996.5, opEbitda: 494.4, ebitda: 406, oi: 57, pbt: 430.4, pat: 318.5, adjPat: 383.7, eps: 71.45 };
const q1 = { rev: 2494, opEbitda: 399.9, ebitda: 364, oi: 58, pbt: 389.5, pat: 293.5, eps: 65.99 };
const q2fy26 = { rev: 1832.6, opEbitda: 291.6, ebitda: 299, oi: 83, pbt: 352.8, pat: 264.3, eps: 59.31 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'PL est.', 'Var. vs PL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: 2771.1, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Operational EBITDA (₹ cr)', a: act.opEbitda, e: est.ebitda, c: 469.7, y: q2fy26.opEbitda, q: q1.opEbitda, f: 'n0', note: 'Company basis, excludes notional FX/commodity timing' },
    { k: 'Operational EBITDA margin (%)', a: act.opEbitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: 17.0, y: q2fy26.opEbitda / q2fy26.rev * 100, q: q1.opEbitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'Reported EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0', note: 'Screener basis, after the ₹88 cr notional FX/commodity loss' },
    { k: 'Reported EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: q2fy26.ebitda / q2fy26.rev * 100, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT, adj. for FX timing (₹ cr)', a: act.adjPat, e: est.pat, c: 371.0, y: null, q: null, f: 'n0', note: 'Actual adjusted = PL' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the path implied by the initiation: FY27E less Q1 actual, spread over Q2-Q4 in FY26's seasonality (27.5% in Q2), at the remaining-year EBITDA margin of 17.0% with no FX loss; other income ₹60 cr, tax 25.2%. No poll consensus found; PL's pre-results estimates (13-Nov-2026 note) shown instead. Reported figures include an ₹88 cr notional FX/commodity timing loss (operational EBITDA excludes it).`,
  src: [SRC.pr, SRC.scr, SRC.pl],
};

const ops = {
  verticals: [
    ['Revenue', r1((act.rev / q1.rev - 1) * 100), 63.5],
    ['Orders excluding HVDC', 21.8, 85.9],
    ['Orders, total (Q1 had ~₹1,700 cr of HVDC)', r1((4120.8 / 5096.5 - 1) * 100), null],
    ['Export orders', null, 41.0],
    ['Service orders', null, 77.1],
    ['Operational EBITDA', r1((act.opEbitda / q1.opEbitda - 1) * 100), 69.5],
  ],
  geos: [
    ['H1FY27 revenue (₹5,490 cr)', null, 65.8],
    ['H1FY27 orders excl. HVDC', null, 53.1],
    ['H1FY27 orders incl. HVDC (₹9,217 cr)', null, -32.0],
    ['H1FY27 PBT (₹820 cr)', null, 54.8],
    ['H1FY27 PAT (₹612 cr)', null, 54.7],
  ],
  kpis: [
    ['Order backlog (₹ cr)', '33,335', '32,222', 'Record; ~3.2x TTM revenue'],
    ['Orders (₹ cr)', '4,121', '5,097', `Book-to-bill ${(4120.8 / act.rev).toFixed(2)}x (Q1 ${(5096.5 / q1.rev).toFixed(2)}x)`],
    ['Order mix: products / projects / services (%)', '60 / 34 / 7', 'n.a.', 'Projects 19% a year earlier'],
    ['Order mix: utilities / industries / transport-infra (%)', '52 / 24 / 23', 'n.a.', 'Data centres from hyperscalers and domestic players'],
    ['Material cost (% of revenue)', '61.7', 'n.a.', 'Gross margin down ~420 bp YoY: mix, raw materials'],
    ['Employee cost (% of revenue)', '6.2', '6.5', 'Operating leverage'],
    ['Notional FX/commodity loss (₹ cr)', '88.1', '36', 'Timing differences; excluded from operational EBITDA'],
    ['HVDC revenue recognised to date (% of value)', '~5 / ~10', 'n.a.', 'Khavda-Nagpur / Bhadla-Fatehpur'],
  ],
  src: [SRC.pr, SRC.call, SRC.scr],
};

const quotes = [
  ['N Venu, MD & CEO', 'Both orders and revenue continue to secure sustained year-on-year (YoY) growth, backed by disciplined order execution over the quarter.', 'pr'],
  ['N Venu, MD & CEO', 'Our growing order backlog is a testimony to it.', 'pr'],
  ['N Venu, MD & CEO', 'We anticipate these underlying opportunities and have invested in new infrastructure and are strengthening our existing capabilities.', 'pr'],
  ['Management (call, paraphrased by PL)', 'Cautioned against treating the current order intake as a sustainable quarterly run rate; sees 4-5 HVDC opportunities over the next 12-24 months, one already approved for 800kV VSC.', 'call'],
  ['Management (call, paraphrased by PL)', 'Exports carry ~300-400 bp higher margins than the domestic business; no US data-centre orders in the backlog.', 'call'],
  ['Management (call, paraphrased by PL)', 'Capacity expansion largely complete by end-2027; the new large power transformer facility is planned for 2028.', 'call'],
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
    ['Revenue growth (%)', [38.9, 32.4, 21.8], F.salesGrowth.map(r1)],
    ['Base-business growth (%)', [28.0, 24.0, 22.0], [r1((10500 / 7048 - 1) * 100), r1((12850 / 10500 - 1) * 100), r1((15550 / 12850 - 1) * 100)]],
    ['HVDC revenue (₹ hundred cr)', [23, 38, 46], [20, 36, 45]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));
const out = {
  symbol: 'POWERINDIA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Revenue +64% and record orders; margin and HVDC lag. Estimates up, target +8%, upgrade to HOLD',
  verdict: `A big revenue beat (+24% vs our path) with a margin miss: operational EBITDA 16.5% (our 17.0%), reported PAT 3% below us after an ₹88 cr notional FX loss. We raise FY27-29E EPS by ${epsChg.join('/')}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: HOLD (was SELL).`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+63.5% YoY, +20.2% QoQ) against our ₹${n0(est.rev)} cr: the base business (products, exports, services) is converting the backlog faster than we modelled. HVDC is the laggard: only ~5% of Khavda-Nagpur and ~10% of Bhadla-Fatehpur value recognised so far.`,
    `Margin is the weak spot. Operational EBITDA ₹${n0(act.opEbitda)} cr (16.5%, +60 bp YoY) was 50 bp below PL and 250 bp below Jefferies; gross margin fell ~420 bp YoY on mix (projects 34% of orders vs 19%) and raw materials. A ₹88 cr notional FX/commodity loss takes reported EBITDA to ₹406 cr (13.5%) and PAT to ₹${n0(act.pat)} cr (+20.5% YoY; ₹384 cr adjusted).`,
    'Orders ₹4,121 cr, ex-HVDC +85.9% YoY and +21.8% QoQ; exports +41%, services +77%; backlog a record ₹33,335 cr. Management warned the intake is not a run rate, but sees 4-5 HVDC tenders in 12-24 months.',
    `What changed: FY27E revenue +10% to ₹${n0(F.sales[0])} cr (base business +49%, HVDC trimmed), EBITDA margin cut 100 bp to ${r1(F.ebitda[0] / F.sales[0] * 100)}%. The 55x Sep-28E P/E is unchanged; the stock's ~11% results-day rally leaves little upside to our higher target.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that the backlog was there but that the price already discounted flawless execution and a fast margin climb. Q2 splits that thesis: execution on the base business is better than we assumed (revenue +66% in H1, book-to-bill still 1.4x), while margin and HVDC are slower. Net, earnings are higher than we modelled and the order pipeline (HVDC, 1,150kV AC, data centres, BESS, exports) has lengthened.',
    `Revenue: the old FY27E (+39%) left H2 growing only ~21% YoY after a +66% H1; we now assume H2 +46%, giving FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), with FY28-29E +${r1(F.salesGrowth[1])}% / +${r1(F.salesGrowth[2])}%. HVDC is cut by ₹100-300 cr a year, as recognition is still at 5-10% of project value; no new HVDC award is in our revenue before FY29.`,
    `Margin: we cut FY27E to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (Screener basis, including FX timing; H1 was 14.0%) and FY28-29E by 50 / 25 bp to ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%. Exports (300-400 bp richer) and services help, but projects are a larger share of orders and Chinese/Korean competition has not gone away. The FX/commodity line is volatile and can reverse; we do not forecast it.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (55x P/E on Sep-28E EPS, derived at initiation from the stock's own forward P/E since its earnings break in April 2024, paired with peers' moves) and roll nothing forward: six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(V.upside))}% below the 13-Nov-2026 close of ₹${n0(M.price.last)}: HOLD under the house rule (−5% to +15%). The stock rose ~11% on 13-Nov from ₹28,545 on 12-Nov. Our target sits below every broker target we found after the results (₹33,000-45,790): we stay below the street on margin.`,
    scen: [['Bear', SC.bear.tp, 'HVDC awards slip, GIS/transformer prices fall; margin stalls near 15%'], ['Base', V.tp, '55x Sep-28E'], ['Bull', SC.bull.tp, 'HVDC win every year, base orders +30%; margin ~20% by FY29E']],
  },
  risks: [
    'Upside: faster HVDC execution or a new HVDC/1,150kV award; export and service mix lifting margins sooner than we assume.',
    'Margin: product/project mix, raw-material inflation and Chinese/Korean price competition keep gross margin below FY26.',
    'HVDC execution: recognition at 5-10% of value 18-24 months into the contracts; delays push revenue out.',
    'FX/commodity timing losses (₹88 cr in Q2) make reported earnings volatile.',
    'Order intake is lumpy; management says the Q2 level is not a run rate. Capacity is tight until the 2027-28 expansions land.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results and press release, the earnings call (as summarised in broker notes of 13-Nov-2026), results-day news, and the 13-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`POWERINDIA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${epsChg}`);
