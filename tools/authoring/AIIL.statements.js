// Authum report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter family holds 68.8%; foreign funds doubled their stake in 2025; Indian funds own almost none',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding stepped down from 75% to 69% in the Sep-2025 quarter', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE/NSE shareholding patterns via Screener.in' },
    { type: 'line', title: 'Foreign funds rose to 14%; domestic institutions stay near zero', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE/NSE shareholding patterns via Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated, FY23 onward (FY15-FY22 were standalone years of a much smaller company and are left out). Revenue is the NBFC layout: interest, dividends, gains on investments booked through profit, recoveries on acquired loans, fees and rent. Fair-value changes on equity investments held through other comprehensive income (OCI) go to reserves, not profit, so profit and book value move apart. "Expenses" include credit impairment and, in FY24, large write-backs. Forecast net worth adds profit only: it assumes no change in share prices and no OCI.' },
    { statement: { title: 'Profit & loss, FY23–FY29E', rows: [
      { key: 'sales', name: 'Revenue (interest, investment income, recoveries, fees, rent)', flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit (before finance cost)', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'otherIncome', name: 'Other income (FY23: bargain-purchase gain)' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'Operating profit' }, { key: 'opm', name: 'Operating margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
