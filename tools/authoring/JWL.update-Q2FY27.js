// Jupiter Wagons Q2FY27 (Jul-Sep 2026) results update, dated 16-Nov-2026: the trading day after the 13-Nov-2026 results (board
// meeting 12:30-16:10 IST, filed after the close). March year-end. Writes data/raw/JWL/research/updates/Q2FY27.json, read by
// public/update.html. New estimates, target and scenarios come from data/models/JWL.json; old estimates are the initiation's
// (history.json events[0]); the implied quarterly estimate uses the frozen initiation model (public/frozen/JWL.json).
// Usage: node src/model.js JWL && node tools/authoring/JWL.update-Q2FY27.js && node src/model.js JWL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JWL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JWL.json'), 'utf8'));
const FZ = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'JWL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-16';
if (M.meta.asOf !== DATE) throw new Error(`JWL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares, F0 = FZ.forecast.F;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const p1 = v => r1(v).toFixed(1), inr2 = v => v.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const sg = v => `${v >= 0 ? '+' : '−'}${Math.abs(r1(v)).toFixed(1)}%`;
const pct = (a, b) => (a - b) / Math.abs(b) * 100;
// The engine has no exchange close for 16-Nov (its price is the 13-Nov weekly point), so price and upside use CLOSE.
const CLOSE = 203.52, PREV_CLOSE = 206.96, PRE_RESULTS = 211.71; // NSE bhavcopy ClsPric: 16-Nov, 13-Nov, 12-Nov-2026
const onFile = M.price.lastDate === DATE && Math.abs(M.price.last - CLOSE) < 0.005;
if (!onFile) console.warn(`WARNING: model price is ₹${M.price.last} on ${M.price.lastDate}, not the ${DATE} close ₹${CLOSE}; the update uses ₹${CLOSE}.`);
const price = CLOSE, upside = (V.tp / price - 1) * 100;
const rating = upside >= 15 ? 'BUY' : upside >= -5 ? 'HOLD' : 'SELL';
const SH_REP = 42.737; // crore shares in issue (paid-up ₹427.37 cr at ₹10); Q2 EPS ₹1.12 on owners' PAT ₹47.88 cr

// Sources (all public by the close on 16-Nov-2026). The Q2 call was held at 16:00 IST on 16-Nov, after the close, so it is not used.
const CO = 'https://jupiterwagons.com/wp-content/uploads/';
const SRC = {
  res: { t: 'Jupiter Wagons outcome of board meeting: unaudited standalone and consolidated results, quarter and half year ended 30-Sep-2026 (BSE/NSE, 13-Nov-2026; meeting 12:30-16:10 IST)', url: `${CO}2026/11/Outcome-of-BM-dated-13.11.2026.pdf` },
  ppt: { t: 'Jupiter Wagons investor presentation "Earnings Update: Q2 FY27" incl. MD\'s message, volumes and order book (BSE/NSE, 13-Nov-2026)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8b8d17c7-7a53-46a8-98c4-822fe7054e4b.pdf' },
  rb: { t: 'Jupiter Wagons press release: Ministry of Railways order for 2,583 BOXNHL and BOXNS wagons, ₹1,140 cr (BSE/NSE, 29-Oct-2026)', url: `${CO}2026/10/Press-Release-dated-29.10.2026.pdf` },
  act2: { t: 'Jupiter Wagons press release: ACT2 wagon orders from GATX India (LOI, ₹214.94 cr) and Chetak International (₹109.10 cr) (BSE/NSE, 2-Nov-2026)', url: `${CO}2026/11/Press-Release-dated-02.11.2026-Jupiter-Wagons-secures-orders-worth-over-INR-324-crore.pdf` },
  blr: { t: 'Jupiter Wagons intimation: Balmer Lawrie order for 3 rakes of BFNS22.9T wagons, ~₹61 cr (BSE/NSE, 4-Nov-2026)', url: `${CO}2026/11/Intimation-Under-Regulation-30-dated-04.11.2026.pdf` },
  pesa: { t: 'Jupiter Wagons press release: MoU with PESA (Poland) on passenger rolling stock (BSE/NSE, 23-Oct-2026)', url: `${CO}2026/10/Press-Release-dated-23.10.2026.pdf` },
  nse: { t: 'NSE equity bhavcopy, closing prices (ClsPric) of 12, 13 and 16-Nov-2026', url: 'https://nsearchives.nseindia.com/content/cm/BhavCopy_NSE_CM_0_0_0_20261116_F_0000.csv.zip' },
  scr: { t: 'Screener.in quarterly results (consolidated; EBITDA = operating profit before other income)', url: 'https://www.screener.in/company/JWL/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr). EBITDA = revenue less materials (net of inventory change), employee and other expenses,
// before other income and the JV share (Screener's basis). PAT and EPS are attributable to owners (the model's basis).
const act = { rev: 772.20, ebitda: 94.26, fin: 21.33, pat: 47.88, patCons: 46.15, eps: 1.12, wag: 1212, book: 5841 };
const q1 = { rev: 670.73, ebitda: 64.9, fin: 17.49, pat: 28.25, eps: 0.66, wag: 1141, book: 4550 };
const q2fy26 = { rev: 785.85, ebitda: 103.6, fin: 18.62, pat: 46.56, eps: 1.10, wag: 1628, book: 5538 };
const h1 = { rev: act.rev + q1.rev, ebitda: act.ebitda + q1.ebitda, pat: act.pat + q1.pat, wag: act.wag + q1.wag };
// GAM's implied Q2 estimate: the initiation's FY27E less Q1 actuals (revenue, EBITDA, owners' PAT, finance cost, ~5,800 wagons),
// split on FY26's Q2 share of Q2-Q4 (revenue ₹786 cr of ₹2,456 cr; wagons 1,628 of 4,672). EPS on 42.74 cr shares.
const w = 786 / (786 + 890 + 780), ww = 1628 / (1628 + 5498 - 2454);
const est = { rev: (F0.sales[0] - q1.rev) * w, ebitda: (F0.ebitda[0] - q1.ebitda) * w, pat: (F0.pat[0] - q1.pat) * w, fin: (F0.interest[0] - q1.fin) * w, wag: (5800 - q1.wag) * ww };
est.eps = est.pat / SH_REP;
const mg = o => o.ebitda / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Railway wagons (nos.)', a: act.wag, e: est.wag, c: null, y: q2fy26.wag, q: q1.wag, f: 'n0' },
    { k: 'Order book (₹ cr)', a: act.book, e: null, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: q2fy26.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(q2fy26), q: mg(q1), f: 'pct', bp: true },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0', lowerBetter: true },
    { k: 'PAT to owners (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated, Screener basis (EBITDA before other income and the JV share). GAM est. = the initiation's FY27E less Q1, on FY26's Q2 share of Q2-Q4 (${r1(w * 100)}% of revenue): revenue ₹${n0(est.rev)} cr, margin ${p1(mg(est))}% (the ~11.9% we expected for the rest of the year), ~${n0(est.wag)} wagons. PAT is owners' (consolidated ₹${p1(act.patCons)} cr; minorities took ₹1.7 cr of losses). Q2FY26 PAT is after a ₹10.4 cr exceptional lease-rent charge. Order book as in the investor deck (13-Nov; the date basis is not stated) vs Jun-2026 and Sep-2025. No pre-results consensus was found.`,
  src: [SRC.res, SRC.ppt, SRC.scr],
};
// Operating metrics: volumes from the investor deck; standalone and subsidiary revenue from the filing (consolidated less
// standalone = subsidiaries' external sales); balance sheet at 30-Sep-2026 vs 31-Mar-2026.
const vol = [['Railway wagons', 1212, 1141, 1628], ['CMS crossings', 609, 532, 211], ['Truck bodies and components', 2865, 2597, 2006], ['Containers', 653, 311, 500], ['Wheelsets', 2636, 1282, 5362], ['Axles', 2087, 1008, 1339], ['Brake discs', 5032, 5160, 7183]];
const fin = [['Standalone revenue', 672.9, 618.7, 707.2], ['Standalone EBITDA', 88.1, 65.7, 88.0], ['Subsidiaries, external revenue', 772.2 - 672.9, 670.7 - 618.7, 785.8 - 707.2], ['Order book', act.book, q1.book, q2fy26.book], ['Finance cost', act.fin, q1.fin, q2fy26.fin]];
const ops = {
  verticalsHead: 'Volumes (nos.)', geosHead: 'Standalone, subsidiaries and orders (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: vol.map(([k, a, q, y]) => [`${k} (${n0(a)})`, r1(pct(a, q)), r1(pct(a, y))]),
  geos: fin.map(([k, a, q, y]) => [`${k} (${n0(a)})`, r1(pct(a, q)), r1(pct(a, y))]),
  kpis: [
    ['EBITDA margin (%)', p1(mg(act)), p1(mg(q1)), `Standalone 13.1% (Q1 10.6%; Q2FY26 12.4%); H1 consolidated ${p1(h1.ebitda / h1.rev * 100)}% vs 13.1% a year ago`],
    ['Order book (₹ cr)', n0(act.book), '4,550 (Jun-26)', 'First rise after nine quarterly declines (Mar-2024 ₹7,102 cr); ~1.9x our FY27E revenue'],
    ['Orders announced after 30-Sep (₹ cr)', '1,525', 'n.a.', 'Railway Board 2,583 wagons ₹1,140 cr (29-Oct); GATX LOI ₹215 cr and Chetak ₹109 cr, ACT2 (2-Nov); Balmer Lawrie ₹61 cr (3-Nov); incl. taxes'],
    ['Borrowings (₹ cr)', '1,572', '938 (Mar-26)', 'Long-term loans +₹644 cr in H1 as the Odisha plant is built; leases another ₹57 cr'],
    ['Capital work in progress (₹ cr)', '1,386', '270 (Mar-26)', 'H1 cash capex ₹763 cr, against ₹800 cr of new cash in our old FY27E'],
    ['Cash, deposits and liquid investments (₹ cr)', '871', '651 (Mar-26)', 'Incl. ₹273 cr (net) from Lucchini and SIMEST for 25% of the wheel company; minorities ₹298 cr'],
    ['Operating cash flow, H1 (₹ cr)', '93', 'n.a.', 'Inventories ₹1,035 cr and receivables ₹693 cr, both lower than in March'],
    ['Tax rate (%)', '29.1', '32.3', 'H1 30.3%: losses at JEM and Stone India earn no tax credit'],
    ['Minorities\' share of profit (₹ cr)', '(1.7)', '(2.1)', `Owners' PAT ₹${p1(act.pat)} cr vs consolidated ₹${p1(act.patCons)} cr`],
    ['BESS order book', '>500 MWh', 'n.a.', 'Over ₹500 cr; WBSEDCL 100 MW / 400 MWh is build-own-operate; ~₹100 cr Uttarakhand project won'],
  ],
  src: [SRC.res, SRC.ppt, SRC.rb, SRC.act2, SRC.blr],
};

const quotes = [
  ['Vivek Lohia, Managing Director', 'Our focus on operational efficiencies has helped us improve the margins and deliver profitable growth on a Q-o-Q basis.', 'ppt'],
  ['Vivek Lohia, Managing Director', 'An important development for the business has been the sharp revival in order inflows in recent weeks and months.', 'ppt'],
  ['Vivek Lohia, Managing Director', 'Adding to the visibility is the upcoming 5,800 BOBRN wagon tender, which should elevate the momentum further.', 'ppt'],
  ['Vivek Lohia, Managing Director', 'BESS order book having crossed 500 MWh, valued at over ₹500 crore and we remain focused on achieving our ₹1,000 crore target by FY27.', 'ppt'],
  ['Vivek Lohia, Managing Director', 'Our private sector order book remains strong, and we expect to add around INR 2,000 crore of incremental orders next quarter, giving us healthy visibility.', 'rb'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')), A0 = FZ.research.assumptions;
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh), dE = ne.map((v, i) => (v / oe[i] - 1) * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: A0.ebitdaMargin, neu: F.ebitdaMargin, f: 'pct', bp: true },
    { k: 'PAT to owners (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  drivers: [
    ['Wagons (approx. nos.)', [5800, 7200, 8300], [5300, 7200, 8300]],
    ['Revenue growth (%)', A0.revenueGrowth.map(r1), F.salesGrowth.map(r1)],
    ['Finance cost (₹ cr)', A0.interest, A.interest],
    ['Capex (₹ cr)', A0.capex, A.capex],
  ],
};
const mth = k => V.blend.methods.find(m => m.key === k), pe = mth('pe'), ev = mth('ev'), dcf = mth('dcf');
const pe0 = FZ.forecast.dcf.blend.methods.find(m => m.key === 'pe');
// Window sensitivities from the initiation (JWL.ctx2.js ALT): since Apr-2023 33.5x, since Apr-2024 40x (five readings only).
const r5 = v => Math.round(v / 5) * 5, w23 = r5(33.5 * pe.metric), w24 = r5(40 * pe.metric);
const rt = p => (p >= 15 ? 'BUY' : p >= -5 ? 'HOLD' : 'SELL');
const dTp = (V.tp / prev.tp - 1) * 100, dayMove = pct(CLOSE, PREV_CLOSE), preMove = pct(PREV_CLOSE, PRE_RESULTS), sinceInit = pct(CLOSE, prev.price);
const vsE = k => pct(act[k], est[k]);
const ptEps = (F.sales[1] + F.sales[2]) / 2 * 0.01 * (1 - 0.265) / sh;
const h2 = F.sales[0] - h1.rev, h2m = (F.ebitda[0] - h1.ebitda) / h2 * 100;
const out = {
  symbol: 'JWL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-13', price, priceDate: DATE,
  rating, tp: V.tp, upside: r1(upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Margin back above 12% and orders return, but wagons fall 26% YoY. EPS cut up to ${Math.round(Math.abs(Math.min(...dE)))}%; target ₹${n0(V.tp)}, ${rating} retained`,
  verdict: `A mixed quarter: revenue ${Math.abs(r1(vsE('rev')))}% below our path, margin ${Math.round((mg(act) - mg(est)) * 100)} bp above it, owners' PAT ${sg(vsE('pat'))}. We change EPS by ${sg(dE[0])} / ${sg(dE[1])} / ${sg(dE[2])} (FY27-29E: fewer wagons and wheelsets this year, more interest and tax) and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${inr2(CLOSE)} (${Math.round(CLOSE / ne[0])}x our FY27E EPS) the target is ${Math.abs(Math.round(upside))}% below the price: ${rating}.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (${sg(pct(act.rev, q2fy26.rev))} YoY, ${sg(pct(act.rev, q1.rev))} QoQ), ${Math.abs(r1(vsE('rev')))}% below our ₹${n0(est.rev)} cr path. Wagons were the weak spot: ${n0(act.wag)} (Q1 ${n0(q1.wag)}; Q2FY26 ${n0(q2fy26.wag)}), against ~${n0(est.wag)} on our path. Higher value per wagon and the other lines (truck bodies +43% YoY, containers +31%, crossings 2.9x in volume) made up most of the gap.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${p1(mg(act))}% (Q1 ${p1(mg(q1))}%; our ${p1(mg(est))}%; Q2FY26 ${p1(mg(q2fy26))}%). Standalone reached 13.1%; the battery, brake and wheel subsidiaries still cost about a point. Owners' PAT ₹${p1(act.pat)} cr (${sg(pct(act.pat, q2fy26.pat))} YoY) beat our path despite finance cost ${sg(pct(act.fin, q1.fin))} QoQ to ₹${n0(act.fin)} cr. H1 owners' PAT ₹${n0(h1.pat)} cr is ${Math.round(h1.pat / old.pat[0] * 100)}% of our old FY27E.`,
    `Orders are back: the book is ₹${n0(act.book)} cr (₹4,550 cr in June), the first rise after nine quarterly declines, helped by a ₹1,140 cr Railway Board order for 2,583 wagons (29-Oct) and ₹385 cr of private ACT2 and BFNS orders. A 5,800-wagon BOBRN tender is out and management expects ~₹2,000 cr more orders in Q4FY27. Odisha spending is ahead of plan: H1 capex ₹763 cr, borrowings ₹1,572 cr (Mar-2026: ₹938 cr).`,
    `What changed: FY27E revenue ${sg(pct(F.sales[0], old.sales[0]))} (~5,300 wagons, was ~5,800; slower wheelsets, stronger truck bodies) and margin +30 bp; finance cost and tax up; FY28E revenue unchanged. Same 12.5x Sep-28E P/E: target ${sg(dTp)}. The stock fell ${Math.abs(dayMove).toFixed(1)}% on 16-Nov and is ${Math.abs(sinceInit).toFixed(1)}% below our initiation price.`,
  ],
  results, ops, quotes,
  view: [
    `Our SELL rested on four points: orders running out, a partial recovery from the FY26 trough, Odisha bringing debt before profit, and the price. Q2 weakens the first: the book rose ${Math.round(pct(act.book, q1.book))}% QoQ, the Railways are ordering again and a tender is out. It confirms the second: H1 wagons ${n0(h1.wag)} (2,454 a year ago) and wheelsets at half of last year's rate; the margin recovery to ${p1(mg(act))}% is real, but it is the standalone business, while the subsidiaries still lose money. It confirms the third: capital work in progress ₹1,386 cr, borrowings up ₹634 cr in six months and finance cost up ${Math.round(pct(act.fin, q1.fin))}% QoQ, with project interest still capitalised.`,
    `Revenue: FY27E ₹${n0(F.sales[0])} cr (${sg(F.salesGrowth[0])}; was ₹${n0(old.sales[0])} cr). We now expect ~5,300 wagons (was ~5,800), so H2 needs ~2,950 (+25% on H1); the new Railways order will mostly be delivered in FY28. Truck bodies, containers and crossings rise to ₹620 cr (was ₹560 cr); wheelsets fall to ₹260 cr (₹320 cr). H2 revenue ₹${n0(h2)} cr is +15% on H1. FY28E ₹${n0(F.sales[1])} cr is unchanged in total: the orders support our ~7,200 wagons, which already assumed a Railways award around the turn of FY27/FY28; we add nothing until the Q4 orders and the BOBRN award arrive.`,
    `Margin and below the line: FY27E EBITDA margin ${p1(F.ebitdaMargin[0])}% (was ${p1(old.ebitda[0] / old.sales[0] * 100)}%) needs ~${p1(h2m)}% in H2, about the Q2 level; FY28-29E unchanged at 12.4% / 14.0%. Finance cost ₹${n0(A.interest[0])} cr in FY27E (was ₹${n0(A0.interest[0])} cr), ₹${n0(A.interest[1])} / ${n0(A.interest[2])} cr in FY28-29E; tax ${A.taxRate[0]}% in FY27E (28%). Capex moves forward (₹${n0(A.capex[0])} cr FY27E, ₹${n0(A.capex[1])} cr FY28E; total unchanged). EPS ₹${ne.map(v => v.toFixed(2)).join(' / ')} (FY27-29E).`,
    `Why still SELL: at ₹${n0(CLOSE)} the stock trades at ${Math.round(CLOSE / ne[0])}x FY27E and ${Math.round(CLOSE / ne[1])}x FY28E EPS. Our rule's 12.5x reflects the whole period since April 2021, including the 5-15x years before the re-rating; since mid-2023 the market has paid 34-51x. On those windows the target is ₹${n0(w23)} (${rt(pct(w23, CLOSE))}) or ₹${n0(w24)} (${rt(pct(w24, CLOSE))}). As at initiation, we publish on the rule and show the windows as flags.`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${pe.metric.toFixed(2)} (was ₹${pe0.metric.toFixed(2)})`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA less net debt`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Since Apr-2023 window (flag)', `33.5x Sep-28E EPS`, w23],
      ['Since Apr-2024 window (flag)', `40x Sep-28E EPS (five readings)`, w24],
    ],
    text: `We keep the method and the multiple (12.5x P/E on Sep-28E EPS: Jupiter's own forward-P/E median since Apr-2021, 13.0x with the trough years out, times the railway set's −3.6% move) and roll nothing forward: seven weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.abs(r1(upside)).toFixed(1)}% below the 16-Nov-2026 close of ₹${inr2(CLOSE)}: ${rating}. The results came after the 13-Nov close; the stock fell ${Math.abs(preMove).toFixed(1)}% that day and ${Math.abs(dayMove).toFixed(1)}% on 16-Nov, and is ${Math.abs(sinceInit).toFixed(1)}% below our initiation price. We would turn buyers below ~₹${n0(V.tp / 1.15)} and sellers above ~₹${n0(V.tp / 0.95)}. Flags: the since-Apr-2023 window gives ₹${n0(w23)} (${sg(pct(w23, CLOSE))}, a ${rt(pct(w23, CLOSE))}); the since-Apr-2024 window, five readings, gives ₹${n0(w24)} (${sg(pct(w24, CLOSE))}), which at today's lower price would be a ${rt(pct(w24, CLOSE))}.`,
    scen: [['Bear', SC.bear.tp, '9.5x: no large Railways award before FY29, wagons stay near 5,500 a year, Odisha slips; margin 10-12%'], ['Base', V.tp, '12.5x Sep-28E'], ['Bull', SC.bull.tp, '35x: BOBRN and the larger tender land, ~10,000 wagons by FY29, Odisha on time, margin ~15.5%']],
  },
  risks: [
    'Orders (the biggest risk to our SELL): the ~₹2,000 cr management expects in Q4FY27 and a normal share of the 5,800-wagon BOBRN tender would lift FY28-29E wagons above our 7,200 / 8,300; a one-lakh-wagon tender would do much more.',
    `Valuation: the market has paid 34-51x forward earnings since mid-2023; on those windows the target is ₹${n0(w23)}-${n0(w24)}.`,
    `Subsidiaries: if the battery, brake and wheel companies break even, group margin moves toward standalone's 13%+ (we have 12.4% for FY28E); each point of FY28-29E margin is ~₹${ptEps.toFixed(1)} of Sep-28E EPS, ~₹${n0(ptEps * pe.mult)} on the target.`,
    'Odisha: a ₹2,600 cr plant, 65% debt-funded; borrowings are already ₹1,572 cr. Delays or overruns bring interest and depreciation into the P&L before the plant earns.',
    'Execution: wheelsets run at half of last year\'s volume, and guidance has missed before (FY26: ~10,000 wagons guided, 5,498 made).',
  ],
  estimates,
  keyFinNote: 'PAT and EPS are attributable to owners (the model nets minorities inside other income). FY26 EPS ₹4.0 is after a ₹17.8 cr exceptional lease-rent charge at Stone India. Historical DPS comes from Screener\'s payout row; Jupiter paid ₹1 a share for each of FY25 and FY26.',
  asOfNote: 'Written with information public by the close on 16-Nov-2026: the 13-Nov-2026 results (filed after the close) and investor presentation, the company\'s order and MoU filings of 23-Oct to 4-Nov-2026, and the 16-Nov NSE closing price (bhavcopy). The Q2 earnings call was held at 16:00 IST on 16-Nov, after the close, so none of it is used; no pre-results consensus was found and no post-results broker notes are used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JWL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} m ${r1(mg(est))} EBITDA ${Math.round(est.ebitda)} PAT ${r1(est.pat)} wag ${Math.round(est.wag)} vs act ${act.rev}/${act.ebitda}/${act.pat}/${act.wag}; EPS chg ${dE.map(r1).join('/')}; H2 margin ${r1(h2m)}%; windows ${w23}/${w24}`);
