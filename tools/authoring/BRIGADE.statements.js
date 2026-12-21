// Brigade Enterprises report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founding family holds 41%; domestic funds have overtaken foreign funds',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding stepped down when new shares were sold in 2024', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 35, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds have been selling; domestic funds have been buying', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. "Net profit" is profit for Brigade\'s owners, after minority interests (Screener\'s "profit for EPS"); Screener\'s own net-profit row is before minorities. "Operating profit" is before other income, so it is lower than the "EBITDA" in the company\'s presentations, which includes other income. "Other income" on Screener includes exceptional items. In forecast years the gap between profit before tax and net profit is tax plus minority interests. Per-share figures are on the share count after the 1:3 bonus of June 2026. We show no cash-flow or net-cash forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit for owners', hl: true, flag: { type: 'pct', th: 50 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (owners\' book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit for owners', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
