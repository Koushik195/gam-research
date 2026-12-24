// Authoring source for the Bandhan Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows, mapped as in the bank-set note at the top of
// FEDERALBNK.ctx.js. Part A (this file): chapters built on reported financials (Screener standalone; the bank has no
// subsidiaries). Part B (BANDHANBNK.research.js + part2-6, shared BANDHANBNK.ctx.js) adds the research chapters.
// Usage: node tools/authoring/BANDHANBNK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BANDHANBNK', 'research');
const SRC = { co: 'Company results and presentations (Q4FY23-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two credit cycles in five years: profit has never stayed above ₹3,000 cr, and FY26 fell back to ₹1,224 cr',
  blocks: [
    { p: 'Bandhan earned ₹3,024 cr in FY20, its best year, with ROE of 23%. Covid and the Assam micro-loan crisis then took FY22 profit to ₹126 cr (provisions ₹7,885 cr, 8.4% of year-end advances). Profit recovered to ₹2,195-2,745 cr in FY23-FY25, helped by government credit-guarantee (CGFMU) claims and an ARC sale, then halved to ₹1,224 cr in FY26 when the micro-loan industry went through its second stress round in four years (credit cost 3.0% on the company\'s basis). Q1FY27 profit of ₹502 cr (+35%) is the start of a third recovery. Return on equity has been 11-12% in the good years since FY23, half what it was before Covid.' },
    { pair: [
      { type: 'column', title: 'Net profit: two collapses (FY22, FY26) in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 19-29% before Covid, 11-12% in good years since', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII has gone sideways for three years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions: the swing factor in every year', unit: 'Provisions ÷ average net advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, source: SRC.est },
    ] },
    { callout: '**Our view:** Bandhan\'s earnings are a function of the micro-loan cycle. Its operating profit before provisions has been ₹5,900-8,000 cr a year since FY22; what reaches shareholders depends on how much of it the eastern micro-loan book eats. We forecast EPS of {{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E (ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}), which assumes no new stress round before FY29. History says that is not a safe assumption.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹2.1 lakh crore balance sheet, 79% funded by deposits, with plenty of capital',
  blocks: [
    { p: 'At Mar-2026 Bandhan had ₹2.11 lakh cr of assets: ₹1.50 lakh cr of net advances, ₹38,700 cr of investments (mostly government bonds held for the statutory liquidity ratio), ₹13,900 cr of cash and RBI balances, and ₹7,000 cr of other assets. It was funded by ₹1.66 lakh cr of deposits, ₹14,300 cr of borrowings and ₹25,600 cr of equity. Capital adequacy (CRAR) was 18.0% at Mar-26 and 18.2% at Jun-26 with core equity (CET1) of 17.5%, well above the RBI minimum, so growth does not need new equity.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity (net worth)', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ net advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (standalone), company advances; GAM estimates for Mar-27E. The engine has no deposit/CASA build: deposits and borrowings are one funding line.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the loan book; equity grows slowly', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 20, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken in and loans made are operating cash flows, so the line above says little. What matters is that capital is ample (CET1 17.5%), the loan-to-deposit ratio is ~92% (JM Financial, Q1FY27) and the bank funds itself mostly from retail deposits (74% of deposits). The weak spot is the cost and mix of those deposits: CASA (current and savings accounts) fell from 39.3% of deposits at Mar-23 to 29.4% at Jun-26.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the promoter holds 37.5%; foreign funds have halved their stake and domestic funds have doubled theirs',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors out, domestic institutions in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake down from ~40% to 37.5% in a year', unit: 'Promoter (Bandhan Financial Holdings) holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 45, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format, bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into the lender engine (bank-set note in FEDERALBNK.ctx.js). Total income = interest earned on loans and investments; interest expense = interest on deposits and borrowings; operating expenses include depreciation; provisions = P&L provisions and contingencies; other income (fees, distribution, treasury, recoveries) is shown below provisions, as the engine carries it outside operating income. Advances and provisions start in FY22 (earlier years not captured). NIM and credit cost here are on average net advances, not the bank\'s own bases.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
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
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'BANDHANBNK.research.js')) ? require('./BANDHANBNK.research') : null;
  const report = {
    symbol: 'BANDHANBNK', listing: 'NSE: BANDHANBNK · BSE: 541153', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
