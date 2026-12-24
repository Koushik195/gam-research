// Authoring source for the IDFC First Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) used for a bank, as the bank-set note at the top of FEDERALBNK.ctx.js sets out;
// fee & other income moved into Revenue by IDFCFIRSTB.patch.js. Part A (this file): chapters built on reported
// financials. Part B (IDFCFIRSTB.research.js + part2-6, shared IDFCFIRSTB.ctx.js) adds the research chapters.
// Usage: node tools/authoring/IDFCFIRSTB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IDFCFIRSTB', 'research');
const SRC = { co: 'Company investor presentations (Q4FY22-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven years after the merger, profit is only now back above its FY24 level; ROE has never reached the cost of equity',
  blocks: [
    { p: 'IDFC First Bank lost money in FY19 and FY20 (₹1,944 cr and ₹2,864 cr, standalone) as it wrote down the legacy infrastructure loans of the old IDFC Bank. It then rebuilt: profit reached ₹2,437 cr in FY23 and ₹2,957 cr in FY24 (ROE ~10%). In FY25 the microfinance crisis cut it to ₹1,525 cr, and in FY26 a ₹646 cr fraud charge held it to ₹1,636 cr (₹2,119 cr without it). Q1FY27 brought the first quarter above ₹1,000 cr (₹1,075 cr, ROA 1.06%). Through all of this, net interest income grew ~19% a year (FY23-FY26) and the loan book ~23% a year. The problem is cost: operating expenses have run at ~72-76% of income.' },
    { pair: [
      { type: 'column', title: 'Net profit: two loss years, a rebuild, a two-year dip, and now a recovery', unit: 'Consolidated net profit (₹ crore); FY26 includes the ₹483 cr post-tax fraud charge', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: never above ~11% since the merger', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -20, max: 15, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: ~19% a year through the stress years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: 72-78%, among the highest of any Indian bank', unit: 'Operating expenses incl. depreciation ÷ (NII + fee income), %; FY26 incl. the fraud charge', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 50, max: 85, source: SRC.est },
    ] },
    { callout: '**Our view:** the story is operating leverage. Revenue already grows ~20% a year; if costs grow 13-14% (management\'s guidance) and credit cost settles at ~1.5%, ROE climbs from ~4% in FY26 to {{F.roe.0|pct}} in FY27E and {{F.roe.2|pct}} in FY29E. That is a big improvement, but still below a ~13.7% cost of equity. We forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹4 lakh crore balance sheet: deposits have replaced the old IDFC bonds',
  blocks: [
    { p: 'At Mar-2026 the bank had ₹4.0 lakh crore of assets: ₹2.87 lakh cr of loans (incl. credit investments), ₹79,700 cr of investments (mostly government bonds held for the statutory liquidity ratio), ₹12,800 cr of cash and RBI balances and ₹2,600 cr of fixed assets. It was funded by ₹2.94 lakh cr of deposits (half of them current and savings accounts), ₹36,600 cr of borrowings (refinance and ₹4,500 cr of Tier II bonds; the legacy infrastructure bonds of ₹26,819 cr at the merger are gone), ₹21,300 cr of other liabilities and ₹47,400 cr of equity. Assets were 8.4x equity. Our engine has no bank layout: it treats deposits and borrowings as one funding line and holds investments and cash at a fixed share of loans.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Loans incl. credit investments (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Net worth', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments (+ cash in forecasts)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Total assets ÷ equity (x)', '{{fin.assetsToEquity.7|n2}}', '{{fin.assetsToEquity.9|n2}}', '{{fin.assetsToEquity.10|n2}}', '{{fin.assetsToEquity.11|n2}}', '{{F.assetsToEquity.0|n2}}'],
      ['Equity ÷ loans (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated balance sheet), loans from the bank\'s presentations; GAM estimates for Mar-27E' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with loans; equity grows slower', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 40, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, cash flow from operations mixes deposit inflows with loan outflows and says little. What matters is capital: CET1 was 13.33% in Jun-2026 (13.73% in Mar-2026). Growing risk-weighted assets ~20% a year needs ~20% more capital a year; retained profit at a ~10% ROE adds about half of that. On our numbers equity ÷ loans falls from {{fin.equityToAum.11|pct}} (Mar-26) to {{F.equityToAum.2|pct}} (Mar-29E), so another equity raise within two to three years is likely (none was announced by 30-Sep-2026).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter since 2024; Warburg Pincus, ADIA and the Government are the largest holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign ownership jumped when the Warburg and ADIA shares converted', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'The promoter (IDFC Ltd) disappeared with the Oct-2024 merger', unit: 'Promoter and Government holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'Government', ref: 'SH.rows.Government', fmt: 'pct' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format applied to a bank)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned + fee & other income (moved out of Screener\'s Other Income by our patch; treasury gains stay below the line); operating expenses include depreciation; provisions are net of two gross-ups (FY21, FY26). FY15-FY16 are the standalone IDFC Bank start-up years; FY19 onward the merged bank. History ratios use loans incl. credit investments (company data from FY21). Quarterly figures are Screener\'s bank layout (fees inside other income).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Loans incl. credit investments (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Interest earned + fees' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fee & other income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit (ex treasury)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'otherIncome', name: 'Treasury and other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average loans) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout; consolidated)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'IDFCFIRSTB.research.js')) ? require('./IDFCFIRSTB.research') : null;
  const report = {
    symbol: 'IDFCFIRSTB', listing: 'NSE: IDFCFIRSTB · BSE: 539437', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
