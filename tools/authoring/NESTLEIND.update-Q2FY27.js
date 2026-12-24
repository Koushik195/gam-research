// Nestlé India Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 board meeting).
// Writes data/raw/NESTLEIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/NESTLEIND.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js NESTLEIND && node tools/authoring/NESTLEIND.update-Q2FY27.js && node src/model.js NESTLEIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NESTLEIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NESTLEIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`NESTLEIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Oct-2026). Nestlé India holds no quarterly earnings call (its last analyst
// meet was Aug-2026), so management commentary is the CMD's press release filed with the results.
const SRC = {
  pr: { t: 'Nestlé India, outcome of board meeting: unaudited results (standalone and consolidated) and press release, 15-Oct-2026 (BSE filing)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5531c097-ff73-4ad8-9850-eb15960918fe.pdf' },
  scr: { t: 'Screener.in quarterly results and Sep-2026 balance sheet (consolidated; operating profit after the associate\'s loss)', url: 'https://www.screener.in/company/NESTLEIND/consolidated/' },
  hsie: { t: 'HDFC Securities Q2 preview (revenue +21%, EBITDA +30%, adjusted PAT +37% YoY), as reported by Kotak Neo, 13-Oct-2026', url: 'https://www.kotakneo.com/news/market-news/nestle-india-q2-fy-2026-27-results/' },
  pl: { t: 'PL Capital, Nestlé India Q2FY27 result update, 15-Oct-2026 (Accumulate, TP ₹1,526)', url: 'https://www.plindia.com/pl-research/nestle-india-nest-in-q2fy27-result-update-strong-volume-growth-continues-super-el-nino-a-key-risk-accumulate/' },
  brk: { t: 'Post-results broker notes, 15-16 Oct-2026: Motilal Oswal Neutral ₹1,350; Deven Choksey Accumulate ₹1,386; JM Financial Add ₹1,450; Axis Direct Buy ₹1,470; ICICI Direct Buy ₹1,600; BOB Capital Buy ₹1,755 (DSIJ report summaries)', url: 'https://www.dsij.in/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E revenue (₹26,719 cr, +15.4%) less Q1 actual (₹6,378 cr) leaves
// +12.6% for Q2-Q4 on the FY26 base; with growth slowing as the GST-cut base arrives (initiation _revenueWhy) that is
// ~+17% / +12.5% / +9% in Q2 / Q3 / Q4. Q2 = Q2FY26 revenue x 1.17; EBITDA margin = FY27E 23.6% (Screener basis);
// other income ₹20 cr, finance cost ₹41 cr, depreciation ₹196 cr (one quarter of FY27E), tax 26.3%, 192.83 cr shares.
const est = { rev: 5643.6 * 1.17 };
est.ebitda = est.rev * 0.236; est.pat = (est.ebitda + 20 - 41 - 196) * (1 - 0.263); est.eps = est.pat / 192.83;
// Consolidated actuals (₹ cr). EBITDA on Screener's basis = company EBITDA less share of associate's loss.
const act = { rev: 6788.34, ebitda: 1615.48 - 17.16, pat: 1009.61, eps: 5.24, gm: 56.9 };
const q1 = { rev: 6378.18, ebitda: 1538.13 - 16.44, pat: 958.68, eps: 4.97, gm: 57.1 };
const q2fy26 = { rev: 5643.61, ebitda: 1232.74 - 10.03, pat: 743.17, eps: 3.86, gm: 54.5 };
const cons = { rev: q2fy26.rev * 1.21, pat: q2fy26.pat * 1.37 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated (company plus its 49% associate). EBITDA on Screener\'s basis, after the associate\'s loss (₹17 cr); company-basis EBITDA ₹1,615 cr, 23.8%. GAM est. = the quarterly path implied by the initiation (Q2 revenue +17% YoY, margin 23.6%). Consensus = HDFC Securities preview growth rates (revenue +21%, adjusted PAT +37%) applied to the Q2FY26 base. Gross margin = 1 − cost of materials (incl. purchases and inventory change) / sale of products. PAT includes a ₹3.7 cr exceptional charge.',
  src: [SRC.pr, SRC.scr, SRC.hsie],
};

// Revenue and cost lines (standalone = consolidated at the operating level). Reported growth, not constant currency.
const ops = {
  verticals: [['Domestic sales (reported, not CC)', 7.3, 20.4], ['Export sales', -7.9, 22.0], ['Sale of products', 6.6, 20.5], ['Other operating revenue', -58.6, -53.9], ['Revenue from operations', 6.4, 20.3]],
  geos: [['Cost of materials (cost lines, reported)', 7.2, 14.0], ['Employee cost', -0.3, 5.8], ['Other expenses (incl. A&P)', 8.9, 28.4], ['EBITDA (company basis)', 5.0, 31.1], ['PAT (consolidated)', 5.3, 35.9]],
  kpis: [
    ['Volume growth', 'Double digit', '~18-19% (brokers)', 'Double-digit and volume-led in every product group; no figure disclosed'],
    ['Gross margin (%)', '56.9', '57.1', 'Materials 43.1% of sales vs 45.5% a year ago: coffee deflation still in the numbers'],
    ['Advertising & marketing growth YoY (%)', '+46', '+40', 'Other expenses 24.7% of revenue (Q1 24.2%)'],
    ['EBITDA margin, company basis (%)', '23.8', '24.1', '+200 bp YoY (21.8%); Screener basis 23.5%'],
    ['Share of associate\'s loss (₹ cr)', '17.2', '16.4', 'Dr. Reddy\'s and Nestlé Health Science (49%)'],
    ['H1FY27 revenue (₹ cr) / growth', '13,166 / +22.6%', '–', 'Our initiation FY27E: +15.4%'],
    ['Cash and equivalents, Sep-26 (₹ cr)', '1,726', '1,321 (Mar-26)', 'Screener; lease liabilities ₹439 cr'],
    ['Exports, new markets', 'Canada, West Africa', '–', 'Maggi Masala-ae-Magic in Canada; Nescafé Sunrise in five West African markets'],
  ],
  src: [SRC.pr, SRC.scr],
};

const MT = 'Manish Tiwary, Chairman & MD';
const quotes = [
  [MT, 'The quarter saw a continuation of strong and broad-based growth across all product groups, with total sales reaching INR 6,782.2 crore, with a growth of 20.5%, that was driven by robust, double-digit volume growth.'],
  [MT, 'We continued to focus on efficiencies across our operations while significantly increasing investments behind our brands, with advertising and marketing spends up by 46%.'],
  [MT, 'Rising inflation, particularly food inflation, is a reality. We remain focused on navigating these external challenges through continuous innovation and renovation, sustained investments behind our brands, and an intensified focus on productivity and operational efficiencies to mitigate commodity cost pressures.'],
  ['Press release, commodity outlook', 'Coffee and wheat are expected to remain range-bound, while sugar and edible oils have stabilized at elevated levels. Cocoa remains volatile due to weather-driven crop concerns in key origins.'],
  ['Press release, business comments', 'General Trade delivered robust, double-digit growth across town classes, led by strong momentum in rural markets.'],
].map(([who, text]) => ({ who, text, src: SRC.pr.t }));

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
    ['Revenue growth (%)', [15.4, 10.5, 9.9], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 23154.6) - 1) * 100))],
    ['Confectionery growth (%)', [22, 14, 12.5], [24, 14, 12.5]],
    ['EBITDA margin, Screener basis (%)', [23.6, 23.8, 24.0], [23.6, 23.6, 23.9]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = r1(V.upside);
const out = {
  symbol: 'NESTLEIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Volumes strong, margin held while A&P jumps 46%; growth priced in. FY27E raised ~1%, SELL retained',
  verdict: `A beat on revenue (+3% vs our path), in line on margin. We raise FY27E EPS by ${r1((ne[0] / oe[0] - 1) * 100)}% but trim FY28-29E margins for food inflation; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+20.3% YoY, +6.4% QoQ), 3% above our implied ~+17% and in line with the street (HDFC Securities +21%). Growth was double-digit and volume-led in every product group; domestic +20.4%, exports +22%; rural general trade and quick commerce led.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Screener basis; company 23.8%, +200 bp YoY) vs our 23.6%: gross margin 56.9% (+240 bp YoY on coffee deflation) funded a 46% rise in advertising. PAT ₹${n0(act.pat)} cr (+36% YoY), 2% above our path.`,
    'Management\'s tone turned to costs: "food inflation is a reality"; sugar and edible oils at elevated levels, cocoa volatile, milk seasonally firm. The Q3-Q4 base is tough (GST cut: Q3FY26 +18.5%, Q4FY26 +23.4%).',
    `What changed: FY27E revenue +1.0% (H1 +22.6%); FY28E margin −20 bp and FY29E −10 bp. EPS FY27E/28E/29E ₹${ne.map(v => v.toFixed(1)).join(' / ')}. Same 46.5x Sep-28E P/E; the stock at ~${Math.round(M.price.last / ne[1])}x FY28E still discounts more than our numbers.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms the volume recovery we described at initiation: a second quarter of ~20% growth, every product group volume-led, and Confectionery (KitKat share gains) and Beverages (Nescafé reach and premiumisation) still the engines. We had expected Q2 to start the deceleration; it did not, so FY27E revenue rises to ₹' + n0(F.sales[0]) + ' cr (+' + r1(F.sales[0] / 23154.6 * 100 - 100) + '%).',
    'Margins are the question for H2 and FY28. Q2\'s margin held only because coffee deflation offset a 46% rise in advertising; as coffee laps and milk, sugar, edible oils and cocoa stay firm (El Niño risk, which PL Capital flags), we do not see room for the margin expansion we had pencilled in for FY28E. We hold FY27E at 23.6% and cut FY28E to 23.6% (was 23.8%) and FY29E to 23.9% (was 24.0%).',
    'Net: FY27E EPS rises ~1%, FY28-29E barely move, and the target edges up to ₹' + n0(V.tp) + '. The stock fell ~5% in the results week (₹1,333 on 9-Oct to ₹1,266 on 16-Oct) but still trades well above our P/E-based value. The street is far more constructive (post-results targets ₹1,350-1,755); the gap is the multiple: brokers pay 50-69x forward EPS, we pay 46.5x after the FMCG sector de-rating.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27E plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (46.5x P/E on Sep-28E EPS: Nestlé's rebuilt five-year median forward P/E of 64.9x times the FMCG sector factor of 0.717) and roll nothing forward: sixteen days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 16-Oct-2026 close of ₹${n0(M.price.last)} (Screener). Our target sits below every post-results broker target (₹1,350-1,755).`,
    scen: [['Bear', SC.bear.tp, '42x: growth back to 3-8% after the GST base, El Niño lifts costs, margin −150 bp'], ['Base', V.tp, '46.5x Sep-28E'], ['Bull', SC.bull.tp, '52x: near double-digit volumes persist, margin ~25%']],
  },
  risks: [
    'Upside: volume growth stays near 15-20% into FY28 (rural reach, quick commerce, KitKat capacity) and the market keeps paying 60x+ for it.',
    'Upside: commodity deflation (coffee, milk) extends and holds margins near 25% despite brand spend.',
    'Downside: food inflation (milk, sugar, edible oils, cocoa) and El Niño compress gross margin as coffee deflation laps.',
    'Downside: the GST-cut base from Q3FY27 slows reported growth to single digits; advertising stays elevated.',
    'Regulatory and food-safety events (the 2015 Maggi episode), and royalty changes to the parent.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and press release (BSE), results-day broker notes and the HDFC Securities preview, and the 16-Oct closing price (Screener.in weekly series). Nestlé India held no earnings call for the quarter.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NESTLEIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
