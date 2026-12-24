// Authoring source for the Sundaram Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js), STANDALONE: the vehicle and equipment finance NBFC. Subsidiaries (Sundaram Home
// Finance, Sundaram Asset Management, 50% of Royal Sundaram General Insurance) are valued separately in the SOTP.
// Part A (this file): chapters built on reported financials. Part B (SUNDARMFIN.research.js + part2-6, shared
// SUNDARMFIN.ctx.js) adds the research chapters. Before writing, syncs the SOTP into assumptions.json (SUNDARMFIN.sotp.js).
// Usage: node tools/authoring/SUNDARMFIN.js   (then node src/model.js SUNDARMFIN)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SUNDARMFIN', 'research');
const SRC = { co: 'Company results releases (FY24-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in (standalone); GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit has compounded at ~14% a year for a decade, with ROE stuck in a 14-17% band',
  blocks: [
    { p: 'Standalone net profit rose from ₹454 cr in FY15 to ₹1,834 cr in FY26, a 13.5% compound rate, and EPS from ₹40.9 to ₹165.1 on an unchanged 11.11 crore shares. The only break in the line is FY19 (₹1,126 cr), which carried the one-off gain on selling 25.9% of Royal Sundaram General Insurance to Ageas. Outside that year ROE has stayed between 13.7% and 16.9% every year: steady, never spectacular. FY26 profit rose 19%, helped by higher dividends from subsidiaries and despite a ₹75 cr Labour Code charge; Q1FY27 profit was ₹522 cr (+22%).' },
    { pair: [
      { type: 'column', title: 'Net profit: steady compounding, one-off spike in FY19', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 14-17% in every normal year', unit: 'Return on average equity (%), standalone', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA (on assets)', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 26, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grows with the book', unit: 'Net interest income: interest earned less interest paid (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Credit cost: 0.5% in FY25, 0.8% in FY26, 0.75% forecast', unit: 'Impairment ÷ average AUM (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.5, source: 'PL (4-Aug-2026) for FY25-26 impairment; GAM estimates' },
    ] },
    { callout: '**Our view:** Sundaram Finance is a compounding machine, not a growth story. Book per share has risen ~14% a year since FY15 with almost no volatility, which is what the market pays for. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E and ROE of {{F.roe.0|pct}}-{{F.roe.2|pct}}: more of the same, slightly better than FY26 because credit cost eases from 0.82% to 0.75% and the Labour Code charge does not repeat.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹68,000 crore balance sheet funded at ~4.3x equity, the most conservative leverage among large vehicle lenders',
  blocks: [
    { p: 'At Mar-2026 the standalone company had ₹68,225 cr of assets: loans and other assets of ₹58,044 cr, investments of ₹9,408 cr (treasury securities plus the subsidiaries at cost) and fixed assets of ₹769 cr. It was funded by ₹12,715 cr of equity, ₹54,590 cr of borrowings (Screener; bank loans, debentures, commercial paper and retail deposits) and ₹919 cr of other liabilities. Borrowings were 4.3x equity; equity was 21% of AUM. Capital adequacy was 19.1% (Tier 1 17.2%) in March and 18.5% (Tier 1 16.9%) in June, against a 15% minimum.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (standalone, ₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', 'n.a.', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', 'n.a.', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co + '. AUM for FY22 not sourced (annual report unreachable)' } },
    { pair: [
      { type: 'stacked', title: 'Borrowings and equity grow together', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 8, source: SRC.est },
      { type: 'line', title: 'Operating cash flow is negative whenever the book grows', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a lender, new loans are an operating outflow, so negative operating cash flow in a growth year is normal. What matters is that equity keeps pace: it has, at ~21-22% of AUM since FY23, and our forecast keeps it near 20% with a 24% payout. Leverage edges up from 4.7x to ~5.1x AUM ÷ equity by FY29E; capital is not a constraint.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter families hold 37%, unchanged in practice for years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds doubled their stake in 2024; domestic funds halved theirs', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 37.9% → 37.2%', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 40, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, standalone)',
  blocks: [
    { p: 'Screener\'s NBFC layout (standalone), rebuilt into a lender income statement. NII = interest income less interest expense (fees, dividends and other operating income are shown in total income, not in NII). Total income = revenue from operations (interest income plus fees, dividends from subsidiaries and other operating income); operating expenses include depreciation; provisions = impairment on financial instruments. AUM is the standalone loan book reported by the company (FY23 derived from the FY24 growth rate). Ratios that need provisions start in FY25 (our sourced impairment history starts there); NIM from FY24.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E (standalone)', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income (excl. fees)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Impairment (loan losses & provisions)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
      { key: 'creditCost', name: 'Credit cost (impairment ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout, standalone)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + impairment', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./SUNDARMFIN.sotp').syncSotp();
  const B = fs.existsSync(path.join(__dirname, 'SUNDARMFIN.research.js')) ? require('./SUNDARMFIN.research') : null;
  const report = {
    symbol: 'SUNDARMFIN', listing: 'NSE: SUNDARMFIN · BSE: 590071', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
