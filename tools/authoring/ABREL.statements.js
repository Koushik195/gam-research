// ABREL report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Birla family companies hold 50.21%; Indian funds have been adding',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has not moved', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign and Indian institutions', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Four things to know before reading these tables. **(1) The history is two different companies.** FY24 to FY26 show continuing operations only (homes and leased offices), as the company restated them in its FY25 and FY26 annual reports after agreeing to sell the paper business. FY23 and earlier still include paper and textiles, so revenue falls from ₹3,832 cr in FY23 to ₹1,101 cr in FY24 without any business shrinking. The quarterly table has the same break: quarters to Q4FY24 include paper. **(2) "Other income" here includes the profit of discontinued businesses and exceptional items**, because Screener puts them there; FY26 other income of ₹246 cr is mostly paper profit. Net profit is the profit that belongs to shareholders, after partners\' shares. **(3) Revenue is booked when a project is completed**, so it follows the homes sold three to four years earlier. **(4) FY27E includes a one-off gain of about ₹827 cr on the paper sale (our estimate; the company had not published it by 30-Sep-2026).** Without it FY27E is a loss. We show no cash-flow or net-cash forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful. The Cash and balance sheet chapter uses the company\'s own cash figures.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (booked on completion; incl. paper and textiles to FY23)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1500 } },
      { key: 'otherIncome', name: 'Other income incl. discontinued operations and one-offs' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to shareholders', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income incl. discontinued operations and one-offs' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit to shareholders', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
