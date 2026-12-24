// Authoring source for the Aptus Value Housing Finance initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener
// consolidated + company history). Part B (APTUS.research.js + part2-6, shared APTUS.ctx.js) adds the research chapters.
// Usage: node tools/authoring/APTUS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'APTUS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/APTUS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('APTUS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations and annual reports (FY21-Q1FY27), Screener.in (consolidated), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 29% a year since FY21 and ROE up from 14.5% to 20%; growth is now settling near 20%',
  blocks: [
    { p: 'Aptus grew net profit from ₹267 cr in FY21 to ₹943 cr in FY26 (29% a year) and AUM from ₹4,068 cr to ₹13,107 cr (26% a year). Profit outgrew the book for two reasons: leverage rose (AUM went from 2.0x to 2.6x net worth as the IPO money was put to work) and the gain on loans sold to other lenders (direct assignment) jumped from ₹16 cr to ₹122 cr in FY26. Return on equity rose every year, from 14.5% to 20.1%. The core margin did not widen: net income margin on average AUM was 12.4-13.9% throughout (13.3% in FY26), operating costs stayed at 2.5-2.8% of AUM and loan losses moved between 0.2% and 0.8%. We forecast profit growth of {{F.patGrowth.0|pct}} / {{F.patGrowth.1|pct}} / {{F.patGrowth.2|pct}} for FY27-29E, a little below AUM growth, as the assignment gain fades.' },
    { pair: [
      { type: 'column', title: 'Net profit: from ₹267 cr to ₹943 cr in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE has climbed every year to ~20%; we hold it there', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'Net interest income: 3.6x in five years', unit: 'Net interest income (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'NII', ref: 'fin.nii', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income stays low: ~20% of net income goes on costs', unit: 'Operating expenses ÷ net total income (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: SRC.est },
    ] },
    { callout: '**Our view:** Aptus earns one of the highest returns on assets of any Indian lender (ROA ~7.9%) because it lends at ~17% to self-employed borrowers that banks do not serve, keeps costs low with an in-house model, and has lost little money. The ROE is held down by very low leverage, not by weak economics. From here profit growth follows AUM growth (20-22%) minus a slow fade in fee income and a slightly higher credit cost. We forecast EPS growth of {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} and ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹13,000 crore balance sheet funded only 1.6:1 by debt: plenty of room to grow',
  blocks: [
    { p: 'At Mar-2026 Aptus had ₹13,043 cr of assets (company presentation): ₹12,207 cr of loans, ₹557 cr of cash, deposits and liquid funds, and small fixed and other assets. They were funded by ₹5,060 cr of equity, ₹7,874 cr of borrowings and ₹110 cr of other liabilities. Borrowings were only 1.6x equity, against 4-7x for most housing-finance companies, and capital adequacy (standalone HFC) was 71% against a 15% minimum. Loans sold to banks by direct assignment are still collected by Aptus and count in AUM but not on the balance sheet: AUM exceeded on-book loans by ₹703 cr in Mar-2026 and ₹957 cr in Jun-2026 (the gap also includes provisions and unamortised fees). Liquidity was ₹2,062 cr in Mar-2026 (₹557 cr of cash and liquid investments plus ₹1,505 cr of undrawn bank lines) and ₹1,933 cr in Jun-2026.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM (incl. assigned loans)', '{{fin.aum.6|num}}', '{{fin.aum.8|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.6|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings', '{{A.borrowings.6|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Total assets', '{{A.totalAssets.6|num}}', '{{A.totalAssets.8|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.6|n2}}', '{{fin.debtEquity.8|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.6|pct}}', '{{fin.equityToAum.8|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}'],
    ], source: 'Screener.in (consolidated), Q4FY26 presentation p11, GAM Research' } },
    { pair: [
      { type: 'stacked', title: 'Equity is still ~40% of the funding; borrowings carry the growth', unit: '₹ crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', fmt: 'num' }, { name: 'Net worth', ref: 'fin.netWorth', fmt: 'num' }], minLabel: 2500, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (consolidated)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its loan book grows, because new loans are an operating outflow. What matters is whether equity keeps pace. Aptus pays out about a quarter of its profit and grows equity ~15% a year against AUM growth of 20%+, so leverage creeps up only slowly: from {{fin.assetsToEquity.10|n2}}x assets to equity in FY26 to {{fin.assetsToEquity.13|n2}}x by FY29E in our model. It needs no new equity for many years.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: WestBridge has gone; the founder holds 22% and institutions 60%',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter group: 62% in Dec-2023, 23.9% since Sep-2025', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign and domestic funds bought what WestBridge sold', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement (consolidated: the housing-finance company plus the NBFC subsidiary). Total income = interest income + fees and other operating income (processing fees, insurance commissions and, from FY26, a large gain on loans sold by direct assignment); operating expenses include depreciation; provisions = expected-credit-loss provisions and write-offs. Ratios are on AUM, which includes assigned loans. AUM ratios start in FY21 (FY19-FY20 AUM from the company\'s history chart). Book value per share starts in FY21: Screener\'s earlier per-share figures use share counts before the IPO-era consolidation and are not comparable.' },
    { statement: { title: 'Lender P&L and balance sheet, FY16–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'feeIncome', name: 'Fees & other income' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)' },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Loan losses & provisions', flag: { type: 'pct', th: 80 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹, Screener basis)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1', fn: "i < 5 ? null : g('fin.bvps')[i]" },
      { key: 'netWorth', name: 'Net worth', flag: { type: 'pct', th: 50 } },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 60 } },
      { key: 'creditCost', name: 'Credit cost (provisions ÷ average AUM) %', fmt: 'n2', flag: { type: 'bps', th: 30 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 250 } },
    ], source: 'Company (AUM, fees, provisions), Screener.in (consolidated), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + provisions', yoy: true, flag: { type: 'pct', th: 40 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (consolidated), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'APTUS.research.js')) ? require('./APTUS.research') : null;
  const report = {
    symbol: 'APTUS', listing: 'NSE: APTUS · BSE: 543335', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
