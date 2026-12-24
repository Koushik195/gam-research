// CAMS report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No bank debt and ~₹850 cr of cash and treasury; the liabilities that matter are processing claims and cloud commitments',
  blocks: [
    { p: 'CAMS has no bank borrowings; the ₹64 cr Screener shows as borrowings are lease liabilities on offices. At Mar-2026 it held **₹12 cr of cash, ₹397 cr of bank deposits and ₹446 cr of mutual-fund units**, ₹854 cr in all (₹971 cr at Jun-2026, before the final dividend paid in July; Q1FY27 deck). Screener\'s cash line (₹409 cr) already includes the deposits, so we do not add them again. Money CAMS holds for investors in transit sits in trust accounts and is not on the balance sheet. Two items are worth knowing: a **provision for processing claims of ₹71 cr** (claims by investors or funds for errors; ₹5 cr of new claims a year, ₹5.6 cr paid in FY26), and **₹123 cr of capital commitments**, of which ₹90 cr is a minimum spend with a cloud provider for the new registrar platform over the next four years (AR FY26 note 36). Disputed taxes are small (₹7.4 cr).' },
    { pair: [
      { type: 'column', title: 'Cash and investments grow with retained profit', unit: 'Cash, deposits and investments (₹ crore), Screener', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Fixed assets and work in progress: the re-architecture shows up', unit: '₹ crore, Screener', x: 'A.labels', from: 'FY20', series: [{ name: 'Net block', ref: 'A.fixedAssets', fmt: 'num' }, { name: 'Work in progress', ref: 'A.cwip', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Lease liabilities (Screener "borrowings")', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Cash, deposits and mutual-fund units', '{{A.cashAndInvestments.5|num}}', '{{A.cashAndInvestments.6|num}}'],
      ['Net block and work in progress', '450', '494'],
      ['Provision for processing claims', '74.3', '71.3'],
      ['Capital commitments (incl. cloud minimum spend)', '227.1', '123.2'],
      ['Contingent liabilities (taxes, other)', '14.8', '7.4'],
    ], source: 'Screener.in; AR FY26 note 36 (consolidated, PDF p.377); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; foreign investors 45%, Indian institutions 24%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors sold down since 2025; Indian institutions bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders by category, Jun-2026', unit: '% of shares', x: ['Foreign investors', 'Indian institutions', 'Public and others', 'Promoter'], series: [{ name: 'Share', values: [44.88, 23.54, 31.56, 0], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.43 (as on 30-Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated; profit to owners)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true }, { key: 'eps', name: 'EPS (₹, post-split)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
