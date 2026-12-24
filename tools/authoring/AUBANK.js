// Authoring source for the AU Small Finance Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on
// the `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the bank-set note at the top of
// FEDERALBNK.ctx.js (AUM = net advances; funding = deposits + borrowings; fees and treasury in other income).
// Part A (this file): chapters built on reported financials. Part B (AUBANK.research.js + part2-6, shared
// AUBANK.ctx.js) adds the research chapters. Usage: node tools/authoring/AUBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AUBANK', 'research');
const SRC = { co: 'AU SFB presentations (Q4FY21-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 2.3x in five years, but ROE fell from the low 20s to 14% before recovering',
  blocks: [
    { p: 'AU earned ₹2,641 cr in FY26, up from ₹1,130 cr in FY22, and its book value per share rose from ₹119 to ₹267 (bonus-adjusted). The path was not smooth. ROE fell from 16% in FY22 to 13% in FY24 as funding costs rose faster than loan yields and the bank kept investing in branches, cards and technology; it stayed at ~14% in FY25-26 because the Fincare merger (Apr-2024) brought a microfinance book into the worst microfinance cycle in a decade, and loan losses jumped from 0.6% of advances in FY24 to 2.0% in FY25. FY26 was the recovery year (profit +25%), and Q1FY27 (profit +37%, ROE 15.6%) shows it continuing.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹1,130 cr (FY22) to ₹2,641 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'ends', source: SRC.est },
      { type: 'line', title: 'ROE: down to 13-14% in FY24-26, back above 16% in our forecasts', unit: 'Return on average equity (%); FY21 incl. the Aavas stake-sale gain', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 8, max: 24, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'NII has grown 3.9x in five years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Other income (fees + treasury) is ~25% of total income', unit: 'Other income (₹ crore); FY21 incl. ₹651 cr Aavas gain', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Other income', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** AU is a high-growth bank whose returns have been held back by three things at once: deposit costs as a small finance bank, heavy investment ahead of a universal-bank licence, and a microfinance book bought at the wrong time. The first and third are improving (cost of funds 6.48% in Q1FY27 vs 7.08% a year earlier; slippages −22% YoY). We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E: better than FY24-26, but not the 20%+ of AU\'s NBFC years.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹1.9 lakh crore balance sheet, 80% funded by deposits',
  blocks: [
    { p: 'At Mar-2026 AU had ₹1.92 lakh cr of assets: ₹1.34 lakh cr of net advances, ₹44,794 cr of investments (mostly government securities held for the statutory liquidity ratio and the liquidity coverage ratio), ₹8,523 cr of cash and bank balances and ~₹4,000 cr of fixed and other assets. It was funded by ₹1.53 lakh cr of deposits, ₹13,872 cr of borrowings (mostly refinance from SIDBI/NABARD/NHB and Tier-II bonds), ₹5,291 cr of other liabilities and ₹19,973 cr of shareholders\' equity. Assets are 9.6x equity, normal for a bank; Tier-I capital is 16.9% of risk-weighted assets (17.1% in Jun-2026).' },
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
      { type: 'stacked', title: 'Deposits + borrowings vs equity: leverage creeps up', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 20, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** for a bank, operating cash flow is the difference between deposits raised and loans made, so it says little about quality. What matters is capital. With a token dividend, equity grows with profit (~16-17% a year in our forecasts) while we expect advances to grow 21-23%, so assets ÷ equity rises from {{fin.assetsToEquity.11|n1}}x to {{F.assetsToEquity.2|n1}}x by FY29E. On a ~61% risk-weight density that still leaves Tier-I around 15% (our estimate, not modelled by the engine), above the regulatory floor, but it is why we treat an equity raise as a risk to watch.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: founder-promoters 22.7%, domestic funds have taken over from foreign ones',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions up from 23% to 33% in two years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake diluted by the Fincare merger', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 20, max: 27, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s bank layout mapped into our lender model: total income = interest earned (on loans, investments and inter-bank lending); interest expense = interest expended on deposits and borrowings; operating expenses include depreciation; provisions = provisions and contingencies (excluding tax). Other income (fees, commissions and treasury gains) is shown separately and sits below pre-provision profit in the engine. Advances are net advances at March; deposits + borrowings are the funding line, so "cost of funds" is on both.' },
    { statement: { title: 'Bank P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'otherIncome', name: 'Other income (fees + treasury)' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'provisions', name: 'Provisions and contingencies', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances %', fmt: 'pct', flag: { type: 'bps', th: 60 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average advances) %', fmt: 'pct', flag: { type: 'bps', th: 60 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'AUBANK.research.js')) ? require('./AUBANK.research') : null;
  const report = {
    symbol: 'AUBANK', listing: 'NSE: AUBANK · BSE: 540611', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
