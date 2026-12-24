// Jubilant FoodWorks Q2FY27 results update (dated 9-Nov-2026, the first full trading session after the 6-Nov-2026 results;
// Sunday 8-Nov was the one-hour Diwali Muhurat session). Writes data/raw/JUBLFOOD/research/updates/Q2FY27.json, read by
// public/update.html. New estimates/target come from data/models/JUBLFOOD.json; old estimates from history.json (initiation).
// Usage: node src/model.js JUBLFOOD && node tools/authoring/JUBLFOOD.update-Q2FY27.js && node src/model.js JUBLFOOD
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JUBLFOOD', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JUBLFOOD.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`JUBLFOOD model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const init = H.events.find(e => e.type === 'initiation');
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 9-Nov-2026 close). The company's results PDFs were not fetched (BSE/company site); the
// filing's figures are taken from Screener's quarterly table and results-day write-ups that cite the BSE filing.
const SRC = {
  bu: { t: 'JFL Q2FY27 business update (provisional), 8-Oct-2026, as reported by Restaurant India (8-Oct-2026)', url: 'https://www.restaurantindia.in/news/jubilant-foodworks-q2-revenue-rises-119-percent-to-rs-26087-crore.n17414' },
  res: { t: 'JFL Q2FY27 results (BSE filing, 6-Nov-2026), as summarised by Cofacto/CompoundingAI (6-Nov-2026)', url: 'https://compoundingai.in/market-news/jublfood-q2-fy27-results-analysis' },
  call: { t: 'JFL Q2FY27 earnings call, 6-Nov-2026 (summary by Cofacto/CompoundingAI; transcript filed later)', url: 'https://compoundingai.in/market-news/jublfood-q2-fy27-earnings-call' },
  bt: { t: 'Business Today, 9-Nov-2026: CLSA cuts target to ₹550 (Outperform); stock falls ~5%', url: 'https://www.businesstoday.in/markets/stocks/story/jubilant-foodworks-clsa-cuts-target-price-after-q2-results-stock-tanks-5-566518-2026-11-09' },
  scr: { t: 'Screener.in quarterly results and schedules (consolidated; profit after minorities = "Profit for EPS")', url: 'https://www.screener.in/company/JUBLFOOD/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E path applied to the same quarter of FY26 (restated for Dunkin'):
// India (standalone) Q2FY26 ₹1,689.8 cr x (1 + 10.7%), International ₹640.7 cr x (1 + 22%); EBITDA margins 20.2% / 18.8%;
// D&A ₹1,070 cr, finance cost ₹480 cr and other income ₹85 cr per year divided by four; 31% tax incl. minorities.
const q2fy26 = { rev: 2607.9 / 1.119, ind: 1885.8 / 1.116 }; q2fy26.intl = q2fy26.rev - q2fy26.ind;
q2fy26.ebitda = q2fy26.rev * 0.2051; q2fy26.indE = q2fy26.ind * 0.196;
const est = { ind: q2fy26.ind * 1.107, intl: q2fy26.intl * 1.22 };
est.rev = est.ind + est.intl; est.indE = est.ind * 0.202; est.intlE = est.intl * 0.188; est.ebitda = est.indE + est.intlE;
est.pat = (est.ebitda - 1070 / 4 - 480 / 4 + 85 / 4) * 0.69; est.eps = est.pat / sh;
const act = { rev: 2607.9, ind: 1885.8, ebitda: 2607.9 * 0.1968, indE: 1885.8 * 0.1976, patx: 110, pat: 108, eps: 1.64 };
act.intl = act.rev - act.ind; act.intlE = act.ebitda - act.indE;
const q1 = { rev: 2569.7, ind: 1848.9, intl: 720.8, ebitda: 503.9, indE: 359.7, intlE: 144.2, patx: 100, pat: 97, eps: 1.47 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  India (standalone)', a: act.ind, e: est.ind, c: null, y: q2fy26.ind, q: q1.ind, f: 'n0' },
    { k: '  International', a: act.intl, e: est.intl, c: null, y: q2fy26.intl, q: q1.intl, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.ebitda / act.rev * 100, e: est.ebitda / est.rev * 100, c: null, y: 20.51, q: q1.ebitda / q1.rev * 100, f: 'pct', bp: true },
    { k: '  India margin (%)', a: 19.76, e: 20.2, c: 19.37, y: 19.6, q: q1.indE / q1.ind * 100, f: 'pct', bp: true, note: 'Consensus implied by CLSA: standalone margin 39 bp above it' },
    { k: '  International margin (%)', a: act.intlE / act.intl * 100, e: 18.8, c: null, y: null, q: q1.intlE / q1.intl * 100, f: 'pct', bp: true },
    { k: 'PAT before exceptionals (₹ cr)', a: act.patx, e: est.pat, c: null, y: 105, q: q1.patx, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: 186, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: 2.82, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated, continuing operations (Dunkin\' discontinued); PAT after minorities. GAM est. = the initiation\'s FY27E path on Q2FY26 (India +10.7%, International +22%; EBITDA margins 20.2% / 18.8%; a quarter of FY27E D&A, finance cost and other income; 31% tax incl. minorities). Q2FY26 restated from the reported growth rates (revenue +11.9%, standalone +11.6%, consolidated margin -83 bp); Q2FY26 reported PAT included the ₹85 cr Russia sale gain. No published revenue/PAT consensus was found.',
  src: [SRC.res, SRC.bu, SRC.scr, SRC.bt],
};

// The page's operating table has fixed headers ("Industry vertical / Geography", "QoQ CC / YoY CC"); here the rows are
// reported growth rates (no constant-currency split exists for JFL), labelled in the row names.
const ops = {
  verticals: [['Domino\'s India revenue (₹1,792 cr)', null, 9.2], ['Domino\'s India orders', null, 6.3], ['Domino\'s India LFL', null, 4.1], ['Delivery revenue', null, 11.3], ['Dine-in and takeaway revenue', null, 2.4], ['Popeyes revenue (₹75.9 cr)', null, 121.9], ['Popeyes LFL', null, 53.0]],
  geos: [['India (standalone revenue)', r1((act.ind / q1.ind - 1) * 100), 11.6], ['International (sales outside India)', r1((act.intl / q1.intl - 1) * 100), r1((act.intl / q2fy26.intl - 1) * 100)], ['Domino\'s Eurasia LFL (after Ind AS 29)', null, -2.1], ['Consolidated revenue', r1((act.rev / q1.rev - 1) * 100), 11.9]],
  kpis: [
    ['Domino\'s India LFL (%)', '4.1', '2.5', 'Q4FY26 0.2%, Q2FY26 9.1%: still well below last year\'s run-rate'],
    ['Stores, group (no.)', '3,820', '3,712', '+108 net in the quarter'],
    ['Domino\'s India stores', '2,601', '2,513', '+88; 1,000 India openings over FY26-28 "on track"'],
    ['Popeyes stores', '99', '–', 'Mgmt: ~250 sites targeted, 150 more locations identified'],
    ['Domino\'s Eurasia stores', '798', '795', '+3'],
    ['Standalone gross margin (%)', '75.5', '–', '+110 bp YoY (pricing ~150-200 bp)'],
    ['Standalone EBITDA margin (%)', '19.8', '19.5', '+16 bp YoY despite ~200 bp of cost inflation'],
    ['Borrowings (₹ cr)', '1,651', '1,745 (Mar-26)', 'Debt cut while funding ₹485 cr of H1 capex'],
    ['Growth tables above', '', '', 'Reported growth (%), not constant currency: read "QoQ CC / YoY CC" as QoQ / YoY'],
  ],
  src: [SRC.res, SRC.bu, SRC.bt],
};

const quotes = [
  ['Management (CEO Sameer Khetarpal), per call summary', 'Q3 seems to be on track against our internal plans; full-year LFL is planned at 5-7% on a two-year cumulative basis.', 'call'],
  ['Management, per call summary', 'Domino\'s absorbed about 140 bp of a sudden ~200 bp cost hit (dairy, LPG, wages, oil); about 60 bp remained unabsorbed.', 'call'],
  ['Management, per call summary', 'We are very confident that the ~100 bp reduction in the emerging-brands drag will hold; it is ahead of plan.', 'call'],
  ['Management, per call summary', 'On Domino\'s-Popeyes co-location, the jury is still out.', 'call'],
  ['Management, per call summary', 'The negative Turkey LFL is an accounting effect of Ind AS 29: orders and transactions per store are growing and franchisees are profitable.', 'call'],
  ['CLSA (Outperform, TP ₹550 from ₹554)', 'Retained 5-7% FY27 LFL guidance implies acceleration in H2; EPS cut ~3% on higher depreciation and finance costs.', 'bt'],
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
    ['India revenue growth (%)', [10.7, 11.7, 11.6], [10.7, 11.7, 11.6]],
    ['International revenue growth (%)', [22, 15, 13], [18, 14, 12]],
    ['India EBITDA margin (%)', [20.2, 20.8, 21.3], [19.9, 20.5, 21.0]],
    ['International EBITDA margin (%)', [18.8, 19.0, 19.2], [19.3, 19.2, 19.3]],
  ],
};

const P = V.sotp.parts, ind = P[0], intl = P[1], mino = P[2], nc = P[3];
const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'JUBLFOOD', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India steady, Turkey soft: LFL recovers to 4.1% and margins hold. Estimates cut 4-6%, BUY retained',
  verdict: `India in line, International light. We cut FY27-29E EPS by 4-6% and the target by ${Math.round((1 - V.tp / prev.tp) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.9% YoY, +1.5% QoQ), 2% below our path, all of it International: sales outside India were flat QoQ at ~₹${n0(act.intl)} cr (Domino's Eurasia LFL -2.1% after Ind AS 29). India (standalone) ₹${n0(act.ind)} cr, +11.6%, in line.`,
    'Domino\'s India LFL recovered to 4.1% (Q1 2.5%, Q4FY26 0.2%) on delivery (+11.3%); dine-in and takeaway only +2.4%. Orders +6.3%; 88 net new Domino\'s and 99 Popeyes stores (Popeyes revenue +122%, LFL 53%).',
    `EBITDA ₹${n0(act.ebitda)} cr, margin 19.7% (our 19.8%): standalone 19.8% (+16 bp YoY, ~39 bp above consensus per CLSA) after absorbing ~140 bp of a ~200 bp cost hit. PAT before exceptionals ₹110 cr, in line with our ₹${n0(est.pat)} cr; reported ₹108 cr (-42% YoY on last year's ₹85 cr Russia gain).`,
    'What changed: we cut International growth to 18% for FY27E (from 22%) and India margins by 30 bp a year (inflation, the ₹119 My Meal value push). The EV/EBITDA multiple (17x Sep-28E) is unchanged; the stock fell ~5% on 9-Nov.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that Domino\'s India is past the bottom: LFL rose for a second quarter (0.2% to 2.5% to 4.1%), order growth is back above 6% and the store machine (88 net adds) is intact. The miss is in Turkey, where nominal growth no longer outruns lira depreciation; DP Eurasia is ~28% of revenue, so it now sets the pace of consolidated growth.',
    'Margins held, but by effort. Management absorbed most of a fresh ~200 bp cost shock through pricing (150-200 bp, ML-calibrated) and productivity, and a 60 bp hole remains while the ₹119 My Meal offer and dine-in weakness pull the other way. The 200 bp margin goal has no date. We now model a standalone margin of 19.9% / 20.5% / 21.0% (was 20.2% / 20.8% / 21.3%).',
    `India revenue is unchanged (H1 +10.4% vs our 10.7% FY27E; H2 needs LFL near the 5-7% guide, helped by the festive windows). International: H1 +19%; we model +18% / +14% / +12% and raise the FY27E margin to 19.3% (H1 19.7%). Net: FY27E EPS ₹${ne[0].toFixed(1)} (was ₹${oe[0].toFixed(1)}), FY28E ₹${ne[1].toFixed(1)} (₹${oe[1].toFixed(1)}).`,
  ],
  valuation: {
    rows: [
      ['India EBITDA (primary, SOTP)', `${ind.mult}x Sep-28E EBITDA ₹${n0(ind.metric)} cr`, Math.round(ind.perShare)],
      ['International EBITDA (SOTP)', `${intl.mult}x Sep-28E EBITDA ₹${n0(intl.metric)} cr`, Math.round(intl.perShare)],
      ['Less: net debt incl. leases, minorities', `Sep-28E net debt ₹${n0(-nc.value)} cr; minorities ₹${n0(-mino.value)} cr`, Math.round(nc.perShare + mino.perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (one group EV/EBITDA of 17x on Sep-28E post-Ind AS EBITDA, derived at initiation from JFL's own forward EV/EBITDA history and the QSR peers' de-rating): the quarter changes the earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 9-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell ~5% on 9-Nov from ₹451 (8-Nov Muhurat close). CLSA, the only post-results broker target we found, is at ₹550.`,
    scen: [['Bear', SC.bear.tp, '15x: LFL stays at 2-4%, Turkey de-rates, margins flat'], ['Base', V.tp, '17x Sep-28E EBITDA'], ['Bull', SC.bull.tp, '23.5x: LFL 5-7%, Popeyes profitable, +200 bp margin by FY28']],
  },
  risks: [
    'LFL fails to reach the 5-7% guide in H2 (Q3 festive windows can swing it 100-200 bp); dine-in stays weak.',
    'Cost inflation (dairy, chicken, LPG, wages, oil) outruns pricing; value offers (₹119 My Meal, ₹99 minimum order) dilute margins.',
    'Turkey: high inflation and lira depreciation; Ind AS 29 makes reported growth and margins volatile.',
    'Aggregator competition and quick-commerce food; rent and store-cannibalisation as the network grows ~10% a year.',
    'Popeyes and Hong\'s: unit economics still immature (rental disadvantage); co-location not yet proven.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 8-Oct-2026 business update, the 6-Nov-2026 results and earnings call, results-day news (9-Nov-2026), and the 9-Nov-2026 closing price (Screener.in daily series, NSE).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JUBLFOOD Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${Math.round(act.ebitda)}/${act.patx}`);
