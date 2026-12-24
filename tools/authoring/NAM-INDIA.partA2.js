// Nippon Life India AMC report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹4,050 cr of investments, mostly in its own debt and liquid funds',
  blocks: [
    { p: 'Nippon Life India AMC has no borrowings beyond office leases (Screener\'s ₹75 cr of "borrowings" are lease liabilities; finance cost was ₹7 cr in FY26). At Mar-2026 its investment book was **₹4,052 cr** (company deck; Screener shows ₹3,767 cr of investments and ₹302 cr of cash because it classes some items differently), about 78% of total assets. At Jun-2026 the book was ₹4,527 cr: ₹3,238 cr in debt and liquid schemes of Nippon India Mutual Fund, ₹590 cr in its own equity schemes (seed capital SEBI requires), ₹390 cr in bank deposits and tax-free bonds, ₹128 cr in AIF schemes and other equity (Q1FY27 deck p.36). None of it is client money: the funds\' assets are held by the trustee, not on the AMC\'s balance sheet. Contingent liabilities are small: claims not acknowledged as debt ₹14.7 cr (mainly income-tax proceedings) and bank guarantees against fixed deposits ₹11.4 cr (AR FY26 consolidated note 37, PDF p.329).' },
    { pair: [
      { type: 'column', title: 'Investments grow with retained profit', unit: 'Investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'Where the investment book sat, Jun-2026', unit: '% of ₹4,527 cr', x: ['Debt and liquid schemes (own funds)', 'Equity schemes (seed capital)', 'Bank FDs and tax-free bonds', 'AIF schemes and other equity', 'Other'], series: [{ name: '%', values: [71.5, 13.0, 8.6, 2.8, 4.0], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.36 (GAM arithmetic on the ₹ m rows)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (lease liabilities)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Investments (Screener)', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Fixed assets incl. the new office and leases', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['Contingent liabilities (claims, bank guarantees)', '27.2', '26.1'],
    ], source: 'Screener.in; AR FY26 consolidated note 37 (PDF p.329); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Nippon Life 72%, Indian institutions 15%, foreign investors 7%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions up, promoter steady near 72%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders by category, Jun-2026', unit: '% of shares', x: ['Nippon Life Insurance (promoter)', 'Indian institutions', 'Foreign investors', 'Public'], series: [{ name: 'Share', values: [71.80, 15.49, 7.04, 5.67], fmt: 'pct' }], labels: 'all', highlight: 'Nippon Life Insurance (promoter)', source: 'BSE shareholding pattern via Screener.in (Jun-2026); Mar-2026: promoter 71.93%, institutions 22.13% (AR FY26 PDF p.152)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = management, PMS and advisory fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (cash; FY25 incl. the new office)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
