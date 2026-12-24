// RVNL Q2FY27 results update (dated 18-Nov-2026, the trading day after the 17-Nov-2026 earnings call; results were
// approved and filed after market hours on 12-Nov-2026). Writes data/raw/RVNL/research/updates/Q2FY27.json.
// New estimates/target/scenarios come from data/models/RVNL.json; old estimates from history.json (initiation).
// Usage: node src/model.js RVNL && node tools/authoring/RVNL.update-Q2FY27.js && node src/model.js RVNL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RVNL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RVNL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-18';
if (M.meta.asOf !== DATE) throw new Error(`RVNL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by the 18-Nov-2026 close). Results: board meeting 12-Nov-2026, filed after market hours.
const SRC = {
  res: { t: 'RVNL unaudited consolidated and standalone results for Q2/H1FY27 (filed with NSE/BSE 12-Nov-2026), as reported by PSU Connect (14-Nov-2026) and Mint via IndiaIPO (12-Nov-2026)', url: 'https://www.psuconnect.in/financial/rvnl-q2-results-pat-surges-59-qoq-to-254-cr-h1-pat-up-13' },
  ppt: { t: 'RVNL Q2FY27 investor presentation (order book by segment, EBITDA, cash flow), as reported by Free Press Journal (18-Nov-2026, 14:02 IST)', url: 'https://www.freepressjournal.in/business/rvnl-q2-profit-jumps-59-despite-revenue-slump-90099-crore-order-book-offers-growth-visibility' },
  call: { t: 'RVNL Q2FY27 earnings call, 17-Nov-2026 16:00 IST (CMD Salim Ahmed, CFO Chandan Kumar Verma)', url: 'https://www.multibagg.ai/deep-dive/concall-monitor/rail-vikas-nigam-ltd-MBEQU2567/q2-fy27' },
  pl: { t: 'PL Capital, RVNL Q2FY27 result update: "Guidance trimmed; valuation is full", SELL, TP ₹153 (from ₹165), 17-Nov-2026', url: 'https://www.plindia.com/pl-research/rail-vikas-nigam-rvnl-in-q2fy27-result-update-guidance-trimmed-valuation-is-full-sell/' },
  mint: { t: 'Mint via IndiaIPO: "Rail Vikas Nigam in focus today after mixed Q2 performance" (12-Nov-2026)', url: 'https://www.indiaipo.in/news/detail/rail-vikas-nigam-in-focus-today-after-mixed-q2-performance-stock-down-68-from-record-peak' },
  scr: { t: 'Screener.in quarterly results (consolidated; operating profit before other income) and daily closes', url: 'https://www.screener.in/company/RVNL/consolidated/' },
};

// Q2FY27 actual, our implied Q2 estimate and PL Capital's. GAM's Q2 estimate is the path the initiation implied:
// revenue +10.5% YoY (FY27E growth, assumptions._revenueWhy), EBITDA margin 4.5% (FY27E), other income a quarter of
// FY27E (non-treasury ₹495 cr + 4.5% on ₹3,697 cr net treasury = ₹661 cr, Screener basis incl. JV share), finance
// costs a quarter of ₹380 cr, depreciation ₹10 cr (Q1 run-rate), tax 26.5%.
const est = { rev: 5123 * 1.105 };
est.ebitda = est.rev * 0.045; est.oi = 661 / 4; est.int = 380 / 4; est.pbt = est.ebitda + est.oi - est.int - 10; est.pat = est.pbt * (1 - 0.265); est.eps = est.pat / sh;
const act = { rev: 4701, ebitda: 264, oi: 165, int: 93, dep: 10, pbt: 325, pat: 254, eps: 1.20 };
const q1 = { rev: 4321, ebitda: 185, oi: 147, int: 98, dep: 10, pbt: 224, pat: 160, eps: 0.76 };
const yy = { rev: 5123, ebitda: 217, oi: 234, int: 100, dep: 9, pbt: 342, pat: 231, eps: 1.10 };
const mg = o => o.ebitda / o.rev * 100;
const plRev = 4701 / 0.83; // PL Capital: revenue "17% below our estimate"
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: plRev, y: yy.rev, q: q1.rev, f: 'n0', note: 'Consensus = PL Capital estimate, implied by its "17% below our estimate"' },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: yy.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(yy), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: yy.oi, q: q1.oi, f: 'n0' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: yy.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: yy.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yy.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'Consolidated, Screener basis: EBITDA before other income; other income includes the share of joint-venture profit (₹37 cr in Q2). The company\'s presentation shows EBITDA of ₹294 cr (6.3%) on its own definition. GAM est. = the quarterly path implied by the initiation (revenue +10.5% YoY, EBITDA margin 4.5%, other income ₹165 cr, finance costs ₹95 cr, tax 26.5%). No pre-results poll found; PL Capital\'s revenue estimate shown as consensus.',
  src: [SRC.res, SRC.scr, SRC.pl],
};

const pcg = (a, b) => r1((a / b - 1) * 100);
const L = (k, a, q, y) => [k, pcg(a, q), pcg(a, y)];
const ops = {
  // The page labels these tables "Industry vertical" / "Geography" and "QoQ CC / YoY CC" (pilot template); for RVNL
  // they are operating lines and profit lines, with reported (₹) QoQ and YoY growth.
  verticals: [
    L('Revenue from operations', act.rev, q1.rev, yy.rev), L('Operating expenses', 4437, 4137, 4906), L('EBITDA (before other income)', act.ebitda, q1.ebitda, yy.ebitda),
    L('Revenue, H1FY27 vs H1FY26', 9022, 9022, 9032), L('EBITDA, H1FY27 vs H1FY26', 449, 449, 276),
  ],
  geos: [
    L('Other income (incl. JV share)', act.oi, q1.oi, yy.oi), L('Finance costs (IRFC pass-through)', act.int, q1.int, yy.int), L('Profit before tax', act.pbt, q1.pbt, yy.pbt),
    L('Net profit, consolidated', 253.7, 159.5, 230.5), L('Net profit, standalone', 214.7, 155.6, 196.1),
  ],
  kpis: [
    ['Order book (₹ cr)', '90,099', '~93,000', '-3.6% QoQ; 4.4x TTM revenue (PL Capital); 59% competitively bid'],
    ['Order book: railways / S&T / buildings (₹ cr)', '56,816 / 12,224 / 6,504', '', 'Metros 5,346; power 3,876; ports & roads 3,534; hydro 1,237'],
    ['Order inflow (₹ cr)', '7,132 (H1)', '', 'FY27 target ₹20,000-25,000 cr (call); bid pipeline ₹37,400 cr'],
    ['Operating cash flow, H1 (₹ cr)', '589', '(1,255) H1FY26', 'Swing of ₹1,844 cr as Ministry payments came in'],
    ['Net worth (₹ cr)', '10,102', '9,835 (Mar-26)', ''],
    ['Cash and equivalents (₹ cr)', '691', '556 (Mar-26)', ''],
    ['Effective tax rate (%)', '22', '29', 'Lower tax and higher JV profit lifted PAT'],
    ['Subsidiaries: revenue / PAT (₹ cr)', '56 / 6', '126 / -', 'Q2; JV and associate share ₹37 cr'],
  ],
  src: [SRC.ppt, SRC.res, SRC.call, SRC.pl],
};

const quotes = [
  ['Salim Ahmed, CMD', 'We are hopeful to maintain 10 to 15 percent growth in that revenue.', 'call'],
  ['Salim Ahmed, CMD', 'Definitely three and four you will see much much better results.', 'call'],
  ['Salim Ahmed, CMD', 'We are targeting 6 to 7 percent margin and we are hopeful to achieve that ... without other income, it\'s core EBITDA or core margins.', 'call'],
  ['Salim Ahmed, CMD', 'Our target is around 20,000, 20 to 25,000 we are expecting.', 'call'],
  ['Salim Ahmed, CMD', 'We are winning almost 7 to 10 percent of the contract.', 'call'],
  ['Salim Ahmed, CMD', 'So definitely these orders will not materialize in this year.', 'call'],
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
    ['Revenue growth (%)', [10.5, 9.1, 8.7], [4.5, 9.0, 8.7]],
    ['EBITDA margin (%)', [4.5, 4.7, 4.8], [5.0, 5.0, 5.1]],
    ['Other income incl. JV share (₹ cr)', [661, 616, 576], F.otherIncome.map(Math.round)],
  ],
};

const pe = V.blend.methods.find(m => m.key === 'pe'), ev = V.blend.methods.find(m => m.key === 'ev'), dcf = V.blend.methods.find(m => m.key === 'dcf');
const up = Math.round(V.upside);
const out = {
  symbol: 'RVNL', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-12', price: M.price.last, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: 'Margins finally turn, but revenue stalls and the book shrinks. FY27E revenue cut 5%, EPS up 1-4%: SELL retained',
  verdict: `Revenue missed by 17%, EBITDA and PAT beat on a 5.6% margin. We cut FY27E revenue to ₹${n0(F.sales[0])} cr but raise margins; EPS rises ${r1((ne[0] / oe[0] - 1) * 100)}% and the target to ₹${n0(V.tp)} (was ₹${n0(prev.tp)}). At ₹${n0(M.price.last)} our target implies ${-up}% downside: SELL.`,
  takeaways: [
    `Revenue ₹${n0(act.rev)} cr (-8% YoY, +9% QoQ) was 17% below our path and PL Capital's; H1 revenue ₹9,022 cr is flat (-0.1%) against the +10.5% we modelled for FY27E. Management blames the monsoon and still talks of 10-15% growth, which needs H2 to grow 19-29%.`,
    `EBITDA ₹${n0(act.ebitda)} cr, margin ${r1(mg(act))}% (Q1 4.3%, Q2FY26 4.2%; our 4.5%): the onerous-contract provisions of FY26 have stopped and H1 margin is 5.0% against 3.0%. PAT ₹${n0(act.pat)} cr (+10% YoY) beat our ₹${n0(est.pat)} cr on the margin, a 22% tax rate and a higher JV share.`,
    'Order book ₹90,099 cr (-3.6% QoQ): H1 inflow ₹7,132 cr against a target cut to ₹20,000-25,000 cr; the CMD concedes some orders "will not materialize in this year". H1 operating cash flow turned positive (₹589 cr against ₹-1,255 cr) as the Ministry paid.',
    `What changed: FY27E revenue growth 4.5% (was 10.5%), EBITDA margin 5.0% for FY27-28E (was 4.5-4.7%). The two offset: FY27-29E EPS up 1-4%. The 24.5x Sep-28E P/E is unchanged; target ₹${n0(V.tp)}.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation argued that RVNL is a thin-margin contractor whose nomination book is running down faster than bid work replaces it, and that the stock prices in growth the order book cannot deliver. Q2 confirms the revenue half: H1 revenue is flat, the order book fell for a second quarter, and inflows are a third of what is needed to hold the book.',
    'The margin half is better than we feared. A 5.6% quarterly margin (5.0% for H1) is the best since Q4FY25 and shows FY26\'s 3.8% was depressed by one-offs, as management said. Bid work is now 59% of the book; if it earns 4-5% (the annual report\'s own range) and nomination fees hold, 5% is a fair run-rate. We do not assume management\'s 6-7% core margin.',
    `Net, our EPS moves little (FY27E ₹${ne[0].toFixed(2)}, was ₹${oe[0].toFixed(2)}) and the target rises 4% to ₹${n0(V.tp)}. At ${r1(M.price.last / ne[1])}x FY28E EPS the stock still prices in the 10-15% growth that H1 did not deliver; the stock fell 3% the day after the call (₹195.5 to ₹189).`,
  ],
  valuation: {
    rows: [
      ['P/E (primary)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
      ['EV/EBITDA (cross-check)', `${ev.mult}x Sep-28E EBITDA plus net treasury`, Math.round(ev.value)],
      ['DCF (cross-check)', `Ke ${r1(V.ke)}%, terminal growth ${V.terminalGrowth}%`, Math.round(dcf.value)],
    ],
    text: `We keep the method and the multiple (24.5x P/E on Sep-28E EPS, the stock's own forward-P/E median since Apr-2021 adjusted for the railway-PSU de-rating; derived at initiation) and roll nothing forward: seven weeks on, only the earnings change. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${-up}% below the 18-Nov-2026 close of ₹${n0(M.price.last)}. PL Capital (17-Nov) is also SELL, with a ₹153 SOTP target (30x core EPS plus subsidiaries, JVs and cash).`,
    scen: [['Bear', SC.bear.tp, '21x: nomination runs off, bids won thin, margin back to ~4%'], ['Base', V.tp, '24.5x Sep-28E'], ['Bull', SC.bull.tp, '29x: 10-15% growth returns from H2, margin 5.5-6%']],
  },
  risks: [
    'Upside: H2 execution as strong as management says (19-29% growth) and the ₹10,000 cr of awards due "in 1-2 months" come through.',
    'Upside: margin reaches management\'s 6-7% core target; each 50 bp on FY28E revenue adds about ₹115 cr of EBITDA (~8% of EPS).',
    'Upside: large nomination orders (Vande Bharat sleeper maintenance, NMDC PMC) or a railway-PSU re-rating.',
    'Downside to our numbers: further onerous-contract provisions, delayed Ministry payments, or the order book shrinking faster.',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 18-Nov-2026: the 12-Nov-2026 results filing and presentation, the 17-Nov-2026 earnings call, PL Capital\'s 17-Nov result update, results-week news, and the 18-Nov closing price (Screener.in daily series).',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`RVNL Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est rev ${Math.round(est.rev)} PAT ${Math.round(est.pat)} vs act ${act.rev} / ${act.pat}`);
