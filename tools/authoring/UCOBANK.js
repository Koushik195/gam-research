// Authoring source for the UCO Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; see the note at the
// top of FEDERALBNK.ctx.js and the PSU-bank note at the top of SBIN.ctx.js). Part A (this file): chapters built on
// reported financials (Screener STANDALONE: the consolidated page is stale at FY25). Part B (UCOBANK.research.js +
// part2-6, shared UCOBANK.ctx.js) adds the research chapters. Usage: node tools/authoring/UCOBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'UCOBANK', 'research');
const SRC = { co: 'Company results and presentations (FY23-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in (standalone); GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Five loss years to FY20, then six years of rising profit; FY27E is dented by a one-time tax charge',
  blocks: [
    { p: 'UCO Bank lost money every year from FY16 to FY20 (₹15,844 cr of cumulative losses) as bad corporate loans were recognised under the RBI\'s asset-quality review, and it ran under the RBI\'s Prompt Corrective Action framework until FY22. Profit came back slowly: ₹167 cr in FY21 (EPS ₹0.17), ₹930 cr in FY22, ₹1,862 cr in FY23, a dip to ₹1,654 cr in FY24 (investment and other provisions of ₹733 cr), then ₹2,445 cr in FY25 and ₹2,768 cr in FY26 (ROE ~8.6% on Screener book). In Q1FY27 the bank moved to the new tax regime (~25% instead of ~35%) and wrote down its deferred tax asset by ₹1,237 cr in one go, so FY27E reported profit understates the run-rate.' },
    { pair: [
      { type: 'column', title: 'Net profit: losses to FY20, a steady climb since', unit: 'Net profit (₹ crore); FY27E after the ₹1,237 cr one-time DTA charge', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: negative to FY20, single digits since, ~11-12% from FY28E', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -35, max: 15, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII doubled from FY21 to FY26 as loans grew', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income: recoveries from written-off loans fade', unit: 'Screener other income: fees + written-off recoveries + treasury (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** FY27E profit of ₹{{F.pat.0|num}} cr is after the one-time ₹1,237 cr tax charge (about ₹{{F.eps.0|n2}} of EPS reported vs ~₹3.7 without it). From FY28E the lower tax rate lifts profit: we forecast ₹{{F.pat.1|num}} cr / ₹{{F.pat.2|num}} cr for FY28-29E (EPS ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}) and ROE of {{F.roe.1|pct}} / {{F.roe.2|pct}}, still a little below our 13.4% cost of equity. Written-off recoveries, ~40% of FY25 other income, are a shrinking pool.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹4 lakh crore balance sheet: 65% loans, a quarter in government bonds, 92% funded by deposits',
  blocks: [
    { p: 'At Mar-2026 UCO had ₹3,95,858 cr of assets: ₹2,57,763 cr of net advances, ₹98,777 cr of investments (₹71,818 cr of them statutory government bonds), ₹23,884 cr of cash and bank balances and ₹15,433 cr of fixed and other assets. It was funded by ₹3,27,563 cr of deposits, ₹23,310 cr of borrowings, ₹11,736 cr of other liabilities and ₹33,250 cr of equity (8.4% of assets). By Jun-2026 advances were ₹2,67,776 cr and deposits ₹3,32,315 cr: loans are growing about twice as fast as deposits (Q1FY27 presentation p29).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, standalone)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances (AUM)', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.8|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.8|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.8|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.8|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (standalone); company net advances; GAM estimates for Mar-27E. Investments + cash = Screener investments + cash equivalents (balances with banks partly sit in other assets).' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with loans; equity stays ~8-10% of assets', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is just loan growth netted against deposit growth. What matters is capital: CRAR was 19.03% at Jun-2026 (CET1 17.22%; minimum 11.5% incl. buffers) on our arithmetic from the presentation, up from 16.5% in FY23, because profits were retained and the Mar-2025 QIP added ₹2,001 cr. The engine has no risk-weighted assets; on equity ÷ advances the bank stays near {{F.equityToAum.2|pct}} by FY29E.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: 90.95% government, 9.05% free float, 16 points short of the legal minimum',
  blocks: [
    { pair: [
      { type: 'column', title: 'Government stake: 95.4% until the Mar-2025 QIP, 90.95% since', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 80, max: 100, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions own ~4%; retail holders ~5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows, standalone)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees, written-off recoveries and treasury gains are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the bank\'s provisions and contingencies excluding income tax (FY23-FY26 from the presentations; earlier years not captured, so ratios before FY23 are blank). AUM = net advances (FY22 from the annual report). NIM here is NII ÷ average advances, higher than the bank\'s own NIM on interest-earning assets (3.03% FY26).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, recoveries, treasury)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 25 }, inverse: true },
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
  const B = fs.existsSync(path.join(__dirname, 'UCOBANK.research.js')) ? require('./UCOBANK.research') : null;
  const report = {
    symbol: 'UCOBANK', listing: 'NSE: UCOBANK · BSE: 532505', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
