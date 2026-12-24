// Max Financial Services report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: institutions own 92%; Mitsui Sumitomo is the largest holder, the founder\'s family about 1%',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has fallen to 1.25%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 8, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign and domestic funds own almost all the rest', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs (incl. Mitsui Sumitomo)', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Axis Max Life (80.01% since Q1FY27) is a subsidiary, so its premiums, investment income, benefits and reserve changes run through every line; net profit is after Axis\'s minority share (Screener "Profit for EPS"; FY26 as filed, EPS on 34.51 crore shares). FY15-FY16 are left out (before the 2016 demerger of Max India). In forecasts the engine\'s treasury line is net assets after policy liabilities, and minorities are deducted inside other income (no minority line). These statements do not drive the target, which is built on embedded value.' },
    { statement: { title: 'Profit & loss, FY17–FY29E', rows: [
      { key: 'sales', name: 'Revenue (premiums and investment income)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit (after benefits and reserve changes)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'otherIncome', name: 'Other income (less minorities in forecasts)' }, { key: 'interest', name: 'Interest (Axis Max Life sub-debt)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
