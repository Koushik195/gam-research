// Authoring source for the R R Kabel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, no patch needed).
// Part B (RRKABEL.research.js + part2-6, shared RRKABEL.ctx.js) adds the research chapters.
// RRKABEL.val.js first syncs `unallocated` (corp less our depreciation) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/RRKABEL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'RRKABEL', 'research');
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('RRKABEL: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated; FY18-FY19 standalone), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 3.6x since FY21; the margin only broke out of 6-7% in FY26',
  blocks: [
    { p: 'R R Kabel\'s consolidated revenue rose from ₹2,724 cr in FY21 to ₹9,722 cr in FY26, about 29% a year. Two things drove it: the Luminous home-electricals purchase (May-2022) doubled FMEG, and wires and cables grew with volume (~16% in FY26) and copper prices. The EBITDA margin on Screener\'s definition (before other income) fell from 8.5% (FY21) to 5.8-7.0% in FY22-FY25 as FMEG lost ₹46-70 cr a year and copper inflated revenue, then rose to 8.1% in FY26 and 8.9% in Q1FY27 as W&C scale improved and FMEG losses shrank. Net profit rose from ₹135 cr (FY21) to ₹492 cr (FY26); EPS from ₹12.2 to ₹43.5. Q1FY27 revenue rose 54% (volume +17%, metal prices ~+40%), EBITDA doubled and profit rose 129%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹2,724 cr in FY21, ₹9,722 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 5.8-7.0% in FY22-25, 8.1% in FY26', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 4, max: 10, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹135 cr (FY21) to ₹492 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 7% of pre-tax profit in FY26, mostly exchange gains', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a fast grower whose profitability is only now catching up. For four years the FMEG bet and copper inflation kept the margin at 6-7%; FY26 and Q1FY27 show what scale in wires and cables can do. The forecast question is whether the margin keeps rising to management\'s 10.5% W&C target while UltraTech enters house wires. We forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Self-funded growth: capex rising to ₹650 cr in FY27; ROE back above 20%',
  blocks: [
    { p: 'Over FY21-FY26 R R Kabel generated ₹1,609 cr of cash from operations, spent ₹1,071 cr on capex and paid ₹309 cr of dividends (Screener). Unlike KEI, it has not needed outside equity: the Sep-2023 IPO was almost all an offer for sale by existing holders (fresh issue only ₹181 cr). Capex rose from ₹47-108 cr a year (FY21-FY23) to ₹367 cr (FY25) and ₹291 cr (FY26); Project RRise adds ₹1,200 cr over FY26-FY28, ₹600-650 cr of it in FY27, ~80% for cables (Q1FY27 call). ROE was 14-19% in FY21-FY23, 21% in FY24, 15.7% in FY25 and 20.8% in FY26 (Screener). Cash conversion swings with copper: operating cash flow was 140% of EBITDA in FY23 and 38% in FY26, when inventory rose ₹760 cr.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex in five of six years', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 15-18% to FY23, 28% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '481', '1,128', '1,609'],
      ['Capex', '223', '848', '1,071'],
      ['Dividends paid', '78', '231', '309'],
      { hl: true, cells: ['**Operating cash after capex and dividends**', '**180**', '**49**', '**229**'] },
      ['IPO fresh issue (Sep-2023, gross)', '–', '181', '181'],
      ['Memo: borrowings at the end', '996 (Mar-23)', '337 (Mar-26)', ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY24 (IPO)' } },
    { callout: '**The capital question:** the business has funded itself and paid out ~20% of profit, a better record than most fast-growing cable makers. The risk is working capital rather than capex: on our estimate every 10% on copper ties up ₹150-200 cr more in inventory and receivables at FY26 scale. With ₹1,200 cr of capex in three years and capacity added every six months, we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Roughly debt-neutral at Mar-2026, but inventory jumped 75% in FY26',
  blocks: [
    { p: 'At Mar-2026 R R Kabel had ₹337 cr of borrowings (including ₹105 cr of lease liabilities) against ₹91 cr of cash and ₹255 cr of investments, of which ₹163 cr is a 5.6 million-share stake in the group company Ram Ratna Wires, ₹50 cr liquid mutual funds and ₹29 cr the Bangladesh joint venture (AR FY26 note 3). Excluding the group stake and the joint venture, it carried ~₹200 cr of net debt including leases. Inventory rose from ₹1,011 cr to ₹1,771 cr in FY26 (finished goods doubled with copper prices and export goods in transit), receivables to ₹998 cr and trade payables to ₹1,364 cr. Net working capital was 50 days at Jun-2026 (company). The bank lines are rated by India Ratings (we did not read the latest rationale; see data gaps).' },
    { pair: [
      { type: 'line', title: 'Inventory 81 days, receivables 37 days at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹996 cr (Mar-23) to ₹337 cr (Mar-26)', unit: 'Borrowings incl. leases, ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.3|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.3|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and bank balances', '{{A.cash.3|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}', '{{A.cash.8|num}}'],
      ['Investments (incl. Ram Ratna Wires stake)', '{{A.investments.3|num}}', '{{A.investments.6|num}}', '{{A.investments.7|num}}', '{{A.investments.8|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.3|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Inventories', '{{A.inventories.3|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.3|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
      ['Trade payables', '{{A.payables.3|num}}', '{{A.payables.6|num}}', '{{A.payables.7|num}}', '{{A.payables.8|num}}'],
    ], source: SRC.co + '. Investments: AR FY26 note 3. Screener\'s FY23 net worth excludes ₹415 cr of preference shares converted before the IPO.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Kabra family 61%; foreign funds up, domestic funds down in 2026',
  blocks: [
    { pair: [
      { type: 'line', title: 'FIIs 4.7% to 10.7%; DIIs 8.8% to 11.9% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~1.4 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY18–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 100 } },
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
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  const v = require('./RRKABEL.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js RRKABEL, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'RRKABEL.research.js')) ? require('./RRKABEL.research') : null;
  const report = {
    symbol: 'RRKABEL', listing: 'NSE: RRKABEL · BSE: 543981', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables & Electricals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
