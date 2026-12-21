// Oberoi Realty report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Vikas Oberoi controls 67.7%; domestic funds have been buying what foreign funds sold',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has not moved', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds down, domestic funds up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. "Operating profit" is after overheads, so it is lower than the "adjusted operating margin" the company shows by line. "Other income" in Screener includes the share of associates\' profit and exceptional items (a ₹23 cr charge in FY26). We show no cash-flow or net-cash forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'otherIncome', name: 'Other income (incl. associates and exceptional items)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
