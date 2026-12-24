// IRCON Q2FY27 results update (dated 6-Nov-2026, the trading day after the 5-Nov-2026 earnings call, which was held in the
// afternoon at the market close; results and the investors' presentation were filed after market hours on 4-Nov-2026).
// Writes data/raw/IRCON/research/updates/Q2FY27.json, read by public/update.html. New estimates/target/scenarios come from
// data/models/IRCON.json; old estimates are the initiation's (history.json); the implied quarterly estimate is computed from
// the frozen initiation model (public/frozen/IRCON.json).
// Usage: node src/model.js IRCON && node tools/authoring/IRCON.update-Q2FY27.js && node src/model.js IRCON
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'IRCON', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'IRCON.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'IRCON.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-06';
if (M.meta.asOf !== DATE) throw new Error(`IRCON model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
// 6-Nov-2026 close: NSE bhavcopy ClsPric (the house price; Screener's daily series agrees). The engine prices the model from
// screener.json's weekly series (30-Oct ₹96.63) unless data/market/closes/2026-11-06.json carries IRCON; upside and rating here
// use the actual close either way.
const PX = 108.17;
if (M.price.lastDate !== DATE || M.price.last !== PX) console.warn(`note: engine price is ₹${M.price.last} on ${M.price.lastDate}; the update uses the ${DATE} close ₹${PX}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 6-Nov-2026).
const SRC = {
  ppt: { t: 'Ircon Investors\' Presentation Q2 & H1 FY27 (consolidated and standalone income statements, balance sheet, order book), filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=9ba0c4c3-88ce-4a48-bd15-b4121fce0752.pdf' },
  call: { t: 'Ircon Q2 & H1 FY27 investors\' conference call, 5-Nov-2026 (afternoon; transcript filed with BSE/NSE 6-Nov-2026)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=5a0d5fc3-6e1f-495d-9424-a4f046e2c409.pdf' },
  kotak: { t: 'Kotak Neo, Ircon International Q2 FY2026-27 results (consolidated: total income, expenses, profit before tax before the joint-venture share), 5-Nov-2026', url: 'https://www.kotakneo.com/financial-results/ircon-international-share-price-q2fy2026-27-results/' },
  pl: { t: 'PL Capital, IRCON Q2FY27 result update: "Execution picks up; Order inflow still the missing link", HOLD, TP ₹114 (from ₹136), 5-Nov-2026', url: 'https://plindia.com/ResReport/IRCON-5-11-26-PL.pdf' },
  nse: { t: 'NSE bhavcopy (closing prices), 4-Nov to 6-Nov-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261106_F_0000.csv.zip' },
};

// Q2FY27 actual, our implied Q2 estimate and PL Capital's (standalone). Consolidated, on the model's basis: EBITDA = revenue
// less expenses, before other income and before the joint-venture share; the JV share sits in other income (as in the model).
// JV share = PBT less PBT before it (Kotak Neo statement): Q2FY27 159.6 - 170.79, Q1FY27 126.8 - 140.17, Q2FY26 172.5 - 152.06.
const jv = { a: 159.6 - 170.79, q: 126.8 - 140.17, y: 172.5 - 152.06 };
const act = { rev: 2271.7, ebitda: 2271.7 - 2033.1, oi: 92.1 + jv.a, dep: 45.7, int: 114.1, pbt: 159.6, tax: 59.3, pat: 100.3, eps: 1.09 };
const q1 = { rev: 1955.8, ebitda: 1955.8 - 1750.7, oi: 86.9 + jv.q, dep: 44.9, int: 107.0, pbt: 126.8, tax: 34.8, pat: 92.0, eps: 0.99 };
const yy = { rev: 1976.8, ebitda: 1976.8 - 1835.6, oi: 135.4 + jv.y, dep: 40.0, int: 84.5, pbt: 172.5, tax: 35.9, pat: 136.5, eps: 1.47 };
// GAM's Q2 estimate = what the initiation's FY27E left for the three quarters after Q1 (known at initiation): revenue grows at
// the rate the rest of FY27E needed over the same nine months of FY26; EBITDA margin = the rest-of-year margin; other income,
// depreciation and finance costs = a third of FY27E less Q1; tax 27% (assumptions at initiation).
const FF = FZ.forecast.F, FY26 = 9071.1, Q1FY26 = 3763.0 - 1976.8;
const g9 = (FF.sales[0] - q1.rev) / (FY26 - Q1FY26), m9 = (FF.ebitda[0] - q1.ebitda) / (FF.sales[0] - q1.rev);
const est = { rev: yy.rev * g9 };
est.ebitda = est.rev * m9; est.oi = (FF.otherIncome[0] - q1.oi) / 3; est.dep = (FF.dep[0] - q1.dep) / 3; est.int = (FF.interest[0] - q1.int) / 3;
est.pbt = est.ebitda + est.oi - est.dep - est.int; est.pat = est.pbt * 0.73; est.eps = est.pat / FF.shares;
// Standalone (the parent's contracting business; contract revenue in the model). GAM path: contract revenue FY27E ₹8,740 cr at
// initiation, the same rest-of-year method on standalone FY26 ₹8,478.9 cr (Q1FY26 ₹1,664.2 cr); core margin 4.3% (initiation).
const sa = { rev: 2090.2, core: 101.5, pat: 121.9 }, saQ = { rev: 1800.3, core: 95.5, pat: 163.5 }, saY = { rev: 1851.5, core: 63.1, pat: 184.7 };
const saEst = { rev: saY.rev * (8740 - saQ.rev) / (8478.9 - (3515.7 - 1851.5)), m: 4.3 };
const PLe = { rev: 1888.6, core: 73.7, pat: 206.2 }; // PL Capital Q2FY27E, standalone (Exhibit 2, 5-Nov-2026)
const mg = o => o.ebitda / o.rev * 100, smg = o => o.core / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yy.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0', note: 'Before other income and the JV share' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income incl. JV share (₹ cr)', a: act.oi, e: est.oi, c: null, y: yy.oi, q: q1.oi, f: 'n0', note: 'JV share ₹-11 cr (Q1 ₹-13 cr, Q2FY26 ₹+20 cr)' },
    { k: 'Finance costs (₹ cr)', a: act.int, e: est.int, c: null, y: yy.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0', note: 'Tax 37% incl. a ₹12-13 cr one-off (Sri Lanka)' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
    { k: 'Standalone revenue (₹ cr)', a: sa.rev, e: saEst.rev, c: PLe.rev, y: saY.rev, q: saQ.rev, f: 'n0', note: 'Consensus = PL Capital estimate' },
    { k: 'Standalone core EBITDA margin (%)', a: smg(sa), e: saEst.m, c: smg(PLe), y: smg(saY), q: smg(saQ), f: 'pct', bp: true },
    { k: 'Standalone PAT (₹ cr)', a: sa.pat, e: null, c: PLe.pat, y: saY.pat, q: saQ.pat, f: 'n0' },
  ],
  note: `Consolidated unless marked. EBITDA on the model's basis: revenue less expenses, before other income and the joint-venture share; the company's "core EBITDA" (₹227 cr, 10.0%) is after the JV share of about ₹-11 cr (PBT ₹159.6 cr against ₹170.8 cr before it). GAM est. = what the initiation's FY27E left for each quarter after Q1: revenue +${r1((g9 - 1) * 100)}% YoY, EBITDA margin ${r1(m9 * 100)}%, other income incl. JV ₹${n0(est.oi)} cr, depreciation ₹${n0(est.dep)} cr, finance costs ₹${n0(est.int)} cr, tax 27%. No consolidated consensus was found; standalone consensus = PL Capital's estimates.`,
  src: [SRC.ppt, SRC.kotak, SRC.pl],
};

const pcg = (a, b) => r1((a / b - 1) * 100);
const L = (k, a, q, y) => [k, pcg(a, q), pcg(a, y)];
// Order book by sector and by mode of award: Sep-26 from the Q2 presentation; Jun-26 from the Q1FY27 presentation (as used in
// the initiation). Sep-25 total ~₹23,900 cr from PL Capital's order-book chart (rounded); no Sep-25 split was found.
const ops = {
  verticalsHead: 'Order book, Sep-26 (₹ cr, share)', geosHead: 'Profit lines, Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    [`Railways: ₹16,271 cr (76%)`, pcg(16271, 17989), null], [`Highways: ₹3,538 cr (17%)`, pcg(3538, 3747), null], [`Other: ₹1,487 cr (7%)`, pcg(1487, 1630), null],
    [`Nominated (cost-plus): ₹9,614 cr (45%)`, pcg(9614, 10446), null], [`Won in bids: ₹11,682 cr (55%)`, pcg(11682, 12920), null], [`Total: ₹21,296 cr`, pcg(21296, 23366), pcg(21296, 23900)],
  ],
  geos: [
    L('Revenue, standalone: 2,090', sa.rev, saQ.rev, saY.rev), L('Core EBITDA, standalone: 102', sa.core, saQ.core, saY.core),
    L('Subsidiaries\' EBITDA (consolidated less standalone): 137', act.ebitda - sa.core, q1.ebitda - saQ.core, yy.ebitda - saY.core),
    L('Other income, consolidated: 92', 92.1, 86.9, 135.4), L('Finance costs, consolidated: 114', act.int, q1.int, yy.int),
    L('PBT before the JV share: 171', 170.79, 140.17, 152.06), L('PAT, consolidated: 100', act.pat, q1.pat, yy.pat),
  ],
  kpis: [
    ['Order book (₹ cr)', '21,296', '23,366', '₹24,984 cr at Mar-26, about ₹23,900 cr at Sep-25 (PL Capital chart); about 2.3x our FY27E standalone revenue'],
    ['Order inflow (₹ cr)', '~200 (H1)', '', 'About ₹1,000 cr by 5-Nov; FY27 target ₹9,000-10,000 cr; bids of about ₹25,000 cr await opening'],
    ['FY27 revenue guidance, standalone (₹ cr)', '9,000-9,500', 'Flat (May-26)', '"About 5%-6%" growth; a later answer gave ₹9,500-10,000 cr without naming the basis'],
    ['Order book: domestic / international (%)', '91 / 9', '', 'Target 15% international (Algeria, Sri Lanka, Africa, Eastern Europe)'],
    ['Core EBITDA margin, company basis (%)', '10.0 / 4.9', '9.8 / 5.3', 'Consolidated / standalone. Guidance: consolidated 8-9%; standalone PAT margin 6-7%'],
    ['Joint-venture share (₹ cr)', '-11', '-13', 'Our arithmetic (PBT before and after); coal railways to break even in about two years'],
    ['Effective tax rate, consolidated (%)', '37', '27', 'One-off ₹12-13 cr on the completed Sri Lanka project; FY27 guided at 23-24%'],
    ['Own funds (₹ cr)', '800-900', '~950 (May-26)', '₹3,100 cr invested in SPVs and JVs so far; ₹800-900 cr more to go in'],
    ['Net worth, consolidated (₹ cr)', '6,803', '6,671 (Mar-26)', 'Borrowings sit in the road and solar subsidiaries'],
  ],
  src: [SRC.ppt, SRC.call, SRC.kotak, SRC.pl],
};

const quotes = [
  ['Ragini Advani, Director (Finance)', 'The operational environment remains challenging with sectoral headwinds and rising competition.', 'call'],
  ['Ragini Advani, Director (Finance)', 'The year should close in the range on a standalone basis, operating turnover in the range of INR 9,000 crore-INR 9,500 crore.', 'call'],
  ['Ragini Advani, Director (Finance)', 'If you are doing mathematics, the increase in order secured in the order book is close to INR 200 crore, which is the number up to 30th September.', 'call'],
  ['Saleem Ahmad, CMD (additional charge)', 'Our strategy is, or our aim is to secure order to the tune of INR 9,000-INR 10,000 in this year, in the financial year.', 'call'],
  ['Ragini Advani, Director (Finance)', 'We\'ve had a one-off tax expense or a liability that we had to consider in our Sri Lanka project.', 'call'],
  ['Ragini Advani, Director (Finance)', 'We do expect these coal connectivity projects to start breakeven from another two years down the line.', 'call'],
  ['Ragini Advani, Director (Finance)', 'We are also going conservative, and we are saying we will maintain similar turnover, similar levels of order book in this year, and marginally we will increase in next year.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. Drivers: old = versions/2026-09-30-initiation.json.
const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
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
    ['Revenue growth (%)', OA.revenueGrowth.map(r1), NA.revenueGrowth.map(r1)],
    ['Standalone core EBITDA margin (%)', [4.3, 4.4, 4.5], [4.7, 4.5, 4.5]],
    ['Other income incl. JV share (₹ cr)', OA.otherIncome, NA.otherIncome],
    ['Finance costs (₹ cr)', OA.interest, NA.interest],
    ['Tax rate (%)', OA.taxRate, NA.taxRate],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const peOld = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
const ALT = { post: 24, noTrough: 19 }; // initiation sensitivity multiples (IRCON.ctx2.js ALT.post, ALT.noTrough), unchanged
const UP = (V.tp / PX - 1) * 100, up = Math.round(UP);
const ech = i => Math.round((ne[i] / oe[i] - 1) * 100);
const chs = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + '%';
const rd = v => { const u = (v / PX - 1) * 100; return `${chs(Math.round(u))}, ${u >= 15 ? 'BUY' : u >= -5 ? 'HOLD' : 'SELL'}`; }; // a value against the update-date price, house rule
const out = {
  symbol: 'IRCON', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PX, priceDate: DATE,
  rating: UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Execution beats, orders stall: FY27E EPS ${chs(ech(0))}, FY29E ${chs(ech(2))}; target ₹${n0(V.tp)} unchanged, SELL retained`,
  verdict: `A beat on a low bar: revenue ${Math.round((act.rev / est.rev - 1) * 100)}% and PAT ${Math.round((act.pat / est.pat - 1) * 100)}% above our path, yet PAT fell ${Math.round((1 - act.pat / yy.pat) * 100)}% YoY. We raise FY27E EPS ${ech(0)}% but cut FY29E ${-ech(2)}% (thin inflow, higher interest); the target stays ₹${n0(V.tp)} (${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}). At ₹${PX.toFixed(2)} that is ${-up}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (+14.9% YoY, +16.2% QoQ), ${Math.round((act.rev / est.rev - 1) * 100)}% above our path: the parent grew 12.9% on the Sivok-Rangpo tunnels and the bullet-train T2 track package. Management now guides FY27 standalone revenue of ₹9,000-9,500 cr (+6-12%), against "similar to FY26" in May.`,
    `EBITDA ₹${n0(act.ebitda)} cr, ${r1(mg(act))}% on our basis (our ${r1(mg(est))}%): the parent's core margin held at 4.9% (H1 5.1%) and the subsidiaries made ₹${n0(act.ebitda - sa.core)} cr as the solar plant ran. Below EBITDA it went the other way: other income −32% YoY (no Ircon-Soma dividend, cash into SPVs), finance costs +35%, a JV loss and 37% tax (₹12-13 cr one-off). PAT ₹${n0(act.pat)} cr against our ₹${n0(est.pat)} cr; the parent's PAT (₹${n0(sa.pat)} cr) was 41% below PL Capital's estimate.`,
    'Order book ₹21,296 cr (−8.9% QoQ, ₹24,984 cr at Mar-26), about 2.3x revenue. H1 inflow was about ₹200 cr; about ₹1,000 cr by 5-Nov against a ₹9,000-10,000 cr FY27 target, with ₹25,000 cr of bids awaiting opening. The nominated book fell to ₹9,614 cr.',
    `What changed: FY27E revenue +${r1(NA.revenueGrowth[0])}% (was +${r1(OA.revenueGrowth[0])}%) and EBITDA margin ${NA.ebitdaMargin[0]}% (was ${OA.ebitdaMargin[0]}%): EPS ₹${ne[0].toFixed(2)} (+${ech(0)}%). FY28E is unchanged and FY29E is cut ${-ech(2)}% on slower revenue and higher interest. Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${peOld.metric.toFixed(2)}); 9.5x unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that Ircon\'s assigned work is gone, that it wins new work on thin bids, and that its concessions and joint ventures now take profit rather than add it. Q2 fits all three. The nominated book fell from ₹10,446 cr to ₹9,614 cr, the bid book from ₹12,920 cr to ₹11,682 cr, and H1 brought about ₹200 cr of new orders. Revenue is growing because Ircon is executing its existing book faster, not because it is winning.',
    `The better part is FY27. The parent's 5.1% H1 core margin is above the 4.3% we had, the solar plant lifts the subsidiaries, and management raised its revenue guidance. We now model ₹${n0(F.sales[0])} cr of revenue and a ${NA.ebitdaMargin[0]}% margin, and take 29% tax for the year (H1 33% with the one-off). Other income, the coal-railway losses and the interest on the subsidiaries' ₹5,700 cr of project debt still absorb most of the gain: FY27E PAT ₹${n0(F.pat[0])} cr against ₹592 cr in FY26.`,
    `The weaker part is FY28-29. Faster execution uses up a book that is not being refilled: at our FY27E revenue the order book would fall below ₹17,000 cr by March without wins beyond the ~₹1,000 cr secured so far, against management's plan to hold it near ₹25,000 cr. We model +${r1(NA.revenueGrowth[1])}% and +${r1(NA.revenueGrowth[2])}% (management: "marginally" higher in FY28) and add ₹20 cr a year of interest. At ₹${PX.toFixed(2)} the stock trades at ${r1(PX / ne[1])}x FY28E EPS and ${r1(PX / pe.metric)}x Sep-28E; the stock rose 3.4% on 5-Nov and 1.3% on 6-Nov.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Flag: post-2023 window / trough year kept (sensitivity)', `${ALT.post}x / ${ALT.noTrough}x on Sep-28E EPS: ₹${n0(ALT.post * pe.metric)} / ₹${n0(ALT.noTrough * pe.metric)}`, Math.round(ALT.post * pe.metric)],
    ],
    text: `We keep the method and the multiple (9.5x P/E on Sep-28E EPS: Ircon's 11.2x median one-year-forward P/E since Apr-2021 with FY27 left out as a trough year, adjusted −14.9% for the railway-PSU de-rating; derived at initiation). Five weeks on, only the earnings change: Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${peOld.metric.toFixed(2)}), target ₹${n0(V.tp)} (unchanged), ${-up}% below the 6-Nov-2026 close of ₹${PX.toFixed(2)}. As at initiation, read the target with the regime-break flag: the post-2023 window gives ₹${n0(ALT.post * pe.metric)} (${rd(ALT.post * pe.metric)}) and the EV/EBITDA cross-check ₹${n0(ev.value)} (${rd(ev.value)}, now that the price has fallen), while keeping the trough year gives ₹${n0(ALT.noTrough * pe.metric)} (${rd(ALT.noTrough * pe.metric)}). We publish on the rule as written; the value we would underwrite, as at initiation, runs from the trough-kept P/E to the EV/EBITDA cross-check (₹${n0(ALT.noTrough * pe.metric)}-${n0(ev.value)}), below the price. PL Capital (5-Nov) rates it HOLD with a ₹114 sum-of-the-parts target (from ₹136).`,
    scen: [['Bear', SC.bear.tp, '4.5x: the book keeps shrinking, bids won below 4%, revenue flat'], ['Base', V.tp, '9.5x Sep-28E'], ['Bull', SC.bull.tp, '11x: ₹9,000-10,000 cr of orders a year, parent margin above 5%, coal JVs break even']],
  },
  risks: [
    'Upside: large order wins from the ₹25,000 cr of bids awaiting opening (Algeria, Sri Lanka, Indian railways and highways) would lift FY28-29 revenue above our +3.6% and +5.6%.',
    `Upside: the market keeps paying the post-2023 multiples (24x Sep-28E EPS = ₹${n0(ALT.post * pe.metric)}); the stock already trades near them.`,
    'Upside: a merger with Rail Vikas Nigam, which shares Ircon\'s chairman (management: no knowledge of any proposal); the coal railways break even sooner.',
    'Downside to our numbers: more SPV equity cuts other income further, hybrid-annuity roads finish late (interest keeps rising), or new bids are won below a 4% margin.',
  ],
  estimates,
  keyFinNote: 'Consolidated. EBITDA is before other income and the joint-venture share, which the model carries in other income; FY27E PAT includes a ₹12-13 cr one-off tax charge.',
  asOfNote: 'Written with information public by the close on 6-Nov-2026: the 4-Nov-2026 results and investors\' presentation (filed after market hours), the 5-Nov-2026 conference call (held in the afternoon, at the market close; quotes as in the transcript filed 6-Nov-2026), PL Capital\'s 5-Nov-2026 result update, Kotak Neo\'s 5-Nov-2026 summary of the consolidated results, and the 6-Nov closing price of ₹108.17 (NSE bhavcopy). The joint-venture share is our arithmetic. No consolidated pre-results consensus was found; PL Capital\'s standalone estimates are shown instead.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`IRCON Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} EBITDA ${Math.round(est.ebitda)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${Math.round(act.ebitda)} / ${act.pat}`);
