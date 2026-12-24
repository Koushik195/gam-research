// HDFC AMC report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹9,400 cr of investments, almost all in its own debt and liquid funds',
  blocks: [
    { p: 'HDFC AMC has no borrowings (Screener shows none; finance cost is interest on office leases). At Mar-2026 it held **₹9,362 cr of investments and ₹55 cr of cash**, ₹9,417 cr in all, 94% of total assets. At Jun-2026 the book was ₹8,051 cr after the FY26 final dividend: 88.7% in mutual funds (80.7% of that in liquid and debt funds, 7.5% arbitrage, 11.8% equity funds held mainly because SEBI requires AMCs to invest in their own schemes), 7.9% in other equity, CCPS and AIFs and 3.0% in bonds (Q1FY27 deck p.32). None of it is client money: the funds\' assets are held by the trustee, not on the AMC\'s balance sheet. Contingent liabilities are small (disputed income tax ₹18.1 cr; AR FY26 note 30); uncalled commitments to its own AIFs and other investments were ₹457 cr.' },
    { pair: [
      { type: 'column', title: 'Investments grow with retained profit', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'Where the investment book sat, Jun-2026', unit: '% of ₹8,051 cr', x: ['Liquid and debt funds', 'Arbitrage funds', 'Equity funds (regulatory)', 'Other equity, CCPS, AIFs', 'Bonds', 'Subsidiary'], series: [{ name: '%', values: [71.6, 6.7, 10.5, 7.9, 3.0, 0.4], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.32 (fund split = 88.7% x 80.7% / 7.5% / 11.8%; GAM arithmetic)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings', '0', '0'],
      ['Investments', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank', '42', '55'],
      ['Fixed assets incl. leased offices', '198', '273'],
      ['Contingent liabilities (tax, GST, one investor claim)', '7.7', '18.9'],
    ], source: 'Screener.in; AR FY26 note 30 (PDF p.237); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: HDFC Bank 52%, foreign investors 24%, Indian institutions 15%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up, Indian institutions down since 2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders by category, Mar-2026', unit: '% of shares', x: ['HDFC Bank (promoter)', 'Foreign portfolio investors', 'Mutual funds', 'Individuals', 'Insurance companies', 'Pension funds', 'Others'], series: [{ name: 'Share', values: [52.37, 24.45, 8.44, 7.51, 2.88, 2.88, 1.47], fmt: 'pct' }], labels: 'all', highlight: 'HDFC Bank (promoter)', source: 'AR FY26 corporate governance report (PDF p.172)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = management fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash; forecasts incl. leased offices)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
