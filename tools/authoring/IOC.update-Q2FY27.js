// IOC Q2FY27 results update (dated 2-Nov-2026, the trading day after the 30-Oct-2026 results; call 31-Oct-2026).
// Writes data/raw/IOC/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/IOC.json; the old estimates are the initiation's (history.json events[0]) and the old
// quarterly path is read from the frozen initiation model (public/frozen/IOC.json).
// Usage: node src/model.js IOC && node tools/authoring/IOC.update-Q2FY27.js && node src/model.js IOC
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IOC', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IOC.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IOC.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-02';
if (M.meta.asOf !== DATE) throw new Error(`IOC model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, OF = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 2-Nov-2026 close).
const SRC = {
  ppt: { t: 'IndianOil investor presentation Q2 FY2026-27 (standalone financial and operational highlights), 30-Oct-2026', url: 'https://www.iocl.com/admin/uploads/IOCL_Investor_Presentation_FY26-27Q2.pdf' },
  call: { t: 'IndianOil Q2FY27 earnings call, 31-Oct-2026 (transcript on iocl.com)', url: 'https://www.iocl.com/admin/uploads/IOCL_Transcript_Q2_26-27.pdf' },
  nt: { t: 'NiftyTrader, 30/31-Oct-2026 (consolidated and standalone results, segment results, LPG buffer)', url: 'https://www.niftytrader.in/markets/indian-oil-q2-fy27-results-profit-lpg-risk/' },
  fpj: { t: 'Free Press Journal, 30-Oct-2026 16:49 IST (standalone results, EPS, H1)', url: 'https://www.freepressjournal.in/business/indian-oil-q2-fy27-results-standalone-net-profit-jumps-184-to-21630-crore-revenue-rises-30' },
  nk: { t: 'NewsKarnataka, 30-Oct-2026 (market estimate of standalone PAT ₹6,268 cr)', url: 'https://newskarnataka.com/business/indian-oil-q2-results-profit-surges-to-rs-21630-crore/30102026/' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit) and daily close for 2-Nov-2026', url: 'https://www.screener.in/company/IOC/consolidated/' },
};

// GAM's Q2 estimate: the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation said the
// rest of FY27 needed ~₹4,800/t of petroleum EBITDA every quarter, i.e. a flat Q2-Q4 path). Consolidated, ₹ cr.
const q1 = { rev: 266407, ebitda: 4062, oi: 1143, int: 1730, dep: 4408, pbt: -933, pat: -1624 };
const rest = k => (OF[k][0] - q1[k === 'sales' ? 'rev' : k === 'otherIncome' ? 'oi' : k === 'interest' ? 'int' : k]) / 3;
const est = { rev: rest('sales'), ebitda: rest('ebitda'), oi: rest('otherIncome'), int: rest('interest'), dep: rest('dep'), pat: rest('pat') };
est.pbt = est.ebitda + est.oi - est.int - est.dep; est.eps = est.pat / sh;
const act = { rev: 253967, ebitda: 33797, oi: 1322, int: 2499, dep: 4430, pbt: 28191, pat: 21408, sa: 21630 };
act.eps = act.pat / sh;
const y = { rev: 178628, ebitda: 16245, oi: 1356, pbt: 11104, pat: 7817, sa: 7610 }; y.eps = y.pat / sh;
q1.eps = q1.pat / sh; q1.sa = -2661;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: y.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JVs (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: null, f: 'n0' },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: null, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: null, f: 'n2' },
    { k: 'Standalone PAT (₹ cr)', a: act.sa, e: null, c: 6268, y: y.sa, q: null, f: 'n0', note: 'Consensus = market estimate reported by NewsKarnataka' },
  ],
  note: `Consolidated unless stated; revenue net of excise (Screener). GAM est. = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (EBITDA ₹${n0(est.ebitda)} cr a quarter, ~₹4,800/t of petroleum EBITDA). EPS on 1,377 cr shares outstanding net of treasury shares (reported consolidated EPS ₹15.16 uses 1,412 cr). Q2 includes a ₹6,948 cr inventory gain (Q1: an inventory loss). Consensus for standalone PAT only. Q1FY27 was a loss (PBT ₹(933) cr, PAT to owners ₹(1,624) cr, EPS ₹(1.18), standalone PAT ₹(2,661) cr), so QoQ change is not meaningful.`,
  src: [SRC.scr, SRC.nt, SRC.fpj, SRC.nk],
};

// ops.verticals / ops.geos: the page's two growth tables (headed "QoQ CC / YoY CC" for IT; here plain QoQ % / YoY %).
const g = (a, b) => (b ? r1((a / b - 1) * 100) : null);
const ops = {
  verticals: [
    ['Total sales volume (25.2 MMT)', g(25.228, 26.211), g(25.228, 24.262)],
    ['Petroleum products incl. exports (22.4)', g(22.367, 23.481), null],
    ['  Diesel (HSD, 9.0)', g(8.996, 10.866), null],
    ['  Petrol (MS, 4.4)', g(4.424, 4.522), null],
    ['  LPG (3.5)', g(3.470, 3.085), null],
    ['  Exports (1.2)', g(1.227, 0.939), null],
    ['Gas (1.93)', g(1.933, 1.873), null],
    ['Petrochemicals (0.86)', g(0.858, 0.768), null],
  ],
  geos: [
    ['Refinery throughput (18.1 MMT)', g(18.1, 19.2), g(18.1, 17.6)],
    ['Pipeline throughput (25.3 MMT)', g(25.3, 28.5), g(25.3, 24.1)],
    ['Seg. profit: petroleum (₹24,935 cr)', null, g(24935, 11269)],
    ['Seg. profit: petrochemicals (₹528 cr)', null, g(528, 168)],
    ['Seg. profit: gas (₹1,238 cr)', null, g(1238, 243)],
  ],
  kpis: [
    ['GRM, US$/bbl (net of SAED)', '18.52', '15.59', 'US$36.67 before SAED (Q1 36.10); Q2 inventory gain ~US$4-5/bbl'],
    ['Inventory gain (₹ cr)', '6,948', 'loss', 'Refining and marketing together; Q1 inventory loss ~US$3.5/bbl'],
    ['Standalone EBITDA (₹ cr)', '32,998', '2,332', 'PBT ₹26,617 cr (Q1 loss ₹3,274 cr)'],
    ['Capacity utilisation, refining (%)', '102.3', '109.4', 'Distillate yield 78.9% (80.2%)'],
    ['LPG under-recovery (₹/cylinder)', '184 (Sep)', '-', 'Oct 229; Nov ~309 and Dec ~370 guided'],
    ['Negative LPG buffer (₹ cr)', '32,506', '29,730', '₹7,243 cr of the ₹14,486 cr compensation booked in H1'],
    ['Standalone borrowings (₹ cr)', '1,16,578', '1,41,453', 'Gross debt/equity 0.54; net 0.35 after investments'],
    ['Indian crude basket (US$/bbl)', '96.2', '100.7', '~US$120 in October 2026'],
    ['Capex (₹ cr)', '12,162 (H1)', '6,461 (Q1)', 'FY27 budget ₹32,700 cr'],
  ],
  src: [SRC.ppt, SRC.call, SRC.nt],
};

const quotes = [
  ['Anuj Jain, Director (Finance)', 'High inventory gains and other multiple factors have contributed towards the profitability for the period.', 'call'],
  ['Anuj Jain, Director (Finance)', 'I would say that my refining margins are remaining range bound. It is the marketing margins which are affecting me in a major way.', 'call'],
  ['Anuj Jain, Director (Finance)', 'In September, it was Rs. 184 per cylinder, which went up to Rs. 229 per cylinder in the month of October. And going forward in the month of November, we see that it would be somewhere in the range of Rs. 309. In the month of December, and it may go to INR370 per cylinder.', 'call'],
  ['Anuj Jain, Director (Finance)', 'Whenever the prices go up, we definitely have inventory gains. And if the prices start coming down in times to come, we may have inventory losses also.', 'call'],
  ['Anuj Jain, Director (Finance)', 'Expected commissioning remains this financial year, but actual crude throughput will start coming in 5 to 6 months thereafter. So it\'s a gradual ramp-up.', 'call'],
  ['Nitin Kumar, ED (Corporate Finance)', 'The reduction in borrowing levels is primarily driven by higher profitability and favorable working capital changes.', 'call'],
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
    ['Petroleum EBITDA (₹/t)', [3800, 5600, 5900], [5200, 5600, 5900]],
    ['Petrochemicals EBITDA margin (%)', [8.5, 11.3, 12.1], [9.4, 11.3, 12.1]],
    ['Gas & other EBITDA margin (%)', [6.4, 5.5, 5.6], [8.0, 5.5, 5.6]],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), dcf = V.blend.methods.find(m => m.key === 'dcf'), so = V.blend.methods.find(m => m.key === 'sotp');
const out = {
  symbol: 'IOC', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-30', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'A windfall quarter, not a new run-rate: inventory gains and a brief crude dip. FY27E up, target ₹115, SELL retained',
  verdict: `A huge beat: EBITDA ₹${n0(act.ebitda)} cr against our ₹${n0(est.ebitda)} cr path. We raise FY27E EPS by ${Math.round((ne[0] / oe[0] - 1) * 100)}% but leave FY28-29E unchanged; the target rises to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${M.price.last} that is ${Math.round(-V.upside)}% downside: SELL.`,
  takeaways: [
    `Consolidated EBITDA ₹${n0(act.ebitda)} cr (Q1: ₹${n0(q1.ebitda)} cr) and PAT to owners ₹${n0(act.pat)} cr, 2.7x and 4x our path; standalone PAT ₹21,630 cr (+184% YoY) was 3.5x the street (₹6,268 cr); H1 PAT already exceeds our old full-year FY27E.`,
    'Why: a ₹6,948 cr inventory gain, GRM US$18.52/bbl (Q1 15.59), and marketing margins that turned positive while the Indian basket eased to US$85-95 in July-August. Gas (trading gains on LNG) and petrochemicals also beat.',
    'Volumes were soft: refinery throughput 18.1 MMT (102% utilisation), petroleum sales 22.4 MMT (-4.7% QoQ, monsoon diesel). Strong cash flow cut standalone borrowings by ₹24,875 cr to ₹1,16,578 cr.',
    'What did not change: the basket averaged ~US$120 in October, LPG under-recovery is guided up to ~₹370/cylinder by December and management expects inventory losses when crude falls. We lift FY27E but keep FY28-29E and the 3.5x EV/EBITDA SOTP; the stock already discounts a better H2 than we see.',
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that IOC earns well only in quarters when crude falls or holds while retail prices stay frozen, and that these quarters do not last. Q2 was one: crude eased from US$101 to US$96 (US$85-95 in July-August), product prices did not, and rising prices in September added a ₹6,948 cr inventory gain. Ex-inventory, EBITDA was still ~₹26,800 cr, so marketing margins were genuinely positive.',
    `The quarter does not change the mid-cycle view. October reversed it (basket ~US$120, LPG losses rising, ₹32,506 cr negative LPG buffer with half the ₹14,486 cr compensation already booked). We raise FY27E petroleum EBITDA to ₹5,200/t (was ₹3,800): H1 is in hand (~₹31,000 cr), and we assume ~₹3,800/t in H2. FY27E EBITDA rises ${Math.round((F.ebitda[0] / old.ebitda[0] - 1) * 100)}% to ₹${n0(F.ebitda[0])} cr and PAT to ₹${n0(F.pat[0])} cr; we also lift petrochemicals (PX-PTA commissioning) and gas for FY27E only, finance cost to ₹8,600 cr and lower the tax-plus-minorities rate to 27%.`,
    'FY28-29E stay at ₹5,600 / 5,900/t: the Panipat, Gujarat and Barauni expansions are 90-95% complete but crude intake comes 5-6 months after commissioning, so FY28E volumes are as modelled. The higher FY27E cash flow lowers net debt at Sep-27E, which is what lifts the target by ₹5.',
  ],
  valuation: {
    rows: [
      ['SOTP EV/EBITDA (primary)', '3.5x Sep-28E segment EBITDA, less Sep-27E net debt, listed stakes at 30-Sep market less 20%, less minorities', Math.round(so.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['DCF (cross-check)', `WACC ${r1(V.wacc)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the 3.5x multiple (IOC's own forward EV/EBITDA median since 2021, adjusted for the OMC/refiner de-rating) and the 30-Sep-2026 marks on the listed stakes and CPCL minorities; one quarter's windfall does not change the evidence. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(-V.upside)}% below the 2-Nov-2026 close of ₹${M.price.last} (up 3.4% on the day from ₹130.15). The DCF is above the price because it capitalises a 6% mid-cycle margin forever; we prefer the multiple.`,
    scen: [['Bear', SC.bear.tp, '2.5x: crude >US$90 with frozen retail prices, LPG losses only partly compensated'], ['Base', V.tp, '3.5x Sep-28E SOTP'], ['Bull', SC.bull.tp, '4x: crude ~US$75 with high cracks, expansions on time, listed stakes at market']],
  },
  risks: [
    'Upside: crude falls and retail prices stay unchanged (Q2 repeated), or the government compensates the ₹32,506 cr LPG buffer in full.',
    'Upside: higher refining margins on the Gulf disruption flow through if SAED is cut.',
    'Downside: crude stays ~US$120 into Q4 with frozen retail prices; LPG under-recovery at ₹370/cylinder.',
    'Inventory losses when crude falls (management\'s own warning).',
    'Delay in ramping up the 17 MMTPA of new refining and the PX-PTA complex.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 2-Nov-2026: the 30-Oct-2026 results, investor presentation, the 31-Oct-2026 earnings call, results-day news, and the 2-Nov-2026 close (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IOC Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.ebitda} / ${act.pat}`);
