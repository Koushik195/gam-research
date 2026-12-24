// Ratnamani Metals & Tubes Q2FY27 results update (dated 9-Nov-2026, the trading day after the Friday 6-Nov-2026 results and
// call; 8-Nov was the one-hour Diwali Muhurat session, so the first full trading day after the results was Monday 9-Nov).
// March year-end (annual report FY26: "year ended March 31, 2026"), so Jul-Sep 2026 is Q2FY27.
// Writes data/raw/RATNAMANI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/RATNAMANI.json; old estimates are the initiation's (history.json); old drivers and the implied Q2
// path come from the frozen initiation (versions/2026-09-30-initiation.json, public/frozen/RATNAMANI.json).
// Usage: node src/model.js RATNAMANI && node tools/authoring/RATNAMANI.update-Q2FY27.js && node src/model.js RATNAMANI
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RATNAMANI', 'research');
const rd = p => JSON.parse(fs.readFileSync(p, 'utf8'));
const M = rd(path.join(ROOT, 'data', 'models', 'RATNAMANI.json'));
const H = rd(path.join(RD, 'history.json'));
const FZ = rd(path.join(ROOT, 'public', 'frozen', 'RATNAMANI.json'));
const A0 = rd(path.join(RD, 'versions', '2026-09-30-initiation.json')).assumptions;
const A = rd(path.join(RD, 'assumptions.json'));
const DATE = '2026-11-09';
if (M.meta.asOf !== DATE) throw new Error(`RATNAMANI model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
if (FZ.forecast.dcf.tp !== 3405 || A0.asOf !== '2026-09-30') throw new Error('frozen initiation copy is not the 30-Sep-2026 report');
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const f1 = v => v.toFixed(1);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const pct = (a, b) => (a / b - 1) * 100;
const sg = v => `${v >= 0 ? '+' : '−'}${f1(Math.abs(v))}%`;
// Close on 9-Nov-2026 (Screener daily series, NSE): ₹2,427.40; 6-Nov ₹2,455.90; 8-Nov Muhurat ₹2,411.60. The engine's weekly
// series ends at the 8-Nov point, so the note uses the 9-Nov close.
const PX0 = 2455.9, PX = M.price.lastDate === DATE ? M.price.last : 2427.4;
const up = pct(V.tp, PX);

// Sources (all public by the close on 9-Nov-2026). The presentation was filed on 6-Nov before the 17:00 IST call; the
// call recording was posted the same evening; the transcript was filed with the exchanges later.
const SRC = {
  ppt: { t: 'Ratnamani Metals & Tubes, Investor Presentation Q2 FY2026-27 (consolidated, standalone and subsidiary results; key developments), filed with BSE/NSE 6-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=8d9c9734-4079-46d0-8099-f73359538fd5.pdf' },
  call: { t: 'Ratnamani Q2FY27 earnings conference call, 6-Nov-2026 17:00 IST, hosted by Monarch Networth Capital (recording posted 6-Nov; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=cedbe3a2-6bbd-44d2-a58a-017b081cd81a.pdf' },
  res: { t: 'Ratnamani, unaudited results for the quarter and half year ended 30-Sep-2026, approved by the Board on 6-Nov-2026 (newspaper-publication filing, 7-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=f2efc020-889c-4c92-8397-a65853fd1501.pdf' },
  scr: { t: 'Screener.in quarterly results and Sep-2026 balance sheet (consolidated; EBITDA = operating profit excl. other income; profit and EPS to owners) and daily price series', url: 'https://www.screener.in/company/RATNAMANI/consolidated/' },
};

// GAM's implied Q2FY27 estimate: the initiation stated FY27E with Q1 known and a flat path for Q2-Q4 (standalone "Q2-Q4 avg
// ~Rs985 cr"; RFSS and RTL at their FY27E less Q1). So each line = (initiation FY27E - Q1FY27 actual) / 3: revenue, operating
// EBITDA, other income, depreciation and finance cost; tax plus minorities at the initiation's FY27E 35.5% of PBT.
const q1 = { rev: 971.63, ebitda: 179.79 - 17.59, oi: 17.59, dep: 36.21, int: 6.17, pbt: 137.41, pat: 82.2, eps: 11.72 };
const est = { rev: (F0.sales[0] - q1.rev) / 3, ebitda: (F0.ebitda[0] - q1.ebitda) / 3, oi: (F0.otherIncome[0] - q1.oi) / 3, dep: (F0.dep[0] - q1.dep) / 3, int: (F0.interest[0] - q1.int) / 3 };
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * (1 - A0.taxRate[0] / 100); est.eps = est.pat / sh;
// Actuals (presentation p.7; owners' profit and EPS from Screener / the results: NCI Rs31.8 cr).
const act = { rev: 1347.51, ebitda: 219.85 - 31.02, oi: 31.02, dep: 37.02, int: 9.01, pbt: 173.82, pat: 101.56, eps: 14.49 };
const ly = { rev: 1191.69, ebitda: 238.15 - 26.91, oi: 26.91, dep: 32.04, int: 6.67, pbt: 199.44, pat: 136.2, eps: 19.43 };
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA excl. other income (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Depreciation (₹ cr)', a: act.dep, e: est.dep, c: null, y: ly.dep, q: q1.dep, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: ly.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0', note: 'After minorities of ₹31.8 cr (Q1 ₹24.9 cr)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation's "Q2-Q4 average ~₹985 cr" for the standalone business), with tax plus minorities at the FY27E ${A0.taxRate[0]}% of PBT. EBITDA on the Screener basis, excl. other income (company EBITDA incl. other income: ₹219.9 cr, 16.3%). Consolidated PAT before minorities ₹133.3 cr. No pre-results consensus or broker preview was found in public sources.`,
  src: [SRC.ppt, SRC.res, SRC.scr],
};

// Business lines (presentation pp.5-7 and the call): revenue Q2FY27 / Q1FY27 / Q2FY26 (₹ cr).
const BL = [['Standalone pipes and tubes', 1104.40, 740.78, 939.56], ['Ratnamani Finow Spooling (51%)', 156.96, 119.63, 110.37], ['Ravi Technoforge (75%)', 98.61, 97.35, 95.6], ['Eliminations and other subsidiaries', 1347.51 - 1104.40 - 156.96 - 98.61, 971.63 - 740.78 - 119.63 - 97.35, null]];
// Profit lines: standalone EBITDA incl. other income, standalone PAT, RFSS EBITDA, RTL EBITDA (Q2FY27 / Q1FY27 / Q2FY26).
const PL = [['Standalone EBITDA incl. other income', 138.77, 105.18, 173.69], ['Standalone PAT', 79.57, 54.06, 108.19], ['RFSS EBITDA', 85.9, 64.4, 36.05], ['RTL EBITDA', 11.61, 13.05, 12.62]];
const nul = (a, b) => (a == null || b == null || a <= 0 || b <= 0 ? null : r1(pct(a, b))); // eliminations swing sign: no %
const ops = {
  verticalsHead: 'Revenue by business (₹ cr)', geosHead: 'Profit by business and consolidated (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: BL.map(([k, a, q, y]) => [`${k} (${a < 0 ? '−' : ''}₹${n0(Math.abs(a))} cr)`, nul(a, q), nul(a, y)]).concat([[`Consolidated (₹${n0(act.rev)} cr)`, r1(pct(act.rev, q1.rev)), r1(pct(act.rev, ly.rev))]]),
  geos: PL.map(([k, a, q, y]) => [`${k} (₹${n0(a)} cr)`, r1(pct(a, q)), r1(pct(a, y))]).concat([
    [`Operating EBITDA, consolidated (₹${n0(act.ebitda)} cr)`, r1(pct(act.ebitda, q1.ebitda)), r1(pct(act.ebitda, ly.ebitda))],
    [`PAT to owners, consolidated (₹${n0(act.pat)} cr)`, r1(pct(act.pat, q1.pat)), r1(pct(act.pat, ly.pat))],
  ]),
  kpis: [
    ['Standalone order book (₹ cr)', '2,600+', '2,000+', '+30% QoQ: stainless ~₹1,000 cr, carbon steel ~₹1,700 cr; ~20% US orders billed DDP (tariff and freight inside the value)'],
    ['RFSS order book (₹ cr)', '3,000+', '550 (May-26)', 'Includes the ~₹2,700 cr export order (Aug-26); room for ₹40-50 cr more this year'],
    ['Standalone EBITDA margin excl. other income (%)', f1((138.77 - 36.22) / 1104.4 * 100), f1((105.18 - 25.43) / 740.78 * 100), `${f1((173.69 - 33.81) / 939.56 * 100)}% in Q2FY26; Q3 "around same level" (CEO)`],
    ['Consolidated other expenses (₹ cr)', '283', '188', 'Q2FY26 ₹163 cr: ocean freight, US duty on DDP exports, local transport'],
    ['Carbon-steel bidding pipeline (₹ cr)', '5,000+', '–', 'Line pipe and in-plant piping; Middle East orders "middle or end of next year" (CEO)'],
    ['Current investments / borrowings (₹ cr)', '276 / 366', '644 / 318 (Mar-26)', 'Working capital rose (inventory, deferred export shipments); H1 operating cash flow negative (call)'],
    ['New capacity commissioned', 'Spiral Mill-3, 3LPE', '–', '18 m pipes, 100 kt a year (Kutch); 25 lakh sq m coating (Odisha); RFSS bends from Q3FY27'],
    ['Credit rating, standalone', 'CRISIL AA+/Stable', 'CRISIL AA/Positive', 'Upgraded; RFSS CRISIL AA (from AA-); RTL CARE A+ (from A)'],
  ],
  src: [SRC.ppt, SRC.call, SRC.scr],
};

const quotes = [
  ['Manoj Sanghvi, CEO', 'The key exception has been freight and forwarding expenses, which have increased significantly due to the prevailing geopolitical uncertainties and their impact on global logistics.', 'call'],
  ['Manoj Sanghvi, CEO', 'So, your actual FOB value is maybe say INR100 crores. However, your selling price is INR160 crores, INR60 crores being your cost as other expense.', 'call'],
  ['Manoj Sanghvi, CEO', 'Every order, the price is fixed, there is no pass-on.', 'call'],
  ['Manoj Sanghvi, CEO', 'However, yes, third quarter also, we feel that it will be around same level.', 'call'],
  ['Manoj Sanghvi, CEO', 'Next year, definitely, we will be somewhere on the upwards of 15%.', 'call'],
  ['Vimal Katta, CFO (on RFSS margins)', 'Sustainable, but long-term margin should be 25%-30% at EBITDA level.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const ech = i => r1(pct(ne[i], oe[i]));
const gr = v => v.map((x, i, a) => r1(pct(x, i ? a[i - 1] : 3689))); // standalone growth on FY26's ₹3,689 cr
const p2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const line = (S, key) => S.revenueBuild.lines.find(l => l.key === key).values;
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [ // ₹'000 cr so the page's one-decimal driver format reads cleanly
    ['Standalone revenue growth (%)', gr(line(A0, 'sa')), gr(line(A, 'sa'))],
    ['Standalone EBITDA margin (%)', A0.minorityBuild.saMargin, A.minorityBuild.saMargin],
    ['RFSS EBITDA margin (%)', A0.minorityBuild.rfssMargin, A.minorityBuild.rfssMargin],
    ['Tax + minorities (% of PBT)', A0.taxRate, A.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const rating = up >= 15 ? 'BUY' : up >= -5 ? 'HOLD' : 'SELL';
const saM = (138.77 - 36.22) / 1104.4 * 100, rfss = A.minorityBuild.rfssMargin, saN = A.minorityBuild.saMargin, saO = A0.minorityBuild.saMargin;
const out = {
  symbol: 'RATNAMANI', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-06', price: PX, priceDate: DATE,
  rating, tp: V.tp, upside: r1(up), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Orders up 30%, but freight and US duty cut the standalone margin to ${f1(saM)}%. EPS cut ${Math.round(Math.abs(ech(2)))}-${Math.round(Math.abs(ech(0)))}%, target ₹${n0(V.tp)}, BUY retained`,
  verdict: `Revenue ${f1(pct(act.rev, est.rev))}% above our path, but operating EBITDA ${f1(-pct(act.ebitda, est.ebitda))}% and profit to owners ${f1(-pct(act.pat, est.pat))}% below it. We cut FY27-29E EPS by ${Math.abs(ech(0))}% / ${Math.abs(ech(1))}% / ${Math.abs(ech(2))}% and the target by ${Math.abs(Math.round(pct(V.tp, prev.tp)))}% to ₹${n0(V.tp)}; at ₹${p2(PX)} the stock offers ${Math.round(up)}% upside: BUY, on a multiple that leaves little room for another miss.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, ly.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), above our ₹${n0(est.rev)} cr path: standalone ${sg(pct(1104.4, 939.56))} YoY to ₹1,104 cr as carbon-steel volumes recovered and US exports shipped. US orders are billed delivered, duty paid, so the 50% US tariff and the freight sit inside revenue: a ₹100 cr order at the factory gate is billed at about ₹160 cr (CEO).`,
    `Operating EBITDA ₹${n0(act.ebitda)} cr at ${f1(mg(act))}% (our ${f1(mg(est))}%; ${f1(mg(ly))}% a year ago). The standalone margin excl. other income fell to ${f1(saM)}% (Q1 10.8%; 14.9% a year ago) on freight, duty and logistics costs that fixed-price orders cannot pass on. RFSS carried the group: revenue ₹157 cr, EBITDA ₹86 cr (54.7%), PAT ₹65 cr, 49% of it to the minority partner. PAT to owners ₹${n0(act.pat)} cr (${sg(pct(act.pat, ly.pat))} YoY).`,
    'Orders are the good news: standalone book ₹2,600+ cr (+30% QoQ; stainless ~₹1,000 cr, carbon ~₹1,700 cr), RFSS ₹3,000+ cr; Spiral Mill-3 (18 m pipes) and the Odisha coating plant are running; a Safran aerospace frame agreement and nuclear tube orders. Guidance held: FY27 standalone ₹4,000-4,200 cr, consolidated ₹5,000-5,200 cr.',
    `What changed: margins. Management sees Q3 "around same level" and next year "upwards of 15%" on its own definition, which includes ~3 points of other income. We cut the standalone margin to ${saN.map(f1).join(' / ')}% (was ${saO.map(f1).join(' / ')}%), lift revenue 4-5% and RFSS margins; EPS ${ech(0)}% / ${ech(1)}% / ${ech(2)}%. The ${pe.mult}x Sep-28E P/E is unchanged.`,
  ],
  results, ops, quotes,
  view: [
    `The initiation's BUY rested on two things: the standalone business recovering into its new capacity, and RFSS turning its export order into profit. RFSS is ahead of plan: H1 revenue ₹277 cr at a 54% margin against our ₹600 cr at 35% for the year. The standalone business recovered in volume but not in profit: Q2 revenue was ₹1,104 cr (we had assumed ~₹985 cr a quarter), yet its operating margin was ${f1(saM)}%, against 14.9% a year ago and the 15-17% of FY25-26.`,
    'Part of the margin fall is arithmetic and part is real. Arithmetic: on US orders billed duty-paid, a ₹100 cr order shows ₹160 cr of revenue and ₹60 cr of extra cost, so the same rupee profit sits on 60% more revenue; about 20% of the book is US, and management says profit per tonne is "similar". Real: ocean freight, local transport and oil-linked costs rose on fixed-price orders with no pass-through clause, and some finished export pipe waited for ships. Management expects these costs to stay for 6-12 months, so we do not model a quick recovery.',
    `New numbers: FY27E revenue ₹${n0(F.sales[0])} cr (+${f1(pct(F.sales[0], old.sales[0]))}%), at the bottom of the consolidated guide; standalone ₹3,950 cr, just under its ₹4,000-4,200 cr guide (itself down from the ₹4,800-5,000 cr budget of May). EBITDA ₹${n0(F.ebitda[0])} cr (${f1(F.ebitda[0] / F.sales[0] * 100)}%, was ${f1(old.ebitda[0] / old.sales[0] * 100)}%). RFSS FY27E ₹640 cr at ${rfss[0]}% (H2 at 40%), then ${rfss[1]}% / ${rfss[2]}% (management: 25-30% long term), which lifts minorities to ~₹109-118 cr a year. FY28-29E revenue +${f1(pct(F.sales[1], old.sales[1]))}% / +${f1(pct(F.sales[2], old.sales[2]))}% on the bigger book; EBITDA ${f1(pct(F.ebitda[1], old.ebitda[1]))}% / ${f1(pct(F.ebitda[2], old.ebitda[2]))}%. Working capital rose (current investments down from ₹644 cr to ₹276 cr in H1), so treasury income is lower.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)} (was ₹${r1(pe0.metric)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA ₹${n0(ev.metric)} cr, plus net cash`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple: ${pe.mult}x P/E on Sep-28E EPS to owners, from the stock's own one-year-forward P/E median since Apr-2021 moved by the steel-pipe peers' five-year re-rating; higher freight for a few quarters does not change that evidence. Sep-28E EPS falls ${f1(-pct(pe.metric, pe0.metric))}%, so the target falls to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(up)}% above the 9-Nov-2026 close of ₹${p2(PX)} (₹${p2(PX0)} on 6-Nov; ₹${p2(prev.price)} at initiation). The stock trades at ${f1(PX / pe.metric)}x our Sep-28E EPS. The flag from the initiation stands: the median rests on 30-55x readings since Apr-2023; at 22x, the top of the FY22-23 band, the value would be ₹${n0(22 * pe.metric)}. The DCF (₹${n0(dcf.value)}) says the cash flows alone do not support the price.`,
    scen: [['Bear', SC.bear.tp, `${pe.multiple ? pe.multiple.bear : 23.5}x: freight and duty costs persist, projects slip, RFSS margins fall to ~20%, margin 200 bp lower`], ['Base', V.tp, `${pe.mult}x Sep-28E`], ['Bull', SC.bull.tp, `${pe.mult}x on bull earnings: freight normalises in FY28, Middle East and water projects restart, RFSS order at high margins`]],
  },
  risks: [
    'Margins: freight and logistics costs stay high beyond the 6-12 months management expects; fixed-price orders absorb input-cost rises.',
    'US trade: ~20% of the order book is US orders under a 50% tariff; a change in US policy moves both demand and reported revenue.',
    'Working capital and cash: inventory built up as export shipments slipped; H1 operating cash flow was negative and current investments fell to ₹276 cr.',
    'RFSS: margins revert to the 25-30% long-term level faster, or the expansion and the ₹2,700 cr export order slip; 49% of its profit goes to minorities.',
    'Upside: utilisation and margin recover faster on the larger book; Middle East line-pipe and water projects restart; nuclear and aerospace orders scale.',
    'Valuation: the 38.5x multiple rests on the post-2023 regime; a de-rating toward the FY22-23 band would cut the value by about 40%.',
  ],
  estimates,
  keyFinNote: 'PAT and EPS to owners, after minorities (49% of RFSS and 25% of RTL); in our forecasts the minorities sit in the tax line. FY26 DPS as derived from Screener (declared dividend ₹10 a share).',
  asOfNote: 'Written with information public by the close on 9-Nov-2026: the 6-Nov-2026 results and investor presentation, the earnings call held at 17:00 IST on 6-Nov-2026 (recording posted the same day), and the 9-Nov-2026 closing price (Screener.in daily series; 8-Nov-2026 was the one-hour Diwali Muhurat session). Q2FY27 figures are not yet in the model\'s quarterly tables (engine 45-day rule); they are carried in this note.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RATNAMANI Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate} (model ${M.price.last} on ${M.price.lastDate}), upside ${out.upside}%, bull ${out.bull} bear ${out.bear}; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} (${f1(mg(est))}%) oi ${f1(est.oi)} dep ${f1(est.dep)} int ${f1(est.int)} PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} EPS ${est.eps.toFixed(2)}; act margin ${f1(mg(act))}; EPS ${oe.map(v => v.toFixed(2)).join('/')} -> ${ne.map(v => v.toFixed(2)).join('/')} (${[0, 1, 2].map(ech).join('/')}%); Sep-28E EPS ${r1(pe0.metric)} -> ${r1(pe.metric)}; at 22x ${Math.round(22 * pe.metric)}`);
