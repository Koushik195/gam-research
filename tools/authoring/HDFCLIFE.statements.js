// HDFC Life report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: HDFC Bank owns just over half; domestic funds have replaced foreign ones',
  blocks: [{ pair: [
    { type: 'column', title: 'HDFC Bank\'s stake rose to 50.54% with the June 2026 issue', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (HDFC Bank)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 45, max: 55, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds sold, domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated (HDFC Life plus HDFC Pension Fund Management and HDFC International Life & Re, both small). Revenue is net premium plus investment income on policyholders\' and shareholders\' funds; expenses include benefits and the change in policy reserves, so operating profit is a small residual and swings with markets. FY26 EPS is restated on the 217.25 crore shares in issue after the June 2026 preferential issue (reported ₹8.86). In forecasts the engine\'s treasury line is net assets after policy liabilities. These statements do not drive the target, which is built on embedded value.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (premiums and investment income)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit (after benefits and reserve changes)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
