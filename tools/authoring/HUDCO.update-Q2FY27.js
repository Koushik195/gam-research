// HUDCO Q2FY27 results update (dated 5-Nov-2026: the board approved the results on Wednesday 4-Nov-2026, filed during
// market hours (PSU Watch 15:41 IST) with the earnings call the same day; Thursday 5-Nov-2026 is the next trading day).
// Writes data/raw/HUDCO/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/HUDCO.json; the old (initiation) figures from the frozen initiation model public/frozen/HUDCO.json
// and history.json. Consolidated (≈ standalone) basis, as the initiation.
// Usage: node src/model.js HUDCO && node tools/authoring/HUDCO.update-Q2FY27.js && node src/model.js HUDCO
// Do NOT run tools/authoring/HUDCO.js after this: it would rewrite the 30-Sep initiation text.
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'HUDCO';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-05';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, V0 = M0.forecast.dcf;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');
const sp = v => (v < 0 ? `(${Math.abs(r1(v))}%)` : `+${r1(v)}%`);
const v = (a, e) => (a / e - 1) * 100;

const SRC = {
  psuw: { t: 'PSU Watch, "HUDCO net profit rises 31.5% to Rs 1,762 crore in H1 FY27; loan book expands 29%" (4-Nov-2026, 15:41 IST)', url: 'https://psuwatch.com/newsupdates/hudco-net-profit-rises-315-to-rs-1762-crore-in-h1-fy27-loan-book-expands-29' },
  ipsu: { t: 'Indian PSU, "HUDCO Q2 Results: Profit Rises 28% to Rs 911 Crore; Declares Rs 1.35 Interim Dividend" (4-Nov-2026; consolidated P&L lines from the filing)', url: 'https://indianpsu.com/hudco-q2-results-fy27-profit-rises-28-percent/' },
  mb: { t: 'Multibagg, "HUDCO H1 profit rises 31.5% as spread narrows and leverage rises" (5-Nov-2026; H1FY27 investor presentation ratios)', url: 'https://www.multibagg.ai/market-pulse/articles/hudco-h1-profit-spread-leverage-ppt-cmw3kbkrk004h2kqq3mtgdyia' },
  call: { t: 'HUDCO Q2FY27 earnings call, 4-Nov-2026 (as summarised by Compounding AI, published 6-Nov-2026; transcript filed later)', url: 'https://compoundingai.in/market-news/hudco-q2-fy27-earnings-call' },
  scr: { t: 'Screener.in consolidated quarterly results and daily closing prices', url: 'https://www.screener.in/company/HUDCO/consolidated/' },
};

// Quarterly P&L (consolidated, ₹ cr). Revenue, finance cost, expenses, other income, PBT, PAT, EPS: Screener (= filing).
// Interest income: Q2FY27 ₹4,023 cr and Q2FY26 ₹3,197 cr from the filing (Indian PSU); Q1FY27 = 8.89% annualised on the
// average book (initiation). Fees = revenue − interest income. Costs = Screener expenses (opex + impairment) + depreciation.
const q2fy26 = { book: 144554, ii: 3197, rev: 3219, int: 2147, cost: 147 + 3, oi: 32, pbt: 955, pat: 710, eps: 3.55 };
const q1 = { book: 173123, prevBook: 160724, rev: 3717, int: 2561, cost: 109 + 2, oi: 20, pbt: 1066, pat: 851, eps: 4.25 };
q1.ii = Math.round(0.0889 * (q1.book + q1.prevBook) / 2 / 4);
const act = { book: 186111, prevBook: 173123, ii: 4023, rev: 4040, int: 2857, cost: 69 + 3, oi: 11, pbt: 1122, pat: 911, eps: 4.55 };
for (const o of [q2fy26, q1, act]) { o.fee = o.rev - o.ii; o.nii = o.ii - o.int; o.pre = o.nii + o.fee - o.cost; if (o.prevBook) o.avg = (o.prevBook + o.book) / 2; }

// GAM's implied Q2 estimate (initiation, frozen model): the book compounds evenly from the Q1 actual to FY27E
// ₹2,02,512 cr (+26%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average
// book; other income a third of the remainder; tax 20.6%; 200.19 cr shares.
const g = Math.pow(F0.aum[0] / q1.book, 1 / 3);
const bk = [q1.book * g, q1.book * g * g, F0.aum[0]];
const avgQ = [(q1.book + bk[0]) / 2, (bk[0] + bk[1]) / 2, (bk[1] + bk[2]) / 2];
const share = avgQ[0] / (avgQ[0] + avgQ[1] + avgQ[2]);
const est = { book: bk[0], avg: avgQ[0] };
est.ii = (F0.interestIncome[0] - q1.ii) * share; est.fee = (F0.feeIncome[0] - q1.fee) * share; est.int = (F0.interest[0] - q1.int) * share;
est.cost = (F0.opex[0] + F0.provisions[0] - q1.cost) * share; est.oi = (F0.otherIncome[0] - q1.oi) / 3;
est.nii = est.ii - est.int; est.pre = est.nii + est.fee - est.cost; est.pbt = est.pre + est.oi;
est.pat = est.pbt * (1 - F0.taxRate[0] / 100); est.eps = est.pat / 200.19;
const ann = (o, k) => (o.avg ? o[k] * 4 / o.avg * 100 : null);
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Loan book (₹ cr)', a: act.book, e: est.book, c: null, y: q2fy26.book, q: q1.book, f: 'n0' },
    { k: 'Interest income (₹ cr)', a: act.ii, e: est.ii, c: null, y: q2fy26.ii, q: q1.ii, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.int, e: est.int, c: null, y: q2fy26.int, q: q1.int, f: 'n0' },
    { k: 'Net interest income (₹ cr)', a: act.nii, e: est.nii, c: null, y: q2fy26.nii, q: q1.nii, f: 'n0' },
    { k: 'Yield, % avg. loans (ann.)', a: ann(act, 'ii'), e: ann(est, 'ii'), c: null, y: null, q: ann(q1, 'ii'), f: 'n2', bp: true },
    { k: 'NII / avg. loans, ann. (%)', a: ann(act, 'nii'), e: ann(est, 'nii'), c: null, y: null, q: ann(q1, 'nii'), f: 'n2', bp: true },
    { k: 'Costs + impairment (₹ cr)', a: act.cost, e: est.cost, c: null, y: q2fy26.cost, q: q1.cost, f: 'n0' },
    { k: 'PBT (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: q2fy26.pbt, q: q1.pbt, f: 'n0' },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: q2fy26.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: q2fy26.eps, q: q1.eps, f: 'n2' },
  ],
  note: `Consolidated. GAM est. = the initiation's FY27E path: loan book compounding ${r1((g - 1) * 100)}% a quarter from Q1 to the FY27E ₹${n0(F0.aum[0])} cr (+26%); each P&L line = FY27E total less the Q1 actual, spread over Q2-Q4 in proportion to average book (Q2 share ${r1(share * 100)}%); tax ${F0.taxRate[0]}%, 200.19 cr shares. Q1 interest income = 8.89% annualised on the average book (initiation basis). "Costs + impairment" = Screener's expense line plus depreciation (ECL stock fell to ₹1,279 cr from ₹1,680 cr a year earlier). Yield and NII ratios are GAM's on the reported book (company H1: yield 8.83%, NIM 2.64%). Higher is worse for finance cost and costs: read their tags inversely. No consensus poll was found.`,
  src: [SRC.ipsu, SRC.psuw, SRC.scr],
};

// The page labels the two tables "Industry vertical" / "Geography" and the columns "QoQ CC" / "YoY CC": here they are
// lending volumes and balance-sheet items, QoQ and YoY in % (– = not disclosed in the results material).
const ops = {
  verticals: [
    ['Loan book (₹1,86,111 cr)', r1(v(186111, 173123)), r1(v(186111, 144554))],
    ['Loan book ex-EBR (₹1,66,111 cr)', r1(v(166111, 153123)), r1(v(166111, 124554))],
    ['Sanctions, H1 (₹1,04,592 cr)', null, 12.5],
    ['Disbursements, H1 (₹35,372 cr)', null, 36.9],
    ['Disbursements, Q2 (₹18,995 cr)', r1(v(35372 - 16377, 16377)), null],
  ],
  geos: [
    ['Net worth (₹22,959 cr)', null, 27.3],
    ['Borrowings (₹1,65,159 cr)', r1(v(165159, 141677)), null],
    ['Interest income, Q2 (₹4,023 cr)', r1(v(4023, q1.ii)), r1(v(4023, 3197))],
  ],
  kpis: [
    ['Loan book (₹ cr)', '1,86,111', '1,73,123', '+₹12,988 cr QoQ; +₹25,387 cr (+15.8%) since Mar-26; 99.25% government and agencies'],
    ['Disbursements (₹ cr)', '18,995 (Q2)', '16,377', 'H1 ₹35,372 cr (+37%) vs ₹65,000 cr FY27 target; Q2 implied as H1 less Q1'],
    ['Sanctions, H1 (₹ cr)', '1,04,592', '65,485 (Q1)', '+12.5% YoY; PPP sanctions ~₹9,000 cr (incl. Dharavi)'],
    ['Yield / cost of funds, H1 (%)', '8.83 / 7.07', '— / 6.95', 'H1FY26 9.12 / 7.04; FY26 9.13 / 7.17'],
    ['Spread / NIM, H1 (%)', '1.76 / 2.64', '1.83 (spread)', 'H1FY26 2.08 / 2.98. Call: Q2 spread 1.96%, NIM 2.93% (different basis)'],
    ['Gross / net NPA (%)', '0.71 / 0.04', '—', 'FY26 1.04 / 0.05; provision cover ~95%'],
    ['Debt / equity (x)', '7.16', '—', 'FY26 6.43x; 6.29x excl. GoI-serviced bonds'],
    ['Net worth (₹ cr)', '22,959', '—', '+27% YoY (Screener, incl. the ₹1,442 cr perpetual)'],
    ['Interim dividend (₹/share)', '1.35', '1.25', 'Record date 11-Nov-2026'],
  ],
  src: [SRC.mb, SRC.psuw, SRC.call],
};

// No verbatim transcript was public by 5-Nov-2026: the statements below are management's points on the 4-Nov call
// (paraphrased in the summary), and the CMD's statement in the results release (paraphrased by PSU Watch).
const quotes = [
  ['Management, Q2 call (paraphrase)', 'The FY27 disbursement target of ₹65,000 crore is unchanged; with over ₹35,000 crore done in H1, about ₹30,000 crore remains for H2, and there is no reason to revise it.', 'call'],
  ['Management, Q2 call (paraphrase)', 'The loan book should reach about ₹2 lakh crore by March-2027 and ₹3 lakh crore by 2030; the sanctioned pipeline of ₹3-4 lakh crore converts over the 3-5 year life of projects.', 'call'],
  ['Management, Q2 call (paraphrase)', 'We aim to hold a spread of about 2% and a NIM of about 3%; return on assets of 2-2.2%; tax rate about 21%.', 'call'],
  ['Management, Q2 call (paraphrase)', 'US$2 billion of ECB raised so far in FY27 at ~6.75% after hedging; benchmark lending rate raised by 15bp.', 'call'],
  ['Achal Gupta, ED Finance (as reported)', 'Residual NCLT and DRT cases (net NPA ~₹1,200 crore before provisions) should be resolved "in a year\'s time"; management is "very sure" of recovering dues on sold mortgaged assets.', 'call'],
  ['Sanjay Kulshrestha, CMD (results release, paraphrase)', 'Growth in sanctions and disbursements and a larger book drove the half; HUDCO is positioned to sustain growth in H2 FY27.', 'psuw'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const estimates = {
  years: F.years,
  rows: [
    { k: 'Loan book (₹ cr)', old: F0.aum, neu: F.aum, f: 'n0' },
    { k: 'Net interest income (₹ cr)', old: F0.nii, neu: F.nii, f: 'n0' },
    { k: 'Pre-provision op. profit (₹ cr)', old: F0.ppop, neu: F.ppop, f: 'n0' },
    { k: 'PAT (₹ cr)', old: F0.patAttrib, neu: F.patAttrib, f: 'n0' },
    { k: 'EPS (₹)', old: F0.eps, neu: F.eps, f: 'n1' },
    { k: 'Book value per share (₹)', old: F0.bvps, neu: F.bvps, f: 'n1' },
    { k: 'NIM (%)', old: F0.nim, neu: F.nim, f: 'n2', bp: true },
    { k: 'ROE (%)', old: F0.roe, neu: F.roe, f: 'pct', bp: true },
  ],
  drivers: [
    ['Loan growth (%)', F0.aumGrowth, F.aumGrowth],
    ['Yield on loans (%)', F0.yieldOnAum, F.yieldOnAum],
    ['Cost of funds (%)', F0.costOfFunds, F.costOfFunds],
    ['Opex (bp of avg. loans)', [26, 25, 25], F.opexPct.map(x => Math.round(x * 100))],
  ],
};

module.exports = { SYM, DATE, F, F0, V, V0, SC, prev, act, est, q1, q2fy26, g, r1, n0, sp, v, SRC, results, ops, quotes, estimates, M, RD };
if (require.main === module) require('./HUDCO.update-Q2FY27.b.js');
