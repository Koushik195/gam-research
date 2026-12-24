// Authoring source for the Axis Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's STANDALONE bank rows (no bank layout in the engine; see the note
// at the top of FEDERALBNK.ctx.js and AXISBANK.ctx.js). Part A (this file): chapters built on reported financials.
// Part B (AXISBANK.research.js + part2-6, shared AXISBANK.ctx.js) adds the research chapters.
// Usage: node tools/authoring/AXISBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AXISBANK', 'research');
const SRC = { co: 'Company results and presentations (FY23-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in (standalone); GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'ROE peaked at ~18% in FY24 and fell to ~13% in FY26; we see a slow climb back to ~14%, not a return to 18%',
  blocks: [
    { p: 'Axis Bank\'s standalone profit went from ₹1,627 cr in FY20 (corporate clean-up) to ₹13,025 cr in FY22, dipped to ₹9,580 cr in FY23 when the bank wrote off ₹12,350 cr on buying Citibank\'s Indian consumer business, and then reached ₹24,861 cr in FY24 and ₹26,373 cr in FY25 (ROE ~16-18%). FY26 fell 7% to ₹24,457 cr: margins dropped after 125bp of repo-rate cuts, and the bank took ₹3,232 cr of one-time standard-asset provisions (₹1,231 cr in Q2 on regulatory guidance, ₹2,001 cr "West Asia" in Q4). Q1FY27 profit was ₹7,114 cr (+23% YoY), helped by lower costs.' },
    { pair: [
      { type: 'column', title: 'Net profit: the Citi dip in FY23, a plateau in FY24-26, growth again from FY27E', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 16-18% in FY24-25, ~13-14% from FY26', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII growth slowed to 3% in FY26 as margins fell', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, trading) is ~30% of net income', unit: 'Screener other income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast standalone profit of ₹{{F.pat.0|num}} / {{F.pat.1|num}} / {{F.pat.2|num}} cr for FY27-29E (EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, only just above our 12.5% cost of equity. We are 2-6% below the brokers\' FY27-28E profit: we allow a smaller NIM recovery and a higher credit cost in the first year of expected-credit-loss (ECL) provisioning.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹19 lakh crore balance sheet: loans grew faster than deposits, so the loan-to-deposit ratio is up to ~92%',
  blocks: [
    { p: 'At Jun-2026 Axis had ₹19.22 lakh cr of assets (standalone): ₹12.62 lakh cr of advances, ₹4.39 lakh cr of investments (₹3.62 lakh cr government securities; 74% held to maturity), ₹1.31 lakh cr of cash and balances with banks, and ₹84,000 cr of other assets. It was funded by ₹13.73 lakh cr of deposits (38% current and savings accounts), ₹2.37 lakh cr of borrowings, ₹98,674 cr of other liabilities and provisions, and ₹2.12 lakh cr of equity (11% of assets).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Advances (AUM)', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.8|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.8|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.8|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.8|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (standalone); advances from Motilal Oswal\'s standalone tables (18-Jul-2026); GAM estimates for Mar-27E. Investments + cash = Screener investments + cash equivalents.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the loan book; equity ~12% of it', unit: '₹ lakh crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.00001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.00001, fmt: 'n1' }], minLabel: 1, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital and liquidity: CET1 14.64% and total capital 16.67% at Jun-2026 (another ~52bp of cushion from provisions not counted in capital), average liquidity coverage ~119% and ₹1.42 lakh cr of excess SLR bonds. The engine does not model risk-weighted assets; on equity ÷ advances the bank moves from ~{{fin.equityToAum.11|pct}} to ~{{F.equityToAum.2|pct}} by FY29E.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no controlling shareholder; institutions own ~83%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign and domestic institutions own about the same', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group (LIC) ~8%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 20, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s standalone bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation (FY23 includes the ₹12,350 cr Citi charge, which Screener books in depreciation); provisions are the bank\'s provisions and contingencies. AUM = net advances (FY23 onward). "NII ÷ average advances" reads higher than the bank\'s own NIM on interest-earning assets (3.39% FY26 per Motilal Oswal; 3.46% in Q1FY27).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, trading)' },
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
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, standalone)', rows: [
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
  const B = fs.existsSync(path.join(__dirname, 'AXISBANK.research.js')) ? require('./AXISBANK.research') : null;
  const report = {
    symbol: 'AXISBANK', listing: 'NSE: AXISBANK · BSE: 532215', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
