// NEWGEN report, part A2: annotated statements (annual and quarterly). Notes on big changes are in
// NEWGEN.part4b.js (statementNotes).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue (licences, implementation, ATS/AMC, support, SaaS; consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis: before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation and amortisation (incl. right-of-use assets from FY20)' },
      { key: 'otherIncome', name: 'Other income (Screener: net of the ₹43 cr exceptional items in FY26)' },
      { key: 'interest', name: 'Finance cost (lease interest and bank charges)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after exceptional items)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹; restated for the 1:1 bonus; on shares in issue)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (net of exceptional items in Q3 and Q4 FY26)' },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports = { statements };
