// SBI Life report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: State Bank of India owns 55.3%; foreign and domestic funds most of the rest',
  blocks: [{ pair: [
    { type: 'column', title: 'SBI\'s holding has been steady at about 55.3%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'State Bank of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Domestic funds have been buying as foreign funds sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Standalone (SBI Life has no subsidiaries). Revenue is net premium plus investment income on policyholders\' funds; expenses include benefits and the change in policy reserves, so operating profit is a residual. Other income is mostly the shareholders\' account. In forecasts the engine\'s treasury line is net assets after policy liabilities (assumptions.json otherTreasury). These statements do not drive the target, which is built on embedded value.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (net premium and investment income)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit (after benefits and reserve changes)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'otherIncome', name: 'Other income (shareholders\' account)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
