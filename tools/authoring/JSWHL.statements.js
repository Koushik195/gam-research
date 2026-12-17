// JSW Holdings report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter group holds 66.3%, foreign funds 22%, and the float is tiny',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has not moved', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign holders own 22%; domestic funds almost nothing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated (two associates by the equity method; no subsidiaries). Revenue is interest on group loans, dividends received and fees. "Other income" is mainly the share of associates\' profit. Fair-value gains on the holdings go to reserves and are not in profit. Forecast net worth adds profit only, with no fair-value changes. No dividend has been paid.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (interest, dividends, fees)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'otherIncome', name: 'Share of associates and other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
