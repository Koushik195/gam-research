// Authoring source for the Indian Bank initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the `lender`
// engine (src/forecast-lender.js) with Screener's bank rows mapped as in the note at the top of FEDERALBNK.ctx.js
// ('AUM' = consolidated net advances; fees and treasury in other income; deposits + borrowings = funding). PSU-bank set:
// SBIN.ctx.js / SBIN.psuset.js. Part A (this file): chapters on reported financials. Part B: INDIANB.research.js + part2-6.
// Usage: node tools/authoring/INDIANB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INDIANB', 'research');
const SRC = { co: 'Annual reports FY21-FY26 (consolidated), Screener.in (consolidated), GAM Research', est: 'Company, GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit almost quadrupled in five years as bad-loan costs vanished; that tailwind is now spent',
  blocks: [
    { p: 'Consolidated profit rose from ₹3,151 cr in FY21 (the first year after the Allahabad Bank merger) to ₹11,707 cr in FY26. Almost all of the gain came from one line: provisions fell from 2.5% of advances in FY22 to 0.58% in FY26 as the merged book was cleaned up and coverage reached 98%. Net interest income grew ~11% a year, broadly with the loan book. FY26 profit was held back by a one-off ₹767 cr loss when an associate rural bank (Saptagiri Grameena) was merged into another bank\'s RRB; without it, consolidated profit would have been ~₹12,470 cr. ROE on consolidated book was {{fin.roe.11|pct}} in FY26 (the company reports 19.5% on its smaller regulatory net worth).' },
    { pair: [
      { type: 'column', title: 'Profit: FY21 ₹3,151 cr → FY26 ₹11,707 cr; ~10% a year from here', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.patAttrib', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at 17% in FY25; we see it easing toward 14%', unit: 'Return on average equity, consolidated (%)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income and other income both compound', unit: '₹ crore', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury, recoveries)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost fell from 2.5% to 0.6%: the whole profit story', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 3, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. Growth now has to come from the loan book (+12-13% a year) at a flat margin, because credit cost cannot fall further: it rises a little as the bank builds expected-credit-loss (ECL) buffers, and recoveries from loans written off years ago (₹2,335 cr of income in FY26) will shrink. Profit growth slows from ~35-40% a year (FY21-FY25) to ~8-12%.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹9.9 lakh crore balance sheet funded 83% by deposits, at ~12x assets to equity',
  blocks: [
    { p: 'At Mar-2026 the group had ₹9,91,553 cr of assets: ₹6,54,888 cr of advances (net of provisions), ₹2,47,682 cr of investments (mostly government securities held for the statutory liquidity ratio), ₹34,055 cr of cash and balances with the RBI and ~₹31,500 cr with other banks. It was funded by ₹8,27,654 cr of deposits, ₹46,807 cr of borrowings, ₹37,049 cr of other liabilities and ₹80,043 cr of shareholders\' equity. In the engine, deposits and borrowings are one funding line that balances the sheet.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '{{fin.aum.6|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.6|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments + cash (liquidity)', '{{fin.liquidity.6|num}}', '{{fin.liquidity.9|num}}', '{{fin.liquidity.10|num}}', '{{fin.liquidity.11|num}}'],
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.6|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Assets ÷ equity (x)', '{{fin.assetsToEquity.6|n1}}', '{{fin.assetsToEquity.9|n1}}', '{{fin.assetsToEquity.10|n1}}', '{{fin.assetsToEquity.11|n1}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity built only from profit since the 2023 QIP', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 40, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CRAR 17.58% and CET1 16.51% at Jun-2026 (standalone), built from retained profit; risk-weighted assets were ₹4.50 lakh crore, only 66% of gross advances because a quarter of the book is agriculture (24% risk density) and much of the rest is rated A or better. The bank repaid ₹2,000 cr of AT1 and ₹3,000 cr of Tier 2 bonds in FY26 and still raised CET1 by ~100bp.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the government owns 73.84%; mutual funds hold most of the rest',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds edging up, domestic institutions steady', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake flat at 73.84% since the Dec-2023 QIP', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government of India', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest earned" is all interest (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 3.24% in FY26 on earning assets vs ~4.4% here). Other income (fees, forex, PSLC commission, treasury, recoveries) is shown below "NII less operating expenses" as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax. FY21 onward includes the merged Allahabad Bank.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Interest earned' },
      { key: 'interest', name: 'Interest expended' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'NII less operating expenses' },
      { key: 'otherIncome', name: 'Other income (fees, treasury, recoveries)', flag: { type: 'pct', th: 25 } },
      { key: 'provisions', name: 'Provisions and contingencies (excl. tax)', flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after associates)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Deposits + borrowings' },
      { key: 'nim', name: 'NII ÷ average advances (%)', fmt: 'pct', flag: { type: 'bps', th: 40 } },
      { key: 'creditCost', name: 'Credit cost (% of average advances)', fmt: 'pct', flag: { type: 'bps', th: 50 }, inverse: true },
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
  const B = fs.existsSync(path.join(__dirname, 'INDIANB.research.js')) ? require('./INDIANB.research') : null;
  const report = {
    symbol: 'INDIANB', listing: 'NSE: INDIANB · BSE: 532814', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
