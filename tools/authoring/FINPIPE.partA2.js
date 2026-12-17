// Finolex Industries, Part A (2): balance sheet, ownership base, annotated statements.
const { SRC, RL, RR, mi } = require('./FINPIPE.partA');

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Half the balance sheet is cash and a Finolex Cables stake',
  blocks: [
    { p: 'At Mar-2026 Finolex had ₹6,215 cr of equity and ₹4,969 cr of investments (Screener). The investments are three different things: the 14.51% stake in Finolex Cables, held at fair value through other comprehensive income (₹1,722.83 cr at Mar-2026, ₹2,026.46 cr a year earlier; ₹3,218 cr at the 30-Sep-2026 close); the equity-accounted associates (Finolex Plasson and Pawas Port, ₹195.42 cr) and Finolex Infrastructure (₹13.42 cr); and the treasury, mostly debt mutual funds, bonds and deposits. Borrowings (₹437 cr, buyer\'s credit and working-capital lines) sit against that treasury; the company reports net free cash of ₹2,563 cr at Mar-2026 and ₹2,636 cr at Jun-2026. Inventory is the working-capital swing item: ₹1,026 cr at Mar-2026, 159 days on Screener\'s measure against 108 a year earlier. The Ratnagiri jetty cannot receive VCM from June to September, so raw material is bought ahead of the monsoon; the Mar-2026 build also came as PVC prices spiked (our reading).' },
    { pair: [
      { type: 'line', title: 'Inventory days 81-176; receivables 9-39 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Investments: ₹1,679 cr (Mar-21) to ₹4,969 cr (Mar-26)', unit: 'Investments incl. the FCL stake at fair value (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', mi('FY21', 'netWorth'), mi('FY24', 'netWorth'), mi('FY25', 'netWorth'), mi('FY26', 'netWorth')],
      ['Borrowings', mi('FY21', 'borrowings'), mi('FY24', 'borrowings'), mi('FY25', 'borrowings'), mi('FY26', 'borrowings')],
      ['Cash and equivalents', mi('FY21', 'cash'), mi('FY24', 'cash'), mi('FY25', 'cash'), mi('FY26', 'cash')],
      ['Investments (incl. Finolex Cables at fair value)', mi('FY21', 'investments'), mi('FY24', 'investments'), mi('FY25', 'investments'), mi('FY26', 'investments')],
      ['Net fixed assets', mi('FY21', 'fixedAssets'), mi('FY24', 'fixedAssets'), mi('FY25', 'fixedAssets'), mi('FY26', 'fixedAssets')],
      ['Capital work in progress', mi('FY21', 'cwip'), mi('FY24', 'cwip'), mi('FY25', 'cwip'), mi('FY26', 'cwip')],
      ['Inventories', mi('FY21', 'inventories'), mi('FY24', 'inventories'), mi('FY25', 'inventories'), mi('FY26', 'inventories')],
      ['Trade receivables', mi('FY21', 'receivables'), mi('FY24', 'receivables'), mi('FY25', 'receivables'), mi('FY26', 'receivables')],
      ['Trade payables', mi('FY21', 'payables'), mi('FY24', 'payables'), mi('FY25', 'payables'), mi('FY26', 'payables')],
    ], source: SRC.co + '. Finolex Cables stake ₹1,722.83 cr at Mar-26 fair value (AR FY26 standalone note 4).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter group holds 52.47%, most of it through Finolex Cables and Orbit',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 6.4% to 5.9% since Sep-2024; DIIs 11-13%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~2.3-2.5 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. associates)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. associates)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
