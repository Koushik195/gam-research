// Authoring source for the KEI Industries initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; no minorities, no patch needed).
// Part B (KEI.research.js + part2-6, shared KEI.ctx.js) adds the research chapters.
// KEI.val.js first syncs `unallocated` (corp less our depreciation) and the derived multiples into assumptions.json.
// Usage: node tools/authoring/KEI.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'KEI', 'research');
// The initiation text is frozen at 30-Sep-2026. After a results update moves the as-of, the update is written by
// tools/authoring/KEI.update-<Q>.js and initiation.json is left as published (publish.js runs this file).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('KEI: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar \d{4}$/.test(p) && +p.slice(4) >= 2020 && +p.slice(4) <= 2026);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue up 2.8x since FY21 at a flat ~10-10.5% EBITDA margin; profit grew faster as interest fell',
  blocks: [
    { p: 'KEI\'s consolidated revenue rose from ₹4,182 cr in FY21 to ₹11,748 cr in FY26, about 23% a year. Part of that is copper and aluminium: KEI passes metal prices on, and in FY26 volume grew only 6.2% (copper cable volume +15%, aluminium flat) while revenue grew 20.7% (Q4FY26 call). The EBITDA margin on Screener\'s definition (before other income) has sat in a narrow 10.2-11.0% band for six years; the margin the company quotes includes other income (11.8% in FY26). Net profit grew faster than revenue, from ₹273 cr to ₹918 cr, because interest fell from ₹129 cr (FY20) to ₹35-64 cr and other income rose with the QIP cash (₹159 cr in FY26, 13% of pre-tax profit). EPS grew less (₹30.3 to ₹96.1) because the November-2024 QIP added 5.8% to the share count. Q1FY27 revenue rose 23%, EBITDA 53% and profit 40%; the margin reached a record 12.4%.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹4,182 cr in FY21, ₹11,748 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: stuck at 10.2-11.0% for six years', unit: 'EBITDA margin before other income (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 13, source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Net profit: ₹273 cr (FY21) to ₹918 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Other income: 3% of pre-tax profit in FY22, 13% in FY26 (QIP cash and exchange gains)', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** a consistent compounder, but one whose growth has been bought with capital rather than margin. Revenue grew 23% a year with no margin expansion until Q1FY27, profit was helped by lower interest and QIP interest income, and FY26 volume growth was only 6% because the plants were full. FY27-28 are about filling Sanand: we forecast revenue growth of {{F.salesGrowth.0|pct}} / {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} and an EBITDA margin of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Capex outran cash flow, so KEI raised ₹2,000 cr; ROE fell from 20% to 15%',
  blocks: [
    { p: 'Over FY21-FY26 KEI generated ₹2,315 cr of cash from operations, spent ₹2,534 cr on capex and paid ₹180 cr of dividends (Screener). The gap, and the cash on the balance sheet, came from the November-2024 QIP: 52.6 lakh shares at ₹3,800, ₹2,000 cr gross, of which ₹1,450 cr was earmarked for the Sanand plant, ₹276 cr for debt repayment and ₹274 cr for general purposes and issue costs (AR FY26). Capex rose from ₹60-98 cr a year (FY22-FY23) to ₹400 cr (FY24), ₹698 cr (FY25) and ₹1,254 cr (FY26); management now guides ₹600-700 cr a year for 3-4 years (Q1FY27 call). Returns fell as equity rose faster than profit: ROE ~20% in FY23-FY24, 15.6% in FY25 and 14.7% in FY26; ROCE 26-27% to 20-21% (Screener). Working capital is heavy: receivables 57 days and inventory 100 days at Mar-2026, and operating cash flow was negative in FY25.' },
    { pair: [
      { type: 'column', title: 'Capex ran ahead of operating cash flow in FY25-FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 26-27% in FY23-24, 20% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 35, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', '897', '1,418', '2,315'],
      ['Capex', '182', '2,352', '2,534'],
      ['Dividends paid', '67', '113', '180'],
      { hl: true, cells: ['**Operating cash after capex and dividends**', '**648**', '**−1,047**', '**−399**'] },
      ['QIP (Nov-2024, gross)', '–', '2,000', '2,000'],
      ['Memo: cash and bank at the end', '537 (Mar-23)', '1,513 (Mar-26)', ''],
    ], source: 'Screener.in cash flow and balance sheet (consolidated); AR FY26 (QIP)' } },
    { callout: '**The capital question:** KEI has chosen growth over payout (dividend ₹4.50 a share, under 5% of profit). That is right only if the new plants earn their cost of capital. Sanand cost ~₹2,000 cr for ₹6,000 cr of revenue potential (3x asset turn) at KEI\'s ~10.5-11% margins, a pre-tax return on the plant of roughly 25-30% once full, but it only reaches 70-75% use in FY28. Until then the extra depreciation and working capital weigh on returns: we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} in FY27-29E.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash ₹850 cr at Jun-2026, down from ₹1,737 cr a year earlier as Sanand absorbed it',
  blocks: [
    { p: 'At Jun-2026 KEI held ₹1,054 cr of cash and bank balances (₹303 cr of it unspent QIP money) against ₹204 cr of debt (₹166 cr of it channel finance): net cash ₹850 cr, down from ₹1,327 cr at Mar-2026 and ₹1,737 cr at Mar-2025 (company presentation). Acceptances (supplier credit backed by bank letters of credit) were ₹565 cr, so cash net of debt and acceptances was ₹285 cr. Inventory rose by about ₹600 cr in Q1FY27 as Sanand was stocked and some exports invoiced at quarter-end were not yet shipped (Q1FY27 call). The fixed-asset base nearly doubled in a year: net block ₹993 cr to ₹1,686 cr and capital work in progress ₹385 cr to ₹1,002 cr (Mar-2025 to Mar-2026). Credit ratings are AA+ (CARE, ICRA).' },
    { pair: [
      { type: 'line', title: 'Inventory 100 days, receivables 57 days at FY26', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and bank: ₹1,915 cr after the QIP, ₹1,513 cr at Mar-26', unit: 'Cash and bank balances, ₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash', ref: 'A.cash', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. channel finance and leases)', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.6|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables (incl. acceptances)', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Net cash and acceptances: Q1FY27 presentation.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Gupta family 35%, domestic funds up from 16% to 26% since 2023',
  blocks: [
    { pair: [
      { type: 'line', title: 'DIIs 16% to 26%; FIIs 31% to 27% since Dec-2023', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~1.6 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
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
  const v = require('./KEI.val').sync();
  if (v.changed) console.log('assumptions changed: run node src/model.js KEI, then this script again');
  const B = fs.existsSync(path.join(__dirname, 'KEI.research.js')) ? require('./KEI.research') : null;
  const report = {
    symbol: 'KEI', listing: 'NSE: KEI · BSE: 517569', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables & Electricals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: B?.statementNotes || {},
  };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
