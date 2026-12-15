// NSDL (544467) report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt and ~₹3,000 cr of cash and investments, but a third of it is other people\'s money',
  blocks: [
    { p: 'NSDL has no borrowings (Screener\'s ₹17 cr are lease liabilities). At Mar-2026 it held **₹3,018 cr of cash, bank deposits and investments** (₹2,511 cr of investments, mostly government and PSU bonds and debt funds, plus ₹508 cr of cash and bank balances). **Not all of it belongs to shareholders.** Other financial liabilities of ₹1,069 cr include ₹611 cr of security deposits from customers (₹230 cr from DPs and issuers at the parent; most of the rest is the payments bank\'s customer balances, ₹380 cr), ₹141 cr of earnest-money deposits, ₹108 cr of stamp duty collected for the states and ₹78 cr received for the auction of Karvy Stock Broking\'s DP accounts, a case before the Supreme Court. We deduct these **₹938 cr** from net cash in the EV/EBITDA and DCF cross-checks, which leaves ~₹2,110 cr for shareholders. Trade receivables (₹171 cr, 41 days) are low for a fee business.' },
    { pair: [
      { type: 'column', title: 'Gross cash and investments grew ₹700 cr in FY26', unit: 'Cash, bank balances and investments (₹ crore), Screener', x: 'A.labels', from: 'FY22', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }, { name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'Third-party money inside that pile, Mar-2026', unit: '₹ crore', x: ['Customer security deposits (incl. bank balances)', 'Earnest-money deposits', 'Stamp duty collected for states', 'Karvy DP-account auction advance', 'Total deducted'], series: [{ name: '₹ cr', values: [611.2, 141.2, 108.1, 78.1, 938.5], fmt: 'num' }], labels: 'all', highlight: 'Total deducted', source: 'AR FY26 consolidated note 18 (PDF pp.255-256)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (leases only)', '10', '17'],
      ['Investments (Screener, incl. associate)', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank balances', '374', '508'],
      ['Third-party money held (deducted by us)', '597', '939'],
      ['Shareholders\' net cash (our arithmetic)', '1,764', '2,111'],
      ['Contingent tax demands (no provision)', '–', '~129'],
    ], source: 'Screener.in; AR FY26 notes 18 and 27 (contingent liabilities: income tax Rs74.2 cr, service tax Rs52.4 cr, GST ~Rs2.4 cr); AR FY25 for Mar-2025 third-party items; GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; NSE and IDBI Bank hold 15% each, banks and the public the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Retail took more after the IPO; institutions sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Largest holders, Jun-2026', unit: '% of shares', x: ['NSE', 'IDBI Bank', 'HDFC Bank', 'SUUTI', 'Deutsche Bank', 'HSBC', 'Citibank', 'SBI', 'Union Bank', 'Canara Bank'], series: [{ name: 'Share', values: [15.0, 15.0, 6.9, 5.1, 3.6, 3.1, 3.1, 3.0, 2.6, 2.3], fmt: 'pct' }], labels: 'all', highlight: 'NSE', source: 'Q1FY27 deck p.31' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue (incl. payments bank)', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)' }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
