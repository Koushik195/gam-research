// Authoring source for the Elgi Equipments initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener consolidated; no patch: no minorities, no share changes since
// the Sep-2020 bonus). Part B (ELGIEQUIP.research.js + part2-6, shared ELGIEQUIP.ctx.js / ctx2.js) adds the research chapters.
// Usage: node tools/authoring/ELGIEQUIP.js  (runs ELGIEQUIP.val.js first; if the multiples change, rebuild the model and re-run)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'ELGIEQUIP', 'research');
const MP = path.join(__dirname, '..', '..', 'data', 'models', 'ELGIEQUIP.json');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ELGIEQUIP.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ELGIEQUIP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
if (require.main === module && require('./ELGIEQUIP.val').syncMultiples().changed) { console.log('Multiples changed: run node src/model.js ELGIEQUIP, then this script again.'); process.exit(0); }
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
const F26 = CO.fy26, ONE = Object.fromEntries(CO.oneOffs.filter(o => !o.q).map(o => [o.fy, o]));
const roce = SCR.rows['ROCE %'];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled since FY21; the margin stepped up to ~15% in FY23 and has stayed there',
  blocks: [
    { p: `Revenue grew from ₹${n0(A.sales[ix('FY21')])} cr in FY21 to ₹${n0(A.sales[b])} cr in FY26 (${Math.round(cg('sales', 'FY21', 'FY26'))}% a year), with a 31% jump in FY22 as factories reopened and 20% in FY23. The EBITDA margin (Screener basis, excluding other income) rose from ${n1(A.ebitdaMargin[ix('FY21')])}% in FY21 to ${n1(A.ebitdaMargin[ix('FY24')])}% in FY24 on price increases and a lower material-cost ratio (from 54% of sales to 49%), then held at ${n1(A.ebitdaMargin[ix('FY25')])}% and ${n1(A.ebitdaMargin[b])}% as tariffs, wages and spending on IT, processes and go-to-market absorbed the gains. EPS was ₹${n1(A.eps[ix('FY23')])} in FY23 (₹${n1(A.eps[ix('FY23')] - ONE[2023].pat / A.shares[ix('FY23')])} before the ₹${n0(ONE[2023].pat)} cr after-tax gain on the Pattons US property), ₹${n1(A.eps[ix('FY24')])} in FY24, ₹${n1(A.eps[ix('FY25')])} in FY25 and ₹${n1(A.eps[b])} in FY26 (₹${n1(A.eps[b] - ONE[2026].pat / A.shares[b])} before a net ₹${n1(ONE[2026].pat)} cr of one-offs). Other income of ₹${n0(A.otherIncome[b])} cr in FY26 includes the ₹${n1(F26.otherIncomeNote.assetSaleGain)} cr gain on selling US property.` },
    { pair: [
      { type: 'column', title: 'Revenue: +15% a year FY21-26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: up to ~15% by FY24, flat since', unit: 'EBITDA margin (%, Screener basis)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: FY23 lifted by a property gain; ~13% a year since before one-offs', unit: 'EPS (₹, reported)', x: 'fin.labels', from: 'FY16', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 8% in FY20, 22-24% since FY23', unit: 'Return on capital employed (%)', x: RL, from: 'FY17', series: [{ name: 'ROCE', values: roce, fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Elgi has become a ~15%-margin business with a ~22% ROCE, but it has not yet shown the next step. The margin has been flat for three years while the company invested in overseas reorganisation, IT and processes. FY27-29E is about whether price corrections, in-house motors and operating leverage lift it toward 16%; we model 15.3% → 16.2%, short of the 18% FY31 target.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: 'Capital allocation: light capex, a 20% payout and a growing cash pile; the next call is the MK2 campus',
  blocks: [
    { p: `Elgi is not capital-hungry: capex was ₹${n0(A.capex[ix('FY22')])}-${n0(A.capex[ix('FY25')])} cr a year in FY22-25 (1-3% of revenue) and ₹${n0(A.capex[b])} cr in FY26 as the move from the Coimbatore city factory to the new MK2 campus at Kinathukadavu began. FY27 capex is planned at ~₹200 cr (₹120-130 cr for MK2, ~₹70 cr maintenance) and the CFO expects a similar level in later years. It has paid ~20% of profit as dividends (₹${F26.dps.toFixed(2)} a share for FY26) and used the rest to build cash: net cash (company basis) rose from ₹${n0(F26.netCashCoFY25)} cr at Mar-2025 to ₹${n0(F26.netCashCo)} cr at Mar-2026 and ₹${n0(CO.q1fy27.netCash)} cr at Jun-2026, helped by selling US property. Acquisitions have been small distribution and service businesses abroad (Pattons, Michigan Air in the US; Pulford, Advanced Air in Australia), and management says it will not put more capital into Europe.` },
    { pair: [
      { type: 'column', title: 'Cash from operations far exceeds capex', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Capex', ref: 'A.capex', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'column', title: 'Dividends: ~20% of profit', unit: 'Dividends paid (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Dividends paid', ref: 'A.dividendsPaid', fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', n0(sumR('cfo', 'FY22', 'FY23')), n0(sumR('cfo', 'FY24', 'FY26')), n0(sumR('cfo', 'FY22', 'FY26'))],
      ['Net profit', n0(sumR('pat', 'FY22', 'FY23')), n0(sumR('pat', 'FY24', 'FY26')), n0(sumR('pat', 'FY22', 'FY26'))],
      ['Capex', n0(sumR('capex', 'FY22', 'FY23')), n0(sumR('capex', 'FY24', 'FY26')), n0(sumR('capex', 'FY22', 'FY26'))],
      ['Dividends paid', n0(sumR('dividendsPaid', 'FY22', 'FY23')), n0(sumR('dividendsPaid', 'FY24', 'FY26')), n0(sumR('dividendsPaid', 'FY22', 'FY26'))],
      { hl: true, cells: ['**Left over**', ...[['FY22', 'FY23'], ['FY24', 'FY26'], ['FY22', 'FY26']].map(([a, z]) => `**${n0(sumR('cfo', a, z) - sumR('capex', a, z) - sumR('dividendsPaid', a, z))}**`)] },
    ], source: 'Screener.in cash flow (consolidated). Property sale proceeds (FY23, FY26) sit in investing cash flow, not in capex.' } },
    { callout: '**So what:** cash conversion has improved (CFO above profit in FY25-26 as inventories were cut), and the balance sheet can fund MK2 and dividends with room to spare. The open question is the return on the overseas businesses, not the capital budget.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹620 cr; inventory is the heavy item',
  blocks: [
    { p: `At Mar-2026 Elgi had cash, deposits and liquid funds of ₹${n0(F26.cashCo)} cr against debt of ₹${n0(F26.debtCo)} cr (mostly overseas working-capital lines), so net cash of ₹${n0(F26.netCashCo)} cr (company basis; Screener's borrowings of ₹${n0(A.borrowings[b])} cr also include lease liabilities). ₹${n1(F26.otherTreasury)} cr of the deposits sit in Screener's "other assets"; we add them back as treasury. Net worth was ₹${n0(F26.netWorth)} cr, including goodwill of ₹${n0(F26.goodwill)} cr from the overseas acquisitions. Working capital is the big item: inventories ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days) and receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days), against payables of ₹${n0(A.payables[b])} cr. Crisil rates the bank lines AA/Stable (reaffirmed 22-May-2026).` },
    { pair: [
      { type: 'column', title: 'Inventory and receivables grew with sales', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: 'Inventory days: 130-145, the lever management is working on', unit: 'Days', x: RL, from: 'FY17', series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'], fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'], fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'], fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Mar-' + l.slice(2)), 'Mar-27E', 'Mar-28E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings incl. leases', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and investments (Screener)', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine, incl. deposits in other assets)**', ...L5.map(l => `**${n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)])}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated); AR FY26; GAM estimates for Mar-27E/28E. Historical net cash here excludes the long-term deposits in other assets (₹186 cr at Mar-26).' } },
    { callout: `Our model holds operating working capital at FY26's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 20% payout, so net cash builds to ₹{{F.treasury.1|num}} cr by Mar-2028.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Varadaraj family 31%, foreign funds 22% and falling, domestic funds 10% and rising',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds bought what foreign funds sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake unchanged at 31.19%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, RD };
Object.assign(module.exports, require('./ELGIEQUIP.partA2'));

if (require.main === module) {
  const B = require('./ELGIEQUIP.research');
  const report = {
    symbol: 'ELGIEQUIP', listing: 'NSE: ELGIEQUIP · BSE: 522074', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Capital Goods & Industrials',
    cover: B.cover,
    sections: B.sections({ financials, capital, balance, ownershipBase, statements: module.exports.statements }),
    statementNotes: B.statementNotes,
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, rating ${report.rating}`);
}
