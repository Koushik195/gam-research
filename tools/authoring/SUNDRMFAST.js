// Authoring source for the Sundram Fasteners initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Part A (this
// file): chapters built on reported financials (Screener, consolidated; attributable profit via SUNDRMFAST.patch.js).
// Part B (SUNDRMFAST.research.js + part2-6, shared SUNDRMFAST.ctx.js) adds the research chapters. Before writing, the
// channel build and the derived multiples are synced into assumptions.json. Usage: node tools/authoring/SUNDRMFAST.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'SUNDRMFAST', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(1[7-9]|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; attributable profit), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Seven slow years: revenue +5% a year, EPS +4% a year, margins stuck at 15-16%',
  blocks: [
    { p: 'Consolidated revenue went from ₹4,558 cr in FY19 to ₹6,289 cr in FY26: 4.7% a year. The path was a cycle, not a climb: an 18% fall in FY20, a Covid year, a 35% rebound in FY22 and +16% in FY23, then three years of 0-6% growth (FY24 flat, FY25 +5%, FY26 +6%) as exports stalled on US tariffs and the delays to North American EV programmes. EBITDA margins (Screener basis, before other income) peaked at 17.6-18.2% in FY18-FY21 and have been 15.1-15.9% since FY23. EPS rose from ₹21.8 (FY19) to ₹28.1 (FY26), 3.7% a year. Q1FY27 broke the pattern: revenue +20%, the fastest since FY23, though the margin slipped to 15.5% on input costs.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,558 cr (FY19) to ₹6,289 cr (FY26), with a dip and a rebound in between', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 18% in FY18-21, 15-16% since FY23', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹21.8 in FY19, ₹28.1 in FY26', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY17', to: 'FY26', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE: 27-29% in FY17-19, 17-19% since FY22', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 32, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** SFL is a well-run, low-debt company whose earnings have compounded slowly. Returns fell because capital grew faster than profit: net worth more than doubled from ₹1,870 cr (FY19) to ₹4,275 cr (FY26) while EPS rose 29%, and working capital stretched. The FY27 question is whether the export recovery and the new non-auto lines lift growth to the low teens for more than a year. We assume they do for two years, then slow to ~11%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded: ₹1,600 cr of capex in five years from ₹2,700 cr of operating cash, 30% payout, debt down',
  blocks: [
    { p: 'SFL invests every year: capex of ₹200-400 cr (4-7% of revenue), with 25-30% for replacement and the rest for customer programmes (CFO, Q4FY26 call). Over FY22-FY26 operating cash flow was ₹2,719 cr and capex ₹1,611 cr (Screener). The rest paid the dividend (a 30%-of-profit policy) and cut debt: borrowings fell from ₹995 cr (FY19) to ₹625 cr (FY26) and debt/equity to 0.11 (standalone, AR FY26). Cash conversion is uneven because working capital moves with exports: operating cash flow was only ₹423 cr in FY25 (64% of EBITDA on Screener\'s measure) and ₹837 cr in FY26 (101%). FY27 capex is ₹400 cr (wind-fastener expansion ~₹100 cr, aerospace, Europe programmes).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Working capital: cash conversion cycle 93-110 days in FY18-21, 173-177 in FY25-26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory and payable days on cost of materials)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', 'FY22-23', 'FY24-26', 'Five years'], rows: [
      ['Cash from operations', '870', '1,849', '2,719'],
      ['Capex', '443', '1,168', '1,611'],
      { hl: true, cells: ['**Free cash flow**', '**427**', '**681**', '**1,108**'] },
      ['Change in borrowings (year-end, incl. leases)', '+20', '−105', '−85'],
      ['Change in cash and investments', '+86', '+23', '+109'],
    ], source: 'Screener.in cash flow and balance sheet (consolidated). Borrowings: ₹710 cr Mar-21, ₹730 cr Mar-23, ₹625 cr Mar-26. The rest of free cash went to dividends (~30% of profit) and strategic investments.' } },
    { callout: '**The capital question:** SFL earns 17-18% ROCE on capital that now includes ~₹2,100 cr of trade working capital (inventories ₹1,188 cr plus receivables ₹1,541 cr less payables ₹617 cr at Mar-26). Each extra rupee of sales ties up about a third of a rupee in working capital (our model holds it at {{F.owcPct|n1}}% of revenue). That is the main reason the DCF sits far below the price: growth is expensive to fund.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Low debt (net debt ~₹410 cr, 0.4x EBITDA) but heavy working capital',
  blocks: [
    { p: 'At Mar-2026 consolidated borrowings were ₹625 cr (incl. leases) against cash and investments of ₹212 cr on Screener\'s basis: net debt of ~₹410 cr, 0.4x EBITDA. Standalone debt/equity was 0.11 and interest cover 26.6x (AR FY26). CRISIL reaffirmed its A1+ short-term rating in Jul and Sep-2026. The weak spot is working capital: inventories ₹1,188 cr and receivables ₹1,541 cr against payables of ₹617 cr. Screener\'s inventory days (on material cost) rose from 127 (FY19) to 175 (FY26) and the cash conversion cycle from 103 to 173 days; management expects ~150 days in FY27 as exports have long transit and stocking cycles (Q1FY27 call).' },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-19', 'Mar-22', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.4|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.4|num}}', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.7|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.7|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.4|num}}', '{{A.payables.7|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Investments include strategic equity holdings carried at fair value.' } },
    { pair: [
      { type: 'column', title: 'Borrowings: ₹995 cr (FY19) to ₹625 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY17', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Inventories and receivables up 2x since FY19', unit: '₹ crore', x: 'A.labels', from: 'FY17', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the TVS promoter 47%, Indian funds 22%, foreign funds 11%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian funds up from 18.5% to 22.3% since Dec-23; foreign funds ~11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group 48.5% to 46.9% in the Sep-2024 quarter, flat since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 52, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY17–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actual years)', flag: { type: 'pct', th: 60 } },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (attributable)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  { const X = require('./SUNDRMFAST.ctx'); X.assertOi(); if (X.syncBuild() | X.syncMultiples()) { console.log('assumptions.json changed: run node src/model.js SUNDRMFAST and this script again.'); process.exit(1); } X.assertBuild(); }
  const B = fs.existsSync(path.join(__dirname, 'SUNDRMFAST.research.js')) ? require('./SUNDRMFAST.research') : null;
  const report = {
    symbol: 'SUNDRMFAST', listing: 'NSE: SUNDRMFAST · BSE: 500403', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Auto Components',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
