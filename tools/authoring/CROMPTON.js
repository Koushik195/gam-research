// Authoring source for the Crompton Greaves Consumer Electricals initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the owners' basis via
// CROMPTON.patch.js). Part B (CROMPTON.research.js + part2-6, shared CROMPTON.ctx.js) adds the research chapters.
// CROMPTON.val.js first syncs `unallocated` (corporate cost less segment D&A) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/CROMPTON.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CROMPTON', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/CROMPTON.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CROMPTON: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR =JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 69% since FY21; profit before one-offs lower than in FY21',
  blocks: [
    { p: 'Consolidated revenue rose from ₹4,804 cr in FY21 to ₹8,096 cr in FY26, about 11% a year, but more than a quarter of the increase is Butterfly, bought in March 2022 (₹915 cr of FY26 revenue). Organic growth was slower: ECD +10% a year, Lighting broadly flat. The EBITDA margin peaked at 15.0% in FY21 (cheap inputs, low spending in the Covid year), fell to 11.2% in FY23 and 9.8% in FY24 as commodity costs, BLDC price competition, higher brand spend and a weak Butterfly year hit at once, recovered to 11.5% in FY25 and slipped to 10.2% in FY26 (a cool summer). Profit tells the same story: EPS before exceptional items was ₹9.34 in FY22 and ₹7.70 in FY26. Reported FY26 was a loss (EPS −₹3.76) because of the ₹716 cr Butterfly impairment.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,804 cr in FY21, ₹8,096 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 15.0% in FY21, 10-11.5% since FY23', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 16, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'EPS before exceptional items: ₹9.34 (FY22), ₹7.70 (FY26)', unit: 'EPS before exceptional items (₹)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'EPS before exceptional items', values: [8.60, 9.34, 7.28, 6.84, 8.64, 7.70], fmt: 'n2' }], labels: 'all', source: 'AR FY22 and FY26; Screener.in; GAM Research (FY21 excludes a ₹77 cr tax write-back; FY22 adds back the ₹13 cr Butterfly acquisition cost; FY26 adds back ₹756 cr of exceptional items net of their ₹18 cr tax saving)' },
      { type: 'column', title: 'Reported profit: FY26 a loss after the Butterfly impairment', unit: 'Net profit to shareholders (₹ crore), reported', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** Crompton is a strong fans-and-pumps franchise that has not grown its earnings for five years. Three things held profit back: the ECD margin fell from ~19-20% (FY21-FY22) to 13-15% as BLDC fans, competition and brand spend reset the category; lighting shrank until FY24; and Butterfly earned little on ~₹1,914 cr invested. FY26 was a clean-up year (impairment, Vadodara restructuring, labour codes). Our forecasts assume a recovery to an ~11.5% EBITDA margin by FY29E, at the bottom of management\'s 11-12% FY29 goal, not a return to FY21.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Asset-light and cash-generative; one big bet (Butterfly) has destroyed value',
  blocks: [
    { p: 'Over FY21-FY26 Crompton generated ₹4,422 cr of cash from operations, spent only ~₹547 cr on capex (₹20-171 cr a year; it outsources much of its manufacturing) and paid ₹1,078 cr of dividends (Screener). The one large use of capital was Butterfly: ~₹1,914 cr for 75%, paid in phases from March 2022 and funded partly with debt (borrowings ₹1,686 cr at Mar-2022, now only ~₹199 cr of lease liabilities). That deal is why ROCE fell from 35% (FY21) to 16-19% (FY23-FY26) on Screener\'s basis and why FY26 carries a ₹716 cr impairment. From FY27 management guides ~₹120 cr a year of capex plus a ~₹350 cr greenfield plant over two to three years, and a ~35% cash payout.' },
    { pair: [
      { type: 'column', title: 'Capex is a small fraction of operating cash flow', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 35% in FY21, 16-19% after the Butterfly deal', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '2,106', '2,316', '4,422'],
      ['Capex', '270', '277', '547'],
      ['Dividends paid', '501', '577', '1,078'],
      { hl: true, cells: ['**Left over (before acquisitions and debt)**', '**1,335**', '**1,462**', '**2,797**'] },
      ['Memo: Butterfly (75%, from Mar-2022)', '~1,914', '–', '~1,914'],
      ['Memo: borrowings at the end (FY26: lease liabilities)', '1,005 (Mar-23)', '199 (Mar-26)', ''],
    ], source: 'Screener.in cash flow and balance sheet; Butterfly cost from the Q4FY26 presentation (slide 9)' } },
    { callout: '**The capital question:** the core business needs little capital and throws off ~₹650-750 cr of cash a year. Butterfly absorbed three years of that cash and now earns ~₹57 cr of segment EBIT (FY26), a ~3% pre-tax return on the price paid. The impairment brings the book value closer to reality; it does not bring the cash back. With the debt repaid, cash rebuilds to ~₹{{F.treasury.2|num}} cr (net of leases) by Mar-2029 in our model unless it is spent on a buyback, the greenfield plant or another acquisition.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ~₹956 cr, negative working capital, goodwill down to ₹779 cr',
  blocks: [
    { p: 'At Mar-2026 Crompton held ₹184 cr of cash and ₹971 cr of investments (mostly debt mutual funds and bonds) against ~₹199 cr of lease liabilities and no bank debt: net cash ~₹956 cr. Working capital is negative: payables (₹1,850 cr) exceed inventory (₹744 cr); the cash conversion cycle was −24 days in FY26 (Screener). Receivables jumped to ₹1,085 cr (49 days) from ₹702 cr, partly government receivables from solar pumps and rooftops, which management says are now being paid on time. Goodwill is ₹779 cr (ECD ₹590 cr, Lighting ₹189 cr) after the ₹506 cr Butterfly goodwill was written off; the minority interest in Butterfly is ₹469 cr (AR FY26).' },
    { pair: [
      { type: 'line', title: 'Payables far exceed inventory: cash conversion −24 days in FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹1,686 cr after the Butterfly deal, leases only now', unit: 'Borrowings incl. lease liabilities (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.5|num}}', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}'],
      ['Borrowings (FY26: lease liabilities only)', '{{A.borrowings.5|num}}', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}'],
      ['Cash and bank balances', '{{A.cash.5|num}}', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}'],
      ['Investments', '{{A.investments.5|num}}', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}'],
      ['Net fixed assets (incl. goodwill and brands)', '{{A.fixedAssets.5|num}}', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}'],
      ['Inventories', '{{A.inventories.5|num}}', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}'],
      ['Trade receivables', '{{A.receivables.5|num}}', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}'],
      ['Trade payables', '{{A.payables.5|num}}', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}'],
    ], source: SRC.co + '. Goodwill and minority interest: AR FY26 notes 13 and 36.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: no promoter; Indian funds own two-thirds, foreign funds have left',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 36% to 20%, DIIs 48% to 66% since 2023-24', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.2 lakh to 3.1 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'otherIncome', name: 'Other income (incl. exceptional items in history)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (owners)', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./CROMPTON.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js CROMPTON, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'CROMPTON.research.js')) ? require('./CROMPTON.research') : null;
  const report = {
    symbol: 'CROMPTON', listing: 'NSE: CROMPTON · BSE: 539876', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
