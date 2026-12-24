// Star Health report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & float', kicker: 'Balance sheet', title: 'A ₹24,000 cr balance sheet: ₹21,000 cr of investments, two-thirds of it policyholders\' money (the float)',
  blocks: [
    { p: 'A health insurer collects premiums up front and pays claims over the following months, so it always holds money that belongs, in effect, to policyholders: the **float** (unearned premium and claims reserves). Star Health invests it, with its own equity, in mostly government and high-grade bonds. On IGAAP (Screener), investments were ₹{{A.investments.11|num}} cr at Mar-2026 and "other liabilities", mostly these reserves, ₹{{A.otherLiab.11|num}} cr. The company\'s Ind AS figure for total investment assets is ₹21,007 cr (FY26 deck p.19): ₹17,124 cr fixed income and ₹3,883 cr equities and others (18%). Against that, shareholders\' net worth was ₹7,575 cr on IGAAP and ₹9,578 cr on Ind AS (the difference is mainly deferred acquisition cost). Borrowings of ₹{{A.borrowings.11|num}} cr are subordinated debt counted as regulatory capital.' },
    { pair: [
      { type: 'column', title: 'Investments grew 3.3x since FY20 with the premium base', unit: 'Investments (₹ crore), IGAAP (Screener)', x: 'A.labels', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', from: 'FY20', source: 'Screener.in (standalone, IGAAP)' },
      { type: 'column', title: 'Investment income: the equity book now swings profit', unit: 'Ind AS investment income (₹ crore); MTM = mark-to-market gain or loss', x: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Interest, dividends, realised', values: [1084, 1275, 1217, 294, 348], fmt: 'num' }, { name: 'MTM', values: [87, -15, -127, 292, 296], fmt: 'num' }], labels: 'all', source: 'FY26 deck p.5; Q1FY27 deck p.9 (Q1 interest etc. = total less MTM)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Net worth, IGAAP (Screener)', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}', '–'],
      ['Net worth, Ind AS (company)', '8,667', '9,578', '10,144'],
      ['Total investment assets, Ind AS (company)', '18,296', '21,007', '21,893'],
      ['Borrowings (subordinated debt; Screener)', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}', '–'],
      ['Other liabilities, mostly technical reserves (Screener)', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}', '–'],
      ['Solvency ratio (x), minimum 1.5x', '2.21', '2.05', '–'],
    ], source: 'Screener.in (IGAAP); FY26 and Q1FY27 investor presentations (Ind AS); AR FY26 Annexure II(b) (solvency)' } },
    { callout: '**How the model treats it.** Our insurer engine grows investment assets as float (0.635x insurance revenue, the Mar-2026 ratio) plus net worth, and earns a total return on the average book: 8.6% in FY27E (Q1\'s actual ₹644 cr, including ₹296 cr of mark-to-market gains, then ~7.5%), 8% after, the level the company uses for its normalised profit. Each percentage point of yield on the ~₹26,400 cr average FY28E book is worth ~₹195 cr of profit after tax, about 11% of our FY28E profit: the single biggest swing factor in the forecasts.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 58% (WestBridge ~40%, the Jhunjhunwala family ~17%); Indian institutions 19%, foreign investors 16%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors halved their stake since 2023; Indian funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders, Jun-2026', unit: '% of shares', x: ['Promoter group', 'Indian institutions', 'Foreign portfolio investors', 'Public and others'], series: [{ name: 'Share', values: [58.01, 19.41, 16.04, 6.55], fmt: 'pct' }], labels: 'all', highlight: 'Promoter group', source: 'BSE shareholding pattern via Screener.in (Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Two notes before the tables. (1) The insurance table uses the company\'s Ind AS figures for FY25-FY26 (restated, audited) and our Ind AS forecasts; FY22-FY24 show only what was disclosed. (2) In the P&L table, profit, PBT and EPS for FY25-FY26 are Ind AS (our patch of Screener\'s IGAAP figures, explained in the notes); revenue, expenses and earlier years are IGAAP as Screener reports them.' },
    { statement: { title: 'Insurance P&L and key ratios, FY22–FY29E (Ind AS from FY25)', rows: [
      { key: 'gwp', name: 'Gross written premium, 1/n (₹ cr)', src: 'kpi.gwp', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'nep', name: 'Insurance revenue (₹ cr)', src: 'kpi.nep' },
      { key: 'lossRatio', name: 'Claims ÷ insurance revenue %', src: 'kpi.lossRatio', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true },
      { key: 'expenseRatio', name: 'Expense ratio % (incl. insurance finance cost)', src: 'kpi.expenseRatio', fmt: 'pct', inverse: true },
      { key: 'combinedRatio', name: 'Combined ratio %', src: 'kpi.combinedRatio', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true, hl: true },
      { key: 'uwResult', name: 'Underwriting result (₹ cr)', src: 'kpi.uwResult' },
      { key: 'investmentIncome', name: 'Investment income (₹ cr)', src: 'kpi.investmentIncome', flag: { type: 'pct', th: 20 } },
      { key: 'aum', name: 'Investment assets (₹ cr)', src: 'kpi.aum' },
      { key: 'pat', name: 'Net profit, Ind AS (₹ cr)', src: 'kpi.pat', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'patIgaap', name: 'Net profit, IGAAP (₹ cr)', src: 'kpi.patIgaap' },
      { key: 'eps', name: 'EPS, Ind AS (₹)', src: 'kpi.eps', fmt: 'n2' },
      { key: 'roe', name: 'ROE, Ind AS %', src: 'kpi.roe', fmt: 'pct' },
      { key: 'solvency', name: 'Solvency (x)', src: 'kpi.solvency', fmt: 'n2' },
    ] } },
    { statement: { title: 'Profit & loss as reported by Screener, FY22–FY29E (IGAAP; FY25-FY26 profit lines Ind AS)', rows: [
      { key: 'sales', name: 'Revenue (Screener: premium earned + investment income)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener; Q1FY26 and Q1FY27 Ind AS, Q2-Q4FY26 IGAAP as first reported)', rows: [
      { key: 'sales', name: 'Revenue (Screener)', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
