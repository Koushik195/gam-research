// Max Financial Services Q2FY27 results update (dated 28-Oct-2026: the board approved the results on Tuesday 27-Oct-2026 and
// the earnings call was held on the morning of 28-Oct-2026; 28-Oct is the next trading day).
// Writes data/raw/MFSL/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios come from
// data/models/MFSL.json; the old (initiation) figures from public/frozen/MFSL.json and history.json.
// Usage: node src/model.js MFSL && node tools/authoring/MFSL.update-Q2FY27.js && node src/model.js MFSL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const SYM = 'MFSL';
const RD = path.join(ROOT, 'data', 'raw', SYM, 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', `${SYM}.json`), 'utf8'));
const M0 = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', `${SYM}.json`), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const A = JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8'));
const DATE = '2026-10-28';
if (M.meta.asOf !== DATE) throw new Error(`${SYM} model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, F0 = M0.forecast.F, sh = F.shares, sh0 = F0.shares;
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'Max Financial Services, Investor Release H1FY27, 27-Oct-2026 (BSE/NSE filing)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/e83c07e3-2a0f-4294-a122-6b13129644e0.pdf' },
  call: { t: 'MFSL Q2 and H1FY27 earnings call, 28-Oct-2026 (webcast; transcript later filed with BSE/NSE)', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachHis/46ce2c32-1d9b-43c2-ac7a-ed430e328714.pdf' },
  pl: { t: 'PL Capital, MFSL Q2FY27 result update (28-Oct-2026): BUY, TP ₹2,025 on 1.6x FY29E P/EV', url: 'https://www.plindia.com/pl-research/max-financial-services-maxf-in-q2fy27-result-update-h2-recovery-in-focus-margin-expansion-expected-buy/' },
  scr: { t: 'Screener.in consolidated quarterly results (net profit = profit for EPS, after minorities) and daily closes', url: 'https://www.screener.in/company/MFSL/consolidated/' },
};

// Q2FY27 actual vs the quarterly path implied by the initiation (30-Sep-2026):
// - APE: Q1FY27's +15% YoY growth carried into Q2 on Q2FY26 APE (H1FY26 ₹4,175 cr less Q1FY26 ₹1,922/1.15 cr = ₹2,504 cr).
// - VNB margin: Q2FY26's 25.5% (VNB ₹734/1.15 cr on that APE), i.e. the Q1 yield-curve gain reverses, as the initiation flagged.
// - EV: Jun-26 ₹30,415 cr compounding at our 17% a year for one quarter (1.17^0.25).
// - Consolidated revenue: Q2FY26 x 1.12 (FY27E +12%); operating profit 1.1% of revenue; profit after minorities = FY27E
//   ₹329 cr less Q1's ₹96 cr, spread evenly over Q2-Q4.
const apeY = 4175 - 1922 / 1.15, vnbY = 734 / 1.15;
const est = { ape: apeY * 1.15, nbm: vnbY / apeY * 100, ev: 30415 * Math.pow(1.17, 0.25), rev: 9792 * 1.12, pat: (329.3 - 96) / 3 };
est.vnb = est.ape * est.nbm / 100; est.op = est.rev * 0.011; est.eps = est.pat / sh0;
const act = { ape: 4638 - 1922, vnb: 734, ev: 31437, rev: 11601, op: 135, pat: 80, eps: 2.32 };
act.nbm = act.vnb / act.ape * 100;
const q1 = { ape: 1922, vnb: 446, ev: 30415, rev: 14970, op: 167, pat: 96, eps: 2.77 }; q1.nbm = q1.vnb / q1.ape * 100;
const yo = { ape: apeY, vnb: vnbY, ev: 26895, rev: 9792, op: 21, pat: 4, eps: 0.12 }; yo.nbm = yo.vnb / yo.ape * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'APE, Axis Max Life (₹ cr)', a: act.ape, e: est.ape, c: null, y: yo.ape, q: q1.ape, f: 'n0', note: 'H1 ₹4,638 cr less Q1 ₹1,922 cr' },
    { k: 'VNB (₹ cr)', a: act.vnb, e: est.vnb, c: null, y: yo.vnb, q: q1.vnb, f: 'n0' },
    { k: 'VNB margin (%)', a: act.nbm, e: est.nbm, c: null, y: yo.nbm, q: q1.nbm, f: 'pct', bp: true },
    { k: 'Embedded value, end-period (₹ cr)', a: act.ev, e: est.ev, c: null, y: yo.ev, q: q1.ev, f: 'n0', note: 'YoY = Sep-25, QoQ = Jun-26' },
    { k: 'Consolidated revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: yo.rev, q: q1.rev, f: 'n0' },
    { k: 'Operating profit (₹ cr)', a: act.op, e: est.op, c: null, y: yo.op, q: q1.op, f: 'n0' },
    { k: 'PAT after minorities (₹ cr)', a: act.pat, e: est.pat, c: null, y: yo.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: yo.eps, q: q1.eps, f: 'n2' },
  ],
  note: 'GAM est. = the path implied by the initiation: APE +15% YoY (Q1\'s pace), VNB margin back to Q2FY26\'s 25.5% (the Q1 yield-curve gain reversing), EV +17% a year from Jun-26, consolidated revenue +12% with a 1.1% operating margin, and FY27E profit after minorities less Q1 spread evenly. No pre-results consensus was found. Q2FY26 profit was cut by the GST change.',
  src: [SRC.ppt, SRC.call, SRC.scr],
};

// Channel and product APE growth (Q2FY27 YoY; QoQ not disclosed). The page's column heads read "QoQ CC / YoY CC" (IT template).
const ops = {
  verticals: [['Channel APE: proprietary', null, 9], ['  of which e-commerce (online)', null, 29], ['Channel APE: partnerships', null, 8], ['  of which Axis Bank', null, 4], ['  of which other partners', null, 19], ['Group credit life', null, 41], ['Total APE', null, 8]],
  geos: [['Product APE: annuity', null, 130], ['Product APE: pure retail protection', null, 31], ['Individual adjusted FYP', null, 9], ['Policies sold (individual, H1)', null, 9], ['Individual sum assured (H1)', null, 18], ['Gross written premium (H1)', null, 17], ['Renewal premium (H1)', null, 18]],
  kpis: [
    ['Embedded value (₹ cr)', '31,437', '30,415', '+17% YoY; H1 operating RoEV 17.3% annualised (16.3%)'],
    ['H1 EV walk (₹ cr)', '28,870 → 31,437', '', 'VNB +1,180, unwind +1,217, operating variance +5, non-operating −216 (rates), Axis capital +381'],
    ['VNB margin (%)', '27.0', '23.2', 'H1 25.4% (23.3%); guide 25-26%, "closer to 26%" for FY27'],
    ['Retail APE mix (Q2)', 'ULIP 37%, annuity 19%', '', 'Par 15%, non-par 15%, protection & health 14%'],
    ['Private market share, individual adj. FYP (%)', '10.1', '', 'Up 122 bp since Q2FY24'],
    ['Solvency (%)', '197', '198', 'After ₹686 cr sub-debt raise (Sep-25: 208%)'],
    ['13th-month persistency (%)', '83', '85 (last year)', '37th, 49th and 61st month at record highs'],
    ['Policyholder opex / GWP, H1 (%)', '13.7', '15.5 (H1FY26)', 'Ex-GST 11.7% (14.6%)'],
    ['Consolidated PAT, H1 (₹ cr)', '219', '92 (H1FY26)', 'Before minorities; after minorities ₹176 cr'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Sumit Madan, MD & CEO, Axis Max Life', 'the proposed EOM limits and commission caps represent a meaningful reset of industry business models, particularly coming on the back of several major regulatory changes over recent years.', 'call'],
  ['Sumit Madan, MD & CEO, Axis Max Life', 'this journey from a 25% to 15% first and then to 12.5%, frankly, when you do the internal calculations, we are quite confident around the same.', 'call'],
  ['Amrit Singh, CFO, Axis Max Life', 'we are more confident that APE growth should look better in the second half than the first half.', 'call'],
  ['Amrit Singh, CFO, Axis Max Life', 'we have always guided that we would like to keep the margins between a 25% to 26% kind of a range trajectory ... possibly now confidence is more towards closer towards 26%', 'call'],
  ['Amrit Singh, CFO, Axis Max Life', 'The non-operating variance stands negative at INR 216 crore, largely due to the movements in the interest rates, and this is transitory in nature.', 'call'],
  ['Sumit Madan, MD & CEO, Axis Max Life', 'This quarter\'s growth was moderated largely because of certain market volatility impacted on the customer demand for ULIPs.', 'call'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const opm = (e, s) => e.map((v, i) => v / s[i] * 100);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Consolidated revenue (₹ cr)', old: F0.sales, neu: F.sales, f: 'n0' },
    { k: 'Operating profit (₹ cr)', old: F0.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'Operating margin (%)', old: opm(F0.ebitda, F0.sales), neu: opm(F.ebitda, F.sales), f: 'pct', bp: true },
    { k: 'PAT after minorities (₹ cr)', old: F0.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: F0.pat.map(p => p / sh0), neu: F.pat.map(p => p / sh), f: 'n1' },
  ],
  drivers: [
    ['Revenue growth (%)', [12, 14, 14], A.segments[0].growth],
    ['Axis Max Life EV growth (%)', [17, 17, 17], [A.evGrowth, A.evGrowth, A.evGrowth]],
    ['Operating margin (%)', [1.1, 1.1, 1.1], A.segments[0].marginPct],
  ],
};
const chE = estimates.rows[4].neu.map((v, i) => (v / estimates.rows[4].old[i] - 1) * 100);
require('./MFSL.update-Q2FY27.text.js')({ fs, path, RD, SYM, DATE, M, V, SC, A, prev, r1, n0, act, est, results, ops, quotes, estimates, chE, SRC, sh });
