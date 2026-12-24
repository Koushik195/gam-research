// Tata Technologies Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results and call).
// Writes data/raw/TATATECH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/TATATECH.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TATATECH && node tools/authoring/TATATECH.update-Q2FY27.js && node src/model.js TATATECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATATECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATATECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`TATATECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 15-Oct-2026 close).
const SRC = {
  ppt: { t: 'Tata Technologies Q2FY27 investor presentation, filed with BSE/NSE 14-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6c96a962-0e68-42aa-b653-8cf31b67ef13.pdf' },
  call: { t: 'Tata Technologies Q2FY27 earnings call, 14-Oct-2026 (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/043e9a8c-acc0-45a3-9570-ffcc69fef87d.pdf' },
  pl: { t: 'Prabhudas Lilladher, Q2FY27 result update, 14-Oct-2026 (Reduce, TP Rs670)', url: 'https://www.plindia.com/pl-research/tata-technologies-tatatech-in-q2fy27-result-update-growing-deal-velocity-but-all-positives-are-priced-in-reduce/' },
  angel: { t: 'Angel One, 15-Oct-2026 12:37 IST (share-price reaction)', url: 'https://www.angelone.in/news/stocks/tata-technologies-share-price-in-focus-reports-28-4-revenue-growth-in-q2-fy27' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily closes', url: 'https://www.screener.in/company/TATATECH/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions usdBuild._why / _marginWhy, 30-Sep-2026):
// Services FY27E +18% = US$565.7 m; less Q1's US$136.6 m leaves US$429.1 m for Q2-Q4, i.e. ~US$140.0 m in Q2
// (US$140-149 m a quarter). TS +12% = US$157.2 m, less Q1 US$38.8 m, Q4 seasonally strongest: ~US$38.5 m in Q2.
// INR/USD ~95.5 (the 95.3-95.8 band); EBITDA margin 16.4% (our Q2 step). Below EBITDA: a quarter of FY27E
// D&A (Rs195 cr) and other income (Rs181 cr incl. treasury yield), Q1's finance cost (Rs15 cr), 28% tax; 40.606 cr shares.
const est = { svc: 140.0, ts: 38.5 };
est.usd = est.svc + est.ts; est.rev = est.usd * 95.5 / 10; est.ebitda = est.rev * 0.164;
est.pbt = est.ebitda - 195 / 4 + 181 / 4 - 15; est.pat = est.pbt * 0.72; est.eps = est.pat / 40.606;
// Actuals: presentation (INR mn / 10 = Rs cr) and Screener (other income, interest, D&A, PBT basis).
const act = { rev: 1698.8, usd: 177.9, svc: 141.9, ebitda: 273.3, pat: 171.4, eps: 4.22 };
const q1 = { rev: 1664.6, usd: 175.4, svc: 136.6, ebitda: 267.4, pat: 180.8, eps: 4.45 };
const yago = { rev: 1323.3, usd: 150.9, svc: 115.6, ebitda: 207.8, pat: 165.5, eps: 4.08 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yago.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: yago.usd, q: q1.usd, f: 'n1' },
    { k: 'Services revenue (US$ m)', a: act.svc, e: est.svc, c: null, y: yago.svc, q: q1.svc, f: 'n1' },
    { k: 'CC growth QoQ (%)', a: 1.9, e: 1.8, c: 1.9, y: null, q: 4.3, f: 'pct', pp: true, note: 'Consensus = PL estimate ("in line")' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yago.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: 16.8, y: mg(yago), q: mg(q1), f: 'pct', bp: true, note: 'Consensus = PL estimate (actual 70 bp below)' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yago.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yago.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation (Services ~US$140 m, TS ~US$38.5 m, ₹95.5/US$, EBITDA margin 16.4%; a quarter of FY27E D&A and other income, Q1 finance cost, 28% tax). The PAT miss (${r1((act.pat / est.pat - 1) * 100)}%) is mostly below EBITDA: FX losses in other income, the new Pune office lease (D&A ₹54 cr vs ₹47 cr; finance cost ₹20 cr vs ₹15 cr). No published consensus found: the street column is PL's pre-results estimate. CC growth row: the Q1FY27 column is Q1's own QoQ growth (+4.3%, US$); GAM est. there is our implied US$ path (+1.8%).`,
  src: [SRC.ppt, SRC.call, SRC.pl, SRC.scr],
};

// Page columns are "QoQ CC" / "YoY CC"; rows note where the company gives US$ (not CC) growth.
const ops = {
  verticals: [['Total revenue', 1.9, 22.2], ['Services', 4.3, 26.2], ['Services ex-ES-Tec', null, 22.1], ['Automotive ex-ES-Tec (US$)', 7.6, 16], ['Non-automotive (US$)', 7.5, null], ['Technology Solutions (₹; CC YoY)', -6.6, 9.2]],
  geos: [['Total, organic (CC)', null, 19.1], ['Total (US$, reported)', 1.4, 17.8], ['Services (US$, reported)', 3.9, 22.8], ['Revenue (₹)', 2.1, 28.4]],
  kpis: [
    ['Services share of revenue (%)', '80', '78', 'Auto 80% / non-auto 20% of services'],
    ['Services gross margin (%)', '30.1', '30.5', 'TS gross margin 19.1% (17.5%)'],
    ['EBIT margin (%)', '14.1', '14.3', 'Incl. BMW JV share ₹11.4 cr (+20% QoQ) and deferral income ₹8.3 cr'],
    ['Headcount', '12,895', '12,579', 'Net +316 for program ramp-ups'],
    ['LTM voluntary attrition (%)', '15.6', '16.0', '−40 bp on the deck (CEO: −70 bp)'],
    ['DSO incl. unbilled (days)', '102', '97', 'Billed 63 (65), unbilled 39 (32)'],
    ['Net cash (₹ cr)', '~330', '~880', 'After ~₹475 cr dividend paid in Q2'],
    ['US$50 m+ / 10-50 m clients (LTM)', '2 / 6', '3 / 5', 'An anchor customer slipped below US$50 m ("tactical")'],
    ['Large deals in the quarter', '5', '', 'Incl. US$138 m full-vehicle program, European luxury OEM (~2.5 years)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Warren Harris, CEO & MD', 'Several large engineering engagements and full vehicle programs secured over recent quarters are now ramping, and we expect a more meaningful contribution from these programs during the second half of the year.', 'call'],
  ['Warren Harris, CEO & MD', 'We see the business and the margins associated with it expanding in Q3, even though traditionally Q3 is a soft quarter, and we expect to finish the year very strongly.', 'call'],
  ['Warren Harris, CEO & MD', 'We have positioned 18% and 20% as the North Star for our company. We\'ll continue to keep you informed of progress as we work through the year.', 'call'],
  ['Uttam Gujrati, CFO', 'Demand at ES-Tec remains subdued, particularly from its largest customer in Germany. While we anticipate some additional softness in Q3, we expect conditions to stabilize in 2027.', 'call'],
  ['Uttam Gujrati, CFO', 'Effective July 1st, 2026, revenue from these contracts is being recognized over the license term rather than upfront ... This change reduced Technology Solutions revenue by INR 12.6 crores during the quarter.', 'call'],
  ['Warren Harris, CEO & MD', 'The primary change relates to our anchor customers ... We see that as tactical. We expect to bounce back in the second half of the year.', 'call'],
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
    ['Services US$ growth (%)', [18, 10, 10], [19.5, 11, 10]],
    ['Technology Solutions US$ growth (%)', [12, 7, 7], [10, 7, 7]],
    ['INR/US$', [95.45, 96.9, 98.35], [95.45, 96.9, 98.35]],
    ['D&A (₹ cr)', [195, 202, 210], F.dep.map(Math.round)],
    ['Finance cost (₹ cr)', [60, 60, 60], F.interest.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsCut = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'TATATECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Services and deal wins strong; margin flat and below-EBITDA costs up. EPS cut 2-5%, SELL retained',
  verdict: `In line on revenue, light on margin and a 9% PAT miss vs our path. We raise FY27-28E revenue 0.6-1.4% but cut FY27-29E EPS by ${Math.abs(epsCut(2))}-${Math.abs(epsCut(0))}% and the target to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+28.4% YoY, +2.1% QoQ), US$177.9 m (+1.9% QoQ CC), in line with our ₹${n0(est.rev)} cr. Services beat (+4.3% QoQ CC to US$141.9 m vs our ~US$140 m; auto ex-ES-Tec +7.6%, non-auto +7.5%); Technology Solutions fell 6.6% QoQ (education timing and a new licence-accounting rule, ₹12.6 cr).`,
    `EBITDA margin 16.1%, flat QoQ through a >100 bp wage hike, but 30 bp below our 16.4% and 70 bp below PL. PAT ₹${n0(act.pat)} cr (+3.6% YoY) was ${Math.abs(r1((act.pat / est.pat - 1) * 100))}% below our ₹${n0(est.pat)} cr: FX losses, a new Pune office lease (D&A and finance cost up) and 29% tax.`,
    'Five large deals including a US$138 m, ~2.5-year full-vehicle program for a European luxury OEM and a North American CV platform; management expects "a couple" more wins by December and reiterates "strong double-digit" FY27 growth. ES-Tec (Germany) stays soft into Q3.',
    'What changed: the 18% exit-FY27 margin is now a "North Star". We raise Services growth (FY27E 19.5%, FY28E 11%), cut TS, margins (−30 to −20 bp) and other income, and lift D&A and interest. The 25.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter backs the growth half of our initiation thesis and not yet the margin half. Services grew 4.3% QoQ in CC in a wage-hike quarter, deal flow is the best since listing (a turnkey European luxury program follows the Japanese OEM program), and both auto and non-auto grew ~7.5% QoQ ex-ES-Tec. Against that, ES-Tec and an anchor customer (US$50 m+ bucket fell from 3 to 2) are soft, and Technology Solutions is lumpy and now books part of its licence revenue over time.',
    `Margins: management kept 16.1% through the wage hike but leaned on subcontractors to staff the ramps, and stopped short of repeating the 18% exit-FY27 figure. We now model Q3/Q4 at ~16.5% / 17.2% (FY27E 16.5%, was 16.8%) and 17.2% / 17.6% for FY28-29E. Below EBITDA, the Pune office adds ~₹17 cr a year of D&A and ₹15-20 cr of finance cost, and FX no longer helps other income: these, not revenue, drive the EPS cut (FY27E ${epsCut(0)}%, FY28E ${epsCut(1)}%).`,
    'Revenue: we now model Services at ~US$145 m in Q3 and ~US$149 m in Q4 (US$573 m, +19.5%) and TS at US$155 m (+10%), giving US$727 m (+17.3%) and ₹6,942 cr for FY27E. FY28E Services +11% (was 10%): the European program alone is worth ~US$55 m a year at full run-rate. INR/USD is unchanged (Q2 realised ₹95.5, on our path).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (25.5x P/E on Sep-28E EPS, set at initiation from Tata Technologies' own forward-P/E history less the IT peers' de-rating): the quarter changes earnings, not the evidence on the multiple. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 15-Oct-2026 close of ₹${n0(M.price.last)}; the stock closed ₹745.55 on 14-Oct (+4.1% from 9-Oct, ahead of the results) and slipped 0.6% on the day after. Street targets after the results run from ₹535 (Kotak, Sell) through ₹660 (JPMorgan, Neutral) and ₹670 (PL, Reduce) to ₹860 (ICICI Securities, Buy): we sit inside the range, near its low end.`,
    scen: [['Bear', SC.bear.tp, '23.5x: anchor and German budgets cut, ramps slip, margin stays ~16%'], ['Base', V.tp, '25.5x Sep-28E'], ['Bull', SC.bull.tp, '40x: all ramps land, aerospace scales, margin to 18%+']],
  },
  risks: [
    'Upside risk to our SELL: the full-vehicle wins convert faster (management expects more by December) and margins reach the 18% North Star in FY28.',
    'Anchor concentration: Tata Motors/JLR spending (an anchor customer already softened in Q2).',
    'Germany: ES-Tec and VW/BMW restructuring; softer Q3 flagged.',
    'Technology Solutions: education site delays and the licence-accounting change make the segment lumpy.',
    'Rupee moves and FX losses in other income; subcontractor costs during ramps.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 15-Oct-2026: the 14-Oct-2026 results, investor presentation and earnings call, results-day broker notes and news, and the 15-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATATECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
