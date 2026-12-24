// Authoring source for the Aditya Infotech (CP PLUS) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; all subsidiaries 100% owned).
// Part B (CPPLUS.research.js + part2-6, shared CPPLUS.ctx.js) adds the research chapters.
// CPPLUS.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/CPPLUS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CPPLUS', 'research');
// As-of guard (TCS.js precedent): after a results update moves assumptions.asOf, the initiation text and its derived multiples stay frozen.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CPPLUS: model is past the initiation as-of; initiation.json and multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar 20(2[1-9])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Eight flat years, then one year that changed everything',
  blocks: [
    { p: 'Aditya Infotech\'s revenue went from ₹1,149 cr in FY21 to ₹3,112 cr in FY25, about 28% a year, with an operating margin (EBITDA before other income) stuck at 5-8%: a distributor-assembler earning thin margins on CP PLUS cameras and on Dahua products it imported. FY26 broke the pattern. The government\'s STQC certification rule removed most Chinese-brand cameras from the market, CP PLUS doubled its share, and revenue rose 36% to ₹4,221 cr while the margin jumped to 13.4% (18.1% in Q4FY26). Profit was ₹368 cr against an adjusted ₹138 cr in FY25 (the reported ₹351 cr includes a ₹213 cr accounting gain from buying out Dixon\'s half of the AIL Dixon plant). Q1FY27 kept going: revenue +89.5%, profit +333%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,149 cr in FY21, ₹4,221 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 5-8% for years, 13.4% in FY26', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY21', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 16, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Reported and adjusted profit (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue', '2,782', '3,112', '4,221', '1,402'],
      ['EBITDA, company basis (incl. other income)', '–', '258', '579', '208'],
      ['Gain on remeasuring the 50% AIL Dixon stake (pre-tax)', '–', '249', '–', '–'],
      ['Reported profit after tax', '115', '351', '368', '142'],
      { hl: true, cells: ['**Adjusted profit (company)**', '115', '**138**', '**368**', '**142**'] },
    ], source: 'Q4FY26 and Q1FY27 presentations; Screener.in (FY24). The gain is Rs213 cr after deferred tax.' } },
    { callout: '**Our view:** FY26 is not a normal year to extrapolate from: it combined a regulatory windfall (rivals removed), a price increase in Q4 and cheap inventory bought before memory prices rose. Q1FY27 (14.5% operating margin) is the better guide to steady-state profitability. On 30-Sep-2026 the stock traded at ~95x trailing EPS and ~68x our FY27E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns jumped with margins; cash flow did not follow',
  blocks: [
    { p: 'This has been a light-asset business: capex was ₹3-26 cr a year until FY25 and ₹136 cr in FY26 (housing plant, lens line, capacity at Kadapa). The AIL Dixon buy-out in Sep-2024 was paid in shares (73 lakh shares worth ₹249 cr), and left ₹535 cr of goodwill on the balance sheet. The IPO\'s ₹476 cr of net fresh money went mostly to repaying ₹375 cr of debt. The Sep-2026 QIP (₹1,500 cr) is for Kadapa Phase III and a new Greater Noida plant, much bigger than anything the company has built so far. Management also talks of "selective inorganic growth" and is hiring an M&A head.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow lagged profit in FY24-FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Net profit', ref: 'A.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 19% in FY25, 29% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** at today\'s margins the business earns 25-30% on its capital, but every rupee of growth needs working capital (inventory and dealer credit), so profit has not turned into cash: operating cash flow was ₹27 cr in FY25 and ₹13 cr in FY26 against ₹351 cr and ₹368 cr of profit. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, diluted by ~₹1,470 cr of QIP cash earning deposit rates. Dividends are token (₹1.64 a share).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Debt repaid with the IPO, cash added by the QIP; working capital is the swing factor',
  blocks: [
    { p: 'At Mar-2025 Aditya Infotech owed banks ₹413 cr. The IPO money repaid most of it: at Mar-2026 bank borrowings were ₹113 cr, lease liabilities ₹67 cr and supplier\'s credit ₹76 cr (Screener counts all three as borrowings, ₹256 cr), against cash and bank balances of ₹200 cr. The QIP added ~₹1,500 cr of cash on 25-Sep-2026 (not in any balance sheet before our as-of date). Inventory (₹1,104 cr) and trade receivables (₹1,404 cr) together were 59% of FY26 revenue, funded largely by suppliers (trade payables ₹1,601 cr). Management is buying chips and memory ahead and paying some suppliers in advance, so the cash cycle may lengthen in FY27 (Q4FY26 call).' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener basis)', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Net worth: ₹191 cr in FY21, ₹1,877 cr in FY26 (AIL Dixon shares, IPO)', unit: 'Net worth (₹ crore)', x: 'A.labels', from: 'FY21', series: [{ name: 'Net worth', ref: 'A.netWorth', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.5|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}'],
      ['Borrowings incl. leases and supplier\'s credit (Screener)', '{{A.borrowings.4|num}}', '{{A.borrowings.5|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}'],
      ['Cash and bank', '{{A.cash.4|num}}', '{{A.cash.5|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}'],
      ['Net fixed assets (incl. ₹535 cr goodwill from FY25)', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.5|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.5|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}'],
    ], source: SRC.co + '. AR FY26 consolidated balance sheet (27-May-2026).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Khemka family holds ~75%; funds bought in at the IPO',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters ~75% since listing; Indian funds up to 14-15%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~40,000 at listing, 58,000 by Jun-26', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 50 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 500 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./CPPLUS.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'CPPLUS.research.js')) ? require('./CPPLUS.research') : null;
  const report = {
    symbol: 'CPPLUS', listing: 'NSE: CPPLUS · BSE: 544466', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables & Electronics',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
