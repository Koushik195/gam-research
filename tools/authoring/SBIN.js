// Authoring source for the State Bank of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's STANDALONE bank rows mapped as in the note at the top of
// FEDERALBNK.ctx.js ('AUM' = net advances; fees and treasury in other income; deposits + borrowings = funding). The
// subsidiaries are valued in the sum of the parts (SBIN.ctx.js; carried into the engine by SBIN.sotp.js).
// Part A (this file): chapters on reported financials. Part B: SBIN.research.js + part2-6.
// Usage: node tools/authoring/SBIN.js   (then node src/model.js SBIN)
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SBIN', 'research');
const SRC = { co: 'SBI results (FY22-FY26) via broker notes and press releases; Screener.in (standalone), GAM Research', est: 'Company, GAM Research estimates (FY27-29E), standalone' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 2.5x since FY22 as bad loans were cleaned up; from here growth slows to high single digits',
  blocks: [
    { p: 'Standalone profit rose from ₹31,676 cr in FY22 to ₹80,032 cr in FY26. Two things did it: net interest income grew 43% (₹1.21 lakh crore to ₹1.73 lakh crore) as advances rose 78%, and the cost of the old bad-loan cycle faded (gross NPA 3.97% → 1.49%). Provisions were ₹24,452 cr in FY22, fell to ₹4,914 cr in FY24 on write-backs, and settled at ₹17,538 cr (0.39% of advances) in FY26. The tailwinds are now spent: margins have come down from the FY23 peak (domestic NIM 3.58% → 3.03%), and credit cost has normalised. Q1FY27 profit grew 10% to ₹21,121 cr.' },
    { pair: [
      { type: 'column', title: 'Profit: the clean-up years are behind it', unit: 'Standalone net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at ~17% (our basis) and drifts to ~15%', unit: 'Return on average equity, standalone (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -5, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income is the engine; other income adds ~40% on top', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: FY24 was the unusual year', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 0.8, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} (average total equity incl. revaluation reserves; SBI reports ~18% on its own basis). FY27E includes a ~₹7,000 cr pre-tax gain on the SBI Funds Management stake sale; without it FY27E profit would be ~₹5,200 cr lower. Underneath, growth slows to high single digits as margins edge down and credit cost drifts up from its low.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹76 lakh crore balance sheet: ₹60 lakh crore of deposits, ~14x assets to equity',
  blocks: [
    { p: 'At Mar-2026 SBI (standalone) had ₹76.2 lakh crore of assets: ₹48.8 lakh crore of net advances, ₹18.0 lakh crore of investments (mostly government securities held for the statutory liquidity ratio) and the rest in cash, balances with the RBI and other assets. It was funded by ₹59.8 lakh crore of deposits, ₹7.3 lakh crore of borrowings, ₹3.7 lakh crore of other liabilities and ₹5.4 lakh crore of shareholders\' equity (Screener, standalone). In the engine, deposits and borrowings are one funding line that balances the sheet.' },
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
      { type: 'stacked', title: 'Funding grows with the book; equity jumps with the Jul-2025 QIP', unit: 'Lakh crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.00001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.00001, fmt: 'n1' }], minLabel: 2, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CET1 rose from 10.81% (Mar-2025) to 12.29% (Mar-2026) with the ₹25,000 cr QIP and retained profit, and to 12.9% at Jun-2026 (MOSL); CRAR 15.67% (SBI press release, 7-Aug-2026). Leverage at ~14x assets to equity is higher than private peers (~8-10x), which is why SBI earns ~1.1% on assets but ~16-18% on equity.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 55.5%; domestic institutions own a quarter',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up, foreign funds flat at ~11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Government stake: 57.5% to 55.5% after the QIP', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 50, max: 60, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (standalone bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s standalone bank layout, rebuilt into a lender income statement. "Interest income" is all interest earned (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than SBI\'s own figures (domestic NIM 3.03% in FY26 on earning assets vs ~3.8% here). Other income (fees, forex, treasury, recoveries, dividends from subsidiaries) is shown below pre-provision profit as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax. FY24 opex includes the ₹7,100 cr one-time pension/wage charge.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end, standalone)', flag: { type: 'pct', th: 20 }, hl: true },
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
      { key: 'expenses', name: 'Opex + provisions', yoy: true, flag: { type: 'pct', th: 25 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./SBIN.sotp').syncSotp();
  const B = fs.existsSync(path.join(__dirname, 'SBIN.research.js')) ? require('./SBIN.research') : null;
  const report = {
    symbol: 'SBIN', listing: 'NSE: SBIN · BSE: 500112', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
