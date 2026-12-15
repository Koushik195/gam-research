// POWERGRID report, part A2: annotated statements (annual and quarterly). Notes on big changes are in POWERGRID.part4b.js
// (statementNotes). FY26 is on the company's presentation (POWERGRID.patch.js); quarters are Screener's.
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; FY26 restated to the company presentation)', rows: [
      { key: 'sales', name: 'Revenue (transmission charges, consultancy incl. smart meters, telecom)', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA before other income', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income incl. JV share (to FY25 also exceptional items and regulatory-deferral gross-ups)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (no minorities; forecasts before one-offs)', hl: true, flag: { type: 'pct', th: 10 } },
      { key: 'eps', name: 'EPS (₹; restated for the FY22 and FY24 bonus issues)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener; Q4FY26 not restated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis; Q4FY26 after the regulatory-deferral reversal)' },
      { key: 'otherIncome', name: 'Other income (incl. JV share and Screener gross-ups)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};
module.exports = { statements };
