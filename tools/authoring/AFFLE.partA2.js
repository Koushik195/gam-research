// AFFLE report, part A2: annotated statements (annual and quarterly). Notes on big changes are in AFFLE.part4b.js
// (statementNotes).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E (consolidated; the standalone FY15-17 years are left out)', rows: [
      { key: 'sales', name: 'Revenue (99% CPCU: converted users x rate)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after inventory and data costs, people, ESOP cost)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation and amortisation (mostly capitalised software)' },
      { key: 'otherIncome', name: 'Other income (deposit interest, liquid funds, FX, fair-value gains)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹, split-adjusted)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (mostly capitalised technology)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports = { statements };
