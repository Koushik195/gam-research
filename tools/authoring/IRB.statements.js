// IRB report, part A (continued): ownership charts and annotated statements.
const ownershipBase = { id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: three large holders own two-thirds of the company',
  blocks: [{ pair: [
    { type: 'column', title: 'Promoter holding stepped down in the June 2024 quarter and has been flat since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
    { type: 'line', title: 'Foreign holders (mostly Cintra and GIC) own 44%; Indian funds 10%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
  ] }] };
const statements = { id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated. Four things to know before reading these tables. **(1) Revenue and operating profit include unrealised gains.** Since the December 2024 quarter IRB has booked the rise in the estimated value of its Private InvIT units and related assets as revenue: ₹513 cr in FY25 and ₹1,128 cr in FY26. The forecast "InvITs" segment carries the same kind of income. **(2) FY25 other income holds a one-off.** The ₹6,222 cr shown for FY25 includes the ₹5,804 cr gain booked when the trust stake was first moved to fair value; FY25 net profit before that gain was about ₹677 cr. **(3) "Borrowings" include money owed to NHAI.** The Screener figure (₹20,027 cr at March 2026) counts ₹5,579 cr of deferred premium and interest owed to the highways authority on Ahmedabad-Vadodara. The company\'s own net debt, which leaves that out and deducts cash, was ₹11,100 cr. **(4) We show no cash-flow or net-cash forecast.** IRB\'s cash depends on distributions from the trusts, claims and asset sales that the model does not forecast line by line; the Balance sheet chapter uses the company\'s figures. All per-share figures are on today\'s 1,207.8 crore shares (after the 2023 split and the April 2026 bonus).' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (incl. fair-value gains from FY25)', flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income', hl: true }, { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } },
      { key: 'otherIncome', name: 'Other income (FY25 incl. one-off gain)' }, { key: 'interest', name: 'Interest (incl. on NHAI premium)' }, { key: 'dep', name: 'Depreciation and amortisation' }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' }, { key: 'netWorth', name: 'Net worth (book value)' }, { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' }, { key: 'roe', name: 'Return on equity %', fmt: 'pct' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'Operating profit before other income' }, { key: 'otherIncome', name: 'Other income' }, { key: 'interest', name: 'Interest' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ] };
module.exports = { ownershipBase, statements };
