// Leela Palaces report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: 'Net debt of ₹1,332 cr at Jun-2026, 1.6x EBITDA: comfortable, but ₹646 cr already sits in ventures that do not earn yet',
  blocks: [
    { p: 'The IPO cut net debt from ₹2,568 cr (Mar-2025, 3.7x EBITDA) to ₹228 cr in Jun-2025 (0.3x). The money then went into the Dubai hotel, the Mumbai BKC land, Coorg and hotel upgrades, so net debt was back at **₹1,271 cr at Mar-2026** and **₹1,332 cr at Jun-2026** (1.6x EBITDA), before ₹254 cr of lease liabilities. Loans cost about 8.25%. Management is comfortable with an average of 2.5x; CRISIL rates the debt AA/Stable and expects it to stay below 2.5x. Two items need care. **The ₹646 cr of "investments" on the balance sheet is not spare cash:** it is the cost of Leela\'s shares in Dubai (25%, ₹444 cr), Mumbai BKC (50%, ₹188 cr) and Srinagar (50%, ₹14 cr). **Dubai has its own debt:** the Dubai company owed ₹3,425 cr of current financial liabilities at Mar-2026; a quarter of that (~₹856 cr) is Leela\'s share in an economic sense but is not in its net debt and, according to the notes, not guaranteed by it.' },
    { pair: [
      { type: 'column', title: 'Net debt fell with the IPO, then rebuilt', unit: 'Net debt excluding leases (₹ crore)', x: ['Mar-25', 'Jun-25', 'Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: [2568, 228, 401, 750, 1271, 1332], fmt: 'num' }], labels: 'all', highlight: 'Jun-26', source: 'Company decks; Dec-25 is the middle of the cash range given on the Q3FY26 call' },
      { type: 'hbar', title: 'The ventures: ₹646 cr at cost, mostly Dubai', unit: 'Carrying value at Mar-2026 (₹ crore)', x: ['Sofitel Dubai The Palm (25%)', 'Mumbai BKC hotel (50%)', 'Srinagar hotel (50%)'], series: [{ name: 'Book value', values: [444, 188, 14], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 43 (pp.482-486)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}'],
      ['Loans and bonds', '3,909', '1,557'],
      ['Lease liabilities', '233', '254'],
      ['Cash and bank', '1,341', '286'],
      { hl: true, cells: ['**Net debt, excluding leases**', '**2,568**', '**1,271**'] },
      ['Joint ventures and associate (at cost, equity method)', '14', '646'],
      ['Net fixed assets incl. goodwill (₹467 cr) and leased land', '{{A.fixedAssets.2|num}}', '{{A.fixedAssets.3|num}}'],
      ['Capital work in progress', '{{A.cwip.2|num}}', '{{A.cwip.3|num}}'],
      ['Disputed claims not provided for (contingent)', '494', '554'],
    ], source: 'Screener.in; AR FY26 notes 36, 37, 43; Q4FY26 deck' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Brookfield 75.91%, with 55.91% of the company pledged in June 2026 for a loan taken by Brookfield\'s fund, not by Leela',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds hold more than a year ago; foreign funds hold less', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Nearly three-quarters of the promoter stake is pledged', unit: '% of the company, Jun-2026', x: ['Promoter, pledged', 'Promoter, no direct pledge', 'Public'], series: [{ name: 'Share', values: [55.91, 20.0, 24.09], fmt: 'pct' }], labels: 'all', highlight: 'Promoter, pledged', source: 'Promoters\' disclosure to BSE, 1-Jul-2026' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY23–FY29E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (forecasts: less joint-venture losses)' }, { key: 'interest', name: 'Finance costs', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹, year-end shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex (own hotels; excl. Coorg purchase and joint ventures)' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after joint-venture losses)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'interest', name: 'Finance costs' }, { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
