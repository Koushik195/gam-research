// NLC India report, part A2: annotated statements (annual and quarterly). Notes on big changes are in NLCINDIA.part4b.js
// (statementNotes). History is Screener's consolidated data with profit to owners (NLCINDIA.patch.js); forecasts carry no
// regulatory-deferral income or other exceptional items. Finance cost is derived with fn (the engine has no fin.interest).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY15–FY29E (consolidated, profit to owners; forecasts before regulatory and other exceptional items)', rows: [
      { key: 'sales', name: 'Revenue (power, lignite, coal, fly ash)', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA before other income', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
      { key: 'dep', name: 'Depreciation and amortisation', flag: { type: 'pct', th: 20 } },
      { key: 'otherIncome', name: 'Other income incl. net regulatory-deferral income (history only)', flag: { type: 'pct', th: 40 } },
      { key: 'interest', name: 'Finance cost (after interest capitalised)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]", flag: { type: 'pct', th: 30 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener, consolidated; profit to owners)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'otherIncome', name: 'Other income (incl. regulatory-deferral income)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};
module.exports = { statements };
