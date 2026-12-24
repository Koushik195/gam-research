// Devyani International Q2FY27 (Jul-Sep 2026; March year-end, FY 1-Apr-2026 to 31-Mar-2027 per the exchange filing) results
// update, dated Tuesday 3-Nov-2026. The board approved the results on Monday 2-Nov-2026 (meeting 11:00-11:45 IST, during market
// hours); the press release and investor presentation followed that afternoon and the earnings call was held the same day.
// 3-Nov-2026 is the next trading day; close ₹117.75 (Screener.in daily series). The engine's price for 3-Nov is the weekly
// 30-Oct point (₹120.40) because no exchange-close file holds DEVYANI, so price and upside here use CLOSE.
// Writes data/raw/DEVYANI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/DEVYANI.json; the old (initiation) figures from the frozen initiation model public/frozen/DEVYANI.json and
// history.json. Usage: node src/model.js DEVYANI && node tools/authoring/DEVYANI.update-Q2FY27.js && node src/model.js DEVYANI
// tools/authoring/DEVYANI.js exits without writing once assumptions.asOf has moved past 30-Sep-2026 (frozen initiation text).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'DEVYANI';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const SG = JSON.parse(fs.readFileSync(path.join(RD, 'segments.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, A0 = M0.forecast.assumptions, sh = F.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const CLOSE = 117.75, PREV_CLOSE = 116.68, PRE_CLOSE = 120.40; // 3-Nov, 2-Nov and 30-Oct-2026 closes, Screener.in daily series (NSE)
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
const sg = v => `${v < 0 ? '−' : '+'}${Math.abs(r1(v)).toFixed(1)}%`;
const sep = a => (a[1] + a[2]) / 2;

const SRC = {
  nse: { t: 'Devyani International Q2FY27 unaudited results, NSE integrated filing (board meeting 2-Nov-2026, 11:00-11:45 IST; financial year 1-Apr-2026 to 31-Mar-2027)', url: 'https://nsearchives.nseindia.com/corporate/ixbrl/INTEGRATED_FILING_INDAS_208151_02112026154849_iXBRL_WEB.html' },
  pr: { t: 'Devyani International Q2FY27 press release (Chairman Ravi Jaipuria), 2-Nov-2026, as carried by Equity Bulls (2-Nov-2026 14:31 IST)', url: 'https://www.equitybulls.com/news/378289' },
  ppt: { t: 'Devyani International Q2FY27 investor presentation, 2-Nov-2026, as summarised by Multibagg (2-Nov-2026): H1 segment revenue and operating EBITDA, KFC revenue, stores, gross margin', url: 'https://www.multibagg.ai/market-pulse/articles/dil-returns-quarterly-pre-tax-profit-ppt-cmvyx0pk1001k2cpc0s20fxes' },
  call: { t: 'Devyani International Q2FY27 earnings call, 2-Nov-2026 (summaries by Quartr and Sovrenn, 2-Nov-2026; transcript filed later)', url: 'https://quartr.com/events/devyani-international-limited-devyani-q2-26-27_FYdhk9m2' },
  mosl: { t: 'Motilal Oswal, Devyani International 2QFY27 result update (2-Nov-2026), via Investment Guru India (3-Nov-2026 09:39 IST): MOSL estimates, KFC/Pizza Hut ADS and restaurant margins', url: 'https://investmentguruindia.com/newsdetail/buy-devyani-international-ltd-for-target-rs-155-by-motilal-oswal-financial-services-lt948269' },
  scr: { t: 'Screener.in quarterly results (consolidated: depreciation, finance cost, other income, minority share) and daily share price (NSE: 2-Nov-2026 ₹116.68, 3-Nov-2026 ₹117.75)', url: 'https://www.screener.in/company/DEVYANI/consolidated/' },
};

// GAM's implied Q2FY27 estimate. The initiation (30-Sep-2026) already had Q1FY27, so the quarter's path is the FY27E remainder
// (FY27E less Q1 actual) split on last year's seasonality: Q2FY26's share of Q2-Q4FY26 (revenue by segment, consolidated EBITDA,
// operating EBITDA). Below EBITDA: a third of the FY27E remainder of depreciation (incl. Q1's ₹1.1 cr impairment), finance cost and
// other income; tax 25% (a credit on a loss) and minorities ~₹2.5 cr a quarter, as in the initiation's tax-line note.
const Q = k => SG.quarterly.find(r => r.q === k), q2 = Q('Q2FY26'), q3 = Q('Q3FY26'), q4 = Q('Q4FY26'), q1 = Q('Q1FY27');
const shareOf = key => q2[key] / (q2[key] + q3[key] + q4[key]);
const ind0 = F0.seg.india.revenue[0], intl0 = F0.seg.intl.revenue[0], rent0 = A0.rentBuild.leasePrincipal[0] + A0.rentBuild.leaseInterest[0];
const est = { ind: (ind0 - q1.indiaRev) * shareOf('indiaRev'), intl: (intl0 - q1.intlRev) * shareOf('intlRev'), ebitda: (F0.ebitda[0] - q1.ebitda) * shareOf('ebitda'),
  pre: (F0.ebitda[0] - rent0 - q1.preIndAs) * shareOf('preIndAs') };
est.rev = est.ind + est.intl;
est.pbt = est.ebitda - (F0.dep[0] - 181.5) / 3 - (F0.interest[0] - 70.1) / 3 + (F0.otherIncome[0] - 19.2) / 3;
est.patAll = est.pbt * 0.75; est.pat = est.patAll - 2.5; est.eps = est.pat / sh;
// Q2FY27 actual (consolidated): revenue ₹1,519.4 cr; International = H1 ₹1,031.8 cr less Q1 ₹523.0 cr; India = consolidated less
// International (the model's basis); EBITDA ₹228.6 cr (company); operating EBITDA (pre-Ind AS) ₹125.1 cr; PBT ₹5.7 cr; PAT ₹3.46 cr,
// of which minorities ~₹3.5-4.5 cr (Screener "minority share" ₹4 cr, rounded) and owners ~nil (EPS ₹0.00).
const act = { rev: 1519.4, intl: 1031.8 - q1.intlRev, ebitda: 228.6, pre: 125.1, pbt: 5.7, patAll: 3.46, eps: 0, kfc: 642.4, sssg: 4.4 };
act.ind = act.rev - act.intl; act.indPre = 146.4 - q1.indiaPreIndAs; act.intlPre = 129.7 - q1.intlPreIndAs;
const y = { rev: q2.revenue, ind: q2.indiaRev, intl: q2.intlRev, ebitda: q2.ebitda, pre: q2.preIndAs, pbt: -26.8, patAll: -23.95, eps: -0.18, kfc: 572.3, sssg: -4.2 };
const qq = { rev: q1.revenue, ind: q1.indiaRev, intl: q1.intlRev, ebitda: q1.ebitda, pre: q1.preIndAs, pbt: 22.9, patAll: 17.1, eps: 0.12, kfc: 684.2, sssg: q1.kfcSssg };
const cons = { rev: 1550, intl: 510, kfc: 660, sssg: 6.5, ebitdaM: 14.4, pre: 124, preM: 8.0, eps: 4.7 / sh }; // MOSL's own estimates (result note)
const mg = (o, k = 'ebitda') => o[k] / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'MOSL est.', 'Var. vs MOSL', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: y.rev, q: qq.rev, f: 'n0' },
    { k: '  India (₹ cr)', a: act.ind, e: est.ind, c: null, y: y.ind, q: qq.ind, f: 'n0' },
    { k: '  International (₹ cr)', a: act.intl, e: est.intl, c: cons.intl, y: y.intl, q: qq.intl, f: 'n0' },
    { k: 'KFC India revenue (₹ cr)', a: act.kfc, e: null, c: cons.kfc, y: y.kfc, q: qq.kfc, f: 'n0' },
    { k: 'KFC India SSSG (%)', a: act.sssg, e: null, c: cons.sssg, y: y.sssg, q: qq.sssg, f: 'pct', pp: true },
    { k: 'EBITDA, post-Ind AS (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.rev * cons.ebitdaM / 100, y: y.ebitda, q: qq.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.ebitdaM, y: mg(y), q: mg(qq), f: 'pct', bp: true },
    { k: 'Operating EBITDA, pre-Ind AS (₹ cr)', a: act.pre, e: est.pre, c: cons.pre, y: y.pre, q: qq.pre, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act, 'pre'), e: mg(est, 'pre'), c: cons.preM, y: mg(y, 'pre'), q: mg(qq, 'pre'), f: 'pct', bp: true },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: qq.pbt, f: 'n1' },
    { k: 'PAT incl. minorities (₹ cr)', a: act.patAll, e: est.patAll, c: null, y: y.patAll, q: qq.patAll, f: 'n1' },
    { k: 'EPS, owners (₹)', a: act.eps, e: est.eps, c: cons.eps, y: y.eps, q: qq.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E less Q1 actual, split on Q2FY26's share of Q2-Q4FY26 (India ${r1(shareOf('indiaRev') * 100)}%, International ${r1(shareOf('intlRev') * 100)}%, EBITDA ${r1(shareOf('ebitda') * 100)}%); a third of the FY27E remainder of depreciation, finance cost and other income; tax 25%, minorities ~₹2.5 cr. India = consolidated less International. MOSL est. = Motilal Oswal's own estimates in its result note (no pre-results poll found); its EPS basis is adjusted PAT. Minorities (Thailand) took ~₹3.5-4 cr of the ₹3.5 cr PAT, so owners' profit is ~nil (EPS ₹0.00).`,
  src: [SRC.nse, SRC.pr, SRC.ppt, SRC.mosl, SRC.scr],
};

// Operating metrics: India brands (company and MOSL), segment operating EBITDA (H1 presentation less Q1) and stores.
const ops = {
  verticalsHead: 'India brands', geosHead: 'Segments and stores', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`KFC India revenue (₹${n0(act.kfc)} cr)`, pc(act.kfc, qq.kfc), pc(act.kfc, y.kfc)],
    ['KFC India stores (844)', pc(844, 794), null],
    ['KFC average daily sales (₹88k)', pc(88, 98), -1.0],
    ['Pizza Hut revenue (~₹180 cr)', pc(180, 184.3), -1.0],
    ['Pizza Hut average daily sales (₹32k)', null, -3.0],
    ['Own brands revenue (~₹95 cr)', pc(95, 97.8), null],
    [`India revenue (₹${n0(act.ind)} cr)`, pc(act.ind, qq.ind), pc(act.ind, y.ind)],
  ],
  geos: [
    [`International revenue (₹${n0(act.intl)} cr)`, pc(act.intl, qq.intl), pc(act.intl, y.intl)],
    [`India operating EBITDA (₹${n0(act.indPre)} cr)`, pc(act.indPre, q1.indiaPreIndAs), pc(act.indPre, q2.indiaPreIndAs)],
    [`International operating EBITDA (₹${n0(act.intlPre)} cr)`, pc(act.intlPre, q1.intlPreIndAs), pc(act.intlPre, q2.intlPreIndAs)],
    ['Brand contribution (₹198 cr)', null, 22.7],
    ['Stores, India (1,923)', pc(1923, 1855), pc(1923, 1796)],
    ['Stores, International (402)', pc(402, 400), pc(402, 379)],
    ['Stores, group (2,325)', pc(2325, 2255), pc(2325, 1796 + 379)],
  ],
  kpis: [
    ['KFC India SSSG (%)', '4.4', '3.3', 'Q2FY26 (4.2)%; MOSL expected 6.5%; growth led by transactions and dine-in (Chairman)'],
    ['KFC average daily sales (₹ \'000)', '88', '98', '−1% YoY: 50 net new stores dilute; Q2 is the seasonally weakest quarter'],
    ['Pizza Hut SSSG (%)', '(1.4)', '(2.2)', 'Restaurant-level loss ₹3.3 cr (₹0.4 cr a year ago); brand reset to be set out with the merger'],
    ['Costa / Biryani By Kilo SSSG (%)', '9.9 / 8.1', '10.2 / 7.2', 'India brands +4% to +9%, Pizza Hut excepted'],
    ['Gross margin (%)', '68.5', '69.1', '+70 bp YoY; KFC price increases staggered, no further gross-margin pressure expected (call)'],
    ['Restaurant margin: group / International (%)', '13.0 / 17.9', '14.2 / 18.2', 'Both +130 bp YoY (MOSL); Thailand hit by floods and high fuel costs'],
    [`Operating EBITDA, pre-Ind AS (% of revenue)`, r1(mg(act, 'pre')).toFixed(1), r1(mg(qq, 'pre')).toFixed(1), `India ${(act.indPre / act.ind * 100).toFixed(1)}% (Q2FY26 ${(q2.indiaPreIndAs / q2.indiaRev * 100).toFixed(1)}%), International ${(act.intlPre / act.intl * 100).toFixed(1)}% (${(q2.intlPreIndAs / q2.intlRev * 100).toFixed(1)}%)`],
    ['Net new stores (group)', '70', '(1)', 'KFC India +50; H1 69; FY27 guide 200-220, incl. 100-110 KFC'],
    ['Depreciation / finance cost (₹ cr)', '173.3 / 65.3', '181.5 / 70.1', 'Q1 depreciation incl. ₹1.1 cr impairment; H1 PBT ₹29 cr vs a ₹24 cr loss'],
    ['Sapphire Foods merger', 'CCI approved', 'Exchanges', 'SEBI no-objection awaited; completion targeted by March 2027'],
  ],
  src: [SRC.ppt, SRC.pr, SRC.mosl, SRC.call, SRC.scr],
};

const quotes = [
  ['Ravi Jaipuria, Chairman', 'We have had a good quarter with positive SSSGs ranging from 4% to 9% across our brand portfolio in India', 'pr'],
  ['Ravi Jaipuria, Chairman', 'Across brands, we have witnessed transaction led growth – and growth in our on-premises channel sales.', 'pr'],
  ['Ravi Jaipuria, Chairman', 'Your company delivered a PBT of Rs 29 Crs in H1 vs a loss of Rs 24 Crs in the previous year.', 'pr'],
  ['Ravi Jaipuria, Chairman', 'We are expecting that the merger should get approvals in line with our initial plans.', 'pr'],
  ['Management, per call summary (not verbatim)', 'Current SSSG is sustainable and Q3 should be slightly better than Q2; store openings may slow for a while after the merger as new teams settle, but the 100-door KFC plan stands.', 'call'],
  ['Motilal Oswal (BUY, TP ₹155), result note', 'KFC\'s SSSG came below expectations despite a weak base', 'mosl'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = frozen initiation model, new = this build. PAT and EPS are after minorities (owners).
const rent = a => a.rentBuild.leasePrincipal.map((p, i) => p + a.rentBuild.leaseInterest[i]);
const R0 = rent(A0), R1 = rent(A), minOf = f => f.tax.map((t, i) => t - 0.25 * f.pbt[i]); // tax line = 25% tax + minorities
const segP = (a, k) => a.segments.find(s => s.key === k);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, post-Ind AS (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: F0.ebitda.map((v, i) => v / F0.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'Operating EBITDA, pre-Ind AS (₹ cr)', old: F0.ebitda.map((v, i) => v - R0[i]), neu: F.ebitda.map((v, i) => v - R1[i]), f: 'n0' },
    { k: 'PAT after minorities (₹ cr)', old: F0.pat, neu: F.pat, f: 'n1' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n2' },
  ],
  drivers: [
    ['India revenue growth (%)', segP(A0, 'india').growth, segP(A, 'india').growth],
    ['International revenue growth (%)', segP(A0, 'intl').growth, segP(A, 'intl').growth],
    ['India EBITDA margin (%)', segP(A0, 'india').marginPct, segP(A, 'india').marginPct],
    ['International EBITDA margin (%)', segP(A0, 'intl').marginPct, segP(A, 'intl').marginPct],
    ['Finance cost (₹ cr)', F0.interest, F.interest],
    ['Minorities\' share of profit (₹ cr)', minOf(F0), minOf(F)],
  ],
};

const P = V.sotp.parts, pInd = P[0], pIntl = P[1], pMin = P[2], pNc = P[3], P0 = M0.forecast.dcf.sotp.parts;
const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), dcf = mth('dcf');
const ebSep = pInd.metric + pIntl.metric, ebSep0 = P0[0].metric + P0[1].metric;
const chgEps = F.eps.map((v, i) => (v / F0.eps[i] - 1) * 100), chgEb = F.ebitda.map((v, i) => (v / F0.ebitda[i] - 1) * 100);
const dayMove = pc(CLOSE, PREV_CLOSE), sinceInit = pc(CLOSE, prev.price);
const out = {
  symbol: SYM, quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `KFC recovery holds at 4.4% SSSG and operating EBITDA rises 34%; Pizza Hut still a drag. Target ₹${n0(V.tp)} kept, ${rating}`,
  verdict: `In line on sales, ahead on margin. Revenue was ${Math.abs(pc(act.rev, est.rev)).toFixed(1)}% below our path, EBITDA ${pc(act.ebitda, est.ebitda).toFixed(1)}% above it (margin ${mg(act).toFixed(1)}% vs ${mg(est).toFixed(1)}%), and pre-tax profit of ₹${act.pbt} cr compares with the ₹${Math.abs(Math.round(est.pbt))} cr loss our path implied. We edge up EBITDA (${sg(chgEb[0])} / ${sg(chgEb[1])} / ${sg(chgEb[2])}) and, with a lower finance cost, FY27E EPS to ₹${F.eps[0].toFixed(2)} (was ₹${F0.eps[0].toFixed(2)}). Target ₹${n0(V.tp)} unchanged; at ₹${CLOSE.toFixed(2)} the upside is ${Math.round(upside)}%: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, ${sg(pc(act.rev, y.rev))} YoY and ${sg(pc(act.rev, qq.rev))} QoQ (the monsoon quarter), ${Math.abs(pc(act.rev, est.rev)).toFixed(1)}% below our path and ${Math.abs(pc(act.rev, cons.rev)).toFixed(1)}% below MOSL's ₹${n0(cons.rev)} cr. India ₹${n0(act.ind)} cr (+${pc(act.ind, y.ind).toFixed(1)}%) was in line; International ₹${n0(act.intl)} cr (+${pc(act.intl, y.intl)}%, Q1 +20.7%) fell ${Math.abs(pc(act.intl, est.intl))}% short as floods and fuel costs hit Thailand.`,
    `KFC India: revenue ₹${n0(act.kfc)} cr (+${pc(act.kfc, y.kfc)}%), SSSG +4.4% (Q1 +3.3%, Q2FY26 −4.2%): a second positive quarter, but short of MOSL's 6.5%, and average daily sales of ₹88k were still 1% lower YoY as 50 net new stores opened. Pizza Hut shrank again (revenue −1%, SSSG −1.4%, restaurant loss ₹3.3 cr); Costa (+9.9%) and Biryani By Kilo (+8.1%) grew fastest.`,
    `Margins beat: gross margin 68.5% (+70 bp YoY), restaurant margin 13.0% (+130 bp), reported EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, y.ebitda)}%, ${mg(act).toFixed(1)}% vs our ${mg(est).toFixed(1)}% and MOSL's 14.4%), operating EBITDA before Ind AS 116 ₹${n0(act.pre)} cr (+${pc(act.pre, y.pre)}%, ${r1(mg(act, 'pre'))}%). Lower depreciation (₹173 cr) and finance cost (₹65 cr) took PBT to ₹${act.pbt} cr; after ~₹4 cr to Thai minorities, owners' profit was ~nil.`,
    `What changed: International margin +50 bp (FY27E 15.0%; H1 ran ~220 bp above last year), International growth 17% → 15%, finance cost −₹10 cr, minorities +₹3 cr a year. Sep-28E EBITDA +${r1((ebSep / ebSep0 - 1) * 100)}%, offset by a larger minority share: target ₹${n0(V.tp)} unchanged on 22x Sep-28E EV/EBITDA. The stock is ${Math.abs(sinceInit)}% below our initiation price.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was that KFC's same-store sales, negative for 13 quarters to Q3FY26, would recover and lift average daily sales towards the ₹105-110k at which management says brand margin passes 20%, with Pizza Hut a drag and Thailand steady. Q2 supports the first half of that: a second positive quarter (+4.4%), led by transactions and dine-in, and a restaurant margin up 130 bp. But daily sales are still ₹88k (−1% YoY) as new stores dilute, MOSL's 6.5% was too hopeful, and Pizza Hut's losses widened. The margin gain came from gross margin (+70 bp), cost control and International (operating margin +210 bp) more than from KFC daily sales.`,
    `India: H1 revenue grew ${pc(act.ind + qq.ind, y.ind + Q('Q1FY26').indiaRev)}% on our basis against our FY27E +${segP(A, 'india').growth[0]}%, so H2 needs ~+9.5%; we keep growth and margins (16.6% / 17.2% / 17.8%). KFC added 61 net stores in H1 against our 110 for the year; management keeps the 100-110 guide but warns openings may slow after the merger closes, a risk to FY28E rather than FY27E. International: H1 revenue +16.9% but Q2 slowed to +${pc(act.intl, y.intl)}%; we cut FY27E growth to 15% and raise margins by 40-50 bp (H1 operating margin 12.6% vs 10.3%). Net, FY27E EBITDA is ₹${n0(F.ebitda[0])} cr (was ₹${n0(F0.ebitda[0])} cr) and EPS moves ${sg(chgEps[0])} / ${sg(chgEps[1])} / ${sg(chgEps[2])}, mostly from the lower finance cost (H1 ₹135 cr).`,
    `Merger: CCI approval came in late October; SEBI's no-objection and NCLT remain, and management targets completion by March 2027. As at initiation, the merger and its synergies stay out of our base case. Q2 does not change the evidence behind the 22x multiple, so method and multiple stay.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA SOTP (primary)', `${pInd.mult}x Sep-28E EBITDA ₹${n0(ebSep)} cr (India ₹${n0(pInd.metric)} cr, International ₹${n0(pIntl.metric)} cr)`, Math.round(pInd.perShare + pIntl.perShare)],
      ['Less: minorities (Camas, 52.45% of Thailand)', `${A.minorities.sharePct}% of equity value before minorities`, Math.round(pMin.perShare)],
      ['Less: net debt incl. leases', `Sep-28E ₹${n0(-pNc.value)} cr`, Math.round(pNc.perShare)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `Method and multiple unchanged: one group EV/EBITDA of ${pInd.mult}x on Sep-28E post-Ind AS EBITDA, set at initiation from Devyani's own one-year-forward EV/EBITDA median since listing × the QSR peers' move against their five-year medians, less Camas's share of Thailand and Sep-28E net debt including leases. Sep-28E EBITDA rises ${r1((ebSep / ebSep0 - 1) * 100)}% and the minority share to ${A.minorities.sharePct}% (from 14.6%); the target stays ₹${n0(V.tp)}, ${Math.round(upside)}% above the 3-Nov-2026 close of ₹${CLOSE.toFixed(2)}: ${rating}. The stock fell 3.1% on results day (from ₹${PRE_CLOSE.toFixed(2)} to ₹${PREV_CLOSE.toFixed(2)}) and rose ${dayMove.toFixed(1)}% on 3-Nov. Motilal Oswal, the only post-results broker note we found, kept BUY with ₹155 (25x India pre-Ind AS EBITDA, 15x International).`,
    scen: [['Bear', SC.bear.tp, '19.5x: KFC SSSG slips back to zero, Pizza Hut keeps shrinking, India margins flat, Thai weakness'], ['Base', V.tp, `${pInd.mult}x Sep-28E EBITDA`], ['Bull', SC.bull.tp, '24x: KFC SSSG at the 5-6% guide, daily sales past ₹105k by FY28, Pizza Hut brand-positive']],
  },
  risks: [
    'KFC same-store sales stall below 5% while 100+ new stores a year keep diluting daily sales (−1% YoY in Q2); aggregator value meals and new chicken chains.',
    'Pizza Hut: restaurant-level loss widened to ₹3.3 cr; the brand reset is only due when the merger completes.',
    '"Steep" raw-material and wage inflation (Chairman); staggered KFC price increases may lag costs.',
    'Thailand: floods, fuel costs, baht and consumer weakness; minorities take ~52% of Thai profit.',
    'Merger: SEBI and NCLT approvals pending; openings may slow while new teams settle. With PAT near zero, small margin moves swing EPS sharply.',
  ],
  estimates,
  keyFinNote: 'PAT is after minorities (Camas holds ~52% of Thailand); with PAT near zero the P/E is not meaningful, so we value on EV/EBITDA. EBITDA is after Ind AS 116 (before rent).',
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the Q2FY27 results (board meeting 2-Nov-2026, 11:00-11:45 IST), press release and investor presentation (2-Nov-2026), the earnings call of 2-Nov-2026 (call summaries; the transcript was filed later and is not quoted), Motilal Oswal\'s result note (published 3-Nov-2026, 09:39 IST), and the 3-Nov-2026 closing price (Screener.in daily series). No pre-results consensus poll was found: the comparison column is MOSL\'s own estimate.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`${SYM} Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} (ind ${r1(est.ind)} intl ${r1(est.intl)}) EBITDA ${r1(est.ebitda)} (${r1(mg(est))}%) pre ${r1(est.pre)} PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(3)} vs act ${act.rev}/${act.ebitda}/${act.pre}/${act.pbt}; EPS chg ${chgEps.map(r1).join('/')}; EBITDA chg ${chgEb.map(r1).join('/')}; Sep-28E EBITDA ${r1(ebSep0)} -> ${r1(ebSep)}`);
