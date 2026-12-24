// Authoring source for the Bank of Maharashtra initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the note at the top of
// FEDERALBNK.ctx.js ('AUM' = net advances; fees, treasury and recoveries in other income; deposits + borrowings =
// funding). Part A (this file): chapters on reported financials. Part B: MAHABANK.research.js + part2-6.
// Usage: node tools/authoring/MAHABANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'MAHABANK', 'research');
const SRC = { co: 'Annual reports, Q4FY24 investor presentation, Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From three loss years to a 23% ROE: profit up twelvefold since FY21; we expect ROE to ease to ~18-21% as tax normalises',
  blocks: [
    { p: 'Bank of Maharashtra lost money in FY17, FY18 and FY19 and spent 2017-2019 under the RBI\'s Prompt Corrective Action (PCA) framework. Since then profit has risen from ₹571 cr (FY21) to ₹7,017 cr (FY26, Screener consolidated) as advances almost tripled, net NPA fell from ~1% to 0.13% and a low-cost deposit base (CASA above 50%) kept margins the highest among PSU banks. ROE reached {{fin.roe.11|pct}} in FY26. Two things flattered it: a tax rate of only 3.5% (FY25) and 10.7% (FY26), because tax losses from the bad years were still being used up, and the release of COVID-era provisions. Both fade from here.' },
    { pair: [
      { type: 'column', title: 'Profit: twelvefold in five years; slower growth ahead as tax rises', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at ~23% in FY24-FY26 and eases to ~18% by FY29E', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 26, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income compounds with the book; other income lags', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury, recoveries)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Tax rate: from near zero to the full 25% by FY29E (our assumption)', unit: 'Tax ÷ profit before tax (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Tax rate', ref: 'fin.taxRate', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in (realigned), AR FY26; GAM estimates' },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E (growth {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}}) and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Pre-tax profit grows 13-16% a year, but the tax rate rising from ~11% to 25% takes most of that away. This is still a very profitable bank: an 18% ROE is well above our 13.1% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹4.3 lakh crore balance sheet funded 82% by deposits, at ~13x assets to equity',
  blocks: [
    { p: 'At Mar-2026 the bank had ₹4,27,471 cr of assets (Screener consolidated): ₹2,88,104 cr of net advances, ₹1,01,588 cr of investments (mostly government securities held for the statutory liquidity ratio) and cash and balances with the RBI and other banks. It was funded by ₹3,50,538 cr of deposits, ₹35,234 cr of borrowings (up from ₹7,719 cr two years earlier as loans outgrew deposits), ₹8,475 cr of other liabilities and ₹33,225 cr of shareholders\' equity. Assets are ~13x equity, more leverage than the private banks (~10x) but normal for a PSU bank. In the engine, deposits and borrowings are one funding line that balances the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore, consolidated)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity jumps with the FY25 QIP', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 20, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CRAR 18.64% and CET1 15.56% at Jun-2026 (18.36% / 14.59% at Mar-2026; risk-weighted assets ₹2.10 lakh crore, AR FY26 p.122). CET1 fell 1.2 points in FY26 as risk-weighted assets grew 25%: growth of 16-18% a year consumes capital faster than the bank retains it once tax is normal, which is why the board wants ₹5,000 cr of new equity.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government owns 73.6%; the free float has doubled since 2023 through three QIPs and an OFS',
  blocks: [
    { pair: [
      { type: 'line', title: 'Government stake: 86.5% → 73.6% in two years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 60, max: 95, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Institutions took the new float', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs (incl. LIC)', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest income" is all interest earned (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 3.90% in FY26 on its basis vs ~5.2% here). Other income (fees, treasury, recoveries) is shown below pre-provision profit as the engine does, so our "NII less operating expenses" excludes it; add the two for the bank\'s operating profit. Provisions exclude tax (FY24 tax moved out of Screener\'s expenses: MAHABANK.patch.js).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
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
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener bank layout, consolidated)', rows: [
      { key: 'sales', name: 'Interest earned', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'MAHABANK.research.js')) ? require('./MAHABANK.research') : null;
  const report = {
    symbol: 'MAHABANK', listing: 'NSE: MAHABANK · BSE: 532525', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
