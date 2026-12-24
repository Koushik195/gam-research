// Authoring source for the City Union Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the bank-set note at the top of
// FEDERALBNK.ctx.js (AUM = net advances; funding = deposits + borrowings; fees, treasury and recoveries in other income).
// Part A (this file): chapters built on reported financials. Part B (CUB.research.js + part2-6, shared CUB.ctx.js)
// adds the research chapters. Usage: node tools/authoring/CUB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CUB', 'research');
const SRC = { co: 'City Union Bank presentations (Q4FY20-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 2.2x in five years, ROE back to 13-14%, but never above it',
  blocks: [
    { p: 'CUB earned ₹1,326 cr in FY26, up from ₹593 cr in FY21, and its book value per share rose from ₹59 to ₹107 (bonus-adjusted). The path shows the bank\'s character: profit fell 30% in FY20 when the bank provided heavily for MSME stress and Covid (provisions ₹755 cr, 2.3% of advances), then recovered for six straight years as loan losses fell from 1.5-2.3% of advances (FY20-FY23) to ~0.5-0.65% (FY24-FY26). Loan growth was slow (4-12% a year in FY20-FY24, 14% in FY25) and accelerated to 26% in FY26. ROE has stayed between 12% and 14% since FY22: high capital (Tier-I ~21%) caps it.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹593 cr (FY21) to ₹1,326 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.est },
      { type: 'line', title: 'ROE: 15% before Covid, 12-14% since, ~14% in our forecasts', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 6, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII grew only 1.5x in five years, then +22% in FY26', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, recoveries, treasury): ~27% of NII + other income', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** CUB is a steady, conservatively run bank whose profit growth since FY21 came mostly from lower loan losses, not from growth. That source is nearly used up (provisions are already ~0.5% of advances). From here profit has to come from loan growth (26% in FY26, 25% in Q1FY27) and operating leverage. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: better than FY22-26, but not the 15%+ of the pre-2019 years.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹97,000 crore balance sheet, 81% funded by deposits, with Tier-I capital of 21%',
  blocks: [
    { p: 'At Mar-2026 CUB had ₹97,024 cr of assets: ₹65,875 cr of net advances, ₹18,987 cr of investments (95% in government securities for the statutory liquidity ratio and 69% held to maturity at Jun-2026), ₹8,927 cr of cash and bank balances and ~₹3,200 cr of fixed and other assets. It was funded by ₹78,308 cr of deposits, ₹5,327 cr of borrowings (refinance and other borrowings, up from ₹2,169 cr), ₹2,825 cr of other liabilities and ₹10,565 cr of equity. Assets are 9.2x equity; Tier-I capital is 20.8% of risk-weighted assets (21.0% in Jun-2026), among the highest of Indian banks.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Shareholders\' equity', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Total assets ÷ equity (x)', '{{fin.assetsToEquity.7|n2}}', '{{fin.assetsToEquity.9|n2}}', '{{fin.assetsToEquity.10|n2}}', '{{fin.assetsToEquity.11|n2}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Deposits + borrowings vs equity: leverage rises as growth returns', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 10, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is mostly deposits raised minus loans made, so it says little about quality. What matters is capital. With a ~15% payout, equity grows ~13% a year in our forecasts while advances grow 17-19%, so assets ÷ equity rises from {{fin.assetsToEquity.11|n1}}x to {{F.assetsToEquity.2|n1}}x by FY29E. Tier-I would still be ~18% on our rough arithmetic (the engine does not model risk-weighted assets): CUB has more capital than it needs, which is why its ROE is lower than its ROA suggests.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; domestic funds own 45%, foreign funds have sold down to 19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 32% to 45% in 2½ years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail and other public holders: ~37%', unit: 'Public holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 30, max: 45, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s bank layout mapped into our lender model: total income = interest earned (on loans, investments and inter-bank lending); interest expense = interest expended on deposits and borrowings; operating expenses include depreciation; provisions = provisions and contingencies (excluding tax). Other income (fees, recoveries from written-off loans and treasury gains) is shown separately. Advances are net advances at March; deposits + borrowings are the funding line, so "cost of funds" is on both. EPS and book per share are adjusted for the Jun-2026 1:3 bonus.' },
    { statement: { title: 'Bank P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees + recoveries + treasury)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹, bonus-adjusted)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances %', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average advances) %', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expended' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'CUB.research.js')) ? require('./CUB.research') : null;
  const report = {
    symbol: 'CUB', listing: 'NSE: CUB · BSE: 532210', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
