// Schaeffler India report, Part A (continued): balance sheet, ownership base and the annotated statements appendix.
const P = require('./SCHAEFFLER');
const { MOD, CO, ix, n0, n1, L5, RL, SCR, SRC } = P;
const A = MOD.annual, b = A.labels.length - 1, CY = CO.cy25, H1 = CO.h1cy26;
const i18 = RL.indexOf('CY18');
const nc = l => (A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0) - A.borrowings[ix(l)];

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Debt-free with ₹${n0(nc('CY25'))} cr of net cash; inventory is the heavy item`,
  blocks: [
    { p: `At Dec-2025 Schaeffler India had no bank debt (₹${n0(A.borrowings[b])} cr of lease liabilities) and ₹${n0(A.cash[b])} cr of cash and bank deposits (consolidated; standalone ₹${n1(CY.cashSA)} cr cash plus ₹${n1(CY.bankBalancesSA)} cr of bank deposits, up from ₹${n0(CY.cash24 || (CY.cashSACY24 + CY.bankBalancesSACY24))} cr). Net cash was ${Math.round(nc('CY25') / (MOD.price.last * MOD.forecast.F.shares) * 100)}% of the market value at the 30-Sep-2026 close. Working capital is the big item: inventories ₹${n0(A.inventories[b])} cr (${SCR.rows['Inventory Days'].at(-1)} days; much of it imported group product) and receivables ₹${n0(A.receivables[b])} cr (${SCR.rows['Debtor Days'].at(-1)} days), against payables of ₹${n0(A.payables[b])} cr. Management puts working capital at ${CY.workingCapitalPct}% of revenue at Dec-2025 and ${H1.workingCapitalPctSales}% (₹${n0(H1.workingCapital)} cr) at Jun-2026, after an inventory build in H1 CY26. Capital commitments were ₹${CY.capitalCommitments} cr.` },
    { pair: [
      { type: 'column', title: 'Inventory and receivables grew with sales', unit: '₹ crore (year end)', x: L5, series: [{ name: 'Inventories', values: L5.map(l => A.inventories[ix(l)]), fmt: 'num' }, { name: 'Trade receivables', values: L5.map(l => A.receivables[ix(l)]), fmt: 'num' }, { name: 'Trade payables', values: L5.map(l => A.payables[ix(l)]), fmt: 'num' }], labels: 'none', source: 'Screener.in (balance-sheet schedules)' },
      { type: 'line', title: `Inventory days ${SCR.rows['Inventory Days'].at(-1)} in CY25; payable days fell to ${SCR.rows['Days Payable'].at(-2)} in CY24`, unit: 'Days', x: RL.slice(i18), series: [{ name: 'Debtor days', values: SCR.rows['Debtor Days'].slice(i18), fmt: 'num' }, { name: 'Inventory days', values: SCR.rows['Inventory Days'].slice(i18), fmt: 'num' }, { name: 'Payable days', values: SCR.rows['Days Payable'].slice(i18), fmt: 'num' }], labels: 'last', source: 'Screener.in (standalone to CY21)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', ...L5.map(l => 'Dec-' + l.slice(2)), 'Dec-26E', 'Dec-27E'], rows: [
      ['Net worth', ...L5.map(l => n0(A.netWorth[ix(l)])), '{{F.netWorth.0|num}}', '{{F.netWorth.1|num}}'],
      ['Borrowings (leases)', ...L5.map(l => n0(A.borrowings[ix(l)])), '', ''],
      ['Cash and bank deposits', ...L5.map(l => n0((A.cash[ix(l)] || 0) + (A.investments[ix(l)] || 0))), '', ''],
      { hl: true, cells: ['**Net cash (forecasts: engine net cash)**', ...L5.map(l => `**${n0(nc(l))}**`), '**{{F.treasury.0|num}}**', '**{{F.treasury.1|num}}**'] },
      ['Inventories', ...L5.map(l => n0(A.inventories[ix(l)])), '', ''],
      ['Trade receivables', ...L5.map(l => n0(A.receivables[ix(l)])), '', ''],
      ['Trade payables', ...L5.map(l => n0(A.payables[ix(l)])), '', ''],
    ], source: 'Screener.in (consolidated from CY22; standalone CY21); AR 2025; GAM estimates for Dec-26E/27E' } },
    { callout: `Our model holds operating working capital at CY25's ${MOD.forecast.F.owcPct.toFixed(1)}% of revenue and a 48% payout, so net cash grows to ₹{{F.treasury.1|num}} cr by Dec-2027. At a ~6% deposit yield that cash adds ~₹{{F.otherIncome.1|num}} cr of other income (with ~₹42 cr of non-treasury items) in CY27E.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Schaeffler AG 74.13%, domestic funds 16%, foreign funds 4%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic funds hold four times what foreign funds do', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'The parent has held 74.13% throughout', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, CY14–CY28E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (deposit interest, sundry)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports = { balance, ownershipBase, statements, nc };
