// Travel Food Services report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ₹836 cr of cash and funds at Mar-2026 (₹970 cr at Jun-2026); the only "borrowings" are ₹245 cr of leases',
  blocks: [
    { p: 'TFS has no bank debt. What Screener shows as borrowings (₹245 cr at Mar-2026) are lease liabilities: the present value of minimum guarantees owed to airport operators. 60% of the undiscounted lease payments fall due within a year, because concessions are short. Cash and mutual funds were **₹835.6 cr at Mar-2026** and **₹969.8 cr at Jun-2026**, plus ₹87.8 cr of deposits with financial institutions and banks held in other assets. Screener\'s "investments" (₹1,123 cr) mix the mutual funds (₹776 cr) with the joint ventures and associates at book (₹346.8 cr). Two items need care. **₹247 cr of the ₹347 cr venture book is MALS**, the Mumbai lounge company that stopped operating in May 2024 and now holds cash. **₹143.9 cr is owed by SSP Malaysia** (loan ₹92.7 cr, interest ₹27.0 cr, fees ₹24.1 cr), an associate controlled by SSP with a negative net worth; the loan is due in January 2028.' },
    { pair: [
      { type: 'column', title: 'Cash and mutual funds keep building', unit: 'Cash, bank balances and mutual funds (₹ crore), company figures', x: ['Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Cash', values: [680, 749, 793, 836, 970], fmt: 'num' }], labels: 'all', highlight: 'Jun-26', source: 'Quarterly decks Q1FY26-Q1FY27' },
      { type: 'hbar', title: 'Ventures at book: mostly a cash shell and Semolina', unit: 'Carrying value at Mar-2026 (₹ crore)', x: ['MALS (44.4%, Mumbai lounges, closed)', 'Semolina Kitchens (24.99%)', 'SSP TFS Hong Kong (49%)', 'GMR Hospitality (30%)'], series: [{ name: 'Book value', values: [247.0, 79.5, 11.7, 8.6], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 37 (pp.259-264)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth incl. minorities', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Lease liabilities (Screener "borrowings")', '333', '245'],
      ['Bank borrowings', '0', '0'],
      ['Cash, bank and mutual funds', '–', '836'],
      ['Joint ventures and associates (equity method)', '279', '347'],
      ['Loan and receivables from SSP Malaysia', '–', '144'],
      ['Trade receivables', '{{A.receivables.2|num}}', '{{A.receivables.3|num}}'],
      ['Bank guarantees to airport operators (contingent)', '–', '266'],
      ['Provisions for disputed Goa rent and GST', '20', '77'],
    ], source: 'Screener.in; AR FY26 notes 37, 43 and provisions (p.252), contingent liabilities (p.269); Q4FY26 deck' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: SSP 50.01%, the Kapur family trust 36.18%, a free float of under 14%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds hold ~10%; foreign funds have sold down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Two promoters own 86%', unit: '% of shares, Mar-2026', x: ['SSP Group (UK)', 'Kapur Family Trust', 'Mutual funds', 'Insurers', 'Foreign investors', 'Individuals and others'], series: [{ name: 'Share', values: [50.01, 36.18, 7.24, 2.12, 1.55, 2.9], fmt: 'pct' }], labels: 'all', highlight: 'SSP Group (UK)', source: 'AR FY26 p.98 (individuals and others = remainder)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after Ind AS 116)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation incl. right-of-use assets' },
      { key: 'otherIncome', name: 'Other income incl. share of joint ventures' }, { key: 'interest', name: 'Finance costs (mainly lease interest)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (history: cash capex; forecasts: incl. lease principal)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income incl. joint ventures' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
