// Trent Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results, released after market
// hours). Writes data/raw/TRENT/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TRENT.json; old estimates are the initiation's (history.json). Modelled on
// TCS.update-Q2FY27.js. Usage: node src/model.js TRENT && node tools/authoring/TRENT.update-Q2FY27.js && node src/model.js TRENT
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TRENT', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TRENT.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`TRENT model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026). Trent does not hold a quarterly earnings call; the results came
// with a press release after market hours on 29-Oct-2026 (investor meetings followed from 17-Nov-2026).
const SRC = {
  pr: { t: 'Trent Q2 and H1FY27 results press release, 29-Oct-2026, as reported by Equitybulls (29-Oct-2026, 19:22 IST)', url: 'https://www.equitybulls.com/news/378091/trent-announces-q2-and-h1fy27-results' },
  pti: { t: 'PTI via Free Press Journal, 29-Oct-2026 19:16 IST (results, store network, chairman\'s comments)', url: 'https://www.freepressjournal.in/business/trent-q2-results-net-profit-rises-25-per-cetn-to-468-crore-zudio-crosses-1000-store-milestone' },
  qr: { t: 'Quartr event summary of the Q2FY27 results filing, 29-Oct-2026 (store area, LFL, H1 figures)', url: 'https://quartr.com/events/trent-limited-trent-q2-26-27_F9RbjNcV' },
  up: { t: 'Upstox, 30-Oct-2026 09:57 IST (Citi, Jefferies, HSBC, Bernstein on the results)', url: 'https://upstox.com/news/market-news/stocks/trent-shares-jump-7-after-q2-results-margin-resilience-lfl-recovery-in-focus-what-are-the-risks/article-202687/' },
  gr: { t: 'Goodreturns, 30-Oct-2026 11:30 IST (price reaction, HSBC target)', url: 'https://www.goodreturns.in/news/trent-share-price-jumps-nearly-7-after-q2-fy27-results-net-profit-rises-25-zudio-crosses-1-000-s-1544067.html' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit, Ind AS) and daily closes', url: 'https://www.screener.in/company/TRENT/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's stated path (assumptions at 30-Sep-2026): consolidated revenue grows at
// the FY27E rate (+17.24%) on Q2FY26 (Rs4,818 cr); standalone at the build's FY27E rate (+17.67%) on Rs4,724 cr;
// EBITDA margin = Q2FY26 (16.94%) moved by the FY27E-vs-FY26 change (19.16% vs 18.66%, +50 bp); depreciation and other
// income = (FY27E - Q1FY27 actual) / 3 (Rs1,602 cr less 410; Rs115 cr less 30); finance cost at the Q1 run-rate
// (Rs47 cr: the annual figure adds ~Rs64 cr of bank charges that Screener reclassifies only in annual data); tax 24.5%.
const q2fy26 = { rev: 4818, st: 4724, ebitda: 816, opE: 785 / 1.37, gm: 43.3, pat: 373, eps: 7.07 };
const q1 = { rev: 5755, st: 11454 - 5788, ebitda: 1119, opE: 1633 - 785, gm: 46.6, pat: 518, eps: 9.73 };
const act = { rev: 5873, st: 5788, ebitda: 1057, opE: 785, gm: 44.5, pat: 468, eps: 8.70, dep: 420, int: 44, oi: 26 };
const est = { rev: q2fy26.rev * 1.172446, st: q2fy26.st * (23182 / 19701) };
est.ebitda = est.rev * (q2fy26.ebitda / q2fy26.rev * 100 + (19.1581 - 3745 / 20074 * 100)) / 100;
est.dep = (1602 - 410) / 3; est.int = 47; est.oi = (115 - 30) / 3;
est.pat = (est.ebitda - est.dep - est.int + est.oi) * 0.755; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Standalone revenue (₹ cr)', a: act.st, e: est.st, c: null, y: q2fy26.st, q: q1.st, f: 'n0' },
    { k: 'Gross margin (%)', a: act.gm, e: null, c: null, y: q2fy26.gm, q: q1.gm, f: 'pct', bp: true, note: 'Q2 and Q2FY26 per Citi (+121 bp); Q1 per ICICI Direct / MOSL' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Operating EBITDA, pre-Ind AS (₹ cr)', a: act.opE, e: null, c: null, y: q2fy26.opE, q: q1.opE, f: 'n0', note: 'Company: +37% YoY; Q1 = H1 less Q2' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (consolidated revenue +17.2% YoY, standalone +17.7%, EBITDA margin +50 bp YoY to 17.4%). EBITDA on Screener\'s Ind AS basis (rent below EBITDA). No pre-results poll was found; on the day Citi said revenue was 4% and EBITDA 1% above its estimates and standalone PAT 3% below; HSBC said EBITDA beat it by ~2%; Jefferies said pre-Ind AS EBITDA was below its estimate. Q2FY26 other income included a ₹96 cr gain on asset sales (none this year): standalone PAT rose only 9%.',
  src: [SRC.pr, SRC.qr, SRC.scr, SRC.up],
};

const ops = {
  verticals: [
    ['Consolidated revenue (₹5,873 cr)', r1((5873 / 5755 - 1) * 100), 21.9],
    ['Standalone revenue (₹5,788 cr)', r1((5788 / q1.st - 1) * 100), 22.5],
    ['Subsidiaries, net (₹85 cr)', r1((85 / (5755 - q1.st) - 1) * 100), r1((85 / 94 - 1) * 100)],
    ['Operating EBITDA, pre-Ind AS (₹785 cr)', r1((785 / q1.opE - 1) * 100), 37],
    ['Consolidated PAT (₹468 cr)', r1((468 / 518 - 1) * 100), 25.3],
  ],
  geos: [
    ['Fashion stores (1,342)', r1((1342 / 1312 - 1) * 100), null],
    ['Retail area (18.57 mn sq ft)', r1((18.57 / 18.04 - 1) * 100), 26],
    ['Revenue per sq ft (Citi)', null, -8.4],
    ['Rent / opex per sq ft (Citi)', null, -8],
  ],
  kpis: [
    ['Tables above', 'Growth in ₹', 'Stores / area', 'Columns read QoQ / YoY reported growth (%), not constant currency. Area YoY per Bernstein; revenue and cost per sq ft per Citi (30-Oct-2026)'],
    ['Fashion LFL growth', 'Mid-single digit', 'Low single digit', 'Despite the festive season shifting later (Jefferies, HSBC)'],
    ['Stores opened (Westside / Zudio)', '10 / 19', '23 in all', '+2 Zudio consolidated; 47 net Westside + Zudio adds in H1 vs our FY27E 250 (now 230)'],
    ['Store count: Westside / Zudio / other', '311 / 999 / 32', '1,312 in all', 'Zudio crossed 1,000 stores in the quarter; 7 Zudio stores in the UAE; 339 cities'],
    ['Gross margin (%)', '44.5', '46.6', '+121 bp YoY (Citi) despite raw-material inflation; Westside and Zudio "stable" (company)'],
    ['EBITDA margin, Ind AS (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(q2fy26)).toFixed(1)}%; operating EBIT margin 11.6% (10.5%)`],
    ['Emerging categories, share of revenue', '>21%', '', 'Beauty and personal care, innerwear, footwear'],
    ['Westside online', '>6% of revenue', '', 'H1FY27 online revenue +20%'],
    ['Star (50:50 JV, equity-accounted)', '87 stores', '86', 'Revenue +20%+; own brands 74% of sales'],
    ['Other income incl. JV share (₹ cr)', '26', '30', 'Q2FY26 ₹28 cr on Screener; ₹96 cr asset-sale gain in the reported base'],
  ],
  src: [SRC.pr, SRC.qr, SRC.up, SRC.scr],
};

const quotes = [
  ['Noel N Tata, Chairman', 'Our brands experienced solid traction during the quarter.', 'pr'],
  ['Noel N Tata, Chairman', 'The compelling reception we are witnessing gives us the conviction to double down into more hinterlands.', 'pr'],
  ['Noel N Tata, Chairman', 'Star\'s recent performance reinforces our confidence in the business model and its growth potential.', 'pr'],
  ['Noel N Tata, Chairman', 'As I conclude my tenure as Chairman of Trent, I could not be more delighted ... Trent\'s best days lie ahead.', 'pti'],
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
    ['Net store additions', [250, 260, 270], [230, 260, 270]],
    ['Revenue per effective sq ft growth (%)', [-8, -1, 1], [-5.9, 0, 1]],
    ['Standalone EBITDA margin (%)', [19.3, 19.5, 19.6], [19.6, 19.7, 19.7]],
    ['Other income incl. JV share (₹ cr)', [115, 120, 130], [105, 115, 125]],
  ],
};
const chg = i => r1((F.pat[i] / old.pat[i] - 1) * 100);

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'TRENT', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Like-for-like growth is back to mid-single digits and margins hold. Estimates up ~5%, but the rally keeps us at SELL',
  verdict: `A beat: revenue ${Math.round((act.rev / est.rev - 1) * 100)}%, EBITDA ${Math.round((act.ebitda / est.ebitda - 1) * 100)}% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27-29E EPS by ${Math.min(chg(0),chg(1),chg(2))}-${Math.max(chg(0),chg(1),chg(2))}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; the stock has risen ${Math.round((M.price.last / prev.price - 1) * 100)}% since our initiation to ₹${n0(M.price.last)}, ${Math.abs(Math.round(V.upside))}% above our target: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+21.9% YoY), standalone +22.5%, ahead of our ~17-18% path: fashion like-for-like growth recovered to mid-single digits (low single digits in Q1 and FY26) even with the festive season falling later. Area grew ~26% while revenue per sq ft fell 8% (Citi): cannibalisation and new-town ramp-ups still dilute productivity.`,
    `Margins held: gross margin +121 bp YoY to 44.5% despite input inflation; EBITDA (Ind AS) ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (+${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY; our path 17.4%). PAT ₹${act.pat} cr (+25%); standalone PAT +9% only because Q2FY26 had a ₹96 cr asset-sale gain.`,
    'Store openings are slow and back-ended: 10 Westside and 19 Zudio in Q2, 47 net Westside + Zudio adds in H1. Zudio crossed 1,000 stores. We cut FY27E net adds to 230 (from 250).',
    `What changed: better productivity (FY27E revenue per effective sq ft -5.9%, was -8%) and +10-30 bp on margin lift FY27-29E EPS by ${chg(0)}% / ${chg(1)}% / ${chg(2)}%. The 49x Sep-28E P/E is unchanged; the stock already discounts far more.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter answers the first question in our initiation, whether like-for-like growth could recover, better than we assumed: LFL moved to mid-single digits from low single digits, and standalone growth accelerated to 22.5% from 18.5% in Q1. Gross margin held at 44.5% with rent and opex per sq ft falling, so growth did not come at the cost of price.',
    'It does not answer the second question: productivity. Area grew ~26% and revenue per sq ft fell ~8% (Citi); Bernstein flags slower store additions at both Zudio and Westside. Openings were only 29 in Q2, so FY27 again depends on a heavy Q4. We now model 230 net adds (was 250), revenue per effective sq ft -5.9% in FY27E (was -8%) and flat in FY28E (was -1%): consolidated revenue +1.7% / +1.8% / +2.1% for FY27-29E.',
    `Margins: standalone EBITDA margin +30 / +20 / +10 bp to 19.6% / 19.7% / 19.7%. H1 Ind AS margin was 18.7% (17.2% a year ago), but brokers flag input-cost inflation for H2 and Trent keeps prices stable. Other income is cut by ₹5-10 cr a year (no asset-sale gains, Star's loss share). Net: EPS +${chg(0)}% / +${chg(1)}% / +${chg(2)}%.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (49x Sep-28E P/E: Trent's forward-P/E median since 2021 of 69.8x, de-rated by the retail sector's ~30% de-rating). One month on, the quarter changes earnings, not the evidence behind the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 30-Oct-2026 close of ₹${n0(M.price.last)} (up from ₹2,861.70 on 29-Oct). The price now implies ~${Math.round(M.price.last / pe.metric)}x Sep-28E EPS, between our de-rated 49x and the 69.8x historical median: the market has already removed most of the sector de-rating. HSBC (Buy) raised its target to ₹3,480 from ₹3,390 after the results; our target is below it.`,
    scen: [['Bear', SC.bear.tp, '32.5x: value fashion crowds out, LFL negative, input costs squeeze margin'], ['Base', V.tp, '49x Sep-28E'], ['Bull', SC.bull.tp, '70x: no de-rating, 250+ Zudio openings a year, LFL mid-to-high single digit']],
  },
  risks: [
    'Upside risk to our SELL: LFL growth keeps improving and the multiple stays at the 2021-25 median (~70x): our bull case is ₹' + n0(SC.bull.tp) + '.',
    'Store openings: H1 was slow (47 net Westside + Zudio adds); a further shortfall in Q4 lowers FY28E revenue.',
    'Productivity: revenue per sq ft keeps falling as Zudio moves into smaller towns and clusters cannibalise.',
    'Input-cost inflation (cotton, polyester) with stable prices: the margin gain may reverse in H2.',
    'Competition in value fashion (Reliance Yousta, Max, Style Union, Vishal, quick-commerce fashion); leadership transition as the Chairman steps down.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results and press release, results-day news and broker comments, and the 30-Oct closing price (Screener.in). Trent holds no quarterly earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TRENT Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
