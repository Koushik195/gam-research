// Maruti Suzuki Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results and call).
// Writes data/raw/MARUTI/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/MARUTI.json; the old estimates are the
// initiation's, from history.json and the frozen initiation model (public/frozen/MARUTI.json).
// Usage: node src/model.js MARUTI && node tools/authoring/MARUTI.update-Q2FY27.js && node src/model.js MARUTI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MARUTI', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MARUTI.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'MARUTI.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`MARUTI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (M.price.lastDate !== DATE) throw new Error(`MARUTI price is for ${M.price.lastDate}, not ${DATE}: add the 28-Oct close to screener.json`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const F0 = FZ.forecast.F; // initiation forecast (23-Oct-2026)
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026). BSE's filing viewer refuses automated fetches, so the
// results figures are taken from results-day reports plus Screener's consolidated table; the call was held on
// 27-Oct-2026 (afternoon) and its transcript, cited by call date, was later posted on the company website.
const SRC = {
  call: { t: 'Maruti Suzuki Q2FY27 earnings call, 27-Oct-2026 (Rahul Bharti, CIRO; Arnab Roy, CFO; transcript posted on the company website)', url: 'https://www.marutisuzuki.com/content/dam/arena-eds/corporate/pdf/company-reports/2026-2027/Transcript_earnings_call_Maruti_Suzuki_Q2_FY_27.pdf' },
  upstox: { t: 'Upstox News, "Maruti Suzuki Q2 results", 27-Oct-2026 16:10 IST (standalone revenue, EBITDA, PAT; volumes)', url: 'https://upstox.com/news/market-news/earnings/maruti-suzuki-q2-results-net-profit-falls-27-yo-y-ebitda-margin-shrinks-to-9-as-commodity-prices-weigh/article-202474/' },
  nt: { t: 'NiftyTrader, 27-Oct-2026 18:21 IST (Reuters consensus for standalone PAT, H1FY27 figures)', url: 'https://www.niftytrader.in/markets/?p=32615' },
  acp: { t: 'Autocar Professional, 27-Oct-2026 (standalone line items: net sales, raw materials, EBIT, non-operating income)', url: 'https://www.autocarpro.in/news/maruti-suzuki-q2-net-profit-drops-27-percent-to-rs-2415-crore-amid-input-cost-inflation-135496' },
  bt: { t: 'Business Today, 28-Oct-2026 12:55 IST (post-results broker ratings and targets)', url: 'https://www.businesstoday.in/markets/stocks/story/maruti-suzuki-shares-slip-after-q2-results-brokerages-flag-demand-risks-track-new-launches-564208-2026-10-28' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit on revenue from operations) and daily closes', url: 'https://www.screener.in/company/MARUTI/consolidated/' },
};

// Q2FY27 actual (consolidated, Screener), our implied Q2 estimate and the street.
// GAM's Q2 estimate = the path in the initiation (23-Oct-2026, when Q2 volumes were already public):
//   volume 696,654 (reported 1-Oct) x FY27E revenue per unit ₹7.72 lakh (FY26 +2%);
//   EBITDA = FY27E EBITDA less Q1 actual less H2 at the ~11% margin the initiation stated for H2 (_marginWhy);
//   other income and depreciation = FY27E less Q1 actual, spread evenly over Q2-Q4; interest ₹60 cr; tax 24%.
const est = { vol: 696654 };
const q1c = { rev: 52470, ebitda: 4313, oi: 1972, dep: 1780 };
est.rev = est.vol * F0.revPerUnit[0] / 1e7;
const h2rev = F0.sales[0] - q1c.rev - est.rev;
est.ebitda = F0.ebitda[0] - q1c.ebitda - h2rev * 0.11;
est.oi = (F0.otherIncome[0] - q1c.oi) / 3; est.dep = (F0.dep[0] - q1c.dep) / 3;
est.pbt = est.ebitda + est.oi - est.dep - 60; est.pat = est.pbt * 0.76; est.eps = est.pat / sh;
const act = { rev: 53356, ebitda: 4764, oi: 483, dep: 1960, pbt: 3219, pat: 2466, eps: 78.44, vol: 696654 };
const q1 = { rev: 52470, ebitda: 4313, oi: 1972, dep: 1780, pbt: 4441, pat: 3447, eps: 109.63, vol: 682724 };
const q2fy26 = { rev: 42344, ebitda: 5086, oi: 1014, dep: 1703, pbt: 4339, pat: 3349, eps: 106.52, vol: Math.round(696654 / 1.265) };
const sa = { pat: 2414.9, q1: 5767.0 - 2414.9, y: 3302.8, cons: 3105 }; // standalone PAT (₹ cr)
const mg = o => o.ebitda / o.rev * 100;
const rpu = o => o.rev * 1e7 / o.vol / 1e5; // ₹ lakh per vehicle
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Volume (units)', a: act.vol, e: est.vol, c: null, y: q2fy26.vol, q: q1.vol, f: 'n0' },
    { k: 'Revenue per vehicle (₹ lakh)', a: rpu(act), e: rpu(est), c: null, y: rpu(q2fy26), q: rpu(q1), f: 'n2' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT, standalone (₹ cr)', a: sa.pat, e: null, c: sa.cons, y: sa.y, q: sa.q1, f: 'n0' },
    { k: 'EPS, consolidated (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2 volume (already reported) x FY27E revenue per vehicle (₹${r1(F0.revPerUnit[0] / 1e5 * 100) / 100} lakh); EBITDA = FY27E less Q1 less H2 at ~11% margin, i.e. ${r1(mg(est))}% for Q2; other income and depreciation = FY27E less Q1, spread evenly; tax 24%. Consensus = Reuters poll for standalone PAT (only consensus figure found). Company's own margin measure (operating EBITDA on net sales) was 9.4% (Q1: 8.6%).`,
  src: [SRC.scr, SRC.upstox, SRC.nt, SRC.acp],
};

const ops = {
  // The page labels these columns "QoQ CC" / "YoY CC" (built for TCS): here they are QoQ / YoY volume growth.
  verticals: [['Domestic wholesale, ex-OEM (volume)', null, 37.8], ['18% GST portfolio (small cars)', null, 35.9], ['40% GST portfolio (Victoris, Brezza etc.)', null, 39.6], ['Utility vehicles (volume)', null, 68.2]],
  geos: [['Domestic incl. OEM supplies (volume)', r1((588535 / 557988 - 1) * 100), null], ['Exports (volume)', r1((108119 / 124736 - 1) * 100), -2.1], ['Total (volume)', r1((act.vol / q1.vol - 1) * 100), 26.5]],
  kpis: [
    ['Total volume (units)', n0(act.vol), n0(q1.vol), 'Record quarter; +26.5% YoY. Growth columns above are volume, not constant currency'],
    ['Exports (units)', '108,119', '124,736', 'Shipping disruption (West Asia), e Vitara changeover for Europe; export revenue ~₹9,000 cr'],
    ['Domestic market share (%)', '40.8', '–', '+2.2 pp YoY; 51% of India\'s PV exports in H1'],
    ['Revenue per vehicle (₹ lakh)', r1(rpu(act) * 100) / 100 + '', r1(rpu(q1) * 100) / 100 + '', 'Flat: price tranches (>1% in total) offset by small-car mix; discounts flat QoQ'],
    ['Operating EBITDA / net sales (%)', '9.4', '8.6', 'Company measure (standalone); consolidated EBITDA / revenue 8.9%'],
    ['Other income (₹ cr)', n0(act.oi), n0(q1.oi), 'Mark-to-market losses on the invested surplus'],
    ['Retail sales (units)', '~537,000', '–', 'Network inventory ~17 days (incl. transit)'],
    ['Pending orders (units)', '~200,000', '–', '~270,000 by Dussehra (20-Oct); festive retail +30% YoY'],
    ['Capacity added in H1 (units/yr)', '500,000', '–', 'Kharkhoda line (250k) and Hansalpur line 4 (250k)'],
    ['First-time buyers (%)', '51', '–', 'Replacement 22%, additional car 27%'],
  ],
  src: [SRC.call, SRC.upstox, SRC.scr],
};

const quotes = [
  ['Rahul Bharti, CIRO', 'So, given the confidence, we think at least a 10% growth in H2 should be possible in domestic sales.', 'call'],
  ['Rahul Bharti, CIRO', 'And let\'s keep in mind that exports is almost flattish. So, overall growth will be less than 10%, maybe somewhere between 7 to 10%.', 'call'],
  ['Rahul Bharti, CIRO', 'Of course, we need to recover our margins. However, some commodity headwinds and we particularly see a risk in steel ...', 'call'],
  ['Rahul Bharti, CIRO', 'Instead of taking a short-term knee-jerk reaction, we could possibly wait for a quarter and see where the commodity stabilizes.', 'call'],
  ['Arnab Roy, CFO', '... we have taken three tranches of that already, amounting to little over 1% already.', 'call'],
  ['Arnab Roy, CFO', 'There are too many moving pieces to make a prediction at this point.', 'call'],
  ['Rahul Bharti, CIRO', 'Pending customer orders actually increased despite these retail sales from around 200,000 units at the end of September to approximately 270,000 units by Dussehra ...', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t.replace(/ \(.*$/, '') }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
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
    ['Volume growth (%)', [15, 7, 7.5], [16.5, 6, 7.5]],
    ['Revenue per vehicle growth (%)', [2, 3, 3], [1.5, 3, 3]],
    ['EBITDA margin (%)', [10, 11.4, 12], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
    ['Treasury yield (%)', [6.4, 6.4, 6.4], [5.8, 6.4, 6.4]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MARUTI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record volumes, slow margin repair and a mark-to-market hit: estimates cut 6-13%, BUY retained',
  verdict: `A miss: volumes were known, but EBITDA came in ${Math.abs(r1((act.ebitda / est.ebitda - 1) * 100))}% below our path and PAT ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below (standalone PAT 22% below the Reuters poll). We cut FY27-29E EPS by ${Math.abs(chgE(0))}% / ${Math.abs(chgE(1))}% / ${Math.abs(chgE(2))}% and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+26% YoY, +1.7% QoQ) on record volume of ${n0(act.vol)} units (+26.5%); domestic share 40.8% (+2.2 pp). Revenue per vehicle was flat QoQ at ₹${r1(rpu(act) * 100) / 100} lakh: a little over 1% of list-price increases was absorbed by the small-car mix. Exports fell 2% YoY on shipping disruption.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1: ${r1(mg(q1))}%; our path ${r1(mg(est))}%). The company's measure rose 80 bp to 9.4% of net sales, but 60 bp of that was fixed-cost absorption from inventory build, which reverses in Q3. Forex (-40 bp), commodities (-30 bp) and other expenses (-50 bp) took back most of the price gain.`,
    `Other income collapsed to ₹${n0(act.oi)} cr (Q1: ₹${n0(q1.oi)} cr) on mark-to-market losses, and depreciation rose 10% QoQ on new lines: PAT ₹${n0(act.pat)} cr (-26% YoY) against our ₹${n0(est.pat)} cr.`,
    `What changed: demand is stronger than we modelled (order book 270,000 units; H2 domestic +10% guided), but the margin recovery is slower, as management will "wait for a quarter" on price while steel and copper rise. FY27E volume +16.5% (was 15%), EBITDA margin 9.0% / 10.5% / 11.5% for FY27-29E (was 10.0% / 11.4% / 12.0%); the 25x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis had two legs: GST-led demand for the segment Maruti owns, and a cyclical margin recovery from the Q1 low. Q2 strengthened the first leg (record volumes, share +2.2 pp, an order book that grew through the festive season, 51% first-time buyers) and weakened the second. The margin rose only 40-80 bp QoQ depending on the measure, and part of that is a one-quarter inventory effect. The Q2/Q3 margin "below 10%" was the red flag we listed at initiation; it has now happened for Q2.',
    'We now model H2 margin of ~9.5% (was ~11%): commodities stay in "a similar zone", steel is the risk, Q2\'s 60 bp absorption benefit reverses, and pricing is calibrated rather than catch-up. FY28E 10.5% assumes the price-cost gap closes over the next few quarters and operating leverage from the 500,000 units of new capacity; FY29E 11.5% stays below the 13% of FY24-25 (EV launches, depreciation on new plants). The mid-term 10% operating EBIT guide for the parent (≈13% EBITDA) is not in our numbers.',
    'Volumes go up and realisation down: H2 total growth of ~7.4% (management: 7-10%) lifts FY27E volume to ~2.82 mn units (+16.5%); FY28E growth is trimmed to 6% on the higher base and the hatchback risk once the GST boost laps. Revenue per vehicle grows 1.5% in FY27E (was 2%). Other income is cut ~₹470 cr for FY27E after the MTM loss. Net: FY27E EPS -13%, FY28E -10%, FY29E -6%.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25x Sep-28E EPS: Maruti's five-year median one-year-forward P/E, set at initiation) and roll nothing forward: five days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 28-Oct-2026 close of ₹${n0(M.price.last)}; the stock rose 2.0% on results day and 1.1% on 28-Oct. Post-results street targets run from ₹13,046 (Nomura, Neutral) to ₹14,800 (Motilal Oswal, Buy, 26x FY28E); Jefferies ₹13,500, JM Financial ₹14,170 (25x Sep-28E), Choice ₹13,500. Ours sits inside the range.`,
    scen: [['Bear', SC.bear.tp, '21x: GST demand unwinds in FY28, steel and yen keep margin near 9%'], ['Base', V.tp, '25x Sep-28E'], ['Bull', SC.bull.tp, '28x: share above 42%, commodities ease, margin back above 12% by FY29']],
  },
  risks: [
    'Commodities: steel (minimum import price), copper and precious metals keep rising while Maruti holds back on price.',
    'Demand: the GST-led small-car boom fades in FY28 against a high base; hatchbacks and vans (~58% of volume per Nomura) are most exposed.',
    'Treasury: other income is ~30% of PBT and marked to market; rising bond yields hit reported profit again.',
    'Forex: yen and dollar costs (royalty, imported parts) cost 40 bp of margin in Q2.',
    'Exports: shipping disruption, Mexico duty increase (20% to 50%), e Vitara changeover for Europe.',
    'Upside risks: faster price action, commodity relief, or a higher medium-term industry growth estimate (due Dec-Jan).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results, earnings call and results-day news, post-results broker notes reported on 28-Oct, and the 28-Oct closing price (Screener.in daily series). The exchange filings on BSE could not be fetched (automated access refused).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MARUTI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chgE(0)}/${chgE(1)}/${chgE(2)}%`);
