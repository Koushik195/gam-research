// Authoring source for the INOX India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, no patch).
// Part B (INOXINDIA.research.js + part2-6, shared INOXINDIA.ctx.js) adds the research chapters.
// INOXINDIA.val.js first syncs the derived multiples into assumptions.json.
// Usage: node tools/authoring/INOXINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'INOXINDIA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/INOXINDIA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('INOXINDIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue 2.7x in five years at a steady 21-23% margin; growth, not margin, has driven profit',
  blocks: [
    { p: 'INOX India\'s consolidated revenue rose from ₹594 cr in FY21 to ₹1,587 cr in FY26 (+22% a year), and net profit from ₹96 cr to ₹258 cr (Screener). The EBITDA margin before other income has hardly moved: 22.7% (FY21), 21.5%, 21.2%, 22.2%, 21.8% and 21.6% (FY26). Growth came from industrial-gas tanks and transport equipment (₹685 cr of total income in FY23, ₹874 cr in FY26), a doubling of LNG in FY26 (₹457 cr, helped by the Bahamas mini-LNG terminal) and science projects (Cryo-Scientific ₹41 cr in FY23, ₹228 cr in FY25 and FY26, mostly ITER). Q1FY27 revenue rose 9% to ₹371 cr and profit fell 5% to ₹58 cr: ₹32-35 cr of finished equipment could not be shipped because of the Gulf freight disruption, and new staff at Savli lifted costs (Q1FY27 call).' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹594 cr (FY21) to ₹1,587 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 21-23% every year since FY20', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 15, max: 26, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹96 cr (FY21) to ₹258 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Gross margin steady at 55-58%', unit: 'Gross margin (%), revenue less materials', x: 'A.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Gross margin', ref: 'A.grossMargin', fmt: 'pct' }], labels: 'all', min: 45, max: 65, source: SRC.co },
    ] },
    { callout: '**Our view:** this is a steady compounder, not a margin story. Each year the business has grown 15-23% at a near-constant margin, and other income (mutual-fund gains and exchange gains) has added 9-16% of pre-tax profit. The next leg is lumpier: more than ₹1,000 cr of orders from one US space company, to be delivered by end-FY28. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}} for FY27-29E, below management\'s 18-20% FY27 growth target.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'High returns on capital, but operating cash flow has not grown since FY23',
  blocks: [
    { p: 'Operating cash flow was ₹177 cr (FY23), ₹122 cr (FY24), ₹122 cr (FY25) and ₹117 cr (FY26) while revenue rose 64% (Screener; AR FY26 cash-flow statement). The reason is percentage-of-completion accounting on bigger projects: contract assets (work done but not yet billable) rose from ₹174 cr to ₹386 cr in FY26, and receivables from ₹252 cr to ₹313 cr, partly funded by customer advances of ₹476 cr (₹386 cr). Capex rose to ₹98 cr (FY24), ₹125 cr (FY25) and ₹106 cr (FY26) for the Savli plant and leased LNG trailers in Brazil, so free cash flow was ₹32 cr, −₹3 cr and ₹11 cr in FY24-26. Before the IPO the family paid out most of the profit (payout 67% for FY23); since then the dividend has been ₹2 a share (7-8% of EPS). ROCE was 43% (FY24), 38% (FY25) and 33% (FY26) on Screener\'s basis.' },
    { pair: [
      { type: 'column', title: 'Capex up to ₹98-125 cr a year; operating cash flow flat at ~₹120 cr', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 43% (FY24) to 33% (FY26) as capital grew faster than profit', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, FY23-FY26)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', '{{A.cfo.4|num}}', '{{A.cfo.5|num}}', '{{A.cfo.6|num}}', '{{A.cfo.7|num}}'],
      ['Capex', '{{A.capex.4|num}}', '{{A.capex.5|num}}', '{{A.capex.6|num}}', '{{A.capex.7|num}}'],
      { hl: true, cells: ['**Free cash flow**', '**{{A.fcf.4|num}}**', '**{{A.fcf.5|num}}**', '**{{A.fcf.6|num}}**', '**{{A.fcf.7|num}}**'] },
      ['Contract assets at year end', '–', '–', '174', '386'],
      ['Customer advances at year end', '{{A.customerAdvances.4|num}}', '{{A.customerAdvances.5|num}}', '{{A.customerAdvances.6|num}}', '{{A.customerAdvances.7|num}}'],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (contract assets, note 36; advances, note 26)' } },
    { callout: '**The capital question:** the business needs little fixed capital (fixed-asset turnover ~4x) and earns 30%+ on what it employs, but its project mix now ties up cash for longer. Our model holds working capital at FY26\'s ratio (~28% of revenue), so it shows operating cash flow of ₹{{F.cfo.0|num}} cr / ₹{{F.cfo.1|num}} cr / ₹{{F.cfo.2|num}} cr in FY27-29E, well above the ~₹120 cr of FY23-26: if contract assets keep rising faster than revenue, these numbers are too high. ROE {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}}.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: '₹239 cr of net cash; contract assets and customer advances are the items that matter',
  blocks: [
    { p: 'At Mar-2026 INOX had mutual-fund investments of ₹297 cr and cash and bank balances of ₹23 cr against short-term borrowings of ₹70 cr and lease liabilities of ₹12 cr: net cash of ~₹239 cr (AR FY26 consolidated balance sheet). Borrowings fell to ₹26 cr at Sep-2026 on Screener\'s half-year balance sheet, and "total fund availability" was ₹331 cr at Jun-2026 (Q1FY27 call). The working-capital lines are large in both directions: inventory ₹478 cr, contract assets ₹386 cr and receivables ₹313 cr, against customer advances ₹476 cr, trade payables ₹156 cr and contract liabilities ₹31 cr. Screener\'s inventory days fell from 312 (FY25) to 247 (FY26) while debtor days rose to 72. A US arbitral award (₹8.5 cr) under the 2018 non-compete was paid and booked as an exceptional item in FY26.' },
    { pair: [
      { type: 'line', title: 'Inventory days 247, receivable days 72 at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net cash every year since FY21', unit: 'Net debt, ₹ crore (negative = net cash)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}'],
      ['Investments (mainly mutual funds)', '{{A.investments.4|num}}', '{{A.investments.5|num}}', '{{A.investments.6|num}}', '{{A.investments.7|num}}'],
      ['Cash and bank balances', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}'],
      ['Customer advances', '{{A.customerAdvances.4|num}}', '{{A.customerAdvances.5|num}}', '{{A.customerAdvances.6|num}}', '{{A.customerAdvances.7|num}}'],
      ['Contract assets (in other assets)', '–', '–', '174', '386'],
    ], source: SRC.co + '. Contract assets: AR FY26 consolidated balance sheet.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jain family 74.86%; institutions hold ~15%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 4.7% to ~7%, DIIs 6.5% to 7.7% since listing', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~2.4 lakh at listing, ~1.5 lakh by Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./INOXINDIA.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js INOXINDIA, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'INOXINDIA.research.js')) ? require('./INOXINDIA.research') : null;
  const report = {
    symbol: 'INOXINDIA', listing: 'NSE: INOXINDIA · BSE: 544046', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Capital Goods',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
