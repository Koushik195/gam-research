// Aditya Birla Sun Life AMC report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹4,000 cr of investments, mostly in its own schemes',
  blocks: [
    { p: 'Aditya Birla Sun Life AMC has no borrowings beyond office leases (Screener\'s ₹64 cr of "borrowings" are lease liabilities; finance cost was ₹5 cr in FY26). At Mar-2026 investments were **₹3,946 cr** and cash ₹139 cr (Screener), about 92% of total assets; at Jun-2026 investments were ₹4,300 cr of ₹4,750 cr of total assets (Q1FY27 deck p.24). The book is mostly units of its own mutual-fund schemes, seed capital in its AIFs and, since FY26, ₹100 cr of Aditya Birla Capital NCDs (AR related-party note). In FY26 it earned realised gains of ₹50.8 cr, unrealised gains of ₹97.3 cr and interest of ₹63.1 cr on it (AR note 18). None of it is client money: the funds\' assets are held by the trustee, not on the AMC\'s balance sheet. Contingent liabilities are small: claims not acknowledged as debt ₹11.4 cr (income tax ₹9.8 cr); commitments for investments ₹248.2 cr (AR FY26 consolidated note 23, PDF p.271).' },
    { pair: [
      { type: 'column', title: 'Investments grow with retained profit', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'What the investment book earned', unit: 'Other income FY26 (₹ crore)', x: ['Realised gains', 'Unrealised gains', 'Interest', 'Rent and other'], series: [{ name: '₹ crore', values: [50.8, 97.3, 63.1, 3.4], fmt: 'n1' }], labels: 'all', source: 'AR FY26 consolidated note 18 (PDF p.269)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (lease liabilities)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Investments (Screener)', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Fixed assets incl. leases', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['Contingent liabilities (claims)', '13.1', '11.4'],
    ], source: 'Screener.in; AR FY26 consolidated note 23 (PDF p.271); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Aditya Birla Capital 45%, Sun Life 30%, Indian institutions 14%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions up since the 2024 offer for sale', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders, Mar-2026', unit: '% of shares', x: ['Aditya Birla Capital (promoter)', 'Sun Life (promoter)', 'Mutual funds', 'Resident individuals', 'Foreign portfolio investors', 'Insurance companies', 'AIFs and others'], series: [{ name: 'Share', values: [44.89, 29.93, 6.44, 6.15, 5.75, 3.02, 3.82], fmt: 'pct' }], labels: 'all', highlight: 'Aditya Birla Capital (promoter)', source: 'AR FY26 PDF pp.112, 194 (Mar-2026); Jun-2026: promoters 74.72%, DIIs 14.26%, FIIs 4.41% (Screener)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = management, PMS and advisory fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
