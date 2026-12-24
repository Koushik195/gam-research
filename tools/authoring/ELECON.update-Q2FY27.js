// Elecon Engineering Q2FY27 results update (dated 15-Oct-2026, the trading day after the 14-Oct-2026 results, which came
// out during market hours). Writes data/raw/ELECON/research/updates/Q2FY27.json, read by public/update.html. New estimates,
// target and scenarios come from data/models/ELECON.json; old estimates from history.json (initiation); the implied Q2
// estimate from the frozen initiation model (public/frozen/ELECON.json).
// Usage: node src/model.js ELECON && node tools/authoring/ELECON.update-Q2FY27.js && node src/model.js ELECON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'ELECON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'ELECON.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'ELECON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-15';
if (M.meta.asOf !== DATE) throw new Error(`ELECON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const g = (a, b) => r1((a / b - 1) * 100);
// 15-Oct-2026 close: ₹492.90 (Screener.in daily series; BSE bhavcopy the same), added to data/market/closes/2026-10-15.json
// so the model prices at the update date.
const PX = 492.9;
if (M.price.lastDate !== DATE || Math.abs(M.price.last - PX) > 0.01) throw new Error(`model close ${M.price.last} on ${M.price.lastDate}; expected ${PX} on ${DATE}`);
const UP = V.upside;

// Sources (all public by the end of 15-Oct-2026). The call was held on the evening of 15-Oct (after the market close).
const SRC = {
  ppt: { t: 'Elecon Q2 & H1 FY27 investor presentation and results, filed with BSE/NSE on 14-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8533a6c6-7d25-48e9-b6d8-b678a7192a44.pdf' },
  call: { t: 'Elecon Q2FY27 earnings call, 15-Oct-2026, evening (hosted by Elara Securities; after the market close; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5013c74b-08a9-4743-ba99-4e77b88069ed.pdf' },
  news: { t: 'Angel One, 14-Oct-2026 14:23 IST (results-day share move, dividend record date)', url: 'https://www.angelone.in/news/stocks/elecon-engineering-share-price-gains-over-8-after-q2-fy27-earnings-results-total-income-up-10-4-yoy' },
  prev: { t: 'Elecon Q2 & H1 FY26 investor presentation, Oct-2025 (Sep-2025 balance sheet)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a79ea7a0-4c8f-4c42-b73e-cab51eeb2ad9.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and daily price series; BSE bhavcopy 15-Oct-2026 (close ₹492.90)', url: 'https://www.screener.in/company/ELECON/consolidated/' },
};

// GAM's implied Q2FY27 estimate = the initiation's FY27E less Q1 actual, spread on last year's Q2-Q4 pattern. FY27E revenue
// ₹2,608 cr less Q1 ₹521 cr = ₹2,087 cr for Q2-Q4, +11.2% on Q2-Q4 FY26 (₹1,876 cr); Q2 = Q2FY26 ₹578 cr x that. The same
// on the divisions (gear ₹1,903 cr, MHE ₹705 cr FY27E) gives gear ₹489 cr and MHE ₹154 cr. EBITDA margin = the rest-of-year
// margin, (₹556 cr - Q1 ₹109 cr) / ₹2,087 cr; depreciation, other income and finance cost = (FY27E - Q1) / 3; tax 25%.
const BL0 = { gear: 1903, mhe: 705 }, q1fy26 = { gear: 798 - 441, mhe: 270 - 137 }, fy26 = { gear: 1699, mhe: 667 };
const q1 = { rev: 521, gear: 903 - 488, mhe: 256 - 151, ebitda: 109, oi: 22, dep: 30, int: 8, pbt: 93, pat: 166.7 - 96.35, eps: 3.14, orders: 1501 - 746, book: 1518 };
const q2fy26 = { rev: 578.13, gear: 441, mhe: 137, ebitda: 126, oi: 18, dep: 25, int: 6, pbt: 113, pat: 87.72, eps: 3.91, orders: 688, book: 1226 };
const act = { rev: 638.94, gear: 488, mhe: 151, ebitda: 148, oi: 20, dep: 33, int: 10, pbt: 125, pat: 96.35, eps: 4.29, orders: 746, book: 1635 };
const rest = OF.sales[0] - q1.rev, restLy = 578 + 552 + 746;
const est = { rev: q2fy26.rev * rest / restLy };
for (const k of ['gear', 'mhe']) est[k] = q2fy26[k] * (BL0[k] - q1[k]) / (fy26[k] - q1fy26[k]);
est.ebitda = est.rev * (OF.ebitda[0] - q1.ebitda) / rest;
est.dep = (OF.dep[0] - q1.dep) / 3; est.oi = (OF.otherIncome[0] - q1.oi) / 3; est.int = (OF.interest[0] - q1.int) / 3;
est.pbt = est.ebitda - est.dep + est.oi - est.int; est.pat = est.pbt * 0.75; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100;
// Reported EBITDA margins (presentation): the rounded ₹ cr EBITDA figures would give 23.2% / 21.8% / 20.9%.
act.m = 23.1; q2fy26.m = 21.7; q1.m = 21.0; est.m = mg(est);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Order intake (₹ cr)', a: act.orders, e: null, c: null, y: q2fy26.orders, q: q1.orders, f: 'n0' },
    { k: 'Open orders (₹ cr)', a: act.book, e: null, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  Gear (₹ cr)', a: act.gear, e: est.gear, c: null, y: q2fy26.gear, q: q1.gear, f: 'n0' },
    { k: '  Material handling (₹ cr)', a: act.mhe, e: est.mhe, c: null, y: q2fy26.mhe, q: q1.mhe, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: null, y: q2fy26.m, q: q1.m, f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1 actual (₹${n0(rest)} cr for Q2-Q4, +${g(rest, restLy)}% on Q2-Q4 FY26) applied to Q2FY26, by division; EBITDA margin ${r1(mg(est))}% for the rest of the year; depreciation ₹${n0(est.dep)} cr, other income ₹${n0(est.oi)} cr and finance cost ₹${n0(est.int)} cr = (FY27E - Q1) / 3; tax 25%. Consolidated. No pre-results consensus was found (none published, per a Univest preview). Q2 had no one-offs; Q1FY26's ₹25 cr arbitration award is in neither comparison quarter. Revenue ₹638.94 cr (+10.52% YoY, company); other growth rates are computed on rounded ₹ crore and can differ by 0.1-0.2 pt from the company's (gear +10.6%, MHE +10.4%, EBITDA +17.7%); margins are as reported.`,
  src: [SRC.ppt, SRC.scr],
};

// Divisions, markets and orders (presentation; overseas order intake from the call). Q1FY27 = H1 less Q2.
const ovs = { q2: 159, q1: 309 - 159, ly: 159 / 1.306 }, dom = { q2: act.rev - ovs.q2, q1: q1.rev - ovs.q1, ly: q2fy26.rev - ovs.ly };
const gi = { q2: 493, q1: 1063 - 493, ly: 497 }, mi = { q2: 253, q1: 438 - 253, ly: 191 };
const ttm = 552 + 746 + 521 + 639, ttmLy = 529 + 798 + 491 + 578, dd = r => n0(r);
const debt = { sep26: 602 / ttm * 365, mar26: 721 / 2366 * 365, sep25: 511 / ttmLy * 365 };
const ops = {
  verticals: [[`Gear revenue (₹${act.gear} cr)`, g(act.gear, q1.gear), g(act.gear, q2fy26.gear)], [`MHE revenue (₹${act.mhe} cr)`, g(act.mhe, q1.mhe), g(act.mhe, q2fy26.mhe)],
    ['Gear EBIT (₹108 cr)', g(108, 182 - 108), 27.2], ['MHE EBIT (₹31 cr)', null, -13.4],
    [`Gear order intake (₹${gi.q2} cr)`, g(gi.q2, gi.q1), g(gi.q2, gi.ly)], [`MHE order intake (₹${mi.q2} cr)`, g(mi.q2, mi.q1), g(mi.q2, mi.ly)]],
  geos: [[`Overseas revenue (₹${ovs.q2} cr)`, g(ovs.q2, ovs.q1), 30.6], [`Domestic revenue (₹${n0(dom.q2)} cr)`, g(dom.q2, dom.q1), g(dom.q2, dom.ly)],
    ['Overseas order intake (₹230 cr)', g(230, 194), g(230, 172)], [`Open orders, total (₹${n0(act.book)} cr)`, g(act.book, q1.book), g(act.book, q2fy26.book)],
    ['Open orders, gear (₹1,056 cr)', g(1056, 1043), 37.0], ['Open orders, MHE (₹579 cr)', g(579, 475), 27.3]],
  kpis: [
    ['Growth tables above', 'Reported ₹', '', 'Division and market growth in reported rupees (no constant-currency measure); "Industry vertical" = division. MHE EBIT QoQ not computable from the rounded H1 figures'],
    ['Gross margin (%)', '46.1', '45.5', 'Q2FY26 43.1%: gear price increases, mix, export orders delayed from Q1 into Q2 (CFO)'],
    ['Gear EBIT margin (%)', '22.1', r1((182 - 108) / q1.gear * 100).toFixed(1), 'Q2FY26 19.2%; H1 20.2% (18.8%); management range 20-22%'],
    ['MHE EBIT margin (%)', '20.2', '~25', 'Q2FY26 25.7%; H1 22.4% (29.1% ex-arbitration); guidance 22-24%: lower-margin orders, early-stage execution, steel not passed on'],
    ['Overseas revenue (% of H1)', '27', '23 (H1FY26)', 'Exports and the overseas subsidiaries (Benzlers, Radicon); management does not split them. Gear overseas +30.3% YoY'],
    ['Overseas order intake (₹ cr)', '230', '194', 'Q2FY26 ₹172 cr; H1 ₹420 cr (₹291 cr); overseas order book ₹326 cr; Middle East, Americas, data centres, oil and gas'],
    ['Trade receivables (₹ cr)', '602', '721 (Mar)', `~${dd(debt.sep26)} debtor days on TTM revenue: down from ${dd(debt.mar26)} at Mar-26 but up from ${dd(debt.sep25)} at Sep-25 (₹511 cr)`],
    ['Inventories (₹ cr)', '371', '301 (Mar)', 'Sep-25 ₹272 cr; finished goods awaiting customer dispatch (CMD)'],
    ['Working-capital cycle (days)', '89', '98 (FY26)', 'Company basis; H1FY26 81, FY25 85. H1 operating cash flow ₹242 cr (H1FY26 ₹165 cr)'],
    ['Net cash (₹ cr)', '~700', '~700', 'No bank debt; lease liabilities ₹361 cr (₹273 cr at Mar); credit-rating outlook raised to AA (Positive)'],
    ['Interim dividend (₹/share)', '0.50', '', 'Record date 21-Oct-2026'],
  ],
  src: [SRC.ppt, SRC.call, SRC.prev, SRC.news],
};

const quotes = [
  ['Chintan Shah, CFO', 'We are looking for mid-double-digit revenue growth, and this can be somewhere around 15% in that range.', 'call'],
  ['Chintan Shah, CFO', 'Out of the abundant caution, we have said that we will be having a minimum EBITDA margin percentage what we achieved in FY \'26.', 'call'],
  ['Chintan Shah, CFO', 'There were some orders in the exports, which we were trying to execute and complete in Q1, but because of the softness that we had it, we could do it in Q2.', 'call'],
  ['Chintan Shah, CFO', 'CP business, as you know, which is about 50% of our total revenue. Where the back-to-back pricing doesn\'t happen.', 'call'],
  ['Kaushik Patel, Business Head, MHE', 'We will maintain our margin throughout the year that is in the range of 22% to 24%.', 'call'],
  ['Prayasvin Patel, Chairman & MD', 'We have manufactured goods lying with us. Some of them are yet to be delivered to our customers.', 'call'],
  ['Dipak Dalwadi, Business Head, Gear (on the P-17 Bravo naval gearbox orders)', 'Beginning of the financial year \'29, Q1, we are expecting the orders to be awarded.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; frozen model for the drivers), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const yrs = ['FY26', 'FY27E', 'FY28E', 'FY29E'], BLo = FZ.research.assumptions.businessLines, BLn = AS.businessLines;
const grow = (B, k) => [1, 2, 3].map(i => r1((B[yrs[i]][k] / B[yrs[i - 1]][k] - 1) * 100));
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
    ['Gear revenue growth (%)', grow(BLo, 'gear'), grow(BLn, 'gear')],
    ['MHE revenue growth (%)', grow(BLo, 'mhe'), grow(BLn, 'mhe')],
    ['Depreciation (₹ cr)', OF.dep, F.dep],
    ['Finance cost (₹ cr)', OF.interest, F.interest],
    ['Other income (₹ cr)', OF.otherIncome, F.otherIncome],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const epsChg = ne.map((v, i) => r1((v / oe[i] - 1) * 100)), alt23 = Math.round(25.5 * pe.metric / 5) * 5;
const rating = UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'ELECON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-14', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Gear pricing and late export orders lift the margin to 23%; lease costs take it back below EBITDA. Target ₹470, HOLD retained',
  verdict: `Revenue in line, EBITDA ${r1((act.ebitda / est.ebitda - 1) * 100)}% and PAT ${r1((act.pat / est.pat - 1) * 100)}% above our path. We raise FY27E EPS ${epsChg[0]}% but trim FY28-29E by ${Math.abs(epsChg[1])}-${Math.abs(epsChg[2])}% as depreciation and lease interest rise; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). After a 20% rise in three sessions the stock, at ₹${PX.toFixed(2)}, is ${Math.abs(r1(UP))}% above our target: HOLD, close to the SELL line.`,
  takeaways: [
    `Revenue ₹${Math.round(act.rev)} cr (+${g(act.rev, q2fy26.rev)}% YoY, +${g(act.rev, q1.rev)}% QoQ), in line with our ₹${n0(est.rev)} cr: gear ₹${act.gear} cr (+10.6%), material handling ₹${act.mhe} cr (+10.4%) as two delayed power-sector orders got their clearances. Overseas revenue (+30.6%, 27% of H1) did the growing; domestic rose ~${Math.round(g(dom.q2, dom.ly))}%.`,
    `EBITDA ₹${act.ebitda} cr, margin ${act.m}% (our ${r1(est.m)}%; Q1 ${q1.m.toFixed(1)}%) on a 46.1% gross margin: gear price increases and export orders that slipped from Q1. Gear EBIT margin 22.1% (19.2%); MHE 20.2% (25.7%). PAT ₹${r1(act.pat)} cr (+9.8% YoY), ${Math.round((act.pat / est.pat - 1) * 100)}% above our path. No consensus was published.`,
    `Orders ₹${act.orders} cr (+${g(act.orders, q2fy26.orders)}%): gear ₹${gi.q2} cr (flat), MHE ₹${mi.q2} cr (+32.5%); open orders ₹${n0(act.book)} cr (+33%). Management now expects ~15% growth in H2 and at least FY26's margin. Receivables fell to ₹602 cr (~${dd(debt.sep26)} days vs ${dd(debt.mar26)} at March) but are above a year ago (${dd(debt.sep25)} days).`,
    `What changed: FY27E EBITDA +${g(F.ebitda[0], old.ebitda[0])}% (margin ${r1(F.ebitda[0] / F.sales[0] * 100)}%, was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), but new leases raise depreciation and finance cost, so FY28-29E EPS dip ~0.5%. The 22.5x Sep-28E P/E is unchanged; the target falls 1%. The share price already moved more than the earnings.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was "the order book is there, the conversion is not", with a margin recovery that stops short of FY24-25. Q2 improved conversion (revenue +${g(act.rev, q1.rev)}% QoQ, MHE clearances through) and beat us on margin. But part of the margin is timing: the CFO says export orders meant for Q1 were bunched into Q2, and Q1 gear EBIT was only ${r1((182 - 108) / q1.gear * 100)}%. H1 (EBITDA margin 22.2%, gear EBIT 20.2%) is the better guide. Domestic demand was soft (monsoon, steel-price swings; customers holding finished goods), and gear order intake was flat at ₹493 cr; overseas is the growth engine, with orders +34% to ₹230 cr and an overseas book of ₹326 cr. Management does not split exports from the Benzlers and Radicon subsidiaries ("we do not differentiate"), so we cannot yet say whether the units that took FY26's ₹102 cr goodwill write-off are recovering.`,
    `Estimates: we take H2 revenue +12.7% (gear +13%, MHE +12%), a little below the ~15% guidance, because gear intake stalled and the domestic slowdown is not over: FY27E ₹${n0(F.sales[0])} cr (+${r1(AS.revenueGrowth[0])}%; was ₹${n0(old.sales[0])} cr). H2 EBITDA margin 22.0% gives FY27E ${r1(F.ebitda[0] / F.sales[0] * 100)}% (was ${r1(old.ebitda[0] / old.sales[0] * 100)}%), and we add 40 / 30 bp in FY28-29E (${r1(F.ebitda[1] / F.sales[1] * 100)}% / ${r1(F.ebitda[2] / F.sales[2] * 100)}%), still below FY24-25's 24.5%. Below EBITDA the picture is less good: right-of-use assets rose from ₹295 cr to ₹385 cr in six months, so depreciation (₹${n0(F.dep[0])} cr FY27E, was ₹${n0(OF.dep[0])} cr) and finance cost (₹${n0(F.interest[0])} cr, was ₹${n0(OF.interest[0])} cr) rise; leased assets also flatter EBITDA, because rent no longer sits in operating costs. Net: EPS ${epsChg[0] > 0 ? '+' : ''}${epsChg[0]}% / ${epsChg[1]}% / ${epsChg[2]}% for FY27-29E; Sep-28E EPS ₹${r1(pe.metric)} (was ₹21.1).`,
    `Receivables, the item the initiation told readers to watch: ₹602 cr at Sep-2026, ~${dd(debt.sep26)} days of trailing revenue, against ${dd(debt.mar26)} at Mar-2026 and ${dd(debt.sep25)} at Sep-2025. March is always high (Q4 is the biggest billing quarter), so the like-for-like reading is 11 days worse than a year ago; inventory is also up 36% YoY (₹371 cr) on goods awaiting dispatch. Cash generation was still good (H1 operating cash flow ₹242 cr; net cash ~₹700 cr). If the H2 dispatches happen as management expects, both should ease; we keep working capital at FY26's level in the model.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['P/E since Apr-2023 (flagged sensitivity)', `25.5x Sep-28E EPS (27.6x × 0.922, the same-window peer move)`, alt23],
    ],
    text: `We keep the method and the multiple (22.5x P/E on Sep-28E EPS: Elecon's 23.4x forward-P/E median since Apr-2021 on EPS before one-offs, adjusted for the industrial-machinery peers' five-year move, as at initiation) and roll nothing forward: two weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(UP))}% below the 15-Oct-2026 close of ₹${PX.toFixed(2)}. The stock rose from ₹409 on 12-Oct to ₹487 on results day (+10.8% on 14-Oct) and ₹493 on 15-Oct. The regime-break flag from the initiation no longer changes the call: on the post-Apr-2023 window the target would be ~₹${n0(alt23)} (+${r1((alt23 / PX - 1) * 100)}%), also a HOLD.`,
    scen: [['Bear', SC.bear.tp, '10x (the FY22-23 multiple): domestic capex stalls, steel squeezes the catalogue business, MHE margin stays ~20%'], ['Base', V.tp, '22.5x Sep-28E'], ['Bull', SC.bull.tp, '32x: the order book converts fast, exports keep +30%, margin back to 24-25%; P-17 Bravo naval order (now expected in Q1FY29)']],
  },
  risks: [
    'Upside risk to our HOLD: the market keeps paying the post-2023 multiple (25-35x) while exports grow 30% and the gear margin holds 22%.',
    'Domestic demand: gear order intake was flat in Q2; if the post-Diwali pick-up management expects does not come, H2 growth falls short of ~15%.',
    'Margins: Q2 was helped by bunched export orders; catalogue products (~50% of revenue) reprice monthly, so steel-price spikes hurt first.',
    'Material handling: execution depends on customer clearances; EBIT margin (20.2%) is below the 22-24% guidance; projects are lumpy.',
    'Working capital: receivables and inventory are above last year; overseas acquisitions (management is looking in the US and Europe) add integration risk after the FY26 goodwill write-off.',
  ],
  estimates,
  asOfNote: 'Written with information public by the end of 15-Oct-2026: the 14-Oct-2026 results and investor presentation (filed during market hours), the earnings call held on the evening of 15-Oct-2026 (after the close), results-day news, and the 15-Oct closing price (BSE bhavcopy; same as Screener.in\'s daily series). No pre-results consensus and no post-results broker note dated by 15-Oct were found.',
  keyFinNote: 'FY26 EPS of ₹15.2 includes a ₹25 cr arbitration award (plus ₹10 cr in other income), an ₹80 cr after-tax gain on the Eimco Elecon stake and a ₹102 cr goodwill write-off on Benzlers-Radicon (₹15.0 before them); estimates carry no one-offs.',
  sources: [...Object.values(SRC), { t: 'Univest, Elecon Q2FY27 results preview (updated 10-Sep-2026): no published analyst estimate', url: 'https://univest.in/blogs/elecon-engineering-q2-results-fy27-preview-date-expectations' }],
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`ELECON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.join(' / ')}`);
