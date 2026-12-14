// CYIENT report, part A2: annotated statements (annual and quarterly). Notes on big changes are in CYIENT.part4b.js
// (statementNotes).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated; profit attributable to shareholders)', rows: [
      { key: 'sales', name: 'Revenue (DET + DLM + Semiconductors + Others)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis: after associates\' losses and, in FY26, the tooling impairment)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation and amortisation (incl. acquired intangibles)' },
      { key: 'otherIncome', name: 'Other income (treasury, FX and hedges; actuals after exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit attributable (after Cyient DLM minorities)', hl: true, flag: { type: 'pct', th: 12 } },
      { key: 'eps', name: 'EPS (₹; FY26 onward per post-buyback share)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (forecasts include acquisitions and TAO earn-outs)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (Q3-Q4FY26 after exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit attributable', hl: true },
    ] } },
  ],
};
module.exports = { statements };
