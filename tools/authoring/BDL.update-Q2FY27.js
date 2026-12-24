// BDL Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 results; the board met
// 11:30-13:30 IST and the results were public in market hours). Writes data/raw/BDL/research/updates/Q2FY27.json.
// New estimates/target come from data/models/BDL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js BDL && node tools/authoring/BDL.update-Q2FY27.js && node src/model.js BDL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BDL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BDL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`BDL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 13-Nov-2026 close). BDL held no results call; its investor presentation (2-Dec-2026)
// and analyst meet (3-Dec-2026) came later and are noted in later-facts.json, not used here.
const SRC = {
  filing: { t: 'BDL unaudited standalone results for the quarter ended 30-Sep-2026 (board meeting 12-Nov-2026), as reported by Angel One (12-Nov-2026, 15:47 IST)', url: 'https://www.angelone.in/news/stocks/bharat-dynamics-share-price-falls-over-3-after-q2-fy27-earnings-results-total-income-up-44-5-yoy' },
  ipsu: { t: 'Indian PSU, "Bharat Dynamics\' Q2 profit falls 15%, revenue jumps 45%; management targets margin normalisation" (12-Nov-2026)', url: 'https://indianpsu.com/?p=42093' },
  imm: { t: 'Indian Masterminds, BDL Q2FY27 results (12-Nov-2026; board meeting 11:30-13:30 IST)', url: 'https://indianmasterminds.com/news/bharat-dynamics-q2-fy27-results-net-profit-revenue-growth-249825/' },
  mosl: { t: 'Motilal Oswal Q2FY27 defence preview, via Business Today (5-Oct-2026)', url: 'https://www.businesstoday.in/markets/stocks/story/hal-bel-bdl-zen-astra-microwave-q2-results-preview-target-prices-top-defence-pick-559432-2026-10-05' },
  torp: { t: 'Business Today: BDL wins Rs 1,307 cr Indian Navy heavyweight torpedo order (15-Oct-2026)', url: 'https://www.businesstoday.in/markets/stocks/story/bharat-dynamics-wins-order-worth-rs-1307-crore-from-indian-navy-561843-2026-10-15' },
  scr: { t: 'Screener.in quarterly results and cost schedule (standalone; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/BDL/' },
};

// GAM's Q2 estimate = the path in the initiation: FY27E revenue Rs 4,500 cr with ~Rs 3,500 cr in H2 (catalyst table,
// "held inventory clears in H2") and Q1 Rs 572 cr, leaving ~Rs 428 cr for Q2; EBITDA margin at the FY27E 14.5%;
// other income at Q1's Rs 103 cr, depreciation Rs 20 cr, interest Rs 1 cr, tax 25.5%; EPS on 36.62 cr shares.
const est = { rev: 4500 - 572 - 3500 };
est.ebitda = est.rev * 0.145; est.pat = (est.ebitda + 103 - 20 - 1) * (1 - 0.255); est.eps = est.pat / sh;
const act = { rev: 1664.1, ebitda: 101, oi: 167, pbt: 246, pat: 183.5, eps: 5.01 };
const q1 = { rev: 572, ebitda: 83, oi: 103, pbt: 166, pat: 118.8, eps: 3.24 };
const q2fy26 = { rev: 1147, ebitda: 187, oi: 121, pbt: 288, pat: 215.9, eps: 5.89 };
const cons = { rev: q2fy26.rev * 0.81, mg: 15.0 };
cons.ebitda = cons.rev * cons.mg / 100;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0', note: 'Consensus = MOSL preview (-19% YoY)' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.mg, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: 103, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.ebitda + 103 - 21, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E revenue ₹4,500 cr with ~₹3,500 cr in H2 and ₹572 cr in Q1 leaves ~₹${n0(est.rev)} cr for Q2; EBITDA margin 14.5% (FY27E); other income at Q1's ₹103 cr; tax 25.5%. Consensus = Motilal Oswal's preview (revenue -19% YoY, margin 15%); no PAT poll found. Standalone; BDL has no subsidiaries.`,
  src: [SRC.filing, SRC.ipsu, SRC.scr, SRC.mosl],
};

// Cost lines from Screener's % of sales schedule (rounded %, so ₹ cr are approximate).
const cost = (pct, rev) => pct / 100 * rev;
const lines = {
  mat: [cost(80, 1664), cost(48, 572), cost(57, 1147)],
  emp: [cost(8, 1664), cost(24, 572), cost(14, 1147)],
  oth: [cost(6, 1664), cost(13, 572), cost(13, 1147)],
};
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Revenue', g(act.rev, q1.rev), g(act.rev, q2fy26.rev)],
    ['Material and bought-out cost (approx.)', g(lines.mat[0], lines.mat[1]), g(lines.mat[0], lines.mat[2])],
    ['Employee cost (approx.)', g(lines.emp[0], lines.emp[1]), g(lines.emp[0], lines.emp[2])],
    ['Other expenses (approx.)', g(lines.oth[0], lines.oth[1]), g(lines.oth[0], lines.oth[2])],
    ['EBITDA', g(act.ebitda, q1.ebitda), g(act.ebitda, q2fy26.ebitda)],
    ['Other income', g(act.oi, q1.oi), g(act.oi, q2fy26.oi)],
    ['PAT', g(act.pat, q1.pat), g(act.pat, q2fy26.pat)],
  ],
  geos: [
    ['H1FY27 revenue (₹2,236 cr)', null, 60.3],
    ['H1FY27 total income (₹2,507 cr)', null, 56.4],
    ['H1FY27 EBITDA (₹184 cr)', null, g(184, 142)],
    ['H1FY27 PAT (₹302 cr)', null, 29.0],
    ['H1FY27 EPS (₹8.25)', null, g(8.25, 6.39)],
  ],
  kpis: [
    ['Material cost (% of revenue)', '80', '48', 'Q2FY26: 57%. Akash and Astra carry more bought-out content (imported Astra seekers)'],
    ['Employee cost (% of revenue)', '8', '24', 'Fixed cost (~₹135 cr a quarter) spread over 2.9x the revenue'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), 'Q2FY26 16.3%; H1FY27 8.2% vs our FY27E 14.5% at initiation'],
    ['Other income (₹ cr)', '167', '103', 'Treasury income on ~₹5,000 cr+ of cash and deposits'],
    ['Inventories (₹ cr, 30-Sep-2026)', '4,685', '', 'Still large: held Akash/Astra stock not yet fully delivered'],
    ['H1 cash from operations (₹ cr)', '1,162', '', 'Customer advances and deliveries; ₹1,127 cr put into bank deposits'],
    ['Net worth (₹ cr)', '4,527', '4,241', 'Mar-2026 (Screener); no borrowings'],
    ['Orders since initiation', '₹1,307 cr', '', 'Indian Navy heavyweight torpedoes, 15-Oct-2026, 42-month execution'],
  ],
  src: [SRC.filing, SRC.scr, SRC.torp],
};

// BDL held no earnings call for Q2FY27. Statements below are the company's and management's as reported by the press,
// and the most recent management guidance on record before the results.
const quotes = [
  ['BDL (results, 12-Nov-2026), as reported', 'Standalone revenue from operations ₹1,664 cr (+45% YoY); net profit ₹183 cr (-15% YoY, +54% QoQ); H1 net profit ₹302 cr (+29%).', 'filing'],
  ['Management, as summarised by Indian PSU', 'The company\'s management is targeting a normalisation of margins, with the focus on improving operating performance as execution and production progress.', 'ipsu'],
  ['Motilal Oswal (pre-results preview)', 'Margin expected to decline 130 bp YoY to 15% on higher bought-out components for the Akash and Astra Mk-1 platforms; sharp sequential improvement in revenue from Q2FY27.', 'mosl'],
  ['BDL (exchange filing, 15-Oct-2026), as reported', 'Contract with the Indian Navy for heavyweight torpedoes worth ~₹1,307 cr (excluding taxes), to be executed over 42 months.', 'torp'],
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
    ['Revenue growth (%)', [84.3, 31.1, 18.6], F.sales.map((s, i) => r1((s / (i ? F.sales[i - 1] : 2442) - 1) * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const out = {
  symbol: 'BDL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Deliveries arrive early, margins do not: revenue nearly 4x our path at a 6% margin. Target cut to ₹' + n0(V.tp) + ', BUY retained',
  verdict: `A revenue beat and a margin miss. Deliveries we expected in H2 came in Q2, but on 80% material cost. We raise FY27E revenue 4%, cut margins 100-350 bp and EPS by ${Math.abs(Math.round((ne[0] / oe[0] - 1) * 100))}% (FY27E) and ${Math.abs(Math.round((ne[1] / oe[1] - 1) * 100))}% (FY28E), and lower the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+45% YoY, 2.9x Q1), second only to Q4FY25 (₹1,777 cr) in the last 13 quarters and ~₹1,240 cr above our implied ₹${n0(est.rev)} cr: held inventory is converting earlier than we modelled. H1 revenue ₹2,236 cr is already half our FY27E.`,
    `EBITDA only ₹${n0(act.ebitda)} cr: margin ${r1(mg(act))}% vs 16.3% a year ago, 14.5% in Q1 and our 14.5%. Material and bought-out cost jumped to ~80% of revenue (48% in Q1), the product-mix effect the street flagged, only larger.`,
    `PAT ₹${n0(act.pat)} cr (-15% YoY) still beat our ₹${n0(est.pat)} cr: volume and other income (₹167 cr) carried the line. H1 cash from operations ₹1,162 cr; inventories ₹4,685 cr remain to be delivered.`,
    `What changed: the bottleneck is moving from clearances to margin. FY27E revenue ₹4,700 cr (was ₹4,500 cr); EBITDA margin 11.0% / 14.5% / 16.0% for FY27-29E (was 14.5% / 16.0% / 17.0%). Same 50.5x Sep-28E P/E; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that the order book is not the risk, the conversion is. Q2 is the first proof that conversion is happening: revenue of ₹1,664 cr is the second-largest quarter in three years (Q4FY25: ₹1,777 cr), and H1 is already ₹2,236 cr against ₹1,395 cr a year ago. We treat most of the beat as timing (H2 deliveries pulled into Q2), so we raise FY27E revenue only ₹200 cr and leave FY28-29E, which depend on the same ₹26,000 cr+ book, unchanged.',
    'The margin is the problem we under-called. At initiation we took management\'s 14-15% for FY27 and the brokers\' caution on bought-out content as a ~1 pp drag; Q2 shows the drag on Akash/Astra-heavy quarters is far larger, with material cost ~80% of revenue. Operating leverage on the ~₹540 cr a year of employee cost still works (employee cost fell to 8% of revenue), which is why we expect H2 at ~13% rather than 6%. We now model 11.0% for FY27E and a slower climb to 16% by FY29E.',
    'Earnings: FY27E PAT falls 14% to ₹' + n0(F.pat[0]) + ' cr, FY28E 6% to ₹' + n0(F.pat[1]) + ' cr; FY29E is 5% lower. Other income keeps the PAT cut smaller than the EBITDA cut. The new ₹1,307 cr torpedo order (15-Oct) is inside the existing execution envelope; QRSAM remains the swing factor and is not in our base case.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', 'Cost of equity 12.5%, terminal growth 6%', Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (50.5x P/E on Sep-28E EPS: BDL's own forward-P/E median since Apr-2021 adjusted for the defence sector's move, derived at initiation); six weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 13-Nov-2026 close of ₹${n0(M.price.last)}. The stock fell ~3.7% intraday on results day and closed the week at ₹${n0(M.price.last)}, 7% below our initiation price. The DCF (₹${n0(dcf.value)}) remains well below the price: the rating rests on the street's P/E framework and on delivery of the order book.`,
    scen: [['Bear', SC.bear.tp, '28x: clearances slip again and margins stay near 10-12%'], ['Base', V.tp, '50.5x Sep-28E'], ['Bull', SC.bull.tp, '85x: QRSAM signed, exports recover, margin back to 16-18%']],
  },
  risks: [
    'Margin: Akash/Astra bought-out content (imported seekers) keeps material cost near 75-80% of revenue beyond Q2.',
    'Execution: H2 needs ~₹2,460 cr; vendor parts or user clearances could push deliveries into FY28.',
    'Orders: QRSAM and export wins slip; the export book was only ~₹400 cr at Jun-2026.',
    'Liquidated damages on late deliveries; working-capital swing if customer advances unwind.',
    'Valuation: 50x P/E leaves the stock sensitive to defence-sector de-rating; DCF value is well below the price.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the 12-Nov-2026 results filing and results-day news, the 5-Oct-2026 MOSL preview, the 15-Oct-2026 order filing, and the 13-Nov closing price (Screener.in). BDL held no results call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
const lf = path.join(RD, 'updates', 'later-facts.json');
const later = fs.existsSync(lf) ? JSON.parse(fs.readFileSync(lf, 'utf8')) : { symbol: 'BDL', facts: [] };
if (!later.facts.some(f => f.date === '2026-12-02')) later.facts.push({ date: '2026-12-02', quarter: 'Q2FY27', text: 'Investor presentation: order book Rs 27,706 cr at 31-Oct-2026 (Rs 26,176 cr at 1-Apr); Rs 3,895 cr of orders in FY27 to Nov; pipeline ~Rs 15,000 cr; export book Rs 413 cr; profit variation "mainly due to a change in product mix". Analyst meet 3-Dec-2026 (DAM Capital). Choice Institutional Equities BUY Rs 1,600 (14-Nov-2026). Not used in the 13-Nov update.', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0e901293-1a7a-4ea5-a117-fca68fc106f7.pdf' });
fs.writeFileSync(lf, JSON.stringify(later, null, 1));
console.log(`BDL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.pat}; EPS new ${ne.map(r1)} old ${oe.map(r1)}`);
