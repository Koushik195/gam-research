// Embassy Developments report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Embassy group 42.7%, Blackstone 10.6%, and two-thirds of the promoter shares pledged',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding since the merger', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in. The old company showed no promoter holding from FY23 until the merger' },
    { type: 'line', title: 'Foreign holders (including Blackstone) and domestic funds', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. **The history is two different companies.** FY15 to FY24 is the old Indiabulls Real Estate. From FY25 the accounts are those of the Embassy side (NAM Estates, the accounting buyer) with the old company added from 24 January 2025; FY25 has only two months of the old company. Revenue is booked at handover. "Other income" in Screener includes exceptional items. We show no cash-flow forecast: the model cannot forecast a developer\'s inventory, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures). Forecast net worth deducts our forecast losses and does not include the ₹363 cr the promoters would add if the warrants are converted.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (booked at handover)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1500 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit / (loss)', hl: true, flag: { type: 'pct', th: 60 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 60 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit / (loss)', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
