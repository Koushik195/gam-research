// Authoring source for the CreditAccess Grameen initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js); consolidated Screener (standalone in substance since the Madura merger).
// Part A (this file): chapters built on reported financials. Part B (CREDITACC.research.js + part2-6, shared
// CREDITACC.ctx.js) adds the research chapters.
// Usage: node tools/authoring/CREDITACC.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CREDITACC', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CREDITACC.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CREDITACC: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations (Q4FY22-Q1FY27), Annual Report FY23, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Two credit cycles in six years: profit fell 64% in FY21 and 63% in FY25, and recovered both times',
  blocks: [
    { p: 'Read CreditAccess\'s profit line as a cycle, not a trend. **FY21-FY22**: Covid lockdowns stop collections; credit cost reaches 6.7% of AUM (company basis) and profit falls to ₹131 cr. **FY23-FY24**: a clean book and rising rates lift ROE to 18% and then 24.9%, a record ₹1,446 cr profit. **FY25-FY26**: the sector over-lends, borrowers end up with too many loans, Karnataka passes an ordinance on recoveries; credit cost is 7.7% and 6.7%, profit ₹531 cr and ₹778 cr. **Q1FY27**: ₹493 cr in one quarter, an annualised ROE of 24.4%.' },
    { pair: [
      { type: 'column', title: 'Net profit: two collapses and two recoveries', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 25% at the top, 4-8% at the bottoms', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income kept growing through the stress', unit: 'Net interest income excl. fees (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Credit cost is the swing line', unit: 'Provisions ÷ average AUM (%), engine basis', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'pct' }], labels: 'all', source: SRC.est },
    ] },
    { callout: '**Our view:** the franchise earns a pre-provision profit of ~10% of AUM in good and bad years alike; what decides the year is credit cost. Our forecast takes it to {{F.creditCost.0|pct}} in FY27E and {{F.creditCost.1|pct}} after, giving EPS of ₹{{F.eps.0|n2}} / ₹{{F.eps.1|n2}} / ₹{{F.eps.2|n2}} for FY27-29E and ROE of {{F.roe.0|pct0}}-{{F.roe.2|pct0}}. That is a normal year, not a peak: FY24\'s 2.1% credit cost and 24.9% ROE were the peak.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹32,000 cr balance sheet run at only ~3x debt to equity',
  blocks: [
    { p: 'At Mar-2026 CreditAccess had ₹31,930 cr of assets: ₹27,923 cr of loans (net of ₹1,116 cr of provisions), ₹2,402 cr of cash and investments, ₹376 cr of goodwill from the Madura acquisition and ₹212 cr of fixed, intangible and right-of-use assets. It was funded by ₹7,842 cr of equity, ₹23,641 cr of borrowings (bank and institutional term loans, foreign loans and NCDs) and ₹447 cr of other liabilities. Borrowings were 3.0x equity, low for an NBFC: microfinance carries a 25% capital buffer by habit, because losses arrive in waves.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. lease liabilities)', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: `${SRC.co}. Equity includes ₹376 cr of goodwill (Madura); tangible equity ÷ AUM was ~25% at Mar-26.` } },
    { pair: [
      { type: 'stacked', title: 'Equity has kept pace with the book', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 3, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative when the book grows, positive when it shrinks', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever loans grow, because new loans are an operating outflow; FY25 was positive only because the book shrank 3%. What matters is that equity grows with the book: it did, from 24% of AUM in FY23 to 27% in FY26, entirely from retained profit. Since FY22 equity has grown only from retained profit: share capital moved from ₹156 cr to ₹160 cr (stock options and the Madura swap) and no new equity was raised.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: a Dutch financial-inclusion holding company owns two-thirds and wants to exit',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds up, domestic funds down since 2024', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter stake: 74% in 2023, 66% in Jun-2026', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement. Revenue = interest income + fees and other operating income (non-interest income and direct-assignment income); operating expenses include depreciation; provisions = impairment on financial instruments (the company\'s credit cost, incl. write-offs net of provisions released). FY15-FY18 are standalone (before the Madura acquisition); from FY20 the accounts include Madura, merged in from 1-Apr-2020. Lender lines start in FY21.' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other operating income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit cost (impairment)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 75 } },
      { key: 'creditCost', name: 'Credit cost (÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 150 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 500 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 50 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'CREDITACC.research.js')) ? require('./CREDITACC.research') : null;
  const report = {
    symbol: 'CREDITACC', listing: 'NSE: CREDITACC · BSE: 541770', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
