// Authoring source for the Yes Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js) with Screener's bank rows (no bank layout in the engine; see the note at the
// top of FEDERALBNK.ctx.js). Part A (this file): chapters built on reported financials (Screener consolidated).
// Part B (YESBANK.research.js + part2-6, shared YESBANK.ctx.js) adds the research chapters.
// Usage: node tools/authoring/YESBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'YESBANK', 'research');
const SRC = { co: 'Company results and presentations (FY23-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From a ₹16,433 cr loss to ₹3,512 cr profit in six years, but ROE is still single-digit and only reaches ~10% by FY29E',
  blocks: [
    { p: 'Yes Bank earned ROE of 18-20% from FY16 to FY18 by lending fast to corporates; that book went bad. FY19 profit fell to ₹1,709 cr, FY20 brought a ₹16,433 cr loss (consolidated) and the RBI reconstruction, and FY21 another ₹3,489 cr loss. Since FY22 the bank has been profitable every year, but slowly: ₹1,064 cr (FY22), ₹736 cr (FY23), ₹1,285 cr (FY24), ₹2,447 cr (FY25) and ₹3,512 cr (FY26). ROE was 2-3% in FY22-FY24 and 7.1% in FY26 on Screener\'s consolidated numbers. Per share the picture is weaker still: the 2020 rescue and the 2020-2024 equity issues multiplied the share count fourteen-fold, so FY26 EPS was ₹1.12 against ₹18.38 in FY18.' },
    { pair: [
      { type: 'column', title: 'Net profit: two loss years, then a slow climb', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: ~18% before the collapse, single digits since', unit: 'Net profit ÷ average equity (%)', x: 'fin.labels', from: 'FY16', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -70, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII has grown only ~8% a year since FY22', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, treasury, recoveries) is ~40% of net income', unit: 'Screener other income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast profit of ₹{{F.pat.0|num}} cr / ₹{{F.pat.1|num}} cr / ₹{{F.pat.2|num}} cr for FY27-29E (EPS ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}}) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}, against a 13.4% cost of equity. The growth comes from margins and costs, not from lower provisions: the security-receipt write-backs that flattered FY25-FY26 run off.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹4.7 lakh crore balance sheet: rebuilt deposits, a big bond book and still-costly priority-sector placements',
  blocks: [
    { p: 'At Mar-2026 Yes Bank had ₹4.70 lakh cr of assets (consolidated): ₹2,73,445 cr of advances (58% of assets), ₹87,755 cr of investments (mostly government bonds for the statutory liquidity ratio) and ~₹1.06 lakh cr of other assets, which include cash, balances with the RBI and ₹27,931 cr of low-yield deposits placed with NABARD and others in lieu of priority-sector shortfalls (6.0% of assets). It was funded by ₹3,18,969 cr of deposits, ₹65,451 cr of borrowings, ₹34,626 cr of other liabilities and ₹51,158 cr of equity (10.9% of assets). Deposits had fallen by half in the 2020 run (₹2,27,558 cr at Mar-19 to ₹1,05,311 cr at Mar-20) and took until FY24 to pass the old peak.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-20', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26', 'Mar-27E'], rows: [
      ['Advances (AUM)', '{{fin.aum.5|num}}', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}'],
      ['Shareholders\' equity', '{{fin.netWorth.5|num}}', '{{fin.netWorth.7|num}}', '{{fin.netWorth.9|num}}', '{{fin.netWorth.10|num}}', '{{fin.netWorth.11|num}}', '{{F.netWorth.0|num}}'],
      ['Deposits + borrowings', '{{fin.borrowings.5|num}}', '{{fin.borrowings.7|num}}', '{{fin.borrowings.9|num}}', '{{fin.borrowings.10|num}}', '{{fin.borrowings.11|num}}', '{{F.borrowings.0|num}}'],
      ['Investments + cash', '{{fin.liquidity.5|num}}', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}', '{{F.liquidity.0|num}}'],
      ['Total assets', '{{fin.totalAssets.5|num}}', '{{fin.totalAssets.7|num}}', '{{fin.totalAssets.9|num}}', '{{fin.totalAssets.10|num}}', '{{fin.totalAssets.11|num}}', '{{F.totalAssets.0|num}}'],
      ['Equity ÷ advances (%)', '{{fin.equityToAum.5|pct}}', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}', '{{F.equityToAum.0|pct}}'],
    ], source: 'Screener.in (consolidated); company advances; GAM estimates for Mar-27E. Investments + cash = Screener investments + cash equivalents (balances with banks and RIDF deposits sit in other assets).' } },
    { pair: [
      { type: 'stacked', title: 'Funding halved in the 2020 run and has been rebuilt', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 30, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with loans and deposits', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the net of loan growth and deposit growth, so it says little. What matters is capital: CET1 was 13.8% at Mar-26 and 14.0% at Jun-26 (CRAR 15.1%), with a deferred tax asset that adds to CET1 as it is used. The engine does not model risk-weighted assets (73.2% of total assets at Jun-26); on equity ÷ advances the bank stays at ~{{F.equityToAum.2|pct}} by FY29E with no new equity and no dividends.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; SMBC replaced SBI and the rescue banks as the anchor in 2025',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign holding doubled when SMBC bought in (Sep-2025)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Retail shareholders: ~58 lakh', unit: 'Public (non-institutional) holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 20, max: 45, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format on Screener\'s bank rows)',
  blocks: [
    { p: 'Screener\'s bank layout rebuilt into a lender income statement. Total income = interest earned on advances, investments and balances (fees are in other income on Screener, so the fee line is empty); operating expenses include depreciation; provisions are the company\'s non-tax provisions (standalone, net of security-receipt write-backs), FY22-FY26 only, so earlier opex and credit cost are blank. AUM = net advances (FY21 not captured, so FY21-FY22 ratios on average advances are blank). NIM here is NII ÷ average advances, higher than the bank\'s own NIM on interest-earning assets (2.6% FY26).' },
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
  const B = fs.existsSync(path.join(__dirname, 'YESBANK.research.js')) ? require('./YESBANK.research') : null;
  const report = {
    symbol: 'YESBANK', listing: 'NSE: YESBANK · BSE: 532648', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
