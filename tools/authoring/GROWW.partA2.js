// Groww report, Part A (2): balance sheet (clients' money vs own funds, the MTF and credit books), ownership base, statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'An ₹18,500 cr balance sheet: ₹8,057 cr of it is owed to clients; own funds go into the MTF and credit books',
  blocks: [
    { p: 'A broker\'s balance sheet looks richer than it is. Clients\' money sits in Groww\'s bank accounts and with the exchanges and is owed back to them: at Mar-2026 the company reported **₹7,173 cr of bank balances and ₹1,166 cr of cash against ₹8,057 cr of trade payables to clients** (AR FY26 notes 9 and 22). The company\'s own money is in **investments** (₹2,638 cr) and in **loans** (₹4,247 cr net of ₹63 cr of impairment allowance): the MTF book (₹2,814 cr), unsecured personal loans (₹1,293 cr) and loans against securities (₹203 cr). Borrowings were only ₹224 cr. We treat clients\' cash and payables as offsetting (our model deducts the ₹8,057 cr from treasury), the books as operating capital, and value the company on its earnings.' },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet at Mar-2026, summary (₹ crore)', head: ['', 'Mar-2026'], rows: [
      ['Bank balances (mostly clients\' money and margin with exchanges)', '7,173'],
      ['Cash and cash equivalents', '1,166'],
      ['Investments', '2,638'],
      ['Loans: MTF ₹2,814 cr, personal loans ₹1,293 cr, LAS ₹203 cr, less ₹63 cr allowance', '4,247'],
      ['Goodwill (₹920 cr of it from Fisdom)', '1,239'],
      ['Other assets (balancing to Screener\'s total)', '2,049'],
      { hl: true, cells: ['**Total assets**', '**18,511**'] },
      ['Trade payables to clients', '8,057'],
      ['Borrowings', '224'],
      ['Other liabilities and provisions (balancing)', '578'],
      { hl: true, cells: ['**Net worth**', '**9,651**'] },
    ], source: 'AR FY26 consolidated notes 9, 15, 19-24 (pp.232-261); total assets from Screener.in. Jun-2026 balance sheet not published in the period read' } },
    { pair: [
      { type: 'column', title: 'The MTF book: 6x in 15 months', unit: 'MTF book at period end (₹ crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'MTF book', values: [602, 1036, 2814, 3775], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 9; Q1FY27 shareholders\' letter' },
      { type: 'column', title: 'Clients\' money is the biggest liability', unit: 'Mar-2026 (₹ crore)', x: ['Client payables', 'Net worth', 'Borrowings'], series: [{ name: '₹ crore', values: [8057, 9651, 224], fmt: 'num' }], labels: 'all', source: 'AR FY26' },
    ] },
    { callout: '**How risky are the books?** The MTF book is secured by the shares bought, with exchange-set margins; the personal-loan book (₹1,293 cr) is unsecured and carries the credit risk: FY26 impairment was ₹140 cr. Bank balances of ₹12.65 cr are under lien or attachment "pursuant to orders issued by the relevant authorities" (AR note 28A, p.261). Bank guarantees of ~₹800 cr are given to exchanges. A deferred-tax asset of ₹445 cr is not recognised (note 35): if allowed, it would be upside, not in our numbers.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Founders hold 27%; the venture funds still owned most of the rest at Mar-2026 and began selling in May',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions up, "public" (incl. VC funds) down after the lock-in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (Dec-2025 to Jun-2026)' },
      { type: 'hbar', title: 'Largest outside holders, Mar-2026', unit: '% of shares', x: ['Peak XV', 'Ribbit Capital (two funds)', 'Y Combinator', 'Internet Fund', 'Mutual funds (all)', 'Viggo', 'Iconiq', 'Sequoia'], series: [{ name: 'Share', values: [16.88, 12.36, 10.08, 5.08, 5.25, 2.15, 1.65, 1.57], fmt: 'pct' }], labels: 'all', source: 'AR FY26 p.98 (31-Mar-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY22–FY29E (consolidated; revenue = broking + MTF + float + credit + other fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (incl. interest on the MTF and credit books)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax (after finance cost and exceptional items)' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'netWorth', name: 'Net worth' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
