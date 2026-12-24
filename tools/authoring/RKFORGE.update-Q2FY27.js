// Ramkrishna Forgings Q2FY27 results update, dated 2-Nov-2026: the trading day after the results of Friday 30-Oct-2026
// (board meeting and investor presentation on 30-Oct; earnings call at 18:00 IST the same day). Writes
// data/raw/RKFORGE/research/updates/Q2FY27.json, read by public/update.html. New estimates/target come from
// data/models/RKFORGE.json; old estimates from history.json (initiation) and the frozen initiation model
// (public/frozen/RKFORGE.json). Usage: node src/model.js RKFORGE && node tools/authoring/RKFORGE.update-Q2FY27.js && node src/model.js RKFORGE
// Does NOT touch initiation.json (tools/authoring/RKFORGE.js is guarded once the as-of moves).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RKFORGE', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RKFORGE.json'), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RKFORGE.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A0 = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const A1 = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`RKFORGE model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = M0.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
// House price: NSE bhavcopy close (ClsPric) on the update date. Screener's series has no 2-Nov point (last 30-Oct, ₹646.90),
// so the engine's price is the 30-Oct close until the 2-Nov close is added to data/market/closes/2026-11-02.json.
const PX = 696.10, PX_PREV = 646.90;
if (M.price.lastDate === DATE && M.price.last !== PX) throw new Error(`engine close ${M.price.last} on ${DATE} differs from the NSE close ${PX}`);

// Sources (all public by the 2-Nov-2026 close).
const SRC = {
  ppt: { t: 'Ramkrishna Forgings Q2 & H1 FY27 investor presentation, filed with NSE/BSE 30-Oct-2026 (consolidated and standalone P&L, revenue split, export geographies, volumes, utilisation, orders, balance sheet, cash flow)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=1551ff72-da9b-46e6-b75f-d8a4c21662cb.pdf' },
  call: { t: 'Ramkrishna Forgings Q2FY27 earnings call, 30-Oct-2026 18:00 IST (hosted by 360 ONE; audio on the company site; transcript later filed with NSE/BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f90912ca-d202-4b9c-9d9e-5d188d8bf152.pdf' },
  news: { t: 'Autocar Professional, 30-Oct-2026 (exchange filing: consolidated PAT ₹70.59 cr, revenue ₹1,405.42 cr, expense lines; standalone PAT ₹67.73 cr)', url: 'https://www.autocarpro.in/news/ramkrishna-forgings-turns-around-q2-performance-with-rs-7059-crore-profit-135582' },
  nse: { t: 'NSE bhavcopy, 2-Nov-2026 (close ₹696.10) and 30-Oct-2026 (close ₹646.90)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261102_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated) and price series', url: 'https://www.screener.in/company/RKFORGE/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E revenue build less Q1FY27 actuals, on the quarterly path it stated.
// Domestic (standalone): the stated path of ~₹735 / 690 / 760 / 840 cr, so Q2 ₹690 cr. Exports: FY27E (FY26 ₹1,186.55 cr x 1.18) less
// Q1 (₹353.87 cr) spread on the Q2-Q4 FY26 base (₹277.97 / 271 / 319 cr). Other (subsidiaries net of eliminations): FY27E (₹510 cr x 1.30)
// less Q1 on the Q2-Q4 FY26 base (consolidated less standalone domestic and exports: ₹113.1 / 166 / 146 cr). EBITDA margin = the 9M margin
// left after Q1 (FY27E ₹931 cr less Q1 ₹218.4 cr, on FY27E revenue less Q1). Below EBITDA: depreciation = FY27E less Q1 (₹99 cr) over three
// quarters, interest ₹55 cr (the stated ₹57 / 55 / 52 / 50 cr path), other income = FY27E less Q1 (₹3 cr) over three quarters, tax 26%.
// Q1FY27 EBITDA ₹218.4 cr = Q2 ₹256.23 cr / 1.173 (the reported +17.3% QoQ; deck ₹218 cr, margin 17.96% per the call).
const B = A0.build, q1 = { rev: 1217, dom: 735.07, exp: 353.87, ebitda: 218.4, m: 17.96, pbt: 65, pat: 46.88, eps: 2.57 };
q1.oth = q1.rev - q1.dom - q1.exp;
const q2fy26 = { rev: 907.53, dom: 516.42, exp: 277.97, ebitda: 122.5, m: 13.5, pbt: -5, pat: -9.5, eps: -0.52 };
q2fy26.oth = q2fy26.rev - q2fy26.dom - q2fy26.exp;
const act = { rev: 1405.42, dom: 821.57, exp: 424.52, ebitda: 256.23, pbt: 96, pat: 70.59, eps: 3.80 };
act.oth = act.rev - act.dom - act.exp; act.m = act.ebitda / act.rev * 100;
const gExp = (B.base.exp * (1 + B.expGrowth[0] / 100) - q1.exp) / (q2fy26.exp + 271 + 319);
const gOth = (B.base.oth * (1 + B.othGrowth[0] / 100) - q1.oth) / (q2fy26.oth + 166 + 146);
const o = init.estimates, est = { dom: 690, exp: q2fy26.exp * gExp, oth: q2fy26.oth * gOth };
est.rev = est.dom + est.exp + est.oth; est.m = (o.ebitda[0] - q1.ebitda) / (o.sales[0] - q1.rev) * 100; est.ebitda = est.rev * est.m / 100;
est.pbt = est.ebitda - (F0.dep[0] - 99) / 3 - 55 + (F0.otherIncome[0] - 3) / 3; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
const vr = k => r1((act[k] / est[k] - 1) * 100);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Domestic, standalone (₹ cr)', a: act.dom, e: est.dom, c: null, y: q2fy26.dom, q: q1.dom, f: 'n0' },
    { k: 'Exports, standalone (₹ cr)', a: act.exp, e: est.exp, c: null, y: q2fy26.exp, q: q1.exp, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: act.m, e: est.m, c: null, y: q2fy26.m, q: q1.m, f: 'pct', bp: true },
    { k: 'PBT before exceptional items (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E build: domestic ₹690 cr (stated path), exports ₹${n0(est.exp)} cr and subsidiaries ₹${n0(est.oth)} cr (FY27E less Q1 on the Q2-Q4 FY26 base), EBITDA margin ${r1(est.m)}% (the 9M margin left after Q1), interest ₹55 cr, tax 26%. EBITDA on the company basis, before other income and the wheel-JV share (Q2FY26 ₹123 cr, 13.5%). Q2FY26 PAT and EPS after exceptional items. No pre-results consensus was found on public sources by the update date.`,
  src: [SRC.ppt, SRC.news, SRC.scr],
};

// Operating metrics (investor presentation; revenue lines standalone except subsidiaries and the consolidated total).
const ch = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Revenue lines (₹ cr, Q2FY27)', geosHead: 'Volumes (tonnes) and realisation (₹ lakh/tonne)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Domestic, standalone (${n0(act.dom)})`, ch(act.dom, q1.dom), ch(act.dom, q2fy26.dom)],
    [`Exports, standalone (${n0(act.exp)})`, ch(act.exp, q1.exp), ch(act.exp, q2fy26.exp)],
    ['Exports: North America (302)', ch(301.69, 222.25), ch(301.69, 128.74)],
    ['Exports: Europe (121)', ch(120.95, 128.41), ch(120.95, 146.96)],
    [`Subsidiaries and other, net (${n0(act.oth)})`, ch(act.oth, q1.oth), ch(act.oth, q2fy26.oth)],
    [`Consolidated revenue (${n0(act.rev)})`, ch(act.rev, q1.rev), ch(act.rev, q2fy26.rev)],
  ],
  geos: [
    ['Forgings, total (53,104 t)', ch(53104, 47012), ch(53104, 39409)],
    ['Forgings, domestic (37,048 t)', ch(37048, 32382), ch(37048, 26763)],
    ['Forgings, exports (16,056 t)', ch(16056, 14630), ch(16056, 12646)],
    ['Castings (11,583 t)', ch(11583, 8593), ch(11583, 5113)],
    ['Export realisation (2.52)', ch(2.52, 2.42), ch(2.52, 2.19)],
    ['Domestic realisation (2.08)', ch(2.08, 2.13), ch(2.08, 1.78)],
  ],
  kpis: [
    ['Capacity utilisation (%)', '72', '68', 'Q2FY26 62%. Press 61%, forgings 69%, casting 88%, ring rolling 145% of 3,95,800 t installed'],
    ['New orders (₹ cr)', '673', '–', 'Four-year programme life; castings ₹447 cr incl. ₹272 cr for a North American PV customer (new; supplies in 6-9 months); CV 304, LV 272, farm 90, EV 7'],
    ['Gross margin, H1 (%)', '53.4', '49.0 (FY26)', 'Management expects to sustain it as utilisation rises'],
    ['Unrecovered freight / steel carry (₹ cr)', '8-9 / 6-7', '–', 'About 1 pp of margin: export contracts follow local US and European steel prices, not India\'s'],
    ['Gross borrowings excl. leases (₹ cr)', '2,193', '2,335 (Mar-26)', 'Debt down ₹126 cr in H1 (CFO); target ~₹1,500 cr net, ₹1,670-1,700 cr gross by Mar-27'],
    ['Capex (₹ cr)', '~390 (H1)', '–', 'Plus ₹40 cr into the wheel JV; FY27 now ~₹550 cr for the group (was ₹350 cr) and ₹15-20 cr more into the JV'],
    ['Operating cash flow, H1 (₹ cr)', '482', '840 (FY26)', 'Investing outflow ₹448 cr; net working capital up ~₹140 cr, days flat (CFO)'],
    ['Wheel JV (51%)', 'Trials', '–', '300 wheels under railway inspection; 2,000-3,000 in December, 4,000-5,000 a month in Q4; 20,000-25,000 in FY27'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Naresh Jalan, Managing Director', 'I think we are looking at a strong year this year. And I think H1 has really gone well for us, and we believe H2 is going to be even better.', 'call'],
  ['Naresh Jalan, Managing Director', 'I think we are slowly getting there, but I don\'t think it is going to happen in next quarter or the quarter after that. But every quarter, I think you will see an expansion in margin.', 'call'],
  ['Naresh Jalan, Managing Director', 'Now we are also spending in the casting business where margins are lower as compared to the forging business. Thus at consolidated level the margins may remain little muted.', 'call'],
  ['Lalit Khetan, CFO', 'And the impact on this quarter on the shipping cost is around Rs. 8 crores to Rs. 9 crores to the company, net impact.', 'call'],
  ['Naresh Jalan, Managing Director', 'And I think we should be ending this year close to around Rs. 550 crores throughout our entire group.', 'call'],
  ['Naresh Jalan, Managing Director', 'Whole fiscal year, we are looking at around 20,000, 25,000 wheels in this year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from versions/), new = this build. EPS on the model share count.
const oe = o.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: o.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: o.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: A0.ebitdaMargin, neu: F.ebitdaMargin, f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: o.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['Domestic growth, standalone (%)', A0.build.domGrowth, A1.build.domGrowth],
    ['Export growth, standalone (%)', A0.build.expGrowth, A1.build.expGrowth],
    ['Subsidiaries and other growth (%)', A0.build.othGrowth, A1.build.othGrowth],
    ['Capex incl. wheel JV (₹ cr)', A0.capex, A1.capex],
    ['Interest (₹ cr)', A0.interest, A1.interest],
    ['Other income incl. JV share (₹ cr)', A0.otherIncome, A1.otherIncome],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const upside = (V.tp / PX - 1) * 100, rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const sepEps = pe.metric, pxPe = r1(PX / sepEps), dn = Math.abs(Math.round(upside));
const epsCh = ne.map((x, i) => ch(x, oe[i])), lo = Math.round(Math.min(...epsCh)), hi = Math.round(Math.max(...epsCh));
const out = {
  symbol: 'RKFORGE', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Revenue +55% on a North American rebound and strong trucks; margin on our path. EPS up ${lo}-${hi}%, SELL retained`,
  verdict: `A large revenue beat (${vr('rev')}% above our path) with the margin in line (${r1(act.m)}% vs our ${r1(est.m)}%); fixed costs turned it into a PAT ${vr('pat')}% above our estimate. We raise FY27-29E EPS by ${lo}-${hi}% and the target by ${ch(V.tp, prev.tp)}% to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(PX)} the stock trades on ${pxPe}x our Sep-28E EPS against the ${pe.mult}x we pay: ${dn}% downside, SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${ch(act.rev, q2fy26.rev)}% YoY, +${ch(act.rev, q1.rev)}% QoQ), ${vr('rev')}% above our path (₹${n0(est.rev)} cr). Standalone domestic +${ch(act.dom, q2fy26.dom)}% to ₹${n0(act.dom)} cr (we had ₹690 cr) as CV sales rose ~29% in the quarter; exports +${ch(act.exp, q2fy26.exp)}% to ₹${n0(act.exp)} cr as North America more than doubled (₹302 cr) after last year's tariff slump, while Europe fell 18%. Forging volume +34.8%, castings 2.3x; utilisation 72% (Q1 68%).`,
    `EBITDA ₹${n0(act.ebitda)} cr (2.1x YoY), margin ${r1(act.m)}%: +27 bp QoQ and +${Math.round((act.m - q2fy26.m) * 100)} bp YoY, ${Math.round((est.m - act.m) * 100)} bp short of our path after ₹8-9 cr of unrecovered freight and ₹6-7 cr of steel-price carry on exports. With depreciation and interest largely fixed, PAT was ₹${act.pat} cr (Q1 ₹${q1.pat} cr; a ₹9.5 cr loss in Q2FY26), ${vr('pat')}% above our ₹${n0(est.pat)} cr; EPS ₹${act.eps.toFixed(2)}.`,
    'Orders ₹673 cr (castings ₹447 cr, incl. ₹272 cr from a new North American PV customer, supplies in 6-9 months). The cash side is weaker: FY27 capex rises to ~₹550 cr (was ₹350 cr) plus the wheel JV, working capital rose ~₹140 cr in H1 and debt fell only ₹126 cr against the ₹500 cr FY27 target. The wheel JV starts in December, at 20,000-25,000 wheels for FY27 (we had 40,000).',
    `What changed: FY27E revenue +${ch(F.sales[0], o.sales[0])}% to ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), margins +10-20 bp, interest and capex higher: EPS +${epsCh[0]}% for FY27E and +${epsCh[1]}% / +${epsCh[2]}% for FY28-29E. Same ${pe.mult}x Sep-28E P/E: target ₹${n0(V.tp)}. The stock rose ${ch(PX, PX_PREV)}% on 2-Nov and trades on ${pxPe}x Sep-28E EPS: SELL.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation case was a recovery in volumes and margins after a weak FY25-26, with the share price already discounting a return to the old 21-22% margins and management's ₹8,000 cr FY29 revenue target. Q2 delivered the volume half faster than we assumed (H1 revenue +36%, utilisation 72%) but not the margin half: ${r1(act.m)}% is on our path, as freight and steel costs on exports and the lower-margin castings offset the operating leverage. H1 gross margin was 53.4% (FY26 49.0%); other expenses, mostly freight, absorbed much of the gain.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%; was +${r1(A0.revenueGrowth[0])}%): domestic +${A1.build.domGrowth[0]}% (was +${A0.build.domGrowth[0]}%), exports +${A1.build.expGrowth[0]}% (was +${A0.build.expGrowth[0]}%), subsidiaries +${A1.build.othGrowth[0]}% (was +${A0.build.othGrowth[0]}%). That needs H2 growth of ~${Math.round((F.sales[0] - 2622) / 2316 * 100 - 100)}% YoY, a little above twice Q2, which management expects ("H2 is going to be even better"). FY28-29E growth rates are unchanged, so revenue rises ${ch(F.sales[1], o.sales[1])}% / ${ch(F.sales[2], o.sales[2])}% on the higher base; FY29E ₹${n0(F.sales[2])} cr is still ~${Math.round((8000 / F.sales[2] - 1) * 100)}% below management's ₹8,000 cr. Utilisation passes 80% in FY28E; the next capacity round, to be set after the full year, is in our numbers only as the ₹450 cr of FY29E capex.`,
    `Margins and below: EBITDA margin ${F.ebitdaMargin.map(x => x.toFixed(1)).join(' / ')}% (was ${A0.ebitdaMargin.map(x => x.toFixed(1)).join(' / ')}%), in step with the guided 30-50 bp a quarter (H2FY27E ~18.7%) but still ~2.5 pp below FY22-24. Capex ₹${A1.capex.join(' / ')} cr including the JV (was ${A0.capex.join(' / ')}); we assume a slower debt cut than the ₹500 cr guided, so interest is ₹${A1.interest.join(' / ')} cr (was ${A0.interest.join(' / ')}). The later wheel JV trims other income to ₹${A1.otherIncome.join(' / ')} cr (was ${A0.otherIncome.join(' / ')}). EPS ₹${ne.map(x => x.toFixed(1)).join(' / ')} (was ${oe.map(x => x.toFixed(1)).join(' / ')}).`,
    `Why still SELL: the quarter raised earnings, not the case for the valuation. At ₹${n0(PX)} the stock trades on ${pxPe}x our Sep-28E EPS of ₹${r1(sepEps)}, about ${r1(pxPe / pe.mult)}x the ${pe.mult}x derived at initiation from Ramkrishna's own forward-P/E history (trough years left out) and the auto-component de-rating. Even our bull case (₹${n0(SC.bull.tp)}, ${pe.mult + 1}x with faster growth and margins) is ${Math.abs(Math.round((SC.bull.tp / PX - 1) * 100))}% below the price. Management guides a 12-15% ROCE for FY27 and calls 20% for FY28 an aspiration: returns that do not support ${Math.round(pxPe)}x earnings for a cyclical forger with rising capex.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x P/E on Sep-28E EPS, from Ramkrishna's own forward-P/E median on EPS before one-offs (trough years left out) and the auto-component peers' de-rating. The quarter changes earnings, not the evidence behind the multiple, and we roll nothing forward a month after initiation. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}, +${ch(V.tp, prev.tp)}%), ${dn}% below the 2-Nov-2026 close of ₹${PX.toFixed(2)} (NSE). The stock rose ${ch(PX, PX_PREV)}% on 2-Nov from ₹${PX_PREV.toFixed(2)} on 30-Oct and is ${Math.abs(ch(PX, prev.price))}% below its 30-Sep price. The street values it on ~27x FY28E P/E (Dalal & Broacha, Jun-2026, cited at initiation).`,
    scen: [['Bear', SC.bear.tp, `${pe.mult - 2.5}x: domestic CV downturn, US tariffs return, new plants half empty; growth ~6 pp a year lower, margin 2.5 pp lower`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${pe.mult + 1}x: exports and castings fill fast, freight and energy ease; growth ~4 pp a year higher, margin +1.2 pp`]],
  },
  risks: [
    'Upside risk to our SELL: exports keep compounding (North American recovery plus new programmes), castings and the wheel JV fill faster and margins pass 20% sooner; or the market keeps paying the street\'s ~27x.',
    'Freight and steel: export contracts pass on only local steel prices, another Indian steel increase is expected in January, and freight (West Asia) stays high.',
    'Capital: capex raised to ~₹600 cr with the JV and working capital up ~₹140 cr in H1; if the ₹500 cr debt cut slips, interest stays above ₹200 cr a year.',
    'Cycle: domestic auto is ~48% of revenue after a strong FY27 base for trucks; US Class 8 demand and tariffs drive exports.',
    'Wheel JV: commercial production from December, losses while it ramps; the board approved ₹56.76 cr more equity for the second phase on 30-Oct.',
  ],
  estimates,
  keyFinNote: 'EPS on 18.56 cr shares after the Sep-2026 warrant conversion. FY25-26 EBITDA on Screener\'s basis (FY26 nets the wheel-JV loss; company basis 15.2%); estimates on the company basis, before the JV share (in other income).',
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results and investor presentation, the earnings call held at 18:00 IST on 30-Oct-2026 (audio on the company site; quotes from the transcript filed with the exchanges later), results-day news and the 2-Nov-2026 closing price (NSE bhavcopy). No pre-results consensus was found on public sources and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RKFORGE Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} (dom ${est.dom} exp ${r1(est.exp)} oth ${r1(est.oth)}) EBITDA ${r1(est.ebitda)} (${r1(est.m)}%) PBT ${r1(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.eps}; EPS chg ${epsCh}`);
