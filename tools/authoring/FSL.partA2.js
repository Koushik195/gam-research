// FSL report, part A2: annotated statements (annual and quarterly). Notes on big changes are in FSL.part4b.js (statementNotes).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (consolidated)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis: before other income; after lease rent moved to D&A and interest from FY20)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation and amortisation (incl. right-of-use assets and acquired intangibles)' },
      { key: 'otherIncome', name: 'Other income (Screener: net of exceptional items, e.g. FY21 and FY26)' },
      { key: 'interest', name: 'Finance cost (bank loans and leases)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after exceptional items)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹; Screener, close to diluted)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (excludes lease payments)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items: Q3FY26, Q1FY27)' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports = { statements };
