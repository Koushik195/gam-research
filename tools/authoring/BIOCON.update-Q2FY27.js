// Biocon Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results and earnings call).
// Writes data/raw/BIOCON/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/BIOCON.json; old estimates are the initiation's (history.json). Assumptions are revised by
// tools/authoring/BIOCON.update-Q2FY27.assump.js (drivers, then --sotp).
// Usage: node src/model.js BIOCON && node tools/authoring/BIOCON.update-Q2FY27.js && node src/model.js BIOCON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'BIOCON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'BIOCON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const AS = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`BIOCON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;

// Sources (all public by the 5-Nov-2026 close).
const SRC = {
  ppt: { t: 'Biocon Q2 FY27 earnings call presentation, filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/423fd217-56de-4b6e-a486-d176df038160.pdf' },
  call: { t: 'Biocon Q2 FY27 earnings call, 4-Nov-2026 (afternoon; transcript filed with BSE later)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=266afa77-4f98-430b-af6a-f8701638101d.pdf' },
  news: { t: 'Indian Pharma Post, "Biocon Q2 profit at Rs 41 crore as revenue rises 2%, biopharma biz grows 5%" (results day)', url: 'https://www.indianpharmapost.com/news/biocon-q2-profit-at-rs-41-crore-as-revenue-rises-2-biopharma-biz-grows-5-22335' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA before other income) and daily price series (5-Nov-2026 close ₹362.0)', url: 'https://www.screener.in/company/BIOCON/consolidated/' },
  brk: { t: 'Broker rating changes as listed by Investing.com (HSBC, Kotak 5-Nov-2026)', url: 'https://ca.investing.com/equities/biocon-consensus-estimates' },
};

// GAM's implied Q2FY27 estimate = the initiation's path. Each segment's FY27E (initiation growth on FY26) less Q1FY27
// actual, spread over Q2-Q4 at a constant QoQ growth rate r (solve x(r + r² + r³) = remainder, x = Q1). Inter-segment
// as in Q1 (-₹15 cr). EBITDA = revenue x the initiation's Q2-Q4 margin ((3,767 - 847) / (18,853 - 4,336) = 20.1%).
// PAT: + Q1 other income ₹41 cr, - interest (820 - 213) / 3, - D&A (2,319 - 547) / 3, 22% tax, - Syngene's minorities
// (47.6% of Syngene's Q2-Q4 profit, (112 + 9) / 3).
const q1seg = { biosimilars: 2855, generics: 760, services: 736 };
const fy27old = { biosimilars: 10379.8 * 1.17, generics: 2858.7 * 1.16, services: 3688.5 * 0.92 };
const solve = (x, rem) => { let lo = 0.8, hi = 1.5; for (let k = 0; k < 60; k++) { const r = (lo + hi) / 2; (x * (r + r * r + r * r * r) > rem ? (hi = r) : (lo = r)); } return (lo + hi) / 2; };
const estSeg = Object.fromEntries(Object.keys(q1seg).map(k => [k, q1seg[k] * solve(q1seg[k], fy27old[k] - q1seg[k])]));
const est = { rev: estSeg.biosimilars + estSeg.generics + estSeg.services - 15 };
est.ebitda = est.rev * (3767 - 847) / (18853 - 4336);
est.pbt = est.ebitda + 41 - (820 - 213) / 3 - (2319 - 547) / 3;
est.pat = est.pbt * 0.78 - 0.476 * (112 + 9) / 3; est.eps = est.pat / sh;
const act = { rev: 4389, ebitda: 831, oi: 28, int: 240, dep: 564, pbt: 55, pat: 44, patRep: 41, eps: 44 / sh, seg: { biosimilars: 2809, generics: 774, services: 833 } };
const q1 = { rev: 4336, ebitda: 847, oi: 41, int: 213, dep: 547, pbt: 128, pat: 145, eps: 145 / sh };
const q2fy26 = { rev: 4296, ebitda: 835, oi: 81, int: 272, dep: 473, pbt: 171, pat: 92, eps: null };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  Biosimilars (₹ cr)', a: act.seg.biosimilars, e: estSeg.biosimilars, c: null, y: 2721, q: 2855, f: 'n0' },
    { k: '  Generics (₹ cr)', a: act.seg.generics, e: estSeg.generics, c: null, y: 701, q: 760, f: 'n0' },
    { k: '  Services: Syngene (₹ cr)', a: act.seg.services, e: estSeg.services, c: null, y: 911, q: 736, f: 'n0' },
    { k: 'EBITDA, before other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.int, e: (820 - 213) / 3, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'D&A (₹ cr)', a: act.dep, e: (2319 - 547) / 3, c: null, y: q2fy26.dep, q: q1.dep, f: 'n0' },
    { k: 'PAT to shareholders, pre-exceptional (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS, pre-exceptional (₹)', a: act.eps, e: est.eps, c: null, y: null, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: each segment's FY27E less Q1, spread over Q2-Q4 at a constant QoQ rate (biosimilars +${r1(pct(estSeg.biosimilars, 2855))}%, generics +${r1(pct(estSeg.generics, 760))}%, services +${r1(pct(estSeg.services, 736))}% QoQ), EBITDA at the Q2-Q4 margin of 20.1%, interest and D&A at a third of the FY27E remainder, 22% tax, Syngene minorities. Reported PAT ₹41 cr after a ₹3 cr exceptional item. EBITDA is before other income (Screener basis); the company's own EBITDA, incl. other income, was ₹865 cr (20%). No pre-results consensus found. Q2FY26 EPS not comparable (share count changed with the QIP and BBL merger).`,
  src: [SRC.ppt, SRC.scr, SRC.news],
};

const ops = {
  verticals: [['Biosimilars revenue', pct(2809, 2855), pct(2809, 2721)], ['Generics revenue', pct(774, 760), pct(774, 701)], ['Services (Syngene) revenue', pct(833, 736), pct(833, 911)], ['Revenue from operations', pct(4389, 4336), pct(4389, 4296)]],
  geos: [['Biosimilars EBITDA', pct(623, 728), pct(623, 669)], ['Generics EBITDA', pct(64, 56), pct(64, 7)], ['Services EBITDA', pct(175, 116), pct(175, 215)], ['Group EBITDA (company basis)', pct(865, 902), pct(865, 928)]],
  kpis: [
    ['Tables above', 'Segments', 'EBITDA', 'Growth in rupees, not constant currency (columns are QoQ then YoY); segment EBITDA on the company basis, incl. other income'],
    ['Biosimilars EBITDA margin (%)', '22', '25', 'H1 24%; ~5% of Q2 revenue (~US$20 mn) slipped into October'],
    ['Generics EBITDA margin (%)', '8', '7', 'Q2FY26: 1%; utilisation, cost control, liraglutide'],
    ['Services (Syngene) EBITDA margin (%)', '20', '15', 'Q2FY26: 23%; "transition year"'],
    ['Biosimilars R&D (% of revenue)', '7.2', '6.7', 'Group R&D ₹237 cr (7% of revenue ex-Syngene)'],
    ['Finance cost (₹ cr)', '240', '213', 'Working capital for launches and the rupee; −12% YoY'],
    ['D&A (₹ cr)', '564', '547', 'Launch intangibles and the Malaysia line; CFO: Q2 "representative"'],
    ['Yesintek US share (%)', '34', '–', 'Ahead of the originator (CEO)'],
    ['New US contracts / payor wins (US$ mn)', '>100', '–', 'Majority of US lives covered; Yesafili >50% market access'],
    ['Brazil pertuzumab PDP (TCV, US$ mn)', '400', '–', '10 years, supplies from Q4FY27; EU from early CY27, US Q3 CY28 (Genentech settlement)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Shreehas Tambe, CEO & MD', 'We witnessed a one-off deferral in revenue recognition on certain biosimilar shipments this quarter on account of logistics issues ... These amounted to approximately 5% of the revenues for the quarter. The associated revenues and sales have subsequently been booked in October already.', 'call'],
  ['Kedar Upadhye, CFO', 'The incremental EBITDA pertaining to these shipments ... will flow into quarter 3 ... But all the other normal operating expense stays in Q2. ... The quantum is roughly $20 million or so.', 'call'],
  ['Shreehas Tambe, CEO & MD', 'We also remain comfortable with biosimilars delivering EBITDA margins in the mid-20s range that we have indicated earlier and improving on that as revenues scale and operating leverage improves.', 'call'],
  ['Kiran Mazumdar-Shaw, Chairperson', 'We are expecting a strong performance in H2 ... it will be a strong double-digit growth, which will be in dollars terms, but it will also obviously generate higher numbers in the rupee terms.', 'call'],
  ['Kedar Upadhye, CFO', 'So unlikely that there will be a large increase hereafter. And as we start retiring debt in the subsequent quarters, in fact, it should come down.', 'call'],
  ['Shreehas Tambe, CEO & MD', 'FY27 remains a transition year for Syngene as it continues to navigate the impact of reduced demand for a large biologics client.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const OA = { bsG: [17, 13, 10], bsM: [25, 26, 26.5], genM: [6, 9, 11], svcG: [-8, 6, 10], svcM: [18, 23, 24.5], int: [820, 745, 630] };
const BL = AS.businessLines;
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
    ['Biosimilars growth (%)', OA.bsG, BL.growth.biosimilars],
    ['Biosimilars EBITDA margin (%)', OA.bsM, BL.margin.biosimilars],
    ['Generics EBITDA margin (%)', OA.genM, BL.margin.generics],
    ['Services growth (%)', OA.svcG, BL.growth.services],
    ['Services EBITDA margin (%)', OA.svcM, BL.margin.services],
    ['Finance cost (₹ cr)', OA.int, AS.interest],
  ],
};
const epsChg = F.years.map((_, i) => pct(ne[i], oe[i]));

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const S = AS.sotp.base;
const rating = V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL';
const out = {
  symbol: 'BIOCON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A soft, timing-hit quarter pushes the recovery into H2; FY27E EPS cut 37%, BUY retained on the biosimilars franchise',
  verdict: `A miss: revenue 4% and EBITDA 10% below our path, PAT to shareholders ₹44 cr vs our ~₹${n0(est.pat)} cr. We cut FY27-29E EPS by ${Math.abs(Math.round(epsChg[0]))}% / ${Math.abs(Math.round(epsChg[1]))}% / ${Math.abs(Math.round(epsChg[2]))}% and the target by ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${n0(M.price.last)} the stock offers ${Math.round(V.upside)}% upside: BUY maintained.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+2% YoY, +1% QoQ), 4% below our path. Biosimilars ₹2,809 cr (−2% QoQ) lost ~5% of the quarter's sales (~US$20 mn of insulin and mAb shipments) to October on logistics delays; Syngene ₹833 cr recovered 13% QoQ but is still −9% YoY.`,
    `EBITDA ₹${n0(act.ebitda)} cr (${r1(mg(act))}%, our ${r1(mg(est))}%); biosimilars margin 22% (Q1 25%) as costs stayed in Q2 and the revenue moved. Generics was the bright spot: 8% margin (1% a year ago). Higher finance cost (₹240 cr) and D&A (₹564 cr) left PBT at ₹55 cr and PAT to shareholders at ₹44 cr before exceptional items (reported ₹41 cr).`,
    'The franchise kept moving: Yesintek 34% US share, Yesafili launched with >50% market access, >US$100 mn of new US contracts, the Genentech settlement for pertuzumab (EU early CY27, US Q3 CY28) and a 10-year, US$400 mn Brazil PDP contract from Q4FY27.',
    `What changed: H2 now has to carry more of the year. We trim FY27E biosimilars growth to 14% (from 17%) and margin to 24%, lift interest to ₹910 cr, and cut FY27E EPS to ₹${r1(ne[0])} (from ₹${r1(oe[0])}). Same sum-of-the-parts multiples; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The quarter does not break the thesis, it delays it. The initiation rested on biosimilar launches (aflibercept, denosumab, ustekinumab, aspart), operating leverage and debt reduction; Q2 showed launches gaining access and generics profitability improving, but the P&L absorbed a shipping slip (~₹175 cr of revenue at the rupee, booked in October), price competition in US Part B oncology, and higher finance cost and amortisation. Management repeated that H2 will be "much stronger" with biosimilar margins in the "mid-20s".',
    `We do not take management's full H2. FY27E revenue now needs ~₹${n0(F.sales[0] - 8725)} cr in H2 (+${Math.round(pct(F.sales[0] - 8725, 16927 - 8237))}% YoY in rupees, incl. the deferred sales), with biosimilars +14% for the year (was +17%; ~6-8 points is the rupee, CFO) at a 24% margin (was 25%), FY28E 25.5% (was 26%). Generics margin up to 7% (was 6%). Syngene −10% (was −8%) and a 22% FY28E margin (was 23%): the recovery is real (Q2 EBITDA +51% QoQ) but slower. EBITDA falls ${Math.abs(Math.round(pct(F.ebitda[0], old.ebitda[0])))}% / ${Math.abs(Math.round(pct(F.ebitda[1], old.ebitda[1])))}% for FY27-28E.`,
    `Below EBITDA the leverage cuts the other way: interest ₹910 / 830 / 720 cr (was 820 / 745 / 630; CFO: no large increase, falling as debt is retired) and a lower gross other income take FY27E PAT to ₹${n0(F.pat[0])} cr (was ₹${n0(old.pat[0])} cr) and FY28E to ₹${n0(F.pat[1])} cr (was ₹${n0(old.pat[1])} cr). The FY27E tax rate is 16% (H1 was a credit). D&A is unchanged: the engine's ₹2,319 cr is already above the ~₹2,260 cr Q2 run-rate implies.`,
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `Biosimilars 21x Sep-28E EBITDA ₹${n0(S.bsEbitda)} cr; generics 9.5x ₹${n0(S.genEbitda)} cr; less net debt ₹${n0(-S.parts.nd)} cr; Syngene stake ₹${n0(S.parts.syn)} cr; Bicara ₹${n0(S.parts.bic)} cr (stakes at market less 20%) = ${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E consolidated EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}% (100% of Syngene)`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the segment multiples (biosimilars 21x, generics 9.5x Sep-28E EBITDA, derived at initiation from Biocon's look-through and Aurobindo's forward EV/EBITDA histories) and roll nothing forward. The parts fall with the EBITDA cut (biosimilars ₹${n0(S.parts.bs)} cr, was ₹77,630 cr) and the higher net debt; Syngene is marked up to ₹402.7 (30-Oct close; was ₹365.3) and Bicara down to ~US$8.5 after its 28-Oct fall (was US$18.61). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% above the 5-Nov-2026 close of ₹${n0(M.price.last)}; the stock rose 5% on 5-Nov from ₹344.45. The implied P/E (${pe.mult}x) is high because FY28-29E EPS is still depressed by interest and amortisation. Post-results broker targets we found: Kotak ₹390 (Buy) to HSBC ₹440 (Buy); ours is above both: we give more credit for the biosimilar launches and the pertuzumab settlement.`,
    scen: [['Bear', SC.bear.tp, '19.5x / 8x: US price erosion, insulin stalls, Syngene not replaced'], ['Base', V.tp, `21x / 9.5x Sep-28E EBITDA (${pe.mult}x P/E)`], ['Bull', SC.bull.tp, '22x / 11.5x: launches take share, H2 delivers, Syngene back to mid-20s']],
  },
  risks: [
    'H2 delivery: the year now depends on the October spill-over, aflibercept/denosumab ramp and insulin capacity; another soft quarter would cut FY27E again.',
    'US price competition in Part B oncology (bevacizumab, denosumab) and new aflibercept entrants.',
    'Leverage: ~₹15,700 cr of gross debt; interest and amortisation absorb most of EBITDA, so EPS moves ~14% per 1pp of margin.',
    'Syngene: the lost biologics volume is not replaced; FY27 is a "transition year".',
    'Regulatory (FDA observations at Bengaluru/Malaysia), US tariffs on pharmaceuticals, rupee appreciation (~6-8 points of reported biosimilars growth).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results, presentation and earnings call, results-day news, broker notes dated 5-Nov-2026, and the 5-Nov closing price (Screener.in daily series). Syngene is valued at its 30-Oct-2026 close (the last on file before the update) and Bicara at ~US$8.5 (post 28-Oct-2026).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`BIOCON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}; EPS chg ${epsChg.map(x => x.toFixed(1)).join('/')}`);
