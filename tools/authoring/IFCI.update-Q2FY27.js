// IFCI Q2FY27 results update (dated 13-Nov-2026: the board approved the results on Thursday 12-Nov-2026, meeting 2:00-4:25 pm,
// filed with BSE at ~16:50 IST after market hours; Friday 13-Nov-2026 is the next trading day).
// Writes data/raw/IFCI/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come
// from data/models/IFCI.json; the old (initiation) figures from the frozen initiation model public/frozen/IFCI.json and
// history.json. Consolidated basis, as the initiation (lender engine; "AUM" = earning assets).
// Usage: node src/model.js IFCI && node tools/authoring/IFCI.update-Q2FY27.js && node src/model.js IFCI
// Do NOT run tools/authoring/IFCI.js for the update: it is guarded and leaves the 30-Sep initiation text as published.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'IFCI';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const SH = 269.4314331;
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const v = (a, e) => (a / e - 1) * 100;

const SRC = {
  res: { t: 'IFCI Ltd, unaudited standalone and consolidated results for the quarter and half year to 30-Sep-2026, with notes, balance sheets, cash flows and the auditors\' (Dhawan & Co.) limited review reports; board meeting 12-Nov-2026, filed with BSE 12-Nov-2026 (~16:50 IST)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/ea938a4a-0d4a-45e2-a812-931ff095a5df.pdf' },
  bse: { t: 'BSE equity bhavcopy, 13-Nov-2026 (IFCI close ₹62.23, previous close ₹63.30; National Stock Exchange of India close ₹1,990.05)', url: 'https://www.bseindia.com/download/BhavCopy/Equity/BhavCopy_BSE_CM_0_0_0_20261113_F_0000.CSV' },
  scr: { t: 'Screener.in consolidated quarterly results and closing prices (IFCI; National Stock Exchange of India, BSE 544937)', url: 'https://www.screener.in/company/IFCI/consolidated/' },
  gnse: { t: 'GAM Research, National Stock Exchange of India Q2FY27 results update, 4-Nov-2026 (SELL, target ₹1,610)' },
};

// Quarterly P&L, consolidated (₹ cr), from the filing (scanned; every line reconciled to the statement's totals and to
// Screener's quarterly table). fee = revenue from operations other than interest (dividends, rent, SHCIL's fees and
// commission, fair-value change, sale of products and services); opex = expenses other than finance cost and impairment
// (fee and commission expense, materials, employees, depreciation, others); oi = other income + exceptional gain.
const q2fy26 = { ii: 89.36, rev: 732.28, int: 107.01, opex: 27.40 + 0.37 + 0.10 + 89.55 + 20.92 + 104.99, prov: 20.35, oi: 19.93, pbt: 381.47, pat: 317.40, own: 142.93, eps: 0.53 };
const q1 = { ii: 113.28, rev: 327.06, int: 103.75, opex: 30.74 + 0.36 + 0.11 + 74.40 + 20.22 + 77.48, prov: -44.62, oi: 30.67 + 0.64, pbt: 95.93, pat: 60.27, own: 33.52, eps: 0.12 };
const act = { ii: 126.15, rev: 733.04, int: 96.46, opex: 33.34 + 0.26 + 0.08 + 77.96 + 19.59 + 101.67, prov: -2.14, oi: 1.06 + 7.45, pbt: 414.33, pat: 323.26, own: 149.14, eps: 0.55 };
for (const o of [q2fy26, q1, act]) { o.fee = o.rev - o.ii; o.ppop = o.rev - o.int - o.opex; }

// GAM's implied Q2 estimate (initiation, frozen model): each FY27E line less the Q1 actual, spread evenly over Q2-Q4,
// except dividends, which arrive in Q2 (FY26: ₹385.54 cr of ₹389.94 cr): FY27E dividends = FY26's ₹389.94 cr, less Q1's
// ₹10.83 cr, all in Q2. Tax 20%, minorities 52%, 269.43 cr shares (initiation drivers).
const DIV = 389.94 - 10.83;
const est = { ii: (F0.interestIncome[0] - q1.ii) / 3, int: (F0.interest[0] - q1.int) / 3, opex: (F0.opex[0] - q1.opex) / 3, prov: (F0.provisions[0] - q1.prov) / 3, oi: (F0.otherIncome[0] - q1.oi) / 3 };
est.fee = (F0.feeIncome[0] - q1.fee - DIV) / 3 + DIV; est.rev = est.ii + est.fee; est.ppop = est.rev - est.int - est.opex;
est.pbt = est.ppop - est.prov + est.oi; est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.own = est.pat * (1 - 0.52); est.eps = est.own / SH;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Dividends, fees and other (₹ cr)', a: act.fee, e: est.fee, c: null, y: q2fy26.fee, q: q1.fee, f: 'n0' },
    { k: 'Revenue from operations (₹ cr)', a: act.rev, e: est.rev, c: null, y: q2fy26.rev, q: q1.rev, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Operating costs incl. depreciation (₹ cr)', a: act.opex, e: est.opex, c: null, y: q2fy26.opex, q: q1.opex, f: 'n0' },
    { k: 'Pre-provision operating profit (₹ cr)', a: act.ppop, e: est.ppop, c: null, y: q2fy26.ppop, q: q1.ppop, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'PAT to IFCI shareholders (₹ cr)', a: act.own, e: est.own, c: null, y: q2fy26.own, q: q1.own, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: each line = FY27E less the Q1 actual, spread evenly over Q2-Q4, except dividends, which arrive in Q2 (FY26: ₹385.5 cr of ₹389.9 cr): FY26's ₹389.9 cr less Q1's ₹10.8 cr is put in Q2. Tax 20%, minorities 52%. Between PPOP and PBT: impairment (Q2 a ₹2.1 cr write-back, our path a ₹14.9 cr charge; Q1 a ₹44.6 cr write-back) and other income incl. a ₹7.5 cr exceptional gain. Lower finance and operating costs are tagged as beats. No broker covers IFCI: no consensus.`,
  src: [SRC.res, SRC.scr],
};

const ops = {
  verticalsHead: 'Income lines, Q2FY27 (₹ cr)',
  geosHead: 'Balance sheet, 30-Sep-26 (seq. = vs Mar-26)',
  cols: ['Sequential (%)', 'YoY (%)'],
  verticals: [
    ['Interest income (126.2)', r1(v(126.15, 113.28)), r1(v(126.15, 89.36))],
    ['Dividends, mostly NSE (389.9)', null, r1(v(389.93, 385.54))],
    ['SHCIL fees and commission (168.0)', r1(v(168.00, 157.95)), r1(v(168.00, 147.47))],
    ['Sale of services (78.3)', r1(v(78.32, 58.47)), r1(v(78.32, 79.39))],
    ['Employee costs (78.0)', r1(v(77.96, 74.40)), r1(v(77.96, 89.55))],
    ['Finance cost (96.5)', r1(v(96.46, 103.75)), r1(v(96.46, 107.01))],
  ],
  geos: [
    ['Owners\' equity (11,406)', r1(v(11406.10, 8944.44)), r1(v(11406.10, 8863.01))],
    ['Investments, mostly NSE (19,296)', r1(v(19295.78, 15080.61)), r1(v(19295.78, 15444.39))],
    ['Cash and bank balances (4,978)', r1(v(4977.98, 7102.14)), r1(v(4977.98, 3926.94))],
    ['Loans, net (1,175)', r1(v(1174.76, 1193.86)), r1(v(1174.76, 1263.97))],
    ['Borrowings (3,145)', r1(v(3145.01, 3523.02)), r1(v(3145.01, 3507.36))],
    ['Non-controlling interest (8,978)', r1(v(8978.12, 6560.09)), r1(v(8978.12, 6639.22))],
  ],
  kpis: [
    ['Owners\' book per share (₹)', '42.3', '33.2 (Mar-26)', 'NSE marked at the 30-Sep close of ₹1,763 (our initiation NAV: ₹42.1); ₹46.3 with NSE at the 13-Nov close of ₹1,990'],
    ['Other comprehensive income (₹ cr)', '4,664', '42', 'Mostly the NSE re-mark (pre-tax fair-value gain ~₹5,306 cr); owners\' share ₹2,465 cr'],
    ['Fair-value change in P&L (₹ cr)', '(44.2)', '(26.4)', 'H1 loss ₹70.6 cr, ₹58.7 cr of it at IFCI standalone; we had assumed gains of ~₹30 cr a quarter'],
    ['SHCIL PAT (₹ cr)', '369.0', '56.8', 'Audited, per the review report; Q2 carries the NSE dividend. Outside holders own 47.14%'],
    ['IFCI standalone PAT (₹ cr)', '12.2', '8.6', 'PBT ₹3.3 cr; deferred-tax credit ₹8.9 cr; ₹63.7 cr of dividend income in Q2'],
    ['Gross NPAs, standalone (₹ cr / %)', '3,566 / 99.23', '3,522 / 95.68', 'No new loans since FY22: the standard book is almost gone'],
    ['CRAR, standalone (%)', '(18.42)', '(17.58)', 'Minimum 15%; auditors\' emphasis of matter. Standalone net worth ₹1,809 cr'],
    ['Stage 3 interest booked and written off (₹ cr)', '19.72', '18.90', 'In interest income and written off in the same quarter: no profit effect'],
    ['Subordinated debt (₹ cr)', '276', '745 (Mar-26)', '₹468.55 cr repaid in H1 from cash; no new borrowing'],
  ],
  src: [SRC.res, SRC.scr],
};

// IFCI held no earnings call and issued no press release or presentation for Q2: the statements below are the company's
// own words in the notes to the results, and the auditors' review report.
const quotes = [
  ['IFCI, notes to the Q2FY27 results (note 5)', 'Since IFCI has not been taking any fresh loan exposure, it has resulted in reduction in standard loan accounts and higher Level of NPAs.'],
  ['IFCI, notes to the Q2FY27 results (note 9)', 'The Capital Risk Adequacy Ratio (CRAR) stands at (-) 18.42% as on September 30, 2026, which is below the minimum CRAR of 15%.'],
  ['IFCI, notes to the Q2FY27 results (note 2)', 'In-principle approval has been accorded to consider \'Consolidation of IFCI Group\' which entails Merger / Amalgamation of certain group companies at the holding company level and subsidiary company level.'],
  ['IFCI, notes to the Q2FY27 results (note 4)', 'Since, there is no expectation of recovery, the same has been written off as bad debts in the same period. Hence, there is no impact on net profit or loss for the period.'],
  ['Dhawan & Co., auditors\' review report', 'The Audit Committee (consisting of one Independent Director and 3 Non-Executive Directors and 1 whole time director, pending appointment of requisite number of Independent Directors by Govt. of India).'],
].map(([who, text]) => ({ who, text, src: 'IFCI Q2FY27 results filing, 12-Nov-2026' }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Interest income (₹ cr)', old: F0.interestIncome, neu: F.interestIncome, f: 'n0' },
    { k: 'Dividends, fees and other (₹ cr)', old: F0.feeIncome, neu: F.feeIncome, f: 'n0' },
    { k: 'Finance cost (₹ cr)', old: F0.interest, neu: F.interest, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT, consolidated (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'PAT to IFCI shareholders (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.patAttrib.map(x => x / SH), neu: F.patAttrib.map(x => x / SH), f: 'n2' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Earning-asset growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Tax rate (%)', F0.taxRate, F.taxRate],
    ['Borrowings (₹ ’000 cr)', F0.borrowings.map(x => x / 1000), F.borrowings.map(x => x / 1000)],
  ],
};

module.exports = { SYM, DATE, F, F0, V, V0, SC, prev, act, est, q1, q2fy26, SH, r1, n0, sp, v, SRC, results, ops, quotes, estimates, M, RD };
if (require.main === module) require('./IFCI.update-Q2FY27.b.js');
