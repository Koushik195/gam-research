// CRISIL report, Part A (2): balance sheet, ownership base, annotated statements.
const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No bank debt and ~₹1,350 cr of cash and debt funds; the item to know is ₹780 cr of disputed income-tax demands',
  blocks: [
    { p: 'Crisil has no bank borrowings; the ₹297 cr Screener shows as borrowings at Dec-2025 are lease liabilities on offices. The company reports **₹1,347 cr of cash and treasury** at Dec-2025 (₹1,370 cr a year earlier, before the ₹294 cr PriceMetrix purchase), held in bank deposits and debt mutual funds. **Goodwill is ₹681 cr** (₹425 cr at Dec-2024): ₹534 cr sits in Coalition Greenwich (Greenwich Associates, PriceMetrix), ₹106 cr in Integral IQ and ₹41 cr in Intelligence (AR note 5); it is tested for impairment each year and none has been booked. **Disputed direct-tax demands are ₹780 cr** (₹650 cr at Dec-2024), mostly income-tax assessments disallowing expenses; management and its advisers expect to win (AR note 38). That is 26% of net worth and about ₹107 a share: not provided for, and the largest number on the balance sheet that the market does not see. At Jun-2026 (half-year balance sheet, for reference only) investments were ₹1,000 cr, cash ₹426 cr, lease liabilities ₹335 cr and receivables ₹992 cr (₹687 cr at Dec-2025, as Coalition Greenwich bills its annual renewals in the first quarter).' },
    { pair: [
      { type: 'column', title: 'Cash and investments: up with profit, down with acquisitions', unit: 'Cash, deposits and investments (₹ crore), Screener', x: 'A.labels', from: 'CY18', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Fixed assets: acquired intangibles and leased offices', unit: '₹ crore, Screener (incl. goodwill and right-of-use assets)', x: 'A.labels', from: 'CY18', series: [{ name: 'Net block', ref: 'A.fixedAssets', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Dec-24', 'Dec-25'], rows: [
      ['Net worth', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Lease liabilities (Screener "borrowings")', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and treasury (company)', '1,370', '1,347'],
      ['Goodwill', '425', '681'],
      ['Trade receivables (gross)', '–', '698'],
      ['Disputed direct taxes (contingent)', '650', '780'],
      ['Disputed indirect taxes and bank guarantees (contingent)', '17', '22'],
      ['Capital commitments', '5.9', '9.0'],
    ], source: 'Screener.in; AR 2025 notes 5, 38 and MD&A (consolidated); GAM Research' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: S&P Global 66.6%; Rekha Jhunjhunwala 5.2%; institutions ~19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Outside S&P (66.6% throughout): foreign funds sold, the public bought', unit: '% of shares', x: 'SH.periods', min: 4, max: 16, series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern via Screener.in (to Jun-2026)' },
      { type: 'hbar', title: 'Largest holders, Dec-2025', unit: '% of shares', x: ['S&P Global group', 'Rekha Jhunjhunwala', 'GIC Re', 'SBI MF', 'LIC', 'Vanguard', 'Pari Washington', 'Brown Capital', 'Kotak MF'], series: [{ name: 'Stake', values: [66.64, 5.19, 3.01, 2.38, 1.36, 1.22, 1.19, 1.14, 1.10], fmt: 'pct' }], labels: 'all', source: 'AR 2025 (shareholding at 31-Dec-2025)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, CY18–CY28E (consolidated)', rows: [
      { key: 'sales', name: 'Revenue from operations', flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA (before other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation and amortisation' },
      { key: 'otherIncome', name: 'Other income (treasury)', flag: { type: 'pct', th: 40 } }, { key: 'interest', name: 'Finance cost (leases)', fn: "i < g('fin.nActual') ? g('A.interest')[i] : g('F.interest')[i - g('fin.nActual')]" }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true }, { key: 'eps', name: 'EPS (₹)', fmt: 'n2' }, { key: 'dps', name: 'Dividend per share (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, Screener basis)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { balance, ownershipBase, statements };
