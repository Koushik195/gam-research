// Authoring source for the PNB Housing Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials
// (Screener consolidated + company presentations). Part B (PNBHOUSING.research.js + part2-6, shared
// PNBHOUSING.ctx.js and PNBHOUSING.mult.js) adds the research chapters.
// Usage: node tools/authoring/PNBHOUSING.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PNBHOUSING', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PNBHOUSING: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations (Q4FY22-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit nearly tripled since FY22, but most of the gain came from falling bad-loan costs, not from margin',
  blocks: [
    { p: 'PNB Housing\'s profit rose from ₹836 cr in FY22 to ₹2,291 cr in FY26 while its loan book grew only from ₹56,889 cr to ₹87,347 cr (11% a year). The jump came from three places. First, provisions swung from ₹576-1,251 cr a year (FY20-FY23, the corporate-book clean-up) to a net write-back of ₹386 cr in FY26, as the company recovered money from loans it had already written off. Second, the May-2023 rights issue (₹2,494 cr) cut borrowing and lifted the share of income earned on equity. Third, the corporate book (22% of loans in Mar-20) was run down to under 1%. Net interest income grew more slowly: ₹2,323 cr in FY21, ₹3,110 cr in FY26. Return on equity rose from 9% (FY22) to 12.7% (FY26), and about 1.6 points of FY26\'s ROE was the write-back.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹836 cr (FY22) to ₹2,291 cr (FY26); flat-ish in FY27E as write-backs fade', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'Provisions swung from ₹1,251 cr to a ₹386 cr write-back', unit: 'Loan losses and provisions (₹ crore; negative = write-back)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Provisions', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: up a third in five years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 12.7% in FY26 with write-backs; ~11.5-12% once they stop', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: SRC.est },
    ] },
    { callout: '**Our view:** the clean-up is done and it was done well, but its profit tailwind is ending. The written-off pool left to recover was ~₹825 cr at Mar-26, and Q1FY27 recoveries (₹67 cr) were two-fifths of the Q4 level (₹167 cr). From here profit grows with the loan book (18% a year) less a swing from write-backs to normal loan losses. That is why our FY27E profit ({{F.pat.0|num}} cr) is close to FY26 and EPS grows {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} in FY28-29E, with ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹93,500 cr balance sheet: 92% loans, funded 3.7:1 by debt; leverage now rising again',
  blocks: [
    { p: 'At Mar-2026 PNB Housing had ₹93,512 cr of assets: ₹86,433 cr of loans (net of ₹913 cr of expected-loss provisions), ₹2,483 cr of cash and ₹2,779 cr of investments. They were funded by ₹19,219 cr of equity, ₹71,199 cr of borrowings (including ₹18,055 cr of public deposits, the one funding source most HFCs no longer have) and ₹3,094 cr of other liabilities. Borrowings were 3.7x equity, down from 5.4x in FY22 after the clean-up and the rights issue. Capital adequacy is 28%, almost twice the 15% minimum: the company is over-capitalised for a mortgage lender, which depresses its ROE.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Loan asset (model "AUM")', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. deposits)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ loan asset (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Equity jumped in FY24 (rights issue); borrowings now carry the growth', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'num' }], minLabel: 15, source: SRC.est },
      { type: 'line', title: 'Cash flow turned positive in FY20-22 only because the book shrank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative when its loan book grows, because new loans are an operating outflow. PNB Housing\'s positive FY20-22 cash flow was the book shrinking after the 2018-19 funding crisis, not strength. With profit retained (payout ~10%) and loans growing 18%, leverage rises from {{fin.assetsToEquity.11|n2}}x assets to equity in FY26 to {{fin.assetsToEquity.14|n2}}x by FY29E in our model, still modest; no equity is needed.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: PNB 28%, domestic funds now 46% after Carlyle left; retail under 10%',
  blocks: [
    { pair: [
      { type: 'column', title: 'PNB has held ~28% since the 2023 rights issue', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter (PNB)', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 20, max: 35, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Domestic funds replaced Carlyle and retail', unit: '% of shares', x: 'SH.periods', series: [{ name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs (incl. Carlyle until 2025)', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income (incl. income on assigned loans) + fees and other operating income; operating expenses include depreciation; provisions = impairment on financial instruments and write-offs (negative = net write-back from recoveries). Ratios are on loan asset (on-book loans), not on the company\'s AUM (which adds ~₹3,600 cr of assigned loans). EPS before FY24 is Screener\'s, restated for the bonus element of the 2023 rights issue; book value per share before FY24 is on that restated share count, so it is lower than the company reported then (e.g. Mar-23: ₹540 here vs ₹652 reported).' },
    { statement: { title: 'Lender P&L and balance sheet, FY20–FY29E', rows: [
      { key: 'aum', name: 'Loan asset (year-end)', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Loan losses & provisions (− = write-back)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 20 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NII ÷ average loan asset %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average loan asset) %', fmt: 'n2', flag: { type: 'bps', th: 30 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
    ], source: 'Company (loan asset, fees, provisions), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'PNBHOUSING.research.js')) ? require('./PNBHOUSING.research') : null;
  const report = {
    symbol: 'PNBHOUSING', listing: 'NSE: PNBHOUSING · BSE: 540173', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
