// Authoring source for the LG Electronics India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone = whole company; FY20-FY24 EPS filled by
// LGEINDIA.patch.js). Part B (LGEINDIA.research.js + part2-6, shared LGEINDIA.ctx.js) adds the research chapters.
// LGEINDIA.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/LGEINDIA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'LGEINDIA', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('LGEINDIA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (the company has no subsidiaries), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 63% since FY21, but profit has only once beaten its FY20 level',
  blocks: [
    { p: 'LG India\'s revenue grew from ₹15,087 cr in FY21 to ₹24,605 cr in FY26, about 10% a year. The path was uneven: +12%, +18% and +7% in FY22-FY24, +14% in FY25 (a heatwave summer) and only +1% in FY26 (a cool summer, an early monsoon and buyers waiting for the GST cut). Profit tells a harder story. EBITDA was ₹2,469 cr (15.7% of revenue) in FY20, fell to ₹1,711 cr (10.2%) in FY22 as commodity costs rose, recovered to ₹3,115 cr (12.8%) in FY25 and dropped back to ₹2,413 cr (9.8%) in FY26. Net profit of ₹1,685 cr in FY26 is below FY20\'s ₹1,854 cr on 57% more revenue. Q1FY27 was strong (revenue +15.5%, margin 12.5%), but the six-year record says a normal margin is 10-11%, not 13%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ~10% a year, with one flat year in six', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹1,854 cr in FY20, ₹1,685 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 15.7% in FY20, 9.8% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 17, source: SRC.co },
      { type: 'column', title: 'Other income is 9-14% of pre-tax profit in most years', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a strong franchise with cyclical earnings. Revenue follows the summer and the replacement cycle; margin follows commodity prices, the rupee (localisation is 55%, so about 45% of sourcing is still imported) and how hard LG pushes promotions. FY25 was the best year on all three, and brokers\' FY28 forecasts assume a return to it or better. We forecast a recovery to ~12%, not beyond.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Very high returns on little capital; the first big capex cycle in 20 years has begun',
  blocks: [
    { p: 'LG India has needed very little capital: net fixed assets of ₹1,560 cr support ₹24,605 cr of revenue, and working capital is about 16 days of sales (inventory 63 days and receivables 42 days against payables of 75 days). Over FY21-FY26 the business generated ₹9,552 cr of cash from operations, spent ₹2,719 cr on capex and sent ₹8,678 cr out through financing, almost all of it dividends to the Korean parent before the listing. ROCE was 27-57% over the period (Screener basis). Two things now change. First, the ₹5,000 cr Sri City plant roughly doubles the fixed-asset base over four to five years: capex was ₹1,172 cr in FY26 and ₹736 cr in Q1FY27 alone. Second, the company paid no dividend for FY26 and is letting cash build, so equity is growing fast: ROE on average equity fell from 37% in FY24 to 25% in FY26 and we expect ~22% by FY29E.' },
    { pair: [
      { type: 'column', title: 'Capex was a fraction of operating cash flow until FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 57% in FY25, 32% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL.slice(1), series: [{ name: 'ROCE', values: RR('ROCE %').slice(1), fmt: 'pct0' }], labels: 'all', min: 0, max: 60, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '4,512', '5,040', '9,552'],
      ['Capex', '966', '1,753', '2,719'],
      ['Financing outflows (dividends to the parent; lease payments)', '6,260', '2,418', '8,678'],
      { hl: true, cells: ['**Left over**', '**−2,714**', '**869**', '**−1,845**'] },
      ['Memo: cash and bank deposits at the end', '2,763 (Mar-23)', '4,476 (Mar-26)', ''],
    ], source: 'Screener.in cash flow. FY24 includes an interim dividend of ₹2,093 cr (company presentation); no dividend was declared for FY26.' } },
    { callout: '**The capital question:** before listing, the parent took out more than the company earned (₹8,445 cr of financing outflows, almost all dividends, over FY21-FY24 against ₹5,560 cr of profit). Since listing, minority shareholders have received nothing: the FY26 dividend was skipped to fund Sri City. Management says this is "not a permanent position". We assume a 20% payout for FY27E rising to 35% by FY29E; even so cash net of lease liabilities grows from ₹4,017 cr to ~₹{{F.treasury.2|num}} cr by Mar-2029, and returns on equity keep falling.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ₹4,476 cr of cash, and a working-capital cycle that swings with the season',
  blocks: [
    { p: 'At Mar-2026 LG India held ₹4,476 cr of cash and bank deposits (₹66 a share, 4% of the market value) and had no loans; the ₹459 cr that Screener shows as borrowings is lease liabilities for warehouses and offices. Cash rose to ₹5,707 cr at Jun-2026 as summer inventory was sold. Capital work in progress jumped from ₹75 cr to ₹458 cr as Sri City construction began, and capital commitments were ₹1,964 cr. Claims not acknowledged as debt were ₹2,768 cr, mostly income-tax demands (₹2,110 cr); the Advance Pricing Agreement signed in January 2026 removed ₹488 cr of transfer-pricing and royalty exposure for FY14-FY23.' },
    { pair: [
      { type: 'line', title: 'Inventory 63 days, payables 75 days: suppliers fund most of the stock', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash halved in FY22-FY24 (dividends), then rebuilt', unit: 'Cash and bank deposits (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.1|num}}', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}'],
      ['Lease liabilities (Screener: borrowings)', '{{A.borrowings.1|num}}', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}'],
      ['Cash and bank deposits', '{{A.cash.1|num}}', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.1|num}}', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}'],
      ['Capital work in progress', '{{A.cwip.1|num}}', '{{A.cwip.4|num}}', '{{A.cwip.5|num}}', '{{A.cwip.6|num}}'],
      ['Inventories', '{{A.inventories.1|num}}', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}'],
      ['Trade receivables', '{{A.receivables.1|num}}', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}'],
      ['Trade payables', '{{A.payables.1|num}}', '{{A.payables.4|num}}', '{{A.payables.5|num}}', '{{A.payables.6|num}}'],
    ], source: SRC.co + '. Contingent liabilities and commitments: AR FY26 notes 31 and 32.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: LG Electronics Inc. 85%; a 15% float, mostly Indian funds and retail',
  blocks: [
    { pair: [
      { type: 'line', title: 'Institutions hold ~11%: Indian funds 7.8%, foreign funds 3.1%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Retail holders: 10.9 lakh after the IPO, 9.2 lakh by Jun-2026', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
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
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./LGEINDIA.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'LGEINDIA.research.js')) ? require('./LGEINDIA.research') : null;
  const report = {
    symbol: 'LGEINDIA', listing: 'NSE: LGEINDIA · BSE: 544576', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
