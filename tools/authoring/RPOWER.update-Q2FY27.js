// RPOWER Q2FY27 results update (dated 13-Nov-2026, the trading day after the 12-Nov-2026 board meeting/results).
// Writes data/raw/RPOWER/research/updates/Q2FY27.json, read by public/update.html. New estimates, target and scenarios
// come from data/models/RPOWER.json; old estimates are the initiation's (history.json).
// Usage: node src/model.js RPOWER && node tools/authoring/RPOWER.update-Q2FY27.js && node src/model.js RPOWER
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..', '..');
const RD = path.join(ROOT, 'data', 'raw', 'RPOWER', 'research');
const M = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'models', 'RPOWER.json'), 'utf8'));
const H = JSON.parse(fs.readFileSync(path.join(RD, 'history.json'), 'utf8'));
const DATE = '2026-11-13';
if (M.meta.asOf !== DATE) throw new Error(`RPOWER model as-of is ${M.meta.asOf}; set assumptions.asOf to ${DATE} and rebuild first`);
const F = M.forecast.F, V = M.forecast.dcf, SC = M.forecast.scenarios, sh = F.shares;
const init = H.events.find(e => e.type === 'initiation');
const prev = H.events.filter(e => e.date < DATE && e.rating).slice(-1)[0];
const r1 = v => Math.round(v * 10) / 10;
const n0 = v => Math.round(v).toLocaleString('en-IN');

// Sources (all public by 13-Nov-2026). Reliance Power holds no earnings call; the results filing is the primary source.
const SRC = {
  res: { t: 'Reliance Power, unaudited consolidated and standalone results for Q2/H1FY27 with limited-review reports, filed with BSE 12-Nov-2026', url: 'https://www.bseindia.com/xml-data/corpfiling/AttachLive/2188d767-8646-4998-b1e1-7d00e4ef031c.pdf' },
  bm: { t: 'Investywise, "Reliance Power board meeting outcome" (12-Nov-2026): results and CFO appointment', url: 'https://www.investywise.com/reliance-power-board-meeting-outcome-key-appointments/' },
  asc: { t: 'Ascendants, Reliance Power Q2 results (13-Nov-2026)', url: 'https://ascendants.in/?p=35746' },
  scr: { t: 'Screener.in quarterly results and daily price (consolidated)', url: 'https://www.screener.in/company/RPOWER/consolidated/' },
};

// Actuals in ₹ crore from the filing (₹ lakh / 100). EBITDA = revenue − fuel − employee − generation/admin/other.
const q = (rev, oi, fuel, emp, oth, fin, dep, exc, tax, pat, eps) => ({ rev, oi, fuel, emp, oth, fin, dep, exc, tax, pat, eps, ebitda: rev - fuel - emp - oth, pbt: rev + oi - fuel - emp - oth - fin - dep });
const act = q(1830.04, 59.83, 1001.16, 66.16, 250.57, 388.06, 189.83, -25.32, -61.33, 30.10, 0.07);
const q1 = q(1956.32, 147.43, 1031.92, 65.34, 296.65, 386.63, 207.28, 0, 51.22, 64.71, 0.16);
const ly = q(1974.03, 93.07, 987.66, 58.64, 310.06, 395.02, 207.52, 0, 20.88, 87.32, 0.21);
// GAM est. = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (the initiation built FY27E as
// "Q1 + an even run-rate": revenue, 29.5% margin, other income ~₹70 cr a quarter, finance cost Q1 less amortisation); 45% tax.
const OLD = JSON.parse(fs.readFileSync(path.join(ROOT, 'public', 'frozen', 'RPOWER.json'), 'utf8')).forecast.F;
const rest = (fy, q1v) => (fy - q1v) / 3;
const est = { rev: rest(OLD.sales[0], q1.rev), ebitda: rest(OLD.ebitda[0], q1.ebitda), oi: rest(OLD.otherIncome[0], q1.oi), fin: rest(OLD.interest[0], q1.fin), dep: rest(OLD.dep[0], q1.dep) };
est.pbt = est.ebitda + est.oi - est.fin - est.dep; est.pat = est.pbt * 0.55; est.eps = est.pat / sh;
const mg = o => o.ebitda / o.rev * 100, fp = o => o.fuel / o.rev * 100;
const results = {
  head: ['', 'Q2FY27A', 'GAM est.', 'Var. vs GAM', 'Consensus', 'Var. vs cons.', 'Q2FY26', 'YoY', 'Q1FY27', 'QoQ'],
  rows: [
    { k: 'Revenue (₹ cr)', a: act.rev, e: est.rev, c: null, y: ly.rev, q: q1.rev, f: 'n0' },
    { k: 'Fuel cost (% of revenue)', a: fp(act), e: null, c: null, y: fp(ly), q: fp(q1), f: 'pct', bp: true },
    { k: 'EBITDA (₹ cr)', a: act.ebitda, e: est.ebitda, c: null, y: ly.ebitda, q: q1.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', a: mg(act), e: mg(est), c: null, y: mg(ly), q: mg(q1), f: 'pct', bp: true },
    { k: 'Other income (₹ cr)', a: act.oi, e: est.oi, c: null, y: ly.oi, q: q1.oi, f: 'n0' },
    { k: 'Finance cost (₹ cr)', a: act.fin, e: est.fin, c: null, y: ly.fin, q: q1.fin, f: 'n0' },
    { k: 'PBT before exceptional (₹ cr)', a: act.pbt, e: est.pbt, c: null, y: ly.pbt, q: q1.pbt, f: 'n0' },
    { k: 'Reported PAT (₹ cr)', a: act.pat, e: est.pat, c: null, y: ly.pat, q: q1.pat, f: 'n0' },
    { k: 'EPS (₹)', a: act.eps, e: est.eps, c: null, y: ly.eps, q: q1.eps, f: 'n2' },
  ],
  note: `GAM est. = the initiation's FY27E less Q1FY27 actual, spread evenly over Q2-Q4 (revenue ₹${n0(est.rev)} cr, EBITDA margin ${mg(est).toFixed(1)}%, other income ₹${n0(est.oi)} cr, finance cost ₹${n0(est.fin)} cr, 45% tax). Reported PAT is after a ₹25.3 cr exceptional charge (Rosa loan prepayment) and a ₹61.3 cr net tax credit (deferred tax −₹95.9 cr): before both, the quarter was a ₹5.9 cr pre-tax loss. No broker covers the stock and no consensus poll was found.`,
  src: [SRC.res, SRC.scr],
};

const pc = (a, b) => r1((a / b - 1) * 100);
const ops = { // the page's two small tables are headed "QoQ CC / YoY CC": here they are plain QoQ / YoY % changes
  verticals: [
    [`Revenue (₹${n0(act.rev)} cr)`, pc(act.rev, q1.rev), pc(act.rev, ly.rev)],
    [`Fuel cost (₹${n0(act.fuel)} cr)`, pc(act.fuel, q1.fuel), pc(act.fuel, ly.fuel)],
    [`Generation, admin & other (₹${n0(act.oth)} cr)`, pc(act.oth, q1.oth), pc(act.oth, ly.oth)],
    [`Employee cost (₹${n0(act.emp)} cr)`, pc(act.emp, q1.emp), pc(act.emp, ly.emp)],
    [`EBITDA (₹${n0(act.ebitda)} cr)`, pc(act.ebitda, q1.ebitda), pc(act.ebitda, ly.ebitda)],
  ],
  geos: [
    [`Other income (₹${n0(act.oi)} cr)`, pc(act.oi, q1.oi), pc(act.oi, ly.oi)],
    [`Finance cost (₹${n0(act.fin)} cr)`, pc(act.fin, q1.fin), pc(act.fin, ly.fin)],
    [`Depreciation (₹${n0(act.dep)} cr)`, pc(act.dep, q1.dep), pc(act.dep, ly.dep)],
    [`H1FY27 revenue (₹${n0(act.rev + q1.rev)} cr)`, null, -1.9],
    [`H1FY27 PAT (₹${n0(act.pat + q1.pat)} cr)`, null, -28.2],
  ],
  kpis: [
    ['Gross borrowings (₹ cr)', '13,802', '14,812 (Mar-26)', 'Down ₹1,010 cr in H1; Rosa prepaid a loan (₹25.3 cr prepayment charge, exceptional)'],
    ['Cash and bank balances (₹ cr)', '1,594', '1,705 (Mar-26)', 'Net debt ~₹12,210 cr vs ~₹13,110 cr at Mar-26'],
    ['UPPCL deduction from Rosa bills (₹ cr)', '157.6', '–', 'Disputed under the PPA; carried as a receivable (auditor emphasis of matter)'],
    ['Net tax (₹ cr)', '(61.3)', '51.2', 'Deferred-tax credit ₹95.9 cr; current tax ₹34.6 cr'],
    ['Equity (₹ cr)', '16,138', '16,039 (Mar-26)', 'Q1: ₹302.6 cr of lapsed-warrant money forfeited to equity'],
    ['Generation / PLF', 'n.d.', 'n.d.', 'Not disclosed with the results; no earnings call'],
    ['Management', 'CFO appointed', '', 'R. V. Pawar named CFO; CEO Neeraj Parakh gives up the interim CFO role'],
  ],
  src: [SRC.res, SRC.bm],
};

// No earnings call: "commentary" is management's stated position in the results notes.
const quotes = [
  ['Management, note 13 (Rosa / UPPCL)', 'RPSCL has already disputed the wrong deductions as the same is contrary to the terms of the PPA and the applicable UPERC Tariff Regulations ... the management is of the view that the said amount are recoverable.', 'res'],
  ['Management, note 8 (going concern)', 'The Group remains positive to meet its liabilities in the ordinary course of business and through time-bound monetization of assets of the subsidiaries.', 'res'],
  ['Management, note 10 (ED proceedings)', 'The Group is contesting the said actions ... The said proceedings have not affected the business operations of the Group.', 'res'],
  ['Statutory auditors, limited-review report', 'The ED has provisionally attached investment in shares of Sasan Power Limited (SPL), a wholly owned subsidiary company, certain bank balances, receivables in the books of the Parent Company from SPL ... The outcome of the proceedings is presently uncertain.', 'res'],
].map(([who, text, s]) => ({ who, text, src: SRC[s].t }));

const old = init.estimates, oe = old.pat.map(p => p / sh), ne = F.pat.map(p => p / sh);
const estimates = {
  years: F.years,
  rows: [
    { k: 'Revenue (₹ cr)', old: old.sales, neu: F.sales, f: 'n0' },
    { k: 'EBITDA (₹ cr)', old: old.ebitda, neu: F.ebitda, f: 'n0' },
    { k: 'EBITDA margin (%)', old: old.ebitda.map((v, i) => v / old.sales[i] * 100), neu: F.ebitda.map((v, i) => v / F.sales[i] * 100), f: 'pct', bp: true },
    { k: 'PAT (₹ cr)', old: old.pat, neu: F.pat, f: 'n0' },
    { k: 'EPS (₹)', old: oe, neu: ne, f: 'n2' },
  ],
  drivers: [
    ['Revenue per kWh (INR)', [2.07, 2.10, 2.13], [2.02, 2.05, 2.08]],
    ['Other income (₹ cr)', OLD.otherIncome, F.otherIncome],
    ['Finance cost (₹ cr)', OLD.interest, F.interest],
    ['Tax rate (%)', [45, 40, 38], [5, 40, 38]],
  ],
};
module.exports = { M, V, SC, F, prev, act, est, ly, q1, results, ops, quotes, estimates, SRC, DATE, RD, r1, n0, mg };
if (require.main === module) require('./RPOWER.update-Q2FY27.part2.js');
