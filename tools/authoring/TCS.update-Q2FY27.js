// TCS Q2FY27 results update (dated 9-Oct-2026, the trading day after the 8-Oct-2026 results).
// Writes data/raw/TCS/research/updates/Q2FY27.json, read by public/update.html. Numbers that come from the
// model (new estimates, target, scenarios) are read from data/models/TCS.json; the old estimates are the
// initiation's, from history.json events[0]. Usage: node src/model.js TCS && node tools/authoring/TCS.update-Q2FY27.js
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TCS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TCS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-09';
if (M.meta.asOf !== DATE) throw new Error(`TCS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 9-Oct-2026). TCS's own site refuses automated fetches, so press-release figures are
// taken as reported on results day; the call was webcast live on 8-Oct-2026 (transcript later filed with BSE).
const SRC = {
  call: { t: 'TCS Q2FY27 earnings call, 8-Oct-2026 19:00 IST (webcast; transcript filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7dc14216-f892-46f1-bf82-5c7b387a83b9.pdf' },
  pr: { t: 'TCS Q2FY27 press release and fact sheet, 8-Oct-2026, as reported by Goodreturns (8-Oct-2026, 17:17 IST)', url: 'https://www.goodreturns.in/news/tcs-q2-results-good-or-bad-pat-jumps-15-yoy-to-rs-13-884-crore-cc-revenue-growth-in-line-estimates-1540087.html' },
  nt: { t: 'NiftyTrader, 8-Oct-2026 18:26 IST (dividend, headcount, CNBC-TV18 poll)', url: 'https://www.niftytrader.in/markets/?p=31958' },
  kotak: { t: 'Kotak Institutional Equities Q2 preview, via NiftyTrader (1-Oct-2026)', url: 'https://www.niftytrader.in/markets/?p=31689' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBIT = operating profit less depreciation)', url: 'https://www.screener.in/company/TCS/consolidated/' },
};

// Q2FY27 actual, our implied Q2 estimate and the street. GAM's Q2 estimate is the path stated in the
// initiation (assumptions.usdBuild._why / _marginWhy): US$ revenue +1% QoQ, INR/USD ~95.3, EBIT margin 24.4%;
// PAT adds Q1's other income before the CSC charge (Rs1,568 cr) less Q1 finance cost (Rs273 cr), 25% tax, 0.53% minorities.
const est = { usd: 7624 * 1.01 };
est.rev = est.usd * 95.3 / 10; est.ebit = est.rev * 0.244; est.pat = (est.ebit + 1568 - 273) * 0.75 * (1 - 0.0053); est.eps = est.pat / 361.85;
const act = { rev: 73188, usd: 7642, ebit: 73188 - 54373 - 1262, pat: 13884, eps: 38.37, oi: 1337 };
const q1 = { rev: 72275, usd: 7624, ebit: 72275 - 53719 - 1239, pat: 13849, eps: 38.28 };
const q2fy26 = { rev: 65799, usd: 7642 / 1.024, ebit: 65799 - 47821 - 1413, pat: 12075, eps: 33.37 };
const mg = o => o.ebit / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: q2fy26.usd, q: q1.usd, f: 'n0' },
    { k: 'CC growth QoQ (%)', a: 0.5, e: 1.0, c: 0.5, y: null, q: 0.4, f: 'pct', pp: true, note: 'Consensus = Kotak preview' },
    { k: 'EBIT (₹ cr)', a: act.ebit, e: est.ebit, c: null, y: q2fy26.ebit, q: q1.ebit, f: 'n0' },
    { k: 'EBIT margin (%)', a: mg(act), e: mg(est), c: 24.0, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true, note: 'Consensus = Kotak: stable QoQ' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: 13673, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Consensus = CNBC-TV18 poll; Q1 before the Rs500 cr CSC charge' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation (US$ +1% QoQ, ₹95.3/US$, EBIT margin 24.4%). Q2FY26 PAT included a ₹1,135 cr restructuring charge (pre-tax): before it, YoY PAT growth is ~7%. Q1FY27 PAT and EPS before the CSC charge (reported ₹13,349 cr).',
  src: [SRC.pr, SRC.scr, SRC.nt, SRC.kotak],
};

const ops = {
  verticals: [['BFSI', 2.5, 3.9], ['Manufacturing', 3.1, 4.2], ['Technology & Services', 3.1, 4.8], ['Life Sciences & Healthcare', 0.3, 0.5], ['Communication & Media', 0.1, 0.5], ['Energy, Resources & Utilities', -0.5, null], ['Consumer Business', -0.7, -1.0], ['Regional Markets & Others', null, 3.6]],
  geos: [['Latin America', 4.3, 1.5], ['UK', 3.5, 4.5], ['Asia Pacific', 2.0, null], ['North America', 0.4, 1.5], ['Continental Europe', 0.4, null], ['International (total)', 1.2, null], ['India', -10.3, 6.0]],
  kpis: [
    ['TCV (US$ bn)', '9.6', '9.5', 'Excludes the Porsche/MHP and Best Buy GCC deals'],
    ['Annualised AI revenue (US$ bn)', '3.1', '2.6', '>10% of revenue for the first time'],
    ['Headcount', '598,056', '593,798', `Net +${n0(598056 - 593798)}; 10,000 graduates onboarded`],
    ['LTM attrition, IT services (%)', '13.3', '13.6', '−30 bp QoQ'],
    ['Net margin (%)', '19.0', '19.2', ''],
    ['Cash from operations / net income (%)', '102.2', '93', 'OCF ₹14,190 cr'],
    ['DSO (days)', '74', '74', ''],
    ['US$100 m+ clients', '65', '66', 'US$50 m+: 137 (139)'],
    ['Interim dividend (₹/share)', '12', '12', 'Record date 14-Oct-2026, paid 30-Oct-2026'],
  ],
  src: [SRC.call, SRC.pr, SRC.nt],
};

const quotes = [
  ['K Krithivasan, CEO & MD', 'The demand environment has not materially changed since last quarter, and discretionary programs without near-term value remain under scrutiny.', 'call'],
  ['K Krithivasan, CEO & MD', 'On a medium-term basis, looking at the TCV, looking at the pipeline and the client conversations that we are having, we\'re confident that growth momentum will continue.', 'call'],
  ['K Krithivasan, CEO & MD', 'In India, we had a project deferral, which caused this revenue decrease. Otherwise, there\'s no structural issue.', 'call'],
  ['K Krithivasan, CEO & MD', 'BSNL can provide a cushion for the next couple of quarters ... the furlough will be very similar to the previous years.', 'call'],
  ['Samir Seksaria, CFO', 'The acquisition-related dilution, particularly in MHP, is likely to impact by about 50 basis points depending on the timing of closure and when the integration starts.', 'call'],
  ['Samir Seksaria, CFO', 'We\'d look towards inching up from where we are, whilst not losing sight of prioritizing investments for growth.', 'call'],
  ['Samir Seksaria, CFO', 'At an overall portfolio level, the pricing is broadly stable.', 'call'],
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
    ['US$ revenue growth (%)', [3.3, 4.2, 4.7], [2.5, 4.5, 4.8]],
    ['INR/US$', [95.44, 96.87, 98.32], [95.53, 96.96, 98.41]],
    ['EBIT margin (%)', [24.6, 25.0, 25.2], F.ebit.map((e, i) => r1(e / F.sales[i] * 100))],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const out = {
  symbol: 'TCS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-08', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'International growth broadens; margin stuck at 24% as TCS invests. Estimates trimmed ~2%, BUY retained',
  verdict: `In line on revenue, a touch light on margin. We cut FY27-29E EPS by 1.6-2.0% and the target by 2% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+11.2% YoY, +1.3% QoQ); CC +0.5% QoQ, in line with the street but below our ~1%. The core is better than the headline: international +1.2% CC, with BFSI +2.5%, Manufacturing and Technology +3.1% each. India (−10.3% QoQ, a project deferral) cost ~0.6 pt of growth.`,
    `EBIT margin flat at 24.0% (our 24.4%) in a quarter with no wage hike: more subcontractors and bench, M&A and partnership spend. PAT ₹${n0(act.pat)} cr beat the CNBC-TV18 poll (₹13,673 cr) by 1.5% but was 3% below our path (lower margin and other income).`,
    'TCV US$9.6 bn (Q1: 9.5) excludes Porsche/MHP and the Best Buy GCC; annualised AI revenue US$3.1 bn (>10% of revenue). Headcount +4,258; attrition 13.3%.',
    'What changed: management no longer talks of a "25% plus" FY27 exit margin, only of "inching up", with ~50 bp of MHP dilution once it closes. We lower EBIT margin by 40-50 bp and FY27E US$ growth to 2.5%; the 18.5x Sep-28E P/E is unchanged.',
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that the core is healing: international CC growth went from flat in Q1 to +1.2%, growth spread across BFSI, Manufacturing and Technology, and pricing is "broadly stable" (CFO). The miss is in two places we flagged as volatile: Regional Markets (India) and margins.',
    'Margins are now the debate. We had assumed a steady climb to a 25% plus exit; management has chosen to invest (subcontractors, bench, GTM, acquisitions) and will absorb MHP dilution. We now model 24.1% for FY27E and 24.6% / 24.9% for FY28-29E, still below the 25.3% of Q4FY26 and well below the 26-28% "guiding beacon".',
    'Revenue: H1 US$ revenue is US$15,266 m; we assume +0.8% / +1.0% QoQ in Q3/Q4 (normal furloughs, BSNL cushion), giving US$ growth of 2.5% in FY27E (was 3.3%) and 4.5% / 4.8% in FY28-29E (Regional Markets recover as the India deferral returns). The weaker rupee (₹95.8/US$ in Q2) offsets part of the cut in rupee terms. MHP and the Best Buy GCC remain outside our numbers until they close.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (18.5x P/E on Sep-28E EPS, derived at initiation from TCS's own forward-P/E history and the IT sector's de-rating) and roll nothing forward: nine days on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 9-Oct-2026 close of ₹${n0(M.price.last)}. The stock rose ~4% on 9-Oct, from ₹2,075 (BSE) on 8-Oct.`,
    scen: [['Bear', SC.bear.tp, '12x: AI deflation outruns new work, margin stays ~24%'], ['Base', V.tp, '18.5x Sep-28E'], ['Bull', SC.bull.tp, '22x: discretionary recovery, AI accretive, margin to 25.5-26%']],
  },
  risks: [
    'AI-led deflation in the legacy book is faster than AI revenue growth (management: deflation "not complete").',
    'Margin: investments run longer, MHP dilution is larger, or subcontractor costs stay high.',
    'Regional Markets: India and BSNL revenue is lumpy; the deferred project may slip further.',
    'Rupee appreciation (each 1% ≈ 1% of revenue and 20-30 bp of margin); US visa costs and regulation.',
    'Acquisition execution: MHP (subject to approvals), Best Buy GCC transfer.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 9-Oct-2026: the 8-Oct-2026 results, press release, fact sheet and earnings call, results-day news, and the 9-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TCS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
