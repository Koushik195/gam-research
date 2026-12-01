// Nestlé India report, Part A3: balance sheet, ownership charts, annotated statements.
const { TR, NOP, n } = require('./NESTLEIND.partA');
const { NCH } = require('./NESTLEIND.partA2');
const M26 = TR.mar26;

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n(M26.netCashExLeases)} cr of net cash and suppliers fund the stock; ₹${n(NOP.net)} cr of pension and litigation provisions sit off the operating line`,
  blocks: [
    { p: `At Mar-26 Nestlé India had ₹${n(M26.cashTotal)} cr of cash and bank deposits (plus ₹${n(M26.earmarkedUnpaidDividend)} cr held for unclaimed dividends), ₹${n(M26.borrowings)} cr of borrowings and ₹${n(M26.leases)} cr of lease liabilities: net cash of ₹${n(M26.netCashExLeases)} cr before leases, ₹${n(M26.netCashAfterLeases)} cr after. A year earlier it had ₹${n(TR.mar25.borrowings)} cr of bank debt and almost no cash, at the peak of the capex cycle. The ₹${n(M26.associate)} cr "investment" on Screener is the 49% stake in the Dr. Reddy's nutraceutical joint venture, not treasury. Two long-dated liabilities need watching. An unfunded pension promise of ₹${n(NOP.pensionNonCurrent)} cr (non-current), partly matched by ₹${n(NOP.reimbursementRights)} cr of insurance-plan reimbursement rights, and contingency provisions of ₹${n(NOP.contingencies)} cr for indirect-tax and other litigation (down from ₹1,022 cr after FY26's settlements, which also produced the exceptional write-back). Net of tax balances and ₹${n(NOP.underProtest)} cr paid under protest, that is ₹${n(NOP.net)} cr (~₹8 a share), which we treat as debt-like. Working capital is negative: inventory of ~105 days of cost is more than funded by ~129 days of supplier credit, and customers pay in ~5 days (Screener).` },
    { pair: [
      { type: 'column', title: 'Net cash: ₹3,200 cr (Dec-20) to net debt at Mar-25, back to ₹1,296 cr', unit: 'Cash + treasury investments − bank borrowings (₹ crore; leases excluded)', x: NCH.map(c => c[0]), series: [{ name: 'Net cash', values: NCH.map(c => c[1]), fmt: 'num' }], labels: 'all', highlight: 'Mar-26', source: 'Screener.in balance-sheet schedules; AR26 notes 14, 15, 18' },
      { type: 'line', title: 'Working capital: suppliers fund the inventory', unit: 'Days (Screener; FY24 is a 15-month year)', x: 'A.labels', from: 'Dec17', series: [{ name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases (Screener)', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      { hl: true, cells: ['**Cash and bank balances**', '779', '96', '1,341'] },
      ['Inventories', '2,089', '2,850', '2,569'],
      ['Trade payables', '2,238', '2,374', '2,967'],
      ['Pension (non-current) / contingency provisions', '–', `${n(1859.77)} / ${n(1021.99)}`, `${n(NOP.pensionNonCurrent)} / ${n(NOP.contingencies)}`],
      ['Net fixed assets incl. right-of-use + CWIP', '{{A.fixedAssets.9|num}} + {{A.cwip.9|num}}', '{{A.fixedAssets.10|num}} + {{A.cwip.10|num}}', '{{A.fixedAssets.11|num}} + {{A.cwip.11|num}}'],
    ], source: 'Screener.in; AR26 consolidated balance sheet and notes 12, 20, 22 (Mar-24 inventories and payables: HDFC Securities standalone)' } },
    { callout: '**Engine note.** Screener counts the joint-venture stake as an investment and lease liabilities as borrowings; our model starts from the company\'s ₹1,296 cr of cash less bank debt (assumptions.json, otherTreasury) and shows leases (~₹2 a share) and the pension, litigation and tax balances (~₹8 a share) as memo items. The model keeps those provisions inside working capital, which flatters the DCF by ~2-3%.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Nestlé S.A. 62.76%, Indian institutions 11.9%, foreign funds 10.3%, 4.8 lakh shareholders',
  blocks: [
    { pair: [
      { type: 'line', title: 'DIIs up to ~12%, FIIs down to ~10%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter: 62.76%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts from FY25 (the company plus its 49% associate); standalone before (no subsidiaries). Columns Dec14-Dec22 are calendar years; FY24 is the 15-month period Jan-2023 to Mar-2024, so its growth rates and margins are not comparable (comparable April-March years are in Financial trajectory). Screener\'s "other income" includes exceptional items. Forecast years (FY27-29E) are GAM estimates; see Forecasts for the drivers.' },
    { statement: { title: 'Profit & loss, CY14–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
