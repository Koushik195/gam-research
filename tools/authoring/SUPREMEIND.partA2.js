// Supreme Industries, Part A (2): balance sheet, ownership base, annotated statements.
const { SRC, RL, RR, mi } = require('./SUPREMEIND.partA');

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free, but the cash pile is shrinking and inventory carries the PVC risk',
  blocks: [
    { p: 'At Mar-2026 Supreme had no borrowings except ₹91 cr of leases, ₹658 cr of cash and liquid funds (Screener; ₹648 cr "cash surplus" on the company\'s measure) and ₹762 cr of investments, of which ₹734 cr is the equity-accounted value of its 30.78% stake in Supreme Petrochem (market value ₹4,277 cr at Mar-2026, ₹4,677 cr at the 30-Sep-2026 close). Inventory is the big working-capital item: ₹1,619 cr at Mar-2026 (about 2.5 months of sales, by management\'s own rule), mostly polymers. That is why PVC moves hit profit: a 10% fall in resin prices on ~₹1,000-1,200 cr of polymer stock is a ₹100-120 cr loss before the selling price catches up. Receivables are low (~15 days, with dealer finance from banks) and payables 50-55 days (Q1FY27 call). Goodwill is ₹4 cr (Wavin).' },
    { pair: [
      { type: 'line', title: 'Inventory days 70-90; receivables ~16-20 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and liquid funds: ₹1,187 cr at Mar-2024, ₹658 cr at Mar-2026', unit: 'Cash and equivalents (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY24', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings (leases)', mi('FY21', 'borrowings'), mi('FY24', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Cash and equivalents', mi('FY21', 'cash'), mi('FY24', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Investments (mostly Supreme Petrochem at equity value)', mi('FY21', 'investments'), mi('FY24', 'investments'), mi('FY25', 'investments'), mi('FY26', 'investments')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY24', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Capital work in progress', mi('FY21', 'cwip'), mi('FY24', 'cwip'), mi('FY25', 'cwip'), mi('FY26', 'cwip')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY24', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY24', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY24', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Supreme Petrochem carrying value ₹733.81 cr at Mar-26 (AR FY26 consolidated note 6).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Taparia family 49%; foreign funds sold, Indian funds bought',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 26% to 17% since Sep-2024; DIIs 11% to 19%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 68,000 (Dec-2023) to 96,000 (Jun-2026)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'otherIncome', name: 'Other income (incl. associate share)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. associate share)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
