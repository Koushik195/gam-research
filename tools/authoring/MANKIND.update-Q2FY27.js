// Mankind Pharma Q2FY27 results update (dated 27-Oct-2026, the trading day after the 26-Oct-2026 results and call).
// Writes data/raw/MANKIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/MANKIND.json; old estimates are the initiation's, from history.json.
// Usage: node src/model.js MANKIND && node tools/authoring/MANKIND.update-Q2FY27.js && node src/model.js MANKIND
// Do NOT run tools/authoring/MANKIND.js after this: it would rewrite the 30-Sep-2026 initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MANKIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MANKIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`MANKIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, AS = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 27-Oct-2026 close). Results and deck filed 26-Oct-2026 (15:27 IST); call 26-Oct-2026 17:00 IST.
const SRC = {
  ppt: { t: 'Mankind Pharma Q2 & H1FY27 investor presentation, filed with BSE/NSE 26-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=0d0811d0-9f4d-4ef3-8e2f-6c124ce5ba1d.pdf' },
  call: { t: 'Mankind Pharma Q2 & H1FY27 earnings call, 26-Oct-2026 17:00 IST (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=d15162b8-1f50-47af-b185-31d2393e6cae.pdf' },
  news: { t: 'Indian Pharma Post, 26-Oct-2026: "Mankind Pharma\'s Q2 profit jumps 38% as revenue rises 17% to Rs 4,338 Cr"', url: 'https://www.indianpharmapost.com/news/mankind-pharmas-q2-profit-jumps-38-as-revenue-rises-17-to-rs-4338-cr-22260' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closing prices', url: 'https://www.screener.in/company/MANKIND/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions as of 30-Sep-2026): FY27E line growth applied to
// Q2FY26 (domestic ex-CH +11%, consumer +7%, exports +20%); EBITDA margin 26.0% (FY27E; gross margin was expected to
// compress from Q2); D&A, finance cost and other income = FY27E less Q1 actual, spread over three quarters; tax 25.3%.
const I = { dep: 931, int: 368, oi: 227, tax: 25.3 }, Q1A = { dep: 226, int: 110, oi: 49 };
const est = { dom: 2958 * 1.11, ch: 226 * 1.07, exp: 513 * 1.20 };
est.rev = est.dom + est.ch + est.exp; est.ebitda = est.rev * 0.26;
est.pbt = est.ebitda - (I.dep - Q1A.dep) / 3 - (I.int - Q1A.int) / 3 + (I.oi - Q1A.oi) / 3;
est.pat = est.pbt * (1 - I.tax / 100); est.eps = est.pat / sh; est.gm = null;
const act = { rev: 4338, dom: 3428, ch: 229, exp: 681, gp: 3134, ebitda: 1175, pat: 716, eps: 17.2 };
const q1 = { rev: 4031, dom: 3180, ch: 246, exp: 605, gp: 4031 * 0.728, ebitda: 1060, pat: 574, eps: 13.7 };
const q2fy26 = { rev: 3697, dom: 2958, ch: 226, exp: 513, gp: 3697 * 0.713, ebitda: 924, pat: 520, eps: 12.4 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Domestic ex-consumer (₹ cr)', a: act.dom, e: est.dom, c: null, y: q2fy26.dom, q: q1.dom, f: 'n0' },
    { k: 'Consumer healthcare (₹ cr)', a: act.ch, e: est.ch, c: null, y: q2fy26.ch, q: q1.ch, f: 'n0' },
    { k: 'Exports (₹ cr)', a: act.exp, e: est.exp, c: null, y: q2fy26.exp, q: q1.exp, f: 'n0' },
    { k: 'Gross margin (%)', a: 72.2, e: null, c: null, y: 71.3, q: 72.8, f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: 27.1, e: 26.0, c: null, y: 25.0, q: 26.3, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'Diluted EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E line growth on Q2FY26 (domestic ex-CH +11%, consumer +7%, exports +20%), EBITDA margin 26.0%, D&A/finance cost/other income = FY27E less Q1 spread over three quarters (₹${n0((I.dep - Q1A.dep) / 3)} / ${n0((I.int - Q1A.int) / 3)} / ${n0((I.oi - Q1A.oi) / 3)} cr), tax 25.3%. No pre-results consensus found. Company EBITDA (Screener operating profit ₹1,171 cr); PAT as reported (₹711 cr to owners).`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const ops = {
  verticals: [['Domestic ex-consumer (Rx incl. BSV India)', 7.8, 15.9], ['Consumer healthcare', -6.9, 1.2], ['Exports (incl. BSV international)', 12.6, 32.7], ['Total revenue', 7.6, 17.3]],
  geos: [['India (domestic incl. consumer)', 6.7, 14.8], ['International (total)', 12.6, 32.7], ['BSV international', null, 34], ['Mankind US', null, 29], ['Mankind other markets', null, 37]],
  kpis: [
    ['IQVIA secondary growth vs IPM (%)', '15.7 vs 14.2', '12.7 vs 13.0', '1.1x the market (IPM ex-tirzepatide); first outperformance in several quarters'],
    ['Volume growth (%)', '6.2', '4.7', 'FY25 0.5%, FY26 2.3%; 1.2x the IPM on volume'],
    ['Chronic share, ex-BSV (%)', '37.4', '36.6 (Q2FY26)', 'Cardiac +18.7%, anti-diabetic +15.8%; target 50% in 4-5 years'],
    ['Gross margin (%)', '72.2', '72.8', '+90 bp YoY: price, chronic mix, GST-transition base'],
    ['R&D (% of sales)', '2.5', '2.9 (Q2FY26)', 'FY27 guided near 3% incl. Armed Cell Therapeutics'],
    ['Hospital revenue growth YoY (%)', '23', 'n.a.', 'Specialist engagement, targeted launches'],
    ['Brand families > ₹100 cr', '26 (MAT Sep-26)', '22 (FY26)', '> ₹50 cr: 63 (54)'],
    ['Net debt (₹ cr)', '2,639', '3,377', '0.6x TTM adj. EBITDA; acquisition debt repaid by FY28'],
    ['CFO / EBITDA, H1 (%)', '81', '92 (H1FY26)', 'Working capital 51 days TTM (46)'],
    ['Capex, H1 (₹ cr)', '412', '', '4.9% of revenue vs 6-7% guided for FY27'],
  ],
  src: [SRC.ppt, SRC.call],
};
ops.src[0] = { ...SRC.ppt, t: SRC.ppt.t + '. Growth columns are reported rupee growth (exports ~20% in constant currency per management); BSV/US/other-market splits YoY only' };

const quotes = [
  ['Rajeev Juneja, Vice Chairman & MD', 'Our secondary sales grew by 15.7%, representing a 1.1x outperformance versus the IPM growth of 14.2% excluding tirzepatide. This was largely driven by a 1.2x volume outperformance.', 'call'],
  ['Prakash Agarwal, President, Strategy & IR', 'In terms of outperforming the market, it would be around 1.1 to 1.2x, which we can see in next two quarters.', 'call'],
  ['Ashutosh Dhawan, Global CFO', 'As far as the margin guidance is concerned, so we would like to maintain the same guidance, 25.5 to 26.5%.', 'call'],
  ['Ashutosh Dhawan, Global CFO', 'We expect the R&D spend to be at the upper end of the guidance, which will be close to 3% of the revenue with accounting for the impact of ACTx in the R&D.', 'call'],
  ['Rajeev Juneja, Vice Chairman & MD', 'We are unhappy with our own performance in consumer business ... Right now, this year we expect that growth will be in single-digit.', 'call'],
  ['Sheetal Arora, CEO', 'We gave the guidance of 20% growth rate on a constant currency dollar basis for the export and the actual growth is coming to upward of 30% and the delta is driven because of the currency exchange benefit.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const BL = AS.businessLines.growth;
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
    ['Domestic ex-consumer growth (%)', [11, 11, 10.5], BL.domesticRx],
    ['Consumer healthcare growth (%)', [7, 9, 9], BL.consumer],
    ['Exports growth (%)', [20, 14, 13], BL.exports],
    ['EBITDA margin (%)', [26, 26.5, 26.8], F.ebitda.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};
const chg = i => (ne[i] / oe[i] - 1) * 100;

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'MANKIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'India Rx back ahead of the market; a clean beat on growth and margin. EPS up 5-7%, BUY retained',
  verdict: `A beat: revenue 5% and PAT 18% above our path. We raise FY27-29E EPS by ${r1(chg(0))}% / ${r1(chg(1))}% / ${r1(chg(2))}% and the target by ${Math.round((V.tp / prev.tp - 1) * 100)}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+17.3% YoY, +7.6% QoQ) vs our ₹${n0(est.rev)} cr. Domestic ex-consumer +15.9% (our 11%): IQVIA secondary sales +15.7% vs the market's 14.2%, on 6.2% volume growth, with cardiac +19% and anti-diabetic +16%. Exports +32.7% (~20% constant currency plus the weaker rupee).`,
    `EBITDA margin 27.1% (+210 bp YoY; our 26.0%): gross margin +90 bp, R&D 40 bp lower at 2.5% of sales, 80 bp of operating leverage. PAT ₹${n0(act.pat)} cr (+37.7%) vs our ₹${n0(est.pat)} cr, despite a 23% tax rate (17% a year ago) after the tax holiday ended.`,
    'The weak spot is consumer healthcare: +1.2% YoY, and management now expects single-digit growth for FY27 (it guided high single to low double digit) with a leadership overhaul promised.',
    `What changed: the domestic franchise has turned (1.1-1.2x the market guided for the next two quarters) and net debt fell to ₹2,639 cr. We lift FY27E revenue growth to ${r1(AS.revenueGrowth[0])}% (was 12.1%) and margin to 26.5%; the 43x adjusted P/E on Sep-28E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that Mankind\'s domestic engine was healing after two years of field-force disruption; Q2 is the first quarter where it shows in market share: secondary growth of 15.7% against 14.2% for the market, volumes up 6.2% (FY25 0.5%), and growth spread across chronic (cardiac, diabetes, respiratory 1.9x the market) and the acute recovery (gastro, vitamins, anti-infectives improving QoQ). Part of the 15.9% is an easy base (Q2FY26 domestic grew ~5%; the two-year CAGR is ~11%), so we model +13% for H2 rather than the Q2 rate.',
    'Margins: 26.7% in H1 against a 25.5-26.5% guide that management kept. R&D steps up to ~3% of sales as Armed Cell Therapeutics (CAR-T, 70% stake, EUR48m committed to FY28) consolidates, and Q2 is seasonally strong, so we take FY27E to 26.5% (H2 ~26.3%) and FY28-29E to 26.9% / 27.1% on operating leverage, which management says will keep lifting margins.',
    'Below EBITDA, finance cost ran ahead of our path (₹215 cr in H1) but other income was higher and the tax rate lower (24% in H1). Net debt fell ₹738 cr in the quarter; the acquisition debt is due to be repaid by FY28. Consumer healthcare is cut to +3.3% for FY27E; it is ~5% of revenue, so the cut costs little.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x reported Sep-28E EPS ₹${r1(pe.metric)} (= 43x EPS before BSV amortisation)`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: 43x Sep-28E EPS before the BSV acquisition amortisation (Mankind's median forward P/E since Nov-2023 x the pharma sector factor of 1.110, derived at initiation). On reported EPS that is ${pe.mult}x (was 47.31x): the fixed ~₹7.4 a share amortisation add-back is a smaller share of the higher EPS. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 27-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose 8.2% on 27-Oct (from ₹2,312 on 26-Oct) and is back to its 30-Sep level of ₹2,504. The DCF (₹${n0(dcf.value)}) remains well below the price: the multiple embeds a long runway of mid-teens growth.`,
    scen: [['Bear', SC.bear.tp, '38.5x adjusted: outperformance fades back to the market, margin stalls near 26%'], ['Base', V.tp, '43x adjusted Sep-28E EPS'], ['Bull', SC.bull.tp, '46.5x adjusted: 1.2x the market sustained, BSV compounding 20%+, margin toward 28%']],
  },
  risks: [
    'Domestic outperformance is partly base-driven; a reversion to market growth (Q2FY26 base was weak) would cut FY28E EPS.',
    'Consumer healthcare keeps lagging (4 years of sluggish growth); leadership changes take longer to show.',
    'Pharma marketing rules: the Supreme Court-mandated committee on UCPMP (hearing 29-Jan-2027) could restrict promotion.',
    'R&D and CAR-T (Armed Cell Therapeutics) spend rises beyond ~3% of sales after FY28, or clinical results disappoint.',
    'Rupee strength reverses the export tailwind (~10-13 pp of Q2 export growth); price controls (NLEM) on key brands.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results, investor presentation and earnings call, results-day news, and the 27-Oct closing price (Screener.in daily series). No pre-results consensus poll was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MANKIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}; EPS chg ${[0, 1, 2].map(i => r1(chg(i))).join('/')}`);
