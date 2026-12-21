// Lodha Developers report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Lodha family and its foundation hold 70%; foreign funds hold most of the rest',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has drifted down from 75% to 70%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds own far more of the free float than domestic funds', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. "Operating profit" is after interest that the company charges to project cost (₹133 cr in FY26), so it is lower than the "adjusted EBITDA" management quotes. "Other income" in Screener includes exceptional items: exceptional losses were ₹456 cr in FY21, ₹1,058 cr in FY23 and ₹90 cr in FY24 on Screener (we did not re-read the notes for those years). Per-share figures are adjusted for the 2023 bonus issue. We show no cash-flow or net-cash forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
