// Authoring source for the PTC Industries (PTCIL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; history from FY21, see PTCIL.patch.js).
// Part B (PTCIL.research.js + part2-6, shared PTCIL.ctx.js / ctx2.js) adds the research chapters.
// PTCIL.val.js first writes the derived multiples and the interest line into assumptions.json. Usage: node tools/authoring/PTCIL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'PTCIL', 'research');
// As-of guard (added with the Q2FY27 results update, 16-Nov-2026; TCS.js precedent): past the initiation date this script
// must not rewrite the 30-Sep-2026 initiation text, nor let PTCIL.val.js overwrite the revised interest line and multiples.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('PTCIL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up almost four times in five years; profit up twenty-five times, but from ₹4 crore',
  blocks: [
    { p: 'PTC\'s consolidated revenue grew from ₹163 cr in FY21 to ₹603 cr in FY26, about 30% a year, and net profit from ₹4 cr to ₹101.6 cr. Three things drove it. First, the legacy castings business grew steadily (standalone revenue ₹243 cr in FY25, ₹290 cr in FY26). Second, Aerolloy, the titanium and superalloy subsidiary, went from nothing to ₹175 cr of revenue in FY26 (+210%) at a ~42% EBITDA margin, and earned two-thirds of group profit (₹68 cr). Third, the UK machining company Trac, bought in December 2024, added ₹247 cr of revenue in FY26 but almost no profit (₹0.7 cr). That is why FY26 revenue nearly doubled while the EBITDA margin (before other income) fell from 28% in FY24 to 22%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹163 cr to ₹603 cr in five years', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin peaked at 28% in FY24; Trac pulled it to 22%', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 10, max: 35, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹4 cr (FY21) to ₹102 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income came from the QIP cash, now spent', unit: 'Other income (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Other income', ref: 'A.otherIncome', fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26 MD&A: FY26 other income ₹40.51 cr incl. a ₹18.96 cr forex gain and interest on QIP money' },
    ] },
    { callout: '**Our view:** the growth is real, but the base is tiny for a ₹33,000 cr company. FY26 profit of ₹102 cr includes ~₹38 cr of other income (interest on QIP money and a forex gain) that will not recur at that level, because the cash has been spent on the Lucknow plant. What matters from here is how fast Aerolloy\'s titanium and superalloy output moves from development orders to serial supply.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Shareholders have funded the build: ~₹1,060 cr raised since 2022, ₹620 cr of capex in three years, ROE still 7%',
  blocks: [
    { p: 'PTC has not paid for its expansion from its own cash flow. Free cash flow was negative in each of the last six years: −₹213 cr in FY24, −₹176 cr in FY25 and −₹386 cr in FY26, as capex rose from ₹96 cr (FY23) to ₹317 cr (FY26) and inventory piled up. Instead it raised equity four times: a rights issue at ₹10 a share (Aug-2022), ~₹214 cr of preferential shares and warrants at ₹2,349 (Dec-2022), up to ₹141 cr at ₹6,000 (Jan-2024) and a ₹700 cr QIP at ~₹13,200 (Sep-2024). The board approved another ₹1,800 cr on 29-Jun-2026; it had not been launched by 30-Sep-2026, so our model funds growth with debt instead. ROE was 7% in FY26 and has not exceeded 11% in six years, below a ~13% cost of equity, because the new plant is not yet earning.' },
    { pair: [
      { type: 'column', title: 'Capex tripled while operating cash flow turned negative', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROE has stayed below 11%', unit: 'Return on equity (%)', x: 'A.labels', from: 'FY21', series: [{ name: 'ROE', ref: 'A.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Screener.in; GAM calculation' },
    ] },
    { callout: '**The capital question:** every rupee of new revenue has needed about a rupee of working capital (inventory of ingots, forgings and castings in qualification) plus capex. Our model keeps FY26\'s working-capital intensity, so net debt rises to ~₹1,200 cr by FY29E unless PTC raises the ₹1,800 cr of equity its board approved in June 2026. Either way, shareholders pay for the ramp: through dilution or through interest.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'From ₹382 cr of cash to ₹125 cr of net debt in a year, with ₹299 cr of inventory',
  blocks: [
    { p: 'At Mar-2025 PTC had ₹382 cr of cash and ₹61 cr of debt after the QIP. By Mar-2026 cash was ₹137 cr and borrowings ₹261 cr (term loans for the plant and working-capital lines), so the group swung to ~₹125 cr of net debt. Inventories rose 44% to ₹299 cr, almost all work in progress (₹222 cr): titanium ingots, forgings and castings moving through customer qualification. Receivables nearly doubled to ₹274 cr with revenue. Net worth is ₹1,507 cr, of which ₹1,115 cr is share premium from equity raises. Leverage is still low (debt 0.17x equity; ICRA rates it A, Stable), but the trend is the point: the business absorbs cash as it grows.' },
    { pair: [
      { type: 'column', title: 'Cash spent: ₹382 cr (FY25) to ₹137 cr (FY26)', unit: 'Cash and bank (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Inventory and receivables both jumped', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Inventories', ref: 'A.inventories', fmt: 'num' }, { name: 'Receivables', ref: 'A.receivables', fmt: 'num' }], labels: 'last', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.2|num}}', '{{A.netWorth.3|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}'],
      ['Borrowings', '{{A.borrowings.2|num}}', '{{A.borrowings.3|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}'],
      ['Cash and bank', '{{A.cash.2|num}}', '{{A.cash.3|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}'],
      ['Inventories (mostly work in progress)', '{{A.inventories.2|num}}', '{{A.inventories.3|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}'],
      ['Trade receivables', '{{A.receivables.2|num}}', '{{A.receivables.3|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}'],
      ['Fixed assets + CWIP', '{{A.fixedAssets.2|num}} + {{A.cwip.2|num}}', '{{A.fixedAssets.3|num}} + {{A.cwip.3|num}}', '{{A.fixedAssets.4|num}} + {{A.cwip.4|num}}', '{{A.fixedAssets.5|num}} + {{A.cwip.5|num}}'],
    ], source: SRC.co + '. AR FY26: work in progress ₹222.24 cr; goodwill on Trac ₹63.06 cr; CWIP ₹310.65 cr (EBCHR furnace, rolling mills).' } },
    { callout: '**What we watch:** operating cash flow. Management calls the reversal of the work-in-progress build "a priority for FY 2026-27". Until qualification orders become serial supply, inventory will keep rising with capacity, and the cash for it must come from lenders or shareholders.' },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Agarwal family at 59.7%; Indian funds have built ~9% in two years',
  blocks: [
    { pair: [
      { type: 'line', title: 'Domestic institutions bought; the public float shrank', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Public', ref: 'SH.rows.Public', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
      { type: 'column', title: 'Promoter stake diluted by the 2024 QIP, flat since', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 40, max: 70, source: 'BSE shareholding pattern, Screener.in (to Jun-2026)' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./PTCIL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'PTCIL.research.js')) ? require('./PTCIL.research') : null;
  const report = {
    symbol: 'PTCIL', listing: 'NSE: PTCIL · BSE: 539006', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Defence & Aerospace',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
