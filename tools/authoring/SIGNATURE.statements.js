// Signatureglobal report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: four brothers and their family company hold 69.5%; little free float',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding has barely moved since listing', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign funds bought in 2024 and have trimmed since', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated, from FY20 (Screener shows FY19 on a standalone basis; we leave it out). Revenue is booked when a home is completed and handed over, so each year\'s revenue reflects homes sold three to four years earlier. "Other income" follows Screener and includes exceptional items: FY26 carries the ₹1,267 cr gain on the RMZ joint venture, which is why FY26 profit and book value jump. We show no cash-flow forecast: the model cannot forecast a developer\'s inventory and customer advances, so its cash lines are not meaningful here (see Cash and debt for the company\'s own figures). Net worth was negative from FY20 to FY22: selling costs, overheads and interest were charged each year while the revenue from the homes sold waited for handover. New shares before and at the September 2023 listing turned it positive.' },
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue (booked at handover)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 1500 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest charged to profit' }, { key: 'dep', name: 'Depreciation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit / (loss)', hl: true, flag: { type: 'pct', th: 60 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 60 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income (incl. exceptional items)' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit / (loss)', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
