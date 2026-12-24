// Tata Investment Corporation Q2FY27 results update (dated 3-Nov-2026, the trading day after the 2-Nov-2026 results).
// Writes data/raw/TATAINVEST/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and
// scenarios come from data/models/TATAINVEST.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js TATAINVEST && node tools/authoring/TATAINVEST.update-Q2FY27.js && node src/model.js TATAINVEST
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'TATAINVEST', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'TATAINVEST.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-11-03';
if (M.meta.asOf !== DATE) throw new Error(`TATAINVEST model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const PX = M.price.last;

// Sources (all public by the 3-Nov-2026 close). Tata Investment holds no earnings call.
const SRC = {
  res: { t: 'Tata Investment Corporation, unaudited standalone and consolidated results for the quarter and half year to 30-Sep-2026, filed with BSE/NSE 2-Nov-2026 (board meeting 4:15-5:45 pm)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/6267a58f-85f3-45a2-83e6-325d9bd744af.pdf' },
  tb: { t: 'Trade Brains, 3-Nov-2026 17:16 IST (results summary; NSE close ₹553.95, -3.05%)', url: 'https://tradebrains.in/indian-markets/tata-investment-corporation-q2-net-profit-declines-218-yoy-to-1159-cr-on-lower-dividend-income-and-investment-returns-12779476' },
  iw: { t: 'Investywise, 2-Nov-2026 (results filing summary)', url: 'https://www.investywise.com/tata-unaudited-financial-results-q2-fy27/' },
  bse: { t: 'BSE equity bhavcopy, 3-Nov-2026 (closing prices of the 71 listed holdings)', url: 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261103_F_0000.CSV' },
  scr: { t: 'Screener.in quarterly results (consolidated)', url: 'https://www.screener.in/company/TATAINVEST/consolidated/' },
};

// Q2FY27 actual (consolidated, ₹ cr), and our implied Q2 estimate. GAM's Q2 estimate = the initiation's FY27E
// spread on FY26's quarterly pattern: revenue = FY27E ₹439.3 cr x Q2's 38.8% share of FY26 revenue (154/397);
// other income incl. associates = FY27E ₹140 cr x Q2's 20.2% share of FY26 (25/124); costs = FY27E ₹46 cr / 4;
// depreciation ₹1 cr; tax 10%.
const est = { rev: 439.3 * 154 / 397, oi: 140 * 25 / 124, cost: 46 / 4, dep: 1 };
est.pbt = est.rev + est.oi - est.cost - est.dep; est.pat = est.pbt * 0.9; est.eps = est.pat / 50.6; est.tax = 10;
const act = { rev: 122.30, div: 114.33, fv: -2.34, oi: 26.68 + 0.65, assoc: 26.68, pbt: 136.63, pat: 115.92, eps: 2.29, real: 153.95 };
act.tax = (act.pbt - act.pat) / act.pbt * 100;
const q1 = { rev: 151.66, div: 113.33, fv: 21.96, assoc: 41.75, pbt: 181.06, pat: 143.51, eps: 2.84, real: 68.52 }; q1.tax = (q1.pbt - q1.pat) / q1.pbt * 100;
const ly = { rev: 153.98, div: 116.44, fv: 27.28, assoc: 24.49, pbt: 167.43, pat: 148.16, eps: 2.93, real: 167.07 }; ly.tax = (ly.pbt - ly.pat) / ly.pbt * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n1' },
    { k: '  of which dividends (₹ cr)', a: act.div, e: null, c: null, y: ly.div, q: q1.div, f: 'n1' },
    { k: '  of which fund/fair-value gains (₹ cr)', a: act.fv, e: null, c: null, y: ly.fv, q: q1.fv, f: 'n1' },
    { k: 'Share of associates (₹ cr)', a: act.assoc, e: null, c: null, y: ly.assoc, q: q1.assoc, f: 'n1' },
    { k: 'Other income incl. associates (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.assoc + 0.36, q: q1.assoc + 0.45, f: 'n1' },
    { k: 'Profit before tax (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n1' },
    { k: 'Tax rate (%)', a: act.tax, e: null, c: null, y: ly.tax, q: q1.tax, f: 'pct', pp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n1' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
    { k: 'Realised gains to reserves (₹ cr)', a: act.real, e: null, c: null, y: ly.real, q: q1.real, f: 'n1' },
  ],
  note: `GAM est. = the initiation's FY27E spread on FY26's quarterly pattern (revenue ₹439 cr x 38.8%, other income ₹140 cr x 20.2%, costs ₹46 cr / 4, tax 10% against 15.2% actual). Gains on selling shares (₹154 cr after tax in Q2) go straight to reserves and are not in PAT. No broker covers the stock: no consensus.`,
  src: [SRC.res, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = {
  verticals: [
    ['Consolidated income line (QoQ / YoY, %)', null, null],
    ['Dividend income', pc(114.33, 113.33), pc(114.33, 116.44)],
    ['Interest income', pc(6.98, 13.05), pc(6.98, 7.35)],
    ['Rent from investment property', pc(3.33, 3.32), pc(3.33, 2.91)],
    ['Revenue from operations', pc(122.30, 151.66), pc(122.30, 153.98)],
    ['Share of associates (Tata AMC)', pc(26.68, 41.75), pc(26.68, 24.49)],
    ['Total expenses', pc(13.00, 12.80), pc(13.00, 11.40)],
    ['PAT', pc(115.92, 143.51), pc(115.92, 148.16)],
  ],
  geos: [
    ['Standalone (QoQ / YoY, %)', null, null],
    ['Dividend income', pc(113.38, 205.83), pc(113.38, 116.30)],
    ['Total income', pc(146.94, 209.35), pc(146.94, 148.52)],
    ['PAT', pc(117.99, 163.89), pc(117.99, 121.88)],
    ['Realised gains to reserves', pc(153.95, 68.52), pc(153.95, 167.07)],
    ['PAT + realised gains', pc(271.94, 232.41), pc(271.94, 288.95)],
  ],
  kpis: [
    ['Look-through value (₹ cr)', n0(36332), n0(34994), 'At 3-Nov-2026 vs 30-Sep-2026 closes (initiation); residual on 30-Sep books'],
    ['Discount to look-through (%)', '22.9', '10.4', 'At ₹554 vs ₹620 on 30-Sep; median since 2021: 22%'],
    ['Standalone total equity (₹ cr)', n0(30790.64), n0(33163.25), 'Q2 fair-value loss on equities ₹2,910 cr pre-tax (OCI)'],
    ['Total equity per share (₹)', '608.6', '655.5', 'Book value after deferred tax'],
    ['Deferred tax liabilities (₹ cr)', n0(3692.54), n0(3364.50), 'Previous column: 31-Mar-2026'],
    ['Investments bought / sold, H1 (₹ cr)', '8,232 / 8,126', '7,383 / 7,299', 'Consolidated; previous column: H1FY26'],
    ['Realised gains, H1 (₹ cr)', '222.5', '241.4', 'After tax, to reserves; previous column: H1FY26'],
    ['Simto (subsidiary) Q2 PAT (₹ cr)', '(28.8)', '–', 'Revenue (₹15.9 cr): the fund-mark loss sits here'],
  ],
  src: [SRC.res, SRC.bse],
};

const quotes = [
  ['Results filing, note 3', 'In addition to the Profit After Tax as disclosed above, the Company has realised profits on sale of equity investments credited to Retained Earnings in the Balance Sheet ... Realised Profit on sale of investment credited to Retained Earnings (Net of Taxes) 153.95.', 'res'],
  ['Auditors\' review report (consolidated)', 'We did not review the unaudited financial results of one subsidiary ... [which] reflect Group\'s share of total revenue of Rs. (15.94) crores ... total profit/(loss) after tax of Rs. (28.76) crores ... for the quarter.', 'res'],
  ['Auditors\' review report (consolidated)', 'The Statement also includes the Group\'s share of profit/(loss) after tax of Rs. 26.68 crores ... in respect of three associates.', 'res'],
  ['Board outcome letter, 2-Nov-2026', 'The meeting commenced at 4:15 p.m. and concluded at 5:45 p.m.', 'res'],
  ['Note', 'Tata Investment holds no earnings call and publishes no presentation; the filing is the only management disclosure for the quarter.', 'res'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t.split(',').slice(0, 2).join(',') }));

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
    ['Revenue growth (%)', A.segments[0]._initGrowth, A.segments[0].growth],
    ['Other income incl. associates (₹ cr)', A._initOtherIncome, A.otherIncome],
    ['Tax rate (%)', A._initTaxRate, A.taxRate],
    ['Costs (₹ cr)', A._initUnallocated, A.unallocated],
  ],
};

const parts = A.valuation.parts, ps = v => v / sh;
const tataBig = parts.slice(0, 4).reduce((s, p) => s + p.adj.base, 0);
const ltv = parts.slice(0, 7).reduce((s, p) => s + p.adj.base, 0);
const pe = V.blend.methods.find(m => m.key === 'pe');
const disc = r1((1 - PX * sh / ltv) * 100);
const out = {
  symbol: 'TATAINVEST', quarter: 'Q2FY27', date: DATE, resultDate: '2026-11-02', price: PX, priceDate: M.price.lastDate,
  rating: V.upside >= 15 ? 'BUY' : V.upside >= -5 ? 'HOLD' : 'SELL', tp: V.tp, upside: r1(V.upside), bull: SC.bull.tp, bear: SC.bear.tp,
  prev: { rating: prev.rating, tp: prev.tp, date: prev.date, price: prev.price, bull: prev.bull, bear: prev.bear },
  title: `Weak quarter on fund marks, but the portfolio is up and the discount is back at its median: upgrade to HOLD, TP ₹${n0(V.tp)}`,
  verdict: `A clear miss on our path: PAT ₹116 cr (-22% YoY) vs our ~₹${n0(est.pat)} cr, on a fund-mark loss, half the interest income and a 15% tax rate. It barely matters for value: the holdings are worth 4% more than at initiation and the stock is 11% lower, so the discount is back to its 22% median. Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}), ${r1(V.upside)}% upside at ₹${PX}: HOLD (was SELL).`,
  takeaways: [
    `Revenue ₹122 cr (-21% YoY, -19% QoQ): dividends flat at ₹114 cr, interest halved QoQ to ₹7 cr, and fund/fair-value marks a ₹2 cr loss (₹27 cr gain a year ago), the loss sitting in the Simto subsidiary (Q2 loss ₹29 cr). Associates (Tata AMC) ₹27 cr, +9% YoY.`,
    `PAT ₹116 cr vs our implied ₹${n0(est.pat)} cr: 31% below. Q1's 51% dividend jump was timing, not run-rate. Realised gains of ₹154 cr after tax went to reserves, so "economic" profit (PAT + realised gains) was ₹270 cr, -14% YoY.`,
    `Value moved the other way: at 3-Nov closes the look-through value is ₹${n0(ltv)} cr (+4% on 30-Sep; Trent +16%, Tata Consumer +13%, TCS +22%), while the stock fell 11% to ₹${PX}. The discount went from 10% to ${disc}%, i.e. back to its 2021-26 median.`,
    `We cut FY27-29E EPS by 22-24% (revenue -14% in FY27E, tax 15% from 10%). These feed only the P/E cross-check: the target is the sum of the parts less the unchanged 22% discount, ₹${n0(V.tp)}. Upgrade to HOLD on price, not on the quarter.`,
  ],
  results, ops, quotes,
  view: [
    'The initiation said Tata Investment is a Tata-group basket that traded at a 10% discount against a 22% median, so the stock had to fall or the holdings had to rise. Both happened within five weeks: holdings +4%, stock -11%. The SELL case has played out; at a 23% discount the stock is fairly priced on our method.',
    `The quarter itself was weak, and we take it at face value. Q1's strong dividends were the early AGM season, not a higher run-rate: H1 dividends ₹228 cr (+11% YoY) is the right base. Fund marks are volatile (the subsidiary booked a ₹16 cr loss), interest income halved QoQ, and tax ran at 18% in H1. We cut FY27E revenue to ₹347 cr (-14%, was +9%), other income to ₹133 cr and raise tax to 15%; FY27E PAT falls 24% to ₹${n0(F.pat[0])} cr.`,
    `None of that moves the target: earnings are under 1.5% of the ₹36,000 cr portfolio, and gains on selling shares bypass profit. What matters is the prices of Titan, Trent, Tata Consumer and Tata Capital (${Math.round(tataBig / ltv * 100)}% of value) and the discount. We re-mark the holdings at 3-Nov closes and re-base the unlisted residual on the 30-Sep balance sheet (₹5,215 cr, was ₹5,338 cr).`,
  ],
  valuation: {
    rows: [
      ['Titan, Trent, Tata Consumer, Tata Capital', '3-Nov-2026 BSE closes x Mar-26 share counts', Math.round(ps(tataBig))],
      ['Other listed Tata companies', 'Voltas, Indian Hotels, Tata Chemicals, Tata Steel, Tata Motors, Elxsi, Power, TCS', Math.round(ps(parts[4].adj.base))],
      ['Other listed shares', '61 non-Tata holdings', Math.round(ps(parts[5].adj.base))],
      ['Unlisted, funds, bonds, associates', '30-Sep-2026 books (equity + deferred tax less listed marks)', Math.round(ps(parts[6].adj.base))],
      ['Less: holding-company discount (22%)', 'Own median, Jun-2021 to Sep-2026', Math.round(ps(parts[7].adj.base))],
      ['Sum of the parts (primary)', `Look-through ₹${n0(ltv)} cr less 22%`, Math.round(V.blend.methods.find(m => m.key === 'sotp').value)],
      ['P/E (cross-check)', `${pe.mult}x Sep-28E EPS ₹${r1(pe.metric)}`, Math.round(pe.value)],
    ],
    text: `Method and discount unchanged (sum of the parts less the stock's own 22% median discount). Target ₹${n0(V.tp)} (was ₹${n0(prev.tp)}): +4% look-through value. At the 3-Nov-2026 close of ₹${PX} (-3.05% on the day, after the results came out after market on 2-Nov) the upside is ${r1(V.upside)}%: HOLD. The P/E cross-check falls to ₹${n0(pe.value)} on the lower EPS.`,
    scen: [['Bear', SC.bear.tp, 'Discount back to 58%, its pre-2024 median; holdings at 3-Nov prices'], ['Base', V.tp, '22% median discount on 3-Nov look-through value'], ['Bull', SC.bull.tp, 'Discount narrows to 10%, its 30-Sep-2026 level']],
  },
  risks: [
    'Upside: renewed speculation about a Tata Sons listing, which drove the 2024 re-rating and the narrow discount at initiation; a cut in the discount to 10% is worth ~₹650.',
    'Downside: the discount re-widens towards its pre-2024 58% median (bear case ₹300) as the Tata Sons story fades.',
    `Concentration: Titan, Trent, Tata Consumer and Tata Capital are ${Math.round(tataBig / ltv * 100)}% of look-through value; a 10% fall in the four costs ~₹${Math.round(tataBig * 0.1 * 0.78 / sh)} a share.`,
    'Reported earnings stay volatile (fund marks, dividend timing, tax), which can move the stock even though value does not change.',
    'Tax on realisation: our value is before tax on selling holdings (deferred tax ₹3,693 cr is added back).',
  ],
  estimates,
  asOfNote: 'Written with information public by the close on 3-Nov-2026: the 2-Nov-2026 results filing (standalone and consolidated, with balance sheets and auditors\' review reports), results-day news, and 3-Nov-2026 closing prices (NSE close for the stock as reported by Trade Brains; BSE bhavcopy for the holdings). The company holds no earnings call.',
  sources: Object.values(SRC),
};
fs.mkdirSync(path.join(RD, 'updates'), { recursive: true });
fs.writeFileSync(path.join(RD, 'updates', 'Q2FY27.json'), JSON.stringify(out, null, 1));
console.log(`TATAINVEST Q2FY27 update: ${out.rating} ₹${out.tp} (was ${prev.rating} ₹${prev.tp}), price ₹${out.price} on ${out.priceDate}, upside ${out.upside}%; est PAT ${Math.round(est.pat)} vs act ${act.pat}; ltv ${Math.round(ltv)} disc ${disc}`);
