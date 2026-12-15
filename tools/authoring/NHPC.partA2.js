// NHPC report, part A2: annotated statements (annual and quarterly). Notes on big changes are in NHPC.part4b.js
// (statementNotes). FY26 is on the company's presentation (NHPC.patch.js); quarters are Screener's, profit to owners.
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated, profit to owners; FY26 restated to the company presentation)', rows: [
      { key: 'sales', name: 'Revenue (sale of hydro and solar power; trading margin)', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA before other income', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation and amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income incl. net regulatory-deferral income and associates', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Finance cost (after interest capitalised)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]", flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners (forecasts before one-offs)', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener; profit to owners; Q4FY26 not restated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'otherIncome', name: 'Other income (incl. regulatory-deferral income)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};
module.exports = { statements };
