// Rainbow Children's Medicare (RAINBOW) Q2FY27 results update, dated 2-Nov-2026: the trading day after the results
// (board meeting Saturday 31-Oct-2026, 4:45-5:15 pm; press release and investor presentation filed that evening; earnings
// call Monday 2-Nov-2026 at 10:00 IST). Writes data/raw/RAINBOW/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/RAINBOW.json; old estimates are the initiation's
// (history.json); old drivers and valuation lines come from the frozen initiation model (public/frozen/RAINBOW.json).
// Usage: node src/model.js RAINBOW && node tools/authoring/RAINBOW.update-Q2FY27.js && node src/model.js RAINBOW
// Does NOT touch initiation.json (tools/authoring/RAINBOW.js is guarded once the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RAINBOW', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RAINBOW.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RAINBOW.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`RAINBOW model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, A = M.research.assumptions;
const F0 = M0.forecast.F, V0 = M0.forecast.dcf, A0 = M0.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);
const p1 = v => r1(v).toFixed(1), px2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// Price: NSE close on 2-Nov-2026 (bhavcopy ClsPric ₹1,239.20; previous close 30-Oct ₹1,218.70). The engine's Screener series is
// weekly and stops at 30-Oct, so the update carries the actual close and computes the upside on it.
const PX = 1239.2, PXDATE = DATE, PXPREV = 1218.7;
const up = r1((V.tp / PX - 1) * 100);
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the close on 2-Nov-2026). The transcript of the 2-Nov call was filed later; we cite the call.
const SRC = {
  res: { t: 'Rainbow Children\'s Medicare unaudited Q2/H1FY27 results (consolidated and standalone P&L, H1 cash flows, notes), board meeting 31-Oct-2026, filed with BSE/NSE', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/5a634b65-4bf4-4996-8260-0bf962765ca1.pdf' },
  pr: { t: 'Rainbow Q2FY27 press release (revised), 31-Oct-2026, filed with BSE/NSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a82646ec-ca1c-4e39-99e8-8eff1b0fc717.pdf' },
  ppt: { t: 'Rainbow Q2FY27 earnings presentation (maturity-wise hospital KPIs, P&L, Ind AS 116 bridge), 31-Oct-2026, filed with BSE/NSE', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a50d6808-46fb-4a22-8631-9d9a987353ac.pdf' },
  call: { t: 'Rainbow Q2FY27 earnings call, 2-Nov-2026 10:00 IST (hosted by IIFL Capital; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=98fed1b1-7a78-454b-8c84-9224158f0bdb.pdf' },
  px: { t: 'NSE equity bhavcopy, 2-Nov-2026 (RAINBOW close ₹1,239.20; previous close ₹1,218.70)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261102_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate = the path in the initiation (30-Sep-2026). FY27E revenue ₹2,085 cr less Q1 ₹470.0 cr leaves
// ₹1,615 cr for Q2-Q4; the same YoY growth on each of Q2-Q4FY26 (₹444.8 / 445 / 460 cr) gives +19.6% (management had guided
// Q2 "above 20%"). Margin: FY27E EBITDA ₹625 cr less Q1 ₹134.6 cr over ₹1,615 cr = 30.4% for Q2-Q4, 2.3 pp below Q2-Q4FY26
// (32.7%); Q2 keeps its season: 33.5% less 2.3 pp = 31.2%. PBT adds a third of the rest of FY27E other income (₹41 cr less
// Q1 ₹12.7 cr) and deducts a third of the rest of depreciation (₹181 cr less ₹42.2 cr) and lease interest (₹87 cr less
// ₹21.2 cr); PAT = PBT x (1 - 27.5% tax and minorities). EPS on the model's 10.15 cr shares.
const Q1 = { oi: 12.71, dep: 42.20, int: 21.21 };
const LY = [444.80, 445, 460], LYE = [148.87, 147, 145]; // Q2-Q4FY26 revenue and EBITDA (deck for Q2; Screener for Q3-Q4)
const sum = a => a.reduce((s, x) => s + x, 0);
const q1 = { rev: 469.99, ebitda: 134.65, pre: 108.22, pbt: 83.95, pat: 60.57, eps: 5.97 };
const gq = (init.estimates.sales[0] - q1.rev) / sum(LY);
const dM = (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev) - sum(LYE) / sum(LY);
const est = { rev: LY[0] * gq, margin: (LYE[0] / LY[0] + dM) * 100 };
est.ebitda = est.rev * est.margin / 100;
est.pbt = est.ebitda + (F0.otherIncome[0] - Q1.oi) / 3 - (F0.dep[0] - Q1.dep) / 3 - (F0.interest[0] - Q1.int) / 3;
est.pat = est.pbt * (1 - 0.275); est.eps = est.pat / sh;
// Actuals (₹ cr; results filing and deck): EBITDA post-Ind AS 116 before other income (the model basis); pre-Ind AS = after rent.
const act = { rev: 548.02, ebitda: 169.98, pre: 142.43, pbt: 111.50, pat: 82.09, eps: 8.10 };
const ly = { rev: 444.80, ebitda: 148.87, pre: 125.51, pbt: 102.37, pat: 75.25, eps: 7.41 };
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA, post-Ind AS, ex OI (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.margin, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'EBITDA margin, pre-Ind AS (%)', a: mg(act, 'pre'), e: null, c: null, y: mg(ly, 'pre'), q: mg(q1, 'pre'), f: 'pct', bp: true, note: 'After rent (Ind AS 116 impact ₹27.6 cr)' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E: Q2-Q4 revenue +${r1((gq - 1) * 100)}% YoY each, Q2 EBITDA margin ${r1(est.margin)}% (Q2FY26 33.5% less the 2.3 pp fall the initiation implied for Q2-Q4), a third of the rest of FY27E other income, depreciation and lease interest, 27.5% tax and minorities. PAT and EPS are attributable to owners (reported PAT ₹83.9 cr incl. minorities ₹1.8 cr). Tax was 24.8% of PBT, helped by a ₹5.6 cr deferred-tax credit. No pre-results consensus or broker preview was found in public sources.`,
  src: [SRC.res, SRC.ppt, SRC.pr],
};

// Hospital cohorts (company maturity split, Q2FY27 deck): mature = 5+ years (14 hospitals, 1,202 operational beds),
// emerging = 2-5 years (7, 476 beds), new = under 2 years (Rajahmundry, Electronic City, HRBR, Nellore and Guntur from 1-Sep).
// Q1FY27 mature ARPOB is the deck's restated ₹71,444 (₹70,662 in the Q1 deck).
const ops = {
  verticalsHead: 'Hospital cohorts, Q2FY27 (maturity split)', geosHead: 'Network volumes, beds and price, Q2FY27', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Mature: IP discharges (22,103)', g(22103, 18620), g(22103, 21683)], ['Mature: ARPOB (₹66,922)', g(66922, 71444), g(66922, 59097)],
    ['Emerging: IP discharges (8,845)', g(8845, 7207), g(8845, 6697)], ['Emerging: ARPOB (₹59,096)', g(59096, 60596), g(59096, 51461)],
    ['Emerging: operational beds (476)', 0, g(476, 419)],
    ['New: IP discharges (1,758)', g(1758, 1059), null], ['New: ARPOB (₹42,701)', g(42701, 42460), null],
  ],
  geos: [
    ['Revenue (₹548 cr)', g(act.rev, q1.rev), g(act.rev, ly.rev)], ['IP discharges (32,706)', g(32706, 26886), g(32706, 28380)],
    ['OP consultations (5,07,114)', g(507114, 410590), g(507114, 427595)], ['Deliveries (5,719)', g(5719, 4910), g(5719, 4753)],
    ['Operational beds (1,910)', g(1910, 1862), g(1910, 1621)], ['Occupied beds (~940)', g(1910 * 49.19, 1862 * 41.24), g(1910 * 49.19, 1621 * 51.95)],
    ['ARPOB (₹63,413)', g(63413, 67256), g(63413, 57396)],
  ],
  kpis: [
    ['Occupancy, network (%)', '49.2', '41.2', 'Q2FY26 52.0%; management: almost no seasonal business in the last three quarters (deficient monsoon)'],
    ['Occupancy: mature / emerging / new (%)', '54.2 / 47.2 / 27.4', '45.0 / 38.9 / 22.6', 'Mature Q2FY26 54.5%; management puts the mature ceiling at ~60%'],
    ['Pre-Ind AS EBITDA margin: mature / emerging / new (%)', '28 / 26 / (16)', '–', 'Company maturity table; group 26%. Rajahmundry and Mahadevapura at operational breakeven'],
    ['Pre-Ind AS EBITDA (₹ cr) / margin (%)', `${act.pre.toFixed(1)} / ${r1(mg(act, 'pre')).toFixed(1)}`, `${q1.pre.toFixed(1)} / ${r1(mg(q1, 'pre')).toFixed(1)}`, 'Rent (Ind AS 116 impact) ₹27.6 cr; Q2FY26 ₹125.5 cr / 28.2%'],
    ['Specialty mix: paediatrics / women care / IVF (%)', '65 / 30 / 5', '–', 'Q2FY26 67 / 29 / 3 (incl. outpatient revenue)'],
    ['Payor mix: cash / insurance (%)', '63.3 / 36.7', '–', 'Q2FY26 63.9 / 36.1; government schemes <1% of revenue'],
    ['ALOS (days)', '2.64', '2.60', 'Q2FY26 2.73'],
    ['Capacity beds (period end)', '2,555', '2,435', 'Nellore (70, acquired 64%) and Guntur (50, leased) opened 1-Sep-2026'],
    ['Cash, deposits and mutual funds (₹ cr)', '543', '613', 'H1: Nellore ₹18.3 cr, treasury shares for ESOP ₹42.9 cr, dividend ₹35.5 cr; no borrowings'],
    ['Capex (₹ cr)', '81.9', '56', 'H1 cash capex ₹138 cr; operating cash flow ₹218 cr'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.res, SRC.call],
};

const quotes = [
  ['Dr Ramesh Kancharla, Chairman & MD', 'However, over the last three quarters, we have not witnessed much of the usual seasonal business.', 'call'],
  ['Abrarali Dalal, Group CEO', 'We will continue to maintain a threshold of around 25%–26% pre-Ind AS EBITDA margin, even as we expand our network.', 'call'],
  ['Dr Ramesh Kancharla, Chairman & MD', 'There could be some margin pressure for a few quarters or even a year, perhaps in the range of 0.5% to 1%.', 'call'],
  ['Abrarali Dalal, Group CEO', 'We remain optimistic about the growth outlook, but our stated expectation continues to be high-teens growth.', 'call'],
  ['Dr Ramesh Kancharla, Chairman & MD', 'Normally, we indicate an ARPOB growth expectation of around 7%–8%.', 'call'],
  ['Dr Ramesh Kancharla, Chairman & MD', 'We believe that the maximum occupancy level we can achieve is around 60%.', 'call'],
  ['Dr Ramesh Kancharla, Chairman & MD', 'There could be some delays, but I would not expect them to exceed two quarters.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen model), new = this build. EPS = the engine's
// (frozen initiation vs this build, same share count), not rounded PAT / shares.
const old = init.estimates, oe = F0.eps, ne = F.eps;
const BL0 = A0.businessLines, BL = A.businessLines, pipe = B => F.years.map(y => sum(Object.values(B.pipeline[y])));
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, post-Ind AS (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
    { k: 'Capex incl. new leases, Nellore (₹ cr)', old: F0.capex, neu: F.capex, f: 'n0' },
  ],
  drivers: [
    ['Revenue growth (%)', F0.salesGrowth.map(r1), F.salesGrowth.map(r1)],
    ['Mature occupancy (%)', BL0.mature.occupancyPct, BL.mature.occupancyPct],
    ['Mature ARPOB (₹)', BL0.mature.arpob, BL.mature.arpob],
    ['New-unit occupancy (%)', BL0.newUnits.occupancyPct, BL.newUnits.occupancyPct],
    ['Pipeline hospitals revenue (₹ cr)', pipe(BL0), pipe(BL)],
    ['Other income (₹ cr)', F0.otherIncome, F.otherIncome],
    ['Lease interest (₹ cr)', F0.interest, F.interest],
  ],
};

const mth = (VV, k) => VV.blend.methods.find(m => m.key === k);
const ev = mth(V, 'ev'), pe = mth(V, 'pe'), dcf = mth(V, 'dcf'), ev0 = mth(V0, 'ev');
const nd = -(F.treasury[1] + F.treasury[2]) / 2, nd0 = -(F0.treasury[1] + F0.treasury[2]) / 2; // Sep-28E net debt incl. leases
const ch = i => r1((ne[i] / oe[i] - 1) * 100), rv = i => r1((F.sales[i] / old.sales[i] - 1) * 100);
const pre = i => r1((F.ebitda[i] - [108, 120, 132][i]) / F.sales[i] * 100); // pre-Ind AS: less GAM's rent estimate (initiation)
const out = {
  symbol: 'RAINBOW', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-31', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Growth of 23% without a monsoon season; margin as planned. Estimates up 0-1%, BUY retained',
  verdict: `Revenue beat our path by ${Math.round((act.rev / est.rev - 1) * 100)}%, EBITDA by ${r1((act.ebitda / est.ebitda - 1) * 100)}% (margin ${p1(mg(act))}% vs our ${p1(est.margin)}%) and profit to owners by ${Math.round((act.pat / est.pat - 1) * 100)}%. We raise FY27E revenue by ${rv(0)}% and EPS by ${ch(0)}% (FY28-29E +${ch(1)}% / +${ch(2)}%); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${px2(PX)} the stock offers ${Math.round(up)}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${g(act.rev, ly.rev)}% YoY, +${g(act.rev, q1.rev)}% QoQ) against our ~₹${n0(est.rev)} cr, in a quarter management says had almost no seasonal business: IP discharges +15%, OP consultations +19%, deliveries +20% and ARPOB +10% to ₹63,413 (more obstetrics, IVF now ~5% of revenue, shorter stays). Network occupancy 49.2% (52.0% a year ago) on 18% more beds.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${g(act.ebitda, ly.ebitda)}%), margin ${p1(mg(act))}% (33.5% a year ago; our ${p1(est.margin)}%); pre-Ind AS ${p1(mg(act, 'pre'))}% (28.2%). The fall was already in our path (FY27E 30.0% vs 32.2% in FY26): marketing (~2% of revenue), doctor fees (+32% YoY) and new hospitals (−16% pre-Ind AS margin on 4% of revenue). Profit to owners ₹${r1(act.pat)} cr (+${g(act.pat, ly.pat)}%) beat our ₹${n0(est.pat)} cr, partly on a lower tax rate.`,
    'Cohorts: mature hospitals held 54.2% occupancy (54.5%) with ARPOB +13%; the seven emerging hospitals ran at 47.2% (44.7%) and a 26% pre-Ind AS margin, close to mature\'s 28%. Nellore (acquired, 64%, ₹19.8 cr) and Guntur opened on 1-Sep; Indore starts in Q3, Malad in Q1FY28; Gurugram Sector 56 now Q4FY28 (press release).',
    `What changed: little. FY27E revenue +${rv(0)}% to ₹${n0(F.sales[0])} cr, mature ARPOB +6% a year (was ~5.5%; management: 7-8% is normal), margins kept at 30.0 / 30.5 / 30.0% post-Ind AS (≈ ${pre(0)} / ${pre(1)} / ${pre(2)}% pre-Ind AS, at or near management's new 25-26% "threshold"), the ₹20 cr Nellore price added to capex. Method and 20x Sep-28E EV/EBITDA unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was a high-margin specialty chain whose growth comes from filling new beds, with the risk that expansion into costlier northern and western markets dilutes margins for years. Q2 supports the near term: 23% growth with little help from the season (marketing, new doctors, obstetrics and IVF did it), an emerging cohort earning close to mature margins, and new-hospital losses that cost under 1 pp of group margin. The stock is ${Math.round((1 - PX / prev.price) * 100)}% below the initiation price while our estimates rose slightly, so the upside is now ${Math.round(up)}%.`,
    `Margins: management now speaks of a 25-26% pre-Ind AS "threshold" (it guided 24-25% for FY27 before) and 0.5-1 pp of pressure when many beds open together. Our post-Ind AS ${F.ebitda.map((e, i) => r1(e / F.sales[i] * 100).toFixed(1)).join(' / ')}% for FY27-29E equal ~${pre(0)} / ${pre(1)} / ${pre(2)}% pre-Ind AS. The real test is FY29, when the 325-bed Gurugram hub, Pune and Seegehalli open; management would not yet size NCR losses ("too early"), only a two-year path to breakeven.`,
    `Revenue: we take H2FY27 at +21% YoY (Q3FY26 was a weak season; Nellore and Guntur add from September, Indore from Q3) for FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr), then +${r1(F.salesGrowth[1])}% / +${r1(F.salesGrowth[2])}%: mature occupancy 51.5 / 52.5% (ceiling ~60%), ARPOB +6% a year, new units at 43.5 / 46.5%, pipeline hospitals ₹${pipe(BL)[1]} / ${pipe(BL)[2]} cr (Gurugram Sector 56 one quarter later). Below EBITDA, lease interest rises ₹2 cr a year and other income falls ₹1-5 cr: cash is ₹543 cr after Nellore, ₹42.9 cr of treasury shares bought for its ESOP and the dividend. Management's own growth expectation is "high-teens"; our ~20% for FY28-29E needs the pipeline on time.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr (post-Ind AS), less net debt incl. leases ₹${n0(nd)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 20x Sep-28E EV/EBITDA (post-Ind AS, lease liabilities in net debt), set at initiation from Rainbow's 21.5x forward median since listing less the hospital peers' 7.4% de-rating; five weeks on, nothing is rolled forward. Sep-28E EBITDA rises to ₹${n0(ev.metric)} cr (was ₹${n0(ev0.metric)} cr) and the net debt we deduct to ₹${n0(nd)} cr (was ₹${n0(nd0)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 2-Nov-2026 close of ₹${px2(PX)} (+${g(PX, PXPREV)}% on the day from ₹${px2(PXPREV)}). The P/E cross-check (₹${n0(pe.value)}) is lower and the DCF (₹${n0(dcf.value)}) only ${Math.round((dcf.value / PX - 1) * 100)}% above the price: the target needs the market to keep paying ~20x for this growth.`,
    scen: [['Bear', SC.bear.tp, '18x: two more weak seasons, occupancy stuck at 41-45%, NCR, Mumbai and Pune ramp slowly, margin toward 28%'], ['Base', V.tp, '20x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '24.5x: a normal season on top of today\'s volumes, new hospitals at 45%+ a year early, margin toward 32%']],
  },
  risks: [
    'Season: a fourth weak paediatric season in a row would hit occupancy and margin together; Q2 shows the base business can grow without it, not that the season is irrelevant.',
    'Expansion: ~2,300 beds planned over three years, most in new cities (Gurugram hub, Mumbai, Pune, Indore, Amaravati); management allows delays of up to two quarters and two years to breakeven.',
    'Margin: marketing, doctor fees (+32% YoY) and start-up losses could push the pre-Ind AS margin below the 25-26% threshold management has set.',
    'Competition in obstetrics (Cloudnine, Motherhood) in the cities Rainbow is entering; higher insurance share in metros.',
    'Upside: volumes keep growing ~20% and a normal season returns on top; IVF scales; ARPOB grows at management\'s 7-8%.',
  ],
  estimates,
  keyFinNote: 'EBITDA post-Ind AS 116 (rent excluded; lease liabilities counted in net debt); net profit attributable to owners (forecast minorities sit in the tax line).',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 31-Oct-2026 results, press release and investor presentation, the 2-Nov-2026 earnings call (10:00 IST) and the 2-Nov NSE closing price. No pre-results consensus was found; broker notes after the update date are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RAINBOW Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} (${r1(est.margin)}%) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pbt}/${act.pat}/${act.eps}; EPS chg ${ch(0)}/${ch(1)}/${ch(2)}%`);
