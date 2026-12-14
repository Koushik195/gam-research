// NTPC report, part A2: annotated statements (annual and quarterly). Notes on big changes are in NTPC.part4b.js
// (statementNotes).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit attributable to owners)', rows: [
      { key: 'sales', name: 'Revenue (energy sales incl. fuel pass-through; consultancy, trading, mining)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income incl. JV share (actuals also net regulatory-deferral movements)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit attributable (after minorities; forecasts before one-offs)', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (consolidated cash; excludes JVs\' own capex)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. JV share and regulatory deferral)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit attributable', hl: true },
    ] } },
  ],
};
module.exports = { statements };
