// Authoring source for the Sammaan Capital initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Tax % / payout rows re-aligned in SAMMAANCAP.patch.js.
// Part A (this file): chapters built on reported financials (Screener consolidated + company history).
// Part B (SAMMAANCAP.research.js + part2-6, shared SAMMAANCAP.ctx.js; multiples in SAMMAANCAP.mult.js) adds the rest.
// Usage: node tools/authoring/SAMMAANCAP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SAMMAANCAP', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SAMMAANCAP.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SAMMAANCAP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company earnings updates (FY23-Q1FY27), Annual Reports FY24-FY26, Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten years of shrinking: from a ₹4,000 cr-a-year earner to two losses and a reset',
  blocks: [
    { p: 'Read Sammaan\'s history in three acts. **FY15-FY19**: Indiabulls Housing Finance grows its balance sheet to ₹1.3 lakh cr, much of it loans to property developers and corporates, and earns ₹1,900-4,100 cr a year. **FY20-FY24**: after the IL&FS default (2018) the wholesale market closes to it; the balance sheet shrinks by almost half, profit settles at ₹1,100-1,200 cr (ROE 6-7%), and a large "legacy" book of developer loans waits to be resolved. **FY25-FY26**: the legacy book is cleared in two big write-downs: a ₹1,807 cr loss in FY25 (the subsidiary\'s wholesale book moved to the parent with a ₹2,333 cr provision) and a ₹7,145 cr loss in FY26 (a ₹14,953 cr non-core pool sold to an asset reconstruction company or marked to fair value, plus a ₹1,850 cr overlay), timed with the arrival of Abu Dhabi\'s IHC as promoter. FY27 is the first year of the new company.' },
    { pair: [
      { type: 'column', title: 'Net profit: two loss years end a decade of decline', unit: 'Consolidated net profit (₹ crore); FY26 incl. the ₹6,499 cr exceptional loss', x: 'fin.labels', from: 'FY17', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'column', title: 'AUM: down a quarter in five years, growth only from FY27E', unit: 'AUM at March (₹ crore)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM', ref: 'fin.aum', fmt: 'num' }], labels: 'all', source: SRC.est },
    ] },
    { pair: [
      { type: 'line', title: 'ROE: 6-7% before the losses, 4-5% in our forecast', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: -40, max: 20, source: SRC.est },
      { type: 'column', title: 'Book per share: halved by the losses and the issue at ₹139', unit: 'Book value per share at March (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'BVPS', ref: 'fin.bvps', fmt: 'n1' }], labels: 'all', source: `${SRC.est}; FY27-28E include the warrant conversions at ₹139` },
    ] },
    { callout: '**Our view:** the reset is real in accounting terms: the old developer book is gone and net NPA was 0.15% in Jun-2026. But earning power has not been rebuilt yet. Even before the losses this company earned a 6-7% ROE, and in our forecast it earns {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E, most of FY27-28E profit coming from recoveries on the written-down pool rather than from lending.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹71,000 cr balance sheet in which only 55% is loans',
  blocks: [
    { p: 'At Jun-2026 Sammaan had ₹70,893 cr of assets: ₹38,847 cr of loans on its own books (the rest of its ₹56,239 cr AUM is sold to banks or co-lent), ₹17,727 cr of investments (mostly security receipts from earlier sales to asset reconstruction companies, and treasury), ₹6,003 cr of cash and bank balances, a ₹2,530 cr deferred-tax asset built up by the losses, and ₹726 cr of assets held for sale. It was funded by ₹19,142 cr of equity (after IHC\'s ₹5,653 cr) and ₹48,042 cr of borrowings (incl. lease liabilities), gearing 2.5x on our basis (1.8x on the company\'s basis, net of cash).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: `${SRC.co}. Mar-26 holds ₹10,960 cr of cash and bank balances from the Avenir money received on 31-Mar-2026.` } },
    { pair: [
      { type: 'stacked', title: 'Borrowings fell for six years; growth now needs them again', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 4, source: `${SRC.est} (incl. the warrant money in FY27-28E)` },
      { type: 'line', title: 'Cash flow: positive while the book shrank', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is positive when its loan book shrinks and negative when it grows. Sammaan\'s was positive for most of FY20-FY25 because it was collecting old loans faster than it made new ones. Two quality points matter more: ₹17,727 cr of investments and a ₹2,530 cr tax asset are 29% of the balance sheet and earn little or no interest, and equity is ample (34% of AUM at Jun-2026) only because IHC put in ₹5,653 cr in March.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: a new promoter, IHC, with 28%, rising to ~41-44% when its warrants convert',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign investors and the public held most of the shares', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (Mar-2026: Avenir\'s new shares shown under FIIs before it was classified as promoter)' },
      { type: 'column', title: 'Promoter stake: none from 2023 to 2026, then IHC', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout, rebuilt into a lender income statement. Revenue = interest income + fees, assignment gains and fair-value gains; operating expenses include depreciation; provisions = impairment on financial instruments (net of recoveries). The FY26 ₹6,499 cr loss on the ARC sale and fair-valuation of the non-core pool is in other income (Screener\'s placement). Forecast "other income" is recoveries on the provided pool. Lender ratios start in FY23 (AUM history from FY22).' },
    { statement: { title: 'Lender P&L and balance sheet, FY15–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'feeIncome', name: 'Fees, assignment and fair-value gains' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit cost (impairment, net)', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'otherIncome', name: 'Other income, exceptional items, recoveries' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ] } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'SAMMAANCAP.research.js')) ? require('./SAMMAANCAP.research') : null;
  const report = {
    symbol: 'SAMMAANCAP', listing: 'NSE: SAMMAANCAP · BSE: 535789', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
