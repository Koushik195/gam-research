// Hyundai Motor India Q2FY27 results update (dated 29-Oct-2026, the trading day after the 28-Oct-2026 results).
// Writes data/raw/HYUNDAI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/HYUNDAI.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js HYUNDAI && node tools/authoring/HYUNDAI.update-Q2FY27.js && node src/model.js HYUNDAI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'HYUNDAI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'HYUNDAI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`HYUNDAI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 29-Oct-2026 close). The board approved the results on 28-Oct-2026 during market hours.
const SRC = {
  pr: { t: 'Hyundai Motor India Q2FY27 press release, 28-Oct-2026 (consolidated; ₹ million in the release)', url: 'https://www.hyundai.com/in/en/hyundai-story/media-center/press-release/hmil-limited-Q2-and-FY27-financial-results' },
  call: { t: 'HMIL Q2FY27 earnings call, 28-Oct-2026 (summary by Sovrenn, 28-Oct-2026 21:06 IST; transcript filed later)', url: 'https://www.sovrenn.com/knowledge/hyundai-motor-india-q2-fy27-concall-8-10-domestic-growth-guidance-outlook' },
  dsij: { t: 'DSIJ, 28-Oct-2026 (results line items, H1 capex and cash)', url: 'https://insights.dsij.in/dsijarticledetail/hyundai-motor-india-q2fy27-results-profit-drops-24-despite-higher-revenue' },
  cons: { t: 'Informist 12-broker pre-results average, via Multibagg (28-Oct-2026)', url: 'https://www.multibagg.ai/market-pulse/articles/hyundai-motor-india-q2-results-cmvrwcxnz005c2lpudwceg0mr' },
  univest: { t: 'Univest, 29-Oct-2026 13:41 IST (volume split; post-results broker targets)', url: 'https://univest.in/blogs/hyundai-motor-india-share-price-rises-despite-23-9-percent-profit-fall-what-brokerages-say-after-q2-fy27-results' },
  upstox: { t: 'Upstox, 29-Oct-2026 10:31 IST (Nomura, Morgan Stanley, Citi reactions)', url: 'https://upstox.com/news/market-news/stocks/hyundai-motor-india-shares-gain-6-despite-a-24-yo-y-fall-in-q2-net-profits-turnaround-potential-ahead/article-202600/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/HYUNDAI/consolidated/' },
};

// GAM's Q2 estimate = the path stated at initiation (assumptions._marginWhy: "FY27E 11.0% = Q1 9.3% plus ~11.5% for
// Q2-Q4"). With no quarterly phasing in the initiation, Q2-Q4 share the rest of FY27E equally:
// revenue = (FY27E ₹77,458 cr - Q1 ₹16,335 cr) / 3; volume = (FY27E 827,673 - Q1 ~177,900) / 3; EBITDA margin 11.5%;
// PAT adds Q1's other income (₹274 cr) less Q1 interest (₹27 cr) and depreciation (₹557 cr), tax 25.8%; 81.25 cr shares.
const q1 = { rev: 16335, vol: 177927, dom: 139304, exp: 38623, ebitda: 1511.7, pat: 888.6, eps: 10.94 };
const est = { rev: (init.estimates.sales[0] - q1.rev) / 3, vol: (827673 - q1.vol) / 3 };
est.ebitda = est.rev * 0.115; est.pat = (est.ebitda + 274 - 27 - 557) * (1 - 0.258); est.eps = est.pat / 81.254;
const act = { rev: 20696.1, vol: 219072, dom: 165772, exp: 53300, ebitda: 1974.5, pat: 1196.2, eps: 14.72 };
const yq = { rev: 17460.8, vol: 190921, dom: 139521, exp: 51400, ebitda: 2428.9, pat: 1572.3, eps: 19.35 };
const cons = { rev: 20465, ebitda: 1996, pat: 1241 };
const mg = o => o.ebitda / o.rev * 100, rpv = o => o.rev * 1e7 / o.vol;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volume (units)', a: act.vol, e: est.vol, c: null, y: yq.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹)', a: rpv(act), e: est.rev * 1e7 / est.vol, c: null, y: rpv(yq), q: rpv(q1), f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the path implied by the initiation: Q2-Q4 share the rest of FY27E equally, EBITDA margin 11.5% (initiation: "Q1 9.3% plus ~11.5% for Q2-Q4"). Consensus = Informist average of 12 brokers. Q1FY27 and Q2FY26 domestic/export volumes derived from the reported growth rates. EBITDA excludes other income.',
  src: [SRC.pr, SRC.scr, SRC.cons, SRC.univest],
};

const pq = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // Rendered under the page's fixed "Industry vertical / Geography, QoQ CC / YoY CC" headings: here volume and
  // per-unit lines, growth in % (not constant currency).
  verticals: [
    ['Domestic volume', pq(act.dom, q1.dom), pq(act.dom, yq.dom)],
    ['Export volume (CBU + CKD)', pq(act.exp, q1.exp), pq(act.exp, yq.exp)],
    ['Total volume', pq(act.vol, q1.vol), pq(act.vol, yq.vol)],
  ],
  geos: [
    ['Revenue', pq(act.rev, q1.rev), pq(act.rev, yq.rev)],
    ['Revenue per vehicle', pq(rpv(act), rpv(q1)), pq(rpv(act), rpv(yq))],
    ['EBITDA', pq(act.ebitda, q1.ebitda), pq(act.ebitda, yq.ebitda)],
    ['PAT', pq(act.pat, q1.pat), pq(act.pat, yq.pat)],
  ],
  kpis: [
    ['Total volume (units)', n0(act.vol), n0(q1.vol), 'Record quarter: Jul 75,360, Aug 65,796, Sep 77,916'],
    ['Exports, % of volume', r1(act.exp / act.vol * 100).toFixed(1), r1(q1.exp / q1.vol * 100).toFixed(1), 'H2 guided to high double-digit growth (was 8-9%)'],
    ['Domestic discount (% of price)', '2.9', '2.8', 'Q2FY26: 3.2%'],
    ['Rural share of domestic sales (%)', '26.6', '', 'All-time high'],
    ['CNG share (%)', '19.1', '', 'Record; EV share ~2% (doubled QoQ), target 7-8%'],
    ['Commodity headwind on margin', '~400 bp YoY', '~200 bp YoY', '~250 bp QoQ (precious metals, copper, steel)'],
    ['Tier-1 localisation (%)', '84', '82', 'Target 90% by 2030'],
    ['H1FY27 capex (₹ cr)', '2,381', '', 'FY27 plan ~₹7,500 cr; CWIP ₹2,676 cr (Mar-26: ₹725 cr)'],
    ['Cash and bank (₹ cr)', '4,132', '', 'Mar-26: ₹8,712 cr, after ₹1,706 cr dividend and capex'],
  ],
  src: [SRC.pr, SRC.call, SRC.univest, SRC.dsij],
};

const quotes = [
  ['Tarun Garg, MD & CEO', 'Q2 FY27 was a milestone quarter for HMIL, marked by record volumes and quarterly revenue exceeding ₹20,000 crore for the first time since our inception.', 'pr'],
  ['Tarun Garg, MD & CEO', 'However, elevated commodity costs weighed on the quarter\'s profitability.', 'pr'],
  ['Tarun Garg, MD & CEO', 'Looking ahead, we see H2 as a period of accelerated momentum for us. Launch of Bayon marks the onset of our golden product cycle.', 'pr'],
  ['Tarun Garg, MD & CEO', 'We are also fully geared up for the launch of dedicated mass market EV in Q4 FY27.', 'pr'],
  ['Tarun Garg, MD & CEO', 'While macro-economic uncertainties and cost pressures persist, we remain focused on strengthening our leadership across key segments, delivering sustainable growth and profitability.', 'pr'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / 81.254), ne = F.pat.map(p => p / sh);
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
    ['Volume growth (%)', [6.8, 10.0, 8.0], [7.6, 10.0, 8.0]],
    ['Revenue per vehicle growth (%)', [2.5, 3.0, 2.5], [2.5, 3.0, 2.5]],
    ['EBITDA margin (%)', [11.0, 12.3, 12.8], [10.8, 12.0, 12.6]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'HYUNDAI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes, but commodities kept the margin at 9.5%; H2 needs a big step-up. HOLD retained',
  verdict: `In line with the street, a clear miss against our path: margin 9.5% vs our 11.5%. We trim FY27-29E EPS by 1-2% and the target by 2% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: HOLD.`,
  takeaways: [
    `Volume a record ${n0(act.vol)} (+14.7% YoY, +23% QoQ): domestic ${n0(act.dom)} (+18.8% YoY) on GST-led demand and festive sales; exports ${n0(act.exp)} (+3.7% YoY, +38% QoQ) as shipments resumed. Revenue ₹${n0(act.rev)} cr (+18.5% YoY) beat consensus by 1.1% and our path by 1.6%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 9.5% (+20 bp QoQ, -440 bp YoY): commodities cost ~400 bp YoY and ~250 bp QoQ. In line with the street (9.8%), 200 bp below our 11.5%. PAT ₹${n0(act.pat)} cr (-23.9% YoY) is 4% below consensus and ~21% below our path.`,
    'Guidance kept or raised: domestic FY27 +8-10%, H2 exports "high double-digit", H2 EBITDA margin above 13% (Tamil Nadu incentives worth >1 pt, January price rise, softer raw materials). Bayon launched; mass-market EV in Q4FY27.',
    `What changed: H1 margin is 9.4%, so FY27 needs H2 ~12% even to reach our cut 10.8% (was 11.0%). We raise FY27E volume to +7.6% (exports) and trim FY28-29E margin by 20-30 bp. Same 25.5x Sep-28E P/E; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'Demand is not the problem. Domestic volume grew 18.8% YoY on the GST cut and the festive season (Navratri +31%), rural share hit a record 26.6%, discounts fell to 2.9% of price and exports recovered from the Q1 shipping disruption. Revenue per vehicle rose ~3% YoY. The initiation\'s volume thesis (two new nameplates, Pune third shift, export recovery) is on track; we raise FY27E exports from flat to +3.2% (H2 +15%, the low end of "high double-digit").',
    'The margin is the problem, and it is cost, not price: material cost rose 29% YoY against revenue +18.5%. Management guides H2 above 13% on state incentives, a January price rise, operating leverage and an expected fall in metal prices. We give it half the gap: H2 ~12%, FY27E 10.8% (H1 9.4%). For FY28-29E we trim the margin to 12.0% / 12.6% (was 12.3% / 12.8%): launch costs for the EV and Bayon, the royalty and a higher employee-cost base make a full return to the FY24-25 ~13% unlikely before FY29.',
    'Cash: H1 capex ₹2,381 cr and a ₹1,706 cr dividend took cash and bank balances to ₹4,132 cr from ₹8,712 cr at Mar-26; capital work in progress rose to ₹2,676 cr (Pune Phase 2). Treasury income will fall as the ~₹7,500 cr capex plan is spent; this is already in our numbers.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25.5x P/E on Sep-28E EPS, from Hyundai's own one-year-forward P/E since listing and the auto sector's move) and roll nothing forward: four weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 29-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 3.0% on 29-Oct (₹1,866.90 on 28-Oct). Post-results broker targets ₹1,630 (Jefferies, Underperform) to ₹2,500 (Nuvama, Buy); ours is inside the range.`,
    scen: [['Bear', SC.bear.tp, '22.5x: industry slows to low single digits, SUV share loss, margin stuck at 10-11%'], ['Base', V.tp, '25.5x Sep-28E'], ['Bull', SC.bull.tp, '28.5x: Bayon and EV restore share, exports +8-10%, margin back to ~13.5%']],
  },
  risks: [
    'Commodities: precious metals, copper and steel stay high, so H2 margin falls well short of the >13% guidance.',
    'Competition in SUVs (M&M, Tata, Maruti, Kia) caps the share gain from Bayon and the EV.',
    'Demand: the GST-led step-up in industry volume fades in H2 (management: industry CAGR ~5-5.5%).',
    'Exports: West Asia conflict and shipping constraints; rupee moves change export realisations.',
    'Capex and launch costs (₹45,000 cr plan to FY30) depress free cash flow and treasury income.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 29-Oct-2026: the 28-Oct-2026 results and press release, the 28-Oct-2026 earnings call (as summarised on the day), results-day news and broker reactions, and the 29-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`HYUNDAI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.pat}`);
