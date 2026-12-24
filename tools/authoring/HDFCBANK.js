// Authoring source for the HDFC Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the `lender`
// engine (src/forecast-lender.js) with Screener's STANDALONE bank rows mapped as in the FEDERALBNK note ('AUM' =
// standalone net advances; fees and treasury in other income; deposits + borrowings = funding). Subsidiaries are
// valued separately (SOTP, HDFCBANK.mult.js). Part A (this file): reported financials. Part B: research.js + part2-6.
// Usage: node tools/authoring/HDFCBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HDFCBANK', 'research');
const SRC = { co: 'Annual report FY26 (10-year highlights), Screener.in (standalone), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'The merger doubled the bank but cut ROE from 17% to 14%; we see profit growing 11-14% a year from here',
  blocks: [
    { p: 'Standalone profit rose from ₹31,117 cr in FY21 to ₹74,671 cr in FY26. The step in FY24 is the merger with HDFC Ltd (effective 1-Jul-2023): advances jumped from ₹16.0 to ₹24.8 lakh crore and equity from ₹2.8 to ₹4.4 lakh crore. The merged bank carries HDFC Ltd\'s lower-yield mortgages and its high-cost borrowings, so ROE fell from 16.9-17.4% (FY22-FY23) to {{fin.roe.11|pct}} in FY26 (company: 14.3%). FY26 also holds two large one-offs from Q1FY26: a ₹9,128 cr gain on selling HDB Financial shares in its IPO, and ₹10,700 cr of floating and contingent provisions.' },
    { pair: [
      { type: 'column', title: 'Profit: a step up with the merger, then steady growth', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: ~17% before the merger, ~14% after', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income and other income', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: FY24 and FY26 carried buffers, the run-rate is ~0.45%', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.6, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Growth comes from loans (+13.5-14%) and lower funding costs as the merger-era borrowings roll off, against softer loan yields. That is a good bank compounding book at ~11-12% a year, not yet the 17% ROE bank of before the merger.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹44 lakh crore balance sheet: deposits now fund 71%, borrowings are down to 11%',
  blocks: [
    { p: 'At Mar-2026 the bank had ₹43.6 lakh crore of assets: ₹29.4 lakh crore of advances, ₹8.8 lakh crore of investments (mostly government securities for the statutory liquidity ratio) and ₹3.0 lakh crore of cash and inter-bank balances. They were funded by ₹31.1 lakh crore of deposits, ₹4.9 lakh crore of borrowings (₹6.6 lakh crore at Mar-2024, inherited from HDFC Ltd), ₹2.1 lakh crore of other liabilities and ₹5.6 lakh crore of equity. In the engine, deposits and borrowings are one funding line that balances the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, standalone (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity jumped with the merger', unit: 'Deposits + borrowings and net worth at March (₹ lakh crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.00001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.00001, fmt: 'n1' }], minLabel: 2, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital and liquidity: CRAR 19.6% and CET1 17.4% at Jun-2026, liquidity coverage ~115-120% (Q1FY27 deck), far above the regulatory minimums. The loan-to-deposit ratio was 95.8% (94.6% at Mar-2026; PL, 19-Jul-2026): deposits, not borrowings, now have to fund growth.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter since the merger; domestic funds have caught up with foreign investors',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors down, domestic institutions up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail and other holders: ~16%', unit: 'Public (non-institutional) holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 0, max: 25, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s standalone bank layout, rebuilt into a lender income statement. "Interest income" is all interest earned (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 3.26% in Q1FY27 on total assets vs ~4.6% here). Other income (fees, forex, treasury, recoveries, subsidiary dividends) sits below "NII less operating expenses" as the engine shows it; add the two for the bank\'s operating profit. Provisions exclude tax. Subsidiaries are not consolidated here: they are valued separately in the SOTP.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E (standalone)', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances (%)', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (% of average advances)', fmt: 'pct', flag: { type: 'bps', th: 40 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, standalone)', rows: [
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
  const B = fs.existsSync(path.join(__dirname, 'HDFCBANK.research.js')) ? require('./HDFCBANK.research') : null;
  const report = {
    symbol: 'HDFCBANK', listing: 'NSE: HDFCBANK · BSE: 500180', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
