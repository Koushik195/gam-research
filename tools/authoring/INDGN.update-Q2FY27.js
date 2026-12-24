// Indegene Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results, declared after the close at
// 19:48 IST; earnings call 30-Oct-2026 08:00 IST). Writes data/raw/INDGN/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/INDGN.json; old estimates are the initiation's (history.json events[0];
// D&A, other income and drivers from public/frozen/INDGN.json and versions/2026-09-30-initiation.json).
// Usage: node src/model.js INDGN && node tools/authoring/INDGN.update-Q2FY27.js && node src/model.js INDGN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INDGN', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'INDGN.json'));
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'INDGN.json'));
const H = rj(path.join(RD, 'history.json'));
const AS = rj(path.join(RD, 'assumptions.json')), AI = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`INDGN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}`;

// Update-date price: the house price, NSE close (bhavcopy ClsPric) on 30-Oct-2026, Rs586.80; 29-Oct-2026 ClsPric Rs593.45.
// (BSE and Screener's daily series show Rs587.65; not used.) The model's 30-Oct point is the same Rs586.80.
const CLOSE = 586.8, PREV_CLOSE = 593.45;
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is Rs${M.price.last} on ${M.price.lastDate}, not the ${DATE} close Rs${CLOSE}; the update uses Rs${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 30-Oct-2026 close). The call was held at 08:00 IST on 30-Oct; its transcript was filed later and is
// cited for the call date. No pre-results consensus was found (broker estimates appeared only in later result notes).
const SRC = {
  deck: { t: 'Indegene Q2FY27 investor presentation and fact sheet (P&L, KPIs, revenue mix, client, employee and liquidity metrics), filed with BSE/NSE 29-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=92d1d877-e0b0-4ac0-90ad-025f1c032024.pdf' },
  call: { t: 'Indegene Q2FY27 earnings conference call, 30-Oct-2026 08:00 IST (transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=aeb6cb16-60b6-4e69-95d0-b37ca5ea1611.pdf' },
  fpj: { t: 'Free Press Journal, 30-Oct-2026 10:53 IST (results summary)', url: 'https://www.freepressjournal.in/business/indegene-reports-strong-q2-fy27-revenue-from-operations-jumps-395-to-11223-crore-pat-up-10' },
  mb: { t: 'Multibagg, 29-Oct-2026 (exchange filing: H1FY27 operating cash flow, basic EPS)', url: 'https://www.multibagg.ai/market-pulse/articles/indegene-q2-fy27-results-cmvtoxwhq003m2gqi0cn0fm4m' },
  sov: { t: 'Sovrenn results calendar (results declared 29-Oct-2026, 19:48 IST)', url: 'https://www.sovrenn.com/financial-results/indegene' },
  scr: { t: 'Screener.in quarterly results (consolidated)', url: 'https://www.screener.in/company/INDGN/consolidated/' },
  nse: { t: 'NSE bhavcopy 30-Oct-2026 (ClsPric ₹586.80; 29-Oct-2026 ₹593.45)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261030_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (usdBuild._why, _marginWhy, _otherIncomeWhy, _interestWhy):
// US$ revenue +2.5% QoQ from Q1's US$112.5 m at Rs95.45; EBITDA margin 16.4% (Screener basis); D&A, other income and finance cost
// = FY27E less Q1 (Rs44.1 / 28.9 / 6.4 cr), spread over Q2-Q4; tax 24%. EPS on the model share count.
const UBo = AI.usdBuild;
const est = { usd: UBo.q1Fy27UsdM * (1 + UBo.qoqPct[0] / 100) };
est.rev = est.usd * UBo.inrPerUsd.q2q4Fy27 / 10; est.ebitda = est.rev * UBo.marginQ2Q4Pct[0] / 100;
est.dep = (OF.dep[0] - 44.1) / 3; est.oi = (OF.otherIncome[0] - 28.9) / 3; est.int = (AI.interest[0] - 6.4) / 3;
est.pbt = est.ebitda - est.dep + est.oi - est.int; est.pat = est.pbt * (1 - AI.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation, Rs M / 10). EBITDA here = Screener's line: revenue less employee and other expenses (the company's
// EBITDA adds other income: Q2 Rs187.3 cr, 16.7%). Other income = interest income + other income. EPS = basic, as reported.
const act = { rev: 1122.3, usd: 117.5, ebitda: 185.7, oi: 13.4 + 1.7, dep: 46.4, int: 6.9, pbt: 147.4, pat: 112.3, eps: 4.67 };
const q1 = { rev: 1063.1, usd: 112.5, ebitda: 174.2, oi: 23.7 + 5.2, dep: 44.1, int: 6.4, pbt: 152.7, pat: 116.2, eps: 4.84 };
const ly = { rev: 804.2, usd: 92.2, ebitda: 140.6, oi: 18.4 + 1.2, dep: 23.4, int: 3.8, pbt: 133.1, pat: 102.1, eps: 4.26 };
const mg = o => o.ebitda / o.rev * 100, yy = (a, b) => (a / b - 1) * 100, pv = (a, e) => r1((a / e - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'US$ revenue growth QoQ (%)', a: yy(act.usd, q1.usd), e: yy(est.usd, q1.usd), c: null, y: null, q: 2.5, f: 'pct', pp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. interest income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: US$ revenue +2.5% QoQ, ₹95.45/US$, EBITDA margin 16.4%, D&A ₹${r1(est.dep)} cr, other income ₹${r1(est.oi)} cr, finance cost ₹${r1(est.int)} cr, tax 24%. EBITDA is revenue less employee and other expenses (company EBITDA, which adds other income: ₹187.3 cr, 16.7%). Actual D&A ₹46.4 cr and finance cost ₹6.9 cr; EPS is basic as reported. No pre-results consensus was found.`,
  src: [SRC.deck, SRC.scr, SRC.mb],
};

// Operating metrics (fact sheet and call; growth in ₹). Client-tier growth derived from revenue shares (top-5 and top-20 QoQ as
// stated on the call); the largest client's change is our arithmetic on rounded shares (7.8% / 9.0% / 11.0%).
const tier = (s2, s1, s0) => [r1(yy(s2 * act.rev, s1 * q1.rev)), r1(yy(s2 * act.rev, s0 * ly.rev))];
const ops = {
  verticalsHead: 'Revenue by service line and client type (₹)', geosHead: 'Revenue by geography and client tier (₹)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Enterprise Commercial Solutions (71.3%)', 6.6, 45.1], ['Enterprise Medical Solutions (24.5%)', 0.6, 22.8], ['Others, incl. clinical (4.2%)', 19.3, 63.0],
    ['Biopharma clients (91.8%)', 5.7, 39.2], ['Emerging biotech (3.2%)', 3.3, 47.7], ['Medical devices (3.0%)', 2.3, 22.7], ['Total, ₹', 5.6, 39.5], ['Total, US$', 4.4, 27.5]],
  geos: [['North America (74.5%)', 4.6, 49.3], ['Europe (22.9%)', 9.1, 18.5], ['Rest of world (2.2%)', 6.7, 13.2], ['India (0.4%)', -14.5, -15.9],
    ['Top-5 clients (31.4%)', 9.2, tier(0.314, 0.304, 0.374)[1]], ['Top-20 clients (67.3%)', 6.7, tier(0.673, 0.666, 0.752)[1]], ['Largest client (7.8%; from shares)', ...tier(0.078, 0.090, 0.110)]],
  kpis: [
    ['EBITDA margin, company basis (%)', '16.7', '16.9', 'Wage hike −150 bp, productivity +85 bp, FX +45 bp; Screener basis 16.5% (16.4%); Q2FY26 17.6%'],
    ['Active clients / US$1 m+ clients', '107 / 59', '105 / 54', 'US$10 m+: 13 (12); US$25 m+: 2 (3), one client slipped just below'],
    ['Top client / top-5 / top-10 (% of revenue)', '7.8 / 31.4 / 49.1', '9.0 / 30.4 / 45.7', 'Q2FY26: 11.0 / 37.4 / 55.0'],
    ['Deal wins (US$1 m+ ACV)', '9', '', 'One US$5 m+ (content migration outside the US, top-5 client), two US$3-5 m (global content factory; global digital content, replacing an incumbent)'],
    ['Tectonic revenue run-rate (US$ m a quarter)', '1.7', '~1.0', 'Contracted above US$2 m a quarter; ramp at the largest client "remains slow"'],
    ['Headcount / voluntary attrition, LTM', '5,952 / 15.4%', '5,826 / 15.7%', 'Revenue per employee (TTM) US$79.6k, +15.5% YoY'],
    ['Net DSO (days)', '69', '67', 'Q2FY26 71; unbilled revenue up (summer confirmations, milestone billing)'],
    ['Cash and investments (₹ cr)', n0(1389.6), n0(1460.2), 'H1 operating cash flow −₹13 cr (H1FY26 +₹203 cr); FY26 final dividend ₹2.25 paid in Q2'],
    ['Interest income / D&A (₹ cr)', '13.4 / 46.4', '23.7 / 44.1', 'Fund NAV markdown cost ~90 bp of PBT; D&A to fall ₹5.6 cr a quarter in Q3-Q4'],
  ],
  src: [SRC.deck, SRC.call, SRC.mb],
};

const quotes = [
  ['Suhas Prabhu, CFO', 'The second quarter is when our annual wage increase take effect. And this year, the wage hike impacted margins by about 150 basis points. Improved productivity and favorable exchange rates have largely offset this impact.', 'call'],
  ['Suhas Prabhu, CFO', '... the markdown in our mutual fund portfolio NAVs due to the increase in interest rates towards the end of the quarter compressed the near-term yields.', 'call'],
  ['Suhas Prabhu, CFO', 'Revenue from our largest customer slightly eased this quarter as the Tectonic engagements that we signed with them are ramping up more gradually, though the scope we contracted keeps expanding.', 'call'],
  ['Suhas Prabhu, CFO', 'Our quarter 4 is when any true-up on this contract would show up given that it\'s a full year threshold that we have to meet and beat on the outcomes to be certain on the full revenue recognition.', 'call'],
  ['Suhas Prabhu, CFO', 'We continue on the path to quarterly EBITDA margins of 19% plus by the fourth quarter of this year.', 'call'],
  ['Manish Gupta, Chairman & CEO', 'We believe this year should be organically a stronger year than last year, and H2 would be stronger than H1.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; D&A, other income from the frozen model; drivers from the initiation's
// assumptions), new = this build. EPS on the model share count. US$ revenue rebuilt from each usdBuild.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), chg = i => (ne[i] / oe[i] - 1) * 100;
const usdOld = (() => { const g = UBo.qoqPct.map(x => 1 + x / 100), u2 = UBo.q1Fy27UsdM * g[0], u3 = u2 * g[1], u4 = u3 * g[2], a = [UBo.q1Fy27UsdM + u2 + u3 + u4]; a[1] = a[0] * (1 + UBo.usdGrowthPct[1] / 100); a[2] = a[1] * (1 + UBo.usdGrowthPct[2] / 100); return a; })();
const UB = AS.usdBuild, usdNew = (() => { const u3 = UB.q2Fy27UsdM * (1 + UB.qoqQ3Q4Pct[0] / 100), u4 = u3 * (1 + UB.qoqQ3Q4Pct[1] / 100), a = [UB.q1Fy27UsdM + UB.q2Fy27UsdM + u3 + u4]; a[1] = a[0] * (1 + UB.usdGrowthPct[1] / 100); a[2] = a[1] * (1 + UB.usdGrowthPct[2] / 100); return a; })();
const ug = a => a.map((v, i) => r1((v / (i ? a[i - 1] : UB.fy26UsdM) - 1) * 100));
// Rupee per US$ from each build (not from the engine's rounded revenue): FY27E = rupee revenue / US$ revenue; FY28-29E = the path.
const fx2 = v => +v.toFixed(2);
const fxOld = [fx2((UBo.q1Fy27InrCr + (usdOld[0] - UBo.q1Fy27UsdM) * UBo.inrPerUsd.q2q4Fy27 / 10) * 10 / usdOld[0]), UBo.inrPerUsd.fy28, UBo.inrPerUsd.fy29];
const fxNew = [fx2((UB.q1Fy27InrCr + UB.q2Fy27InrCr + (usdNew[0] - UB.q1Fy27UsdM - UB.q2Fy27UsdM) * UB.inrPerUsd.h2Fy27 / 10) * 10 / usdNew[0]), UB.inrPerUsd.fy28, UB.inrPerUsd.fy29];
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['US$ revenue (US$ m)', usdOld.map(r1), usdNew.map(r1)],
    ['US$ revenue growth (%)', ug(usdOld), ug(usdNew)],
    ['INR/US$ (FY27E: effective, H1 actual + H2E)', fxOld, fxNew],
    ['Other income (₹ cr)', OF.otherIncome.map(r1), F.otherIncome.map(r1)],
    ['Finance cost (₹ cr)', AI.interest, AS.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const dayMove = r1((CLOSE / PREV_CLOSE - 1) * 100), sinceInit = r1((CLOSE / prev.price - 1) * 100), pxPe = r1(price / pe.metric), pxPe28 = r1(price / ne[1]);
const down = Math.abs(r1(upside)).toFixed(1), tpChg = r1((V.tp / prev.tp - 1) * 100);
const out = {
  symbol: 'INDGN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue and margin ahead, profit behind on treasury and amortisation. EPS up ~1%, target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `Operations beat our path (US$ revenue +4.4% QoQ against our +2.5%, EBITDA ${pv(act.ebitda, est.ebitda)}% above), but PAT ₹${n0(act.pat)} cr was ${Math.abs(pv(act.pat, est.pat))}% below it: interest income almost halved and amortisation rose. FY27E EPS is all but unchanged (${sg(chg(0))}%) and we raise FY28-29E by ${r1(chg(1)).toFixed(1)}% / ${r1(chg(2)).toFixed(1)}% on the revenue beat; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${price.toFixed(2)} the stock is ${down}% above it: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+39.5% YoY, +5.6% QoQ); US$117.5 m, +4.4% QoQ and +27.5% YoY, ${pv(act.usd, est.usd)}% above our US$${r1(est.usd)} m. Growth was broad: Enterprise Commercial +6.6% QoQ, top-5 clients +9.2%, top-20 +6.7%, US$1 m+ clients 59 (54). Enterprise Medical grew only 0.6%, and the largest client's share fell to 7.8% from 9.0% (about −8% QoQ on our arithmetic) as its Tectonic work ramps slowly.`,
    `EBITDA ₹${r1(act.ebitda)} cr, ${r1(mg(act))}% (our ${r1(mg(est))}%; company basis 16.7%): the ~150 bp wage hike was offset by productivity (+85 bp) and FX (+45 bp). Below EBITDA the quarter went wrong: interest income ₹13.4 cr (Q1 ₹23.7 cr) after mutual-fund NAV markdowns, and D&A ₹46.4 cr (our ~₹${n0(est.dep)} cr). PAT ₹${r1(act.pat)} cr, +10% YoY on revenue up 39.5%, and down 3.4% QoQ.`,
    'Nine deal wins above US$1 m of ACV, incl. one above US$5 m (content migration outside the US for a top-5 client) and two of US$3-5 m; Tectonic runs at US$1.7 m a quarter. But the US$10 m outcome-based deal will show mainly in Q4, after the calendar-year data lock, and cash went the other way: H1 operating cash flow was −₹13 cr (H1FY26 +₹203 cr), cash and investments fell to ₹1,390 cr (Jun ₹1,460 cr) and net DSO rose to 69 days.',
    `What changed: Q3 US$ growth 3.0% and EBITDA margin 17.5% (was 4.0% / 18.0%), Q4 4.5% and 19.0% (was 3.0% / 19.0%), H2 rupee ₹95.8/US$; FY27E other income −₹${n0(OF.otherIncome[0] - F.otherIncome[0])} cr. FY28-29E growth and margins are unchanged, so EPS moves ~1% and the target ${sg(tpChg)}% on the same 17.5x Sep-28E P/E.`,
  ],
  results, ops, quotes,
  view: [
    'We initiated at SELL: a good, sticky business in life-sciences commercialisation, priced for more than it will earn once the IT sector\'s de-rating is applied, with three risks: a concentrated client book, outcome-based pricing that pushes revenue later, and GenAI price deflation in content and medical writing. Q2 improves the growth half of that case (broad-based US$ growth of 4.4% QoQ, more large clients, nine sizeable wins) and confirms the other two: the largest client is shrinking while its Tectonic work ramps, and the outcome-based deal\'s revenue moves to Q4. Profit grew 10% on revenue up 39.5%: the acquisitions have added revenue and amortisation, not yet profit.',
    `Estimates: H1 US$230.0 m plus Q3/Q4 at +3.0% / +4.5% gives FY27E US$${r1(usdNew[0])} m (+${ug(usdNew)[0]}%, ~14% organic; was US$${r1(usdOld[0])} m); FY28-29E growth stays at 13% / 12%. FY27E EBITDA margin ${r1(F.ebitdaMargin[0])}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), with the 19% Q4 exit unchanged; FY28-29E 19.0% / 19.2% unchanged. Other income: H1 actual plus 5% a year on average gross cash for H2 cuts FY27E to ₹${n0(F.otherIncome[0])} cr; FY28-29E unchanged, as management expects yields to recover. EPS ${sg(chg(0))}% / ${sg(chg(1))}% / ${sg(chg(2))}%.`,
    `Why still ${rating}: Sep-28E EPS rises from ₹${peOld.metric.toFixed(2)} to ₹${pe.metric.toFixed(2)} and the target to ₹${n0(V.tp)}, but at ₹${price.toFixed(2)} the stock trades at ${pxPe}x Sep-28E (${pxPe28}x FY28E) EPS, above our 17.5x. The brokers that disclose a method pay ~25x FY28E; we apply the IT sector's ~29% de-rating to Indegene's own median. The call is close (${down}% downside against the −5% line): a HOLD needs FY28E margins nearer 20% or the outcome deals paying in full. Against that, H2 has to rebuild cash (+₹${n0(F.treasury[0] + AS.otherIncomeBuild.leasesCr + AS.otherIncomeBuild.earnoutsLeftCr[0] - AS.otherIncomeBuild.grossCashSep26)} cr of gross cash by Mar-27E on our numbers, after H1's −₹13 cr operating cash flow) for the other income we keep in FY28-29E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the street's method and our multiple: 17.5x Sep-28E reported EPS (Indegene's own 24.8x median one-year-forward P/E since Nov-2024, cut by the nine IT peers' 28.9% move over the same window), set at initiation; one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${down}% below the 30-Oct-2026 close of ₹${price.toFixed(2)}, which fell ${Math.abs(dayMove).toFixed(1)}% on the day from ₹${PREV_CLOSE.toFixed(2)} and is ${Math.abs(sinceInit).toFixed(1)}% ${sinceInit >= 0 ? 'above' : 'below'} our initiation price (₹${prev.price}). The EV/EBITDA cross-check (₹${n0(ev.value)}) is close; the DCF (₹${n0(dcf.value)}) credits 15 years of 6%+ growth at a 19% margin.`,
    scen: [['Bear', SC.bear.tp, '14.5x: GenAI deflation outruns volume, a top-5 client cuts scope, outcome deals pay less or later; margin near 17.5%'], ['Base', V.tp, '17.5x Sep-28E'], ['Bull', SC.bull.tp, '19x: Tectonic, Agentic AOR and outcome deals scale at the top-20 drug makers; organic growth 15-16%, margin above 20% by FY29']],
  },
  risks: [
    `Upside: the outcome-based deal and Q2's wins lift H2 above our +3.0% / +4.5% QoQ and FY28 margin to ~20%; each 50 bp of FY28E margin is ~${r1(0.005 * F.sales[1] * 0.76 / F.pat[1] * 100)}% of EPS.`,
    'Largest clients: the top client fell ~8% QoQ and one US$25 m+ client slipped below; the top five are 31% of revenue. Slow Tectonic adoption or a scope cut at renewal would hurt growth and margin.',
    'Outcome-based contracts (60%+ of revenue): revenue is recognised on thresholds (the US$10 m deal\'s true-up in Q4), so misses move revenue and margin, and milestone billing ties up cash (H1 operating cash flow −₹13 cr).',
    'GenAI price deflation in content and medical writing; agencies, CROs and AI-native entrants compete for the same budgets.',
    'Treasury and currency: mutual-fund marks move other income (Q2 −90 bp of PBT); ~75% of the next two quarters\' exposure is hedged, but a stronger rupee would cut revenue and margin.',
  ],
  estimates,
  keyFinNote: 'EPS is reported, after amortisation of acquired intangibles (BioPharm, Warn & Co, Cake), which management expects to fall by ₹5.6 cr a quarter from Q3FY27.',
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the 29-Oct-2026 results, investor presentation and fact sheet (filed after the close), the 30-Oct-2026 08:00 IST earnings call, results-day news, and the 30-Oct closing price (NSE bhavcopy 30-Oct-2026, ClsPric). No pre-results consensus was found, and no broker result notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INDGN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS old ${oe.map(v => v.toFixed(2)).join('/')} new ${ne.map(v => v.toFixed(2)).join('/')} chg ${[0, 1, 2].map(i => r1(chg(i))).join('/')}; US$ ${usdNew.map(r1).join('/')} (old ${usdOld.map(r1).join('/')}); Sep-28E EPS ${peOld.metric.toFixed(2)} -> ${pe.metric.toFixed(2)}`);
