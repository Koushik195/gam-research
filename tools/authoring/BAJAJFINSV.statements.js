// Bajaj Finserv report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Bajaj family holds 58.7%, mostly through Bajaj Holdings; domestic funds are buying',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding fell in FY26 as Bajaj Holdings and Jamnalal Sons held fewer shares', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 65, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Domestic funds up, foreign funds down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Bajaj Finance (51%) and the two insurers (74%, 77.33% from March 2026) are subsidiaries, so their whole revenue, costs, borrowings and policy liabilities are in these accounts. Net profit is after minorities (Screener "Profit for EPS"). "Interest" is almost all Bajaj Finance\'s cost of funds. In the forecasts the tax line also carries the minorities (the engine has no separate line), so the tax rate looks high. FY15-FY17 are under the older Indian accounting standards.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (lending, premiums, investment income)', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before cost of funds', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 600 } },
      { key: 'interest', name: 'Interest (Bajaj Finance cost of funds)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (owners)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before cost of funds' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct0' }, { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
