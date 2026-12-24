// Authoring source for the Punjab National Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the note at the top of
// FEDERALBNK.ctx.js ('AUM' = consolidated net advances; fees, recoveries and treasury in other income; deposits +
// borrowings = funding). Part A (this file): chapters on reported financials. Part B: PNB.research.js + part2-6.
// Usage: node tools/authoring/PNB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PNB', 'research');
// As-of guard (added with the Q2FY27 update, 19-Oct-2026): after the initiation the text is frozen; tools/publish.js runs this file.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PNB: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Annual reports FY22-FY26 (consolidated), Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From near-zero profit to ₹18,000 crore in three years, almost all of it from lower provisions',
  blocks: [
    { p: 'Consolidated profit was ₹2,695 cr in FY21, ₹3,908 cr in FY22 and ₹3,359 cr in FY23, when provisions still took 2% of advances a year. It jumped to ₹9,157 cr in FY24 and ₹18,553 cr in FY25 as provisions collapsed from ₹18,071 cr to ₹1,150 cr while the bank kept recovering written-off loans (other income). FY26 profit was flat (₹18,467 cr): net interest income fell 1.4% as rate cuts repriced loans faster than deposits, and a one-time tax charge on moving to the new tax regime (₹5,083 cr of tax in Q1FY26) took the effective tax rate to 35%. FY26 ROE was {{fin.roe.11|pct}}.' },
    { pair: [
      { type: 'column', title: 'Profit: the provision cycle, not growth, made the jump', unit: 'Profit attributable to shareholders (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Attributable profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 3% to 15% and back to ~12-13%', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -15, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income stalled in FY25-26; other income filled the gap', unit: '₹ crore', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, recoveries, treasury)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: from 2.3% to 0.1%; ECL takes it back up from FY28E', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2.5, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. FY27E growth ({{F.epsGrowth.0|pct}}) is mostly the normal tax rate returning; FY28E slows ({{F.epsGrowth.1|pct}}) because expected-credit-loss (ECL) provisioning starts on 1-Apr-2027 and write-off recoveries fade. A bank earning ~12-13% on equity against a ~13% cost of equity is worth about book, not a large premium or discount to it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹20 lakh crore balance sheet, 85% funded by deposits, with ~13.5x assets to equity',
  blocks: [
    { p: 'At Mar-2026 the group had ₹20,33,331 cr of assets: ₹12,37,980 cr of advances (net of provisions), ₹5,23,515 cr of investments (mostly government securities held for the statutory liquidity ratio), ₹1,64,122 cr of cash and balances with the RBI and other banks. It was funded by ₹17,24,795 cr of deposits, ₹1,07,558 cr of borrowings, ₹51,005 cr of other liabilities (incl. ₹690 cr of minority interest) and ₹1,49,973 cr of shareholders\' equity (AR FY26 p.210). In the engine, deposits and borrowings are one funding line that balances the sheet; balances with other banks sit in "loans and other assets", as Screener groups them.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash with the RBI (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows ~11% a year; equity is a thin layer', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 50, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CRAR 18.13%, Tier 1 16.03% and CET1 14.52% at Jun-2026 (standalone; risk-weighted assets ₹9.18 lakh crore), up from 17.50% / 14.62% / 12.95% a year earlier, built from retained profit with no new equity since the Sep-2024 QIP (Q1FY27 deck p.33).' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 70.08%; domestic institutions are the main free-float holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Government stake: 73.15% → 70.08% with the Sep-2024 QIP', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Government of India (promoter)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic institutions up, retail down', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest earned" is all interest (advances, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (FY26 global NIM 2.57% on earning assets vs ~3.7% here). Other income (fees, write-off recoveries, treasury, share of associates) is shown below "NII less operating expenses" as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, recoveries, treasury, associates)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (before minorities)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances (%)', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (% of average advances)', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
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
  const B = fs.existsSync(path.join(__dirname, 'PNB.research.js')) ? require('./PNB.research') : null;
  const report = {
    symbol: 'PNB', listing: 'NSE: PNB · BSE: 532461', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
