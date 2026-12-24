// Inox Wind Q2FY27 (Jul-Sep 2026) results update, dated 16-Nov-2026: the trading day after the 13-Nov-2026 (Friday) results, filed
// that evening with the earnings presentation; the earnings call was held the same evening. Writes
// data/raw/INOXWIND/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/INOXWIND.json; old estimates are the initiation's (history.json, and the frozen 30-Sep model for business lines).
// Usage: node src/model.js INOXWIND && node tools/authoring/INOXWIND.update-Q2FY27.js && node src/model.js INOXWIND
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'INOXWIND', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'INOXWIND.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'INOXWIND.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`INOXWIND model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const OB = FZ.research.assumptions.businessLines, NB = M.research.assumptions.businessLines;
const OA = FZ.research.assumptions, NA = M.research.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pc = (a, b) => r1((a / b - 1) * 100);
// Price: NSE bhavcopy close (ClsPric) on 16-Nov-2026. The engine's weekly Screener series has no 16-Nov point (13-Nov: ₹64.45).
const PX = 59.5, PXDATE = '2026-11-16';
const upside = (V.tp / PX - 1) * 100;

// Sources (all public by the 16-Nov-2026 close). BSE's announcement service and one news site refused our tool's honest user
// agent, so the results are taken from the filed presentation, the Screener quarterly table and results-day reports.
const SRC = {
  ppt: { t: 'Inox Wind Q2FY27 results presentation (consolidated income statement, balance sheet, order book), filed with NSE/BSE on 13-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=4527a5ee-0ce4-4ba8-9b02-968536da2cbc.pdf' },
  call: { t: 'Inox Wind and Inox Green Q2FY27 earnings call, 13-Nov-2026 evening (transcript filed with NSE/BSE on 18-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5db897c1-330f-4b78-bf7e-89b6957029f3.pdf' },
  bt: { t: 'Business Today, 16-Nov-2026 12:25 IST (JM Financial and MOSL results notes: variance to JM\'s estimates, targets, estimate cuts)', url: 'https://www.businesstoday.in/markets/stocks/story/inox-wind-shares-tumble-11-as-q2-fy27-earnings-disappoint-ceo-resigns-check-targets-567614-2026-11-16' },
  upstox: { t: 'Upstox, 16-Nov-2026 10:48 IST (profit to owners ₹59 cr, EBITDA ₹205 cr, margin 15.14%)', url: 'https://upstox.com/news/market-news/stocks/inox-wind-shares-tank-10-as-q2-results-disappoint-ceo-sanjeev-agarwal-resigns/article-203492/' },
  mercom: { t: 'Mercom India, 16-Nov-2026 (FY27 guidance withdrawn, order book)', url: 'https://mercomindia.com/inox-wind-withdraws-fy-2027-guidance-as-q2-profit-tumbles-43' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income, after ECL; EPS as filed)', url: 'https://www.screener.in/company/INOXWIND/consolidated/' },
  nse: { t: 'NSE equity bhavcopy, 16-Nov-2026 (INOXWIND close ₹59.50)', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261116_F_0000.csv.zip' },
};

// GAM's implied Q2FY27 estimate. The initiation gave FY27E only (no quarterly path), so: FY27E less the reported Q1, with the acquired
// Wind World O&M (₹305 cr) in H2 only, and the rest split over Q2-Q4 on FY26's pattern (Q2FY26 ₹1,119 cr of Q2-Q4FY26 ₹3,570 cr).
// EBITDA at the initiation's rest-of-year margin before Wind World ((₹1,045 - 152 - 305 x 45%) / ₹4,381 cr). Other income: the
// initiation's "H1 ~₹105 cr" less Q1's ₹58 cr; finance cost and depreciation: (FY27E - Q1) / 3; tax plus minorities 39.5% of PBT.
const q1 = { rev: 814, ebitda: 152, oi: 58, int: 57, dep: 59, pbt: 95, pat: 44, eps: 0.25 };
const act = { rev: 1354.3, ebitda: 205, oi: 23, int: 63, dep: 63, pbt: 103, pat: 0.34 * sh, eps: 0.34 };
const yq = { rev: 1119, ebitda: 228, oi: 43, pbt: 169, pat: 92, eps: 0.53 };
const wQ2 = 1119 / (1119 + 1207 + 1244), rest = OF.sales[0] - q1.rev - OB.FY27E.omAcquired;
const restMg = (OF.ebitda[0] - q1.ebitda - OB.FY27E.omAcquired * 0.45) / rest;
const est = { rev: rest * wQ2, oi: 105 - q1.oi, int: (OF.interest[0] - q1.int) / 3, dep: (OF.dep[0] - q1.dep) / 3 };
est.ebitda = est.rev * restMg; est.pbt = est.ebitda + est.oi - est.int - est.dep;
est.pat = est.pbt * (1 - OA.taxRate[0] / 100); est.eps = est.pat / sh;
// Consensus: JM Financial's Q2 estimate as implied by its 16-Nov note (revenue 12% above it, margin 184 bp below it); no PAT given.
const cons = { rev: act.rev / 1.12, mg: act.ebitda / act.rev * 100 + 1.84 };
cons.ebitda = cons.rev * cons.mg / 100;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: cons.rev, y: yq.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: cons.ebitda, y: yq.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: cons.mg, y: mg(yq), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yq.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yq.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: yq.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yq.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1, with Wind World O&M in H2 only and the rest split on FY26's quarterly pattern: revenue ~₹${n0(est.rev)} cr at a ${r1(restMg * 100)}% EBITDA margin, other income ₹${n0(est.oi)} cr (the initiation's H1 ~₹105 cr less Q1), tax plus minorities ${OA.taxRate[0]}% of PBT. EBITDA on the Screener basis (before other income, after ECL); the company's adjusted EBITDA (incl. other income, ex ECL) was ₹238 cr. PAT and EPS are attributable to owners (reported PAT ₹69 cr incl. minorities). Consensus = JM Financial's estimates as implied by its 16-Nov note (revenue 12% below the actual, margin 184 bp above); no PAT consensus was found. Mercom put revenue 7% above analyst expectations.`,
  src: [SRC.ppt, SRC.scr, SRC.upstox, SRC.bt],
};
// Material cost = materials consumed + purchases + change in inventories (presentation income statement).
const mat = { q2: (956 + 0 - 120) / act.rev * 100, q1: (446 + 15 - 77) / q1.rev * 100, y: (659 + 38 - 74) / yq.rev * 100 };
const h1 = { rev: q1.rev + act.rev, ebitda: q1.ebitda + act.ebitda, pat: q1.pat + act.pat }, h1y = { rev: 826 + 1119, ebitda: 184 + 228, pat: 106 + 92 };
const ops = {
  verticalsHead: 'Q2FY27 income statement (consolidated)', geosHead: 'H1FY27 (vs H1FY26) and Inox Green (vs Q1)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Revenue from operations (₹${n0(act.rev)} cr)`, pc(act.rev, q1.rev), pc(act.rev, yq.rev)],
    ['Material cost incl. inventory change (₹836 cr)', pc(836, 384), pc(836, 623)],
    ['Erection, procurement & commissioning (₹113 cr)', pc(113, 119), pc(113, 86)],
    ['Employee cost (₹58 cr)', pc(58, 50), pc(58, 56)],
    ['Other expenses incl. ECL (₹142 cr)', pc(142, 108), pc(142, 125)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, yq.ebitda)],
    ['Finance cost (₹63 cr)', pc(63, 57), pc(63, 51)],
    [`PAT to owners (₹${n0(act.pat)} cr)`, pc(act.pat, q1.pat), pc(act.pat, yq.pat)],
  ],
  geos: [
    [`H1 revenue (₹${n0(h1.rev)} cr)`, null, pc(h1.rev, h1y.rev)],
    [`H1 EBITDA (₹${n0(h1.ebitda)} cr)`, null, pc(h1.ebitda, h1y.ebitda)],
    [`H1 PAT to owners (₹${n0(h1.pat)} cr)`, null, pc(h1.pat, h1y.pat)],
    ['Inox Green total income (₹113 cr)', 12, null],
    ['Inox Green EBITDA (₹62.5 cr)', 10, null],
    ['Inox Green PAT (₹44 cr)', 8, null],
  ],
  kpis: [
    ['Order book (GW)', '~3.8 (Oct-26)', '~4.4 (Jul-26)', 'Orders dropped in the strategy shift; >24 months of execution, "₹20,000 cr plus" of revenue (management)'],
    ['Order inflow (MW)', '~350', '~1,500', 'H1 ~1.85 GW; ~5 GW of NTPC, IOC and SECI tenders expected in four to five months'],
    ['Equipment supply, share of third-party book (%)', '61', '59 (at initiation)', 'Target ~75%; the rest turnkey'],
    ['Adjusted EBITDA, company basis (₹ cr)', '238', '237', 'Incl. other income, ex ECL; "~20%" margin had Wind World income been booked (management)'],
    ['Material cost incl. inventory change (% of revenue)', r1(mat.q2).toFixed(1), r1(mat.q1).toFixed(1), `Q2FY26 ${r1(mat.y)}%; commodity and freight inflation tied to the West Asia war`],
    ['Trade receivables (₹ cr)', '4,225', '4,250 (Mar-26)', 'Flat in H1 despite growth; target below 150 debtor days by end-FY28'],
    ['Inventories / other current assets (₹ cr)', '2,118 / 1,166', '1,790 / 772 (Mar-26)', 'Built for H2 deliveries; inventory to moderate by Mar-27 (management)'],
    ['Borrowings / cash and bank (₹ cr)', '2,473 / 933', '1,551 / 612 (Mar-26)', 'Company net debt (term loan less free cash) ₹423 cr; finance cost ₹63 cr a quarter'],
    ['Wind World O&M (4.5 GW)', 'Paid', 'Pending', 'Consolidates from Q3 (~₹120 cr in Q3); 75% owned by Inox Green; margin 25-30% now, ~40% in 3-4 quarters'],
    ['Management', 'New MD (Wind)', '', 'Saibaba Vutukuri joined; CEO Sanjeev Agarwal resigned (adviser until end-December)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Kailash Tarachandani, Group CEO, Renewables', 'The transition has involved certain near-term trade-offs, including foregoing some business opportunities and recalibrating our short-term growth trajectory.'],
  ['Saibaba Vutukuri, MD (Wind business)', 'We would refrain from providing specific revenue guidance for FY27 at this stage. However, Q2 has been a sequential improvement over Q1, and we expect this momentum to continue through H2 and into FY28.'],
  ['Management, Q&A', 'Yeah, fair enough. I think we will not reach those numbers what we had guided for, and that is due to the change in strategy that we had guided for in the previous quarter as well.'],
  ['Saibaba Vutukuri, MD (Wind business)', 'It may be noted that we have seen an impact on margins this quarter, largely due to commodity and raw material price inflation on account of the West Asia war, creating temporary cost headwinds across the supply chain.'],
  ['S.K. Mathu Sudhana, CEO, Inox Green', 'In terms of Wind World, the margins which we expect currently is in the range of broadly 25%-30% odd. With the value additions which we will do, that margins can go up to a 40% odd.'],
  ['Devansh Jain, Executive Director', 'There is no point us supplying turnkey orders in the market when people\'s sites are delayed or people do not end up paying up on the right time.'],
  ['Devansh Jain, Executive Director', 'We expect the debtor days to fall below 150 days by the end of FY28.'],
].map(([who, text]) => ({ who, text, src: 'Inox Wind Q2FY27 earnings call, 13-Nov-2026' }));

// Change in estimates: old = initiation (history.json; business lines and drivers from the frozen 30-Sep model), new = this build.
const Y = F.years, old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: Y,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Turbines and EPC revenue (₹ cr)', Y.map(y => OB[y].wtgEpc), Y.map(y => NB[y].wtgEpc)],
    ['Wind World O&M revenue (₹ cr)', Y.map(y => OB[y].omAcquired), Y.map(y => NB[y].omAcquired)],
    ['Turbines and EPC EBITDA margin (%)', [17, 17.5, 17.5], [16.2, 17, 17.5]],
    ['Wind World EBITDA margin (%)', [45, 45, 45], [30, 38, 42]],
    ['Other income (₹ cr)', OA.otherIncome, NA.otherIncome],
    ['Tax plus minorities (% of PBT)', OA.taxRate, NA.taxRate],
  ],
};
const ch = i => Math.round((ne[i] / oe[i] - 1) * 100);
const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ope = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const up = r1(upside), rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const v = (a, e) => Math.round((a / e - 1) * 100), tpch = Math.round((V.tp / prev.tp - 1) * 100);
const mgo = i => old.ebitda[i] / old.sales[i] * 100, mgn = i => F.ebitda[i] / F.sales[i] * 100, dbp = i => Math.round((mgn(i) - mgo(i)) * 100);
const street = Math.round(20 * pe.metric); // MOSL's 20x applied to our Sep-28E EPS
const sg = x => (x < 0 ? '−' : '+') + Math.abs(x); // signed, with a true minus
const out = {
  symbol: 'INOXWIND', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price: PX, priceDate: PXDATE,
  rating, tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Volume is back, margin and guidance are not: FY27 guide withdrawn, EPS cut ${-ch(2)}-${-ch(0)}%. Target ₹${n0(V.tp)}, BUY on the rule`,
  verdict: `Revenue in line with our path; EBITDA ${-v(act.ebitda, est.ebitda)}% and profit to owners ${-v(act.pat, est.pat)}% below it. We cut FY27-29E EPS by ${-ch(0)}% / ${-ch(1)}% / ${-ch(2)}% and the target by ${-tpch}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} that is ${Math.round(up)}% upside, BUY under the house rule, but the call now rests on a multiple well above the street's.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+${v(act.rev, yq.rev)}% YoY, +${v(act.rev, q1.rev)}% QoQ), in line with our ₹${n0(est.rev)} cr path and ${v(act.rev, cons.rev)}% above JM Financial's estimate: the equipment-supply pivot is producing volume again, and receivables stayed flat at ₹4,225 cr through H1.`,
    `Margin was the miss: EBITDA ₹${n0(act.ebitda)} cr (${sg(v(act.ebitda, yq.ebitda))}% YoY), margin ${r1(mg(act))}% against our ${r1(mg(est))}% and ${r1(mg(yq))}% a year ago, as materials took ${r1(mat.q2)}% of revenue (Q1 ${r1(mat.q1)}%). Other income fell to ₹23 cr (no Wind World income booked) and finance cost rose to ₹63 cr: profit to owners ₹${n0(act.pat)} cr, ${sg(v(act.pat, yq.pat))}% YoY and ${-v(act.pat, est.pat)}% below our ₹${n0(est.pat)} cr.`,
    'Guidance gone: management says it will not reach its +75% FY27 revenue and 20-22% margin guide, dropped orders (book ~3.8 GW from ~4.4 GW in July) and now targets ~₹7,500 cr for FY28. The Inox Wind CEO resigned. Wind World (4.5 GW O&M) consolidates from Q3, 75% owned by Inox Green, at a 25-30% margin today.',
    `What changed: revenue ${sg(pc(F.sales[0], old.sales[0]))}% / ${sg(pc(F.sales[1], old.sales[1]))}% / ${sg(pc(F.sales[2], old.sales[2]))}% (FY27-29E), EBITDA margin ${sg(dbp(0))} / ${sg(dbp(1))} / ${sg(dbp(2))} bp, other income higher from FY28E, and tax plus minorities raised to ~47% of PBT (was 37-40%). EPS ₹${ne[0].toFixed(2)} / ${ne[1].toFixed(2)} / ${ne[2].toFixed(2)}. The 53.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation argued that Inox Wind would grow far below its +75% FY27 guide (we had +25%) and that the pivot to equipment supply would trade growth for cash. Management has now conceded the first point. Our FY27E still needs H2 revenue of ₹${n0(F.sales[0] - h1.rev)} cr (+${pc(F.sales[0] - h1.rev, 2451)}% YoY, ₹275 cr of it Wind World) after H1 grew ${pc(h1.rev, h1y.rev)}%: management promises "significant growth" in Q3 and Q4 but no number, so H2 is the test. The cash point is mixed: receivables were flat, but inventories and other current assets rose ~₹720 cr and borrowings ₹922 cr in six months.`,
    'Margins: we had turbines and EPC at 17% for FY27E; H1 ran at ~16% and Q2 at ~14-15%, because commodity and freight costs rose on contracts priced earlier, and only new bids are repriced while the 3.8 GW book takes two years to execute. We now model 16.2% / 17.0% / 17.5%. Wind World is the bigger change: we had assumed 45% from day one; management now says 25-30% today and ~40% in three to four quarters, so we take 30% / 38% / 42%. Consolidated EBITDA margin becomes 17.5% / 19.4% / 20.0% (was 19.0% / 20.4% / 20.2%).',
    `Below EBITDA, more of the profit belongs to others than we had assumed. Inox Green, ~49% outside-owned and diluted further by its ₹300 cr QIP, owns 75% of Wind World, so outside shareholders take most of Wind World's profit; and the book tax rate has run at ~32% (FY26, H1FY27), not the 25% we used. Tax plus minorities rise to 47% / 47.5% / 46.5% of PBT, partly offset by higher other income (management: Q2's ~₹23 cr a quarter continues). Profit to owners falls ${-ch(0)}% / ${-ch(1)}% / ${-ch(2)}%. Watch: H2 deliveries, the 4.X MW launch by March 2027, debtor days and Wind World's margin.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; negative: working capital absorbs the cash`, r1(dcf.value)],
    ],
    text: `We keep the method and the multiple: 53.5x Sep-28E EPS, set at initiation by the turnaround rule (own forward P/E since 1-Apr-2025 times the capital-goods peers' move), which the initiation flagged as high against the recent ~22x. The quarter cuts earnings; it does not change that evidence. The target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}) because Sep-28E EPS falls to ₹${pe.metric.toFixed(2)} (was ₹${ope.metric.toFixed(2)}). The stock fell 7.7% on 16-Nov to ₹${PX.toFixed(2)} (NSE close; low ₹57.70), ${-pc(PX, prev.price)}% below the initiation price. Caution: the street is far lower (JM ₹72 on 11x Sep-28 EV/EBITDA; MOSL ₹74 on 20x FY28E EPS); 20x our Sep-28E EPS gives ~₹${street}, and the DCF is negative. The BUY rests on the multiple.`,
    scen: [['Bear', SC.bear.tp, '29.5x: execution stays near FY26, more orders dropped, margin ~15%, receivables need more ECL'], ['Base', V.tp, '53.5x Sep-28E; margin 17.5% / 19.4% / 20.0%'], ['Bull', SC.bull.tp, '54.5x: FY28 target beaten, Wind World at 40-45%, margin ~20% on our basis']],
  },
  risks: [
    'Execution and credibility: the FY26 guide was missed and the FY27 guide withdrawn; the order book was cut to 3.8 GW and the CEO has left. H2 must more than double H1\'s pace of growth.',
    'Margin: commodity and freight inflation persists on old-priced orders; Suzlon, Adani Wind (now selling to third parties) and global OEMs with bigger turbines compete for the same tenders.',
    'Working capital and debt: receivables ₹4,225 cr (~11 months of revenue), borrowings up ₹922 cr in H1, and a negative DCF: growth keeps consuming cash.',
    'Structure: value accrues in Inox Green (~49% outside), Wind World (75%) and IRSL (separate listing pending); business with group company Inox Clean.',
    `Valuation: a de-rating to the street's ~20x would put fair value near ₹${street}, below the price; the bull case needs the FY28 target met and margins near 20%.`,
  ],
  estimates,
  keyFinNote: 'EBITDA before other income and after ECL provisions (Screener basis; the company\'s adjusted EBITDA includes other income and excludes ECL). PAT and EPS are attributable to owners.',
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results presentation filed with NSE/BSE, the 13-Nov evening earnings call (we cite the call; the transcript was filed on 18-Nov), results-day reports and broker views published on 16-Nov, and the 16-Nov NSE closing price (bhavcopy). BSE\'s announcement service and one news site refused our tool, so we used the filed presentation and other reports. Later events are in later-facts.json.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`INOXWIND Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${n0(est.rev)} EBITDA ${n0(est.ebitda)} (${r1(mg(est))}%) PBT ${n0(est.pbt)} PAT ${r1(est.pat)} EPS ${est.eps.toFixed(2)} vs act ${act.rev} / ${act.ebitda} / ${act.pbt} / ${r1(act.pat)} / ${act.eps}; cons rev ${n0(cons.rev)} mg ${r1(cons.mg)}; EPS old ${oe.map(x => x.toFixed(2))} new ${ne.map(x => x.toFixed(2))}; SepEPS ${ope.metric.toFixed(2)} -> ${pe.metric.toFixed(2)}; street20x ${street}`);
