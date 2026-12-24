// Titagarh Rail Systems Q2FY27 (Jul-Sep 2026) results update, dated 11-Nov-2026: the trading day after the 10-Nov-2026
// results (board meeting 16:30-18:15 IST on a market holiday, Diwali Balipratipada; filed with BSE/NSE at 21:33 IST). March
// year-end. Writes data/raw/TITAGARH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TITAGARH.json; old estimates are the initiation's (history.json events[0]); the implied
// quarterly estimate uses the frozen initiation model (public/frozen/TITAGARH.json).
// Usage: node src/model.js TITAGARH && node tools/authoring/TITAGARH.update-Q2FY27.js && node src/model.js TITAGARH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TITAGARH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TITAGARH.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'TITAGARH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-11';
if (M.meta.asOf !== DATE) throw new Error(`TITAGARH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10, p1 = v => r1(v).toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const pct = (a, b) => r1((a - b) / Math.abs(b) * 100);
const inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
// The engine has no exchange close for 11-Nov (its price is the weekly Screener point), so price and upside use CLOSE.
const CLOSE = 730.60, PRE = 702.45; // NSE bhavcopy ClsPric: 11-Nov-2026 and 9-Nov-2026 (10-Nov was a market holiday)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const SH_REP = 13.465; // crore shares in issue (paid-up ₹26.93 cr at ₹2; Q2 basic EPS ₹4.69 on ₹63.17 cr attributable)

// Sources (all public by the close on 11-Nov-2026). The Q2 investor presentation and earnings call (13-Nov-2026) came after
// the update date, so wagon and coach volumes and the order book are not used (see updates/later-facts.json); management
// quotes are the standing FY27 guidance from the Q1FY27 call of 14-Aug-2026.
const SRC = {
  res: { t: 'Titagarh Rail Systems, outcome of board meeting and unaudited standalone and consolidated results, quarter and half year ended 30-Sep-2026, with balance sheet, cash flows and segments (BSE/NSE, 10-Nov-2026, filed 21:33 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/4bce05e7-542d-474b-9e53-7dabda443269.pdf' },
  ix: { t: 'NSE integrated filing (consolidated, iXBRL), 10-Nov-2026 21:33 IST', url: 'https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_212151_10112026213359_iXBRL_WEB.html' },
  news: { t: 'Capital Market news via JM Financial, 11-Nov-2026 13:12 IST (results-day YoY comparisons and share move)', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1747870' },
  order: { t: 'Titagarh disclosure: additional quantity of 4,955 BOXNHL wagons from the Ministry of Railways under the option clause, ₹1,716.90 cr plus GST, delivery within 222 days (to 7-Jun-2027) (BSE/NSE, 28-Oct-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/8d5490c1-ed3b-46f4-8268-ab78d9202b00.pdf' },
  call: { t: 'Titagarh Q1FY27 earnings call transcript, 14-Aug-2026 (titagarh.in)', url: 'https://www.titagarh.in/storage/report/actual/earnings-on-call-transcript-q1-&-fy27.pdf' },
  px: { t: 'NSE equity bhavcopy, 9-Nov-2026 and 11-Nov-2026 (closing prices)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261111_F_0000.csv.zip' },
};

// Consolidated P&L (₹ cr, filing). EBITDA on the model's Screener basis: revenue less materials (net of inventory change),
// employee cost and other expenses, plus the share of JV results (Screener books it in expenses). Q2FY26 as restated in this
// filing (Note 4: Firema's audited FY25 loss differed from the one consolidated; Q2FY26 PAT ₹37.00 cr as first reported).
const pl = (rev, mat, inv, emp, oth, jv, oi, fin, dep, pbt, pat, eps) => ({ rev, mat: mat + inv, emp, oth, jv, ebitda: rev - mat - inv - emp - oth + jv, oi, fin, dep, pbt, pat, eps });
const act = pl(792.56, 577.22, -12.32, 30.22, 90.51, -0.66, 7.21, 15.91, 15.56, 82.01, 63.20, 4.69);
const q1 = pl(765.07, 572.06, -9.37, 28.53, 78.97, -0.58, 6.64, 15.10, 14.96, 70.88, 52.58, 3.91);
const q2fy26 = pl(799.03, 565.41, 24.57, 25.54, 99.88, -4.66, 14.44, 18.26, 12.42, 62.73, 42.43, 3.15);
const seg = { now: { frs: 472.63, prs: 300.18, oth: 19.75, frsE: 51.95, prsE: 50.39 }, q1: { frs: 505.31, prs: 229.75, oth: 30.01, frsE: 61.68, prsE: 33.69 }, ly: { frs: 666.11, prs: 122.21, oth: 10.71, frsE: 77.90, prsE: 13.98 } };
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, frs: seg.now.frs + seg.q1.frs, prs: seg.now.prs + seg.q1.prs, oth: seg.now.oth + seg.q1.oth, pat: 115.78 };
// GAM's Q2 estimate = the initiation's FY27E path for the rest of the year after the known Q1 (the initiation was written
// after Q1): each business line's FY27E less Q1, spread evenly over Q2-Q4; EBITDA at the margin the rest of FY27E needed;
// a third of the rest of FY27E other income, finance cost and depreciation; 26% tax; EPS on 13.47 cr shares.
const BL0 = FZ.research.assumptions.businessLines.FY27E;
const est = { frs: (BL0.frs - seg.q1.frs) / 3, prs: (BL0.prs - seg.q1.prs) / 3, oth: (BL0.oth - seg.q1.oth) / 3 };
est.rev = est.frs + est.prs + est.oth;
est.m = (F0.ebitda[0] - q1.ebitda) / (F0.sales[0] - q1.rev) * 100; est.ebitda = est.rev * est.m / 100;
est.oi = (F0.otherIncome[0] - q1.oi) / 3; est.fin = (F0.interest[0] - q1.fin) / 3; est.dep = (F0.dep[0] - q1.dep) / 3;
est.pbt = est.ebitda + est.oi - est.fin - est.dep; est.pat = est.pbt * (1 - 0.26); est.eps = est.pat / SH_REP;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  Freight Rail Systems', a: seg.now.frs, e: est.frs, c: null, y: seg.ly.frs, q: seg.q1.frs, f: 'n0' },
    { k: '  Passenger Rail Systems', a: seg.now.prs, e: est.prs, c: null, y: seg.ly.prs, q: seg.q1.prs, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.m, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated (₹ cr). EBITDA on the Screener basis we model: before other income, after the share of JV results (₹${act.jv.toFixed(2)} cr; company basis ₹${n0(act.ebitda - act.jv)} cr, ${p1((act.ebitda - act.jv) / act.rev * 100)}%). GAM est. = the initiation's FY27E path for the rest of the year after Q1: each line's FY27E (freight ₹${n0(BL0.frs)} cr, passenger ₹${n0(BL0.prs)} cr, other ₹${n0(BL0.oth)} cr) less Q1, spread over Q2-Q4; margin ${p1(est.m)}% (what the rest of FY27E needed); 26% tax. Q2FY26 restated in this filing (Firema): PAT ₹42.43 cr (₹37.00 cr as first reported). No pre-results consensus or broker preview was published that we could find, so that column is blank. No exceptional items in Q2FY27, Q1FY27 or Q2FY26.`,
  src: [SRC.res, SRC.ix, SRC.news],
};

// Operating metrics: segments and costs from the filing (no volumes: the presentation with wagon and coach counts came 13-Nov).
const em = (o, k) => o[k + 'E'] / o[k] * 100, cr = (o, k) => o[k] / o.rev * 100, s = seg;
const ops = {
  verticalsHead: 'Segments (consolidated, ₹ cr)', geosHead: 'Costs (consolidated, ₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Freight Rail revenue (${n0(s.now.frs)})`, pct(s.now.frs, s.q1.frs), pct(s.now.frs, s.ly.frs)],
    [`Passenger Rail revenue (${n0(s.now.prs)})`, pct(s.now.prs, s.q1.prs), pct(s.now.prs, s.ly.prs)],
    [`Shipbuilding & Maritime revenue (${n0(s.now.oth)})`, pct(s.now.oth, s.q1.oth), pct(s.now.oth, s.ly.oth)],
    [`Freight segment EBIT (${n0(s.now.frsE)})`, pct(s.now.frsE, s.q1.frsE), pct(s.now.frsE, s.ly.frsE)],
    [`Passenger segment EBIT (${n0(s.now.prsE)})`, pct(s.now.prsE, s.q1.prsE), pct(s.now.prsE, s.ly.prsE)],
    [`EBITDA (${n0(act.ebitda)})`, pct(act.ebitda, q1.ebitda), pct(act.ebitda, q2fy26.ebitda)],
  ],
  geos: [
    [`Materials, net of inventory change (${n0(act.mat)})`, pct(act.mat, q1.mat), pct(act.mat, q2fy26.mat)],
    [`Employee cost (${n0(act.emp)})`, pct(act.emp, q1.emp), pct(act.emp, q2fy26.emp)],
    [`Other expenses (${n0(act.oth)})`, pct(act.oth, q1.oth), pct(act.oth, q2fy26.oth)],
    [`Finance cost (${n0(act.fin)})`, pct(act.fin, q1.fin), pct(act.fin, q2fy26.fin)],
    [`Depreciation (${n0(act.dep)})`, pct(act.dep, q1.dep), pct(act.dep, q2fy26.dep)],
  ],
  kpis: [
    ['Passenger share of revenue (%)', p1(s.now.prs / act.rev * 100), p1(s.q1.prs / q1.rev * 100), `Q2FY26 ${p1(s.ly.prs / q2fy26.rev * 100)}%: passenger +${Math.round(pct(s.now.prs, s.ly.prs))}% YoY, freight −${Math.abs(Math.round(pct(s.now.frs, s.ly.frs)))}%`],
    ['Freight segment EBIT margin (%)', p1(em(s.now, 'frs')), p1(em(s.q1, 'frs')), `Q2FY26 ${p1(em(s.ly, 'frs'))}%: lower volume over the same fixed costs`],
    ['Passenger segment EBIT margin (%)', p1(em(s.now, 'prs')), p1(em(s.q1, 'prs')), `Q2FY26 ${p1(em(s.ly, 'prs'))}%; management has guided toward ~12% over time`],
    ['Materials, net of inventory change (% of revenue)', p1(cr(act, 'mat')), p1(cr(q1, 'mat')), `Q2FY26 ${p1(cr(q2fy26, 'mat'))}%`],
    ['Share of JV results (₹ cr)', '(0.66)', '(0.58)', 'Q2FY26 (4.66) restated; Firema in liquidation since 23-Jul-2026, so equity accounting stopped'],
    ['Borrowings (₹ cr)', '766', '522 (Mar-26)', 'Plus leases ₹96 cr; cash and bank ₹305 cr (₹317 cr): net debt ~₹557 cr (~₹306 cr)'],
    ['Contract liabilities (₹ cr)', '268', '345 (Mar-26)', 'Customer advances worked off; contract assets up to ₹421 cr (₹341 cr)'],
    ['Capex, H1 (₹ cr)', '230', '227 (H1FY26)', 'PP&E ₹166 cr, intangibles ₹64 cr; capital work-in-progress ₹212 cr (₹72 cr in March)'],
    ['Operating cash flow, H1 (₹ cr)', '153', '185 (H1FY26)', 'Receivables down ₹59 cr, contract assets up ₹59 cr'],
    ['Tax rate (%)', p1(18.81 / act.pbt * 100), p1(18.28 / q1.pbt * 100), 'Q2 includes ₹4.1 cr of deferred tax; H1 24.3%; we keep 26%'],
  ],
  src: [SRC.res, SRC.ix],
};

// No Q2 call by 11-Nov (it was held on 13-Nov): the yardsticks are management's FY27 guidance from the 14-Aug-2026 call.
const quotes = [
  ['Prithish Chowdhary, Deputy MD', 'we aim to manufacture anywhere between 600 to 650 wagons per month until such time that there is a clarity from the Indian Railways on a larger tender for freight wagons.'],
  ['Titagarh management', 'the requirement of the wagon can be deferred, but deferred by a few months or a couple of quarters, but not dropped.'],
  ['Prithish Chowdhary, Deputy MD', 'We intend to increase the coach production to 45 to 50 coaches per quarter in this financial year'],
  ['Titagarh management, on passenger revenue', 'And it is going to now register a quarter-on-quarter growth every quarter as we go ahead.'],
  ['Titagarh management, on the ~200-coach FY27 target', 'So the target remains intact. There is no shift in the target that we have.'],
].map(([who, text]) => ({ who, text, src: `Q1FY27 call (14-Aug-2026); standing guidance, before the Q2 results` }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const A0 = FZ.research.assumptions, yrs = ['FY27E', 'FY28E', 'FY29E'];
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => (v / oe[i] - 1) * 100);
const line = (a, k) => yrs.map(y => a.businessLines[y][k]);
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
    ['Freight revenue (₹ cr)', line(A0, 'frs'), line(A, 'frs')],
    ['EBITDA margin (%)', A0.ebitdaMargin, A.ebitdaMargin],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
  ],
};

const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const r10 = v => Math.round(v / 10) * 10, since21 = r10(30.5 * pe.metric), jef = r10(25 * pe.metric);
const dTp = (V.tp / prev.tp - 1) * 100, dayMove = pct(CLOSE, PRE), sinceInit = pct(CLOSE, prev.price);
const vsE = k => pct(act[k], est[k]), mBp = Math.round((mg(act) - est.m) * 100);
const sepSales = (F.sales[1] + F.sales[2]) / 2, ptEps = sepSales * 0.01 * (1 - 0.26) / sh;
const frtEps = 500 * (F.ebitdaMargin[1] + F.ebitdaMargin[2]) / 2 / 100 * (1 - 0.26) / sh;
const h2frs = (A.businessLines.FY27E.frs - h1.frs) / 2, h2prs = (A.businessLines.FY27E.prs - h1.prs) / 2;
const h2m = (F.ebitda[0] - h1.ebitda) / (F.sales[0] - h1.rev) * 100, oldH2frs = (A0.businessLines.FY27E.frs - h1.frs) / 2;
const out = {
  symbol: 'TITAGARH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-10', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Freight dipped, a ₹1,717 cr option order refills it and passenger lifts margins. Target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `Revenue ${Math.abs(Math.round(vsE('rev')))}% below our path (freight), margin ${mBp} bp above it (passenger mix): PAT ₹${p1(act.pat)} cr was ${Math.abs(vsE('pat')).toFixed(1)}% ${vsE('pat') < 0 ? 'below' : 'above'} our ₹${p1(est.pat)} cr. With the 28-Oct option order for 4,955 wagons we trim only FY27E freight, raise margins and change EPS by ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])} (FY27-29E); target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${inr2(CLOSE)} the upside is ${r1(upside).toFixed(1)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, q2fy26.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), ${Math.abs(r1(vsE('rev')))}% below our ₹${n0(est.rev)} cr path. Freight ₹${n0(s.now.frs)} cr (${sg(pct(s.now.frs, s.ly.frs))} YoY, ${sg(pct(s.now.frs, s.q1.frs))} QoQ) against our ₹${n0(est.frs)} cr; passenger a record ₹${n0(s.now.prs)} cr (${sg(pct(s.now.prs, s.ly.prs))} YoY, ${sg(pct(s.now.prs, s.q1.prs))} QoQ), ${Math.abs(r1(pct(s.now.prs, est.prs)))}% short of our ₹${n0(est.prs)} cr.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${p1(mg(act))}% (our ${p1(est.m)}%; Q2FY26 ${p1(mg(q2fy26))}% restated): passenger's segment EBIT margin rose to ${p1(em(s.now, 'prs'))}% (${p1(em(s.q1, 'prs'))}% in Q1), freight's fell to ${p1(em(s.now, 'frs'))}% (${p1(em(s.q1, 'frs'))}%), and Firema's losses have left the JV line. PAT ₹${p1(act.pat)} cr (${sg(pct(act.pat, q2fy26.pat))} YoY on the restated ₹42.4 cr; ${sg(pct(act.pat, q1.pat))} QoQ), EPS ₹${act.eps.toFixed(2)}; no exceptional items.`,
    `Freight visibility improved after the quarter: on 28-Oct-2026 the Railways exercised an option for 4,955 more BOXNHL wagons (₹1,717 cr plus GST, due by 7-Jun-2027), the order visibility management wanted before running above 600-650 wagons a month. Debt is rising: borrowings ₹766 cr (₹522 cr in March) after H1 capex of ₹230 cr; H1 operating cash flow ₹153 cr (₹185 cr a year earlier).`,
    `What changed: FY27E freight revenue ₹${n0(A.businessLines.FY27E.frs)} cr (was ₹${n0(A0.businessLines.FY27E.frs)} cr), FY28-29E revenue unchanged; EBITDA margin ${A.ebitdaMargin.map((m, i) => `+${Math.round((m - A0.ebitdaMargin[i]) * 100)}`).join(' / ')} bp; finance cost up. Same 38.5x Sep-28E P/E on Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)}): target ${sg(dTp)}. The stock rose ${dayMove.toFixed(1)}% on 11-Nov.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's case was two businesses, freight waiting on one Railways tender and passenger as the growth engine, plus a cleaner P&L with Firema gone. Q2 fits all three. Freight fell to ₹${n0(s.now.frs)} cr with no large tender awarded; passenger rose to a record ₹${n0(s.now.prs)} cr at a ${p1(em(s.now, 'prs'))}% segment margin; and the JV line, which carried Firema's losses, showed a loss of only ₹${Math.abs(act.jv).toFixed(2)} cr (Firema has been in liquidation since 23-Jul-2026, so equity accounting stopped). Hence a quarter whose revenue missed our path by ${Math.abs(Math.round(vsE('rev')))}% while PAT landed ${Math.abs(vsE('pat')).toFixed(1)}% ${vsE('pat') < 0 ? 'below' : 'above'} it.`,
    `Freight: H1 revenue is ₹${n0(h1.frs)} cr. Our old FY27E (₹${n0(A0.businessLines.FY27E.frs)} cr) needs ₹${n0(oldH2frs)} cr a quarter in H2, ${Math.round((oldH2frs / s.now.frs - 1) * 100)}% above Q2. The 28-Oct option order (4,955 BOXNHL wagons, ₹1,717 cr plus GST, due by 7-Jun-2027) is the visibility management said it needed before running above 600-650 wagons a month, so H2 output should rise. But output ran below that aim in Q1 (1,284 wagons) and in Q2, so we assume a gradual ramp: ~₹${n0(h2frs)} cr a quarter in H2 and FY27E ₹${n0(A.businessLines.FY27E.frs)} cr (${sg((A.businessLines.FY27E.frs / 2604.25 - 1) * 100)}), with most of the order billed in Q4FY27-Q1FY28. FY28E (₹${n0(A.businessLines.FY28E.frs)} cr) and FY29E (₹${n0(A.businessLines.FY29E.frs)} cr) are unchanged: the order's spill-over into FY28 offsets the large Railways tender, which we now assume comes about two quarters later (none by 11-Nov). Freight's margin fell to ${p1(em(s.now, 'frs'))}% as volume fell over the same fixed costs; it should recover with volume.`,
    `Passenger and margins: H1 passenger revenue ₹${n0(h1.prs)} cr is ${Math.round(h1.prs / 1200 * 100)}% of our unchanged ₹1,200 cr FY27E; H2 needs ~₹${n0(h2prs)} cr a quarter, ${Math.round((h2prs / s.now.prs - 1) * 100)}% above Q2, in line with the 45-50-coaches-a-quarter guide. The group made ${p1(mg(act))}% in Q2 and ${p1(h1.ebitda / h1.rev * 100)}% in H1 against the 11.8% we had for FY27E. We take part of that: FY27E ${p1(F.ebitdaMargin[0])}% (H2 ~${p1(h2m)}% as freight's share rises with the option order), FY28E ${p1(F.ebitdaMargin[1])}% and FY29E ${p1(F.ebitdaMargin[2])}%. Not more, because the first Vande Bharat sleeper trains and Mumbai metro cars start in FY28 and management still guides passenger margins toward ~12%. EPS ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])}.`,
    'Cash and debt need watching: net debt rose to ~₹557 cr from ~₹306 cr in March as H1 capex reached ₹230 cr (capital work-in-progress ₹212 cr from ₹72 cr) and customer advances fell ₹77 cr. We raise finance cost to ₹66 / 80 / 88 cr. Comparatives were restated again for Firema (Q2FY26 PAT ₹42.4 cr, first reported ₹37.0 cr).',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${p1(pe.metric)} (was ₹${p1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Since-2021 window (flag)', '30.5x Sep-28E EPS (EPS before one-offs)', since21],
      ["Jefferies' multiple (flag)", '25x Sep-28E EPS', jef],
    ],
    text: `We keep the method and the multiple (38.5x P/E on Sep-28E EPS: Titagarh's own one-year-forward median since Apr-2023 on EPS before one-offs, times the railway set's move over the same window) and roll nothing forward. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(upside).toFixed(1)}% above the 11-Nov-2026 close of ₹${inr2(CLOSE)}: ${rating}. The stock rose ${dayMove.toFixed(1)}% on 11-Nov from ₹${inr2(PRE)} (9-Nov; 10-Nov was a market holiday) and is ${Math.abs(sinceInit).toFixed(1)}% below our initiation price. The rating would move to HOLD above ~₹${n0(r10(V.tp / 1.15))} and to SELL above ~₹${n0(r10(V.tp / 0.95))}. The flags stand: the since-2021 window gives ₹${n0(since21)} (${sg((since21 / CLOSE - 1) * 100)}, still a BUY at this price), Jefferies' 25x ₹${n0(jef)} (${sg((jef / CLOSE - 1) * 100)}), and the DCF ₹${n0(r10(dcf.value))}: the price needs growth well beyond FY29.`,
    scen: [['Bear', SC.bear.tp, `28x: no wagon tender until FY29, the option order and the Vande Bharat sleeper slip; margin ~${p1(SC.bear.ebitdaMargin[1])}%`], ['Base', V.tp, `38.5x Sep-28E EPS ₹${p1(pe.metric)}`], ['Bull', SC.bull.tp, `46x: tender in H2FY27, ~1,000 wagons a month, 200+ coaches; margin ~${p1(SC.bull.ebitdaMargin[1])}%`]],
  },
  risks: [
    `Freight: the option order is due by 7-Jun-2027 but output ran below the 600-650-a-month aim in Q1-Q2; a slower ramp moves revenue out of FY27, and after mid-2027 freight still needs the large Railways tender (none by 11-Nov-2026). Each ₹500 cr of Sep-28E freight revenue is ~₹${p1(frtEps)} of EPS (~₹${n0(r10(frtEps * pe.mult))} a share). Upside if output reaches the 1,000-a-month capacity sooner.`,
    `Passenger margin: Q1-Q2 segment EBIT of ${p1(em(s.q1, 'prs'))}-${p1(em(s.now, 'prs'))}% is above management's ~12% guide; each point of FY28-29E margin is ~₹${p1(ptEps)} of Sep-28E EPS (~₹${n0(r10(ptEps * pe.mult))} on the target).`,
    'Execution: 45-50 coaches a quarter in H2, the first Vande Bharat sleeper train and the Mumbai metro prototype (Q3-Q4 FY27); passenger missed its FY26 target (63 coaches against 100-120).',
    'Debt: borrowings up ₹244 cr in H1; ~₹450 cr a year of capex, the Falta shipyard and the freight ramp keep it rising.',
    'Firema (in liquidation): residual exposure would come through exceptional items, as H1FY26\'s ₹54 cr provision did.',
  ],
  estimates,
  keyFinNote: 'FY25-26 EPS after Firema exit items (FY25: ₹157.5 cr of exceptional provisions and a ₹74.6 cr share of loss; FY26: ₹64.8 cr of exceptional items); forecasts carry none. Forecast EPS on 13.47 cr shares; the 21.12 lakh promoter warrants (₹947 each) are out of the money. FY25-26 DPS are the engine\'s (Screener\'s payout row runs late): Titagarh paid ₹1 a share for FY26.',
  asOfNote: 'Written with information public by the close on 11-Nov-2026: the 10-Nov-2026 results filing (BSE/NSE, 21:33 IST), the 28-Oct-2026 wagon-order filing, results-day news (Capital Market via JM Financial, 11-Nov), the Q1FY27 call (14-Aug-2026) for standing guidance, and the 9-Nov and 11-Nov NSE closing prices (bhavcopy). The Q2 investor presentation and earnings call (13-Nov-2026) came later and are not used; no pre-results consensus was found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TITAGARH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} m ${r1(est.m)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${r1(act.ebitda)}/${act.pat}; EPS chg ${dE.map(r1).join('/')}; H2 margin ${r1(h2m)}%`);
