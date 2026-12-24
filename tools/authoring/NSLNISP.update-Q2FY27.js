// NMDC Steel (NSLNISP) Q2FY27 results update, dated 13-Nov-2026: the trading day after the 12-Nov-2026 results (board
// meeting 18:55-19:10 IST, after market). Writes data/raw/NSLNISP/research/updates/Q2FY27.json, read by public/update.html.
// New estimates, target and scenarios come from data/models/NSLNISP.json; old estimates are the initiation's (history.json);
// the initiation build is public/frozen/NSLNISP.json. Part 2 (NSLNISP.update-Q2FY27.part2.js) writes the file.
// Usage: node src/model.js NSLNISP && node tools/authoring/NSLNISP.update-Q2FY27.js && node src/model.js NSLNISP
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'NSLNISP', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'NSLNISP.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'NSLNISP.json'), 'utf8')); // the 30-Sep initiation build
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-13', PRICE = 40.54; // NSE bhavcopy 13-Nov-2026, ClsPric (12-Nov: 40.71)
if (M.meta.asOf !== DATE) throw new Error(`NSLNISP model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (Math.abs(M.price.last - PRICE) > 0.005) throw new Error(`model price ${M.price.last} is not the 13-Nov NSE close ${PRICE}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, r2 = v => Math.round(v * 100) / 100;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 13-Nov-2026). NSL published no press release, presentation, volumes or call; the
// figures are from the exchange filing (scanned; read page by page). Steel-price and coal context comes from SAIL's and
// Jindal Steel's Q2 calls, both held before our date.
const SRC = {
  fil: { t: 'NMDC Steel Q2FY27 unaudited results, balance sheet, cash flow and notes, filed with BSE/NSE on 12-Nov-2026 (board meeting 18:55-19:10 IST)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=bbf39109-5d45-4f8e-9e4c-def96d0768c7.pdf' },
  so: { t: 'SteelOrbis, 13-Nov-2026 13:21 IST (NMDC Steel returns to profit in Q2; revenue +11% YoY)', url: 'https://www.steelorbis.com/steel-news/latest-news/indias-nmdc-steel-limited-returns-to-profit-in-q2-fy-2026-27-1490668.htm' },
  psu: { t: 'PSU Connect, 13-Nov-2026 (Q2 and H1 FY27 results, key ratios)', url: 'https://www.psuconnect.in/financial/nmdc-steel-limited-declares-q2-h1-fy27-unaudited-financial-results' },
  coil: { t: 'PSU Connect, 5-Nov-2026 (record 455 HR coils rolled on 3-Nov-2026; previous record 440 on 1-Nov)', url: 'https://www.psuconnect.in/psu-news/nmdc-steel-hits-record-455-hr-coils-in-a-single-day-at-nagarnar-plant' },
  nmdc: { t: 'CompoundingAI, NMDC Q2FY27 results analysis, 12-Nov-2026 (NSL demerger receivable; steel trading ceased)', url: 'https://compoundingai.in/market-news/nmdc-q2-fy27-results-analysis' },
  sail: { t: 'SAIL Q2FY27 earnings call, 28-Oct-2026 (transcript filed with NSE 31-Oct-2026): NSL volumes, flat-steel NSR, coking coal', url: 'https://nsearchives.nseindia.com/corporate/SAIL_31102026171054_Transcript_seint.pdf' },
  jsp: { t: 'Jindal Steel Q2FY27 earnings call, 23-Oct-2026, as summarised by CompoundingAI (24-Oct-2026): HRC prices, Q3 coking coal', url: 'https://compoundingai.in/market-news/jindalstel-q2-fy27-earnings-call' },
  nse: { t: 'NSE bhavcopy, 12 and 13-Nov-2026 (closing price, EQ series)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261113_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (standalone; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/NSLNISP/' },
};

// Q2FY27 actual (filing), Q1FY27 and Q2FY26 (same filing). EBITDA on Screener's basis = revenue less materials (incl. the
// change in inventories), employee and other expenses; it excludes other income.
const P = (rev, oi, mat, stk, emp, oth, fin, dep, pbt, tax, pat, eps) => ({ rev, oi, mat: mat + stk, emp, oth, fin, dep, pbt, tax, pat, eps, ebitda: rev - (mat + stk) - emp - oth });
const act = P(3764.37, 28.51, 2606.64, -139.54, 35.42, 799.12, 136.61, 251.91, 102.72, 41.69, 61.03, 0.21);
const q1 = P(3661.84, 42.89, 2509.37, -121.36, 31.23, 843.04, 126.38, 242.12, 73.95, 23.44, 50.51, 0.17);
const q2fy26 = P(3389.90, 21.13, 2013.96, 356.70, 22.04, 789.93, 128.43, 282.62, -182.65, -67.87, -114.78, -0.39);

// GAM's implied Q2 estimate = the initiation's FY27E less Q1 actuals, spread evenly over Q2-Q4 (the initiation stated
// "~Rs473 cr of EBITDA a quarter for Q2-Q4"): revenue, EBITDA, other income, finance cost and depreciation are each
// (FY27E - Q1) / 3, from the frozen initiation build; tax 25.2%.
const fz = FZ.forecast.F, third = (k, q) => (fz[k][0] - q) / 3;
const est = { rev: third('sales', q1.rev), ebitda: third('ebitda', q1.ebitda), oi: third('otherIncome', q1.oi), fin: third('interest', q1.fin), dep: third('dep', q1.dep) };
est.pbt = est.ebitda + est.oi - est.fin - est.dep; est.pat = est.pbt * (1 - 0.252); est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100, tr = o => o.tax / o.pbt * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Tax rate (%, all deferred)', a: tr(act), e: 25.2, c: null, y: null, q: tr(q1), f: 'pct', pp: true, lowerBetter: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1 actuals, spread evenly over Q2-Q4 (the initiation's stated ~₹473 cr of EBITDA a quarter): revenue ₹${n0(est.rev)} cr, EBITDA ₹${n0(est.ebitda)} cr, other income, finance cost and depreciation a third of the FY27E remainder, tax 25.2%. EBITDA on Screener's basis (excludes other income). No broker covers NMDC Steel, so there is no consensus. The company disclosed no volumes.`,
  src: [SRC.fil, SRC.so, SRC.scr],
};

// Operating metrics. NSL publishes no volumes, so the two small tables carry the P&L lines and the balance sheet (% change
// QoQ and YoY); the 30-Jun balance sheet was not published, so QoQ is shown only where the filing or NMDC gave June figures.
const g = (a, b) => (a != null && b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticalsHead: 'P&L line, Q2FY27', geosHead: 'Balance sheet, 30-Sep-2026', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Revenue (₹${n0(act.rev)} cr)`, g(act.rev, q1.rev), g(act.rev, q2fy26.rev)],
    [`Materials incl. stock change (₹${n0(act.mat)} cr)`, g(act.mat, q1.mat), g(act.mat, q2fy26.mat)],
    [`Other expenses (₹${n0(act.oth)} cr)`, g(act.oth, q1.oth), g(act.oth, q2fy26.oth)],
    [`Employee cost (₹${n0(act.emp)} cr)`, g(act.emp, q1.emp), g(act.emp, q2fy26.emp)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, g(act.ebitda, q1.ebitda), g(act.ebitda, q2fy26.ebitda)],
    [`Finance cost (₹${n0(act.fin)} cr)`, g(act.fin, q1.fin), g(act.fin, q2fy26.fin)],
    [`PAT (₹${n0(act.pat)} cr; Q2FY26 a loss)`, g(act.pat, q1.pat), null],
  ],
  geos: [
    ['Borrowings (₹4,837 cr)', g(4836.92, 5056.15), g(4836.92, 5298.63)],
    ['Rupee term loan (₹3,065 cr)', g(3065.17, 3177.27), null],
    ['Working-capital loans (₹1,763 cr)', g(1762.63, 1870.73), null],
    ['Inventories (₹4,511 cr)', null, g(4510.85, 2928.59)],
    ['Trade receivables (₹147 cr)', null, g(146.80, 400.04)],
    ['Demerger dues to NMDC (₹1,501 cr)', g(1501.39, 1601.39), null],
    ['Net worth (₹13,289 cr)', g(13289.41, 13228.35), g(13289.41, 13025.26)],
  ],
  kpis: [
    ['HR coil sales volume', 'Not disclosed', 'Not disclosed', 'No press release, presentation or call again'],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${r1(mg(q2fy26))}%; Q4FY26 20.8%`],
    ['Materials incl. stock change (% of revenue)', r1(act.mat / act.rev * 100).toFixed(1), r1(q1.mat / q1.rev * 100).toFixed(1), `${r1(q2fy26.mat / q2fy26.rev * 100)}% in Q2FY26`],
    ['Finished goods and WIP stock build (₹ cr)', '140', '121', 'H1 ₹261 cr; all inventories +₹613 cr since March'],
    ['Operating cash flow, H1 (₹ cr)', '162', '–', 'H1FY26 ₹847 cr; inventories +₹613 cr, trade payables and other financial liabilities −₹465 cr'],
    ['Borrowings (₹ cr)', '4,837', '5,056', 'Term loan and WC loans at 8.40%; ₹4,602 cr at Mar-26'],
    ['Interest service coverage (x)', '1.75', '1.59', 'Company ratio; H1 1.67x'],
    ['Deferred tax asset (₹ cr)', '1,514', '–', 'Mar-26 ₹1,581 cr; Q2 tax all deferred'],
    ['HR coils rolled in a day (record)', '455 (3-Nov)', '440 (1-Nov)', 'Highest since start-up; a peak day, not a run-rate'],
  ],
  src: [SRC.fil, SRC.nmdc, SRC.coil],
};

const quotes = [
  ['Ashok Kumar Panda, SAIL, asked whether its FY27 sales include NSL coil', 'NSL is kind of NIL actually. We\'re not doing anything for NSL.', 'sail'],
  ['CompoundingAI, on NMDC\'s Q2FY27 results (NMDC traded NSL coil in FY26)', 'Steel trading activities confirmed ceased; purchase of stock-in-trade nil in Q2 and H1.', 'nmdc'],
  ['Ashok Kumar Panda, SAIL, on flat-steel prices', 'Second quarter average for the company long is INR 54,400 and flat is INR 57,000 ... the month of October, the long NSR is INR 58,700, flat is INR 61,700.', 'sail'],
  ['Ashok Kumar Panda, SAIL, on imported coking coal', 'Maybe in quarter 3, the imported coal rate could be hovering around INR 23,500 something. In quarter 4, it could be back to around INR 22,000.', 'sail'],
  ['Jindal Steel management, on HRC prices in Q2', 'HRC moved from Rs.51,000/t to Rs.60,000/t over the quarter.', 'jsp'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen build), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = FZ.research.assumptions, OB = OA.steelBuild, NB = A.steelBuild;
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
    ['HR coil sales (000 t)', OB.volume.map(v => v * 1000), NB.volume.map(v => v * 1000)],
    ['Revenue per tonne of coil (₹)', OB.nsr, NB.nsr],
    ['EBITDA per tonne of coil (₹)', OB.ebitdaPerTonne, NB.ebitdaPerTonne],
    ['Finance cost (₹ cr)', OA.interest, A.interest],
    ['Depreciation (₹ cr)', fz.dep.map(Math.round), F.dep.map(Math.round)],
    ['Tax rate (%)', OA.taxRate, A.taxRate],
  ],
};

const so = V.sotp, ebP = so.parts[0], nd = so.parts[1], ndOld = -FZ.forecast.dcf.sotp.parts[1].value;
const meth = k => V.blend.methods.find(m => m.key === k), sotp = meth('sotp'), peer = meth('peer'), dcf = meth('dcf');
const up = (V.tp / PRICE - 1) * 100, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const h1 = act.ebitda + q1.ebitda, h2 = F.ebitda[0] - h1, pc = (a, b) => Math.round((a / b - 1) * 1000) / 10;
const out = {
  symbol: 'NSLNISP', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: PRICE, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `EBITDA on our path, profit below it; NSL now sells its own coil. FY27E EBITDA +${Math.round(pc(F.ebitda[0], old.ebitda[0]))}%, target ₹${V.tp} unchanged, HOLD`,
  verdict: `EBITDA of ₹${n0(act.ebitda)} cr was ${Math.abs(Math.round(pc(act.ebitda, est.ebitda)))}% below our ₹${n0(est.ebitda)} cr path, but PAT of ₹${n0(act.pat)} cr was ${Math.abs(Math.round(pc(act.pat, est.pat)))}% below as finance cost, depreciation and a 41% deferred-tax charge took more. We raise FY27E EBITDA ${r1(pc(F.ebitda[0], old.ebitda[0]))}% on October steel prices and trim FY27-29E EPS 1-3%; Sep-28E EBITDA and the 10x multiple are unchanged, so the target stays ₹${V.tp}. At ₹${PRICE} the upside is ${r1(up)}%: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pc(act.rev, q2fy26.rev))}% YoY, +${r1(pc(act.rev, q1.rev))}% QoQ), ${Math.abs(r1(pc(act.rev, est.rev)))}% below our path. EBITDA ₹${n0(act.ebitda)} cr (Screener basis), margin ${r1(mg(act))}% (Q1 ${r1(mg(q1))}%, a year ago ${r1(mg(q2fy26))}%): materials held at ~65% of revenue and other expenses fell 5% QoQ. Still no volumes, press release or call.`,
    `Below EBITDA the quarter was weaker than our path: finance cost ₹${n0(act.fin)} cr (+8% QoQ), depreciation ₹${n0(act.dep)} cr and a deferred-tax charge of ${r1(act.tax / act.pbt * 100)}% left PAT at ₹${n0(act.pat)} cr (EPS ₹${act.eps}) against our ₹${n0(est.pat)} cr. H1 PAT ₹112 cr, against a ₹89 cr loss in H1FY26.`,
    'Cash was thin: H1 operating cash flow ₹162 cr (₹847 cr in H1FY26) as inventories rose ₹613 cr to ₹4,511 cr. Borrowings ₹4,837 cr (−₹219 cr QoQ, +₹235 cr since March); the demerger dues to NMDC fell to ₹1,501 cr (₹1,601 cr in June, per NMDC).',
    `What changed: NSL now sells its own coil. SAIL said on 28-Oct it is doing nothing for NSL this year and NMDC has stopped trading NSL coil, yet revenue rose and receivables are only ₹147 cr. We lift FY27E EBITDA per tonne to ₹${n0(NB.ebitdaPerTonne[0])} (was ₹${n0(OB.ebitdaPerTonne[0])}) for October's higher coil prices net of dearer coal; FY28-29E unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that NSL is now a working steel plant earning a thin margin (~₹7,000 of EBITDA per tonne of coil) on commodity HR coil, capped by imported coal, no captive ore and an uncertain owner, and that FY26's Q4 (₹806 cr of EBITDA) was the exception. Q2 fits that case: a second quarter in a row at ₹400-470 cr and a ~12% margin. The PAT miss is mostly below the line, and its largest single item (tax) is a non-cash deferred-tax charge.`,
    'The question we flagged at initiation, who sells NSL\'s coil, now has an answer: NSL does. SAIL says it is selling none of it this year (28-Oct call) and NMDC\'s trading has stopped. So far the switch has worked (revenue +11% YoY, receivables down to ₹147 cr, which suggests cash or advance terms), but finished goods and work-in-progress rose ₹261 cr in H1 and all inventories ₹613 cr. With the mill setting rolling records (455 coils on 3-Nov), the risk is that selling, not making, becomes the limit; more stock or lower realisations in Q3 would show it first.',
    `Estimates: Q3 opens with flat steel well above the Q2 average (SAIL's flats NSR ₹61,700/t in October vs ₹57,000; Jindal Steel: HRC rose from ₹51,000 to ₹60,000 over Q2) while imported coal rises (SAIL ₹24,100/t in October, ~₹23,500 in Q3; Jindal Steel +US$20-25/t). We take H2 EBITDA at ₹${n0(h2)} cr (~₹${n0(h2 / 2)} cr a quarter): FY27E EBITDA ₹${n0(F.ebitda[0])} cr (was ₹${n0(old.ebitda[0])} cr). Finance cost rises to ₹${A.interest[0]} cr, depreciation to ~₹${n0(F.dep[0])} cr (4.45% of gross block) and the FY27E tax rate to ${A.taxRate[0]}% (H1 actual), so FY27E EPS falls ${Math.abs(r1(pc(ne[0], oe[0])))}% despite the higher EBITDA; FY28-29E EPS fall ${Math.abs(r1(pc(ne[1], oe[1])))}% and ${Math.abs(r1(pc(ne[2], oe[2])))}% on depreciation alone. We do not carry October prices into FY28, when the safeguard duty steps down and new flat capacity arrives.`,
    `Why the target is unchanged: it rests on Sep-28E EBITDA (₹${n0(ebP.metric)} cr, unchanged) and adjusted net debt at Sep-27E (₹${n0(-nd.value)} cr, was ₹${n0(ndOld)} cr). If H1's stock build does not reverse in H2, net debt would be ~₹200-300 cr higher (₹0.7-1.0 a share). The stock is ${Math.abs(r1(pc(PRICE, prev.price)))}% below its initiation price; on 13-Nov it opened 3.2% higher at ₹42.00 and closed 0.4% lower at ₹${PRICE}, on six times the previous day's volume.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `10x Sep-28E EBITDA ₹${n0(ebP.metric)} cr = EV ₹${n0(ebP.value)} cr, less adjusted net debt ₹${n0(-nd.value)} cr (Sep-27E; dues to NMDC in, deferred tax asset out)`, r2(sotp.value)],
      ['EV/EBITDA at peers\' multiple (cross-check)', `${peer.mult}x Sep-28E EBITDA (median of our multiples for the listed steel names), less the same net debt`, r2(peer.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%, EBITDA margin fading to 12.5%`, r2(dcf.value)],
    ],
    text: `We keep the method and the multiple (10x Sep-28E EV/EBITDA: NSL's own one-year-forward median since Apr-2024, 11.8x, less the steel peers' 13.6% de-rating over the same window) and roll nothing forward: six weeks on, only FY27E earnings and net debt change, and they nearly offset. Target ₹${V.tp} (₹${r2(sotp.value)} before rounding; was ₹${prev.tp}), ${r1(up)}% above the 13-Nov-2026 close of ₹${PRICE}: HOLD under our rule (BUY ≥ +15%, SELL < −5%). The cross-checks are lower: ₹${r1(peer.value)} at the peers' 8.5x and ₹${r1(dcf.value)} on the DCF.`,
    scen: [['Bear', SC.bear.tp, '9.5x; EBITDA ~₹5,500-5,900/t: imports return as the safeguard steps down, coal stays high, own selling needs discounts'], ['Base', V.tp, '10x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '12x; EBITDA ~₹8,400-8,900/t: coil holds near autumn-2026 prices, coal eases, plant runs full; the stake sale moves']],
  },
  risks: [
    'Selling: NSL now markets its coil itself; if its network cannot keep up with the mill, stock builds further (inventories already +₹613 cr in H1) or realisations fall.',
    'Steel prices: October\'s levels may not hold; the safeguard duty steps down from Apr-2027 and new flat capacity arrives in FY28.',
    'Coal: all coking coal is imported (SAIL sees ₹23,500/t in Q3); a further rise would hit NSL harder than integrated peers with captive coal or ore.',
    'NMDC dues: ore dues are interest-free and the demerger dues are being repaid; any interest charge, or faster repayment, would cut profit or lift borrowings.',
    'Upside: prices hold into FY28, volume runs above our 2.60-2.85 MT, or the Government\'s sale of its 50.79% stake to a strategic buyer moves.',
  ],
  estimates,
  keyFinNote: `EBITDA on Screener's basis (excludes other income); tax is deferred (little cash tax while past losses last); EPS on 293.06 cr shares; P/E at the 13-Nov-2026 close of ₹${PRICE}.`,
  asOfNote: 'Written with information public by the close on 13-Nov-2026: the Q2FY27 results filed on 12-Nov-2026 (board meeting ended 19:10 IST), results-day coverage, NMDC\'s 12-Nov results commentary, SAIL\'s 28-Oct and Jindal Steel\'s 23-Oct earnings calls for steel prices and coal, and the 13-Nov NSE closing price. NMDC Steel held no call and published no press release, presentation or volumes.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`NSLNISP Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} PAT ${r1(est.pat)} vs act ${n0(act.rev)}/${n0(act.ebitda)}/${act.pat}; EPS old ${oe.map(r2)} new ${ne.map(r2)}`);
