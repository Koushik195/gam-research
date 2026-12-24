// Syngene International Q2FY27 results update (dated 28-Oct-2026, the trading day after the 27-Oct-2026 results; board
// meeting 27-Oct, filed ~20:35 IST; earnings call 28-Oct-2026 09:00 IST). Syngene's year ends 31 March (results filing:
// "Previous year ended 31 March 2026"), so Jul-Sep 2026 is Q2FY27. Writes data/raw/SYNGENE/research/updates/Q2FY27.json, read
// by public/update.html. New estimates, target and scenarios come from data/models/SYNGENE.json; old estimates are the
// initiation's (history.json). Usage: node src/model.js SYNGENE && node tools/authoring/SYNGENE.update-Q2FY27.js && node src/model.js SYNGENE
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'SYNGENE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'SYNGENE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'SYNGENE.json'), 'utf8')); // the 30-Sep initiation model
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`SYNGENE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
// Close on 28-Oct-2026 from Screener.in's daily series (the engine's weekly series stops at 23-Oct: ₹366.85).
const CLOSE = 410.85, PREV_CLOSE = 366.2;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - CLOSE) > 0.005) console.warn(`NOTE: model price ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}`);
const price = CLOSE, upside = pct(V.tp, price);
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';

// Sources (all public by the 28-Oct-2026 close). NSE's archive did not answer automated requests; the same documents are on
// Syngene's site and BSE.
const SRC = {
  pr: { t: 'Syngene Q2FY27 press release and fact sheet, 27-Oct-2026 (filed with BSE/NSE)', url: 'https://www.syngeneintl.com/wp-content/uploads/2026/10/PRQ2FY2027_Signed.pdf' },
  res: { t: 'Syngene unaudited consolidated results, quarter and half year to 30-Sep-2026 (board meeting 27-Oct-2026)', url: 'https://www.syngeneintl.com/wp-content/uploads/2026/10/Financial-Results-Q2.pdf' },
  ppt: { t: 'Syngene investor presentation, Oct-2026 (filed with BSE 27-Oct-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7cbfce30-eefd-4576-930e-7da45d58b28c.pdf' },
  call: { t: 'Syngene Q2FY27 earnings call, 28-Oct-2026 09:00 IST (transcript later posted on the company website)', url: 'https://www.syngeneintl.com/wp-content/uploads/2026/11/Syngene-Earnings-Oct28-2026_Updated.pdf' },
  prev: { t: 'Pre-results preview, multibagg.ai, 27-Oct-2026 (ranges from YES Securities, 360 ONE Capital and Kotak Securities)', url: 'https://www.multibagg.ai/market-pulse/articles/syngene-q2-fy27-earnings-preview-cmvqse7tv001f2lpuq076oasm' },
  rtr: { t: 'Reuters news feed via Zerodha (LSEG consensus, 30-Jul-2026; leadership changes, 27-Oct-2026)', url: 'https://zerodha.com/markets/stocks/NSE/SYNGENE/' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series (28-Oct-2026 close ₹410.85)', url: 'https://www.screener.in/company/SYNGENE/consolidated/' },
};

// GAM's implied Q2 estimate = the initiation's path (assumptions._revenueWhy / _marginWhy, 30-Sep-2026): FY27E revenue
// ₹3,476 cr less Q1 ₹736 cr = ₹2,740 cr for Q2-Q4, -4.3% on Q2-Q4 FY26 (₹911 + 917 + 1,036 cr), applied to Q2FY26; operating
// EBITDA FY27E ₹695 cr less Q1 ₹91 cr = ₹604 cr on ₹2,740 cr = 22.05% (the initiation text said ~22.7%; the arithmetic gives
// 22.05%); other income, depreciation and interest = FY27E less Q1, over three quarters; tax 23%.
const FI = FZ.forecast.F, Q1 = { rev: 736.0, ebitda: 90.6, oi: 25.3, dep: 112.2, int: 9.6 };
const rem = { rev: FI.sales[0] - Q1.rev, ebitda: FI.ebitda[0] - Q1.ebitda };
const est = { rev: 910.6 * rem.rev / (910.6 + 917 + 1036) };
est.ebitda = est.rev * rem.ebitda / rem.rev; est.oi = (FI.otherIncome[0] - Q1.oi) / 3; est.dep = (FI.dep[0] - Q1.dep) / 3; est.int = (FI.interest[0] - Q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - 0.23); est.eps = est.pat / FI.shares; est.ebitdaOi = est.ebitda + est.oi;
// Actuals (results filing / deck; ₹ cr). Operating EBITDA = revenue less costs incl. the forex hedge loss, before other income.
const act = { rev: 832.7, ebitda: 147.4, hedge: 61.4, oi: 28.0, pbt: 53.7, patPre: 38.0, pat: 32.2, eps: 0.80 };
const q1 = { rev: 736.0, ebitda: 90.6, hedge: 50.1, oi: 25.3, pbt: -5.7, patPre: 1.0, pat: -9.0, eps: -0.22 };
const q2fy26 = { rev: 910.6, ebitda: 200.0, hedge: 11.8, oi: 15.4, pbt: 85.2, patPre: 67.1, pat: 67.1, eps: 1.67 };
[act, q1, q2fy26].forEach(o => (o.ebitdaOi = o.ebitda + o.oi));
const mg = o => o.ebitda / o.rev * 100;
const street = { rev: (792 + 846) / 2, ebitdaOi: (170 + 201) / 2, pat: (46.6 + 76.5) / 2 };
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Street', 'Var. vs street', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: street.rev, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'Operating EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Forex hedge loss in EBITDA (₹ cr)', a: act.hedge, e: null, c: null, y: q2fy26.hedge, q: q1.hedge, f: 'n0' },
    { k: 'EBITDA incl. other income (₹ cr)', a: act.ebitdaOi, e: est.ebitdaOi, c: street.ebitdaOi, y: q2fy26.ebitdaOi, q: q1.ebitdaOi, f: 'n0' },
    { k: 'PAT before exceptional items (₹ cr)', a: act.patPre, e: est.pat, c: street.pat, y: q2fy26.patPre, q: q1.patPre, f: 'n0' },
    { k: 'PAT, reported (₹ cr)', a: act.pat, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, reported (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: Q2-Q4 revenue −4.3% YoY to reach FY27E ₹${n0(FI.sales[0])} cr, operating EBITDA margin ${r1(mg(est))}%, other income ₹${r1(est.oi)} cr, depreciation ₹${r1(est.dep)} cr, interest ₹${r1(est.int)} cr, tax 23% (no exceptional items). Street = midpoints of the ranges in a pre-results preview (27-Oct-2026): revenue ₹792-846 cr, EBITDA incl. other income ₹170-201 cr (its year-ago base, ₹215 cr, includes other income), net profit ₹47-77 cr. Reported PAT is after ₹6 cr (after tax) of employee termination costs (Q1 ₹10 cr).`,
  src: [SRC.res, SRC.pr, SRC.ppt, SRC.prev],
};

// Business lines: Q2 65% research / 35% CDMO (CEO, call); Q1 78% / 22% (Q1 call); CDMO down ~3% YoY with no Zoetis revenue
// (Goldman Sachs analyst on the call, management agreed), so Q2FY26 CDMO ~₹301 cr and research ~₹610 cr.
const L = { res: act.rev * 0.65, cdmo: act.rev * 0.35, resQ1: q1.rev * 0.78, cdmoQ1: q1.rev * 0.22, cdmoY: act.rev * 0.35 / 0.97 };
L.resY = q2fy26.rev - L.cdmoY;
const exH = o => o.ebitda + o.hedge;
const ops = {
  verticalsHead: 'Business lines (Q2 split per management)', geosHead: 'Profit and cost lines', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [[`Research services ~₹${n0(L.res)} cr (65%)`, r1(pct(L.res, L.resQ1)), r1(pct(L.res, L.resY))], [`CDMO ~₹${n0(L.cdmo)} cr (35%)`, r1(pct(L.cdmo, L.cdmoQ1)), -3], ['Revenue from operations', r1(pct(act.rev, q1.rev)), r1(pct(act.rev, q2fy26.rev))]],
  geos: [['Operating EBITDA', r1(pct(act.ebitda, q1.ebitda)), r1(pct(act.ebitda, q2fy26.ebitda))], ['Operating EBITDA before hedge loss', r1(pct(exH(act), exH(q1))), r1(pct(exH(act), exH(q2fy26)))],
    ['Material cost', r1(pct(199, 173)), r1(pct(199, 239))], ['Staff cost', r1(pct(280, 281)), r1(pct(280, 307))], ['Other expenses', r1(pct(116, 110)), r1(pct(116, 128))], ['PAT before exceptional items', null, r1(pct(act.patPre, q2fy26.patPre))]],
  kpis: [
    ['Research / CDMO revenue mix (%)', '65 / 35', '78 / 22', 'Q2FY26 ~67 / 33; research fell for a second quarter'],
    ['Forex hedge loss (₹ cr)', r1(act.hedge).toFixed(1), r1(q1.hedge).toFixed(1), 'Q2FY26 ₹11.8 cr; "similar level" guided for H2; contracts run into FY28'],
    ['Operating EBITDA margin before hedge loss (%)', r1(exH(act) / act.rev * 100).toFixed(1), r1(exH(q1) / q1.rev * 100).toFixed(1), `Q2FY26 ${r1(exH(q2fy26) / q2fy26.rev * 100)}%; guide "mid-20s" excluding forex, unchanged`],
    ['Staff cost (% of revenue)', r1(280 / act.rev * 100).toFixed(1), r1(281 / q1.rev * 100).toFixed(1), '₹280 cr, flat QoQ; manpower optimisation "completed"'],
    ['Exceptional items after tax (₹ cr)', '6', '10', 'Employee termination benefits; FY26 ₹63 cr incl. labour codes'],
    ['Bayview capital work in progress (₹ cr)', '488', '405 (Mar-26)', 'Incl. ₹125 cr of capitalised pre-operative costs (₹66 cr in H1); first manufacturing agreement signed'],
    ['Capex (₹ cr)', '~200 (H1)', '70 (Q1)', 'Bayview, automation and AI, capability labs (CEO)'],
    ['Net cash (₹ cr)', '1,392', '1,541', 'Mar-26 ₹1,800 cr; customer advances and other liabilities fell ~₹313 cr in H1'],
    ['Zoetis (Librela) revenue', 'nil', 'nil', 'Batches made in H2, delivered in Q4FY27; plant free for new customers from FY28'],
    ['Leadership', 'CFO leaving', '', 'Deepak Jain stays until the Q3FY27 results; Head of Strategy, Heads of Chemistry and Biology also leaving'],
  ],
  note: 'Business-line rupee figures are management\'s mix applied to revenue (Syngene does not disclose them); YoY for CDMO as stated on the call.',
  src: [SRC.call, SRC.ppt, SRC.res, SRC.rtr],
};

const quotes = [
  ['Siddharth Mittal, MD & CEO', 'So Harith, no change in the EBITDA guidance ... We are excluding the forex loss at mid-20 EBITDA.', 'call'],
  ['Siddharth Mittal, MD & CEO', 'We do have contracts, forward contracts on one of our large dedicated customer contract, which goes on till FY \'28. So we will see similar level of hedge losses in the second half as well.', 'call'],
  ['Siddharth Mittal, MD & CEO', 'As per our accounting policy, we capitalize the expenses until we receive the first regulatory approval, which we expect somewhere maybe second half of calendar \'28, best case.', 'call'],
  ['Siddharth Mittal, MD & CEO', 'This second half of this year, that facility is going to be occupied because we are going to be manufacturing batches for Zoetis and deliver to them in the fourth quarter.', 'call'],
  ['Siddharth Mittal, MD & CEO', 'We have started to see encouraging client pipeline, client discussions. But to translate into revenue growth, we will need some more time.', 'call'],
  ['Kiran Mazumdar-Shaw, Executive Chairperson', 'Bayview is a facility that needs to be basically brought up to scale because ... we have basically identified certain gaps which we need to fix before we get full utilization.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen 30-Sep model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), ig = A.businessLines.growth;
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
    ['Research services growth (%)', [0.5, 7, 8], ig.research],
    ['CDMO growth (%)', [-21, 16, 17], ig.cdmo],
    ['Depreciation (₹ cr)', FI.dep, F.dep],
    ['Other income (₹ cr)', FI.otherIncome.map(Math.round), F.otherIncome.map(Math.round)],
    ['Net cash incl. leases, year-end (₹ cr)', FI.treasury, F.treasury],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sep = a => (a[1] + a[2]) / 2, ncSep = sep(F.treasury), ncSepOld = sep(FI.treasury), ebSepOld = sep(FI.ebitda);
const pxEv = (price * sh - ncSep) / ev.metric, pxPe = price / pe.metric, up = Math.round(upside);
const ch = i => pct(ne[i], oe[i]);
const out = {
  symbol: 'SYNGENE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-27', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `CDMO recovers, research still shrinks and hedges cost ₹61 cr. Estimates cut ${Math.round(-ch(2))}-${Math.round(-ch(0))}%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `A miss: revenue ${Math.abs(r1(pct(act.rev, est.rev)))}% and operating EBITDA ${Math.round(-pct(act.ebitda, est.ebitda))}% below our path; PAT before exceptional items ₹${act.patPre} cr vs our ₹${n0(est.pat)} cr and the street's ~₹${n0(street.pat)} cr. We cut FY27-29E EPS by ${Math.round(-ch(0))}% / ${Math.round(-ch(1))}% / ${Math.round(-ch(2))}% and the target ${Math.round(-pct(V.tp, prev.tp))}% to ₹${n0(V.tp)}; at ₹${price} the stock offers ${up}% upside: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${r1(pct(act.rev, q1.rev))}% QoQ, ${r1(pct(act.rev, q2fy26.rev))}% YoY): ${Math.abs(r1(pct(act.rev, est.rev)))}% below our ₹${n0(est.rev)} cr, ${r1(pct(act.rev, street.rev))}% above the street's ~₹${n0(street.rev)} cr. CDMO carried the quarter (~₹${n0(L.cdmo)} cr, +${Math.round(pct(L.cdmo, L.cdmoQ1))}% QoQ, ~−3% YoY with no Zoetis revenue); research fell again to ~₹${n0(L.res)} cr (${r1(pct(L.res, L.resQ1))}% QoQ, ~${Math.round(pct(L.res, L.resY))}% YoY) as clients left and Syngene refused to compete on price per scientist.`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr, margin ${mg(act).toFixed(1)}% (our ${mg(est).toFixed(1)}%; Q1 ${mg(q1).toFixed(1)}%; Q2FY26 ${mg(q2fy26).toFixed(1)}%). A ₹${n0(act.hedge)} cr forex hedge loss cost ${r1(act.hedge / act.rev * 100)} pts; before it the margin was ${r1(exH(act) / act.rev * 100)}%. PAT before exceptional items ₹${act.patPre} cr; reported ₹${act.pat} cr after ₹6 cr of termination costs.`,
    'Bayview signed its first manufacturing contract (a large pharma; process development in India this year, drug substance at Bayview from FY28, commercial supply only after approval); its pre-operative costs (₹66 cr in H1) stay capitalised until the first approval, H2 CY28 at best. CFO Deepak Jain is leaving, the latest of several senior exits. Net cash fell to ₹1,392 cr (₹1,800 cr at Mar-26) as customer advances unwound.',
    `What changed: the "mid-20s" margin guide now explicitly excludes forex, and hedge losses of a similar size continue in H2 and into FY28. We cut FY27E revenue growth to ${r1(F.salesGrowth[0])}% (was −7.0%), research growth in all three years, margins to ${F.ebitdaMargin.map(v => r1(v).toFixed(1)).join(' / ')}% (was 20.0 / 23.5 / 25.0) and net cash by ~₹390 cr. Same 28x Sep-28E EV/EBITDA; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation case was that FY27 is the trough: CDMO refills the capacity Librela left and research stabilises, so earnings recover in FY28-29. Q2 supports the CDMO half: ex-Librela CDMO is growing ~20%+, Bayview has a first customer, Unit 3 has several clinical and filing customers, and an siRNA programme was delivered. It does not support the research half: research shrank for a second quarter, the heads of chemistry and biology are leaving, and management says the shift from FTE billing to fee-for-service "will take some time". The second surprise is the hedge book: ~₹230 cr of losses in FY27, with the "mid-20s" guide now set before them.',
    `Revenue: H1 ₹1,569 cr (−12%). We assume H2 ₹${n0(F.sales[0] - 1569)} cr (${r1(pct(F.sales[0] - 1569, 917 + 1036))}% YoY): research ~₹550 cr a quarter and CDMO ~₹678 cr including the Zoetis batches shipped in Q4. FY27E ₹${n0(F.sales[0])} cr (${r1(F.salesGrowth[0])}%, was −7.0%), below July's "single-digit decline" guide, which was not restated. FY28-29E: research +5% / +7% (was +7% / +8%), CDMO +12% / +16% (was +16% / +17%); revenue ₹${n0(F.sales[1])} / ${n0(F.sales[2])} cr, ${r1(-pct(F.sales[1], old.sales[1]))}% / ${r1(-pct(F.sales[2], old.sales[2]))}% below the initiation.`,
    `Margins and cash: FY27E ${F.ebitdaMargin[0].toFixed(1)}% (H2 ~18.6% after ~₹120 cr of hedge losses, ~25% before them); FY28E ${F.ebitdaMargin[1].toFixed(1)}% (hedges run into FY28, partly offset by Bayview costs staying capitalised); FY29E ${F.ebitdaMargin[2].toFixed(1)}%. Depreciation is a little lower as Bayview stays in CWIP. We treat H1's unwind of customer advances as lasting, so net cash is ~₹390 cr lower in every year (Mar-27E ₹${n0(F.treasury[0])} cr incl. leases, was ₹${n0(FI.treasury[0])} cr). EPS falls ${Math.round(-ch(0))}% / ${Math.round(-ch(1))}% / ${Math.round(-ch(2))}%.`,
    `Why still BUY: the stock already prices a lot of this. At ₹${price} it trades at ~${r1(pxEv)}x Sep-28E EV/EBITDA, against its own median of 26.2x since Apr-2021. But our target rests on that EBITDA multiple: the P/E cross-check gives ₹${n0(pe.value)} and the DCF ₹${n0(dcf.value)}, both further below the target than at initiation, and our ₹${n0(V.tp)} is well above the LSEG median target (₹532, Jul-2026). A BUY needs research to stop shrinking by Q4.`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr + net cash ₹${n0(ncSep)} cr`, Math.round(ev.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiples (28x Sep-28E EV/EBITDA: Syngene's median one-year-forward EV/EBITDA since Apr-2021 of 26.2x times the pharma peers' 1.075 move, derived at initiation; we do not re-derive it, and doing so on lower forward EBITDA would, if anything, raise it) and roll nothing forward: four weeks on, only earnings and cash change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): Sep-28E EBITDA ₹${n0(ev.metric)} cr (was ₹${n0(ebSepOld)} cr) takes off ₹${Math.round((ebSepOld - ev.metric) * ev.mult / sh)} a share and Sep-28E net cash ₹${n0(ncSep)} cr (was ₹${n0(ncSepOld)} cr) ₹${Math.round((ncSepOld - ncSep) / sh)}. The stock rose ${r1(pct(price, PREV_CLOSE))}% on 28-Oct (₹${PREV_CLOSE.toFixed(2)} to ₹${price}); at ~${r1(pxPe)}x Sep-28E EPS it offers ${up}% upside to our target: ${rating}. Even the bear case (₹${n0(SC.bear.tp)}) is above the price.`,
    scen: [['Bear', SC.bear.tp, '24.5x: research keeps shrinking, Bayview stays empty after approval, hedge losses persist'], ['Base', V.tp, '28x Sep-28E EV/EBITDA'], ['Bull', SC.bull.tp, '34.5x: commercial biologics for Unit 3 and Bayview, research pricing firms, margin to the high 20s']],
  },
  risks: [
    'Research: discovery keeps losing price-sensitive clients to Chinese and Indian CROs and to big-pharma R&D cuts; the move to fee-for-service fails or takes years.',
    'Hedges: losses last longer or grow if the rupee weakens further against the forward rates (we assume ~₹120 cr in H2 and ~₹120 cr in FY28).',
    'Bayview: "gaps" to fix before full utilisation (Chairperson); revenue needs a customer approval; its costs reach the P&L from the first approval.',
    'People: the CFO, the Head of Strategy and the heads of chemistry and biology are leaving within one quarter.',
    'Upside: BIOSECURE and China-plus-one push biologics work to India; a commercial win for Unit 3 or Bayview; a Zoetis re-order; customer advances rebuild on new contracts.',
  ],
  estimates,
  keyFinNote: 'FY26 EPS is after ₹63 cr of exceptional items (₹9.4 before them); FY27E excludes H1FY27 termination costs (₹16 cr after tax).',
  asOfNote: 'Written with information public by the close on 28-Oct-2026: the 27-Oct-2026 results (exchange filing, press release, investor presentation), the 28-Oct-2026 09:00 IST earnings call (cited by call date; the transcript was posted later), a pre-results preview dated 27-Oct-2026, results-day news, and the 28-Oct closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`SYNGENE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.patPre}`);
