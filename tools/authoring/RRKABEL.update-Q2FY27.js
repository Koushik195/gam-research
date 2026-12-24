// R R Kabel Q2FY27 results update (dated 30-Oct-2026: results 28-Oct-2026 evening, earnings call 29-Oct-2026, so the
// first close with both public is 30-Oct). Writes data/raw/RRKABEL/research/updates/Q2FY27.json, read by public/update.html.
// New estimates/target/scenarios come from data/models/RRKABEL.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js RRKABEL && node tools/authoring/RRKABEL.update-Q2FY27.js && node src/model.js RRKABEL
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RRKABEL', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RRKABEL.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-10-30';
if (M.meta.asOf !== DATE) throw new Error(`RRKABEL model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

const SRC = {
  ppt: { t: 'R R Kabel Q2FY27 investor presentation, filed with BSE/NSE 28-Oct-2026 (consolidated P&L, segments, balance sheet)', url: 'https://www.rrkabel.com/wp-content/uploads/2026/10/Investor-Presentation-Q2-FY-2026-27.pdf' },
  call: { t: 'R R Kabel Q2FY27 earnings call, 29-Oct-2026 (transcript later filed with BSE)', url: 'https://www.bseindia.com/stockinfo/AnnPdfOpen.aspx?Pname=b256142c-628f-4878-b96d-beff8514f5f7.pdf' },
  pl: { t: 'PL Capital Q2FY27 result update, 29-Oct-2026 (BUY, TP Rs2,735, 30x Sep-28E)', url: 'https://www.plindia.com/pl-research/r-r-kabel-rrkabel-in-q2fy27-result-update-cable-growth-holds-up-as-volume-outlook-moderates-upgrade-to-buy/' },
  choice: { t: 'Choice Institutional Equities Q2FY27 note, via InvestmentGuruIndia 30-Oct-2026 (BUY, TP Rs2,870)', url: 'https://investmentguruindia.com/newsdetail/buy-rr-kabel-ltd-for-target-rs-2-870-by-choice-institutional-equities997056' },
  scr: { t: 'Screener.in quarterly results and prices (consolidated; EBITDA = operating profit, before JV share and other income)', url: 'https://www.screener.in/company/RRKABEL/consolidated/' },
};

// GAM Q2 estimate = the initiation path. FY27E revenue Rs12,718 cr less Q1 Rs3,168 cr leaves Rs9,550 cr for Q2-Q4 against
// Rs7,664 cr a year earlier (+24.6%). The initiation said the metal-price effect fades through the year, so YoY growth
// fades linearly from Q1's +54%: g = 54% - d, 54% - 2d, 54% - 3d, with d solved to hit Rs9,550 cr (d = 14.0 pt, Q2 +40%).
const base = [2164, 2536, 2964], need = 12718 - 3168;
const d = (0.54 * (base[0] + base[1] + base[2]) - (need - base[0] - base[1] - base[2])) / (base[0] + 2 * base[1] + 3 * base[2]);
const est = { rev: base[0] * (1 + 0.54 - d) };
est.wc = est.rev * 0.909; est.fm = est.rev - est.wc; // Q1FY27 mix (W&C 90.9%)
est.wcE = est.wc * 0.096; est.fmE = est.fm * -0.005; // FY27E segment margins 9.6% / -0.5%
est.ebitda = est.rev * 1153 / 12718; // FY27E EBITDA margin 9.07%
est.pat = (est.ebitda + 81 / 4 - 118 / 4 - 105 / 4) * (1 - 0.255); // FY27E other income, D&A, interest a quarter; tax 25.5%
est.eps = est.pat / sh;
const act = { rev: 3284, ebitda: 284, pat: 180.6, eps: 15.97, wc: 3010.3, wcE: 282.4, fm: 273.7, fmE: -12.4 };
const q1 = { rev: 3168, ebitda: 283, pat: 205.2, eps: 18.14, wc: 2880.0, wcE: 285.4, fm: 288.2, fmE: 0.0 };
const ly = { rev: 2164, ebitda: 176, pat: 116.3, eps: 10.28, wc: 1971.2, wcE: 180.4, fm: 192.6, fmE: -11.7 };
const mg = (o, a, b) => o[a] / o[b] * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'W&C revenue (₹ cr)', a: act.wc, e: est.wc, c: null, y: ly.wc, q: q1.wc, f: 'n0' },
    { k: 'W&C EBIT margin (%)', a: mg(act, 'wcE', 'wc'), e: 9.6, c: null, y: mg(ly, 'wcE', 'wc'), q: mg(q1, 'wcE', 'wc'), f: 'pct', bp: true },
    { k: 'FMEG revenue (₹ cr)', a: act.fm, e: est.fm, c: null, y: ly.fm, q: q1.fm, f: 'n0' },
    { k: 'FMEG EBIT margin (%)', a: mg(act, 'fmE', 'fm'), e: -0.5, c: null, y: mg(ly, 'fmE', 'fm'), q: mg(q1, 'fmE', 'fm'), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act, 'ebitda', 'rev'), e: mg(est, 'ebitda', 'rev'), c: null, y: mg(ly, 'ebitda', 'rev'), q: mg(q1, 'ebitda', 'rev'), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation path: FY27E revenue less Q1 spread over Q2-Q4 with YoY growth fading from Q1's +54% (Q2 +${Math.round((0.54 - d) * 100)}%), Q1 segment mix, FY27E margins (W&C 9.6%, FMEG -0.5%, EBITDA 9.1%), a quarter of FY27E other income, D&A and interest, 25.5% tax. No pre-results consensus was found. EBITDA on Screener's basis (before the JV share; company EBITDA Rs286 cr). Q1FY27 PAT includes a Rs13.8 cr exceptional gain.`,
  src: [SRC.ppt, SRC.scr],
};

const ops = {
  verticals: [['Wires & Cables revenue', r1((act.wc / q1.wc - 1) * 100), r1((act.wc / ly.wc - 1) * 100)], ['W&C segment EBIT', r1((act.wcE / q1.wcE - 1) * 100), r1((act.wcE / ly.wcE - 1) * 100)], ['FMEG revenue', r1((act.fm / q1.fm - 1) * 100), r1((act.fm / ly.fm - 1) * 100)], ['Total revenue', r1((act.rev / q1.rev - 1) * 100), r1((act.rev / ly.rev - 1) * 100)]],
  geos: [['Gross profit', 0.4, 44.3], ['EBITDA (company, incl. JV)', 0.4, 62.5], ['Finance cost', 24.0, 101.2], ['PAT', -12.0, 55.3]],
  kpis: [
    ['W&C volume growth YoY', 'High single digit', '~17%', 'Wires grew faster than cables; H1 low teens. Value +53%: mostly metal prices'],
    ['FY27 W&C volume guidance', '~14-15%', '16-18%', 'Cut on the call; W&C EBIT margin guidance kept at ~9.5% FY27, ~10.5% FY28'],
    ['Gross margin (%)', '17.9', '18.5', '18.9% a year ago: mix and high metal prices'],
    ['Export share of revenue (%)', '~32', '~28', 'Exports grew faster than domestic, led by cables (Europe, Middle East)'],
    ['Net working capital (days)', '46', '50', '49 at Mar-2026; LC-backed metal purchases ~Rs1,290 cr'],
    ['Gross borrowings (₹ cr)', '473', '', 'Rs232 cr at Mar-2026; H1 operating cash flow Rs121 cr, investing Rs(297) cr'],
    ['FY27 capex (₹ cr)', '550-600', '600-650', 'H1 Rs281 cr; plus ~Rs200 cr land for a new plan and the UM Cables payout'],
    ['Interim dividend (₹/share)', '6.50', '', 'Rs4.00 interim a year earlier'],
  ],
  src: [SRC.ppt, SRC.call],
};

const quotes = [
  ['Rajesh Jain, COO', 'Our overall volume growth was in high single-digits, where wire outpacing cables. ... Exports growth was faster than domestic.', 'call'],
  ['Rajesh Jain, COO', 'On yearly basis, we are expecting to achieve the growth of around 14%, 15%.', 'call'],
  ['Rajesh Jain, COO', 'So our margin guidance remains the same. To be specific, 9.5% for this year and approx. 10.5% for FY 2028.', 'call'],
  ['Rajesh Jain, COO', 'Q2 is always a little bit like demand is muted ... we will achieve breakeven at yearly level by FY \'27 levels.', 'call'],
  ['Rajesh Jain, COO', 'Competition was always there, and it will remain always ... though there may be players may change or their competition intensity can be changed.', 'call'],
  ['Rajesh Jain, COO', 'In such a volatile market, I would not like to have a very focused comment on this.', 'call'],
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
    ['W&C revenue growth (%)', [32, 16, 15], [39, 14, 15]],
    ['W&C EBIT margin (%)', [9.6, 10.0, 10.2], [9.6, 9.8, 10.0]],
    ['FMEG revenue growth (%)', [20, 20, 18], [25, 20, 18]],
    ['Interest (₹ cr)', [105, 110, 110], [128, 135, 135]],
  ],
};
module.exports = { act, est, d, estimates, SRC, results, ops, quotes, init, prev, F, V, SC, M, DATE, r1, n0, oe, ne };
if (require.main === module) require('./RRKABEL.update-Q2FY27.part2.js');
