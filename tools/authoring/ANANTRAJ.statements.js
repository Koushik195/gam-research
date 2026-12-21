// ANANTRAJ report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Sarin family holds 57.43%; the number of shareholders has risen nearly sixfold since March 2024',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding fell twice, each time when new shares were sold to institutions', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds hold more than Indian funds, and both have been trimming', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Four things to know before reading these tables. **(1) Revenue from homes is booked as construction proceeds**, not when the buyer pays and not on handover. Where work has been booked but not yet billed, the amount sits on the balance sheet as "unbilled revenue" (₹1,836 cr at March 2026). **(2) Net profit here is the profit that belongs to Anant Raj\'s shareholders**, after the small share of minority holders (₹2 cr in FY26). EPS is on shares at the year end: ₹15.4 for FY26, against the ₹15.81 the company reports on the average number of shares in the year. **(3) We show no cash-flow or net-debt forecast.** The model cannot forecast a developer\'s inventory, unbilled revenue and customer advances, so its cash lines are not meaningful; the Cash and balance sheet chapter uses the company\'s audited figures. **(4) The years before FY19 include businesses that were later moved into a separate company (TARC)**, so they are not comparable with later years.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (homes booked as they are built)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1000 } },
      { key: 'otherIncome', name: 'Other income (mostly interest)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to Anant Raj shareholders', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹, on year-end shares)', fmt: 'n1' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit to Anant Raj shareholders', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
