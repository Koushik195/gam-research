// Jio Financial Services Q2FY27 results update (dated 16-Oct-2026, the trading day after the 15-Oct-2026 results
// and analyst call). Writes data/raw/JIOFIN/research/updates/Q2FY27.json, read by public/update.html. New
// estimates, target and scenarios come from data/models/JIOFIN.json; old estimates are the initiation's
// (history.json). Usage: node src/model.js JIOFIN && node tools/authoring/JIOFIN.update-Q2FY27.js && node src/model.js JIOFIN
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'JIOFIN', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'JIOFIN.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-16';
if (M.meta.asOf !== DATE) throw new Error(`JIOFIN model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 16-Oct-2026). The analyst call was held on 15-Oct-2026 (ended 20:10 IST);
// its transcript was filed with the exchanges later: we cite the call date.
const SRC = {
  ppt: { t: 'JFS Q2FY27 & H1FY27 earnings presentation, filed with BSE/NSE 15-Oct-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/8b06e656-9995-4c35-b84c-3455a9314416.pdf' },
  call: { t: 'JFS Q2FY27 analyst call, 15-Oct-2026 (presentation webcast; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=07ce63e3-07d3-4b0b-988b-53f339356094.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated) and share prices', url: 'https://www.screener.in/company/JIOFIN/consolidated/' },
  mosl: { t: 'Business Today, 16-Oct-2026: Motilal Oswal retains Buy, target ₹300 (was ₹315), FY27E EPS cut 6.6%', url: 'https://www.businesstoday.in/markets/stocks/story/jio-financial-shares-upside-potential-in-stock-what-else-mofsl-says-post-q2-earnings-562025-2026-10-16' },
};

// GAM's Q2 estimate = the quarterly path implied by the initiation's FY27E (assumptions.json of 30-Sep-2026):
// each block's FY27E less Q1FY27 actual, spread over Q2-Q4 at a constant QoQ growth rate g (962·(g+g²+g³) = 4,400-962
// gives g = 1.09 for interest income; fees g = 1.075; fair-value gains flat at a third of the rest; finance cost
// g = 1.14; staff + other costs + provisions g = 1.055); no RIL dividend in Q2 (received in Q1); JVs -₹20 cr; tax 19%.
const est = { int: 962 * 1.09, fee: 325 * 1.075, fv: (850 - 210) / 3, fin: 418 * 1.14, opex: 598 * 1.055, jv: -20 };
est.tot = est.int + est.fee + est.fv; est.nii = est.int - est.fin; est.ppop = est.tot - est.fin - est.opex + 25 * 1.055;
est.pbt = est.tot - est.fin - est.opex + est.jv; est.pat = est.pbt * 0.81; est.eps = est.pat / 655;
const act = { int: 1258, fee: 277, fv: 165, tot: 1699, fin: 578, opex: 147 + 401 + 41, ppop: 574, jv: -44, pbt: 489, pat: 340, eps: 0.52, aum: 37320 };
const q1 = { int: 962, fee: 325, fv: 210, tot: 1496, fin: 418, opex: 152 + 421 + 25, ppop: 505, jv: -19, pbt: 970, pat: 830, eps: 1.26, aum: 30667 };
const q2fy26 = { int: 392, fee: 140, fv: 180, tot: 733, fin: 136, opex: 95 + 193 + 13, ppop: 310, jv: 217, pbt: 783, pat: 695, eps: 1.09, aum: 14709 };
[act, q1, q2fy26].forEach(o => (o.nii = o.int - o.fin));
est.aum = 30667 * 1.153; // initiation path: ₹30,667 cr (Jun-26) to ~₹47,000 cr (Mar-27), +15.3% a quarter
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Interest income (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Fees and commission (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Fair-value gains (₹ cr)', a: act.fv, e: est.fv, c: null, y: q2fy26.fv, q: q1.fv, f: 'n0' },
    { k: 'Total income ex-dividend (₹ cr)', a: act.tot, e: est.tot, c: null, y: q2fy26.tot, q: q1.tot, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: null, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0' },
    { k: 'Interest income less finance cost (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Staff, other costs, provisions (₹ cr)', a: act.opex, e: null, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'PPOP (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'Share of JVs (₹ cr)', a: act.jv, e: null, c: null, y: q2fy26.jv, q: q1.jv, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Jio Credit gross AUM (₹ cr)', a: act.aum, e: est.aum, c: null, y: q2fy26.aum, q: q1.aum, f: 'n0' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation's FY27E (each income and cost block: FY27E less Q1 actual, spread over Q2-Q4 at a constant QoQ rate; tax 19%; EPS on ~655 crore weighted shares). No pre-results consensus was found. Q1FY27 PBT and PAT include the ₹509 cr RIL dividend; Q2FY26 PBT and PAT include ₹269 cr of dividend and ₹217 cr of RSHL's associate share, so YoY and QoQ PAT changes are not like for like (PBT ex-dividend +51% YoY, +6% QoQ). Cost and JV rows carry no variance tag (the page scores higher as better): our path had finance cost ₹${n0(est.fin)} cr (actual 21% higher), staff, other costs and provisions ₹${n0(est.opex)} cr (actual 7% lower) and JVs -₹20 cr (actual -₹44 cr).`,
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// The page's two small tables are captioned for IT services ("Industry vertical", "QoQ CC", "YoY CC"); here they
// carry business lines with QoQ and YoY growth in reported rupees (see the KPI table for levels).
const g = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Jio Credit gross AUM (₹37,320 cr)', g(37320, 30667), g(37320, 14709)],
    ['Jio Credit disbursements (₹13,135 cr)', g(13135, 11252), g(13135, 6624)],
    ['Jio Credit borrowings (₹42,007 cr)', g(42007, 28120), g(42007, 12006)],
    ['Jio Credit NII (₹302 cr)', g(302, 257), g(302, 140)],
    ['Jio Credit PPOP (₹201 cr)', g(201, 154), g(201, 80)],
    ['Jio Credit PAT (₹120 cr)', g(120, 96), g(120, 50)],
  ],
  geos: [
    ['Payments Bank deposits (₹643 cr)', g(643, 617), g(643, 421)],
    ['Payments Bank total income (₹94 cr)', g(94, 83), g(94, 30)],
    ['JPSL payment value (₹14,682 cr)', g(14682, 19208), g(14682, 13566)],
    ['JPSL gross fees (₹130 cr)', g(130, 176), g(130, 76)],
    ['JioBlackRock AMC AUM (₹22,746 cr)', g(22746, 18412), g(22746, 14515)],
    ['Insurance broking fees (₹54 cr)', g(54, 61), g(54, 37)],
    ['Reinsurance GWP (₹244 cr)', g(244, 266), null],
  ],
  kpis: [
    ['Jio Credit AUM mix: mortgages / corporate & SME / LAS (%)', '44.5 / 44.2 / 11.3', 'n.a.', 'Q2 disbursements 26% mortgages, 54% corporate & SME, 20% LAS'],
    ['Jio Credit average cost of borrowing (%)', '7.08', '7.07', 'Excluding TREPS; bank loans ~50% of borrowings'],
    ['Jio Credit capital adequacy (%)', '18.50', '22.35', 'Equity ₹7,379 cr; BofA first tranche ~₹9,500 cr pending approvals'],
    ['Jio Credit borrowings / equity (x)', '5.7', 'n.a.', 'Borrowings +49% QoQ; BofA capital would bring leverage down'],
    ['JPSL net processing margin (bp)', '14', '12', 'Low-margin merchants dropped; net fees ₹21 cr (₹24 cr)'],
    ['Payments Bank CASA customers (lakh)', '40.0', '39.1', 'BC network 6.33 lakh touchpoints'],
    ['JioFinance average MAU (lakh)', '~80', 'n.a.', '3.2 cr unique users; digital-gold volumes moderated'],
    ['Reinsurance GWP, first six months (₹ cr)', '510', '266', 'Crop-insurance exposure recalibrated by primary insurers'],
    ['Consolidated net worth (₹ cr)', '1,29,596', '1,33,854 (Mar-26)', 'Down with the RIL share price (fair value through OCI)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Hitesh Sethia, MD & CEO', 'The transaction, which is subject to regulatory approvals, is expected to bring around Rs. 18,000 crore in growth capital.', 'call'],
  ['Hitesh Sethia, MD & CEO', 'The quarter-on-quarter adjustment in TPV was a deliberate outcome of our strategic pivot towards margin-accretive merchant segments.', 'call'],
  ['Ganesh A R, CTO', 'Total borrowings stood at a little over Rs. 42,000 crore, representing a 250% year-on-year growth ... This expansion directly supports the rapid scaling of our loan book.', 'call'],
  ['Ganesh A R, CTO', 'Over 70% of our Assets Under Management are on floating rates, enabling interest rate adjustments to be seamlessly passed on to borrowers with minimal time lag.', 'call'],
  ['Annapoorna Venkataramanan, CFO', 'As our joint ventures with BlackRock for asset management, wealth management and broking are at a nascent stage, they require necessary gestation expenses to scale operations.', 'call'],
  ['Annapoorna Venkataramanan, CFO', 'We view this as a significant regulatory shift that will reshape the industry landscape and may lead to consolidation. (on IRDAI\'s draft insurance-distribution rules)', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build. EPS on the model share count.
// The model's "EBITDA" for JFS is total income less staff, other costs and provisions (before finance cost).
const gr = a => a.slice(1).map((v, i) => r1((v / a[i] - 1) * 100));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Total income (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'Profit before finance cost (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'As % of total income', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Interest income growth (%)', gr([1901.87, 4400, 6600, 8900]), gr([1901.87, 5300, 7400, 9800])],
    ['Fees and commission growth (%)', gr([597.01, 1450, 1900, 2400]), gr([597.01, 1250, 1650, 2100])],
    ['Finance cost / interest income (%)', [2050 / 4400, 3300 / 6600, 4600 / 8900].map(v => r1(v * 100)), [2500 / 5300, 4000 / 7400, 5400 / 9800].map(v => r1(v * 100))],
    ['Jio Credit AUM, March (₹ \'000 cr)', [47, 70, 95], [52, 78, 105]],
    ['Tax rate (%)', [19, 19, 19], [21, 20, 20]],
  ],
};

const P = M.forecast.dcf.parts || [];
const ps = v => v / sh;
const pb = V.blend.methods.find(m => m.key === 'pb');
const out = {
  symbol: 'JIOFIN', quarter: 'Q2FY27', date: DATE, resultDate: '2026-10-15', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Jio Credit runs ahead of plan, on borrowed money; fees and JVs lag. FY28-29E EPS cut ~10%, target ₹275, BUY',
  verdict: `In line at PBT (₹489 cr vs our ₹${n0(est.pbt)} cr), a miss at PAT on a 30% tax rate. Lending is ahead, fees and JVs behind. Our target rises 2% to ₹${n0(V.tp)} only because the RIL shares rose; at ₹${r1(M.price.last)} the stock is ${Math.round(V.upside)}% below it: BUY.`,
  takeaways: [
    `Jio Credit AUM ₹37,320 cr (+22% QoQ, 2.5x YoY), already 80% of the ₹47,000 cr we had for Mar-27. Interest income ₹1,258 cr beat our path by ${Math.round((act.int / est.int - 1) * 100)}%, but finance cost (₹578 cr) did too: borrowings rose 49% QoQ to ₹42,007 cr and the NBFC's capital adequacy fell to 18.5% from 22.4%.`,
    `PBT ₹489 cr (+51% YoY ex-dividend) was in line; PAT ₹340 cr was ${Math.round((1 - act.pat / est.pat) * 100)}% below our ₹${n0(est.pat)} cr because tax was 30.5% (Q1 14.3%). Fees fell 15% QoQ to ₹277 cr as JPSL dropped low-margin merchants (TPV -24% QoQ); the JV loss widened to ₹44 cr.`,
    'Bank of America\'s ~₹18,000 cr for 49.9% of Jio Credit (first tranche ~₹9,500 cr) still awaits approvals; it is not in our numbers. IRDAI\'s draft distribution rules are a new risk for insurance broking.',
    `What changed: FY27E EPS +4% (lending), FY28-29E EPS cut 9-10% (more debt-funded growth, lower fees and treasury gains, larger JV losses, tax 20%). The sum of the parts is unchanged in method; the RIL stake is marked to ₹1,211 and the 40% premium kept.`,
  ],
  results, ops, quotes,
  view: [
    'The quarter supports the part of our thesis that is about Jio Credit: AUM, disbursements (₹13,135 cr, a record) and the NBFC\'s PAT (₹120 cr, +140% YoY) are ahead of our path, and asset quality is not yet a question (provisions ₹41 cr). What we had wrong is the funding: growth is running ahead of the equity, so borrowings rose faster than the book. Until Bank of America\'s capital arrives, more of the spread goes to lenders.',
    'The rest of the book is slower than we assumed. Payment fees fell as JPSL chose margin over volume (net processing margin 14 bp from 12 bp), broking fees are lumpy and face IRDAI\'s draft rules, and the BlackRock and Allianz JVs lost ₹44 cr in the quarter. None of this changes the value of the RIL stake, which is 77% of look-through value.',
    `We raise FY27E interest income to ₹5,300 cr (AUM ~₹52,000 cr by Mar-27) and finance cost to ₹2,500 cr; cut fees to ₹1,250 cr and fair-value gains to ₹720 cr; widen JV losses to ₹130 cr; and raise tax to 21%. FY27E PAT rises 4% to ₹${n0(F.pat[0])} cr; FY28-29E PAT falls 10% / 9%. These feed only the P/B cross-check: the target is set by the sum of the parts.`,
  ],
  valuation: {
    rows: [
      ['RIL stake at market', '82.56 crore shares x ₹1,211.2 (16-Oct-2026 close)', Math.round(ps(100002.7))],
      ['Rest of the book at book value', 'Initiation ₹29,262 cr + Q2FY27 PAT ₹340 cr', Math.round(ps(29602.3))],
      ['Holding-company premium', '40% of look-through value ₹1,29,605 cr', Math.round(ps(129605 * 0.4))],
      ['Sum of the parts (primary)', `₹${n0(129605 * 1.4)} cr on ${r1(sh)} crore shares`, V.tp],
      ['P/B (cross-check)', `${pb.mult || 1.45}x Sep-28E book`, Math.round(pb.value)],
    ],
    text: `We keep the method (sum of the parts with one holding-company premium) and the 40% premium: the quarter is about Jio Credit, which is in the book at cost, not about the premium. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): the RIL stake adds ₹${n0(100002.7 - 98004.6)} cr as RIL rose to ₹1,211 from ₹1,187, and Q2 profit adds ₹340 cr. ${Math.round(V.upside)}% above the 16-Oct-2026 close of ₹${r1(M.price.last)}: BUY. The P/B cross-check (₹${n0(pb.value)}) is higher. The regime-break flag from the initiation stands: at the 17% median premium since Mar-25 the value is ~₹230, a HOLD. Motilal Oswal (16-Oct) has Buy with ₹300 (was ₹315); our target is below it.`,
    scen: [['Bear', SC.bear.tp, 'Premium stays at 13%, its 30-Sep-2026 level; RIL at ₹1,211'], ['Base', V.tp, '40% premium (median since Mar-24)'], ['Bull', SC.bull.tp, '60% premium, as in 2024; Jio Credit valued on the BofA deal']],
  },
  risks: [
    'The premium does not recover: its median since Mar-25 is 17%; at that level the stock is a HOLD on value.',
    'RIL share price: every 10% move in RIL moves our target by ~8%.',
    'Bank of America\'s investment is delayed or not approved: Jio Credit\'s growth would have to slow or lean further on debt (capital adequacy 18.5%).',
    'Credit quality: the book is 2.5x a year ago and young; corporate and SME loans are 54% of disbursements.',
    'Regulation: IRDAI\'s draft insurance-distribution rules; payments and payment-aggregator margins; JV losses for longer.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 16-Oct-2026: the 15-Oct-2026 results and earnings presentation, the analyst call that evening, results-day broker news, and the 16-Oct-2026 closing prices of JFS and RIL (Screener.in).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`JIOFIN Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PBT ${Math.round(est.pbt)} PAT ${Math.round(est.pat)} vs act ${act.pbt} / ${act.pat}`);
