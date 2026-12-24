// Authoring source for the Action Construction Equipment initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; minorities negligible, no patch).
// Part B (ACE.research.js + part2-6, shared ACE.ctx.js / ctx2.js).
// Usage: node tools/authoring/ACE.js  (runs ACE.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ACE', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ACE.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ACE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ACE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ACE.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ACE, then this script again.'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const RL = SCR.periods.map(p => 'FY' + p.match(/\d{4}/)[0].slice(2));
const MOD = JSON.parse(fs.readFileSync(MP, 'utf8'));
const CO = JSON.parse(fs.readFileSync(path.join(RD, 'company.json'), 'utf8'));
const A = MOD.annual, ix = l => A.labels.indexOf(l);
const n0 = v => Math.round(v).toLocaleString('en-IN');
const n1 = v => (Math.round(v * 10) / 10).toFixed(1);
const cg = (k, a, z) => (Math.pow(A[k][ix(z)] / A[k][ix(a)], 1 / (ix(z) - ix(a))) - 1) * 100;
const sumR = (k, a, z) => A[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const b = A.labels.length - 1;
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const F26 = CO.fy26, T = F26.treasury;
const roce = SCR.rows['ROCE %'];
const treas = T.mutualFunds + T.aif + T.equity + T.pms + T.invit + T.bonds + T.cash + T.bankOther;

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'An up-cycle quadrupled EPS in FY22-25; FY26 was flat',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[ix('FY25')])} cr in FY25 (${n1(cg('sales', 'FY21', 'FY25'))}% a year) as India's infrastructure and industrial capex cycle ran hot, then slipped ${n1(-A.salesGrowth[b])}% to ₹${n0(A.sales[b])} cr in FY26 when crane volumes fell 19% after buyers pre-bought ahead of the CEV-V emission norms. The margin is the bigger story: the EBITDA margin (Screener basis, excluding other income) was ${n1(A.ebitdaMargin[ix('FY22')])}% in FY22, then ${n1(A.ebitdaMargin[ix('FY23')])}%, ${n1(A.ebitdaMargin[ix('FY24')])}%, ${n1(A.ebitdaMargin[ix('FY25')])}% and ${n1(A.ebitdaMargin[b])}% in FY26, helped by pricing, larger and newer cranes, and benign steel for most of FY26. Other income from a growing treasury added ₹${n0(A.otherIncome[b])} cr in FY26 (${Math.round(A.otherIncome[b] / F26.pbt * 100)}% of profit before tax). EPS went from ₹${n1(A.eps[ix('FY22')])} in FY22 to ₹${n1(A.eps[ix('FY23')])}, ₹${n1(A.eps[ix('FY24')])}, ₹${n1(A.eps[ix('FY25')])} and ₹${n1(A.eps[b])} in FY26.` },
    { pair: [
      { type: 'column', title: 'Revenue: +28% a year FY21-25, then -1% in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 5% in FY16-17, 15% in FY25-26', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹9 in FY22 to ₹35 in FY26', unit: 'EPS (₹, reported)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: ~20% before FY23, 40%+ in FY24-25, 32% in FY26', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 48, source: 'Screener.in' },
    ] },
    { callout: `**Our view:** FY22-25 combined a cyclical upswing with real gains in mix and pricing, and FY26 showed both sides: volumes fell 19% yet the margin held at ${n1(A.ebitdaMargin[b])}%. That is evidence of pricing power in cranes. But a 15% margin is now management's stated ceiling ("trying to expand our margins anything beyond this would be detrimental to our market shares"), so growth from here has to come from volumes and price, not margin. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}.` },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: modest capex, a token dividend and a ₹1,370 cr treasury looking for a use',
  blocks: [
    { p: `ACE spent ₹${n0(sumR('capex', 'FY22', 'FY26'))} cr on fixed assets over FY22-26 (₹${n0(A.capex[ix('FY24')])} cr and ₹${n0(A.capex[ix('FY25')])} cr in the FY24-25 expansion), against cash from operations of ₹${n0(sumR('cfo', 'FY22', 'FY26'))} cr. It pays ₹${F26.dps} a share (~6% of profit). The rest went into a treasury that reached about ₹${n0(treas)} cr at Mar-2026 (AR FY26): mutual funds ₹${n0(T.mutualFunds)} cr, alternative investment funds ₹${n0(T.aif)} cr (₹${n0(T.aifFY25)} cr a year earlier), bonds ₹${n0(T.bonds)} cr, listed equity and portfolio-management schemes ₹${n0(T.equity + T.pms)} cr, an InvIT ₹${n0(T.invit)} cr and cash ₹${n0(T.cash + T.bankOther)} cr. FY27 capex is guided at ₹200-250 cr, more than half for a land parcel contracted 1.5-2 years ago, and a ₹400 cr+ tower-crane plant awaits a decision. Management names inorganic growth as its biggest lever, using the cash "available on the books".` },
    { pair: [
      { type: 'column', title: 'Cash from operations covered capex in every year but FY20', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Cash and investments: ₹193 cr (FY22) to ₹1,360 cr (FY26)', unit: 'Cash + investments, Screener (₹ crore, year end)', x: L5, series: [{ name: 'Cash and investments', values: L5.map(l => (A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0)), fmt: 'num' }], labels: 'all', source: 'Screener.in (balance sheet)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over (into the treasury)**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated); FY22 also includes the Sep-2021 QIP (~₹136 cr, not shown)' } },
    { callout: `**So what:** cash conversion is strong (operating cash flow ≈ profit since FY23, helped by negative working capital), and the balance sheet is a fortress. The question is use: a ~6% payout, ₹450 cr in alternative investment funds and a stated appetite for acquisitions put the cash at the mercy of management's judgement. A buyback or higher dividend would be the shareholder-friendly answer; neither has been signalled.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹1,350 cr; suppliers fund the working capital',
  blocks: [
    { p: `At Mar-2026 Screener shows cash of ₹${n0(A.cash[b])} cr and investments of ₹${n0(A.investments[b])} cr against borrowings (incl. leases) of ₹${n0(A.borrowings[b])} cr: net cash of ₹${n0(A.cash[b] + A.investments[b] - A.borrowings[b])} cr, about ${Math.round((A.cash[b] + A.investments[b] - A.borrowings[b]) / MOD.price.last / MOD.forecast.F.shares * 100)}% of the market value at 30-Sep. Net worth was ₹${n0(A.netWorth[b])} cr. Working capital is negative: inventories ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days) and receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days; buyers pay through NBFC and bank finance) against trade payables of ₹${n0(A.payables[b])} cr (${SCR.rows['Days Payable'].at(-1)} days). ICRA rates ACE AA (Stable) / A1+.` },
    { pair: [
      { type: 'column', title: 'Payables exceed inventory plus receivables', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Cash conversion cycle: ~70 days (FY15) to −20 (FY26)', unit: 'Days', x: RL, from: 'FY17', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments (Screener)', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine)**', ...L5.map(l => `**${n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 6% payout, so net cash builds to ₹{{F.treasury.1|num}} cr by Mar-2028. Average EBITDA margin FY22-26 was ${n1(L5.reduce((s, l) => s + A.ebitdaMargin[ix(l)], 0) / 5)}%.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founding family holds 65%; institutions own only ~10%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds halved their weight since Dec-2024; domestic funds ~2-3%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group 66.8% → 65.4% after FY25 sales', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 55, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./ACE.partA2'));

if (require.main === module) {
  const B = require('./ACE.research');
  const report = {
    symbol: 'ACE', listing: 'NSE: ACE · BSE: 532762', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
