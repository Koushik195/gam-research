// Authoring source for the Central Bank of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; mapping as in the note
// at the top of FEDERALBNK.ctx.js, PSU-bank set note at the top of SBIN.ctx.js). Part A (this file): chapters built on
// reported financials (Screener consolidated). Part B (CENTRALBK.research.js + part2-6b, shared CENTRALBK.ctx.js).
// Usage: node tools/authoring/CENTRALBK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CENTRALBK', 'research');
const SRC = { co: 'Company results and presentations (FY22-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six loss years to FY21, five profit years since: ROE ~12-13% now, and about there to FY29E',
  blocks: [
    { p: 'Central Bank of India lost money in every year from FY16 to FY21 (a cumulative consolidated loss of about ₹16,800 cr on Screener: ₹5,611 cr in FY19 alone) as it recognised the bad loans of the 2010s; the government recapitalised it every year and the RBI kept it under Prompt Corrective Action from June 2017 to September 2022. Profit returned in FY22 (₹1,083 cr consolidated) and has risen every year since, to ₹4,531 cr in FY26 (after a one-time ₹632 cr deferred-tax charge). The engine of the recovery was not growth but falling credit costs: provisions (ex-tax) fell from ₹4,239 cr in FY23 to ₹2,044 cr in FY26 while write-off recoveries and treasury gains swelled other income.' },
    { pair: [
      { type: 'column', title: 'Net profit: losses to FY21, ₹4,500 cr by FY26', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: from −30% (FY19) to ~12-13%', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -32, max: 16, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grows again from FY27E as loans outgrow deposits', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, treasury, recoveries) peaked in FY26', unit: 'Screener other income (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}) mostly reverses the FY26 tax charge and adds loan growth; FY28E dips to ₹{{F.pat.1|num}} cr as expected-credit-loss provisioning starts and write-off recoveries fade, and FY29E recovers to ₹{{F.pat.2|num}} cr. EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}; ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} against a 13.7% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹5.5 lakh crore balance sheet: 85% deposit-funded, still half in bonds and cash, with a CD ratio rising fast',
  blocks: [
    { p: 'At Mar-2026 the bank had ₹5.49 lakh cr of assets (standalone): ₹3,36,997 cr of net advances, ₹1,57,320 cr of investments (mostly government bonds held for the statutory liquidity ratio), ₹37,835 cr of cash and balances with the RBI and other banks and ~₹17,000 cr of fixed and other assets. It was funded by ₹4,67,923 cr of deposits (47% CASA), ₹31,481 cr of borrowings, ₹11,606 cr of other liabilities and ₹38,470 cr of equity (7.0% of assets). In June 2026 advances were ₹3,46,837 cr and the credit-deposit ratio 74%, up from 64% a year earlier.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Net advances (AUM)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash with RBI', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); company net advances (standalone); GAM estimates for Mar-27E. Balances with other banks sit in other assets on Screener.' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows ~13% a year; equity stays ~7% of assets', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 30, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital: CET1 16.54% and CRAR 18.28% at Jun-2026 (minimums 8% and 11.5% including buffers), up from 11.48% / 13.84% at Mar-2022. The engine does not model risk-weighted assets; on equity ÷ advances the bank drifts from {{fin.equityToAum.11|pct}} (FY26) to {{F.equityToAum.2|pct}} (FY29E): retaining 75% of profit does not quite keep pace with ~15% loan growth, which is why the board holds an approval to raise up to ₹7,000 cr.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government still holds 81%, and must get to 75%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions doubled after the May-2026 OFS', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government: 93.1% → 89.3% (QIP) → 81.2% (OFS)', unit: 'Promoter (President of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 95, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees, treasury gains and write-off recoveries are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the bank\'s provisions and contingencies excluding the income-tax provision (FY23-FY26, standalone; FY22 not captured, so FY22 opex and ratios are blank). AUM = net advances (FY22 onward). NIM here is NII ÷ average advances, much higher than the bank\'s own NIM on interest-earning assets (3.07% FY26) because half the balance sheet is bonds and cash.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)', flag: { type: 'pct', th: 25 } },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies (ex-tax)', flag: { type: 'pct', th: 25 }, inverse: true },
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
  const B = fs.existsSync(path.join(__dirname, 'CENTRALBK.research.js')) ? require('./CENTRALBK.research') : null;
  const report = {
    symbol: 'CENTRALBK', listing: 'NSE: CENTRALBK · BSE: 532885', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
