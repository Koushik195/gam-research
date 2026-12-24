// Authoring source for the Havells India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (HAVELLS.research.js + part2-6,
// shared HAVELLS.ctx.js) adds the research chapters. HAVELLS.val.js first syncs `unallocated` (corporate cost less our
// depreciation) and the derived multiples into assumptions.json. Usage: node tools/authoring/HAVELLS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HAVELLS', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HAVELLS: model is past the initiation as-of; initiation.json and the derived multiples left unchanged (frozen).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue more than doubled since FY21; the margin fell by a third',
  blocks: [
    { p: 'Havells\' consolidated revenue rose from ₹10,457 cr in FY21 to ₹22,528 cr in FY26, about 17% a year, helped by the post-Covid rebound (+33% in FY22), cables (+22% a year) and Lloyd (+19% a year). Profit did not keep up. The EBITDA margin peaked at 15.2% in FY21 (cheap inputs, low spending in the Covid year), fell to 9.6% in FY23 as commodity costs rose and Lloyd lost money, and has stayed at about 10% since: 10.1%, 10.0% and 9.9% in FY24-FY26. Net profit grew from ₹1,044 cr to ₹1,689 cr, but FY26 includes a ₹283 cr fair-value gain on the Goldi Solar stake and a ₹45 cr labour-code charge; before them, profit was ₹1,483 cr and EPS ₹23.7, the same as FY25\'s ₹23.5. Q1FY27 revenue rose 20% but the EBITDA margin fell to 7.3% as advertising doubled.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹10,457 cr in FY21, ₹22,528 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 15.2% in FY21, ~10% for four years', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Reported profit: FY26 lifted by a one-off gain', unit: 'Net profit (₹ crore), reported', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 22% of pre-tax profit in FY26 (Goldi gain)', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** Havells grows revenue well, but since FY22 it has turned growth into profit only slowly. Three things hold the margin down: Lloyd (a loss in four of the last five years), ECD (segment margin from 17% to 9% since FY21 as advertising and new categories cost more) and a mix shift to cables, where margins are about half the company\'s switchgear margins. Our forecasts assume a gradual recovery to ~10% EBITDA margin by FY29E, not a return to FY21-FY22.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Steady 18-22% ROE; capex doubled in FY26 for cables, Lloyd and solar',
  blocks: [
    { p: 'Over FY21-FY26 Havells generated ₹8,001 cr of cash from operations, spent ₹4,132 cr on capex and paid ₹2,789 cr of dividends (Screener). Capex was ₹250-790 cr a year until FY25 and jumped to ₹1,484 cr in FY26 (cables ₹574 cr, Lloyd ₹458 cr incl. the Ghiloth refrigerator plant), plus ₹600 cr for an 8.74% stake in Goldi Solar. FY27 capex is guided at ~₹1,400 cr (₹800 cr cables, ₹200 cr R&D centre). ROE has stayed at 17-22% and ROCE at 22-30% (Screener), good for a net-cash company but down from FY21-FY22, and earned with most of the profit coming from switchgear and cables.' },
    { pair: [
      { type: 'column', title: 'Capex was well inside operating cash flow until FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 30% in FY21, 25% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '2,953', '5,048', '8,001'],
      ['Capex', '1,096', '3,036', '4,132'],
      ['Dividends paid', '1,065', '1,724', '2,789'],
      { hl: true, cells: ['**Left over (before investments)**', '**792**', '**288**', '**1,080**'] },
      ['Memo: Goldi Solar stake (FY26)', '', '600', '600'],
      ['Memo: cash and bank at the end', '1,870 (Mar-23)', '2,364 (Mar-26)', ''],
    ], source: 'Screener.in cash flow; AR FY26 note 7 (Goldi Solar)' } },
    { callout: '**The capital question:** FY26 was the first year in which capex (₹1,484 cr) almost matched operating cash flow (₹1,572 cr). With the dividend (₹10 a share, ~₹627 cr) and the Goldi stake, cash fell by ₹1,014 cr. FY27 capex is similar, so free cash flow stays thin until FY28E in our model; cash rebuilds to ~₹{{F.treasury.2|num}} cr (net of leases) by Mar-2029.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ₹2,364 cr of cash, and inventory that keeps rising',
  blocks: [
    { p: 'At Mar-2026 Havells held ₹2,364 cr of cash and bank balances and an ₹883 cr stake in Goldi Solar (at fair value), against ₹265 cr of lease liabilities and no loans. Standalone cash fell to ₹1,497 cr at Jun-2026 after the ₹376 cr dividend, ₹332 cr of capex and a ₹636 cr build in working capital (cable inventory). Inventory is the large item: ₹4,441 cr at Mar-2026, 110 days of sales (Screener), rising to 78 days of TTM revenue on the company\'s standalone measure at Jun-2026. Goodwill and brands from the Lloyd acquisition (₹310 cr goodwill; trademarks ₹1,182 cr including the ₹130 cr HAVELLS trademark settlement) are tested each year; the test assumes a 14-15% Lloyd contribution margin.' },
    { pair: [
      { type: 'line', title: 'Inventory 110 days, payables 72 days: working capital is creeping up', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash: ₹3,378 cr at Mar-2025, ₹2,364 cr at Mar-2026', unit: 'Cash and bank balances (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Lease liabilities (Screener: borrowings)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (FY26: Goldi Solar)', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets (incl. Lloyd brand and goodwill)', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Goodwill and trademarks: AR FY26 note 4.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founding family 59%; foreign funds have halved their stake since 2024',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 25% to 16%, DIIs 9% to 18% in two years', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.1 lakh to 3.0 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./HAVELLS.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js HAVELLS, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'HAVELLS.research.js')) ? require('./HAVELLS.research') : null;
  const report = {
    symbol: 'HAVELLS', listing: 'NSE: HAVELLS · BSE: 517354', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
