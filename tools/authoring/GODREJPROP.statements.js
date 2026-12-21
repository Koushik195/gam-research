// Godrej Properties report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Godrej Industries group holds 51.7% after buying 5% from the market in FY26',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding: down in December 2024, back above 50% by March 2026', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds have trimmed; domestic funds hold little', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. "Operating profit before other income" follows Screener: it is after the share of profit or loss of joint ventures (a loss of ₹37 cr in FY26) and after interest charged to project cost through cost of sales. "Other income" includes the gains booked when the company takes control of a joint venture (₹2,093 cr in FY26, ₹930 cr in FY25) and exceptional items. Net profit and EPS are the share of the company\'s owners. "Interest charged to profit" is what is left after interest added to inventory (₹2,887 cr of ₹3,024 cr in FY26). We show no cash-flow or net-cash forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'otherIncome', name: 'Other income (incl. buy-out gains and exceptional items)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
