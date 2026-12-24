// AFCONS Q2FY27 results update (dated 5-Nov-2026, the trading day after the 4-Nov-2026 results; the call was held
// on the morning of 5-Nov-2026). Drafted by Team B on 22-Dec-2026; reviewed and finished by Team A on 23-Dec-2026. Writes data/raw/AFCONS/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target come from data/models/AFCONS.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js AFCONS && node tools/authoring/AFCONS.update-Q2FY27.js && node src/model.js AFCONS
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AFCONS', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AFCONS.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`AFCONS model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
// 5-Nov-2026 close (Screener.in daily series, checked 23-Dec-2026). The engine prices the model from screener.json's weekly
// series (or data/market/closes/<date>.json); upside and rating here use the actual close either way.
const PX = 219.44;
if (M.price.lastDate !== DATE || M.price.last !== PX) console.warn(`note: engine price is ₹${M.price.last} on ${M.price.lastDate}; the update uses the ${DATE} close ₹${PX}`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the close on 5-Nov-2026).
const SRC = {
  ppt: { t: 'Afcons investor presentation Q2 & H1 FY27, filed with BSE/NSE 4-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/f1dafe78-e7cb-42ac-9e62-2dd38a4615af.pdf' },
  call: { t: 'Afcons Q2 & H1 FY27 earnings call, 5-Nov-2026 (morning; transcript filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/a8d2cb46-935c-47d2-b16a-c100db09b875.pdf' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit before other income, bank guarantee commission inside interest) and daily closes', url: 'https://www.screener.in/company/AFCONS/consolidated/' },
};

// GAM's Q2 estimate = the path stated in the initiation (assumptions._revenueWhy / _marginWhy): revenue about ₹2,750 cr,
// statutory operating margin 9.5%; other income ₹88 cr a quarter after Q1 (_otherIncomeWhy); depreciation ₹95 cr
// (FY27E ₹419 cr less Q1 ₹84 cr, back-end loaded); finance costs ₹169 cr (FY27E ₹680 cr less Q1 ₹173 cr, spread evenly);
// tax 34%. Company-basis EBITDA = statutory operating profit + other income − bank guarantee commission (1.2% of revenue).
const est = { rev: 2750, oi: 88, dep: 95, int: 169 };
est.op = est.rev * 0.095; est.coEbitda = est.op + est.oi - est.rev * 0.012;
est.pbt = est.op + est.oi - est.dep - est.int; est.pat = est.pbt * 0.66; est.eps = est.pat / 36.78;
const act = { rev: 2635, op: 92, oi: 271, int: 182, dep: 98, pbt: 82, pat: 41, eps: 1.12, coEbitda: 316 };
const q1 = { rev: 2671, op: 251, oi: 56, int: 173, dep: 84, pbt: 51, pat: 30, eps: 0.82, coEbitda: 263 };
const y = { rev: 2988, op: 329, oi: 113, int: 170, dep: 122, pbt: 149, pat: 105, eps: 2.85, coEbitda: 401 };
const mg = o => o.op / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: y.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating profit, statutory (₹ cr)', a: act.op, e: est.op, c: null, y: y.op, q: q1.op, f: 'n0' },
    { k: 'Operating margin, statutory (%)', a: mg(act), e: mg(est), c: null, y: mg(y), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: y.oi, q: q1.oi, f: 'n0' },
    { k: 'EBITDA, company basis (₹ cr)', a: act.coEbitda, e: est.coEbitda, c: null, y: y.coEbitda, q: q1.coEbitda, f: 'n0', note: 'Includes other income, bank charges moved into costs' },
    { k: 'Finance costs, statutory (₹ cr)', a: act.int, e: est.int, c: null, y: y.int, q: q1.int, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: y.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: y.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: y.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the quarterly path implied by the initiation: revenue ~₹2,750 cr, statutory operating margin 9.5%, other income ₹88 cr, depreciation ₹95 cr, finance costs ₹169 cr ((FY27E ₹680 cr − Q1 ₹173 cr) / 3), tax 34%, bank charges 1.2% of revenue. Company-basis EBITDA (₹316 cr, 10.9% of total income) adds other income and moves bank charges (₹46 cr, 1.7% of revenue) out of finance costs; it matched our path only because other income (₹271 cr, about ₹183 cr of it arbitration) offset the collapse in operating profit. No pre-results consensus was found.',
  src: [SRC.ppt, SRC.scr],
};

const pcg = (a, b) => r1((a / b - 1) * 100);
const L = (k, a, q, yy) => [k, pcg(a, q), pcg(a, yy)];
// Order book by segment: the company's % split of the order book (Sep-26 ₹43,837 cr to one decimal; Jun-26 ₹43,290 cr and
// Sep-25 ₹32,681 cr to whole %) applied to the total, so small segments carry rounding error.
const OB = { s26: 43837, j26: 43290, s25: 32681 };
const seg = (k, a, q, yy) => { const v = OB.s26 * a / 100; return [`${k}: ₹${n0(v)} cr (${a}%)`, pcg(v, OB.j26 * q / 100), pcg(v, OB.s25 * yy / 100)]; };
const ops = {
  verticalsHead: 'Order book by segment, Sep-26 (share)', geosHead: 'Costs and profit, Q2FY27 (₹ cr)', cols: ['QoQ (%)', 'YoY (%)'],
  verticals: [
    seg('Urban infrastructure', 39.6, 37, 54), seg('Surface transport', 23.2, 24, 6), seg('Marine & industrial', 21.2, 22, 13),
    seg('Hydro & underground', 15.6, 16, 25), [`Oil & gas: ₹${n0(OB.s26 * 0.004)} cr (0.4%)`, null, null], [`Total: ₹${n0(OB.s26)} cr`, pcg(OB.s26, OB.j26), pcg(OB.s26, OB.s25)],
  ],
  geos: [
    L('Revenue from operations: 2,635', 2635, 2671, 2988), L('Cost of materials: 772', 772, 577, 915), L('Cost of construction (subcontract): 1,017', 1017, 1301, 1045),
    L('Employee expenses: 298', 298, 303, 349), L('Other expenses (incl. provisions): 503', 503, 284, 391), L('Operating profit, statutory: 92', 92, 251, 329),
  ],
  kpis: [
    ['Order book (₹ cr, excl. L1)', '43,837', '43,290', 'Book-to-bill 3.95x (company); L1 in two European projects (~₹4,200 cr) not included'],
    ['Order inflow (₹ cr)', '15,968 (H1)', '', 'FY27 to 5-Nov: ₹19,437 cr; ₹30,000 cr FY27 target reiterated'],
    ['Order book: domestic / overseas (%)', '75 / 25', '74 / 26', 'Government 71%, multilateral 24%, private 5%'],
    ['Bid pipeline FY27 (₹ cr)', '80,602', '', '63% domestic; 6-quarter addressable pipeline ₹3.6 lakh cr (call)'],
    ['Net working capital (days)', '147', '', 'Uncertified work and stretched payments; H1 build-up ₹800-1,000 cr is seasonal (CFO)'],
    ['Gross / net debt (₹ cr)', '4,765 / 4,050', '', 'Net debt/equity 0.74x; Mar-2027 target: gross ₹3,500 cr, net ₹2,750-2,800 cr'],
    ['UP Jal Jeevan Mission (₹ cr)', '372 due', '', 'Pending order book ₹474 cr; paid only on 75% completion'],
    ['Effective tax rate (%)', '50', '41', 'Parent pays 25%; overseas/JV losses and provisions get no relief'],
    ['Quarterly break-even revenue (₹ cr)', '~2,400-2,500', '', 'Each extra ₹100 cr adds ~₹35 cr of contribution (CFO)'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Ramesh Jha, CFO', 'In other costs, you might have noticed that there is a significant increase in other costs, which is largely towards the ECL provisioning we have done.', 'call'],
  ['Ramesh Jha, CFO', 'We have made sufficient provision, and we don\'t foresee that there will be any further requirement of any provisioning.', 'call'],
  ['Ramesh Jha, CFO', 'When we do say around say INR 2,400 crore, INR 2,500 crore kind of a top line, at that number, that gives you a kind of break-even kind of a situation.', 'call'],
  ['Srinivasan Paramasivan, MD', 'Second half would be definitely higher than the first half. That much we can say for certainty.', 'call'],
  ['Srinivasan Paramasivan, MD', 'Next year, as we conveyed to you earlier also, we do expect about 20%-25% growth from that of current year.', 'call'],
  ['Ramesh Jha, CFO', 'This 20%-25% number we are talking about, we are talking about that number from the full year of March 2026.', 'call'],
  ['Ramesh Jha, CFO', 'Uncertainty around the economic activity because of war, geopolitical, and related stuff continues, so we have held back any guidance in terms of growth for the time being.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const OA = JSON.parse(fs.readFileSync(path.join(RD, 'versions', '2026-09-30-initiation.json'), 'utf8')).assumptions;
const NA = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA, statutory (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n1' },
  ],
  // Drivers: old = the initiation's assumptions (versions/2026-09-30-initiation.json), new = assumptions.json.
  drivers: [['Revenue growth (%)', 'revenueGrowth'], ['Other income (₹ cr)', 'otherIncome'], ['Finance costs (₹ cr)', 'interest'], ['Tax rate (%)', 'taxRate'], ['Capex (₹ cr)', 'capex']]
    .map(([k, key]) => [k, OA[key].map(r1), NA[key].map(r1)]),
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const tpChg = (V.tp / prev.tp - 1) * 100;
const UP = (V.tp / PX - 1) * 100;
const out = {
  symbol: 'AFCONS', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-04', price: PX, priceDate: DATE,
  rating: UP >= 15 ? 'BUY' : UP >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(UP), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Provisions wipe out operating profit; order book holds. Estimates cut, target to ₹' + n0(V.tp) + ', BUY retained',
  verdict: `A miss: revenue 4% below our path and statutory operating profit ₹${n0(act.op)} cr against our ₹${n0(est.op)} cr, rescued by ₹${n0(act.oi)} cr of other income. We cut FY27-29E EPS by ${Math.round((1 - ne[0] / oe[0]) * 100)}% / ${Math.round((1 - ne[1] / oe[1]) * 100)}% / ${Math.round((1 - ne[2] / oe[2]) * 100)}% and the target ${Math.abs(Math.round(tpChg))}% to ₹${n0(V.tp)}; at ₹${PX.toFixed(2)} the upside is ${Math.round(UP)}%: BUY, on a long-dated recovery.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (−12% YoY, −1% QoQ) against our ~₹2,750 cr: land, design and payment delays persisted through the monsoon quarter, and revenue sat close to the ₹2,400-2,500 cr quarterly break-even the CFO described.`,
    `Statutory operating margin fell to 3.5% (9.4% in Q1, our 9.5%) as other expenses jumped to ₹503 cr: expected-credit-loss provisions under the new ageing matrix, a discount provision on arbitration awards being settled and a provision on a Middle East subsidiary's receivables (total Q2 ECL provisions above ₹86 cr, CFO; amount not disclosed). Other income of ₹${n0(act.oi)} cr kept the company's EBITDA at ₹316 cr; PAT ₹${n0(act.pat)} cr (our ₹${n0(est.pat)} cr) after a 50% tax rate.`,
    'The order book is the bright spot: ₹43,837 cr (3.7x FY26 revenue), H1 inflow ₹15,968 cr, ₹19,437 cr year to date against a reiterated ₹30,000 cr target, plus ₹4,200 cr of European L1 positions. Net debt rose to ₹4,050 cr (0.74x equity); NWC 147 days.',
    `What changed: FY27E revenue −3% and statutory margin 8.3% (was 10.2%); FY28-29E margin −20 to −40 bp as provisions now recur; higher finance costs and tax. P/E multiple (45.5x Sep-28E) unchanged; target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}).`,
  ],
  results, ops, quotes,
  view: [
    'The initiation thesis was that execution returns in H2 FY27 and the record order book converts from FY28. Q2 did not test the H2 part, but it did weaken the earnings-quality part: management now provisions receivables automatically as they age, and took further provisions on arbitration awards and a Middle East receivable. Management says the provision is sufficient, no further provisioning is foreseen and some may be written back on collection; we assume no write-backs and keep a higher provisioning run-rate in FY28-29E.',
    'Revenue: we now model H2 FY27 at ₹5,890 cr (+11% on H1, +5% YoY), below the ₹6,170 cr in the initiation; the MD only commits to H2 being "definitely higher" than H1, and the CFO still holds back growth guidance. For FY28 management now quotes 20-25% growth over FY26 (₹14,300-14,900 cr); we model ₹12,880 cr (+15%), as Afcons missed its FY26 revenue and order guidance and payments remain stretched.',
    'Balance sheet: gross debt ₹4,765 cr and 147 days of working capital at Sep-2026. The CFO kept the Mar-2027 net debt target of ₹2,750-2,800 cr, relying on mobilisation advances on new orders and stuck receivables. That is the key watch-point for H2: if the cash does not come in, finance costs (already raised by ₹25-40 cr a year in our model) rise further.',
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA`, Math.round(ev.value)],
      ['DCF (cross-check)', `WACC ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
      ['Flag: post-break P/E (sensitivity)', `25.5x (since 1-Apr-2026) / 29x (last 12 months) on Sep-28E EPS: ₹${n0(25.5 * pe.metric)} / ₹${n0(29 * pe.metric)}`, Math.round(25.5 * pe.metric)],
    ],
    text: `We keep the method and the multiple (45.5x P/E on Sep-28E EPS, the house rule at initiation: own forward P/E median since Feb-2025 × the construction set's move). The quarter cuts the earnings, not the recovery case (order book intact), so only EPS moves: Sep-28E EPS ₹${r1(pe.metric)} (was ₹11.7). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(UP)}% above the 5-Nov-2026 close of ₹${PX.toFixed(2)} (up 3.9% on the day from ₹211.11). The regime-break flag now bites: on post-break multiples (25.5-29x) the value is ₹${n0(25.5 * pe.metric)}-${n0(29 * pe.metric)}, +${Math.round((25.5 * pe.metric / M.price.last - 1) * 100)}% to +${Math.round((29 * pe.metric / M.price.last - 1) * 100)}%, a HOLD at the low end (every row was a BUY at initiation). The DCF (₹${Math.round(dcf.value)}) and the broker targets we listed at initiation (₹282-398, median ₹361) are also below our target: the BUY rests on FY28-29 earnings recovering; bear case ₹${n0(SC.bear.tp)}.`,
    scen: [['Bear', SC.bear.tp, 'Execution stays stuck, more provisions; 25.5x'], ['Base', V.tp, '45.5x Sep-28E'], ['Bull', SC.bull.tp, 'Payments ease, orders start on time, FY29E margin ~11.6%; 54x']],
  },
  risks: [
    'Further receivable and arbitration provisions (the new ECL matrix provisions automatically as receivables age).',
    'Collections: state and central clients stretch payments; UP Jal Jeevan Mission ₹372 cr outstanding.',
    'Execution: land, design changes and approvals; H2 recovery may slip again.',
    'Balance sheet: gross debt ₹4,765 cr; the Mar-2027 net debt target depends on advances and stuck receivables.',
    'Overseas: West Asia logistics and input costs, energy shortages in Bangladesh, Middle East receivables.',
  ],
  estimates,
  keyFinNote: 'FY26 PAT and EPS are after a ₹76.5 cr labour-code charge, which Screener nets from other income.',
  asOfNote: 'Written with information public by the close on 5-Nov-2026: the 4-Nov-2026 results and investor presentation (filed after market hours), the 5-Nov-2026 earnings call (held that morning; quotes as in the transcript later filed with the exchanges), and the 5-Nov closing price of ₹219.44 (Screener.in daily series). Order book by segment is derived from the company\'s percentage splits. No pre-results consensus and no post-results broker targets dated by 5-Nov were found.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AFCONS Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est op ${Math.round(est.op)} PAT ${Math.round(est.pat)} vs act ${act.op}/${act.pat}`);
