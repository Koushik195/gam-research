// UTI AMC report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹4,670 cr of investments, two-thirds in its own mutual-fund schemes',
  blocks: [
    { p: 'UTI AMC has no borrowings beyond leases (Screener\'s ₹141 cr of "borrowings" are lease liabilities; finance cost was ₹13 cr in FY26). At Mar-2026 Screener shows ₹3,988 cr of investments and ₹444 cr of cash and bank. The company\'s own breakdown at Jun-2026 puts the book at **₹4,671 cr**: ₹3,141 cr in UTI Mutual Fund schemes (₹2,237 cr liquid, debt and arbitrage, ₹464 cr hybrid, ₹441 cr equity, part of it the seed capital SEBI requires), ₹603 cr in UTI International\'s offshore funds, ₹391 cr in fixed deposits, ₹310 cr in government securities and bonds and ₹226 cr in venture funds and other equity (Q1FY27 deck p.18). None of it is client money: the funds\' assets are held by the trustee, not on the AMC\'s balance sheet. Since Q3FY26 UTI no longer consolidates its own AIF schemes, which removed the minority interest. Contingent liabilities are small: ₹9.9 cr of claims not acknowledged as debt (mainly ₹7.5 cr of disputed income-tax demands), plus a pending Bombay High Court case by a retired-employees\' association over dearness allowance on pensions, which the company says it cannot quantify (AR FY26 consolidated note 36, PDF p.217).' },
    { pair: [
      { type: 'column', title: 'Investments grow with retained profit and gains', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'Where the investment book sat, Jun-2026', unit: '% of ₹4,671 cr', x: ['UTI MF schemes: liquid, debt, arbitrage', 'UTI MF schemes: equity and hybrid', 'Offshore funds (UTI International)', 'Fixed deposits', 'G-Secs and bonds', 'Venture funds, other equity'], series: [{ name: '%', values: [47.9, 19.4, 12.9, 8.4, 6.6, 4.8], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.18 (GAM arithmetic on the ₹ crore rows)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings (lease liabilities)', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Investments (Screener)', '{{A.investments.4|num}}', '{{A.investments.5|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.4|num}}', '{{A.cash.5|num}}'],
      ['Fixed assets incl. leases', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}'],
      ['Contingent liabilities (claims not acknowledged as debt)', '9.8', '9.9'],
    ], source: 'Screener.in; AR FY26 consolidated note 36 (PDF p.217); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'No promoter: T. Rowe Price 23%, four state-owned sponsors ~45%, the public a third',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions hold ~60%, foreign investors ~7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026). T. Rowe Price sits in "Public" (FIIs are only 6.9%, below its 22.7% stake); the four sponsors sit in DIIs' },
      { type: 'hbar', title: 'Largest holders, Mar-2026', unit: '% of shares', x: ['T. Rowe Price International', 'Punjab National Bank', 'Bank of Baroda', 'Life Insurance Corporation', 'State Bank of India', 'Everyone else'], series: [{ name: 'Share', values: [22.69, 15.03, 9.85, 9.85, 9.85, 32.73], fmt: 'pct' }], labels: 'all', highlight: 'T. Rowe Price International', source: 'AR FY26 shareholding table (PDF p.125); GAM arithmetic for the remainder' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = sale of services, treasury in other income, profit attributable to owners)', rows: [
      { key: 'sales', name: 'Sale of services', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury, rent; FY26 after exceptional items)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated; Q4FY25-Q1FY27 split by GAM from the company decks)', rows: [
      { key: 'sales', name: 'Sale of services', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (treasury)' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
