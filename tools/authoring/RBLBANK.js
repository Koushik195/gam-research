// Authoring source for the RBL Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; see the note at the
// top of FEDERALBNK.ctx.js). Part A (this file): chapters built on reported financials (Screener consolidated).
// Part B (RBLBANK.research.js + part2-6, shared RBLBANK.ctx.js) adds the research chapters.
// Usage: node tools/authoring/RBLBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RBLBANK', 'research');
const SRC = { co: 'Company results and presentations (FY23-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'No double-digit ROE since FY19; the ENBD money makes the bank safe, but ROE stays in single digits to FY29E',
  blocks: [
    { p: 'RBL Bank grew fast from FY16 to FY19 (advances ₹21,229 cr to ₹54,308 cr, ROE 11-12%), then hit three shocks in a row: corporate defaults (FY20), Covid (FY21-FY22, a ₹75 cr standalone loss in FY22 after ₹2,860 cr of provisions) and card and microfinance stress (FY25-FY26). Consolidated profit has stayed between ₹500 cr and ₹1,260 cr a year since FY19 (₹861 cr), apart from the FY22 loss. FY26 consolidated profit was ₹879 cr, ROE ~5%. The Emirates NBD equity (₹26,016 cr in June 2026) almost triples the equity base, so even a doubling of profit leaves ROE in single digits.' },
    { pair: [
      { type: 'column', title: 'Net profit: back to the FY24 peak only in FY28E', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 11-12% before FY20, ~5-9% since, ~6-7% with the new equity', unit: 'Net profit ÷ average equity (%); FY27E averages opening and closing equity', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -2, max: 14, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII jumps in FY27-28E as equity replaces deposits and borrowings', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, treasury) is ~40% of net income', unit: 'Screener other income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** FY27E profit of {{F.pat.0|num}} cr more than doubles FY26, but almost a third of the rise is interest saved on the ENBD money, and EPS falls to ₹{{F.eps.0|n2}} on 2.5x as many shares. On the year-end count we forecast EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E and ROE of only {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, against a 13.4% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.86 lakh crore balance sheet that swapped ₹26,000 cr of costly funding for equity in June 2026',
  blocks: [
    { p: 'At Mar-2026 RBL had ₹1.81 lakh cr of assets (consolidated): ₹1,14,232 cr of advances, ₹32,059 cr of investments (mostly government bonds held for the statutory liquidity ratio), ₹23,066 cr of cash and bank balances and ~₹11,000 cr of other assets. It was funded by ₹1,38,959 cr of deposits, ₹16,796 cr of borrowings, ₹8,267 cr of other liabilities and ₹16,724 cr of equity (9.3% of assets). Three months later equity was ₹42,877 cr (23% of assets, standalone): deposits had been cut 10% to ₹1,24,829 cr and borrowings 42% to ₹9,803 cr as costly bulk money was repaid, and ~₹16,000 cr sat in short-term instruments.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Advances (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); company advances; GAM estimates for Mar-27E. Investments + cash = Screener investments + cash equivalents (balances with banks sit in other assets).' } },
    { pair: [
      { type: 'stacked', title: 'Equity nearly triples in FY27E; funding pauses, then grows again', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital: CET1 was 12.8% at Mar-26 (minimum 8% incl. buffer) and 32.2% at Jun-26 after the ENBD money. The engine does not model risk-weighted assets; on equity ÷ advances the bank goes from ~15% to ~32% and back to ~{{F.equityToAum.2|pct}} by FY29E.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: from no promoter to Emirates NBD at 60% in one quarter',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions sold down as ENBD came in', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter (ENBD) 60% from Jun-2026', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the company\'s provisions and contingencies (FY22-FY23 standalone, FY25-FY26 consolidated; FY24 not captured, so FY24 opex and ratios are blank). AUM = net advances. NIM here is NII ÷ average advances, higher than the bank\'s own NIM on interest-earning assets (4.51% FY26).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 25 }, inverse: true },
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
  const B = fs.existsSync(path.join(__dirname, 'RBLBANK.research.js')) ? require('./RBLBANK.research') : null;
  const report = {
    symbol: 'RBLBANK', listing: 'NSE: RBLBANK · BSE: 540065', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
