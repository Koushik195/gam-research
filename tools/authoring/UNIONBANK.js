// Authoring source for the Union Bank of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis), on the
// `lender` engine (src/forecast-lender.js) with Screener's bank rows mapped as in the note at the top of
// FEDERALBNK.ctx.js ('AUM' = consolidated net advances; fees and treasury in other income; deposits + borrowings
// = funding). PSU-bank set: note at the top of SBIN.ctx.js. Part A (this file): chapters on reported financials.
// Part B: UNIONBANK.research.js + part2-6. Usage: node tools/authoring/UNIONBANK.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'UNIONBANK', 'research');
const SRC = { co: 'Screener.in (consolidated); Aug-2026 roadshow presentation (consolidated statements FY24-FY26); GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From three loss years to a ₹19,000 cr profit: the clean-up is done, and FY27 is the first year it gets harder',
  blocks: [
    { p: 'Union Bank lost money in FY18, FY19 and FY20 (consolidated ₹-5,212 cr, ₹-2,922 cr, ₹-3,121 cr) as bad loans peaked; the Apr-2020 merger with Andhra Bank and Corporation Bank doubled the balance sheet in the middle of that. Profit then rose every year: ₹2,863 cr in FY21, ₹8,512 cr in FY23, ₹19,430 cr in FY26, as provisions fell from bad-loan clean-up levels, write-offs came back as recoveries, and three equity raises rebuilt capital. ROE went from 6% (FY21) to 15-17% (FY24-FY26). FY26 profit grew only 8%: net interest income fell 1% as rate cuts cut loan yields faster than deposit costs, and the gain came from low provisions ({{fin.creditCost.11|pct}} of advances) and other income.' },
    { pair: [
      { type: 'column', title: 'Profit: from losses to ₹19,000 cr; FY27E dips on ECL provisions', unit: 'Consolidated net profit (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE peaked at 17% in FY25; we see 13-14%', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -25, max: 20, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income flat for three years; other income did the work', unit: '₹ crore', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net interest income', ref: 'fin.nii', fmt: 'num' }, { name: 'Other income (fees, treasury, recoveries)', ref: 'fin.otherIncome', fmt: 'num' }], labels: 'none', source: SRC.est },
      { type: 'line', title: 'Credit cost: FY26 was unusually low; ECL lifts FY27-28E', unit: 'Provisions ÷ average advances (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', min: 0, max: 1.2, source: SRC.est },
    ] },
    { callout: '**Our view:** we forecast EPS of ₹{{F.eps.0|n2}} / {{F.eps.1|n2}} / {{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}. FY27E profit falls ({{F.patGrowth.0|pct}}) because we put the ~₹6,000 cr expected-credit-loss (ECL) top-up through provisions over FY27-28E, and because ~₹5,600 cr of FY26 other income (recoveries from written-off loans and interest on tax refunds) will not repeat in full. NII grows with loans (+12%) and a stable margin. A ~13% ROE is about Union\'s 13.1% cost of equity: on its own numbers the bank is worth roughly book, not a large discount or premium.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹15.9 lakh crore balance sheet, 83% funded by deposits; capital is the strongest it has been',
  blocks: [
    { p: 'At Mar-2026 the group had ₹15,87,503 cr of assets: ~₹10.57 lakh cr of net advances, ₹3.44 lakh cr of investments (mostly government securities for the statutory liquidity ratio) and cash. It was funded by ₹13,09,759 cr of deposits, ₹77,798 cr of borrowings, ₹66,395 cr of other liabilities and ₹1,33,552 cr of shareholders\' equity (Screener). In the engine, deposits and borrowings are one funding line that balances the sheet. Borrowings tripled from FY24 (₹26,974 cr) as deposits grew only 3-4% a year.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot, consolidated (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net advances', '–', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Deposits', '{{A.deposits.7|num}}', '{{A.deposits.9|num}}', '{{A.deposits.10|num}}', '{{A.deposits.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Investments', '{{A.investments.7|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
    ], source: SRC.co + '. Net advances before FY24 not entered (annual reports not read).' } },
    { pair: [
      { type: 'stacked', title: 'Funding grows with the book; equity rebuilt by profit and QIPs', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Deposits + borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 50, source: SRC.est },
      { type: 'line', title: 'Operating cash flow swings with deposits and loans: not a guide for a bank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** for a bank, deposits taken and loans made both run through operating cash flow, so its sign says nothing about quality. What matters is capital: CRAR 18.46% and CET1 16.38% at Jun-2026 (standalone), up from 12.56% CRAR at Mar-2021, built from retained profit and three QIPs (₹9,447 cr in all). Management says absorbing the whole ECL top-up at once would take CRAR from 18.10% to 17.54%: still well above the regulatory minimum.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government holds 74.76%; foreign funds have doubled their stake since 2023',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up from 4% to ~9%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Government stake: cut to 74.76% by the Feb-2024 QIP', unit: 'Promoter (Government of India) holding (%)', x: 'SH.periods', series: [{ name: 'Government', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 70, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (bank rows in the lender format)',
  blocks: [
    { p: 'Screener\'s consolidated bank layout, rebuilt into a lender income statement. "Interest earned" is all interest (loans, investments, inter-bank), so yield and NIM here are per rupee of advances and run higher than the company\'s figures (NIM 2.70% in FY26 on interest-earning assets vs ~3.7% here). Other income (fees, treasury, recoveries) is shown below pre-provision profit as the engine does; add the two for the bank\'s operating profit. Provisions exclude tax. Advances, provisions and the ratios built on them start in FY24.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15-FY29E', rows: [
      { key: 'aum', name: 'Net advances (year-end, consolidated)', flag: { type: 'pct', th: 20 }, hl: true },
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
  const B = fs.existsSync(path.join(__dirname, 'UNIONBANK.research.js')) ? require('./UNIONBANK.research') : null;
  const report = {
    symbol: 'UNIONBANK', listing: 'NSE: UNIONBANK · BSE: 532477', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (Banks)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
