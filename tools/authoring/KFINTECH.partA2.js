// KFin Technologies (KFINTECH) report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹400 cr, but ₹640 cr is owed for the rest of Ascent: on our arithmetic the balance sheet is slightly net-indebted',
  blocks: [
    { p: 'Borrowings in Screener have fallen from ₹413 cr in FY20 to ₹55 cr at Mar-2026. KFin held **₹451 cr of cash, bank balances and investments** at Mar-2026 (₹212 cr cash, ₹239 cr current investments); the company counts ₹570 cr of "cash and cash management" (and ₹687 cr at Jun-2026, before paying the ₹12 dividend, ~₹200 cr). **The balance sheet changed with Ascent.** Goodwill and acquired intangibles are now ₹1,640 cr (₹725 cr of goodwill from Ascent), almost all of the ₹1,673 cr net worth, and other liabilities jumped to ₹1,041 cr because they include **₹619 cr owed for the remaining 49% of Ascent** (a deferred and contingent liability, re-measured through equity) and ₹21 cr of stamp duty collected for the states. We deduct these **₹640 cr** from net cash in the EV/EBITDA and DCF cross-checks. Receivables rose to ₹269 cr (76 days, from 64), the year Ascent was added.' },
    { pair: [
      { type: 'column', title: 'Cash and investments: ₹451 cr at Mar-2026', unit: 'Cash, bank balances and investments (₹ crore), Screener', x: 'A.labels', from: 'FY22', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }, { name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'Goodwill, intangibles and the Ascent liability, Mar-2026', unit: '₹ crore', x: ['Goodwill (incl. ₹725 cr from Ascent)', 'Other intangibles', 'Liability for the remaining 49%', 'Stamp duty held for states', 'Deducted by us from net cash'], series: [{ name: '₹ cr', values: [1327.2, 313.1, 619.0, 21.3, 640.2], fmt: 'num' }], labels: 'all', highlight: 'Deducted by us from net cash', source: 'AR FY26 consolidated balance sheet and note 21A' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Borrowings (Screener)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Investments', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank balances', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Net cash (Screener basis)', '585', '396'],
      ['Ascent liability and stamp duty (deducted by us)', '–', '640'],
      ['Net cash after deduction (our arithmetic)', '585', '−244'],
      ['Contingent liabilities not provided', '–', '~35'],
    ], source: 'Screener.in; AR FY26 notes 21A and 33B (customer claims Rs5.8 cr, income tax Rs20.5 cr, GST Rs0.2 cr, others Rs8.1 cr); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the private-equity promoter is selling down; domestic funds are buying',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter down from 39% to 23% by Jun-2026 (13% for GA after Aug-2026)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'NSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Named holders above 5%', unit: '% of shares', x: ['General Atlantic (Mar-2026)', 'General Atlantic (after 20-Aug-2026 block)', 'Kotak Mahindra Bank (Mar-2026)'], series: [{ name: 'Share', values: [21.93, 13.14, 7.68], fmt: 'pct' }], labels: 'all', highlight: 'General Atlantic (after 20-Aug-2026 block)', source: 'AR FY26 note 17; Business Today 20-Aug-2026' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (Screener: net of exceptional items)' }, { key: 'interest', name: 'Finance cost', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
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
