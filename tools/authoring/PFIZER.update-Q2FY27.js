// Pfizer Ltd (PFIZER) Q2FY27 results update (dated 4-Nov-2026, the trading day after the 3-Nov-2026 board meeting, which
// approved the results between 12:00 and 2:00 pm). Writes data/raw/PFIZER/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/PFIZER.json; the old estimates are the
// initiation's (history.json); the initiation's FY27E other income, depreciation and finance cost come from the frozen copy.
// Usage: node src/model.js PFIZER && node tools/authoring/PFIZER.update-Q2FY27.js && node src/model.js PFIZER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'PFIZER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'PFIZER.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'PFIZER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`PFIZER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
// 4-Nov-2026 NSE close (Screener.in daily series; BSE bhavcopy ₹3,832.40). The engine's weekly series stops at 30-Oct
// (₹3,687.80) unless data/market/closes/2026-11-04.json carries PFIZER, so the update uses the actual close either way.
const PX = 3834.7;
if (M.price.lastDate === DATE && Math.abs(M.price.last - PX) > 0.01) throw new Error(`engine close ${M.price.last} differs from ${PX}`);
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the close on 4-Nov-2026). Pfizer Ltd holds no earnings call and issues no presentation.
const SRC = {
  bse: { t: 'Pfizer Ltd, Outcome of Board Meeting: unaudited results for the quarter and half year ended 30-Sep-2026, with balance sheet, cash flow and notes (BSE/NSE filing, 3-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=363ecbe8-8dd2-4c89-b5c3-32feef6b29bf.pdf' },
  ao: { t: 'Angel One, 3-Nov-2026 16:37 IST (results and the 3-Nov close: ₹3,821.60, +5.03%)', url: 'https://www.angelone.in/news/stocks/pfizer-share-price-gains-over-5-after-q2-fy27-earnings-results-total-income-up-13-2-yoy' },
  pfe: { t: 'Pfizer Inc, third-quarter 2026 results release, 3-Nov-2026 (via BioSpace)', url: 'https://biospace.com/press-releases/pfizer-reports-strong-third-quarter-2026-results-and-raises-2026-guidance' },
  scr: { t: 'Screener.in quarterly results (standalone) and daily price series (4-Nov-2026 close ₹3,834.70); BSE bhavcopy 3/4-Nov-2026', url: 'https://www.screener.in/company/PFIZER/' },
};

// GAM's implied Q2 estimate = the initiation's stated path, quarter by quarter (assumptions businessLines and _marginWhy):
// products excluding Minipress XL +9.5% YoY, Minipress XL at its FY26 run-rate (₹167 cr a year, our estimate) for the 68
// days to 6-Sep, services income flat (₹142.16 cr a year). The same build reproduces Q1FY27 revenue (₹653.0 cr vs ₹653.17 cr
// reported). EBITDA margin = what the rest of FY27E needed after Q1: (975 - 247.6) / (2,636 - 653.2) = 36.7%; other income,
// depreciation and finance cost = (FY27E - Q1) / 3; tax 26%.
const BL = FZ.research.assumptions.businessLines, mpDay = BL.base.minipress / 365, svcQ = BL.base.services / 4;
const q2fy26 = { rev: 642.34, cogs: 70.00 + 221.27 - 63.32, emp: 94.67, oth: 89.79, oi: 41.85, dep: 14.28, int: 2.13, pbt: 255.37, pat: 189.02, eps: 41.32 };
const q1 = { rev: 653.17, cogs: 105.02 + 182.89 - 47.80, emp: 82.08, oth: 83.42, oi: 44.84, dep: 14.26, int: 1.46, pbt: 276.68, pat: 204.47, eps: 44.69 };
const act = { rev: 726.86, cogs: 56.51 + 206.28 + 34.48, emp: 91.43, oth: 76.96, oi: 47.33, dep: 14.41, int: 3.35, pbt: 290.77, exc: 132.06, pbtRep: 422.83, pat: 313.25, eps: 68.47, epsEx: 47.09 };
for (const o of [q2fy26, q1, act]) o.ebitda = o.rev - o.cogs - o.emp - o.oth;
act.patEx = act.epsEx * 4.575; // 4.575 cr shares (paid-up ₹45.75 cr, ₹10 each): EPS before exceptional items ₹47.09 (company)
const prodQ2fy26 = q2fy26.rev - mpDay * 92 - svcQ, prodQ2 = act.rev - mpDay * 68 - svcQ;
const prodH1fy26 = 1245.39 - mpDay * 183 - 2 * svcQ, prodH1 = 1380.03 - mpDay * 159 - 2 * svcQ;
const est = { rev: prodQ2fy26 * (1 + BL.growth.products[0] / 100) + mpDay * 68 + svcQ };
est.mg = (init.estimates.ebitda[0] - q1.ebitda) / (init.estimates.sales[0] - q1.rev);
est.ebitda = est.rev * est.mg;
const FF = FZ.forecast.F;
est.oi = (FF.otherIncome[0] - q1.oi) / 3; est.dep = (FF.dep[0] - q1.dep) / 3; est.int = (FF.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.74; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100, gm = o => (1 - o.cogs / o.rev) * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: est.mg * 100, c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: q2fy26.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT before exceptional (₹ cr)', a: act.patEx, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'EPS before exceptional ₹47.09 × 4.575 cr shares' },
    { k: 'PAT reported (₹ cr)', a: act.pat, e: null, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0', note: 'Incl. the ₹132 cr Minipress XL lump sum' },
    { k: 'EPS before exceptional (₹)', a: act.epsEx, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Standalone (Pfizer Ltd has no subsidiaries); EBITDA is before other income. GAM est. = the initiation's path for the quarter: products excluding Minipress XL +9.5% YoY, Minipress XL at ₹167 cr a year for the 68 days to 6-Sep, services flat (revenue ₹${n0(est.rev)} cr), EBITDA margin ${r1(est.mg * 100)}% (what the rest of FY27E needed after Q1), other income, depreciation and finance cost at a third of FY27E less Q1, tax 26%; the lump sum was a memo item, outside our PAT. Reported PAT ₹313 cr includes the ₹132.06 cr exceptional gain (net of related expenses). No pre-results consensus was found (three brokers cover the stock).`,
  src: [SRC.bse, SRC.ao, SRC.scr],
};

// Operating metrics. One reported segment and no brand data; the two tables carry the P&L lines and the half-year view
// with our own split of revenue (Minipress XL at ₹167 cr a year and services flat are GAM estimates, as in the initiation).
const prodQ1 = q1.rev - mpDay * 91 - svcQ, H1E = { now: 1380.03 - 537.38 - 173.51 - 160.38, then: 1245.39 - 439.18 - 190.49 - 175.77 };
const ops = {
  verticalsHead: 'Q2FY27 P&L lines', geosHead: 'Half-year and our revenue split (GAM est.)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    ['Revenue from operations', pc(act.rev, q1.rev), pc(act.rev, q2fy26.rev)],
    ['Materials and traded goods', pc(act.cogs, q1.cogs), pc(act.cogs, q2fy26.cogs)],
    ['Employee cost', pc(act.emp, q1.emp), pc(act.emp, q2fy26.emp)],
    ['Other expenses', pc(act.oth, q1.oth), pc(act.oth, q2fy26.oth)],
    ['EBITDA', pc(act.ebitda, q1.ebitda), pc(act.ebitda, q2fy26.ebitda)],
    ['Other income', pc(act.oi, q1.oi), pc(act.oi, q2fy26.oi)],
    ['PBT before exceptional', pc(act.pbt, q1.pbt), pc(act.pbt, q2fy26.pbt)],
    ['PAT before exceptional', pc(act.patEx, q1.pat), pc(act.patEx, q2fy26.pat)],
  ],
  geos: [
    ['Revenue, H1FY27 (₹1,380 cr)', null, pc(1380.03, 1245.39)],
    [`EBITDA, H1FY27 (₹${n0(H1E.now)} cr)`, null, pc(H1E.now, H1E.then)],
    ['PAT before exceptional, H1FY27 (₹420 cr)', null, pc(91.80, 83.23)],
    ['Products excl. Minipress XL, Q2 (GAM est.)', pc(prodQ2, prodQ1), pc(prodQ2, prodQ2fy26)],
    ['Products excl. Minipress XL, H1 (GAM est.)', null, pc(prodH1, prodH1fy26)],
    ['Minipress XL, Q2: 68 days to 6-Sep (GAM est.)', pc(68, 91), pc(68, 92)],
  ],
  kpis: [
    ['Gross margin (%)', r1(gm(act)).toFixed(1), r1(gm(q1)).toFixed(1), `${r1(gm(q2fy26))}% in Q2FY26: (${Math.round((gm(q2fy26) - gm(act)) * 100)}) bp YoY on imported mix and the loss of Minipress XL`],
    ['Materials and traded goods (% of revenue)', r1(act.cogs / act.rev * 100).toFixed(1), r1(q1.cogs / q1.rev * 100).toFixed(1), `+${pc(act.cogs, q2fy26.cogs)}% YoY on +${pc(act.rev, q2fy26.rev)}% revenue; traded-goods purchases ₹206 cr`],
    ['Employee cost (% of revenue)', r1(act.emp / act.rev * 100).toFixed(1), r1(q1.emp / q1.rev * 100).toFixed(1), `${(q2fy26.emp / q2fy26.rev * 100).toFixed(1)}% in Q2FY26; field force for the Cipla brands separated in FY26`],
    ['Other expenses (% of revenue)', r1(act.oth / act.rev * 100).toFixed(1), r1(q1.oth / q1.rev * 100).toFixed(1), `${(q2fy26.oth / q2fy26.rev * 100).toFixed(1)}% in Q2FY26`],
    ['EBITDA margin (%)', r1(mg(act)).toFixed(1), r1(mg(q1)).toFixed(1), `H1 ${r1(H1E.now / 1380.03 * 100)}%; +${Math.round((mg(act) - mg(q2fy26)) * 100)} bp YoY`],
    ['Exceptional gain (₹ cr)', '132.1', '–', 'Minipress XL lump sum from Pfizer Inc, net of related expenses (initiation memo: ~₹131 cr)'],
    ['Effective tax rate (%)', r1((act.pbtRep - act.pat) / act.pbtRep * 100).toFixed(1), r1((q1.pbt - q1.pat) / q1.pbt * 100).toFixed(1), 'We model 26%'],
    ['Cash and bank (₹ cr)', '3,170', '3,111 (Mar-26)', 'After the ₹341 cr FY26 dividend paid in Aug-2026; other current financial assets up ₹136 cr (the lump sum, it appears)'],
    ['Lease liabilities (₹ cr)', '194', '68 (Mar-26)', 'A new building lease of ~₹130 cr; property, plant and equipment ₹267 cr (₹136 cr)'],
    ['Operating cash flow, H1 (₹ cr)', '359', '599 (H1FY26)', 'H1FY26 had a ₹164 cr tax refund; this H1 paid ₹164 cr of tax'],
    ['Share price (₹)', '3,834.70', '3,821.60', 'Close 4-Nov vs 3-Nov: +0.3%; +5.0% on 3-Nov, when the results came out at 2 pm'],
  ],
  src: [SRC.bse, SRC.scr],
};

const quotes = [
  ['Pfizer Ltd, note 4 to the Q2FY27 results', 'Consequent to a decision by Pfizer Inc. USA to discontinue the manufacture of Minipress XL, the Company discontinued the marketing, distribution and sale of Minipress XL with effect from September 7, 2026.', 'bse'],
  ['Pfizer Ltd, note 4 to the Q2FY27 results', 'The value of the lumpsum payment is non-recurring in nature and accordingly, an amount of ₹132.06 crore, net of related expenses have been disclosed as Exceptional item.', 'bse'],
  ['Pfizer Ltd, note 6 to the Q2FY27 results', 'The Company has only one segment which is \'Pharmaceuticals\'. [No call, guidance or brand data accompanied the results.]', 'bse'],
  ['Pfizer Inc (parent), Q3 2026 results: Eliquis', 'Driven primarily by higher net price in the U.S. ... partially offset by declines due to generic entry and price erosion in certain international markets.', 'pfe'],
  ['Pfizer Inc (parent), Q3 2026 results: Prevnar family', 'Lower demand in the pediatric indication in certain international markets.', 'pfe'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const OA = FZ.research.assumptions, old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Products excl. Minipress XL growth (%)', OA.businessLines.growth.products, A.businessLines.growth.products],
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), A.revenueGrowth.map(r1)],
    ['EBITDA margin (%)', OA.ebitdaMargin, A.ebitdaMargin],
    ['Treasury yield on opening net cash (%)', OA.treasuryYield, A.treasuryYield],
    ['Finance cost (₹ cr)', OA.interest, A.interest],
    ['Capex incl. new leases (₹ cr)', OA.capex, A.capex],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%';
const epsCh = F.years.map((_, i) => r1((ne[i] / oe[i] - 1) * 100)), bpCut = Math.round((est.mg * 100 - mg(act)) * 100);
const out = {
  symbol: 'PFIZER', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: PX, priceDate: DATE,
  rating: upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Launches outrun the Minipress XL exit, but gross margin slips 540 bp; estimates trimmed ~1%, BUY retained',
  verdict: `Revenue ${pc(act.rev, est.rev)}% and PAT before the one-off ${pc(act.patEx, est.pat)}% above our path, with the EBITDA margin ${bpCut} bp short of it. We trim FY27-29E EPS by ${Math.abs(Math.max(...epsCh))}-${Math.abs(Math.min(...epsCh))}% (lower margin, a new lease) and the target by ${Math.abs(r1((V.tp / prev.tp - 1) * 100))}% to ₹${n0(V.tp)}; at ₹${n0(PX)} the stock offers ${Math.round(upside)}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr, +${pc(act.rev, q2fy26.rev)}% YoY and +${pc(act.rev, q1.rev)}% QoQ, ${pc(act.rev, est.rev)}% above our ₹${n0(est.rev)} cr, in a quarter with Minipress XL for only 68 days. On our Minipress estimate, the rest of the products grew ~${Math.round(pc(prodQ2, prodQ2fy26))}% YoY (H1 ~${Math.round(pc(prodH1, prodH1fy26))}%) against the 9.5% we model, even with the four Cipla brands now billed at supply prices. Pfizer gives no brand split and holds no call, so the launches behind it are not named.`,
    `EBITDA ₹${n0(act.ebitda)} cr (+${pc(act.ebitda, q2fy26.ebitda)}% YoY), margin ${r1(mg(act))}% (flat YoY, −${Math.round((mg(q1) - mg(act)) * 100)} bp QoQ; our path ${r1(est.mg * 100)}%). Gross margin fell to ${r1(gm(act))}% (${r1(gm(q2fy26))}% a year ago): materials and traded goods rose ${Math.round(pc(act.cogs, q2fy26.cogs))}% as imported products (Prevenar 20, Eliquis, hospital anti-infectives) grew and locally made Minipress XL left. Staff (−3.4%) and other expenses (−14.3%) fell after the Cipla field-force separation, which held the margin.`,
    `PAT before exceptional ₹${n0(act.patEx)} cr (+${pc(act.patEx, q2fy26.pat)}% YoY), ${pc(act.patEx, est.pat)}% above our ₹${n0(est.pat)} cr. Reported PAT ₹${n0(act.pat)} cr (+${pc(act.pat, q2fy26.pat)}%) includes the ₹132.06 cr Minipress XL payment from Pfizer Inc, in line with the ~US$13.9 mn (₹131 cr) flagged at initiation and kept out of our EPS. Cash and bank ₹3,170 cr; the payment appears to be a receivable at 30-Sep.`,
    `What changed: FY27E revenue +${pc(F.sales[0], old.sales[0])}% (products +11.5%, was +9.5%), EBITDA margin −80 bp to 36.2% and −50 bp to 36.0% from FY28E; a new ~₹130 cr building lease raises finance cost and lowers net cash. EPS ${epsCh.map(sg).join(' / ')} for FY27-29E. The 34x Sep-28E P/E is unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'At initiation the thesis was that launches (Eliquis, Prevenar 20, the hospital anti-infectives Meronem, Zavicefta and Emblaveo, Nurtec) would carry the products business at ~9% a year while old brands shrink, that the Cipla field-force cut would hold the EBITDA margin near 36-37%, and that the parent\'s choices are the main risk (Minipress XL had just been withdrawn). Q2 supports the first two: on our Minipress estimate the rest of the portfolio grew ~17% YoY, and costs below gross profit fell 9% YoY. The price is a lower gross margin, because imported products earn less per rupee of sales than the locally made brands they replace. The Minipress payment came in as expected (₹132 cr) and, as at initiation, sits outside the earnings we value.',
    `Revenue: H1FY27 is ₹1,380 cr (+10.8%); products excluding Minipress XL ~+13% on our estimate. H2 has no Minipress at all (~₹83 cr in H2FY26), so with products +9.7% YoY in H2 we get FY27E revenue of ₹${n0(F.sales[0])} cr (+${r1(A.revenueGrowth[0])}%; products +11.5%, was +9.5%) and FY28-29E growth of ${r1(A.revenueGrowth[1])}% / ${r1(A.revenueGrowth[2])}% (products +9% on the higher base). One caution: with no brand split and no call, we cannot rule out that part of Q2 came from the trade stocking Minipress XL before 7-Sep or from vaccine timing; the next quarter will show whether the launches hold the run-rate.`,
    `Margins and below the line: the Q2 EBITDA margin (${r1(mg(act))}%; H1 ${r1(H1E.now / 1380.03 * 100)}%) was ${bpCut} bp below the path to our 37.0% FY27E. With no Minipress in H2 and the gross margin at 59%, we now model 36.2% for FY27E (H2 ~35.5%) and 36.0% for FY28-29E (was 36.5%); further cost savings are the upside. The balance sheet shows a new building lease (lease liabilities ₹194 cr against ₹68 cr in March): finance cost rises to ₹12-13 cr a year (was ₹7 cr) and the liability lowers net cash. Treasury income ran at 6.0% of opening net cash in H1, so the FY27E yield goes to 5.8% (was 5.5%). Net: EPS ${epsCh.map(sg).join(' / ')} for FY27-29E.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x trailing EBITDA at Sep-27, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: 34x Sep-28E EPS, derived at initiation from Pfizer's 31.5x median one-year-forward P/E since Apr-2021 on EPS before one-offs, times the pharma sector factor of 1.082. Five weeks on, we roll nothing forward: only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(upside)}% above the 4-Nov-2026 close of ₹3,834.70; the stock is 1% below its initiation price (₹${n0(prev.price)}) after rising 5.0% on results day. The initiation's flags stand: the target is above every broker (median ₹5,815 at initiation), and on the post-Apr-2023 window (30.5x after the sector factor) the value is ₹${n0(Math.round(30.5 * pe.metric / 10) * 10)}, still a BUY. The DCF (₹${n0(dcf.value)}) sits well below the P/E value.`,
    scen: [['Bear', SC.bear.tp, '30x: legacy brands keep shrinking, the parent moves more products out, launches stay small'], ['Base', V.tp, '34x Sep-28E'], ['Bull', SC.bull.tp, '38.5x: launches keep double-digit growth, more launches routed to the listed company, costs hold']],
  },
  risks: [
    'The parent: Pfizer Inc has twice moved established brands out (Upjohn, Minipress XL) and paid little for them; more could follow.',
    'Gross margin: imported launches earn less per rupee of sales; if it stays near 59%, a 36% EBITDA margin needs further cost cuts.',
    'Unverified growth: no call and no brand split, so Q2 may include one-offs (final Minipress XL stocking, vaccine timing).',
    'Price control (NLEM/DPCO) and generics; the parent cites generic entry and price erosion for Eliquis in certain international markets.',
    'Valuation: the target is above every broker and rests on the pre-2023 multiple history; the post-Apr-2023 window gives a lower value.',
  ],
  estimates,
  keyFinNote: 'Standalone (no subsidiaries). Reported EPS: FY25 includes the Thane land gain (₹136.5 before one-offs) and FY26 the ₹49 cr separation charge (₹165.9 before it).',
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 unaudited results, balance sheet, cash flow and notes filed with BSE/NSE, results-day reports, Pfizer Inc\'s 3-Nov-2026 third-quarter release, and the 4-Nov closing price (Screener.in daily series; BSE bhavcopy). Pfizer Ltd held no earnings call and issued no presentation; broker notes dated after 4-Nov are not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`PFIZER Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${Math.round(act.ebitda)}/${Math.round(act.patEx)}; EPS chg ${epsCh.join('/')}`);
