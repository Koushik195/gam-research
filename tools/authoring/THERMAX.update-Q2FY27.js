// THERMAX Q2FY27 results update (dated 6-Nov-2026: results were filed after market on 5-Nov-2026, investor
// presentation 18:15 IST; the call was held on 6-Nov-2026). Writes data/raw/THERMAX/research/updates/Q2FY27.json,
// read by public/update.html. New estimates/target/scenarios come from data/models/THERMAX.json; old estimates are
// the initiation's (history.json). Usage: node src/model.js THERMAX && node tools/authoring/THERMAX.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'THERMAX', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'THERMAX.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`THERMAX model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). thermaxglobal.com blocks automated access (Cloudflare), so the
// call transcript (filed 12-Nov) was not read; call points are from the call itself as summarised publicly.
const SRC = {
  ppt: { t: 'Thermax Q2 FY2026-27 investor presentation, filed with BSE/NSE 5-Nov-2026 (18:15 IST)', url: 'https://www.bseindia.com/corporates/ann.html?scrip=500411' },
  call: { t: 'Thermax Q2FY27 analyst call, 6-Nov-2026 (transcript on thermaxglobal.com; points as summarised by Quartr/Sovrenn, not verbatim)', url: 'https://quartr.com/events/thermax-limited-thermax-q2-26-27_F4Ma15f5' },
  dsij: { t: 'DSIJ, "Rs 14,250 crore order book ... stock crashes 18% after Q2 results", 6-Nov-2026 11:30 IST', url: 'https://insights.dsij.in/dsijarticledetail/rs-14250-crore-order-book-data-centre-cooling-and-green-energy-stock-crashes-18-after-q2-results-what-went-wrong' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = operating profit, excludes other income); daily close 6-Nov-2026', url: 'https://www.screener.in/company/THERMAX/consolidated/' },
};

// GAM's Q2 estimate = the initiation path (assumptions._marginWhy: "FY27E 8.4%: Q2-Q4 at ~9.7%"). Revenue: FY27E
// Rs12,170 cr less Q1 Rs2,303 cr = Rs9,867 cr for Q2-Q4, split on FY26's Q2-Q4 pattern (Q2 = 2,474 / 8,537 = 29.0%).
// EBITDA margin 9.7%; other income, interest and depreciation at Q1 levels (68 / 35 / 60); tax 29% (FY27E).
const est = { rev: (12170 - 2303) * 2474 / (2474 + 2635 + 3428) };
est.ebitda = est.rev * 0.097; est.oi = 68; est.pbt = est.ebitda + 68 - 35 - 60; est.pat = est.pbt * 0.71; est.eps = est.pat / 11.76;
const act = { rev: 2756, ebitda: 194, oi: 82, pbt: 169, pat: 113, eps: 9.61, ob: 3259 };
const q1 = { rev: 2303, ebitda: 69, oi: 68, pbt: 42, pat: 22, eps: 2.12, ob: 2809 };
const yq = { rev: 2474, ebitda: 172, oi: 85, pbt: 174, pat: 119, eps: 10.04, ob: 3551 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0', note: 'After a ₹15 cr impairment in Green Solutions' },
    { k: 'PAT, owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated (Screener basis). GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue of ₹9,867 cr (FY27E ₹12,170 cr less Q1) split on FY26's Q2-Q4 pattern (Q2 29%), EBITDA margin 9.7% (initiation: "Q2-Q4 at ~9.7%"), other income, interest and depreciation at Q1 levels, tax 29%. No pre-results consensus figure was found in public sources. Order booking ₹${n0(act.ob)} cr (−8% YoY, +16% QoQ); order balance ₹14,250 cr (+16% YoY).`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  // The page's fixed headers read "Industry vertical" / "Geography" and "QoQ CC / YoY CC"; Thermax has no CC basis,
  // so the tables carry segment revenue and segment order booking growth in rupees (explained in the first KPI row).
  verticals: [['Industrial Products rev. (₹1,304 cr)', 23, 10], ['Industrial Infra rev. (₹1,006 cr)', 24, 14], ['Green Solutions rev. (₹288 cr)', 17, 10], ['Chemicals rev. (₹226 cr)', -1, 18]],
  geos: [['Industrial Products orders (₹1,237 cr)', -11, -23], ['Industrial Infra orders (₹1,523 cr)', 76, 5], ['Green Solutions orders (₹279 cr)', -27, -9], ['Chemicals orders (₹220 cr)', 30, 10]],
  kpis: [
    ['Tables above', 'QoQ / YoY, ₹', '', 'Left: segment revenue; right: segment order booking. Growth in rupees (no constant-currency basis)'],
    ['Order balance (₹ cr)', '14,250', '14,018', '+16% YoY; ~1.2x FY27E revenue'],
    ['Industrial Products PBIT margin (%)', '6.0', '6.2', 'Q2FY26 9.8%: product mix, steel and freight costs; ~₹300 cr of orders deferred to Q3'],
    ['Industrial Infra PBIT margin (%)', '5.6', '(8.4)', 'Q2FY26 (0.1)%: higher revenue and PSI income; two captive-power orders booked'],
    ['Chemicals PBIT margin (%)', '6.5', '10.9', 'Q2FY26 9.8%: input costs and mix'],
    ['Green Solutions PBT (₹ cr)', '(25)', '(20)', '₹15 cr impairment on one hybrid renewable-energy project'],
    ['H1FY27 PBT (₹ cr)', '211', '', 'H1FY26 ₹385 cr; H1 revenue ₹5,059 cr (+9%)'],
    ['Cash and investments (₹ cr)', '3,260', '', '+20% YoY'],
    ['Effective tax rate (%)', '33', '48', 'Subsidiary losses earn no tax credit'],
  ],
  src: [SRC.ppt, SRC.call],
};

// No verbatim transcript could be read (company site blocks automated access); these are management's call points
// as summarised publicly, attributed to management, not to named speakers.
const quotes = [
  ['Management, Q2FY27 call (paraphrase)', 'H2FY27 revenue is expected at "Rs 7,000 crore plus", with profitability significantly better than in H1; delivery depends on supply chains and geopolitics.', 'call'],
  ['Management, Q2FY27 call (paraphrase)', 'Industrial Products profitability for FY27 should be "much more than 7%"; the aspiration remains 9-10%, helped by deferred higher-margin shipments and better utilisation.', 'call'],
  ['Management, Q2FY27 call (paraphrase)', 'Steel (plates, pipes, seamless tubes) rose 10-15% in the quarter; copper and aluminium also rose. Margins should sustain at high single digits as legacy FGD and HRRL projects complete.', 'call'],
  ['Management, Q2FY27 call (paraphrase)', 'Order inflow should grow single-digit to mid-teens over the next three to four quarters; double-digit growth needs large projects.', 'call'],
  ['Management, Q2FY27 call (paraphrase)', 'FEPL losses may continue at H1 levels in H2; a growth partner for FEPL is expected by Q1 of next year. Bio-CNG ordering is expected from Q4 after higher government prices.', 'call'],
  ['Management, Q2FY27 call (paraphrase)', 'The US data-centre pipeline is growing and projects are getting bigger, but timing has slipped on local environmental clearances.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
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
    ['Revenue growth (%)', [12.96, 15.74, 13.88], A0.revenueGrowth],
    ['EBITDA margin (%)', [8.4, 9.9, 10.3], A0.ebitdaMargin],
    ['Tax rate (%)', [29, 27.5, 27], A0.taxRate],
  ],
};
const epsChg = ne.map((v, i) => Math.round((v / oe[i] - 1) * 100));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'THERMAX', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Another margin miss: input costs hit Industrial Products. EPS cut ' + (-epsChg[2]) + '-' + (-epsChg[0]) + '%, target to ₹' + n0(V.tp) + '; the 17% fall leaves BUY',
  verdict: `A miss: revenue 4% and EBITDA 30% below our path on a 7.0% margin. We cut FY27-29E EPS by ${-epsChg[2]}-${-epsChg[0]}% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; after a 17% fall to ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11% YoY, +20% QoQ), 4% below our ₹${n0(est.rev)} cr. EBITDA ₹${n0(act.ebitda)} cr at ${r1(mg(act))}% (our ${r1(mg(est))}%, Q2FY26 ${r1(mg(yq))}%); PAT ₹${n0(act.pat)} cr (−5% YoY) against our ₹${n0(est.pat)} cr. H1 PAT ₹135 cr is half of H1FY26.`,
    'The miss is in Industrial Products, the margin engine: PBIT margin 6.0% (9.8% a year ago) on mix and 10-15% higher steel and freight costs. Chemicals fell to 6.5%, and Green Solutions lost ₹25 cr after a ₹15 cr impairment on a hybrid renewable-energy project. Industrial Infra was the bright spot (5.6% vs a loss).',
    'Orders ₹3,259 cr (−8% YoY): Industrial Products −23% as ~₹300 cr of large orders slipped to Q3, Infra +5% on two captive-power plants. Order balance ₹14,250 cr (+16%). Management guides H2 revenue "₹7,000 cr plus" and inflow growth of single digits to mid-teens.',
    `What changed: FY27E EBITDA margin to ${r1(F.ebitda[0] / F.sales[0] * 100)}% (8.4%) and FY28-29E to ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% (9.9% / 10.3%); revenue broadly unchanged for FY27E. The 50x Sep-28E P/E is unchanged. The stock fell 17% on 6-Nov (₹3,320 to ₹2,746), now ~${Math.round(M.price.last / pe.metric)}x our Sep-28E EPS.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation BUY rested on three points: a large, diversified order book, legacy loss-making projects ending in FY27, and a margin climb towards ~10% in FY28. Q2 did not damage the first two: the book is ₹14,250 cr (+16%), Infra turned profitable, and management repeats that FGD and HRRL finish this year. It damaged the third. Input costs hit the products business, which carries the group\'s best margins, and the backlog executes at contracted prices.',
    `Margins: H1 EBITDA margin was 5.2%. We assume H2 at ~9.6% (Q3/Q4FY26: 9.7% / 10.9%), giving ${r1(F.ebitda[0] / F.sales[0] * 100)}% for FY27E, and ${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}% for FY28-29E: 40 and 30 bp below the initiation. Thermax has again missed its own margin commentary, so we stay below management's 9-10% Industrial Products aspiration. Tax for FY27E goes to 31% (29%) as FEPL and Bio-CNG losses earn no credit.`,
    `Revenue: H1 ₹5,059 cr plus the "₹7,000 cr plus" H2 guide gives FY27E ₹${n0(F.sales[0])} cr (was ₹12,170 cr). Inflow guidance (single digits to mid-teens) is softer than the 15-16% revenue growth we had for FY28E, so we trim FY28-29E growth to ${A0.revenueGrowth[1]}% / ${A0.revenueGrowth[2]}%. Upside: the ₹300 cr of deferred product orders, US data-centre cooling and a FEPL partner (not modelled).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (50x P/E on Sep-28E EPS, derived at initiation from Thermax's own forward-P/E history and the peers' move; the street values Thermax the same way) and roll nothing forward: five weeks on, the quarter changes earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell 17% on 6-Nov from ₹3,320 and is ~47% below its 52-week high. The DCF (₹${n0(dcf.value)}) is far below the price and the target: the market and our multiple both price a long run of growth that the cash flows do not yet show.`,
    scen: [['Bear', SC.bear.tp, '36x: more legacy/FEPL losses, commodity squeeze, margin stuck ~8.5%'], ['Base', V.tp, '50x Sep-28E'], ['Bull', SC.bull.tp, '58.5x: deferred orders land, data-centre cooling scales, margin to ~11.5%']],
  },
  risks: [
    'Margins: steel and freight costs stay high while the backlog executes at contracted prices; Thermax has missed its margin commentary repeatedly.',
    'Green Solutions: further impairments on renewable projects, FEPL losses, and no partner for FEPL; Bio-CNG ordering does not revive.',
    'Ordering: large product orders slip beyond Q3; Middle East conflict delays export and domestic industrial capex.',
    'Execution of the H2 guide (₹7,000 cr plus) depends on supply chains; a miss would push FY27E lower again.',
    'Valuation: at 50x the target needs the margin recovery; the DCF is well below the price.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor presentation, the 6-Nov-2026 analyst call (as summarised publicly; the transcript was filed on the company site later), results-day news, and the 6-Nov closing price (Screener.in daily series). Post-results broker notes (from 7-Nov) are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`THERMAX Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg}`);
