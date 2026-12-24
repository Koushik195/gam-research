// Angel One report, Part A (2): balance sheet (clients' money vs own funds, the funding book), ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A ₹22,400 cr balance sheet on ₹6,400 cr of equity: most of the cash is clients\' money; borrowings fund the client book',
  blocks: [
    { p: 'A broker\'s balance sheet looks richer than it is. Clients\' money sits in Angel One\'s bank accounts and fixed deposits (much of it under lien with the exchanges as margin) and is owed back to them: at Mar-2026 the company reported **₹16,561 cr of cash and bank balances against ₹9,170 cr of trade payables** (mostly amounts due to clients). The other big asset is the **client funding book**: money lent to clients to buy shares (the margin trading facility, MTF) and their debit balances, ₹5,449 cr at Mar-2026 and ₹7,153 cr at Jun-2026, secured by the shares bought. It is funded by equity and by **borrowings** (₹7,879 cr at Mar-2026, inflated by the 1-April bank holiday according to the CFO; ₹6,364 cr at Jun-2026). We treat clients\' cash and payables as offsetting, the funding book as operating capital, and value the company on its earnings.' },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet, summary (₹ crore)', head: ['', 'Mar-2026', 'Jun-2026'], rows: [
      ['Cash, cash equivalents and bank balances (mostly clients\' money and margin deposits)', '16,561', '14,043'],
      ['Client funding book (MTF loans and interest-bearing receivables)', '5,449', '7,153'],
      ['Investments', '257', '277'],
      ['Other financial assets and receivables', '933', '333'],
      ['Fixed assets (incl. right-of-use assets)', '515', '512'],
      ['Tax and other non-financial assets', '189', '99'],
      { hl: true, cells: ['**Total assets**', '**23,904**', '**22,416**'] },
      ['Trade payables (mostly due to clients)', '9,170', '9,098'],
      ['Borrowings', '7,879', '6,364'],
      ['Other liabilities and provisions', '706', '536'],
      { hl: true, cells: ['**Net worth (incl. minority interest)**', '**6,149**', '**6,419**'] },
    ], source: 'Q1FY27 deck p.30 (Rs mn, converted); Screener.in shows the same totals' } },
    { pair: [
      { type: 'column', title: 'The client funding book reached a record in Q1FY27', unit: 'Client funding book at period end (₹ crore)', x: ['Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Funding book', values: [3859, 5449, 7153], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck p.31 (Mar-25 Rs38,588 mn); Q1FY27 deck p.30' },
      { type: 'column', title: 'Borrowings track the book', unit: 'Borrowings at period end (₹ crore)', x: ['Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Borrowings', values: [2536, 3383, 7879, 6364], fmt: 'num' }], labels: 'all', source: 'MOSL 16-Jul-2026 p.9 (FY24-26); Q1FY27 deck p.30' },
    ] },
    { callout: '**How risky is the book?** 83% of the exposure is under ₹1 lakh per client, 85% of it is under 30 days old and it is secured by the clients\' shares with exchange-set margins; the company reports negligible delinquency (Q1FY27 deck p.17). The risk is a fast market fall that leaves some loans under-collateralised; Angel One has not had such a loss in the period we reviewed, but its book was a fifth of today\'s size before FY25. Contingent liabilities: not reviewed (annual report FY26 not read in full; see gaps).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Founder Dinesh Thakkar holds 18.4%, the promoter group 28.6%; mutual funds 18.3% and rising',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter share down, Indian institutions up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Largest holders, Jun-2026', unit: '% of shares', x: ['Dinesh Thakkar', 'Nirwan Monetary Services (promoter group)', 'Mukesh Gandhi', 'Nippon India Growth Mid Cap Fund', 'Deepak Thakkar', 'Ashok Thakkar (promoter group)', 'BofA Securities Europe (ODI)', 'Lalit Thakkar'], series: [{ name: 'Share', values: [18.36, 6.64, 5.02, 3.84, 2.86, 2.72, 2.49, 2.44], fmt: 'pct' }], labels: 'all', source: 'Shareholding pattern for the quarter ended 30-Jun-2026 (via Trendlyne)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated; revenue = broking + interest + other fees)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (incl. interest earned on the client book)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' }, { key: 'pbt', name: 'Profit before tax (after finance cost)' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, split-adjusted)', fmt: 'n2' },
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
