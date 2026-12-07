// Authoring source for the Polycab India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; net profit after minorities via
// POLYCAB.patch.js). Part B (POLYCAB.research.js + part2-6, shared POLYCAB.ctx.js) adds the research chapters.
// POLYCAB.val.js first syncs `unallocated` (corp less our depreciation) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/POLYCAB.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'POLYCAB', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; net profit after minorities), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue more than tripled since FY21 and the margin held at ~13-14%',
  blocks: [
    { p: 'Polycab\'s consolidated revenue rose from ₹8,792 cr in FY21 to ₹28,884 cr in FY26, about 27% a year: wires and cables (W&C) volumes grew in double digits most years, copper and aluminium prices rose (Polycab passes them on), and the company took share (organised-market share from 18% at listing in FY19 to 30-31% in FY26, on its own estimate). The EBITDA margin dipped to 10.4% in FY22 when metal prices spiked and the FMEG unit (fans, lights, switches) lost money, then held at 13.1-13.9% from FY23 to FY26. Profit to shareholders grew from ₹882 cr to ₹2,672 cr and EPS from ₹59.2 to ₹177.5. There are no big one-offs in the period. Q1FY27 revenue rose 39%, EBITDA 32% and profit 33%; the margin was 13.8%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹8,792 cr in FY21, ₹28,884 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 10.4% in FY22, 13.1-13.9% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Profit to shareholders: ₹882 cr (FY21) to ₹2,672 cr (FY26)', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 16% of pre-tax profit in FY21, 6% in FY26', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** this is a high-quality growth record: revenue up 3.3x in five years with a steady margin and no losses, write-offs or equity raises. But part of the growth is metal prices. In FY26 volumes rose 18% (management) while revenue rose 29%, and in Q1FY27 volumes rose only low-to-mid single digits while W&C revenue rose 39%. Our forecasts assume metal prices stay flat and growth slows to {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} in FY28-29E.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded growth: 20-25% ROE, capex rising to ₹1,500 cr a year',
  blocks: [
    { p: 'Over FY21-FY26 Polycab generated ₹10,108 cr of cash from operations, spent ₹4,509 cr on capex and paid ₹1,656 cr of dividends (Screener). Capex was ₹190-530 cr a year until FY23 and then stepped up with demand: ₹859 cr (FY24), ₹970 cr (FY25) and ₹1,481 cr (FY26), ~95% of it in W&C (AR FY26 note 41), including an extra-high-voltage (EHV) cable plant due by the end of 2026. Project Spring guides ₹1,200-1,600 cr a year to FY30. ROE has been 18-24% and ROCE 21-33% (Screener), well above the cost of equity, with almost no debt.' },
    { pair: [
      { type: 'column', title: 'Capex stayed well inside operating cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 21% in FY22, 33% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '3,192', '6,916', '10,108'],
      ['Capex', '1,199', '3,310', '4,509'],
      ['Dividends paid', '358', '1,298', '1,656'],
      { hl: true, cells: ['**Left over (into treasury)**', '**1,635**', '**2,308**', '**3,943**'] },
      ['Memo: cash and investments at the end', '2,045 (Mar-23)', '4,287 (Mar-26)', ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated)' } },
    { callout: '**The capital question:** FY26 operating cash flow (₹3,811 cr) was flattered by ₹4,266 cr of acceptances at Mar-2026 (supplier credit backed by letters of credit; ₹1,306 cr a year earlier). If working capital returns to the 45-50 days management calls normal, ₹2,500-3,000 cr of that cash goes back into the business. Our model holds working capital at the FY26 share of revenue, so its cash build to ~₹{{F.treasury.2|num}} cr (Mar-2029) is on the generous side; the P/E target does not depend on it.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹3,990 cr, but supplier credit is doing a lot of the work',
  blocks: [
    { p: 'At Jun-2026 Polycab held ₹4,095 cr of cash, liquid funds and deposits against ₹105 cr of borrowings: net cash ₹3,990 cr (₹4,194 cr at Mar-2026; company definition). The big balance-sheet items are working capital: inventory ₹6,204 cr (Jun-2026, mostly copper, aluminium and finished cable), receivables ₹3,319 cr, trade payables ₹1,698 cr and acceptances ₹5,141 cr. Acceptances (LC-backed payables for metal imports) rose from ₹1,306 cr at Mar-2025 to ₹4,266 cr at Mar-2026 and ₹5,141 cr at Jun-2026; the interest on them (₹67 cr in Q1FY27) is most of the finance cost. Average working capital fell to 15 days in Q1FY27 from 44 in FY25; management expects it to return to 45-50 days.' },
    { pair: [
      { type: 'line', title: 'Inventory ~100 days; payables jumped to 108 days in FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments: ₹2,520 cr (Mar-25), ₹4,287 cr (Mar-26)', unit: 'Investments (mostly liquid and debt funds), ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (liquid and debt funds)', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables incl. acceptances (FY26: ₹1,799 cr + ₹4,266 cr)', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Acceptances: Q4FY26 and Q1FY27 presentations.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Jaisinghani family 61.5%, down from 68.6% in 2020; foreign funds at a record 19%',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 11% to 19% since Mar-2025; DIIs back to 8%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~3.6 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'interest', name: 'Interest' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./POLYCAB.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js POLYCAB, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'POLYCAB.research.js')) ? require('./POLYCAB.research') : null;
  const report = {
    symbol: 'POLYCAB', listing: 'NSE: POLYCAB · BSE: 542652', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables & Electricals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
