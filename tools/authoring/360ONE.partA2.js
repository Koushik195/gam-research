// 360 ONE WAM report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'A ₹11,100 cr loan book funded by ₹15,900 cr of borrowings; ₹3,100 cr of goodwill and intangibles in the equity',
  blocks: [
    { p: '360 ONE\'s balance sheet is two businesses. **The lending arm** (360 ONE Prime, an NBFC) lends to wealth clients, mostly against their listed shares, mutual funds and bonds: loans were ₹11,126 cr at Mar-2026 on the balance sheet (₹12,028 cr in the deck, which includes other credit exposures; ₹12,942 cr at Jun-2026). It is funded by debt securities (₹12,962 cr), other borrowings (₹2,358 cr) and subordinated debt (₹132 cr). **The wealth and asset business** holds investments of ₹8,842 cr (mostly treasury in liquid instruments and seed money in its own funds) and ₹1,482 cr of cash and bank balances. Net worth of ₹9,836 cr includes ₹2,498 cr of goodwill and ₹615 cr of other intangibles (mostly B&K Securities and ET Money), so tangible net worth was ~₹6,700 cr (₹6,882 cr at Jun-2026, deck). Contingent liabilities rose to ₹877 cr (₹445 cr a year earlier), mainly bank guarantees and the disputed tax (governance chapter).' },
    { pair: [
      { type: 'column', title: 'Borrowings rise with the loan book', unit: 'Borrowings (₹ crore), Screener', x: 'A.labels', from: 'FY21', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Lending book: 3.6x in five years', unit: 'Loan book (₹ crore), company deck', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Loans', values: [3620, 4318, 5367, 6430, 8773, 12028, 12942], fmt: 'num' }], labels: 'all', source: 'Company investor presentations (FY21-Q1FY27)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['of which goodwill and other intangibles', '–', '3,113'],
      ['Borrowings (debt securities, loans, sub-debt; Screener)', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Loans to clients (balance sheet)', '–', '11,126'],
      ['Investments', '{{A.investments.5|num}}', '{{A.investments.6|num}}'],
      ['Cash and bank balances', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Contingent liabilities', '445', '877'],
    ], source: 'Screener.in; AR FY26 consolidated balance sheet (p.292) and contingent-liability note; GAM Research. Mar-25 goodwill and loans not shown: the FY26 AR restates them for the B&K and UBS-India deals' } },
    { callout: '**How the model treats the loan book.** Our forecast engine is built for operating companies: the loan book sits in "working capital" (about 2.2x revenue) and borrowings are the balancing item, shown as negative treasury ({{F.treasury.0|num}} cr at Mar-27E). Finance cost is set directly (₹1,480 / 1,750 / 2,050 cr for FY27-29E, rising with the book at ~9-10%). Profit is unaffected; the DCF cross-check is not, because loan growth counts as cash spent (valuation chapter).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: foreign investors 59%, Bain Capital the largest holder at 18%, founders ~6%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors hold most of the company', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Largest holders, Mar-2026', unit: '% of shares', x: ['Bain Capital (BC Asia Inv. X)', 'Capital Group (two funds)', 'Nirmal Jain', 'Norway GPFG', 'Yatin Shah (promoter)', 'Fidelity EM Fund', 'Rimco (Mauritius)'], series: [{ name: 'Share', values: [18.13, 10.92, 3.85, 2.4, 2.39, 1.97, 1.97], fmt: 'pct' }], labels: 'all', highlight: 'Bain Capital (BC Asia Inv. X)', source: 'AR FY26 p.150 (top ten shareholders at 31-Mar-2026)' },
    ] },
  ],
};

const IN = "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]";
const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E (consolidated, gross basis: revenue includes lending interest)', rows: [
      { key: 'sales', name: 'Revenue (gross)', flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before finance cost)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } }, { key: 'interest', name: 'Finance cost (mostly lending book)', fn: IN }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, split- and bonus-adjusted)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations (after loan growth)' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener gross basis)', rows: [
      { key: 'sales', name: 'Revenue (gross)', yoy: true, flag: { type: 'pct', th: 30 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'interest', name: 'Finance cost' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
