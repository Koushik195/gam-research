// Authoring source for the IndusInd Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows, mapped as in the bank-set note at the top of
// FEDERALBNK.ctx.js. Part A (this file): chapters built on reported financials (Screener consolidated: the bank plus its
// wholly owned business correspondent Bharat Financial Inclusion). Part B (INDUSINDBK.research.js + part2-6, shared
// INDUSINDBK.ctx.js) adds the research chapters. Usage: node tools/authoring/INDUSINDBK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDUSINDBK', 'research');
const SRC = { co: 'Company results and presentations (Q4FY22-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From ₹8,977 cr profit in FY24 to ₹889 cr in FY26: what the accounting clean-up, micro-loan stress and a shrinking book did',
  blocks: [
    { p: 'IndusInd earned ₹8,977 cr in FY24, its best year, with ROE of 15% and an ROA of ~1.8%. FY25 profit fell 71% to ₹2,575 cr: the bank took a ₹1,960 cr one-off charge for wrongly accounted internal derivative trades, reversed ₹674 cr of micro-loan interest and ₹173 cr of fees that should not have been booked, and its provisions nearly doubled to ₹7,136 cr; Q4FY25 alone lost ₹2,329 cr. FY26 profit fell again, to ₹889 cr, with another loss quarter (Q2FY26, ₹437 cr), provisions of ₹7,969 cr and advances down 8%. Q1FY27 profit of ₹1,037 cr (+72%) is the first clean quarter of the recovery.' },
    { pair: [
      { type: 'column', title: 'Net profit: FY24 peak, two years of collapse', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 13-16% before the crisis, 1.4% in FY26', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII fell two years running; we expect it to grow again', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions: 1.2% of advances in FY24, 2.4% in FY26', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: SRC.est },
    ] },
    { callout: '**Our view:** the earnings collapse came from three things at once, and only one of them (the accounting) is truly one-off. Micro-loan stress has eased (credit cost 1.7% in Q1FY27), and the book is growing again. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E (ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}). That is a recovery to about two-thirds of the FY24 profit by FY29E, not a return to the old IndusInd: the new management is deliberately running a lower-yield, lower-risk book.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹5.4 lakh crore balance sheet, 74% funded by deposits, with CET1 of 16%',
  blocks: [
    { p: 'At Mar-2026 IndusInd had ₹5.43 lakh cr of assets: ₹3.16 lakh cr of net advances, ₹1.25 lakh cr of investments (mostly government bonds held for the statutory liquidity ratio), ₹48,900 cr of cash and bank balances and ₹51,000 cr of other assets. It was funded by ₹4.0 lakh cr of deposits, ₹42,800 cr of borrowings, ₹34,900 cr of other liabilities and ₹65,700 cr of equity. Capital adequacy (CRAR) was 17.5% with Tier 1 of 16.2%; at Jun-2026 CRAR was 17.15% and CET1 16.10%. The crisis did not cost the bank its capital: it cost it two years of profit.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity (net worth)', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash (engine liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ net advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated), company advances; GAM estimates for Mar-27E. The engine has no deposit/CASA build: deposits and borrowings are one funding line.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity barely moved in FY25-FY26', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 30, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made are operating cash flows, so the cash-flow line says little. What matters here: capital is ample (CET1 16.1%), the average loan-to-deposit ratio was 83% in Q1FY27, and deposits came back after the March-2025 scare (₹4.15 lakh cr at Jun-26, +4% YoY). The weak spot is the cost and mix of deposits: CASA fell from 38% (Mar-24) to 29.4% (Jun-26).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Hinduja-group promoters hold 15.8%; domestic funds replaced foreign investors after the crisis',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors out, domestic institutions in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake steady at ~15.8%', unit: 'Promoter group holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 10, max: 20, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into the lender engine (bank-set note in FEDERALBNK.ctx.js). Total income = interest earned on loans and investments; interest expense = interest on deposits and borrowings; operating expenses include depreciation; provisions = P&L provisions and contingencies; other income (fees, distribution, treasury, recoveries) is shown below provisions, as the engine carries it outside operating income. Advances and provisions start in FY21. NIM and credit cost here are on average net advances, not the bank\'s own bases.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average net advances %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'creditCost', name: 'Provisions ÷ average net advances %', fmt: 'pct', flag: { type: 'bps', th: 75 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'INDUSINDBK.research.js')) ? require('./INDUSINDBK.research') : null;
  const report = {
    symbol: 'INDUSINDBK', listing: 'NSE: INDUSINDBK · BSE: 532187', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
