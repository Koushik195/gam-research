// Authoring source for the Aavas Financiers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Lender engine (src/forecast-lender.js). Part A (this file): chapters built on reported financials (Screener standalone,
// company 5-year snapshot). Part B (AAVAS.research.js + part2-6, shared AAVAS.ctx.js / AAVAS.mult.js) adds the research chapters.
// Usage: node tools/authoring/AAVAS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'AAVAS', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/AAVAS.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('AAVAS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company presentations and annual reports (FY21-Q1FY27), Screener.in (standalone), GAM Research', est: 'Company, Screener.in; GAM Research estimates (FY27-29E)' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Profit up 18% a year since FY21 with ROE stuck at 13-14%: steady, not accelerating',
  blocks: [
    { p: 'Aavas grew net profit from ₹290 cr in FY21 to ₹655 cr in FY26 (18% a year) and AUM from ₹9,454 cr to ₹23,452 cr (20% a year). Unlike most lenders it did not get a big lift from falling loan losses or cheaper funding: credit cost was already low (0.1-0.45% of assets) and the spread has stayed near 5%. Instead the story is one of flat returns. ROA has held at 3.3-3.6% of assets and ROE at 12.9-14.2% for six years, because leverage rose only from 3.7x to 4.2x. Growth also slowed: AUM +25% in FY23, +22% in FY24, +18% in FY25 and +15% in FY26, the year the plan was missed. We forecast EPS growth of {{F.epsGrowth.0|pct}} / {{F.epsGrowth.1|pct}} / {{F.epsGrowth.2|pct}} for FY27-29E.' },
    { pair: [
      { type: 'column', title: 'Net profit: ₹290 cr to ₹655 cr in five years', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'ROE: 13-14% every year, and we see no break-out', unit: 'Return on average equity (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.est },
    ] },
    { pair: [
      { type: 'column', title: 'AUM growth slowed from 25% to 15%; guidance is 17-18% for FY27', unit: 'AUM growth (%)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'AUM growth', ref: 'fin.aumGrowth', fmt: 'pct0' }], labels: 'all', source: SRC.est },
      { type: 'line', title: 'Cost-to-income: stuck at 43-46% since FY23', unit: 'Operating expenses ÷ net total income (%), our AUM basis', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Cost-to-income', ref: 'fin.costToIncome', fmt: 'pct' }], labels: 'all', min: 30, max: 50, source: SRC.est },
    ] },
    { callout: '**Our view:** Aavas is a high-ROA, low-leverage lender whose ROE is capped by its own conservatism (equity is ~22% of AUM). The levers for a higher ROE are operating costs (the new CEO targets opex below 3% of AUM in 2-3 years) and leverage, not margins, which are drifting down. We model ROE of {{F.roe.0|pct}} → {{F.roe.2|pct}}: slightly better efficiency offset by a lower spread.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet', kicker: 'Balance sheet', title: 'A ₹21,213 cr balance sheet, funded only 3.1:1 by debt: the most conservative gearing among listed HFCs',
  blocks: [
    { p: 'At Mar-2026 Aavas had ₹21,213 cr of assets: ₹18,373 cr of loans, ₹1,843 cr of cash and liquid investments, ₹271 cr of other investments and ₹634 cr of other assets (mostly the receivable on assigned loans' + "'" + ' future excess spread), funded by ₹5,051 cr of equity, ₹15,686 cr of borrowings and ₹476 cr of other liabilities. A further ~₹5,100 cr of loans (22% of AUM) has been sold to banks through direct assignment or co-lending; Aavas still services them, so they count in AUM but not on the balance sheet. Capital adequacy was 44.6%, three times the 15% minimum.' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['AUM (incl. assigned loans)', '{{fin.aum.7|num}}', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}'],
      ['Shareholders\' equity (net worth)', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Total assets', '{{A.totalAssets.7|num}}', '{{A.totalAssets.9|num}}', '{{A.totalAssets.10|num}}', '{{A.totalAssets.11|num}}'],
      ['Borrowings ÷ equity (x)', '{{fin.debtEquity.7|n2}}', '{{fin.debtEquity.9|n2}}', '{{fin.debtEquity.10|n2}}', '{{fin.debtEquity.11|n2}}'],
      ['Equity ÷ AUM (%)', '{{fin.equityToAum.7|pct}}', '{{fin.equityToAum.9|pct}}', '{{fin.equityToAum.10|pct}}', '{{fin.equityToAum.11|pct}}'],
    ], source: SRC.co } },
    { pair: [
      { type: 'stacked', title: 'Borrowings carry the growth; equity grows with retained profit only', unit: '₹ \'000 crore at March', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Borrowings', ref: 'fin.borrowings', scale: 0.001, fmt: 'n1' }, { name: 'Net worth', ref: 'fin.netWorth', scale: 0.001, fmt: 'n1' }], minLabel: 2, source: SRC.est },
      { type: 'line', title: 'Cash flow is negative by design: loans grow faster than profit', unit: 'Cash from operations (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'last', source: 'Screener.in cash flow (standalone)' },
    ] },
    { callout: '**Read this right:** a lender\'s operating cash flow is negative whenever its book grows, because new loans are an operating outflow. What matters is whether equity keeps pace. Aavas retains all its profit (no dividend has ever been paid), which grows equity ~15% a year against AUM growth of 17-19%, so leverage creeps up: total assets ÷ equity {{fin.assetsToEquity.11|n2}}x in FY26 to {{fin.assetsToEquity.14|n2}}x by FY29E in our model. It needs no new equity for many years.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: CVC holds 48.9% after the 2025 open offer; domestic funds have replaced foreign ones',
  blocks: [
    { pair: [
      { type: 'column', title: 'Promoter stake: 26.5% (Kedaara/Partners Group) to 48.9% (CVC) after the 2025 offer', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoter', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', min: 0, max: 60, source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Foreign funds tendered into the offer; domestic funds bought', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public (retail and others)', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials (lender format)',
  blocks: [
    { p: 'Screener\'s NBFC layout rebuilt into a lender income statement. Total income = interest income + fees, other income and net gains on assigned loans; operating expenses include depreciation; provisions = credit costs. Ratios are on AUM, which includes ~22% of loans assigned or co-lent off the balance sheet, so they read lower than the company\'s ratios on total assets. Lender ratios start in FY21 (company AUM, fee and provision history).' },
    { statement: { title: 'Lender P&L and balance sheet, FY21–FY29E', rows: [
      { key: 'aum', name: 'AUM (year-end)', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'sales', name: 'Total income' },
      { key: 'interest', name: 'Interest expense' },
      { key: 'nii', name: 'Net interest income', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'feeIncome', name: 'Fees, other income & assignment gains' },
      { key: 'opex', name: 'Operating expenses (incl. depreciation)', flag: { type: 'pct', th: 25 } },
      { key: 'ppop', name: 'Pre-provision operating profit' },
      { key: 'provisions', name: 'Credit costs', flag: { type: 'pct', th: 50 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'bvps', name: 'Book value per share (₹)', fmt: 'n1' },
      { key: 'netWorth', name: 'Net worth' },
      { key: 'borrowings', name: 'Borrowings' },
      { key: 'nim', name: 'NIM (NII ÷ average AUM) %', fmt: 'pct', flag: { type: 'bps', th: 30 } },
      { key: 'creditCost', name: 'Credit cost (% of average AUM)', fmt: 'n2', flag: { type: 'bps', th: 10 }, inverse: true },
      { key: 'roe', name: 'ROE %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
    ], source: 'Company (AUM, fees, credit costs), Screener.in (standalone), GAM Research estimates FY27-29E' } },
    { statement: { quarterly: true, title: 'Quarterly P&L (Screener NBFC layout)', rows: [
      { key: 'sales', name: 'Total income', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'interest', name: 'Interest expense' },
      { key: 'expenses', name: 'Opex excl. depreciation + credit costs', yoy: true, flag: { type: 'pct', th: 20 }, inverse: true },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
    ], source: 'Screener.in (standalone), company results' } },
  ],
};

module.exports = { financials, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const B = fs.existsSync(path.join(__dirname, 'AAVAS.research.js')) ? require('./AAVAS.research') : null;
  const report = {
    symbol: 'AAVAS', listing: 'NSE: AAVAS · BSE: 541988', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Financials (NBFCs and housing finance)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, balance, ownershipBase, statements }) : [financials, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
