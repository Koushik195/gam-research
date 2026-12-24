// Authoring source for the Home First Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener standalone;
// Tax % and payout rows re-aligned by HOMEFIRST.patch.js). Part B (HOMEFIRST.research.js + part2-6, shared
// HOMEFIRST.ctx.js; multiples in HOMEFIRST.mult.js) adds the research chapters.
// Usage: node tools/authoring/HOMEFIRST.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HOMEFIRST', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/HOMEFIRST.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HOMEFIRST: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC ={ co: 'Company presentations and annual reports (FY25-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 40% a year since FY21; the QIP cut ROE from 16.5% to ~14.5%, and it rebuilds only slowly',
  blocks: [
    { p: 'HomeFirst grew net profit from ₹100 cr in FY21 to ₹540 cr in FY26 (40% a year) and AUM from ₹4,141 cr to ₹15,878 cr (31% a year). Profit grew faster than the book because costs fell from 39% of net income to 32.5% and, from FY23, the company priced loans up faster than its funding costs rose (three PLR increases in 2022-23). Return on equity rose from 8.7% (FY21, Covid) to 16.5% in FY25. Then the ₹1,250 cr QIP (Apr-2025) lifted equity by half: FY26 ROE fell to 15.7% and Q1FY27 to 14.5%, even though return on assets reached a record 4.2%. We forecast EPS growth of 21-24% a year for FY27-29E and ROE climbing back only to {{F.roe.2|pct}} by FY29E.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹100 cr to ₹540 cr in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at 16.5% in FY25; the QIP pulled it to the mid-teens', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: 4x since FY21', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: the big fall is done; now ~32-34%', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 20, max: 40, source: `${SRC.est}. Our ratio is on Screener lines from FY25 (fees split available); company: 39.0% FY21, 34.0% FY22, 35.8% FY25, 32.5% FY26` },
    ] },
    { callout: '**Our view:** the operating engine is strong and steady: ROA of ~4% on its own assets, among the highest of any Indian housing-finance company. What changes the equity story is capital, not operations. With CRAR at 42.6% and debt only ~2.4x equity, HomeFirst holds far more equity than it needs, so ROE sits in the mid-teens until leverage rebuilds. We model ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E; EPS growth of {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}}.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹15,000 crore balance sheet: 87% loans, funded only 2.4:1 by debt after the QIP',
  blocks: [
    { p: 'At Mar-2026 HomeFirst had ₹15,167 cr of assets: ₹13,133 cr of loans, ₹1,653 cr of cash, bank balances and investments (its liquidity buffer), ₹303 cr of other financial assets and ₹54 cr of fixed assets. They were funded by ₹4,357 cr of equity, ₹10,590 cr of borrowings and debt securities and ₹220 cr of other liabilities. A further ~₹2,600 cr of loans (AUM ₹15,878 cr less ₹13,238 cr of loans on the books, ~17% of AUM) has been sold to banks (direct assignment) or co-lent with them; HomeFirst services them and they count in AUM but not on the balance sheet. The liquidity buffer was ₹2,272 cr in Jun-2026 (₹1,143 cr of cash plus undrawn bank and NHB lines) and the company reports a positive asset-liability gap in every maturity bucket.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, at March)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM (incl. assigned and co-lent loans)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. debt securities)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity jumped in FY26 (QIP); borrowings carry the growth from here', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 1.5, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its loan book grows. What matters is whether equity keeps pace and how much leverage is left. After the QIP HomeFirst has plenty: assets were {{fin.assetsToEquity.11|n2}}x equity at Mar-26 and reach only {{fin.assetsToEquity.14|n2}}x by FY29E in our model, against ~4.7x before the QIP and CareEdge\'s comfort level of 5x gearing. No new equity is needed in our forecast period.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: institutions own 74%; the private-equity founders are down to 7%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter group (True North, Aether): 12.4% → 7.0% in a year', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoter group', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign and domestic funds hold the float', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income + fees and other income (gains on assigned loans, insurance commissions, fees, interest on deposits); operating expenses include depreciation; provisions = credit cost. Ratios are on AUM, which includes assigned and co-lent loans (~17% of AUM), so they read lower than the company\'s ratios on its own assets. Fee income is split out only from FY25, so yield and fee ratios start there. Book value per share before FY26 is on Screener\'s share basis for each year.' },
    { statement: { title: 'Lender P&L and balance sheet, FY20–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 35 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit cost (₹ cr)', flag: { type: 'pct', th: 60 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 35 } },
      { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 40 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'creditCost', name: 'Credit cost (% of average AUM)', fmt: 'n2', flag: { type: 'bps', th: 15 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 200 } },
    ], source: 'Company (AUM, credit cost, fees), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + credit cost', yoy: true, flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'HOMEFIRST.research.js')) ? require('./HOMEFIRST.research') : null;
  const report = {
    symbol: 'HOMEFIRST', listing: 'NSE: HOMEFIRST · BSE: 543259', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
