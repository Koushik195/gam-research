// ICICI Lombard report, Part A (2): balance sheet and float, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & float', kicker: 'Balance sheet', title: 'A ₹76,000 cr balance sheet: ₹58,000 cr of investments, 3.5x the shareholders\' money; the rest is the float',
  blocks: [
    { p: 'A general insurer collects premium up front and pays claims over months or, in motor third-party injury cases, years. Until then it holds the money: the **float** (unearned premium and claims reserves). ICICI Lombard invests it with its own equity: the investment book was ₹58,421 cr at Mar-2026 and ₹60,579 cr at Jun-2026, 3.6x net worth (q1deck p.17). Mix at cost, Jun-2026: corporate bonds 36.3%, government securities 35.7%, equities including ETFs 18.0%, mutual funds, InvITs, REITs and AT1 bonds 5.6%; 88.9% of debt is sovereign or AAA. On Screener\'s balance sheet investments were ₹{{A.investments.11|num}} cr and "other liabilities", mostly claims outstanding and unearned premium, ₹{{A.otherLiab.11|num}} cr at Mar-2026. There are no borrowings (the last ₹35 cr of subordinated debt was repaid in FY25).' },
    { pair: [
      { type: 'column', title: 'Investments up 2.2x since FY20', unit: 'Investments (₹ crore), Screener', x: 'A.labels', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', from: 'FY20', source: 'Screener.in (standalone, IGAAP)' },
      { type: 'column', title: 'Unrealised gains swing with the equity market', unit: 'Unrealised gain / (loss) on the investment book (₹ crore), outside profit and net worth', x: ['Mar-26', 'Jun-26'], series: [{ name: 'Equity', values: [-774, -84], fmt: 'num' }, { name: 'Other', values: [-234, 705], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck p.18; Q1FY27 deck p.17 (Jun-26 other = MF/InvIT/REIT/AT1 ₹118 cr + non-equity ₹587 cr)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Net worth (company: share capital + reserves)', '14,303', '16,847', '16,989'],
      ['Investment book (company)', '53,508', '58,421', '60,579'],
      ['Investment leverage (book ÷ net worth, x)', '3.74', '3.48', '3.57'],
      ['Borrowings (Screener)', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}', '–'],
      ['Other liabilities, mostly technical reserves (Screener)', '{{A.otherLiab.10|num}}', '{{A.otherLiab.11|num}}', '–'],
      ['Solvency ratio (x), minimum 1.5x', '2.69', '2.67', '2.71'],
    ], source: 'Q4FY26 and Q1FY27 investor presentations; MOSL 15-Jul-2026 (net worth); Screener.in. Jun-26 net worth = BVPS ₹340.46 × 49.9 cr shares (GAM arithmetic)' } },
    { callout: '**How the model treats it.** Our insurer engine grows the investment book as float (1.78x net written premium, the Mar-2026 ratio) plus net worth, and earns a total return (interest, dividends and realised gains) on the average book: 8.2% in FY27E (Q1 earned 7.9% annualised as realised gains halved), 8.3% after. Each 0.5 point of yield on the ~₹69,600 cr average FY28E book is ~₹260 cr of profit after tax, about 8% of our FY28E profit; each point of combined ratio is ~₹215 cr after tax (~7%).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: ICICI Bank 51.2%; Indian institutions 20.6% and rising, foreign investors 21.5% and falling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds have replaced foreign ones', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Holders, Jun-2026', unit: '% of shares', x: ['ICICI Bank (promoter)', 'Foreign portfolio investors', 'Indian institutions', 'Public and others'], series: [{ name: 'Share', values: [51.22, 21.45, 20.64, 6.67], fmt: 'pct' }], labels: 'all', highlight: 'ICICI Bank (promoter)', source: 'BSE shareholding pattern via Screener.in (Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'All figures are Indian GAAP (standalone), the basis the company still reports on. The insurance table uses the company\'s and MOSL\'s published history (FY20-FY26) and our forecasts; the P&L tables are Screener\'s, with the tax and payout rows realigned (statement notes).' },
    { statement: { title: 'Insurance P&L and key ratios, FY20–FY29E', rows: [
      { key: 'gwp', name: 'Gross written premium (₹ cr)', src: 'kpi.gwp', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'nwp', name: 'Net written premium (₹ cr)', src: 'kpi.nwp' },
      { key: 'nep', name: 'Net earned premium (₹ cr)', src: 'kpi.nep' },
      { key: 'lossRatio', name: 'Claims ÷ NEP %', src: 'kpi.lossRatio', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true },
      { key: 'expenseRatio', name: 'Commission + opex ÷ NWP %', src: 'kpi.expenseRatio', fmt: 'pct', inverse: true },
      { key: 'combinedRatio', name: 'Combined ratio %', src: 'kpi.combinedRatio', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true, hl: true },
      { key: 'uwResult', name: 'Underwriting result (₹ cr)', src: 'kpi.uwResult' },
      { key: 'investmentIncome', name: 'Investment income (₹ cr)', src: 'kpi.investmentIncome', flag: { type: 'pct', th: 20 } },
      { key: 'aum', name: 'Investment book (₹ cr)', src: 'kpi.aum' },
      { key: 'pat', name: 'Net profit (₹ cr)', src: 'kpi.pat', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'eps', name: 'EPS (₹)', src: 'kpi.eps', fmt: 'n2' },
      { key: 'roe', name: 'ROE %', src: 'kpi.roe', fmt: 'pct' },
      { key: 'solvency', name: 'Solvency (x)', src: 'kpi.solvency', fmt: 'n2' },
    ] } },
    { statement: { title: 'Profit & loss as reported by Screener, FY22–FY29E', rows: [
      { key: 'sales', name: 'Revenue (Screener: premium earned + policyholders\' investment income)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener, IGAAP)', rows: [
      { key: 'sales', name: 'Revenue (Screener)', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'pbt', name: 'Profit before tax' }, { key: 'pat', name: 'Net profit', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
