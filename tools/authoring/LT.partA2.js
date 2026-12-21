// Larsen & Toubro report, Part A (continued): annotated statements appendix (consolidated).
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated)',
  blocks: [
    { p: 'Consolidated figures from Screener.in. Operating profit here excludes other income and is before L&T Finance\'s interest cost, which Screener shows within interest; it is therefore higher than the company\'s EBITDA (₹29,151 cr in FY26). Net profit is the profit attributable to L&T\'s shareholders (after minority interests) and includes exceptional items; Screener nets exceptional items into other income. Forecast years are GAM estimates, in which the tax line also carries minority interests.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'Operating profit (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'Operating margin %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'interest', name: 'Interest (incl. L&T Finance)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit attributable to shareholders', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'Operating profit (Screener basis)' },
      { key: 'opm', name: 'Operating margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit attributable to shareholders', hl: true },
    ] } },
  ],
};
module.exports = { statements };
