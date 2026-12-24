// Cipla Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results and call).
// Writes data/raw/CIPLA/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/CIPLA.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js CIPLA && node tools/authoring/CIPLA.update-Q2FY27.js && node src/model.js CIPLA
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'CIPLA', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'CIPLA.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = { // initiation drivers (30-Sep-2026), for the drivers table
  revenueGrowth: [8.92, 11.45, 7.98], india: [11, 10, 10], usUsd: [775, 900, 920], africa: [5.4, 8, 8], row: [10, 8, 8],
  ebitdaMargin: [18.5, 21, 21], taxRate: [26, 26, 26],
};
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`CIPLA model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 28-Oct-2026).
const SRC = {
  ppt: { t: 'Cipla Q2FY27 investor presentation, filed with BSE/NSE 27-Oct-2026 (13:25 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6eae672f-e610-445c-967b-f13445776fd9.pdf' },
  call: { t: 'Cipla Q2FY27 earnings call, 27-Oct-2026 (afternoon; transcript filed with BSE/NSE 30-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/b3ecbdbf-929d-4e28-9598-94a0069417b4.pdf' },
  ups: { t: 'Upstox, "Cipla Q2 FY27 results", 27-Oct-2026 14:02 IST (results, intraday share price)', url: 'https://upstox.com/news/market-news/stocks/cipla-q2-fy-27-results-net-profit-declines-35-yo-y-firm-invests-423-crore-in-r-and-d/article-202461/' },
  pl: { t: 'Prabhudas Lilladher Q2FY27 result update, 28-Oct-2026 (Accumulate, TP ₹1,450; Q2 estimates)', url: 'https://plindia.com/ResReport/CIPLA-28-10-26-PL.pdf' },
  tl: { t: 'Trendlyne broker reports: Motilal Oswal Neutral ₹1,450 (27-Oct-2026), ICICI Securities Buy ₹1,610 (28-Oct-2026)', url: 'https://trendlyne.com/research-reports/stock/268/CIPLA/cipla-ltd/' },
  prior: { t: 'Cipla Q2FY26 and Q1FY27 investor presentations (BSE filings, Nov-2025 and Jul-2026): base-period business figures', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/3c3c9b3f-1feb-4568-952f-3cf9736654fe.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (28-Oct-2026 close ₹1,365.6)', url: 'https://www.screener.in/company/CIPLA/consolidated/' },
};

// GAM's Q2 estimate = the path implied by the initiation's FY27E after Q1. Revenue: the remaining nine months of
// FY27E (₹30,675 cr less Q1's ₹7,119 cr) on a constant QoQ growth rate g (Q1 x [(1+g)+(1+g)^2+(1+g)^3] = ₹23,556 cr).
// EBITDA margin: the initiation said H2-weighted, rising every quarter from Q1's 16.7%; we take equal quarterly
// steps d so that Q2-Q4 EBITDA sums to FY27E less Q1 (₹5,675 - 1,192 cr). Other income, depreciation, interest =
// a third of FY27E less Q1 (₹743 / 1,270 / 65 cr less ₹211 / 304 / 17 cr); tax 26%; PAT attributable; EPS on 80.78 cr shares.
const I = { sales: init.estimates.sales[0], ebitda: init.estimates.ebitda[0], oi: 743, dep: 1270, int: 65, tax: 26 };
const q1 = { rev: 7119, ebitda: 1192, oi: 211, dep: 304, int: 17, pat: 789, usd: 162, india: 3452, africa: 103, emeu: 106 };
const rest = I.sales - q1.rev; let g = 0.03;
for (let k = 0; k < 60; k++) { const s = q1.rev * ((1 + g) + (1 + g) ** 2 + (1 + g) ** 3); g += (rest - s) / (q1.rev * 6); }
const R = [1, 2, 3].map(k => q1.rev * (1 + g) ** k), m1 = q1.ebitda / q1.rev;
const d = (I.ebitda - q1.ebitda - m1 * rest) / (R[0] + 2 * R[1] + 3 * R[2]);
const est = { rev: R[0], ebitda: R[0] * (m1 + d), usd: 180, india: 3146 * 1.11 };
est.pat = (est.ebitda + (I.oi - q1.oi) / 3 - (I.dep - q1.dep) / 3 - (I.int - q1.int) / 3) * (1 - I.tax / 100); est.eps = est.pat / sh;
const act = { rev: 7404, ebitda: 1388, oi: 151, pat: 878, eps: 10.86, usd: 172, india: 3516, africa: 123, emeu: 101 };
const q2fy26 = { rev: 7589, ebitda: 1895, pat: 1351, eps: 16.73, usd: 233, india: 3146, africa: 134, emeu: 110 };
const q1x = { ...q1, eps: 9.77 };
const cons = { rev: 7748.2, ebitda: 1486.5, pat: 1002.4 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, ex other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: mg(cons), y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1x.eps, f: 'n2' },
    { k: 'One India (₹ cr)', a: act.india, e: est.india, c: null, y: q2fy26.india, q: q1.india, f: 'n0' },
    { k: 'North America (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
  ],
  note: `GAM est. = the path implied by the initiation's FY27E after Q1 (revenue +${r1(g * 100)}% QoQ, EBITDA margin rising in equal steps from Q1's 16.7% to ${r1(mg(est))}% in Q2, tax 26%); One India +11% YoY and North America US$180 m are the initiation's stated Q2 figures. Consensus = Prabhudas Lilladher's Q2 estimate (28-Oct-2026 note); no poll was found. Q2 PAT is after a ₹26 cr minority loss (profit for the period ₹852 cr); other income ₹151 cr (Q2FY26 ₹269 cr).`,
  src: [SRC.ppt, SRC.call, SRC.pl, SRC.scr, SRC.prior],
};

const pc = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['One India (₹)', pc(act.india, q1.india), pc(act.india, q2fy26.india)],
    ['North America (US$)', pc(act.usd, q1.usd), pc(act.usd, q2fy26.usd)],
    ['One Africa (US$)', pc(act.africa, q1.africa), pc(act.africa, q2fy26.africa)],
    ['Emerging Markets & Europe (US$)', pc(act.emeu, q1.emeu), pc(act.emeu, q2fy26.emeu)],
    ['Consumer health, India (₹)', pc(427, 481), pc(427, 404)],
  ],
  geos: [
    ['Revenue from operations (₹)', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['EBITDA (₹)', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['PAT, attributable (₹)', pc(act.pat, q1.pat), pc(act.pat, q2fy26.pat)],
    ['India Rx, secondary (IQVIA YTD Sep-26)', null, 15],
    ['South Africa private, secondary (IQVIA MAT Aug-26; market +5.0%)', null, 6.5],
  ],
  kpis: [
    ['Business mix (% of revenue)', 'India 48 / N. America 22 / Africa 16 / EMEU 13 / API 1', 'India 48 / N. America 22', 'North America was 27% in Q2FY26 (before gRevlimid ended)'],
    ['Gross margin (%)', '64.4', '~62.5', 'Mix (CFO); −266 bp YoY per PL'],
    ['R&D (₹ cr; % of revenue)', '423 (5.7%)', '486 (6.8%)', 'Below the 6-7% full-year guide; ₹539 cr in Q2FY26'],
    ['Other expenses (₹ cr)', '1,908', '', 'Launch and manufacturing-readiness spend ahead of H2 launches'],
    ['Effective tax rate (%)', '27.2', '27.3', 'FY27 guide 27-27.5% (CFO)'],
    ['Net cash (₹ cr)', '9,823', '', '₹10,526 cr at Mar-26 before the ₹1,050 cr dividend; debt incl. leases ₹699 cr'],
    ['India: chronic mix (IQVIA MAT Sep-26, %)', '60.3', '', '18 launches in Q2; Yurpeak (tirzepatide) No.2 GLP-1 brand'],
    ['US ANDAs/NDAs: approved / tentative / pending', '191 / 44 / 46', '', '45-50 US filings planned over three years (~10 a year historically)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.prior, SRC.pl],
};

const quotes = [
  ['Dinesh Jain, Global CFO', 'The EBITDA margin, excluding the other income, stood at 18.7% for the quarter, reflecting a sequential improvement of 200 basis points ... we remain confident of continuing this trajectory over the remainder of the year.', 'call'],
  ['Dinesh Jain, Global CFO', 'We are maintaining both the guidance that the exit run rate for the U.S. would be $1 billion. And for the EBITDA guidance for the full year will be 18.5% to 20%.', 'call'],
  ['Achin Gupta, MD & Global CEO', '[gAdvair] is getting launched in Q3 ... Normally, we expect to launch immediately upon approval. It has taken a couple of months longer.', 'call'],
  ['Achin Gupta, MD & Global CEO', '[gVentolin] is a function of the supply ramp-up ... It will be an exponential increase from where we are.', 'call'],
  ['Achin Gupta, MD & Global CEO', 'Lanreotide we don\'t anticipate [for] this financial year ... both of these are not included in our exit run rate of USD 1 billion.', 'call'],
  ['Achin Gupta, MD & Global CEO', 'On the tender front, we had lost one of the tenders, which we contested in the courts and there\'s a favorable ruling, which has just come out a few days back.', 'call'],
  ['Dinesh Jain, Global CFO', '[Tax rate] will be in the range of 27% to 27.5%.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const epsChg = i => r1((ne[i] / oe[i] - 1) * 100);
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
    ['Revenue growth (%)', A0.revenueGrowth, AS.revenueGrowth],
    ['One India growth, ₹ (%)', A0.india, AS.businessLines.growth.india],
    ['North America revenue (US$ m)', A0.usUsd, AS.businessLines.usdMn],
    ['One Africa growth, ₹ (%)', A0.africa, AS.businessLines.growth.africa],
    ['Rest of world (EMEU + API) growth, ₹ (%)', A0.row, AS.businessLines.growth.row],
    ['EBITDA margin (%)', A0.ebitdaMargin, AS.ebitdaMargin],
    ['Tax rate (%)', A0.taxRate, AS.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'CIPLA', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin recovers as guided, but the US ramp slips a quarter. Estimates cut 3-5%, target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `In line with our path on revenue and PAT, ahead on margin; a miss against the street (PL: revenue −4%, EBITDA −7%). The US launches arrive later, so we cut FY27-29E EPS by ${Math.abs(epsChg(0))}% / ${Math.abs(epsChg(1))}% / ${Math.abs(epsChg(2))}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the upside is ${r1(up)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−2.4% YoY, +4.0% QoQ), ${r1(Math.abs(act.rev / est.rev - 1) * 100)}% ${act.rev < est.rev ? 'below' : 'above'} our path and 4.4% below PL's estimate. One India hit a record ₹3,516 cr (+12% YoY; Rx +15% on IQVIA, GLP-1s and chronic launches); North America US$172 m (+6% QoQ, our path US$180 m); One Africa US$123 m (−8% YoY, South African tender loss) and EMEU US$101 m (−8% YoY).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin 18.7% (+200 bp QoQ, our path ${r1(mg(est))}%), helped by a 64.4% gross margin and R&D of only 5.7% of sales (guide 6-7%). EBITDA beat our path by ${r1((act.ebitda / est.ebitda - 1) * 100)}%, but PAT ₹${n0(act.pat)} cr (−35% YoY) is only ${r1((act.pat / est.pat - 1) * 100)}% above it: other income fell to ₹151 cr, depreciation rose to ₹345 cr and tax was 27.2%.`,
    'Guidance unchanged: FY27 EBITDA margin 18.5-20% and a US$1 bn US exit run-rate, now resting on gVentolin supply, gAdvair (launch slipped to Q3, the first DPI from the new US plant) and three approvals still pending (two respiratory, one peptide). Lanreotide is out of FY27. InvaGen Long Island: zero 483 observations.',
    `What changed: we push the US ramp out a quarter (US$750 / 880 / 910 m in FY27-29E, was US$775 / 900 / 920 m), lower Africa and EMEU, raise India, take tax to 27-27.25% and FY28E margin to 20.5% (was 21%). The 26.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter is the first step of the H2-weighted recovery management promised, and the step was a little larger than our path: margin +200 bp to 18.7% (our ${r1(mg(est))}%), revenue +4% QoQ. India is doing better than our initiation assumed (+12% for a second quarter, with GLP-1 tirzepatide growing 5-10% a month); the rest of the international book (South Africa tender, EMEU) is doing worse. The margin is a little flattered: at the 6-7% R&D guide, Q2 R&D would have been ₹20-100 cr higher, i.e. a margin of 17.5-18.4%, i.e. no better than our path.',
    'The US is still the swing factor, and the evidence moved against speed, not against the thesis. gAdvair was approved in July but ships only in Q3; gVentolin is supply-limited in a new plant; the three pending approvals have no dates. Reaching the US$1 bn exit run-rate needs ~US$250 m in Q4, +45% on Q2. We assume US$195 m / 221 m in Q3 / Q4, giving US$750 m for FY27E, and keep the US below management\'s run-rate in FY28E (US$880 m). The upside case (management delivers) is in our bull scenario.',
    `Net: FY27E revenue −${r1(Math.abs(F.sales[0] / old.sales[0] - 1) * 100)}%, EBITDA −${r1(Math.abs(F.ebitda[0] / old.ebitda[0] - 1) * 100)}% (margin held at 18.5%, the bottom of the guide: H2 needs ~19.2%), PAT −${r1(Math.abs(F.pat[0] / old.pat[0] - 1) * 100)}% with the higher tax rate. FY28E PAT falls ${r1(Math.abs(F.pat[1] / old.pat[1] - 1) * 100)}% (US and 50 bp lower margin). Net cash of ₹9,823 cr (₹122 a share) is unchanged in substance and stays outside our P/E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-27E EBITDA plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 26.5x Sep-28E EPS (Cipla's 24.5x median forward P/E since Apr-2021 times the pharma sector factor of 1.075). Sep-28E EPS falls to ₹${r1(pe.metric)} (was ₹63.1), so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At the 28-Oct-2026 close of ₹${n0(M.price.last)} (₹1,350 on results day; ₹1,346 at initiation) the upside is ${r1(up)}%: ${rating}, by the house rule (BUY ≥15%). The cushion over the BUY line is thin: a further ~3% cut to Sep-28E EPS would make it a HOLD. Post-results broker targets on file range from ₹1,450 (Motilal Oswal Neutral, PL Accumulate at 23x) to ₹1,610 (ICICI Securities Buy).`,
    scen: [['Bear', SC.bear.tp, '20x: US approvals slip further, competition in gVentolin/gAdvair, US stays ~US$650-700 m'], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, '29x: US$1 bn exit delivered, gDovato exclusivity and lanreotide return in FY28']],
  },
  risks: [
    'US launch timing: the two respiratory and one peptide approvals have no dates; gAdvair and gVentolin depend on a new US plant ramping supply.',
    'Regulatory: Pithampur (Indore) is still OAI after a follow-up inspection with seven 483 observations; new US approvals depend on US sites and Goa staying clean.',
    'Margin: R&D returning to the 6-7% guide and launch costs ahead of revenue could hold FY27 at the bottom of the 18.5-20% range or below.',
    'One Africa and EMEU: South African tender (court ruling in Cipla\'s favour, not yet in revenue), geopolitics and currency.',
    'India pricing: trade-margin caps on high-priced oncology drugs (management sees no significant impact) and any broader price controls; GLP-1 competition as semaglutide generics arrive.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results and investor presentation, the 27-Oct-2026 earnings call (transcript filed 30-Oct-2026; cited from the call), results-day news, broker notes of 27-28 Oct-2026, and the 28-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`CIPLA Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; g ${r1(g * 100)}%, est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${r1(mg(est))}%) PAT ${Math.round(est.pat)} vs act ${act.pat}; EPS chg ${epsChg(0)}/${epsChg(1)}/${epsChg(2)}`);
