// MCX report, Part A (2): balance sheet (own cash vs client money), ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Most of the ₹6,800 cr of cash and investments is members\' money; MCX\'s own net cash is ~₹2,480 cr',
  blocks: [
    { p: 'An exchange\'s balance sheet looks richer than it is. Members (brokers) deposit margins with MCX\'s clearing corporation (MCXCCL), MCX collects stamp duty and GST for the government before paying them over, and SEBI requires a **Core Settlement Guarantee Fund (Core SGF)** to cover a member\'s default. All of this sits in cash and investments but is not shareholders\' money. At Mar-2026 Screener shows ₹2,537 cr of cash and ₹2,949 cr of investments; the company also held ₹1,298 cr of bank deposits over 12 months in other financial assets. Against these sat **₹4,242 cr owed to members, the Core SGF and the government**, much more than a year earlier, as trading margins rose from ₹1,055 cr to ₹2,301 cr. We value only the remainder, ~₹2,480 cr, and earn interest only on it in our forecasts; the interest MCXCCL earns on members\' margins (₹155 cr in FY26) is revenue from operations, which we forecast with the fee business.' },
    { exhibit: { type: 'table', title: 'From reported cash to MCX\'s own net cash, Mar-2026 (₹ crore)', head: ['', '₹ crore'], rows: [
      ['Cash and bank balances (Screener)', '2,537'],
      ['Investments (Screener)', '2,949'],
      ['Bank deposits over 12 months, in other financial assets (note 5)', '+1,298'],
      ['Investment in the associate (not cash)', '−60'],
      ['Trading margins from members (note 20)', '−2,301'],
      ['Core Settlement Guarantee Fund (note 16)', '−1,367'],
      ['Statutory remittances collected (stamp duty, GST; note 21)', '−408'],
      ['Members\' and settlement bankers\' deposits (notes 17, 20)', '−130'],
      ['Investor Service Fund and Investor Protection Fund payable (note 21)', '−35'],
      { hl: true, cells: ['**MCX\'s own net cash (GAM)**', '**~2,482 (₹97 a share)**'] },
      ['Cross-check: equity ₹2,848 cr less fixed assets and CWIP ₹448 cr', '~2,400'],
    ], source: 'AR FY26 consolidated balance sheet and notes 5, 16, 17, 20, 21 (PDF pp.150, 164-165); Screener.in; GAM arithmetic' } },
    { pair: [
      { type: 'column', title: 'Members\' trading margins more than doubled in FY26', unit: '₹ crore, at 31 March', x: ['Mar-25', 'Mar-26'], series: [{ name: 'Trading margins', values: [1055, 2301], fmt: 'num' }, { name: 'Core SGF', values: [930, 1367], fmt: 'num' }], labels: 'all', source: 'AR FY26 notes 16, 20 (PDF pp.164-165)' },
      { type: 'column', title: 'Reported cash and investments', unit: 'Cash + investments (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }, { name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { callout: '**Contingent liabilities** at Mar-2026: disputed income tax ₹143.3 cr, GST ₹13.4 cr and "legal & regulatory matters" ₹45.8 cr (₹0.1 cr a year earlier); the company does not break the last item down in the note we read (AR FY26 standalone note 31). Together ~₹200 cr, 7% of equity.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'No promoter: Indian institutions 51%, foreign investors 30%, Kotak Mahindra Bank the largest single holder at 15%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors up, Indian institutions down in 2026', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders by category, Jun-2026', unit: '% of shares', x: ['Mutual funds', 'Foreign portfolio investors', 'Banks (Kotak Mahindra Bank)', 'Individuals', 'Other institutions and bodies'], series: [{ name: 'Share', values: [30.07, 29.84, 15.0, 15.83, 9.26], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 deck p.22' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = transaction fees + other operating revenue)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 500 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (interest on own funds)', flag: { type: 'pct', th: 40 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, split-adjusted)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (incl. client money until FY26)' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
