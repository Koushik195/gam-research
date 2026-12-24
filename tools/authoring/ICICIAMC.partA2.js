// ICICI Prudential AMC report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹4,000 cr of investments, mostly in its own schemes and AIFs',
  blocks: [
    { p: 'ICICI Prudential AMC has no borrowings beyond office leases (finance cost ₹17.8 cr in FY26, all lease interest). At Mar-2026 investments were **₹3,857 cr** and cash ₹147 cr (Screener), ~80% of total assets of ₹5,003 cr; at Jun-2026 investments were ₹4,225 cr: 72.9% in mutual funds (57% of that equity, 42% liquid and debt), 23.5% in AIFs, other equity and REITs, 3.6% in corporate bonds (deck p.29). About half is seed capital (call). In FY26 the book earned interest of ₹53 cr, realised gains of ₹84 cr and unrealised gains of ₹96 cr (AR note 22). None of it is client money: the schemes\' assets are held by the trustee, not on the AMC\'s balance sheet. Contingent liabilities are small: indirect-tax disputes ₹0.25 cr, an employee-related matter ₹4.05 cr and bank guarantees ₹10.05 cr; uncalled commitments to investments (mostly its own AIFs) ₹230 cr and capital commitments ₹61 cr (AR notes 37-38, PDF p.203).' },
    { pair: [
      { type: 'column', title: 'Investments grow with retained profit', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone)' },
      { type: 'column', title: 'What the investment book earned', unit: 'Other income FY26 (₹ crore)', x: ['Realised gains', 'Unrealised gains', 'Interest', 'Dividends and other'], series: [{ name: '₹ crore', values: [83.9, 96.3, 53.3, 2.8], fmt: 'n1' }], labels: 'all', source: 'AR FY26 note 22 (PDF p.179)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Investments (Screener)', '{{A.investments.4|num}}', '{{A.investments.5|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.4|num}}', '{{A.cash.5|num}}'],
      ['Fixed assets incl. leases', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}'],
      ['Contingent liabilities (claims and guarantees)', '14.3', '14.4'],
    ], source: 'Screener.in (standalone); AR FY26 note 37 (PDF p.203); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: ICICI Bank 53%, Prudential 32.6% after its August sale; a free float of only ~14%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions since listing (Dec-2025 to Jun-2026)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders, Mar-2026', unit: '% of shares', x: ['ICICI Bank (promoter)', 'Prudential (promoter)', 'Mutual funds', 'Foreign portfolio investors', 'Resident individuals', 'Qualified institutional buyers', 'Others'], series: [{ name: 'Share', values: [53.0, 34.59, 5.13, 2.4, 1.68, 1.16, 2.04], fmt: 'pct' }], labels: 'all', highlight: 'ICICI Bank (promoter)', source: 'AR FY26 PDF p.84 (Mar-2026); Prudential sold a further 2.0% on 27-Aug-2026 (Prudential plc)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (standalone; revenue = management, PMS/AIF and advisory fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (standalone, Screener basis; FY26 quarters restated for ICICI Venture)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
