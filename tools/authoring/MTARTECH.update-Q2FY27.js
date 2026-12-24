// MTARTECH Q2FY27 results update (dated 30-Oct-2026, the trading day after the 29-Oct-2026 results).
// Writes data/raw/MTARTECH/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/MTARTECH.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js MTARTECH && node tools/authoring/MTARTECH.update-Q2FY27.js && node src/model.js MTARTECH
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'MTARTECH', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'MTARTECH.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`MTARTECH model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 30-Oct-2026). Results were filed after market on 29-Oct-2026 (results-day
// news at 18:03 IST); the presentation was filed and the call held on 30-Oct-2026 at 11:00 IST.
const SRC = {
  ppt: { t: 'MTAR Q2 & H1FY27 investor presentation, filed with BSE/NSE 30-Oct-2026 (as filed; management said on the call that the sector split would be corrected and re-filed)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a4582cab-46e9-4389-95c5-1499fe9b3fcb.pdf' },
  call: { t: 'MTAR Q2 & H1FY27 earnings call, 30-Oct-2026 11:00 IST (recording on mtar.in; transcript filed with BSE/NSE later)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/315a79b0-dc7d-4251-a6c8-3bb01c937c99.pdf' },
  news: { t: 'Sahi.com, "MTAR Technologies reports Q2 revenue of ₹400 crore versus ₹135 crore YoY", 29-Oct-2026 18:03 IST', url: 'https://www.sahi.com/news/mtar-technologies-reports-q2-revenue-of-400-crore-versus-135-crore-yoy' },
  scr: { t: 'Screener.in consolidated quarterly results and price series (30-Oct-2026 close)', url: 'https://www.screener.in/company/MTARTECH/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the path in the initiation (assumptions.businessLines, 30-Sep-2026).
// Clean energy at Q1's run-rate (₹220.8 cr: the initiation's FY27E was "roughly Q1's run-rate x 4", Phase 2 only
// from October); nuclear at Q1's level (₹3.2 cr: execution "starts in H2FY27"); A&D and products = an even split of
// what FY27E left after Q1 (A&D (210-36.3)/3, products (380-100.4)/3). EBITDA margin 24.0% (FY27E). Other income
// (20-7.9)/3, depreciation (50-9.7)/3 (FY27E ~₹50 cr), interest ₹13.5 cr a quarter, tax 25.5%, 3.076 cr shares.
const est = { rev: 220.8 + 3.2 + (210 - 36.3) / 3 + (380 - 100.4) / 3 };
est.ebitda = est.rev * 0.24; est.oi = (20 - 7.9) / 3; est.dep = (50 - 9.7) / 3; est.int = 13.5;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.745; est.eps = est.pat / 3.076;
const act = { rev: 406.8, gp: 190.3, ebitda: 99.2, oi: 8.5, dep: 11.1, int: 16.2, pbt: 80.3, pat: 59.8, eps: 19.45 };
const q1 = { rev: 360.7, gp: 164.2, ebitda: 85.1, pbt: 67.4, pat: 50.2, eps: 16.33 };
const ly = { rev: 135.6, gp: 69.4, ebitda: 17.0, pbt: 5.7, pat: 4.2, eps: 1.38 };
const mg = o => o.ebitda / o.rev * 100, gm = o => o.gp / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: 'Gross margin (%)', a: gm(act), e: null, c: null, y: gm(ly), q: gm(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n1' },
    { k: 'EBITDA margin (%)', a: mg(act), e: 24.0, c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n1' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: clean energy at Q1's run-rate, nuclear at Q1's level, A&D and products an even split of the rest of FY27E, EBITDA margin 24.0%; other income ₹4.0 cr, depreciation ₹13.4 cr, interest ₹13.5 cr, tax 25.5%. No pre-results consensus was found in the time available. Q2 other income ₹8.5 cr (forex ₹2.3 cr), depreciation ₹11.1 cr, finance cost ₹16.2 cr, tax 25.4%.`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Sector and geography growth (reported ₹, not constant currency: the page's column labels are TCS's). Q2 = H1 less
// Q1 from the 30-Oct deck; clean energy and products are shown together because ~₹60 cr moved between them (call).
// Export share: Q2 75%, H1 78% -> Q1 ~81%. Q2FY26 splits not disclosed in the deck, so YoY is blank.
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [['Civil nuclear (₹5.5 cr)', g(5.5, 3.2), null], ['Aerospace & defence (₹43.9 cr)', g(43.9, 36.3), null], ['Clean energy + products (₹357.4 cr)', g(357.4, 321.2), null], ['Total (₹406.8 cr)', g(406.8, 360.7), 200.0]],
  geos: [['Export (₹305 cr, 75%)', g(406.8 * 0.75, 0.78 * 767.5 - 406.8 * 0.75), null], ['Domestic (₹102 cr, 25%)', g(406.8 * 0.25, 767.5 * 0.22 - 406.8 * 0.25), null]],
  kpis: [
    ['Note on the tables above', 'Reported ₹', '', 'Growth columns are reported-rupee QoQ / YoY (MTAR has no CC reporting); sector YoY not disclosed'],
    ['Order book (₹ cr)', '5,976.5', '5,143.3', 'Inflow ₹1,207.2 cr in Q2; record ₹4,102 cr in H1 (MD)'],
    ['Clean energy order book (₹ cr)', '4,075.5', '3,431', 'Fuel cells, hydel, data-centre assemblies (SLB ₹45 cr first articles)'],
    ['Civil nuclear order book (₹ cr)', '~820', '684', 'Kaiga 5&6, Gorakhpur; ₹134 cr refurbishment orders in Q2'],
    ['Sector revenue H1 (₹ cr): nuclear / A&D', '8.7 / 80.2', '3.2 / 36.3', 'Q2 ≈ ₹5.5 cr / ₹43.9 cr'],
    ['Sector revenue H1 (₹ cr): clean / products', '~495 / ~184', '220.8 / 100.4', 'As reported 554.7 / 123.8; ~₹60 cr of box builds to move to products (call)'],
    ['Export share of revenue (%)', '75', '', 'H1: 78%'],
    ['Gross margin (%)', '46.8', '45.5', 'Better product mix'],
    ['Net working capital (days)', '50', '82', '172 at Mar-2026; CFO targets ~100 by Mar-2027, ~150 long term'],
    ['Cash from operations H1 (₹ cr)', '350.0', '', 'H1FY26: ₹39.8 cr; advances and better payment terms'],
    ['Debt / investments (₹ cr)', '465 / 358', '424 / 379', 'Net debt ~₹107 cr (CFO, 30-Oct)'],
    ['Capex (₹ cr)', '~400 in FY27', '', '₹500 cr programme (₹350 cr fuel cells), 75% debt-funded'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['P Srinivas Reddy, MD', 'We expect this momentum to continue into the second half of the fiscal year with H2 of FY27 anticipated to be stronger than H1.', 'call'],
  ['P Srinivas Reddy, MD', 'We have given certain guidance initially at 80% revenue growth and 24% EBITDA margin ... we are confident that we\'ll be on the higher side in terms of the guidance.', 'call'],
  ['P Srinivas Reddy, MD', 'The Phase 2 capacity ... is about 30% higher than our existing capacity. And the multi-fold expansion ... should be ready by June of next year.', 'call'],
  ['P Srinivas Reddy, MD', 'We can expect certain revenues coming in, in this year, but the majority of the revenues will kick in from FY28 onwards, going up to FY29 and FY30. (civil nuclear)', 'call'],
  ['P Srinivas Reddy, MD', 'It should be close to about INR500 crores. (products revenue, FY27)', 'call'],
  ['Gunneswara Rao, CFO', 'By end of this financial year, we are targeting 100. In the long-term, our goal is to maintain at around 150 days. (working capital)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Clean energy revenue (₹ cr)', [877, 1365, 1850], [1020, 1500, 1950]],
    ['Products & others revenue (₹ cr)', [380, 520, 700], [480, 650, 850]],
    ['Civil nuclear revenue (₹ cr)', [110, 230, 300], [60, 230, 300]],
    ['Aerospace & defence revenue (₹ cr)', [210, 330, 450], [190, 330, 450]],
    ['Capex (₹ cr)', [350, 250, 200], [400, 150, 150]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'MTARTECH', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-29', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Record quarter, ahead of our path; FY27E revenue to +100% as H2 builds. Target up 13%, BUY',
  verdict: `A clear beat: revenue 8% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, margin 24.4%. We raise FY27-29E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% / ${Math.round((ne[1] / oe[1] - 1) * 100)}% / ${Math.round((ne[2] / oe[2] - 1) * 100)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}); at ₹${n0(M.price.last)} the stock offers ${up}% upside: BUY.`,
  takeaways: [
    `Revenue ₹${act.rev} cr (+200% YoY, +12.8% QoQ), the highest ever and ~8% above our implied ₹${r1(est.rev)} cr; H1 ₹767.5 cr is already 49% of our old FY27E. EBITDA ₹${act.ebitda} cr, margin 24.4% (Q1 23.6%) on a better mix (gross margin 46.8%). PAT ₹${act.pat} cr (+19% QoQ) vs our ₹${r1(est.pat)} cr.`,
    'Order book ₹5,976.5 cr (Q1: ₹5,143 cr) after ₹1,207 cr of Q2 inflow; nuclear book ~₹820 cr, clean energy ₹4,076 cr. Working capital fell to 50 days (172 in Mar-2026) on customer advances; H1 operating cash flow ₹350 cr.',
    'Management keeps the 80% / 24% guidance formally but says it will be "on the higher side" and that H2 will be stronger than H1; products should reach ~₹500 cr in FY27. Nuclear revenue mostly from FY28, and Phase 3 fuel-cell capacity is now due by Jun-2027 (we had Mar-2027).',
    `What changed: FY27E revenue to ₹${n0(F.sales[0])} cr (+100%, was +80%) and margins +50 bp; FY28E clean-energy growth trimmed for the later Phase 3. The 68.5x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the initiation thesis that capacity, not demand, is the constraint: the order book grew ₹830 cr in the quarter even after record sales, and the customer advances that cut working capital to 50 days show how tight supply is. The beat came from products and clean energy; nuclear (₹5.5 cr) and A&D (₹44 cr) are still small and back-ended.',
    `We now model FY27E revenue of ₹${n0(F.sales[0])} cr (+100%): H2 ₹982 cr, 28% above H1, with Phase 2 fuel-cell capacity (+30%) from end-November and products at ~₹480 cr. We cut FY27E nuclear to ₹60 cr (was ₹110 cr) because management now puts most of the Kaiga and refurbishment revenue in FY28-30, and A&D to ₹190 cr.`,
    `Our FY28E revenue rises only 11% (vs the initiation) to ₹${n0(F.sales[1])} cr despite the higher base, because Phase 3 slips by about a quarter: clean energy grows 47% (was 56%). EBITDA margin 24.5% / 25.0% / 25.5% (FY27-29E, each +50 bp) on operating leverage; capex ₹400 cr in FY27E, then ₹150 cr a year; interest higher as capex is 75% debt-funded.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and multiple (68.5x P/E on Sep-28E EPS, derived at initiation from MTAR's own forward-P/E history and the defence peer set's re-rating); one month on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${up}% above the 30-Oct-2026 close of ₹${n0(M.price.last)}. The stock had fallen from ₹7,797 at initiation to ₹6,460 on 23-Oct before the results; the cut in price and the rise in estimates widen the upside, but it rests on a high multiple and one customer.`,
    scen: [['Bear', SC.bear.tp, '47x: Bloom slows orders or shifts share, margin ~20%'], ['Base', V.tp, '68.5x Sep-28E'], ['Bull', SC.bull.tp, '100.5x: Phase 3 fills, data-centre and nuclear ramp, margin ~27%']],
  },
  risks: [
    'Customer concentration: Bloom Energy was 72% of FY26 revenue; any order slowdown or second-sourcing (a South Korean supplier exists) hits revenue and margin.',
    'Execution: Phase 2 (end-Nov-2026), data-centre plant (Dec-2026/Mar-2027) and Phase 3 (Jun-2027) must arrive on time; the Phase 3 date has already moved.',
    'Disclosure: management said on the call that ~₹60 cr of Q2 revenue and order inflow was booked under the wrong sector in the 30-Oct presentation and would be corrected.',
    'Nuclear and defence timing: Kaiga, refurbishment and LCA actuator orders (~₹150 cr) are lumpy and depend on government schedules.',
    'Valuation: at 68.5x forward earnings, a derating to the peer range would cut the target sharply (bear case).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 30-Oct-2026: the results filed on 29-Oct-2026, the presentation and earnings call of 30-Oct-2026, results-day news and the 30-Oct closing price (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`MTARTECH Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${r1(est.rev)} PAT ${r1(est.pat)} vs act ${act.rev} / ${act.pat}`);
