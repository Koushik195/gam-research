// eClerx Services (ECLERX) Q2FY27 results update, dated 29-Oct-2026: the trading day after the 28-Oct-2026 results (filed
// after market hours; March year-end, so Jul-Sep 2026 = Q2FY27). The earnings call was held at 16:00 IST on 29-Oct-2026,
// after the close. Writes data/raw/ECLERX/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/ECLERX.json; old estimates from public/frozen/ECLERX.json (the initiation model) and
// history.json; the initiation's quarterly path from versions/2026-09-30-initiation.json.
// Usage: node src/model.js ECLERX && node tools/authoring/ECLERX.update-Q2FY27.js && node src/model.js ECLERX
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ECLERX', 'research');
const rj = f => JSON.parse(fs.readFileSync(f, 'utf8'));
const M = rj(path.join(ROOT, 'data', 'models', 'ECLERX.json'));
const FZ = rj(path.join(ROOT, 'public', 'frozen', 'ECLERX.json'));
const H = rj(path.join(RD, 'history.json'));
const AS = rj(path.join(RD, 'assumptions.json')), AI = rj(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const DATE = '2026-10-29';
if (M.meta.asOf !== DATE) throw new Error(`ECLERX model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const px1 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

// Update-date price: NSE close on 29-Oct-2026 (Screener.in daily price series, fetched with the app's identity on
// 23-Dec-2026). 28-Oct close Rs1,866.20. The model's weekly series stops at 23-Oct (Rs1,891.70) until the close is on file.
const CLOSE = 1660.6, PREV_CLOSE = 1866.2;
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is Rs${M.price.last} on ${M.price.lastDate}, not the ${DATE} close Rs${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the end of 29-Oct-2026). The call transcript was filed later; it is cited for the call date.
const SRC = {
  ppt: { t: 'eClerx Q2FY27 earnings presentation and press release, filed with NSE/BSE 28-Oct-2026 (after market hours)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=327eff97-11f5-4c97-9df7-1f9039072a93.pdf' },
  call: { t: 'eClerx Q2FY27 earnings call, 29-Oct-2026 16:00 IST (webinar; transcript filed with NSE/BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cbfa5541-a8cd-41b8-9ea1-e71d5ee7e94c.pdf' },
  ly: { t: 'eClerx Q2FY26 earnings presentation (Oct-2025), for year-ago operating EBITDA and other income', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9cee50c0-6b25-49c7-981a-20b1d4f62a9a.pdf' },
  news: { t: 'Angel One, "eClerx Services share price falls nearly 12% after Q2 FY27 results", 29-Oct-2026 12:29 IST', url: 'https://www.angelone.in/news/stocks/e-clerx-services-share-price-falls-nearly-12-after-q2-fy27-results' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (NSE close 29-Oct-2026)', url: 'https://www.screener.in/company/ECLERX/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the path stated in the initiation (usdBuild._why, _fxWhy, _marginWhy; _depWhy,
// _otherIncomeWhy, _interestWhy): US$ revenue +2.0% QoQ; realised rate = spot Rs95.4 - (US$56.0 m hedged / revenue) x
// (95.4 - 89.92); operating EBITDA margin 23.8%; D&A, other income and finance cost = FY27E less Q1, over three quarters;
// tax 25%. EPS on the model share count (9.40 cr, Screener basis).
const UBo = AI.usdBuild;
const est = { usd: UBo.q1Fy27UsdM * (1 + UBo.qoqPct[0] / 100) };
est.fx = UBo.spotInrPerUsd.q2q4Fy27 - UBo.hedgesQ2Q4Fy27[0][0] / est.usd * (UBo.spotInrPerUsd.q2q4Fy27 - UBo.hedgesQ2Q4Fy27[0][1]);
est.rev = est.usd * est.fx / 10; est.ebitda = est.rev * UBo.marginQ2Q4Pct[0] / 100; est.g = UBo.qoqPct[0];
est.dep = (OF.dep[0] - 49.6) / 3; est.oi = (OF.otherIncome[0] - AI.otherIncomeBuild.q1Fy27Cr) / 3; est.int = (AI.interest[0] - 14.6) / 3;
est.pat = (est.ebitda - est.dep + est.oi - est.int) * (1 - AI.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation, Rs mn / 10; EBITDA = company 'operating EBITDA' = Screener operating profit, before forex gains).
// EPS on Screener's basis; the company's basic EPS (Rs19.63) is on fewer shares, net of ESOP-trust holdings.
const act = { usd: 127.7, g: 1.5, fx: 11887 / 127.7, rev: 1188.7, ebitda: 283.9, dep: 55.8, oi: 23.99, pat: 180.4, eps: 19.18 };
const q1 = { usd: 125.9, g: 2.8, fx: 91.53, rev: 1152.4, ebitda: 265.2, dep: 49.6, oi: 17.86, pat: 164.3, eps: 17.47 };
const ly = { usd: 115.5, g: 5.7, fx: 10049 / 115.5, rev: 1004.9, ebitda: (10049 - 5280 - 859 - 1231) / 10, dep: 42.5, oi: 30.39, pat: 183.2, eps: 19.22 };
const mg = o => o.ebitda / o.rev * 100, pv = (a, e) => r1((a / e - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Operating revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating revenue (US$ m)', a: act.usd, e: est.usd, c: null, y: ly.usd, q: q1.usd, f: 'n1' },
    { k: 'US$ revenue growth QoQ (%)', a: act.g, e: est.g, c: null, y: null, q: q1.g, f: 'pct', pp: true, note: 'Constant currency +1.6% (Q1 +2.9%)' },
    { k: 'Realised rate (₹/US$)', a: act.fx, e: est.fx, c: null, y: ly.fx, q: q1.fx, f: 'n2' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Depreciation incl. leases (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n1' },
    { k: 'Other income incl. forex (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: US$ revenue +2.0% QoQ, realised ₹${est.fx.toFixed(2)}/US$ (spot ₹95.4 less the Q2 hedges, US$56.0 m at ₹89.92), operating EBITDA margin 23.8%; D&A ₹${r1(est.dep)} cr, other income ₹${r1(est.oi)} cr (no forex gains) and finance cost ₹${r1(est.int)} cr = FY27E less Q1, over three quarters; tax 25%. Operating EBITDA is before forex gains (company 'EBITDA' incl. other income: ₹307.9 cr, 25.4%). Q2 other income includes ₹9.0 cr of revaluation gains (Q1 ₹3.6 cr). EPS on Screener's 9.40 cr shares (company basic EPS ₹19.63). No pre-results consensus was found in sources public by 29-Oct-2026.`,
  src: [SRC.ppt, SRC.ly, SRC.scr],
};

// Operating metrics (presentation and call). Vertical US$ growth = share of revenue x US$ revenue (Q2FY26 / Q1FY27 / Q2FY27
// shares; US$115.5 m / 125.9 m / 127.7 m). Client buckets and analytics & automation in US$ m from the presentation.
const usdQ = [ly.usd, q1.usd, act.usd];
const vg = s => { const v = s.map((x, i) => x * usdQ[i]); return [r1((v[2] / v[1] - 1) * 100), r1((v[2] / v[0] - 1) * 100)]; };
const bg = (a, q, y) => [r1((a / q - 1) * 100), r1((a / y - 1) * 100)];
const ops = {
  verticalsHead: 'Industry verticals (US$, from the revenue mix)', geosHead: 'Clients and service lines (US$)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Financial markets, BFSI (38.1%)', ...vg([41.4, 37.6, 38.1])], ['Communications, media & tech (25.8%)', ...vg([25.9, 26.2, 25.8])], ['Hi-tech, manufacturing & distribution (16.0%)', ...vg([16.7, 16.3, 16.0])], ['Fashion, luxury & retail (7.5%)', ...vg([8.4, 8.2, 7.5])], ['Emerging industries (12.6%)', ...vg([7.7, 11.7, 12.6])], ['Total, US$', ...bg(act.usd, q1.usd, ly.usd)], ['Total, constant currency', 1.6, 12.9]],
  geos: [['Top-10 clients (US$76.7 m)', bg(76.7, 75.4, 72.4)[0], 5.9], ['Emerging clients above US$0.5 m (US$44.0 m)', bg(44.0, 42.8, 36.0)[0], 22.3], ['Other clients (US$7.0 m)', bg(7.0, 7.6, 7.1)[0], -1.7], ['Analytics & automation (US$27.2 m)', ...bg(27.2, 25.9, 21.4)], ['Operating revenue, ₹', ...bg(act.rev, q1.rev, ly.rev)], ['Operating EBITDA, ₹', ...bg(act.ebitda, q1.ebitda, ly.ebitda)], ['PAT, ₹', ...bg(act.pat, q1.pat, ly.pat)]],
  kpis: [
    ['New-deal ACV (US$ m)', '30.8', '40.8', 'Lowest since Q2FY25; H1 ~US$72 m vs ~US$78 m a year ago (−10%); trailing 12 months US$163.2 m (Q1 US$178.4 m)'],
    ['Analytics & automation, % of revenue', r1(27.2 / act.usd * 100).toFixed(1), r1(25.9 / q1.usd * 100).toFixed(1), '+5% QoQ, +27% YoY; ~US$109 m run-rate; tech team ~2,300'],
    ['Headcount', '23,269', '22,499', '+3.4% QoQ against revenue +1.5%: hired ahead of deals that slipped'],
    ['Delivery utilisation (%)', '74.9', '75.5', 'CFO: "a little higher bench than usual" as deals shifted right'],
    ['Offshore voluntary attrition (%)', '23.4', '18.1', 'Seasonal rise after the Q1 wage round'],
    ['India seats', '16,824', '15,420', 'Mohali and Chandigarh live; Mumbai and Pune in H2'],
    ['Top-10 share (%) / clients > US$3 m', '60 / 25', '60 / 25', 'Clients > US$3 m were 20 a year ago; North America 82% of revenue (Q1 78%)'],
    ['Hedge book (US$ m at ₹/US$)', '282.7 at 95.46', '273.6 at 93.41', 'H2FY27 US$115.2 m at ₹92.58; FY28 US$151.3 m at ₹97.05'],
    ['OCF (₹ cr) / OCF to EBITDA (%)', '269.4 / 87.5', '107.3 / 37.9', 'Q1 is seasonally low (annual variable pay); capex ₹58.5 cr (Q1 ₹33.4 cr)'],
    ['Cash & equivalents (₹ cr)', '1,431.8', '1,258.9', 'Incl. deposits > 12 months; lease liability ₹510.7 cr (Mar-26 ₹385 cr), no bank debt'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Kapil Jain, MD & Group CEO', 'Clients remain selective, with tighter budgets and longer decision cycles as spending shifts towards AI-related investments.', 'call'],
  ['Kapil Jain, MD & Group CEO', 'I would be naive to say that it won\'t be difficult given what the H1 number is ... Will it be difficult? The answer is absolutely yes, because of the delayed decision timeline.', 'call'],
  ['Kapil Jain, MD & Group CEO', 'Earlier, I had thought that we may be able to do it in Q3. I\'m now saying we should be able to recover in Q4.', 'call'],
  ['Srinivasan Nadadhur, CFO', 'So almost entirely the increase in margin is because of FX. So, the 90 bps that you see is almost entirely because of FX.', 'call'],
  ['Srinivasan Nadadhur, CFO', 'We\'ve added headcount maybe a little in advance expecting some work, which has not yet materialized, which is why you see stronger headcount growth and lower utilization.', 'call'],
  ['Srinivasan Nadadhur, CFO', 'The government has revised the statutory PF wage ceiling ... This will have a 20 bps impact on margin ... we remain confident of remaining in the 24% to 28% range for the full year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = the initiation model (public/frozen/ECLERX.json), new = this build. EPS on the model share
// count. US$ revenue: old rebuilt from the initiation's usdBuild, new from assumptions.usdBuild._rows.
const oe = OF.eps, ne = F.eps, chg = i => r1((ne[i] / oe[i] - 1) * 100);
const usdOld = (() => { const a = [UBo.q1Fy27UsdM]; let u = UBo.q1Fy27UsdM; UBo.qoqPct.forEach(g => { u *= 1 + g / 100; a[0] += u; }); a[1] = a[0] * (1 + UBo.usdGrowthPct[1] / 100); a[2] = a[1] * (1 + UBo.usdGrowthPct[2] / 100); return a; })();
const RW = AS.usdBuild._rows, usdNew = RW.map(x => x.usdM);
const ug = a => a.map((v, i) => r1((v / (i ? a[i - 1] : UBo.fy26UsdM) - 1) * 100));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: OF.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: OF.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: OF.ebitda.map((v, i) => v / OF.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: OF.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['US$ revenue (US$ m)', usdOld.map(r1), usdNew.map(r1)],
    ['US$ revenue growth (%)', ug(usdOld), ug(usdNew)],
    ['Realised INR/US$', OF.sales.map((s, i) => s * 10 / usdOld[i]), RW.map(x => x.inrPerUsd)],
    ['D&A incl. leases (₹ cr)', OF.dep, F.dep],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
    ['Finance cost, leases (₹ cr)', OF.interest, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const day = r1((price / PREV_CLOSE - 1) * 100), since = r1((price / prev.price - 1) * 100), pxPe = r1(price / pe.metric);
const own16 = Math.round(16 * pe.metric / 5) * 5, bpm14 = Math.round(14 * pe.metric / 5) * 5;
const sg = v => (v > 0 ? `+${v.toFixed(1)}` : v < 0 ? `−${Math.abs(v).toFixed(1)}` : '0.0');
const out = {
  symbol: 'ECLERX', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-28', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `In line on the numbers, weak on what comes next: deal wins slump and the margin gain came from the rupee. EPS cut 4-8%, target ₹${n0(V.tp)}, ${rating}`,
  verdict: `Revenue a touch below our path, operating margin and PAT in line to slightly ahead (on forex gains). But new-deal ACV fell to US$30.8 m and BFSI's recovery moved to Q4. We cut FY27-29E EPS by ${sg(chg(0))}% / ${sg(chg(1))}% / ${sg(chg(2))}% and the target to ₹${n0(V.tp)} (from ₹${n0(prev.tp)}) on the same 11x Sep-28E P/E; the target is ${Math.abs(r1(upside))}% below the ₹${px1(price)} close: ${rating}.`,
  takeaways: [
    `Operating revenue US$127.7 m, +1.5% QoQ (CC +1.6%), +10.6% YoY: ${Math.abs(pv(act.usd, est.usd))}% below our +2.0% path, though the 13th straight quarter of sequential growth. ₹${act.rev.toLocaleString('en-IN')} cr (+18.3% YoY) at a realised ₹93.1/US$ (our ₹${est.fx.toFixed(1)}). Emerging industries (+9% QoQ) and BFSI (+2.8%, short-term work) grew; fashion & luxury fell ~7% (Italian holidays); CMT and hi-tech were flat; top-10 clients +5.9% YoY.`,
    `Operating EBITDA ₹${act.ebitda} cr, margin ${mg(act).toFixed(1)}% (Q1 23.0%, our 23.8%; Q2FY26 26.7%), but the CFO put the 90 bp QoQ gain "almost entirely" down to the weaker rupee. PAT ₹${act.pat} cr (+9.8% QoQ, −1.5% YoY) was ${pv(act.pat, est.pat)}% above our path only because other income included ₹9.0 cr of revaluation gains; D&A (₹55.8 cr) and lease interest are rising with new centres.`,
    'The forward signals weakened: new-deal ACV US$30.8 m (Q1 US$40.8 m; H1 −10% YoY; trailing 12 months down to US$163 m from US$178 m) as clients delay decisions and start AI work with small pilots. Headcount rose 3.4% ahead of revenue (utilisation 74.9%), BFSI recovery is now hoped for in Q4, and a higher PF wage ceiling costs ~20 bp of margin from H2.',
    `What changed: US$ growth ${ug(usdNew).map(v => v.toFixed(1)).join('% / ')}% for FY27-29E (was ${ug(usdOld).map(v => v.toFixed(1)).join('% / ')}%), operating margin 20-30 bp lower, higher D&A and lease interest, and a 4.3% treasury yield (was 5%). EPS ${sg(chg(0))}% / ${sg(chg(1))}% / ${sg(chg(2))}%. The stock fell ${Math.abs(day)}% on 29-Oct to ₹${px1(price)} but still trades at ${pxPe}x Sep-28E EPS: ${rating} retained.`,
  ],
  results, ops, quotes,
  view: [
    `We initiated at SELL because the price (then ~17x Sep-28E EPS) assumed mid-teens growth and steady margins while new-deal ACV was slowing, BFSI was flat and AI productivity was being passed to clients. Q2 supports that case on growth: ACV is at its lowest since Q2FY25, top-10 clients grow only ~6% a year, and the CEO said matching last year's ACV will "absolutely" be difficult. On margin it is neutral: the operating margin rose to 23.9%, but on the rupee, with a larger bench, nearshore mix and PF costs to absorb. The positives are real: 13 straight quarters of growth, analytics & automation +27% YoY, 25 clients above US$3 m (20 a year ago) and strong cash conversion (OCF 87.5% of EBITDA).`,
    `Estimates: Q3 +2.0% and Q4 +2.5% QoQ in US$ (was +3.0% / +2.5%) give FY27E US$${r1(usdNew[0])} m (+${ug(usdNew)[0].toFixed(1)}%); FY28E +10.5% and FY29E +10% (was 12% / 11%) because ACV no longer supports low-teens growth. A larger hedge book at better rates (FY28 US$151 m at ₹97.05) and a weaker spot (₹95.9) soften the cut in rupees (FY28E revenue ${sg(r1((F.sales[1] / OF.sales[1] - 1) * 100))}%). Operating margin Q3/Q4 24.3% / 24.7% (was 24.6% / 25.0%), FY28-29E 24.4% (was 24.6%). D&A rises with the new centres (₹${n0(F.dep[0])} cr in FY27E, was ₹${n0(OF.dep[0])} cr), lease interest to ₹${n0(F.interest[0])}-${n0(F.interest[2])} cr, capex to ₹182 cr (CFO: H2 about H1), and we cut the treasury yield to H1's 4.3%. EPS ${sg(chg(0))}% / ${sg(chg(1))}% / ${sg(chg(2))}%.`,
    `Why ${rating}: Sep-28E EPS falls from ₹${peOld.metric.toFixed(1)} to ₹${pe.metric.toFixed(1)}, so the target falls to ₹${n0(V.tp)}. The stock has fallen ${Math.abs(since)}% since our initiation but trades at ${pxPe}x Sep-28E EPS, above even eClerx's own 16x median forward P/E (₹${n0(own16)} on our EPS, ${Math.abs(r1((own16 / price - 1) * 100))}% below the price). The FLAG from the initiation stands: the house rule applies the IT sector's de-rating (−31%) to a stock that did not share the 2021-22 bubble; on the BPM peers' move (14x) the value is ₹${n0(bpm14)}. A BUY case needs ACV back above US$45 m a quarter and US$ growth back in the teens.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(1)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA + net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the street's method and our multiple: 11x Sep-28E EPS (eClerx's own 16.1x median one-year-forward P/E since Apr-2021, cut by the nine IT peers' 31.3% move); a month is too soon to roll forward and the quarter does not change that evidence. Only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside))}% below the 29-Oct-2026 close of ₹${px1(price)} (down ${Math.abs(day)}% on the day from ₹${px1(PREV_CLOSE)}). The DCF (₹${n0(dcf.value)}) stays above the price: it credits 15 years of 7-12% rupee growth at a 24% margin, which today's ACV trend does not support; it is a cross-check only.`,
    scen: [['Bear', SC.bear.tp, '9.5x: ACV keeps falling, a top-five client consolidates vendors, US$ growth ~6%, margin ~22%'], ['Base', V.tp, '11x Sep-28E'], ['Bull', SC.bull.tp, '14x: BFSI recovers from Q4, AI and emerging work ramp, US$ growth 13-14%, margin ~25%']],
  },
  risks: [
    'Upside: deal conversions come through in H2 (management still targets FY26\'s ACV), BFSI recovers in Q4 and growth returns to the teens; the street pays 16-18x forward earnings.',
    'Upside: a buyback (₹300 cr in FY26; cash ₹1,432 cr is ~9% of the market value) or an acquisition (healthcare is being looked at).',
    'AI and regulation: easier US financial-crime rules and AI tools cut refresh and compliance volumes faster than new work arrives.',
    'Margin: the bench, lower-margin nearshore centres and PF costs keep the operating margin below 24%; a stronger rupee would reverse the FX gain.',
    'Concentration: top-10 clients are 60% of revenue and growing ~6% a year; one consolidation would cut growth.',
  ],
  estimates,
  keyFinNote: 'EBITDA is operating EBITDA, before forex gains (which sit in other income). EPS on Screener\'s 9.40 cr shares; the company\'s basic EPS (₹19.63 in Q2FY27) is on fewer shares, net of ESOP-trust holdings.',
  asOfNote: 'Written with information public by the end of 29-Oct-2026: the Q2FY27 results, earnings presentation and press release (filed 28-Oct-2026 after market hours), the earnings call held at 16:00 IST on 29-Oct-2026 (after the close; quotes from the transcript filed later), results-day news, and the 29-Oct NSE close (Screener.in daily series). No pre-results consensus was found in sources public by that date; broker notes published after 29-Oct-2026 are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ECLERX Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${chg(0)}/${chg(1)}/${chg(2)}; US$ ${usdNew.map(r1).join('/')} (old ${usdOld.map(r1).join('/')})`);
