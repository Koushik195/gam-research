// Authoring source for the Five-Star Business Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener
// standalone; Five-Star has no subsidiaries). Part B (FIVESTAR.research.js + part2-6, shared FIVESTAR.ctx.js) adds
// the research chapters. Usage: node tools/authoring/FIVESTAR.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FIVESTAR', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/FIVESTAR.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('FIVESTAR: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations and annual reports (FY22-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit grew 2.4x in four years, then stalled in FY26: ROE fell from 18.7% to 14.5% as loan losses doubled',
  blocks: [
    { p: 'Five-Star\'s AUM went from ₹5,067 cr in FY22 to ₹13,225 cr in FY26 (27% a year) and its net profit from ₹454 cr to ₹1,099 cr (25% a year). Until FY25 the formula worked: a ~24-25% yield, funding at ~9.5%, costs of ~6% of AUM and loan losses below 1% left an ROA of ~10% on AUM and an ROE that rose to 18.7%. FY26 broke the run. Growth was cut to 11% while the company fixed collections, loan losses jumped from ₹89 cr to ₹216 cr (0.8% → 1.7% of AUM), and the October-2024 rate cut kept squeezing the yield. Profit rose only 2.5% and ROE fell to 16.1% (14.5% in Q1FY27).' },
    { pair: [
      { type: 'column', title: 'Net profit: 25% a year to FY25, flat in FY26, growth again in our forecast', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: low because leverage is low, not because the business is weak', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: 2.6x since FY22', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Loan losses: 0.3-0.8% until FY25, 1.7% in FY26', unit: 'Provisions ÷ average AUM (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2.5, source: SRC.est },
    ] },
    { callout: '**Our view:** Five-Star earns an exceptional margin (NII ~18% of AUM on our basis) and pays heavily to collect it (opex ~6.6% of AUM for 856 branches of hand-underwriting) and now ~1.7% in loan losses. What is left is a ~7% ROA on total assets, but equity is almost half the balance sheet, so ROE is only mid-teens. We forecast EPS growth of {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} for FY27-29E and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: recovery as growth returns and loan losses ease, not a return to FY25\'s 18.7%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹15,790 crore balance sheet that is almost half equity: one of the least-levered lenders we cover',
  blocks: [
    { p: 'At Mar-2026 Five-Star had ₹15,790 cr of assets: ₹12,985 cr of loans (net of ₹243 cr of provisions), ₹2,149 cr of cash and bank deposits, ₹227 cr of government securities and ₹160 cr of fixed assets and work in progress. They were funded by ₹7,381 cr of equity, ₹8,200 cr of borrowings (bank term loans, securitisation, DFI loans, NCDs) and ₹209 cr of other liabilities. Borrowings were only 1.1x equity and assets 2.1x; CRAR was 51.9% against a 15% minimum. The cash (₹1,847 cr in Jun-2026) is a deliberate buffer: the company runs positive liquidity gaps in every bucket.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', '{{fin.aum.5|num}}', '{{fin.aum.7|num}}', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.5|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}'],
      ['Borrowings', '{{A.borrowings.5|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}'],
      ['Cash and investments', '{{fin.liquidity.5|num}}', '{{fin.liquidity.7|num}}', '{{fin.liquidity.8|num}}', '{{fin.liquidity.9|num}}'],
      ['Total assets', '{{A.totalAssets.5|num}}', '{{A.totalAssets.7|num}}', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.5|n2}}', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.5|pct}}', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity funds nearly half the book; borrowings carry the growth', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 1, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its loan book grows, because new loans count as an operating outflow. What matters is capital. Five-Star pays out ~5% of profit, so equity grows ~15% a year; with AUM growing 18-19% in our forecast, assets ÷ equity edge up only from {{fin.assetsToEquity.9|n2}}x (FY26) to {{fin.assetsToEquity.12|n2}}x (FY29E). Management talks of 3x; at that leverage today\'s ROA would give ~20% ROE. No equity is needed for years.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder 18.6%, foreign investors 44% and falling, domestic funds 22% and rising',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter category: 26.5% to 18.6% since Jun-2024', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign investors have sold to domestic funds since Mar-2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = revenue from operations: interest on loans plus fees and other operating income (interest on bank deposits and G-secs, legal and inspection fees, other charges, liquid-fund gains). Recoveries of written-off loans sit in other income. Operating expenses include depreciation. Provisions = impairment on loans. Ratios are on simple average AUM, so the yield and NIM run ~1pp above the company\'s (which uses monthly-average AUM and interest on the loan portfolio only). Fee split not available before FY22, so earlier margin ratios are blank.' },
    { statement: { title: 'Lender P&L and balance sheet, FY20–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Loan losses & provisions', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 30 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 75 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average AUM) %', fmt: 'n2', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (AUM, fees, provisions), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'FIVESTAR.research.js')) ? require('./FIVESTAR.research') : null;
  const report = {
    symbol: 'FIVESTAR', listing: 'NSE: FIVESTAR · BSE: 543663', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
