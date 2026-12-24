// Motilal Oswal Financial Services report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A ₹46,500 cr balance sheet: ₹16,300 cr of loans and ₹12,200 cr of investments, funded by ₹21,800 cr of borrowings and ₹14,400 cr of equity',
  blocks: [
    { p: 'MOFSL\'s balance sheet holds three things. **Client lending**: loans of ₹16,251 cr at Jun-2026 (deck p.46): the group\'s margin-funding (MTF) book of ~₹7,800 cr (+55% YoY), loans against shares in wealth management (₹7,388 cr segment loan book) and Motilal Oswal Home Finance\'s ₹6,164 cr of home loans (AUM). **Investments** of ₹12,205 cr, of which the treasury book is ₹10,482 cr at market (cost ₹8,616 cr). **Cash and bank balances** of ₹11,326 cr, much of it clients\' money and margins held for the broking business (trade and other payables ₹5,282 cr sit on the other side). Borrowings were ₹21,794 cr (₹21,255 cr at Mar-2026) and net worth ₹14,429 cr (₹12,888 cr at Mar-2026). CRISIL raised the long-term rating to AA+ (Stable) in Q1FY27.' },
    { pair: [
      { type: 'column', title: 'Borrowings rise with the lending books', unit: 'Borrowings (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net worth: 2.9x since Mar-2021', unit: 'Net worth (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-26', 'Jun-26'], rows: [
      ['Net worth', '12,888', '14,429'],
      ['Borrowings', '21,255', '21,794'],
      ['Trade and other payables (incl. client money)', '5,577', '5,282'],
      ['Loans (margin funding, loans against shares, home loans)', '13,744', '16,251'],
      ['Investments (incl. treasury book)', '10,299', '12,205'],
      ['of which treasury book at market', '8,797', '10,482'],
      ['Cash, cash equivalents and bank balances', '13,483', '11,326'],
      ['Trade and other receivables', '4,070', '4,668'],
    ], source: 'Q1FY27 deck p.46 (consolidated balance sheet, Jun-26 and Mar-26); treasury book from the Q4FY26 deck p.14 and Q1FY27 deck p.45' } },
    { callout: '**How the model treats the lending books.** Our engine is built for operating companies: margin-funding and home loans sit in "working capital" and borrowings are the balancing item, shown as negative treasury ({{F.treasury.0|num}} cr at Mar-27E). Finance cost is set directly (₹1,750 / 2,050 / 2,350 cr for FY27-29E). Profit is unaffected; the DCF cross-check is distorted (valuation chapter). The sum of the parts values the treasury book from the company\'s own figure, not from the engine.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founders\' group holds 67%, foreign and Indian institutions ~7% each',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters hold two-thirds; slowly falling', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Who owns MOFSL, Jun-2026', unit: '% of shares', x: ['Promoters and promoter group', 'Public (incl. employees)', 'Foreign institutions', 'Indian institutions'], series: [{ name: 'Share', values: [67.2, 19.15, 6.86, 6.78], fmt: 'pct' }], labels: 'all', highlight: 'Promoters and promoter group', source: 'Screener.in shareholding pattern (Jun-2026)' },
    ] },
  ],
};

const IN = "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]";
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated, Screener basis: revenue includes lending interest and treasury gains)', rows: [
      { key: 'sales', name: 'Revenue (Screener basis)', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before finance cost)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 800 } }, { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } }, { key: 'interest', name: 'Finance cost', fn: IN }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true }, { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (after loan growth)' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue (Screener basis)', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
