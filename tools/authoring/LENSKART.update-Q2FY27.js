// Lenskart Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and earnings call).
// Writes data/raw/LENSKART/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/LENSKART.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js LENSKART && node tools/authoring/LENSKART.update-Q2FY27.js && node src/model.js LENSKART
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'LENSKART', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'LENSKART.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`LENSKART model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 5-Nov-2026).
const SRC = {
  ppt: { t: 'Lenskart Q2FY27 earnings call presentation, filed with NSE/BSE 4-Nov-2026 17:13 IST (pro forma financials)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=2cba2641-8b7a-47b4-8548-8a8d90112afa.pdf' },
  call: { t: 'Lenskart Q2FY27 earnings call, 4-Nov-2026 17:30 IST (Zoom; recording on company site, transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=620b2142-34a1-4764-848c-11421c98cac0.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated, reported)', url: 'https://www.screener.in/company/LENSKART/consolidated/' },
  inc42: { t: 'Inc42, 5-Nov-2026: shares hit a record ₹767.4 intraday after Q2; brokerage target changes', url: 'https://inc42.com/buzz/lenskart-shares-jump-11-to-all-time-high-after-q2-profit-more-than-doubles/' },
};

// GAM's Q2 estimate = the initiation's FY27E path applied to the Q2FY26 pro forma base: India revenue x 1.29 at a 22.3%
// segment EBITDA margin, International x 1.27 at 21.0%, inter-segment sales x 1.29; less a quarter of the unallocated
// (₹8 cr) and ESOP (₹16 cr) lines. PAT = EBITDA + other income ₹55 cr (initiation ₹212 cr a year) - depreciation ₹320 cr
// (Q1 ₹305 cr +5%, the initiation's quarterly step) - finance cost ₹53 cr (Q1) at Q1's 24% tax.
const py = { ind: 1668 / 1.353, intl: 1201 / 1.295, rev: 2845 / 1.325, ebitda: 624 / 1.466, pat: 232 / 2.061, indE: 362 / 1.505, intlE: 264 / 1.459 };
py.elim = py.rev - py.ind - py.intl;
const est = { ind: py.ind * 1.29, intl: py.intl * 1.27, elim: py.elim * 1.29 };
est.rev = est.ind + est.intl + est.elim; est.indE = est.ind * 0.223; est.intlE = est.intl * 0.21;
est.ebitda = est.indE + est.intlE - 2 - 4; est.pat = (est.ebitda + 55 - 320 - 53) * 0.76; est.eps = est.pat * 1.31 / 232;
const act = { rev: 2845, ind: 1668, intl: 1201, ebitda: 624, indE: 362, intlE: 264, pat: 232, eps: 1.31, pre: 393 };
const q1 = { rev: 2714, ind: 3199 - 1668, intl: 2404 - 1201, ebitda: 1213 - 624, indE: 690 - 362, intlE: 528 - 264, pat: 228, eps: 1.28, pre: 753 - 393 };
py.eps = 0.61; py.pre = 2147 * 0.111;
const mg = (e, r) => e / r * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: py.rev, q: q1.rev, f: 'n0' },
    { k: '  India revenue (₹ cr)', a: act.ind, e: est.ind, c: null, y: py.ind, q: q1.ind, f: 'n0' },
    { k: '  International revenue (₹ cr)', a: act.intl, e: est.intl, c: null, y: py.intl, q: q1.intl, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: py.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act.ebitda, act.rev), e: mg(est.ebitda, est.rev), c: null, y: mg(py.ebitda, py.rev), q: mg(q1.ebitda, q1.rev), f: 'pct', bp: true },
    { k: '  India EBITDA margin (%)', a: mg(act.indE, act.ind), e: 22.3, c: null, y: mg(py.indE, py.ind), q: mg(q1.indE, q1.ind), f: 'pct', bp: true },
    { k: '  International EBITDA margin (%)', a: mg(act.intlE, act.intl), e: 21.0, c: null, y: mg(py.intlE, py.intl), q: mg(q1.intlE, q1.intl), f: 'pct', bp: true },
    { k: 'EBITDA pre-Ind AS 116 (₹ cr)', a: act.pre, e: null, c: null, y: py.pre, q: q1.pre, f: 'n0', note: 'Company figure (after rent)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: py.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: py.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the initiation\'s FY27E path applied to Q2FY26 (India +29% at 22.3% segment EBITDA margin, International +27% at 21.0%). Q2FY26 is the company\'s pro forma base (Dealskart, Meller, GeoIQ included throughout; reported Q2FY26: revenue ₹2,096 cr, EBITDA ₹413 cr, PAT ₹103 cr); Q2FY26 EPS is as reported. No pre-results consensus was found on file: consensus columns left blank.',
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const g = (a, b) => (a / b - 1) * 100;
const ops = {
  // The page labels these columns "QoQ CC / YoY CC"; for Lenskart they are reported-rupee growth (International ~23% YoY in CC).
  verticals: [['India revenue (₹)', g(act.ind, q1.ind), 35.3], ['International revenue (₹)', g(act.intl, q1.intl), 29.5], ['International revenue (const. currency)', null, 23], ['Consolidated revenue (₹)', g(act.rev, q1.rev), 32.5]],
  geos: [['India EBITDA', g(act.indE, q1.indE), 50.5], ['India EBITDA pre-Ind AS', g(267, 503 - 267), 61.5], ['International EBITDA', g(act.intlE, q1.intlE), 45.9], ['International EBITDA pre-Ind AS', g(127, 254 - 127), 86.8], ['Consolidated PAT', g(act.pat, q1.pat), 106.1]],
  kpis: [
    ['India SSSG / same-pin-code growth (%)', '20.8 / 27.1', '18.3 / 24.3', 'SSSG 14.8% a year ago; broad-based across tiers'],
    ['Net new stores (India / International)', '143 / 22', '116 / 16', 'India 2,868, International 756, total 3,624; 94 of 143 in Tier 2+'],
    ['India eye tests (lakh)', '70', 'n.a.', '+44% YoY; remote optometry in 934 stores (303 a year ago)'],
    ['Eyewear units (India / International, lakh)', '86 / 20.6', 'n.a.', '+26.5% / +29.7% YoY'],
    ['India product margin (%)', '64.0', 'n.a.', '63.4% a year ago; in-house gains absorbed by the weaker rupee'],
    ['International product margin (%)', '77.1', '77.1', '75.5% a year ago; OWNDAYS/Meller supply-chain integration, sunglasses mix'],
    ['India pre-Ind AS EBITDA margin (%)', '16.0', '15.4', '13.4% a year ago; India rent 5.7% of revenue (6.1%)'],
    ['International pre-Ind AS EBITDA margin (%)', '10.6', '10.6', '7.3% a year ago'],
    ['India NPS', '79.6', '77.6', 'Recovered after the June dip'],
    ['Lenskart Gold members, India (cr)', '1.0', '0.9', '+39% YoY; ₹73 cr of fees in the quarter (+55%)'],
    ['H1 operating cash flow / net cash flow pre-M&A (₹ cr)', '388 / 12', '', 'Inventory built ahead of festive season; cash ₹3,855 cr; ROCE H1 22.5%'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Peyush Bansal, Co-founder & CEO', 'Profitability is running ahead of where we expected it to be. And we intend to use that room. More marketing in the right places, more of Bharat, and scaling internationally while the unit economics play out.', 'call'],
  ['Peyush Bansal, Co-founder & CEO', 'We will not put a timeframe on 25%. Read our margins over years, not quarters.', 'call'],
  ['Peyush Bansal, Co-founder & CEO', 'So, year-on-year margins should expand, but I would urge people to look at 12-month trailing versus quarter-on-quarter.', 'call'],
  ['Peyush Bansal, Co-founder & CEO', 'If you look at our volume growth over last 12 months, it is about 26%. In this quarter also, we did 26.5%. That is unit growth.', 'call'],
  ['Abhishek Gupta, CFO', 'Product margin was 64.0% against 63.4% last year, and most of the gains from in-house manufacturing were actually consumed by the rupee\'s depreciation this quarter.', 'call'],
  ['Peyush Bansal, Co-founder & CEO', 'Hyderabad, built for 50 million pairs a year under one roof, and around 12 months from commissioning takes all of this to the next level.', 'call'],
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
    ['India revenue growth (%)', [29, 25, 22], [30, 25, 22]],
    ['International revenue growth (%)', [27, 20, 18], [29, 20, 18]],
    ['India segment EBITDA margin (%)', [22.3, 23.3, 24.2], [22.3, 23.3, 24.2]],
    ['International segment EBITDA margin (%)', [21.0, 21.8, 22.5], [21.9, 22.5, 23.0]],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside;
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'LENSKART', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A clean beat, led by International margins; estimates up ~5%, but the price already discounts far more. SELL retained',
  verdict: `Revenue 3% and EBITDA 5% above our path, PAT 10% above. We raise FY27-29E EPS by 4-6% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); after an 11% rally to a record high the stock at ₹${n0(M.price.last)} is ${Math.abs(Math.round(up))}% above our value: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+32.5% YoY pro forma, +4.8% QoQ) vs our ₹${n0(est.rev)} cr. India +35.3% (SSSG 20.8%, up from 18.3% in Q1; 143 net new stores); International +29.5% (~23% constant currency), flat QoQ after the Q1 sunglasses peak.`,
    `EBITDA ₹${n0(act.ebitda)} cr (21.9% margin, +46.6% YoY) vs our ₹${n0(est.ebitda)} cr: the beat is International (22.0% segment margin vs our 21.0%; product margin 77.1%). India held 21.7% despite the rupee eating the in-house manufacturing gain. Pre-Ind AS EBITDA margin 13.8% (11.1%). PAT ₹${n0(act.pat)} cr, more than double.`,
    'Quality was good: units +26.5% in India, eye tests +44%, NPS back to 79.6, Gold members past 1 crore. Cash: H1 operating cash flow ₹388 cr after a festive inventory build; net cash flow pre-M&A ₹12 cr after ₹484 cr of capex.',
    'What changed: FY27E revenue growth to 30% India / 29% International (was 29% / 27%) and International margin +0.5-0.9 pt. Management says margins are "running ahead" and the room will be spent on marketing and Bharat, so India margins stay where we had them. Method (27x Sep-28E EV/EBITDA) unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter strengthens the operating thesis: volume-led growth (units +26.5%, eye tests +44%) with same-store sales accelerating to 20.8% and same-pin-code growth 6 points higher, so densification is adding demand rather than cannibalising it. International, where we were most cautious, delivered a second quarter of ~22% segment margins as OWNDAYS and Meller move onto the group supply chain.',
    'We raise FY27E revenue by ~1% and EBITDA by ~3%: India growth 30% (H2 +27% on a base flattered by last year\'s GST cut and free-lens campaign), International 29% with margins of 21.9% / 22.5% / 23.0% (was 21.0% / 21.8% / 22.5%). India margins are left at 22.3% / 23.3% / 24.2%: H1 is on our path and management has said it will reinvest the upside. Hyderabad (~12 months from commissioning) and the capex plan are unchanged.',
    'Our disagreement with the market is valuation, not execution. The street (Jefferies ₹780, Morgan Stanley ₹805, Motilal Oswal ₹815 after results) values Lenskart at ~50x forward pre-Ind AS EBITDA. At ₹718 the stock trades at ~34x our Sep-28E reported EBITDA and ~85x Sep-28E EPS; even our bull case (30.5x, faster growth and margins) is only ₹' + n0(SC.bull.tp) + '.',
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr (post-Ind AS; leases in net debt)`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (27x Sep-28E reported EBITDA, from the stock's own forward EV/EBITDA since listing adjusted for the retail peers' re-rating) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% from the 5-Nov-2026 close of ₹${n0(M.price.last)}. The stock closed ₹689.7 on 4-Nov and rose 4.2% on 5-Nov (intraday record ₹767.4).`,
    scen: [['Bear', SC.bear.tp, '25x: SSSG to high single digits, rupee squeezes product margin, International margin back to FY26 levels'], ['Base', V.tp, '27x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '30.5x: growth +3 pt a year, segment margins +1-1.2 pt, Middle East and Hyderabad on time']],
  },
  risks: [
    'Upside risk to our SELL: growth and margins keep beating (SSSG >20%, International margins >22%) and the market keeps paying ~50x forward pre-Ind AS EBITDA.',
    'Reinvestment: management plans more marketing, Bharat and international expansion; quarterly margins can dip.',
    'Currency: the weaker rupee raises imported frame and lens costs (it absorbed the in-house gains in Q2).',
    'Execution: Hyderabad plant commissioning (~12 months), one store a day while holding NPS, integration of OWNDAYS/Meller and new M&A.',
    'High base in H2: last year\'s GST cut and free-lens campaign pulled demand into Q3FY26.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results presentation and earnings call, results-day news and post-results broker targets as reported, and the 5-Nov closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`LENSKART Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} ebitda ${Math.round(est.ebitda)} pat ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
