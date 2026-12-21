// Authoring source for the REC Ltd initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener
// consolidated: REC + its wholly owned consultancy subsidiary; no minorities). Part B (RECLTD.research.js +
// part2-6, shared RECLTD.ctx.js) adds the research chapters. The PFC merger is kept out of every forecast.
// Usage: node tools/authoring/RECLTD.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RECLTD', 'research');
const SRC = { co: 'REC presentations and annual reports (FY24-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit tripled from FY20 to FY26; the next three years are flat-to-modest because growth and spreads both slowed',
  blocks: [
    { p: 'REC\'s consolidated profit rose from ₹4,972 cr in FY20 to ₹16,308 cr in FY26, and its loan book from ₹3.22 lakh cr to ₹5.84 lakh cr. Three things did it. (1) The Covid-era power-sector packages (the 2020 liquidity scheme for discoms, then the 2022 Late Payment Surcharge Rules) put cheap government-backed lending through REC and PFC. (2) The private thermal projects that went bad in 2016-19 were resolved one by one: Stage 3 fell from 4.84% (FY21) to 0.24% (FY26), and provisions turned into write-backs in FY24. (3) Rates fell in 2020-22 while REC\'s loan yields lagged, so NIM peaked at ~4.5% in FY22. All three have now run their course. FY26 profit grew only 2.7%; loan growth was 3% because states prepaid ₹1.9 lakh cr; and the spread fell from 2.94% to 2.62% (company basis).' },
    { pair: [
      { type: 'column', title: 'Net profit: tripled in six years, then a plateau', unit: 'Net profit (₹ crore), consolidated', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 20-22% for five years, falling to ~16% in our forecast', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Loan book: ₹3.2 lakh cr to ₹5.8 lakh cr, then a stall in FY26', unit: 'Loan book at March (₹ \'000 crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Loan book', ref: 'fin.aum', scale: 0.001, fmt: 'num' }], labels: 'all', source: 'AR FY24 and FY26 five-year tables; GAM estimates' },
      { type: 'line', title: 'Provisions: big in FY21-22, write-backs in FY24, near zero now', unit: 'Impairment ÷ average loan book (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', min: -0.5, max: 1.2, source: SRC.est },
    ] },
    { callout: '**Our view:** REC is a low-cost, low-margin, low-loss lender: it earns ~9.6% on loans, pays ~6.8% for money, spends ~0.2% of loans on running costs and today loses almost nothing to bad debt. A ~2.3-2.5% ROA times ~7x leverage gives a 16-18% ROE. The problem for FY27-28 is not quality but volume and price: loans grow slowly while spreads fall. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} (FY27-29E; FY26 ₹61.93) and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹6.4 lakh crore balance sheet: 91% loans, funded 6x by debt, with ₹1.4 lakh crore borrowed abroad',
  blocks: [
    { p: 'At Mar-2026 REC (consolidated) had ₹6,40,158 cr of assets: ₹5,79,243 cr of net loans, ₹19,961 cr of derivative assets (the hedges on its foreign borrowings), ₹24,556 cr of other financial assets, ₹9,831 cr of investments and ₹1,611 cr of cash and bank balances. They were funded by ₹84,496 cr of equity, ₹5,15,284 cr of borrowings and ₹40,378 cr of other liabilities. Borrowings were 6.1x equity and assets 7.6x, down from 9.8x in FY20 as profit outran the loan book. The derivative line matters: when the rupee falls, the hedges gain in value and the gain goes mostly to "other comprehensive income", not profit, so book value can jump or drop by ₹3,000-6,000 cr a year for reasons that have nothing to do with lending.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-20', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Loan book (company)', '{{fin.aum.5|num}}', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Net worth', '{{A.netWorth.5|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.5|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.5|num}}', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.5|n2}}', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ loan book (%)', '{{fin.equityToAum.5|pct}}', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings carry the book; equity\'s share is rising', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 20, source: SRC.est },
      { type: 'line', title: 'Leverage down from 9.8x to 7.6x assets to equity', unit: 'Total assets ÷ net worth (x)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Assets ÷ equity', ref: 'fin.assetsToEquity', fmt: 'n1' }], labels: 'all', min: 0, max: 11, source: SRC.est },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its book grows, because new loans are an operating outflow; what matters is that equity keeps up. REC pays out 30% and keeps 70%, so book value grows ~12% a year against loan growth of 7-10% in our forecast: leverage keeps falling (to {{fin.assetsToEquity.14|n1}}x assets to equity in FY29E) and CRAR, 23.1% at Jun-2026, stays far above the 15% minimum. REC needs no new equity; if anything it has more capital than its growth can use.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: PFC 52.6%, domestic institutions 17%, foreign funds 16%, ~12 lakh retail holders',
  blocks: [
    { pair: [
      { type: 'column', title: 'PFC has held 52.63% since buying the government\'s stake in 2019', unit: 'Promoter (PFC) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 40, max: 60, lines: [{ v: 50, text: 'Control line: 50%', color: '#b4232a' }], source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign funds sold through 2025-26; domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement (consolidated). Total income = interest income + fees, consultancy revenue and dividends. Operating expenses include depreciation and, as on Screener, foreign-exchange and fair-value losses on the foreign borrowings and investments (₹1,235 cr of FY26\'s ₹2,364 cr; ₹1,210 cr in Q1FY27 alone). Provisions = impairment on financial instruments (negative = write-back). Ratios are on the average loan book (company figure for loans outstanding). The fee split is available only from FY25, so yield, NIM and fee ratios start there. Per-share figures use 263.32 cr shares in every year (the 2016 and 2022 bonus issues are already adjusted in Screener\'s EPS and price history).' },
    { statement: { title: 'Lender P&L and balance sheet, FY20–FY29E', rows: [
      { key: 'aum', name: 'Loan book (year-end)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'feeIncome', name: 'Fees, consultancy revenue and dividends' },
      { key: 'opex', name: 'Operating expenses (incl. FX and fair-value losses, depreciation)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (negative = write-back)', flag: { type: 'pct', th: 100 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 20 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average loan book) %', fmt: 'pct', flag: { type: 'bps', th: 25 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average loan book) %', fmt: 'n2', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (loan book, impairment, interest income), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout, consolidated)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex + FX/fair-value losses + provisions', yoy: true, flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD, SRC };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'RECLTD.research.js')) ? require('./RECLTD.research') : null;
  const report = {
    symbol: 'RECLTD', listing: 'NSE: RECLTD · BSE: 532955', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (government financiers)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
