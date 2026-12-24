// BEML Q2FY27 (Jul-Sep 2026) results update, dated 6-Nov-2026: the trading day after the 5-Nov-2026 results (board meeting
// 11:00-13:45 IST, filed in market hours). March year-end (FY26 = Apr-2025 to Mar-2026; results "for the quarter and six
// months ended 30-09-2026"). Writes data/raw/BEML/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/BEML.json; old estimates are the initiation's (history.json events[0]); the
// implied quarterly estimate uses the frozen initiation model (public/frozen/BEML.json).
// Usage: node src/model.js BEML && node tools/authoring/BEML.update-Q2FY27.js && node src/model.js BEML
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BEML', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BEML.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'BEML.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`BEML model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const p1 = v => r1(v).toFixed(1), inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// The engine has no exchange close for 6-Nov (its price is the weekly 30-Oct point), so price and upside use CLOSE.
const CLOSE = 1953.2, PREV_CLOSE = 1990.9, PRE_RESULTS = 2123.0; // 6-Nov, 5-Nov, 4-Nov-2026 closes, Screener.in daily series (NSE)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const SH_REP = 8.329; // crore shares in issue after the 1:2 split of Nov-2025 (consolidated Q2 EPS ₹4.00 on PAT ₹33.34 cr)

// Sources (all public by the close on 6-Nov-2026). No earnings call was held for Q2 by 6-Nov (the next investor meet was
// 4-Dec-2026), so management quotes are the standing FY27 guidance from the Q1FY27 call of 13-Aug-2026.
const SRC = {
  res: { t: 'BEML statement of standalone and consolidated unaudited results, quarter and six months ended 30-Sep-2026 (BSE/NSE, 5-Nov-2026; board meeting 11:00-13:45 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0546278c-39a8-4e59-9d07-ee4eb5fac0b1.pdf' },
  hl: { t: 'BEML "Information for investors": order book, inventory, borrowings, receivables and net working capital at 30-Sep-2026 (BSE/NSE, 5-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/0089a469-b401-4564-98e9-687f1eb57022.pdf' },
  poll: { t: 'IndiaIPO, 5-Nov-2026 (CNBC-TV18 poll: revenue ₹981 cr, EBITDA ₹92 cr, margin 9.3%, PAT ₹58 cr; results-day share move)', url: 'https://www.indiaipo.in/news/detail/beml-shares-fall-over-4-after-q2-results-largely-miss-estimates' },
  nhs: { t: 'PSU Connect, 18-Sep-2026 (BEML filing: NHSRCL order of over ₹5,400 cr for Mumbai-Ahmedabad high-speed rolling stock, supply and maintenance)', url: 'https://www.psuconnect.in/psu-news/beml-bags-over-5-400-crore-order-from-nhsrcl-for-mumbai-ahmedabad-high-speed-rail-rolling-stock' },
  call: { t: 'BEML Q1FY27 investor call hosted by Elara Securities, 13-Aug-2026 (transcript, bemlindia.in)', url: 'https://www.bemlindia.in/wp-content/uploads/2026/08/InvestorsCall-ElaraSec-BEML-Aug13-2026.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit excl. other income) and daily closes', url: 'https://www.screener.in/company/BEML/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr, from the filing; EBITDA = revenue less materials net of inventory change, employee
// cost and other expenses, i.e. Screener's basis before other income), Q1FY27 and Q2FY26.
const pl = (rev, mat, inv, emp, oth, oi, fin, dep, pbt, pat, eps) => ({ rev, mat: mat + inv, emp, oth, ebitda: rev - (mat + inv) - emp - oth, oi, fin, dep, pbt, pat, eps });
const act = pl(1191.61, 723.99, -57.46, 218.66, 226.99, 6.49, 14.88, 23.34, 47.70, 33.34, 4.00);
const q1 = pl(819.62, 428.64, 27.95, 202.63, 158.44, 1.57, 13.87, 23.39, -33.71, -27.01, -3.24);
const q2fy26 = pl(839.09, 477.51, -73.37, 203.45, 158.32, 7.04, 9.91, 20.01, 50.30, 48.03, 5.77);
// Q1FY26 = H1FY26 less Q2FY26 (filing): revenue 1,473.08 - 839.09; materials 849.14 - 477.51; inventory change -120.71 + 73.37;
// employee 412.82 - 203.45; other expenses 307.93 - 158.32. Its EBITDA (₹-49 cr) matches Screener.
const q1fy26 = pl(633.99, 371.63, -47.34, 209.37, 149.61, 8.57, 9.80, 19.76, -70.28, -64.11, -7.70);
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, mat: act.mat + q1.mat, pat: 6.32 };
const h1fy26 = { rev: q2fy26.rev + q1fy26.rev, ebitda: q2fy26.ebitda + q1fy26.ebitda, mat: q2fy26.mat + q1fy26.mat };
// GAM's Q2 estimate = the initiation's FY27E path applied to the quarter (as BHEL): revenue = Q2FY26 x FY27E / FY26 revenue;
// EBITDA margin = Q2FY26 margin + (FY27E 11.5% less FY26's 12.8% before the ₹257 cr of one-time provisions, which sat in
// Q3-Q4FY26, so Q2FY26 is clean); a quarter of FY27E other income, interest and depreciation; 26% tax; EPS on 8.33 cr shares.
const fy26u = (FZ.annual.ebitda.at(-1) + 257) / FZ.annual.sales.at(-1) * 100;
const est = { rev: q2fy26.rev * F0.sales[0] / FZ.annual.sales.at(-1) };
est.m = q2fy26.ebitda / q2fy26.rev * 100 + (F0.ebitdaMargin[0] - fy26u);
est.ebitda = est.rev * est.m / 100; est.oi = F0.otherIncome[0] / 4; est.fin = F0.interest[0] / 4;
est.pbt = est.ebitda + est.oi - est.fin - F0.dep[0] / 4; est.pat = est.pbt * (1 - 0.26); est.eps = est.pat / SH_REP;
const cons = { rev: 981, ebitda: 92, m: 9.3, pat: 58 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Order inflow (₹ cr)', a: 6229, e: null, c: null, y: null, q: 1181, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: cons.m, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0', lowerBetter: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: cons.pat, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated (₹ cr), Screener basis: EBITDA excludes other income. GAM est. = the initiation's FY27E path for the quarter: Q2FY26 revenue +${r1((F0.sales[0] / FZ.annual.sales.at(-1) - 1) * 100)}% and margin −${Math.abs(r1(F0.ebitdaMargin[0] - fy26u))} pt (FY27E 11.5% vs FY26's ${r1(fy26u)}% before one-time provisions booked in Q3-Q4FY26), a quarter of FY27E other income, interest and depreciation, 26% tax, 8.33 cr shares. Consensus = CNBC-TV18 poll. Q2 bookings include the ~₹5,400 cr NHSRCL order (18-Sep-2026).`,
  src: [SRC.res, SRC.hl, SRC.poll, SRC.scr],
};

// Operating metrics. No segment split is published (MCA exemption); costs from the filing, orders and balance sheet from the
// investor highlights (30-Sep-2026 vs 30-Sep-2025; order book vs 1-Jul-2026).
const pct = (a, b) => r1((a - b) / Math.abs(b) * 100), cr = (o, k) => o[k] / o.rev * 100;
const BK = { now: 21388, q1: 16285, inflow: 6229, inflowQ1: 1181, exec: 1126, h2: 3421, later: 17967 };
const ops = {
  verticalsHead: 'Revenue and costs (₹ cr)', geosHead: 'Orders and balance sheet (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Revenue (${n0(act.rev)})`, pct(act.rev, q1.rev), pct(act.rev, q2fy26.rev)],
    [`Materials, net of inventory change (${n0(act.mat)})`, pct(act.mat, q1.mat), pct(act.mat, q2fy26.mat)],
    [`Employee cost (${n0(act.emp)})`, pct(act.emp, q1.emp), pct(act.emp, q2fy26.emp)],
    [`Other expenses (${n0(act.oth)})`, pct(act.oth, q1.oth), pct(act.oth, q2fy26.oth)],
    [`EBITDA (${n0(act.ebitda)}; Q1 ₹2 cr)`, null, pct(act.ebitda, q2fy26.ebitda)],
    [`Finance cost (${n0(act.fin)})`, pct(act.fin, q1.fin), pct(act.fin, q2fy26.fin)],
  ],
  geos: [
    [`Order book (${n0(BK.now)})`, pct(BK.now, BK.q1), null],
    ['Trade receivables (1,938)', null, pct(1938.20, 1439.16)],
    ['Inventories (2,609)', null, pct(2608.51, 2468.51)],
    ['Borrowings (612)', null, pct(611.64, 650.90)],
    ['Net working capital (2,747)', null, pct(2747.27, 2926.21)],
  ],
  kpis: [
    ['Materials (% of revenue)', r1(cr(act, 'mat')).toFixed(1), r1(cr(q1, 'mat')).toFixed(1), `Q2FY26 ${r1(cr(q2fy26, 'mat'))}%; H1 ${r1(h1.mat / h1.rev * 100)}% vs ${r1(h1fy26.mat / h1fy26.rev * 100)}%: rail work with more bought-out content`],
    ['Employee cost (% of revenue)', r1(cr(act, 'emp')).toFixed(1), r1(cr(q1, 'emp')).toFixed(1), `Q2FY26 ${r1(cr(q2fy26, 'emp'))}%: fixed costs spread over more revenue`],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `Q2FY26 ${p1(mg(q2fy26))}%; H1 ${p1(h1.ebitda / h1.rev * 100)}% (H1FY26 ${p1(h1fy26.ebitda / h1fy26.rev * 100)}%)`],
    ['Order inflow (₹ cr)', n0(BK.inflow), n0(BK.inflowQ1), 'Incl. NHSRCL high-speed trainsets, ~₹5,400 cr (18-Sep-2026); H1 ₹7,410 cr vs the ~₹20,000 cr FY27 aim'],
    ['Order book (₹ cr)', n0(BK.now), n0(BK.q1), `${r1(BK.now / F.sales[0])}x our FY27E revenue; ₹${n0(BK.h2)} cr executable in H2FY27, ₹${n0(BK.later)} cr later`],
    ['Orders executed (₹ cr)', n0(BK.exec), 'n.a.', 'Revenue also includes spares and short-cycle sales'],
    ['Operating cash flow, H1 (₹ cr)', '257', '(242) H1FY26', 'Other liabilities (incl. customer advances) +₹264 cr, receivables down ₹304 cr; capex ₹235 cr'],
    ['Borrowings (₹ cr)', '612', '309 (Mar-26)', 'Cash credit and short-term loans; ₹651 cr a year earlier'],
    ['Other comprehensive income (₹ cr)', '(46)', '(2)', 'Actuarial loss on gratuity and retiree medical (H1 ₹64 cr pre-tax); total comprehensive income (₹13) cr'],
  ],
  src: [SRC.res, SRC.hl, SRC.scr],
};

// No call for Q2 by 6-Nov: the yardsticks are management's FY27 guidance from the 13-Aug-2026 call.
const quotes = [
  ['BEML management, Q1FY27 call (13-Aug-2026)', 'So looking at the performance of the first quarter, I expect a similar or better growth in the second quarter and the quarters thereafter.'],
  ['BEML management, Q1FY27 call (13-Aug-2026)', 'for this year, it should be high 20s if all goes well and it should go well because we have the executable orders now'],
  ['BEML management, Q1FY27 call (13-Aug-2026)', 'this year my expectation is, we will again get back to at least 13% of EBITDA'],
  ['BEML management, Q1FY27 call (13-Aug-2026)', 'We expect that with around 30%-40% probability, we should have around INR20,000 crores of order.'],
].map(([who, text]) => ({ who, text, src: `${SRC.call.t}; standing guidance, before the Q2 results` }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = FZ.research.assumptions, yrs = ['FY27E', 'FY28E', 'FY29E'];
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => (v / oe[i] - 1) * 100);
const rmShare = a => yrs.map((y, i) => a.businessLines[y].rm / (a.businessLines[y].mc + a.businessLines[y].def + a.businessLines[y].rm) * 100);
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
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['EBITDA margin (%)', A0.ebitdaMargin, A.ebitdaMargin],
    ['Rail & Metro share of revenue (%)', rmShare(A0).map(r1), rmShare(A).map(r1)],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const r10 = v => Math.round(v / 10) * 10, post24 = r10(36 * pe.metric), exOne = r10(39.5 * pe.metric);
const dTp = (V.tp / prev.tp - 1) * 100, dayMove = pct(CLOSE, PREV_CLOSE), resMove = pct(PREV_CLOSE, PRE_RESULTS), sinceInit = pct(CLOSE, prev.price);
const vsE = k => pct(act[k], est[k]), vsC = k => pct(act[k], cons[k]);
const ptEps = (F.sales[1] + F.sales[2]) / 2 * 0.01 * (1 - 0.26) / sh;
const h2 = F.sales[0] - h1.rev, h2m = (F.ebitda[0] - h1.ebitda) / h2 * 100, h2m13 = (F.sales[0] * 0.13 - h1.ebitda) / h2 * 100;
const out = {
  symbol: 'BEML', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue +42% and a record ₹21,388 cr book; margin falls short. Target up ${Math.round(dTp)}% to ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `Revenue far ahead of our path and the street, margin below both. PAT ₹${r1(act.pat)} cr was ${p1(vsE('pat'))}% above our ₹${r1(est.pat)} cr path but ${Math.abs(Math.round(vsC('pat')))}% below the CNBC-TV18 poll. We raise revenue 4-6% a year, trim FY27-28E margins and change EPS by ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])} (FY27-29E); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(CLOSE)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, q2fy26.rev))}% YoY, +${r1(pct(act.rev, q1.rev))}% QoQ), ${r1(vsE('rev'))}% above our ₹${n0(est.rev)} cr path and ${r1(vsC('rev'))}% above the poll (₹981 cr). Q2 growth beat management's "similar or better" than Q1's +29%; H1 ₹${n0(h1.rev)} cr (+${r1(pct(h1.rev, h1fy26.rev))}%).`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q2FY26 ${r1(mg(q2fy26))}%; our ${r1(est.m)}%; poll 9.3%). Materials took ${r1(cr(act, 'mat'))}% of revenue (${r1(cr(q2fy26, 'mat'))}% a year ago) as rail work grew fastest; lower employee cost per rupee (${r1(cr(act, 'emp'))}% from ${r1(cr(q2fy26, 'emp'))}%) did not offset it. PAT ₹${r1(act.pat)} cr (−${Math.abs(Math.round(pct(act.pat, q2fy26.pat)))}% YoY). A ₹46 cr actuarial loss in other comprehensive income made total comprehensive income negative.`,
    `Orders: ₹${n0(BK.inflow)} cr booked in Q2, mostly the ~₹5,400 cr NHSRCL bullet-train order of 18-Sep-2026, which our 30-Sep initiation still listed as a bid. Book ₹${n0(BK.now)} cr (+${r1(pct(BK.now, BK.q1))}% QoQ), with ₹${n0(BK.h2)} cr executable in H2FY27. H1 operating cash flow +₹257 cr (−₹242 cr a year ago); borrowings ₹612 cr.`,
    `What changed: FY27E revenue ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was ₹${n0(old.sales[0])} cr), FY28-29E +4%; EBITDA margin cut 50 bp (FY27E) and 25 bp (FY28E). Same 37.5x Sep-28E P/E: target +${r1(dTp)}%. The stock fell ${Math.abs(resMove).toFixed(1)}% on results day and ${Math.abs(dayMove).toFixed(1)}% on 6-Nov.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation said rail and defence reach BEML as orders but not yet as margin, and that the year depends on Q4. Q2 fits both halves. Revenue is running ahead, as orders reach bulk production (LHB coaches, Vande Bharat sleeper, metro cars), but the margin (${r1(mg(act))}%) was below a year ago and below our path, which was already under the street's. The cause is gross margin, not overheads: materials rose ${Math.round((cr(act, 'mat') - cr(q2fy26, 'mat')) * 100)} bp of revenue YoY. With no segment disclosure we cannot split mix (rail's bought-out content) from cost overruns. Current provisions are ₹511 cr (₹221 cr a year earlier) after FY26's charges; H1 added a net ₹20 cr.`,
    `Revenue: H1 is ${Math.round(h1.rev / old.sales[0] * 100)}% of our old FY27E, against ${Math.round(h1fy26.rev / 4351 * 100)}% in FY26, and the book holds ₹${n0(BK.h2)} cr for H2. We now model FY27E ₹${n0(F.sales[0])} cr (H2 ₹${n0(h2)} cr, +${r1(pct(h2, 4351 - h1fy26.rev))}% YoY): the bottom of management's "high 20s", because BEML's delivery timing has slipped before. We attribute the extra revenue mostly to Rail & Metro (no split was given). FY28-29E rise by ₹250-300 cr: ₹${n0(BK.later)} cr of the book is executable after FY27, and the high-speed order fills the FY29E rail gap the initiation flagged.`,
    `Margin: our FY27E ${p1(F.ebitdaMargin[0])}% needs ~${Math.round(h2m)}% in H2 (H1 ${p1(h1.ebitda / h1.rev * 100)}%). The underlying H2FY26 margin was 18.5% and H2FY25 19.1%, but with a richer mining mix. Management's "at least 13%" would need ~${Math.round(h2m13)}% in H2; we do not assume it. FY28E is trimmed 25 bp as rail's share rises to ${r1(rmShare(A)[1])}%; FY29E stays at 13.0%. EPS: ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])}.`,
    'Cash is the quarter\'s good surprise: H1 operating cash flow turned positive and net working capital fell 6% YoY (₹2,747 cr) while revenue grew 37%, helped by advances and collections. One half-year is not a trend, so the model still holds working capital at FY26\'s 51% of revenue; that, more than anything, keeps the DCF low.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; working capital 51% of revenue`, Math.round(dcf.value)],
      ['Post-2024 window (flag)', `36x Sep-28E EPS`, post24],
      ['EPS before FY26 one-offs (flag)', `39.5x Sep-28E EPS`, exOne],
    ],
    text: `We keep the method and the multiple (37.5x P/E on Sep-28E EPS: BEML's own forward-P/E median since Apr-2021, 33.4x with the FY26 trough removed, times the defence set's +12.7% move) and roll nothing forward: five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside).toFixed(1)}% above the 6-Nov-2026 close of ₹${inr2(CLOSE)}: ${rating}. The stock fell from ₹${inr2(PRE_RESULTS)} to ₹${inr2(PREV_CLOSE)} on results day and is ${Math.abs(sinceInit).toFixed(1)}% below our initiation price. We would turn buyers below ~₹${n0(r10(V.tp / 1.15))} and sellers above ~₹${n0(r10(V.tp / 0.95))}. The flags stand: the post-2024 window gives ₹${n0(post24)}; EPS before the FY26 one-offs (39.5x) gives ₹${n0(exOne)} (${sg(pct(exOne, CLOSE))}), which would be a BUY; as at initiation we keep the rule's multiple, which leaves out the FY26 trough rather than adding back its provisions.`,
    scen: [['Bear', SC.bear.tp, '27x: metro and high-speed deliveries slip, Coal India orders stay weak, another fixed-price provision; margin near 11%'], ['Base', V.tp, '37.5x Sep-28E'], ['Bull', SC.bull.tp, '45.5x: most of the ₹20,000 cr inflow aim lands, revenue ~28% a year, margin to 16% by FY29E']],
  },
  risks: [
    'Margin: the gross-margin squeeze persists as rail\'s share rises; first-of-kind high-speed and Vande Bharat sleeper trains carry cost-overrun risk (FY26 onerous-contract provisions ₹233 cr).',
    `Q4 dependence: H2 must deliver ${Math.round(h2 / F.sales[0] * 100)}% of FY27E revenue; slipping metro or sleeper deliveries or late Coal India orders would move FY27E materially.`,
    'Working capital and debt: receivables +35% YoY and borrowings double the Mar-2026 level; if advances unwind, interest rises above our ₹65 cr.',
    `Upside: margins nearer the street's 13.6-14.8% (each point of FY28-29E margin is ~₹${r1(ptEps)} of Sep-28E EPS, ~₹${n0(r10(ptEps * pe.mult))} on the target), more metro, defence and export orders toward the ₹20,000 cr aim, or working capital falls for good.`,
    'Employee-benefit obligations: Q2\'s ₹46 cr actuarial loss and FY26\'s gratuity-ceiling change show how labour-code and discount-rate moves hit net worth.',
  ],
  estimates,
  keyFinNote: 'FY26 EPS ₹17.0 after ₹257 cr+ of one-time provisions in operating costs (~₹38.8 before them). Forecast EPS on 8.29 cr shares (the engine\'s FY26 count; 8.33 cr are in issue after the 1:2 split of Nov-2025, so forecast EPS reads ~0.4% high). FY26 DPS is the engine\'s (Screener\'s payout row runs a year late): BEML paid ₹17.08 a share for FY26.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results and investor highlights (BSE/NSE), results-day news and the CNBC-TV18 poll, the 18-Sep-2026 order filing, the Q1FY27 call (13-Aug-2026) for standing guidance, and the 6-Nov closing price (Screener.in daily series). No earnings call for Q2 had been held by then, and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BEML Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} m ${r1(est.m)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${dE.map(r1).join('/')}; H2 margin needed ${r1(h2m)}%`);
