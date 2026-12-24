// Aequs Q2FY27 (Jul-Sep 2026; March year-end, per the company's filings) results update, dated 27-Oct-2026: the trading day
// after the 26-Oct-2026 results (press release and presentation filed after market; earnings call that evening).
// Writes data/raw/AEQUS/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/AEQUS.json; old estimates are the initiation's (history.json), old drivers from public/frozen/AEQUS.json.
// Usage: node src/model.js AEQUS && node tools/authoring/AEQUS.update-Q2FY27.js && node src/model.js AEQUS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AEQUS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AEQUS.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'AEQUS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-27';
if (M.meta.asOf !== DATE) throw new Error(`AEQUS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F, OA = FZ.research.assumptions;
const A = M.forecast.assumptions;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const pcs = (a, b) => Math.round((a / b - 1) * 100);
const nb = v => (v < 0 ? `(${n0(-v)})` : n0(v)); // negatives in brackets

// Sources (all public by the close on 27-Oct-2026).
const SRC = {
  pr: { t: 'Aequs press release "Aequs Revenue Grows 45% YoY to ₹4,091 Million in Q2; First Half Revenue Rises 50%", filed with BSE/NSE 26-Oct-2026 (after market)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=7817319e-69b4-4bfd-965b-b2e2ea53876f.pdf' },
  ppt: { t: 'Aequs investor presentation, Q2 & H1 FY27, filed with BSE/NSE 26-Oct-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=dc9e1969-8fb6-453e-b480-1622f70b2797.pdf' },
  call: { t: 'Aequs Q2FY27 earnings call, 26-Oct-2026 (evening; audio on aequs.com; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=a3f68bd5-2efe-4e47-8fff-910a087690a6.pdf' },
  inc42: { t: 'Inc42, "Aequs Q2: Loss Widens 2.5X To ₹52.4 Cr, Revenue Jumps 45% YoY", 26-Oct-2026', url: 'https://inc42.com/?p=577920' },
  upx: { t: 'Upstox, "Aequs shares tumble 19% as Q2 loss expands to ₹52 crore", 27-Oct-2026 11:33 IST', url: 'https://upstox.com/news/market-news/stocks/aequs-shares-tumble-19-as-q2-loss-expands-to-52-crore-ebitda-margin-contracts-check-numbers/article-202439/' },
  uni: { t: 'Univest, Aequs Q2 FY27 results preview (states that no analyst estimate was public)', url: 'https://univest.in/blogs/aequs-q2-results-fy27-preview-date-expectations' },
  scr: { t: 'Screener.in consolidated quarterly results and daily price series (27-Oct-2026 close)', url: 'https://www.screener.in/company/AEQUS/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path in the initiation (30-Sep-2026). Aerospace: what FY27E (+28%, ₹1,339 cr) left after
// Q1 (₹322.2 cr), on last year's Q2 share of Q2-Q4 (₹243.7 cr of ₹816.2 cr: Q2-Q4 FY26 ₹243.7 / 268.5 / 304.0 cr), segment
// margin 22.5%. Consumer: a straight-line ramp from Q1's ₹73.4 cr to FY27E ₹423 cr (utilisation ~22% to ~41% by Q4) and the
// stated quarterly loss of ~₹26 cr for Q2. Unallocated, other income (incl. JV share), depreciation and finance cost: what
// FY27E left after Q1, split evenly. Tax: the ~₹45 cr the initiation said would actually be paid (Q1 ₹13.4 cr), split evenly.
const OAE = OA.segments.find(s => s.key === 'aero'), OCO = OA.segments.find(s => s.key === 'cons');
const est = { aero: (OF.seg.aero.revenue[0] - 322.2) * 243.7 / 816.2 };
est.cons = 73.4 + (OF.seg.cons.revenue[0] - 4 * 73.4) / 6; est.consE = -26; est.aeroE = est.aero * 0.225;
est.rev = est.aero + est.cons; est.ebitda = est.aeroE + est.consE - (OA.unallocated[0] - 22) / 3;
est.oi = (OF.otherIncome[0] - 9.6) / 3; est.dep = (OF.dep[0] - 45.3) / 3; est.int = (OF.interest[0] - 18.9) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.tax = (45 - 13.4) / 3; est.pat = est.pbt - est.tax; est.eps = est.pat / sh;
// Consolidated, ₹ cr (presentation in ₹ mn). EBITDA excludes other income (our model basis = Screener operating profit);
// PBT after the share of JV profits; net loss incl. minorities (owners' share ₹52.4 cr in Q2); EPS from Screener.
const act = { rev: 409.08, aero: 351.4, cons: 57.7, aeroE: 78.3, consE: -40.1, ebitda: 409.1 - 395.2, oi: 10.6, jv: 1.8, dep: 46.5, int: 20.6, pbt: -40.9, tax: 11.3, pat: -52.2, eps: -0.78 };
const q1 = { rev: 395.5, aero: 322.2, cons: 73.4, aeroE: 73.1, consE: -36.1, ebitda: 395.5 - 380.8, pbt: -39.8, pat: -53.2, eps: -0.79 };
const ly = { rev: 281.6, aero: 243.7, cons: 37.9, aeroE: 63.0, consE: -7.7, ebitda: 281.6 - 253.1, pbt: -12.0, pat: -20.6, eps: -0.33 };
const mg = o => o.ebitda / o.rev * 100, L = v => -v; // losses shown as positive numbers (a larger loss is a miss)
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'Aerospace revenue (₹ cr)', a: act.aero, e: est.aero, c: null, y: ly.aero, q: q1.aero, f: 'n1' },
    { k: 'Consumer revenue (₹ cr)', a: act.cons, e: est.cons, c: null, y: ly.cons, q: q1.cons, f: 'n1' },
    { k: 'Consumer segment EBITDA loss (₹ cr)', a: L(act.consE), e: L(est.consE), c: null, y: L(ly.consE), q: L(q1.consE), f: 'n1', lowerBetter: true },
    { k: 'EBITDA ex other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Loss before tax (₹ cr)', a: L(act.pbt), e: L(est.pbt), c: null, y: L(ly.pbt), q: L(q1.pbt), f: 'n1', lowerBetter: true },
    { k: 'Net loss (₹ cr)', a: L(act.pat), e: L(est.pat), c: null, y: L(ly.pat), q: L(q1.pat), f: 'n1', lowerBetter: true },
    { k: 'Loss per share (₹)', a: L(act.eps), e: L(est.eps), c: null, y: L(ly.eps), q: L(q1.eps), f: 'n2', lowerBetter: true },
  ],
  note: `Consolidated. EBITDA excludes other income (our model basis; the company's EBITDA incl. other income was ₹24.5 cr, 6.0%). Losses are shown as positive numbers, so a larger loss is a miss. GAM est. = the quarterly path implied by the initiation: aerospace ₹${n1(est.aero)} cr (FY27E's remainder on last year's Q2 share) at a 22.5% segment margin; consumer ₹${n1(est.cons)} cr (straight-line ramp to FY27E) with a ₹26 cr loss; other income incl. JV share ₹${n1(est.oi)} cr, depreciation ₹${n1(est.dep)} cr, finance cost ₹${n1(est.int)} cr, tax ₹${n1(est.tax)} cr. Net loss incl. minorities (owners' share ₹52.4 cr). No pre-results consensus was found.`,
  src: [SRC.pr, SRC.ppt, SRC.inc42, SRC.uni, SRC.scr],
};

// Segments (consolidated, from the presentation) and cost lines (₹ mn in the presentation: Q2FY27 / Q1FY27 / Q2FY26).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticalsHead: 'Segments, Q2FY27 (consolidated)', geosHead: 'Cost lines and other income, Q2FY27 (consolidated)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [['Aerospace revenue (₹351.4 cr, 86%)', g(3514, 3222), g(3514, 2437)], ['Consumer revenue (₹57.7 cr, 14%)', g(577, 734), g(577, 379)],
    ['Aerospace segment EBITDA (₹78.3 cr)', g(783, 731), g(783, 630)], ['Revenue (₹409.1 cr)', g(4091, 3955), g(4091, 2816)], ['Revenue incl. JV share (₹448.0 cr)', g(4480, 4301), g(4480, 3111)]],
  geos: [['Material cost (₹162.1 cr)', g(1621, 1685), g(1621, 1110)], ['Employee cost (₹75.8 cr)', g(758, 690), g(758, 493)], ['Other expenses (₹157.3 cr)', g(1573, 1433), g(1573, 928)],
    ['Depreciation (₹46.5 cr)', g(465, 453), g(465, 326)], ['Finance cost (₹20.6 cr)', g(206, 189), g(206, 257)], ['Other income (₹10.6 cr)', g(106, 67), g(106, 157)]],
  kpis: [
    ['Aerospace order book (US$ mn)', '1,096', '1,004', '+9% QoQ; Safran A320 wheels is the first serial contract longer than 15 years; six Safran entities signed after the quarter'],
    ['Aerospace segment EBITDA margin (%)', n1(act.aeroE / act.aero * 100), n1(q1.aeroE / q1.aero * 100), 'H1 22.5% (our FY27E 22.5%); titanium mix, SG&A for growth, less allocated other income'],
    ['Consumer segment EBITDA (₹ cr)', `(${n1(-act.consE)})`, `(${n1(-q1.consE)})`, `Our path (26.0); H1 (76.3) vs (15.1) in H1FY26; breakeven date (Q4FY27) withdrawn`],
    ['Capacity utilisation: aerospace / consumer (%)', '69 (India 76) / 17', 'India 78 / 22', 'Consumer target of 40-50% kept, no date; ~50% is the EBITDA breakeven (call)'],
    ['Aerospace parts / CNC machines', '5,978 / 229', '5,740 / 220', '238 parts and nine machines added in Q2'],
    ['Revenue / EBITDA incl. JV share (₹ cr)', '448.0 / 33.1', '430.1 / 30.7', 'JV revenue +32% YoY; EBITDA here includes other income (company basis)'],
    ['Net working capital (days)', '136 (H1)', '151 (Mar-26)', 'Receivables 68, inventory 155, payables 87 days'],
    ['Borrowings / cash and bank (₹ cr)', '561 / 200', '404 / 357 (Mar-26)', 'Plus leases ₹275 cr; net debt/equity 0.5x (0.2x); H1 operating cash flow (₹80.8 cr)'],
    ['Capex (₹ cr)', '159.7 (H1)', '83 (Q1)', 'FY27 guidance ₹660 cr: "much lesser"; H2 about equal to H1 (call)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.pr],
};

const quotes = [
  ['Aravind Melligeri, Executive Chairman & CEO', 'Given these factors, we are recalibrating our path to the consumer EBITDA breakeven, which we had earlier indicated that it will be for Q4 FY27.', 'call'],
  ['Rajeev Kaul, Co-founder & MD', 'Rather than give you a new date today, we want to take the time to work through the scenarios, particularly the pace of the learning curve in consumer electronics and the volume ramp-up in Mattel, in toys.', 'call'],
  ['Harish Bang, Deputy CFO', 'Most of the consumer cost base, including depreciation, plant overheads and workforce, etcetera, is already in place. So it\'s fixed in the short term. So volumes dropped and losses widened.', 'call'],
  ['Reenah Joseph, CFO', 'Aerospace is pretty much well on track in terms of its growth plans and trajectory.', 'call'],
  ['Harish Bang, Deputy CFO', 'So our initial guidance what we had given INR 660 crores. We may end up doing much lesser than that.', 'call'],
  ['Aravind Melligeri, Executive Chairman & CEO', 'Look, we have already guided it is going to be FY \'30 when we are PAT positive from consumer.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json; drivers from the frozen initiation model), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const NAE = A.segments.find(s => s.key === 'aero'), NCO = A.segments.find(s => s.key === 'cons');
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
    ['Aerospace revenue growth (%)', OAE.growth, NAE.growth],
    ['Aerospace segment margin (%)', OAE.marginPct, NAE.marginPct],
    ['Consumer revenue (₹ cr)', OF.seg.cons.revenue, F.seg.cons.revenue],
    ['Consumer segment EBITDA (₹ cr)', OF.seg.cons.adjEbitda, F.seg.cons.adjEbitda],
    ['Capex (₹ cr)', OA.capex, A.capex],
  ],
};

const ev = V.blend.methods.find(m => m.key === 'ev'), evs = V.blend.methods.find(m => m.key === 'evs'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const ofv = FZ.forecast.dcf.blend.methods.find(m => m.key === 'ev');
const sepTreas = (F.treasury[1] + F.treasury[2]) / 2, oSepTreas = (OF.treasury[1] + OF.treasury[2]) / 2;
const W = { n: 2.807169, px: 231.55, amt: 650 }, wTp = Math.round((V.tp * sh + W.amt) / (sh + W.n) / 5) * 5;
const px = M.price.last, up = r1(V.upside), eChg = F.ebitda.map((v, i) => pcs(v, old.ebitda[i]));
const cRev = F.seg.cons.revenue, oRev = OF.seg.cons.revenue, cE = F.seg.cons.adjEbitda, oE = OF.seg.cons.adjEbitda;
const out = {
  symbol: 'AEQUS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-26', price: px, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: up, bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Aerospace beats, consumer slips back a year. Target cut ${Math.abs(pcs(V.tp, prev.tp))}% to ₹${n0(V.tp)}, SELL retained`,
  verdict: `A quarter that misses where it matters: aerospace was ${pcs(act.aero, est.aero)}% above our path, but consumer revenue fell 21% QoQ and its breakeven date was withdrawn. We cut FY27-29E EBITDA by ${eChg.map(Math.abs).join('% / ')}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${px.toFixed(2)} the target is ${Math.abs(Math.round(V.upside))}% below the price: SELL.`,
  takeaways: [
    `Revenue ₹${n1(act.rev)} cr (+45% YoY, +3% QoQ), ${n1((act.rev / est.rev - 1) * 100)}% above our path only because aerospace beat: ₹${n1(act.aero)} cr (+44% YoY, +9% QoQ) against our ₹${n1(est.aero)} cr, at a 22.3% segment margin. Order book US$1,096 mn (+9% QoQ); agreements with six Safran entities after the quarter.`,
    `Consumer went backwards: revenue −21% QoQ to ₹${n1(act.cons)} cr (our ₹${n1(est.cons)} cr), utilisation 17% (22% in Q1), segment loss ₹${n1(-act.consE)} cr (our ₹26 cr). A product update at the electronics plant took longer to qualify, the old toy customer left before Mattel scaled up, and components were short. The Q4FY27 breakeven target was withdrawn with no new date.`,
    `EBITDA ex other income ₹${n1(act.ebitda)} cr (3.4% margin) against our ₹${n1(est.ebitda)} cr; net loss ₹${n1(-act.pat)} cr against our ₹${n1(-est.pat)} cr, after depreciation of ₹46.5 cr, finance cost of ₹20.6 cr and ₹11.3 cr of tax paid by the profitable aerospace entities. H1 operating cash flow was −₹81 cr; net debt/equity 0.5x (0.2x at Mar-26).`,
    `What changed: we push the consumer ramp back about a year (consumer revenue ${cRev.map((v, i) => '−' + Math.abs(pcs(v, oRev[i]))).join('% / ')}% for FY27-29E), raise FY27E aerospace growth to 34% and cut FY27E capex to ₹320 cr. Sep-28E EBITDA falls ${Math.abs(pcs(ev.metric, ofv.metric))}% to ₹${n0(ev.metric)} cr; on the unchanged 47x the target falls to ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's SELL rested on a price that already paid for a consumer business that had not shown it could fill its plant. Q2 strengthens that case: consumer utilisation fell to 17% from 22%, the segment lost ₹40 cr on ₹58 cr of revenue, and the Q4FY27 breakeven target is gone. Management calls it timing, and the reasons (a product-update qualification, a toy-customer handover, component shortages) are plausible, but it gave no new date and the cost base (~₹55 cr a quarter) is fixed. Aerospace is the better half and improving: H1 revenue +42%, a 22.5% segment margin and a US$1.1 bn order book.`,
    `Estimates: aerospace FY27E growth goes to 34% (H2 +27% YoY, ~4% a quarter above Q2's run-rate) with 25% / 24% kept for FY28-29E on the higher base and margins unchanged at 22.5% / 22.5% / 22%. Consumer revenue becomes ₹${n0(cRev[0])} / ${n0(cRev[1])} / ${n0(cRev[2])} cr (was ₹${n0(oRev[0])} / ${n0(oRev[1])} / ${n0(oRev[2])} cr): a Q4 run-rate of ~₹91 cr (~27% utilisation), then ~36% and ~53% average utilisation, so FY29E is close to our old FY28E. Consumer EBITDA ₹${nb(cE[0])} / ${nb(cE[1])} / ${nb(cE[2])} cr (was ₹${nb(oE[0])} / ${nb(oE[1])} / ${nb(oE[2])} cr), turning positive only as utilisation passes the ~50% breakeven management gave. Group EBITDA ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr (was ₹${n0(old.ebitda[0])} / ${n0(old.ebitda[1])} / ${n0(old.ebitda[2])} cr).`,
    `Below EBITDA: FY27E capex ₹320 cr (was ₹660 cr; consumer spending paced to utilisation), FY28-29E unchanged at ₹700 / 750 cr as money moves to aerospace and Hosur; depreciation held at ~₹188 cr for FY27E; finance cost ₹86 cr (was ₹82 cr). Our PAT line books no tax on a group loss, while Aequs pays ₹40-50 cr a year at its profitable entities (₹24.7 cr in H1): reported losses will be larger than shown until three subsidiaries are merged into the parent, a scheme whose fast-track route was rejected (26-Oct call).`,
  ],
  valuation: {
    rows: [
      ['EV/EBITDA (primary)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr less net debt ₹${n0(-sepTreas)} cr`, Math.round(ev.value)],
      ['EV/Sales (cross-check)', `${evs.mult}x Sep-28E revenue ₹${n0(evs.metric)} cr`, Math.round(evs.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%; negative free cash flow to FY29E`, Math.round(dcf.value)],
      ['Promoter warrants converted', `${n1(W.n)} cr shares at ₹${W.px} (₹${W.amt} cr in); not in our share count`, wTp],
    ],
    text: `We keep the method and the multiple (47x EV/EBITDA on Sep-28E, derived at initiation from Aequs's own forward EV/EBITDA since 1-Jan-2026 and the defence/aerospace peers' move) and roll nothing forward: four weeks on, only the estimates change. Sep-28E EBITDA falls to ₹${n0(ev.metric)} cr (₹${n0(ofv.metric)} cr); lower FY27E capex trims Sep-28E net debt to ₹${n0(-sepTreas)} cr (₹${n0(-oSepTreas)} cr). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(Math.round(V.upside))}% below the 27-Oct-2026 close of ₹${px.toFixed(2)}; the stock fell 9.6% on the day (intraday low ₹196.50) and is 22% below the initiation price. The promoter warrants (₹325 cr due on allotment, the rest within 18 months; CFO) are priced above our target, so converting them leaves it at ~₹${n0(wTp)}.`,
    scen: [['Bear', SC.bear.tp, '40x: aerospace slows to ~18-20%, consumer stays near 20% utilisation and loses money through FY29E'], ['Base', V.tp, '47x Sep-28E'], ['Bull', SC.bull.tp, '52.5x: aerospace above guidance, consumer reaches ~50% utilisation in FY28 and breaks even']],
  },
  risks: [
    'Upside risk to our SELL: the consumer ramp returns quickly (management still targets 40-50% utilisation), halving FY28E consumer losses.',
    'Upside: aerospace keeps growing 40%+ on the US$1.1 bn order book and Safran agreements, and the stock keeps its ~50x forward EV/EBITDA.',
    'Downside: one global electronics customer dominates consumer; more qualification delays or lost share would extend losses beyond FY29.',
    'Balance sheet: net debt/equity 0.5x and rising, H1 operating cash outflow, ~₹800 cr of new term loans planned; management still sees a capital raise in FY28 beyond the warrants.',
    'Tax leakage (₹40-50 cr a year) until the subsidiaries merge; aircraft build rates, titanium supply and freight costs for aerospace.',
  ],
  estimates,
  keyFinNote: 'Estimates book no tax on a group loss; Aequs pays ₹40-50 cr a year at its profitable entities (₹24.7 cr in H1FY27), so reported losses will be larger. Promoter warrants (2.81 cr at ₹231.55) are not in the share count.',
  asOfNote: 'Written with information public by the close on 27-Oct-2026: the 26-Oct-2026 results press release and investor presentation (filed after market), the earnings call held that evening (quotes from the call; the transcript was filed with the exchanges later), results-day news and the 27-Oct closing price (Screener.in daily series). No pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AEQUS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} EBITDA ${r1(est.ebitda)} PAT ${r1(est.pat)} vs act ${act.rev} / ${r1(act.ebitda)} / ${act.pat}; warrants TP ${wTp}`);
