// Authoring source for the IDBI Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; mapping per the note at
// the top of FEDERALBNK.ctx.js; PSU-bank set per SBIN.ctx.js). IDBI.patch.js takes FY25-FY26 tax out of Expenses.
// Part A (this file): chapters built on reported financials (Screener consolidated).
// Part B (IDBI.research.js + part2-6, shared IDBI.ctx.js) adds the research chapters.
// Usage: node tools/authoring/IDBI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'IDBI', 'research');
const SRC = { co: 'Company presentations (FY22-Q1FY27), annual report FY26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit rose six-fold from FY21 to FY26 on falling provisions; FY27E resets lower as write-backs and bond gains fade',
  blocks: [
    { p: 'IDBI lost money for five years (FY16-FY20: ~₹44,500 cr of losses on Screener\'s consolidated figures) while it provided for and wrote off a corporate loan book that had pushed gross NPAs to 21.25% (Mar-2017). Since FY21 profit has climbed every year, from ₹1,532 cr to ₹9,237 cr in FY26 (consolidated). The climb came less from the core business than from the clean-up running in reverse: provisions fell from ₹4,666 cr (FY21) to a net write-back of ₹1,088 cr (FY26), recoveries from written-off loans and interest on income-tax refunds were booked as income, and FY26 other income included ₹2,795 cr of gains on investments. Net interest income was lower in FY26 (₹13,546 cr) than in FY24 (₹14,220 cr).' },
    { pair: [
      { type: 'column', title: 'Net profit: six-fold since FY21, lower in FY27E', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions: from ₹4,666 cr to a write-back in FY26', unit: 'Provisions and contingencies excl. tax (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII has gone sideways since FY24', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at ~14% in FY25-FY26; ~9% on core earnings', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }, { name: 'ROA', ref: 'fin.roa', fmt: 'pct' }], labels: 'ends', min: 0, max: 16, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast profit of ₹{{F.pat.0|num}} cr in FY27E ({{F.patGrowth.0|chg}} on FY26), then ₹{{F.pat.1|num}} cr and ₹{{F.pat.2|num}} cr. Q1FY27 profit (₹2,131 cr consolidated) still carried a ₹637 cr net provision write-back and ₹168 cr of bond gains; without them pre-tax profit was ~₹2,000 cr a quarter, which is where our forecasts sit. ROE settles at {{F.roe.1|pct}} in FY28E on a balance sheet with far more capital than it needs.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹4.4-4.7 lakh crore balance sheet with half the loan book again in bonds and a 26.9% capital ratio',
  blocks: [
    { p: 'At Mar-2026 IDBI had ₹4.67 lakh crore of assets (consolidated): ₹2,53,626 cr of net advances, ₹1,28,440 cr of investments (mostly government bonds for the statutory liquidity ratio), ₹56,837 cr of cash with the RBI and other banks (year-end inflows; ₹26,799 cr at Jun-26) and ~₹20,000 cr of fixed and other assets. It was funded by ₹3,46,776 cr of deposits (44.6% CASA), ₹28,104 cr of borrowings, ₹23,942 cr of other liabilities and ₹68,564 cr of equity (14.7% of assets). Capital adequacy was 26.92% at Jun-26, all but 0.54pp of it Tier 1: against management\'s own floor of 18%, roughly ₹20,000 cr of equity is surplus.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Advances (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); company advances; GAM estimates for Mar-27E. Cash and bank balances sit in Screener\'s other assets. Mar-27E is built on Jun-26 balance-sheet ratios (q1ppt p16).' } },
    { pair: [
      { type: 'stacked', title: 'Equity grows faster than it can be used', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan and deposit growth and says little. What matters is capital and liquidity: CRAR 26.92% and Tier 1 26.38% (Jun-26), leverage ratio 11.6%, credit-to-deposit ratio 79.5%. The engine does not model risk-weighted assets (₹2,30,728 cr at Jun-26, 89% of advances); on equity ÷ advances the bank stays near {{F.equityToAum.2|pct}} through FY29E.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: LIC 49.24% and the government 45.48%; 5.28% trades',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoters (LIC + government) at 94.7% since 2021', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 100, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions own almost nothing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the bank\'s provisions and contingencies excluding tax (standalone). FY25-FY26 tax was inside Screener\'s expenses and has been taken out (IDBI.patch.js). AUM = net advances. NII ÷ average advances reads higher than the bank\'s NIM (3.77% FY26 on interest-earning assets).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances %', fmt: 'pct', flag: { type: 'bps', th: 50 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average advances) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, consolidated)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'IDBI.research.js')) ? require('./IDBI.research') : null;
  const report = {
    symbol: 'IDBI', listing: 'NSE: IDBI · BSE: 500116', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
