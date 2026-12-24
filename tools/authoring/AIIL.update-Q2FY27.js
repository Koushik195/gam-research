// AIIL (Authum Investment & Infrastructure) Q2FY27 results update, dated 4-Nov-2026: the trading day after the
// 3-Nov-2026 board meeting (17:00-18:20 IST; results filed with BSE/NSE that evening). Writes
// data/raw/AIIL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/AIIL.json; old estimates are the initiation's (history.json). Old drivers are from the initiation
// assumptions as published (versions/2026-09-30-initiation.json snapshot is the record; values restated below).
// Usage: node src/model.js AIIL && node tools/authoring/AIIL.update-Q2FY27.js && node src/model.js AIIL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'AIIL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'AIIL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-04';
if (M.meta.asOf !== DATE) throw new Error(`AIIL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 4-Nov-2026 close). Authum holds no earnings call. The November 2026 corporate presentation
// was filed on 8-Nov-2026, after our update date: it is not used (see updates/later-facts.json).
const SRC = {
  res: { t: 'Authum Q2FY27 unaudited standalone and consolidated results with segment note and limited review report, board meeting 3-Nov-2026 (filed with BSE/NSE 3-Nov-2026, 20:45 IST)', url: 'https://www.authum.com/admin/uploads/OutcomeBM03112026.pdf' },
  res2: { t: 'Authum consolidated results for the quarter ended 30-Sep-2026 (company website copy)', url: 'https://www.authum.com/admin/uploads/Financial%20Result%20Sept%202026.pdf' },
  news: { t: 'Capital Market / JM Financial Services results-day report: consolidated net profit down 45.59% YoY to Rs417.29 cr', url: 'https://www.jmfinancialservices.in/market-news-and-insights/1744139' },
  scr: { t: 'Screener.in quarterly results and daily closing prices (consolidated)', url: 'https://www.screener.in/company/AIIL/consolidated/' },
};

// GAM Q2 estimate = the quarterly path in the initiation (assumptions.json of 30-Sep-2026, _why notes):
// investment income "about Rs230 cr a quarter" after Q1; lending/ARC/rental FY27E Rs1,000 cr less Q1 Rs223 cr (ex other
// income) = Rs259 cr a quarter; operating costs incl. impairment FY27E Rs600 cr less Q1 Rs160 cr = Rs147 cr a quarter;
// finance cost FY27E Rs260 cr less Q1 Rs64 cr = Rs65 cr; other income (Rs50 - 16)/3 = Rs11 cr; depreciation ~Rs11 cr
// (Q1 run-rate); tax 12%; no OCI forecast. Book value estimate = 30-Jun-2026 owners' equity plus estimated profit.
const est = { inv: 230, lend: (1000 - 223) / 3, opex: (600 - 160) / 3, fin: (260 - 64) / 3, oi: (50 - 16.1) / 3, dep: 11 };
est.rev = est.inv + est.lend; est.pbt = est.rev + est.oi - est.opex - est.fin - est.dep; est.pat = est.pbt * 0.88; est.eps = est.pat / sh;
est.book = 17315.75 + est.pat; est.bvps = est.book / sh;
const q = (rev, inv, lend, opex, fin, pbt, pat, eps, book) => ({ rev, inv, lend, opex, fin, pbt, pat, eps, book, bvps: book ? book / sh : null });
// Lending line = lending + rental + ARC segment revenue less other income (other income sits inside the segments).
const act = q(680.86, 348.63, 320.71 + 4.02 + 12.08 - 4.58, 185.25 - 61.88 - 9.68, 61.88, 493.79, 418.00, 4.92, 18723.89);
const q1 = q(1471.95, 1248.95, 228.39 + 4.53 + 6.19 - 16.11, 235.71 - 64.36 - 11.36, 64.36, 1250.02, 1111.26, 13.09, 17315.75);
const q2fy26 = q(604.91, 342.06, 256.87 + 4.22 + 5.70 - 3.94, 69.63 - 42.49 - 4.74, 42.49, 539.22, 767.33, 45.18 / 5, null);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: '  Investment income (₹ cr)', a: act.inv, e: est.inv, c: null, y: q2fy26.inv, q: q1.inv, f: 'n0' },
    { k: '  Lending, ARC and rental (₹ cr)', a: act.lend, e: est.lend, c: null, y: q2fy26.lend, q: q1.lend, f: 'n0' },
    { k: 'Opex incl. impairment (₹ cr)', a: act.opex, e: null, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: null, c: null, y: q2fy26.fin, q: q1.fin, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
    { k: 'Owners\' book value (₹ cr)', a: act.book, e: est.book, c: null, y: null, q: q1.book, f: 'n0' },
    { k: 'Book value per share (₹)', a: act.bvps, e: est.bvps, c: null, y: null, q: q1.bvps, f: 'n1' },
  ],
  note: `GAM est. = the quarterly path implied by the initiation: investment income ₹230 cr, lending/ARC/rental ₹${n0(est.lend)} cr, opex incl. impairment ₹${n0(est.opex)} cr and finance cost ₹${n0(est.fin)} cr (cost rows: actual ₹114 cr and ₹62 cr, both below our path, so no beat/miss tag), tax 12%, no OCI. No broker covers Authum: no consensus. Q2FY26 EPS adjusted for the 4:1 bonus of Jan-2026 (reported ₹45.18). Q1FY27 PAT as restated for the ISARC consolidation correction (reported ₹1,108 cr); Q1 book as reported at 30-Jun-2026. Book value excludes non-controlling interest; Q2FY26 book not disclosed for the quarter.`,
  src: [SRC.res, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  // The page labels these tables "Industry vertical" / "Geography" with QoQ / YoY columns: here segment revenue and
  // segment result (PBT) growth, from the results' segment note.
  verticals: [
    ['Revenue: Investment (₹349 cr)', pc(348.63, 1248.95), pc(348.63, 342.06)],
    ['Revenue: Lending (₹321 cr)', pc(320.71, 228.39), pc(320.71, 256.87)],
    ['Revenue: ARC (₹12 cr)', pc(12.08, 6.19), pc(12.08, 5.70)],
    ['Revenue: Rental (₹4 cr)', pc(4.02, 4.53), pc(4.02, 4.22)],
    ['Total income (₹685 cr)', pc(685.44, 1488.06), pc(685.44, 608.85)],
  ],
  geos: [
    ['Result: Investment (₹257 cr)', pc(256.99, 1148.19), pc(256.99, 301.03)],
    ['Result: Lending (₹237 cr)', pc(236.96, 97.75), pc(236.96, 233.64)],
    ['Result: ARC (₹5.7 cr)', pc(5.72, 4.60), pc(5.72, 4.21)],
    ['Result: Rental (₹0.5 cr)', pc(0.52, 1.81), pc(0.52, 0.34)],
    ['Segment PBT (₹500 cr)', pc(500.20, 1252.35), pc(500.20, 539.22)],
  ],
  kpis: [
    ['Owners\' book value (₹ cr)', '18,724', '17,316', `+8.1% QoQ: OCI ₹984 cr (equity fair-value gain ₹1,177 cr pre-tax) plus profit ₹417 cr`],
    ['Book value per share (₹)', r1(act.bvps).toFixed(1), r1(q1.bvps).toFixed(1), `P/B ${(M.price.last / act.bvps).toFixed(2)}x at ₹${M.price.last} (2.68x at initiation)`],
    ['Total comprehensive income, owners (₹ cr)', '1,402', '2,594', 'Q2FY26: (424); what the book actually earned'],
    ['Investment segment assets (₹ cr)', '18,584', '17,079', 'Net of liabilities ₹14,988 cr (₹13,338 cr)'],
    ['Lending segment assets (₹ cr)', '3,720', '4,168', 'Net ₹3,104 cr (₹3,595 cr): repayments ran ahead of new loans'],
    ['ARC segment assets (₹ cr)', '633', '358', 'Net ₹616 cr; first ARC exits in the quarter'],
    ['Impairment on financial instruments (₹ cr)', '43.5', '69.7', 'Q2FY26: write-back of ₹20.3 cr'],
    ['Borrowings incl. pref. shares (₹ cr)', '3,231', '3,303 (Mar-26)', 'Debt/owners\' equity 0.17x; cash and bank ₹1,005 cr (₹484 cr at Mar-26)'],
    ['H1 cash flow: investments sold, net (₹ cr)', '1,548', '(1,865) H1FY26', 'Net gain on sale of investments ₹737 cr in H1; operating cash flow (₹747 cr)'],
  ],
  src: [SRC.res],
};

// Authum holds no earnings call and issued no results press release by 4-Nov-2026; the statements below are from the
// board's notes to the results (quoted as filed).
const quotes = [
  ['Notes to the Q2FY27 results (note 6)', 'In respect of India SME Asset Reconstruction Company Limited, a subsidiary, the errors in application of consolidation principles have been rectified and consequent adjustments as required under Ind AS 8 ... have been disclosed.', 'res'],
  ['Notes to the Q2FY27 results (note 5)', 'The Enforcement Directorate has initiated inquiry for the certain transactions of these entities prior to the acquisitions ... This has no impact on the company\'s ongoing operation and financial performance.', 'res'],
  ['Notes to the Q2FY27 results (note 7, Open Elite Developers)', 'As at 30th September, 2026, the Company has accumulated loss of Rs 902.35 crores resulting in negative net owned funds ... in view of the comfort provided by the Holding company ... prepared on a going concern basis.', 'res'],
  ['Notes to the Q2FY27 results (note 4)', 'The investments is of strategic nature and there is no intention to exercise control or have significant influence or participate in the management or affairs of these companies.', 'res'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

// Change in estimates: old = initiation (history.json), new = this build.
const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const segPath = (base, g) => g.reduce((acc, x) => acc.concat((acc.length ? acc[acc.length - 1] : base) * (1 + x / 100)), []);
const inv = A.segments.find(s => s.key === 'inv'), lend = A.segments.find(s => s.key === 'lend');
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
    ['Investment income (₹ cr)', segPath(1276, [53, -23, 10]).map(Math.round), segPath(inv.base, inv.growth).map(Math.round)],
    ['Lending, ARC, rental (₹ cr)', segPath(1338, [-25, 18, 18]).map(Math.round), segPath(lend.base, lend.growth).map(Math.round)],
    ['Opex incl. impairment (₹ cr)', [600, 640, 700], A.unallocated],
    ['Finance cost (₹ cr)', [260, 290, 320], A.interest],
  ],
};

const sotp = V.blend.methods.find(m => m.key === 'sotp'), pe = V.blend.methods.find(m => m.key === 'pe'), pb = V.blend.methods.find(m => m.key === 'pb');
const bvps = act.bvps;
const out = {
  symbol: 'AIIL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-03', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Book up 8% on market gains; profit beats a low bar. Target to ₹340 on the higher book, still SELL',
  verdict: `A beat on our path (PAT ₹418 cr vs our ₹${n0(est.pat)} cr), but the number that drives value is book: ₹18,724 cr, +8.1% QoQ. Target rises 10% to ₹${n0(V.tp)} (54% premium to the 30-Sep book, unchanged); at ₹${M.price.last} the stock is ${Math.abs(Math.round(V.upside))}% above it: SELL.`,
  takeaways: [
    `Revenue from operations ₹${n0(act.rev)} cr (+12.6% YoY, −54% QoQ after Q1's ₹1,249 cr investment gains). Investment income ₹349 cr against our ₹230 cr; lending, ARC and rental ₹${n0(act.lend)} cr (our ₹${n0(est.lend)} cr), with the first ARC exits and lending income up 40% QoQ.`,
    `PAT ₹418 cr (−46% YoY on a Q2FY26 helped by a ₹255 cr deferred-tax credit) and EPS ₹4.92 vs our ₹${est.eps.toFixed(2)}. Impairment fell to ₹44 cr (Q1 ₹70 cr); finance cost ₹62 cr. Total comprehensive income ₹1,402 cr: ₹984 cr of the quarter's gains went through OCI, not profit.`,
    `Owners' book ₹18,724 cr (₹${bvps.toFixed(1)}/share), up ₹1,408 cr QoQ; the investment segment's net assets rose to ₹14,988 cr while the net lending book shrank to ₹3,104 cr. Borrowings ₹3,231 cr, cash and bank ₹1,005 cr.`,
    `What changed: only the book. We keep the 54% median premium (method unchanged) and roll the SOTP to 30-Sep net assets: ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). FY27E PAT +${Math.round((F.pat[0] / old.pat[0] - 1) * 100)}% on H1 actuals; the stock at 2.34x book still prices in the 168% premium of the bull case.`,
  ],
  results, ops, quotes,
  view: [
    'For a holding company that marks most of its equity book through OCI, the profit line tells us little: Q2 profit beat our path because realised gains and lending income ran ahead, yet two-thirds of the quarter\'s value creation (₹984 cr of ₹1,402 cr) sat in OCI. Book value rose 8.1% in one quarter: the portfolio keeps compounding, which is the bull argument, and it is real.',
    'The SELL case is unchanged: the stock pays 2.34x book on our 4-Nov price (2.68x at initiation), against a 54% median premium (1.54x) over five years, which itself spans a 2024-26 re-rating. The fall from ₹547 to ₹516 since initiation and the 8% rise in book have narrowed the gap, from −43% to −34%, but not closed it. Governance items in the notes (ED inquiry into the acquired Reliance entities, a Rs902 cr loss in subsidiary OEDL, an Ind AS 8 restatement at ISARC, four holdings of more than 20% kept out of associate accounting) argue against paying a premium.',
    'Estimates: FY27E investment income ₹2,060 cr (H1 ₹1,598 cr plus ₹230 cr a quarter) and lending/ARC/rental ₹1,140 cr; opex ₹560 cr, finance cost ₹250 cr. FY27E PAT rises 14% to ₹2,089 cr; FY28-29E rise 9% only because the lending base is higher. We still do not forecast market gains: FY28E investment income is held at ₹1,500 cr, an average year.',
  ],
  valuation: {
    rows: [
      ['Sum of the parts (primary)', `30-Sep-2026 segment net assets ₹18,724 cr (owners) + 54% premium`, Math.round(sotp.value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['P/B (cross-check)', `${pb.mult}x Sep-28E BVPS ₹${r1(pb.metric)}`, Math.round(pb.value)],
    ],
    text: `Method and premium unchanged: book value (investment book ₹14,988 cr, credit ₹3,104 cr, ARC ₹616 cr, rental ₹60 cr, less NCI ₹44 cr) plus the stock's own 54% median premium to book since Jun-2021. Only the book rolls from 30-Jun to 30-Sep-2026. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${Math.round(V.upside)}% vs the 4-Nov-2026 close of ₹${M.price.last} (₹527.55 on 3-Nov, before the results). The P/E and P/B cross-checks stay very weak (no OCI in forecast EPS or book).`,
    scen: [['Bear', SC.bear.tp, '8% premium, the pre-2024 median: 1.08x 30-Sep book'], ['Base', V.tp, '54% median premium: 1.54x book'], ['Bull', SC.bull.tp, '168% premium (2.68x book), as paid at initiation']],
  },
  risks: [
    'Upside risk to a SELL: the equity book keeps compounding (book +8% in Q2 alone) and the market holds a 2x+ premium.',
    'A sharp fall in mid- and large-cap stocks cuts book directly: listed shares are carried at market.',
    'Governance and legal: ED inquiry into pre-acquisition Reliance transactions; SEBI order on OEDL (SAT hearing 30-Nov-2026); ISARC restatement.',
    'Credit: the net lending book shrank to ₹3,104 cr; recoveries on the written-off Reliance books are lumpy.',
    'Low free float and promoter control; related-party transactions with promoter entities.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 4-Nov-2026: the 3-Nov-2026 results (standalone and consolidated, segment note, balance sheet, cash flow), results-day news, and the 4-Nov closing price (Screener.in daily series). Authum holds no earnings call; its November 2026 presentation (filed 8-Nov) is not used.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`AIIL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}`);
