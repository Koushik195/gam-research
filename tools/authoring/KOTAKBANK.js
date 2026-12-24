// Authoring source for the Kotak Mahindra Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's CONSOLIDATED bank rows mapped as in the FEDERALBNK note
// ('AUM' = consolidated advances; fees, treasury and the subsidiaries' income in other income; deposits + borrowings =
// funding). The target is a sum of the parts (KOTAKBANK.ctx.js). Part A (this file): chapters on reported financials.
// Part B: KOTAKBANK.research.js + part2-6. Usage: node tools/authoring/KOTAKBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KOTAKBANK', 'research');
const SRC = { co: 'Annual reports FY25-FY26 (consolidated), Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Group profit grew 16% a year FY22-FY25 (ex one-offs), then stalled in FY26; ROE has fallen from 15% to 11%',
  blocks: [
    { p: 'Consolidated profit rose from ₹12,089 cr in FY22 to ₹19,113 cr in FY25 (excluding the ₹3,013 cr gain on selling 70% of Kotak General) and was flat at ₹19,103 cr in FY26 (excluding ₹185 cr from the Infina stake sale): the bank\'s margin fell from 4.96% to 4.60% after the 2025 repo cuts, the April-2024 RBI restrictions on digital onboarding and new cards (lifted in February 2025) still show in a credit-card book that shrank 1% in the year to Jun-2026, and bank provisions rose from ₹2,942 cr to ₹3,481 cr on unsecured retail and microfinance. ROE fell from ~15% (FY24-FY25 reported) to {{fin.roe.11|pct}} in FY26, also because Kotak holds far more capital than it needs (CET1 22.6% consolidated at Jun-2026). Q1FY27 is better: consolidated profit ₹5,480 cr (+23%), bank profit +26%.' },
    { pair: [
      { type: 'column', title: 'Profit: a flat FY26, ~12-15% growth in our forecast', unit: 'Consolidated net profit (₹ crore); FY25 incl. the Kotak General gain', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE stuck below 12%: excess capital and lower margins', unit: 'Return on average equity, consolidated (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Interest income and other income each ~half of revenue', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, broking, AMC, insurance)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: down from the unsecured spike, ECL adds a little from FY28E', unit: 'Provisions ÷ average advances, consolidated (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.2, source: SRC.est },
    ] },
    { callout: '**Our view:** consolidated EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E (growth {{F.epsGrowth.0|pct0}} / {{F.epsGrowth.1|pct0}} / {{F.epsGrowth.2|pct0}}) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Growth comes from 15% loan growth, a lower credit cost and the subsidiaries (broking, AMC, life). ROE stays below 12% because Kotak keeps retaining almost all its profit (payout ~3.5%) on top of a 22-23% capital ratio. That is the single biggest drag on the stock: on our numbers the group earns roughly its cost of equity, not more.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹10 lakh crore group balance sheet, funded by deposits, with only ~5.5x assets to equity',
  blocks: [
    { p: 'At Mar-2026 the group had ₹10,03,353 cr of assets: ₹5,65,768 cr of advances and ₹3,41,915 cr of investments and cash (government securities for the statutory liquidity ratio, the life insurer\'s policyholder funds, balances with the RBI and banks). It was funded by ₹5,66,940 cr of deposits, ₹95,394 cr of borrowings, ₹1,59,793 cr of other liabilities and provisions (much of it the life insurer\'s policy liabilities) and ₹1,81,226 cr of equity. Leverage is low for a bank: assets are only ~5.5x equity, because Kotak has retained almost all its profit for a decade.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity compounds almost untouched by dividends', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 30, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** capital, not cash flow, is what matters for a bank. Kotak\'s bank CET1 was 22.4% and CAR 22.8% at Jun-2026 (standalone), group CET1 22.6%: more than 14 points above the 8% CET1 floor (5.5% minimum plus the 2.5% conservation buffer). That is safety, and it is also dead weight on ROE. The ECL transition will take less than 2% of net worth (management) and the Deutsche Bank India book (~₹29,000 cr of advances for ₹281 cr) is a first use of the surplus; neither is in our numbers.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder holds 26%; foreign funds sold, domestic funds bought',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holding down from 40% to 25% in 30 months; domestic institutions up to 38%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group steady at ~25.9%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 30, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (consolidated bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest earned" includes the investment book and the subsidiaries\' loans, so yield and NIM here are per rupee of advances and run far higher than the bank\'s own NIM (4.60% in FY26). Other income includes the life insurer\'s premium and investment income, and operating expenses include its policy benefits and reserve changes, so the "operating expenses" line is ~3x the bank\'s own costs. Provisions exclude tax.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Advances (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'opex', name: 'Operating expenses incl. insurance benefits and depreciation' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, broking, AMC, premiums, treasury)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (incl. associates)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'creditCost', name: 'Credit cost (% of average advances)', fmt: 'pct', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, consolidated)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'KOTAKBANK.research.js')) ? require('./KOTAKBANK.research') : null;
  const report = {
    symbol: 'KOTAKBANK', listing: 'NSE: KOTAKBANK · BSE: 500247', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
