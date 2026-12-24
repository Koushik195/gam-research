// Nuvama Wealth report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A ₹33,800 cr balance sheet that is mostly clients\' money: ₹15,440 cr of client cash margin, a ₹7,700 cr loan book and ₹11,500 cr of borrowings',
  blocks: [
    { p: 'Nuvama\'s balance sheet is much larger than its equity (₹{{A.netWorth.2|num}} cr at Mar-2026) for two reasons. **Clients\' money:** as a clearing member and broker it holds clients\' cash margins and places them in bank deposits (₹15,440 cr of client cash margin at Mar-2026, AR); this is why Screener\'s cash and bank balances are ₹{{A.cash.2|num}} cr, and it is matched by a liability to clients, not free cash. Bank balances also back ₹4,947 cr of guarantees given to exchanges for margins (₹1,774 cr of deposits pledged). **The loan book:** gross loans of ₹7,682 cr at Mar-2026 (loans against securities ₹6,144 cr, margin trade funding ₹1,413 cr, ESOP funding ₹125 cr; +66% in the year), funded by debt securities (₹10,542 cr) and other borrowings (₹1,002 cr). Nuvama Wealth Finance\'s book was ₹5,537 cr at Jun-2026 (deck). Expected credit loss was ₹22.5 cr at Mar-2026 (AR note 14).' },
    { pair: [
      { type: 'column', title: 'Borrowings rise with the loan book', unit: 'Borrowings (₹ crore), Screener', x: 'A.labels', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Cash and bank: mostly clients\' margin money', unit: 'Cash and bank balances (₹ crore), Screener', x: 'A.labels', series: [{ name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); AR FY26 (client cash margin ₹15,440 cr at Mar-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.1|num}}', '{{A.netWorth.2|num}}'],
      ['Borrowings (debt securities and other; Screener)', '{{A.borrowings.1|num}}', '{{A.borrowings.2|num}}'],
      ['Gross loans to clients (AR note 14)', '4,614', '7,682'],
      ['Cash and bank balances (Screener)', '{{A.cash.1|num}}', '{{A.cash.2|num}}'],
      ['of which clients\' cash margin (AR)', '–', '15,440'],
      ['Investments', '{{A.investments.1|num}}', '{{A.investments.2|num}}'],
      ['Bank guarantees to exchanges (contingent)', '2,800', '4,947'],
    ], source: 'Screener.in; AR FY26 consolidated balance sheet and notes 14 and 43; GAM Research. Mar-25 client cash margin not taken from the FY26 AR' } },
    { callout: '**How the model treats the balance sheet.** Our forecast engine is built for operating companies: the loan book and client balances sit in "working capital" and borrowings are the balancing item. Because cash on Screener includes clients\' margin money, the engine\'s "treasury" (₹{{F.treasury.0|num}} cr at Mar-27E) is not cash the shareholders own, and we set its yield to zero: interest on the loan book and on client margin is inside the company-basis revenue we forecast. Finance cost is set directly (₹{{F.interest.0|num}} / {{F.interest.1|num}} / {{F.interest.2|num}} cr for FY27-29E). Profit is unaffected; the DCF cross-check is not (valuation chapter).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: PAG controls 54%; foreign investors 19%, Indian institutions 8%',
  blocks: [
    { pair: [
      { type: 'line', title: 'PAG has held ~54% since listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders, Jun-2026', unit: '% of shares', x: ['PAG (promoter group)', 'Foreign portfolio investors', 'Indian institutions', 'Public and others'], series: [{ name: 'Share', values: [53.98, 19.0, 8.49, 18.51], fmt: 'pct' }], labels: 'all', highlight: 'PAG (promoter group)', source: 'BSE shareholding pattern via Screener.in (Jun-2026); AR FY26 note 30 (PAGAC Ecstasy 53.26% at Mar-2026)' },
    ] },
  ],
};

const IN = "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]";
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY24–FY29E (consolidated, gross basis: revenue includes interest income)', rows: [
      { key: 'sales', name: 'Revenue (gross)', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before finance cost)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } }, { key: 'interest', name: 'Finance cost (loan book, trading, leases)', fn: IN }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, post-split)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (after loans and client balances)' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener gross basis)', rows: [
      { key: 'sales', name: 'Revenue (gross)', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
