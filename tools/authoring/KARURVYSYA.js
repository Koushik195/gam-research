// Authoring source for the Karur Vysya Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the bank-set note at the top of
// FEDERALBNK.ctx.js (AUM = net advances; funding = deposits + borrowings; fees, treasury and recoveries in other income).
// Part A (this file): chapters built on reported financials. Part B (KARURVYSYA.research.js + part2-6, shared
// KARURVYSYA.ctx.js) adds the research chapters. Usage: node tools/authoring/KARURVYSYA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KARURVYSYA', 'research');
const SRC = { co: 'Karur Vysya Bank presentations (Q4FY19-Q1FY27), annual reports FY18 and FY21, Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 7x in five years as loan losses fell; ROE from 5% to 19%',
  blocks: [
    { p: 'KVB earned ₹2,510 cr in FY26, up from ₹359 cr in FY21 and ₹211 cr in FY19, and book value per share rose from ₹73 to ₹146 (bonus-adjusted). The path is a turnaround, not a steady compounding story: after a corporate and MSME bad-loan cycle, provisions were 3% of advances in FY18-FY20 and profit fell to an ROE of ~3%. Since FY21 the bank wrote off and recovered old bad loans (gross NPAs ₹4,143 cr in FY21 to ₹744 cr in FY26), provisions fell to ~0.8% of advances, loans grew 14-17% a year from FY23 and ROE climbed every year to 19% on our basis (company 17.8%).' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹211 cr (FY19) to ₹2,510 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.est },
      { type: 'line', title: 'ROE: 3-5% in FY19-21, 19% in FY26, ~16-18% in our forecasts', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 22, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII doubled in five years (₹2,359 cr to ₹4,938 cr)', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees, write-off recoveries, treasury): ~30% of net revenue', unit: 'Other income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** most of KVB\'s profit growth since FY21 came from lower loan losses and from recovering loans it had already written off. Both are finite: gross NPAs are down to 0.74% and the written-off pool shrinks every year. From here profit has to come from loan growth (17% a year) and margins, which management guides lower (FY27 NIM 3.7-3.8% vs 4.26% in Q1). We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: still high, but past its peak.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.37 lakh crore balance sheet, 85% funded by deposits, with Tier-I capital of ~18%',
  blocks: [
    { p: 'At Mar-2026 KVB had ₹1,36,603 cr of assets: ₹98,191 cr of net advances, ₹29,020 cr of investments (mostly government securities for the statutory liquidity ratio; 68% held to maturity at Jun-2026), ₹5,302 cr of cash and bank balances and ~₹4,090 cr of fixed and other assets. It was funded by ₹1,15,666 cr of deposits, ₹2,623 cr of borrowings, ₹4,207 cr of other liabilities and ₹14,107 cr of equity. Assets are 9.7x equity; Tier-I capital was 17.72% of risk-weighted assets (17.98% at Jun-2026) against a minimum of ~9.5% including buffers.' },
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
      { type: 'stacked', title: 'Deposits + borrowings vs equity', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 10, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is mostly deposits raised minus loans made, so it says little about quality. What matters is capital. With an ~11% payout, equity grows ~16% a year in our forecasts, about as fast as advances (15-17%), so assets ÷ equity stays near {{fin.assetsToEquity.11|n1}}x ({{F.assetsToEquity.2|n1}}x in FY29E). KVB can fund its growth from retained profit; the engine does not model risk-weighted assets, so Tier-I is not forecast.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no controlling owner; domestic funds own 41%, foreign funds 18%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 35% to 41% in 2½ years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail and other public holders: 47% to 39%', unit: 'Public holding (%)', x: 'SH.periods', series: [{ name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s bank layout mapped into our lender model: total income = interest earned (on loans, investments and inter-bank lending); interest expense = interest expended on deposits and borrowings; operating expenses include depreciation; provisions = provisions and contingencies (excluding tax). Other income (fees, recoveries from written-off loans and treasury gains) is shown separately. Advances are net advances at March (history from FY17); deposits + borrowings are the funding line, so "cost of funds" is on both. EPS and book per share are adjusted for the Aug-2025 1:5 bonus.' },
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
      { key: 'expenses', name: 'Opex + provisions', yoy: true, flag: { type: 'pct', th: 30 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'KARURVYSYA.research.js')) ? require('./KARURVYSYA.research') : null;
  const report = {
    symbol: 'KARURVYSYA', listing: 'NSE: KARURVYSYA · BSE: 590003', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
