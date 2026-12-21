// DLF report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Singh family holds 74.08%, close to the 75% legal limit',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has not moved', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds have sold; Indian funds have bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Three things to know before reading these tables. **(1) Revenue is booked when a project is completed**, so it follows the homes sold three to four years earlier, not this year\'s sales. **(2) DCCDL, the rental joint venture, is not consolidated.** DLF\'s 66.67% share of its profit after tax is one line in the accounts. Screener leaves that line out of its "other income" and "profit before tax" rows; we have added it back in both, so profit before tax here is higher than Screener shows and net profit is the same. Forecast "other income" also includes this share. **(3) We show no cash-flow or net-cash forecast.** The model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful; the Cash and balance sheet chapter uses the company\'s own cash figures. FY25 tax was a credit and FY26 tax was low because of deferred-tax items (see Earnings quality).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (booked on completion)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1500 } },
      { key: 'otherIncome', name: 'Other income incl. share of DCCDL and other JV profit' }, { key: 'interest', name: 'Interest' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax (incl. JV share)' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income incl. JV share' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
