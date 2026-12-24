// Authoring source for the Whirlpool of India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit put on the attributable
// basis by WHIRLPOOL.patch.js). Part B (WHIRLPOOL.research.js + part2-6, shared WHIRLPOOL.ctx.js) adds the research
// chapters. WHIRLPOOL.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/WHIRLPOOL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'WHIRLPOOL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/WHIRLPOOL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('WHIRLPOOL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && +p.slice(4, 8) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Six years of flat profit: revenue up a third since FY20, EBITDA margin down from 11.2% to 6.0%',
  blocks: [
    { p: 'Whirlpool of India\'s revenue grew from ₹5,993 cr in FY20 to ₹8,034 cr in FY26, about 5% a year, roughly the pace of a slow-growing appliance market. Profit went the other way. EBITDA fell from ₹673 cr (11.2% of revenue) in FY20 to ₹371 cr (5.6%) in FY23, recovered to ₹550 cr (6.9%) in FY25 and fell again to ₹481 cr (6.0%) in FY26. Raw materials took 61% of revenue in FY20 and 66-69% from FY22: steel, copper, aluminium, plastics and compressors rose in price, and Whirlpool could not pass the increases on against LG, Samsung, Haier and Godrej. Net profit (owners\' share) was ₹489 cr in FY20 and ₹294 cr in FY26; FY22\'s ₹566 cr includes a ₹280 cr after-tax exceptional gain linked to the Elica acquisition.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹5,993 cr in FY20, ₹8,034 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: lower in FY26 than in FY20; FY22 includes a ₹280 cr one-off gain', unit: 'Net profit, owners\' share (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 11.2% in FY20, 5.6-6.9% since FY22', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 13, source: SRC.co },
      { type: 'column', title: 'Other income: 40-50% of profit before tax since FY23', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: 'Screener.in (its other income includes exceptional items: FY22 gain, FY24 and FY26 charges)' },
    ] },
    { callout: '**Our view:** Whirlpool of India is a cash-rich company whose operating business earns a thin margin. In FY26 interest on its ~₹2,550 cr of cash and deposits (₹164 cr) was worth 60% of its operating profit after depreciation (₹272 cr). The investment case is a margin case: each point of EBITDA margin is ~₹80 cr of EBITDA, a sixth of FY26\'s total.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Cash piles up: ₹2,371 cr from operations in six years, ₹900 cr of capex, ₹5 a share in dividends',
  blocks: [
    { p: 'Over FY21-FY26 Whirlpool of India generated ₹2,371 cr of cash from operations and spent ₹901 cr on capex, ₹425 cr on the Elica PB India acquisition (FY22) and ₹226 cr in FY25-FY26 on what Screener shows as other financing items (the buy-out of the Elica minority; see the history chapter). It paid ₹5 a share every year (₹63 cr), a payout of 14-36% of profit. The rest accumulated as cash and bank deposits: ₹2,553 cr at Mar-2026 on Screener against ₹359 cr of lease liabilities and no bank debt. Return on capital employed fell from 29% in FY20 to 8-9% in FY23-FY24 and 11% in FY26: a low-margin business carrying a large cash pile earns a single-digit return on equity.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow has covered capex every year', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 29% in FY20, 11% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '892', '1,479', '2,371'],
      ['Capex', '452', '449', '901'],
      ['Acquisition (Elica PB India, FY22)', '425', '–', '425'],
      ['Dividends (₹5 a share each year)', '189', '189', '378'],
      ['Other financing (FY25-26; minority buy-out)', '–', '226', '226'],
      { hl: true, cells: ['**Left over (before lease payments and interest received)**', '**−174**', '**615**', '**441**'] },
      ['Memo: interest received', '194', '431', '625'],
    ], source: 'Screener.in cash-flow statement and schedules' } },
    { callout: '**The capital question:** cash of ~₹2,500 cr is about a fifth of the market value. It earns ~7-8% before tax and is the main reason reported ROE is 7%. We model capex of ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr and the same ₹5-a-share habit (payout {{as.payout.0|pct0}}); free cash flow ₹{{F.fcf.0|num}} / ₹{{F.fcf.1|num}} / ₹{{F.fcf.2|num}} cr. ROE {{F.roe.0|pct0}} / {{F.roe.1|pct0}} / {{F.roe.2|pct0}}. A special dividend or buy-back would lift returns; none has been announced.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt-free, ₹2,553 cr of cash and deposits, negative working capital',
  blocks: [
    { p: 'At Mar-2026 Whirlpool of India had no bank borrowings; Screener\'s ₹359 cr of borrowings is lease liabilities (warehouses, offices). Cash and bank deposits were ₹2,553 cr. The business runs largely on suppliers\' money: trade payables (₹1,873 cr) funded most of inventories (₹1,509 cr) and receivables (₹740 cr) at Mar-2026, when AC stock and receivables were seasonally high, and management reported negative net working capital (inventory plus receivables less payables) in five of the last eight quarters, including Jun-2026. Fixed assets include ₹748 cr of goodwill and ₹198 cr of other intangibles from the Elica acquisition; the goodwill is tested for impairment rather than amortised.' },
    { pair: [
      { type: 'line', title: 'Inventory 103 days, receivables 34 days, payables 128 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and deposits: ₹1,284 cr in FY20, ₹2,553 cr in FY26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and bank', ref: 'A.cash', fmt: 'num' }, { name: 'Lease liabilities', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Lease liabilities (Screener borrowings)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank deposits', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets (incl. Elica intangibles from FY22)', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the US parent from 75% to 39.8% in two years; Indian funds bought most of it',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoter 75% to 51% (Feb-2024) to 39.76% (Dec-2025)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoter (Whirlpool Corp.)', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.0 lakh in Mar-2025, 1.3 lakh in Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 80 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in actuals)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners\' share)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./WHIRLPOOL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'WHIRLPOOL.research.js')) ? require('./WHIRLPOOL.research') : null;
  const report = {
    symbol: 'WHIRLPOOL', listing: 'NSE: WHIRLPOOL · BSE: 500238', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
