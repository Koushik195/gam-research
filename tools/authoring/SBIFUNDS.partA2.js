// SBI Funds Management report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹5,800 cr of investments after the special dividend, mostly in its own schemes',
  blocks: [
    { p: 'SBI Funds Management has no borrowings (finance cost ₹9.1 cr in FY26, all lease interest). At Mar-2026 investments were **₹5,704 cr** and cash ₹108 cr (Screener), ~90% of total assets of ₹6,420 cr; they had been ₹8,111 cr a year earlier, before ₹5,517 cr of FY26 dividends. At Jun-2026 investments were ₹6,498 cr: ~80% in mutual funds (incl. SEBI\'s "skin in the game" units in its own schemes), the rest in government securities, bonds, InvITs and AIFs (deck p.27). Interest on debt securities was ₹152 cr in FY26 (RHP). None of it is client money: the schemes\' assets are held by the trustee, SBI Mutual Fund Trustee Company, not on the AMC\'s balance sheet. The 20% stake in SBI Pension Funds is carried as an associate (₹14 cr share of profit in FY26). The main disputed claim is a GST demand on input tax credit of ₹66 cr plus an equal penalty, under appeal (RHP PDF p.434).' },
    { pair: [
      { type: 'column', title: 'Investments: built up to FY25, cut by the FY26 payout', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Dividends declared: ₹5,517 cr in FY26', unit: 'Dividends for the year (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Ordinary', values: [202.5, 1118.1, 1955.4], fmt: 'num' }, { name: 'One-time special', values: [0, 0, 3561.8], fmt: 'num' }], labels: 'all', source: 'RHP "Dividend policy" (PDF p.326)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Investments (Screener)', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Fixed assets incl. leases', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['GST demand under appeal (excl. interest)', '66 + 66 penalty', '66 + 66 penalty'],
    ], source: 'Screener.in (consolidated); RHP PDF p.434; GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: SBI 55.5%, Amundi 32.6% after the July IPO; a free float of only ~12%',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Before and after the IPO', unit: '% of shares', x: ['SBI: before IPO (Jul-2026)', 'SBI: after listing', 'Amundi: before IPO', 'Amundi: after listing'], series: [{ name: 'Share', values: [61.73, 55.46, 36.26, 32.56], fmt: 'pct' }], labels: 'all', source: 'Abridged prospectus p.6 (7-Jul-2026); Business Today (21-Jul-2026). SBI also sold 1.42% on 10-Jul-2026, before the IPO' },
      { type: 'hbar', title: 'Holders after listing', unit: '% of shares', x: ['Promoters (SBI, Amundi)', 'Domestic institutions', 'Foreign investors', 'Others (incl. retail)'], series: [{ name: 'Share', values: [88.2, 3.0, 1.4, 7.0], fmt: 'pct' }], labels: 'all', highlight: 'Promoters (SBI, Amundi)', source: 'MOSL initiation (31-Aug-2026) p.3 ("as on Jun-26", i.e. at listing); no shareholding pattern was filed before 30-Sep-2026' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated; revenue = asset-management, PMS, advisory and AIF fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury and associate)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis; Q3FY26, before listing, not published)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
