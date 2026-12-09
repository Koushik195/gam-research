// Astral, Part A (2): balance sheet, ownership base, annotated statements.
const { SRC, RL, RR, mi } = require('./ASTRAL.partA');

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ₹700-800 cr; working capital tight, inventory is the PVC risk',
  blocks: [
    { p: 'At Mar-2026 Astral had ₹943 cr of cash and liquid funds (Screener; ₹676 cr of it in mutual funds, AR FY26 note 13) against ₹250 cr of borrowings (buyers\' credit and leases): net cash of ₹693 cr on Screener\'s figures, ₹790 cr on the company\'s measure. Net worth was ₹4,058 cr. Working capital is tight: net working capital was 24 days of sales in FY26 against 37 days in FY25 (company; PL), because suppliers (payables 110 days on Screener\'s cost basis) fund most of the inventory. Inventory is the risk item: ₹1,117 cr at Mar-2026, mostly resins, so a 10% fall in PVC prices on a few hundred crore of resin stock is a loss of tens of crores before selling prices catch up. Goodwill of ₹316 cr from its acquisitions is tested every year (a key audit matter).' },
    { pair: [
      { type: 'line', title: 'Inventory ~100-110 days of cost; receivables ~25 days', unit: 'Days (Screener basis)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and liquid funds: ₹608 cr at Mar-2025, ₹943 cr at Mar-2026', unit: 'Cash and equivalents (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY24', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings (incl. buyers\' credit and leases)', mi('FY21', 'borrowings'), mi('FY24', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Cash and equivalents (incl. mutual funds)', mi('FY21', 'cash'), mi('FY24', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY24', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Capital work in progress', mi('FY21', 'cwip'), mi('FY24', 'cwip'), mi('FY25', 'cwip'), mi('FY26', 'cwip')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY24', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY24', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY24', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Goodwill ₹316 cr at Mar-26 (AR FY26, key audit matter).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Engineer family 54%; foreign funds sold, Indian funds and LIC bought',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 22% to 14% since Jun-2024; DIIs 12% to 21%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 3.1 lakh at the Mar-2025 peak, 2.6 lakh in Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
