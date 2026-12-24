// Authoring source for the Bank of Baroda initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the note at the top of
// FEDERALBNK.ctx.js ('AUM' = consolidated net advances; fees and treasury in other income; deposits + borrowings
// = funding). PSU-bank set: SBIN.ctx.js / SBIN.psuset.js. Part A (this file): chapters on reported financials.
// Part B: BANKBARODA.research.js + part2-6. Usage: node tools/authoring/BANKBARODA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'BANKBARODA', 'research');
const SRC = { co: 'Analyst presentations Q4FY22-Q1FY27 (consolidated), Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up thirteen-fold since FY21; FY27E dips on the settlement, FY28E recovers',
  blocks: [
    { p: 'Consolidated profit attributable to shareholders rose from ₹1,548 cr in FY21 to ₹20,716 cr in FY25 as advances doubled and provisions fell from ₹16,876 cr to ₹10,280 cr. FY26 was flat (₹19,846 cr): NII grew only 5.6% as loan yields repriced down after the rate cuts and treasury gains fell. FY27E carries the ₹5,680 cr NMC settlement (₹4,250 cr after tax); without it, our FY27E profit would be about ₹4,250 cr higher. FY28E-FY29E absorb ~13bp of extra credit cost for ECL.' },
    { pair: [
      { type: 'column', title: 'Profit: from ₹1.5k cr to ₹20k cr, a dip in FY27E', unit: 'Profit attributable to shareholders (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Attributable profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at ~17% in FY24; ~12% in our forecast', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -5, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income and other income', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury, recoveries)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: from 1.9% to under 1%', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 2, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. FY27E is depressed by the settlement; FY28E EPS growth ({{F.epsGrowth.1|pct}}) is mostly its reversal. Underneath, NII grows with the loan book, other income lags, and ECL lifts credit cost: ROE settles near 12%, below our 13.1% cost of equity.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹21 lakh crore balance sheet funded 80% by deposits, at ~13x assets to equity',
  blocks: [
    { p: 'At Mar-2026 the group had ₹21,01,502 cr of assets: ₹14,40,458 cr of loans and advances, ₹4,35,778 cr of investments (mostly government securities held for the statutory liquidity ratio), ₹1,60,823 cr of cash and balances with the RBI and other banks, and ₹12,197 cr of fixed assets. It was funded by ₹16,75,895 cr of deposits, ₹1,70,296 cr of borrowings, ₹87,944 cr of other liabilities and provisions, ₹1,498 cr of minority interest and ₹1,65,869 cr of shareholders\' equity (consolidated, Q4FY26 presentation p.45). In the engine, deposits and borrowings are one funding line that balances the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.7|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.7|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding (deposits + borrowings) grows with the book', unit: 'Lakh crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.00001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.00001, fmt: 'n1' }], minLabel: 0.5, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CRAR 16.30% and CET1 13.90% at Jun-2026 (standalone; consolidated CRAR 16.70%), before the ECL transition (~110bp of CRAR) and any equity raise.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government holds 64%; foreign funds have trimmed, domestic institutions added',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds down, domestic institutions up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake unchanged at 63.97%', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest income" is all interest earned (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 2.89% in FY26 on earning assets vs 3.9% here). Other income (fees, forex, treasury, recoveries; and in FY27E the NMC settlement, as Screener nets it) is shown below the NII-less-opex line as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax. Net profit includes the share of associates.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries; exceptional items)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (before minorities)', hl: true, flag: { type: 'pct', th: 25 } },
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
  const B = fs.existsSync(path.join(__dirname, 'BANKBARODA.research.js')) ? require('./BANKBARODA.research') : null;
  const report = {
    symbol: 'BANKBARODA', listing: 'NSE: BANKBARODA · BSE: 532134', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
