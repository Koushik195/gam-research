// KPIL Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 results and call).
// Writes data/raw/KPIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/KPIL.json; the old estimates are the initiation's (history.json).
// Usage: node src/model.js KPIL && node tools/authoring/KPIL.update-Q2FY27.js && node src/model.js KPIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'KPIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'KPIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`KPIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 6-Nov-2026 close). The investor presentation and transcript were not fetched;
// figures are from Screener.in's quarterly table (filed results), the PTI results report and a call summary.
const SRC = {
  pti: { t: 'PTI, "Kalpataru Projects International reports 23 pc growth in Q2 net profit; orderbook at Rs 71,846 cr", 5-Nov-2026 20:43 IST (company press release)', url: 'https://www.theweek.in/wire-updates/business/2026/11/05/kalpataru-projects-international-reports-23-pc-growth-in-q2-net-profit-orderbook-at-rs-rs-71-846-cr.html' },
  call: { t: 'KPIL Q2FY27 earnings call, 5-Nov-2026, as summarised by CompoundingAI (6-Nov-2026)', url: 'https://compoundingai.in/market-news/kpil-q2-fy27-earnings-call' },
  fil: { t: 'KPIL Q2FY27 results filing (consolidated and standalone, segment results), 5-Nov-2026, as tabulated by CompoundingAI', url: 'https://compoundingai.in/market-news/kpil-q2-fy27-results-analysis' },
  scr: { t: 'Screener.in quarterly results, consolidated (EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/KPIL/consolidated/' },
};

// GAM's implied Q2 estimate: the initiation's FY27E (revenue Rs29,890 cr, EBITDA margin 8.7%, other income
// Rs26 cr a quarter after Q1, finance costs Rs360 cr, depreciation Rs569 cr, tax 27.5%) less Q1FY27 actuals,
// spread over the last nine months in FY26's seasonal pattern: nine-month revenue Rs23,482 cr = +12.0% on
// Q2-Q4 FY26 (Rs20,972 cr), so Q2 = Q2FY26 Rs6,529 cr x 1.12; EBITDA margin 8.7% (the stated nine-month need);
// finance costs (360 - 82) / 3; depreciation (569 - 137) / 3.
const g9 = (29890 - 6408) / (6529 + 6665 + 7778);
const est = { rev: 6529 * g9, oi: 26, int: (360 - 82) / 3, dep: (569 - 137) / 3 };
est.ebitda = est.rev * 0.087; est.pbt = est.ebitda + est.oi - est.int - est.dep; est.pat = est.pbt * (1 - 0.275); est.eps = est.pat / sh;
const act = { rev: 7004, ebitda: 581, oi: 44, int: 91, dep: 137, pbt: 398, pat: 292, eps: 16.92 };
const q1 = { rev: 6408, ebitda: 562, oi: 77, int: 82, dep: 137, pbt: 420, pat: 312, eps: 18.16 };
const ly = { rev: 6529, ebitda: 561, oi: 23, int: 137, dep: 126, pbt: 322, pat: 237, eps: 14.06 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, attributable (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E after Q1 (nine-month revenue +${r1((g9 - 1) * 100)}% YoY applied to Q2FY26; EBITDA margin 8.7%; finance costs and depreciation spread evenly; tax 27.5%). Finance costs ₹91 cr (GAM ₹93 cr, Q2FY26 ₹137 cr). No pre-results consensus figure was found. Q2 EBITDA includes an LNG project expense of a little over US$2 m (~₹20 cr) and Linjemontage IPO costs. Comparable revenue growth (without Brazil and road SPVs) +13%.`,
  src: [SRC.scr, SRC.pti, SRC.fil],
};

const ops = {
  verticals: [
    ['Consolidated revenue (₹7,004 cr)', 9.3, 7.3], ['Comparable revenue (ex Brazil, road SPVs)', null, 13], ['Standalone revenue', null, 14.7],
    ['EPC segment revenue (EBIT +41%)', null, 10.0], ['Buildings & factories', null, 20], ['Oil & gas', null, 58],
  ],
  geos: [
    ['H1FY27 consolidated (₹13,412 cr)', null, 6], ['H1FY27 comparable', null, 11], ['H1 T&D ex-Brazil (~₹6,000 cr)', null, 8],
    ['H1 buildings & factories', null, 17], ['H1 oil & gas', null, 38], ['H1 PAT (₹603 cr)', null, 34],
  ],
  kpis: [
    ['Order book (₹ cr)', '71,846', '66,607', 'Record; 2.6x FY26 revenue. Middle East ~14%'],
    ['FY27 order inflow to date (₹ cr)', '~23,900', '–', '+60% YoY; plus ~₹5,000 cr L1. FY27 target raised to ₹35-36k cr (was ₹30k cr)'],
    ['Oil & gas order book (₹ cr)', '8,196', '3,985', 'UAE gas pipeline award (over ₹4,000 cr, 28-Sep)'],
    ['B&F order book (₹ cr)', '21,659', '19,602', ''],
    ['Water order book (₹ cr)', '~6,700', '7,208', 'Jal Jeevan ~₹4,500 cr; ~₹1,500 cr receivables, two-thirds overdue'],
    ['EPC segment EBIT margin (%)', '6.6', '–', '5.2% a year earlier (+145 bp)'],
    ['Net debt, consolidated (₹ cr)', '72', '917', '₹3,169 cr a year earlier; Linjemontage IPO ~₹570-650 cr to equity'],
    ['Net working capital (days)', '81 / 68', '–', 'Standalone / consolidated; FY27 target 80-82 standalone'],
    ['H1 capex (₹ cr)', '~600', '>250 (Q1)', 'FY27 guidance ~₹1,100 cr (was ~₹800 cr)'],
  ],
  src: [SRC.pti, SRC.call, SRC.fil],
};

const quotes = [
  ['Manish Mohnot, MD & CEO', 'The company has delivered another strong quarter, marked by robust revenue growth, margin expansion and healthy EPS growth.', 'pti'],
  ['Manish Mohnot, MD & CEO', 'On FY27 PBT: "much more than what we have budgeted" (PBT-margin guidance of +75 bp not formally revised).', 'call'],
  ['Manish Mohnot, MD & CEO', 'On high double-digit growth over the next two to three years: it "should not be a challenge"; FY28 at least 15% growth with better margins "will happen".', 'call'],
  ['Management', 'On 15-20% T&D growth over three to five years: "easily doable".', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const oldA = { growth: [10.1, 10.9, 11.3], margin: [8.7, 8.9, 9.0], oi: [155, 110, 115], int: [360, 400, 440] };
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
    ['Revenue growth (%)', oldA.growth, F.salesGrowth.map(r1)],
    ['Other income (₹ cr)', oldA.oi, F.otherIncome],
    ['Finance costs (₹ cr)', oldA.int, F.interest],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = V.upside, rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const chgE = i => r1((ne[i] / oe[i] - 1) * 100);
const out = {
  symbol: 'KPIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-05', price: M.price.last, priceDate: M.price.lastDate,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Order book at a record, profit up 23%, but revenue and margin behind our path. Estimates trimmed, HOLD',
  verdict: `A miss against our path: revenue 4% and EBITDA 9% below, PAT only 5% below, cushioned by lower interest and higher other income. We cut FY27E EPS by ${Math.abs(chgE(0))}% and FY28-29E by ${Math.abs(chgE(1))}-${Math.abs(chgE(2))}%; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${Math.round(up)}% upside: HOLD.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+7.3% YoY, +9.3% QoQ; +13% comparable without Brazil and road SPVs) against our ₹${n0(est.rev)} cr. Buildings & factories +20% and oil & gas +58% led; T&D ex-Brazil grew only 8% in H1 and water stays tied to Jal Jeevan collections.`,
    `EBITDA margin 8.3% (8.6% a year ago, 8.8% in Q1; our 8.7%): an LNG project expense of ~₹20 cr and Linjemontage IPO costs ran through the P&L; without them ~8.6%. PAT ₹${n0(act.pat)} cr (+23% YoY) rode on finance costs down 34% and other income up 88%.`,
    'Order book a record ₹71,846 cr (+8% QoQ) on ~₹23,900 cr of FY27 inflows (+60%) plus ~₹5,000 cr L1; the FY27 inflow target goes to ₹35-36k cr. Oil & gas book doubled to ₹8,196 cr on the UAE pipeline award. Net debt down to ₹72 cr.',
    'What changed: H1 revenue +6% makes our 10% for FY27E a stretch; we cut FY27E revenue 2% and margin 10 bp, raise other income (cash) and trim interest. The 16.5x Sep-28E P/E is unchanged; the order book supports FY28-29E, which move only ~1%.',
  ],
  results, ops, quotes,
  view: [
    'The quarter confirms both sides of our HOLD. Order intake is far better than we assumed: the oil & gas book, which we expected to shrink until FY29E, doubled in the quarter, and B&F intake keeps compounding. Execution is not keeping pace: reported revenue grew 6% in H1 and T&D, the largest business, only 8% excluding Brazil, against management\'s 20%+ hopes for the year.',
    `Revenue: we now model FY27E ₹${n0(F.sales[0])} cr (+${r1(F.salesGrowth[0])}%), i.e. +12% in H2 (was an implied +14%), inside management's ₹28,000-30,000 cr consolidated range but below its 15% comparable growth. FY28E +11.5% and FY29E +11.3%: oil & gas no longer declines in FY28E; T&D is lower on the H1 run-rate.`,
    'Margin and below: FY27E EBITDA margin 8.6% (was 8.7%), which needs 8.7% in H2; FY28-29E 8.9% / 9.0% unchanged. Other income rises to ₹190 / 140 / 145 cr on near-zero net debt and the Linjemontage IPO cash, finance costs fall to ₹355 / 380 / 420 cr (1.1-1.2% of revenue). The ~35% public stake in Linjemontage costs roughly ₹30 cr a year of attributable profit, which the interest on the IPO cash broadly offsets. Capex goes to ₹1,100 cr in FY27E.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke ?? 12.5)}%, terminal growth ${V.terminalGrowth ?? 5}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (16.5x P/E on Sep-28E consolidated EPS, from KPIL's own forward P/E history at initiation): five weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 6-Nov-2026 close of ₹${n0(M.price.last)}. The stock was flat on the results (₹1,371 on 5-Nov) and is little changed since our initiation (₹1,381).`,
    scen: [['Bear', SC.bear.tp, '15x: Middle East awards slip, fixed-price costs bite, Jal Jeevan provisions; margin 7.7-8.0%'], ['Base', V.tp, '16.5x Sep-28E'], ['Bull', SC.bull.tp, '19x: 13-14% growth on the record book, margin to 9.5%']],
  },
  risks: [
    'Execution: a record ₹71,846 cr book with H1 revenue +6% reported; T&D and water conversion are the swing factors.',
    'Jal Jeevan Mission receivables (~₹1,500 cr, two-thirds overdue) may need provisions.',
    'Fixed-price contracts (about half the book): steel, diesel and labour inflation; one-off project costs as in Q2 (LNG).',
    'Middle East (~14% of the book): geopolitical disruption and award delays.',
    'Upside risks: faster T&D execution on the domestic transmission cycle; PBT ahead of budget as management suggests.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 5-Nov-2026 results filing, press release and earnings call (as reported on 5-6 Nov), and the 6-Nov closing price (Screener.in). No pre-results consensus or post-results broker targets were collected.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`KPIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev}/${act.ebitda}/${act.pat}`);
