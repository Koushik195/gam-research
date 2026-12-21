// SJVN report, part A2: annotated statements (annual and quarterly). Notes on big changes are in SJVN.part4b.js
// (statementNotes). Screener's consolidated lines, profit to owners (SJVN.patch.js).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated, profit to owners; forecasts before one-offs)', rows: [
      { key: 'sales', name: 'Revenue (hydro, coal and solar power; incl. tariff true-ups)', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA before other income', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation, amortisation and impairment', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (incl. JV share)', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Finance cost (after interest capitalised; incl. exchange losses)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]", flag: { type: 'pct', th: 40 } },
      { key: 'pbt', name: 'Profit before tax (before regulatory-deferral movement)' },
      { key: 'pat', name: 'Net profit to owners (forecasts before one-offs)', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener; profit to owners)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation and impairment' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};
module.exports = { statements };
