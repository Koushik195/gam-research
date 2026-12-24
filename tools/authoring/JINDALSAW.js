// Authoring source for the Jindal Saw initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners via JINDALSAW.patch.js).
// Part B (JINDALSAW.research.js + part2-6, shared JINDALSAW.ctx.js / ctx2.js) adds the research chapters.
// JINDALSAW.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/JINDALSAW.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'JINDALSAW', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/JINDALSAW.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('JINDALSAW: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cyclical that peaked in FY24-25: operating EBITDA ₹3,444 cr in FY25, ₹2,229 cr in FY26, ₹391 cr in Q1FY27',
  blocks: [
    { p: 'Revenue rose from ₹13,298 cr (FY22) to ₹20,958 cr (FY24) on the Jal Jeevan Mission water boom and Middle East exports, held at ₹20,829 cr in FY25 and fell 14% to ₹17,895 cr in FY26. Operating EBITDA (before other income) went from ₹1,399 cr (10.5%) in FY22 and ₹1,676 cr (9.4%) in FY23 to ₹3,326 cr (15.9%) and ₹3,444 cr (16.5%) in FY24-25, then ₹2,229 cr (12.5%) in FY26, after a ₹156 cr write-off at Jindal ITF. Q1FY27 made ₹391 cr (8.8%), the lowest margin since FY23. Profit to owners: ₹644 cr (FY23), ₹1,677 cr (FY24), ₹1,738 cr (FY25), ₹973 cr (FY26) and ₹104 cr in Q1FY27.' },
    { pair: [
      { type: 'column', title: 'Revenue: up 58% in two years, then down 14% in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 16.5% in FY25, 12.5% in FY26 (8.8% in Q1FY27)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'What Jindal Saw sold (₹ crore, AR FY26 note 42)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ['Iron and steel pipes (SAW, DI, seamless, stainless; incl. pipe services)', '17,919', '14,698', '−18%'],
      ['Pellets', '1,787', '1,479', '−17%'],
      ['Others (precision strips, BPO, services)', '334', '1,099', '×3.3'],
      ['Customers in India', '14,197', '11,338', '−20%'],
      ['Customers outside India', '6,632', '6,558', '−1%'],
      { hl: true, cells: ['**Revenue from operations**', '**20,829**', '**17,895**', '**−14%**'] },
    ], source: 'Annual Report FY26, note 42 (disaggregation of revenue by product and geography). Products exclude other operating revenue (₹619 cr in FY26).' } },
    { callout: '**Our view:** the FY26 fall started at home, not in the Gulf. Indian revenue fell 20% as Jal Jeevan Mission payments dried up and ductile-iron (DI) pipe prices fell; exports held until the MENA conflict shut shipping in March 2026. Q1FY27 then lost both. FY24-25 margins (16-17%) were the top of the cycle, not the norm: the FY20-26 median is 12%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE 21% at the peak (FY24), 10% in FY26; the next ₹3,000 cr goes to the Middle East',
  blocks: [
    { p: 'Jindal Saw spent ₹323 cr on fixed assets in FY23, ₹863 cr in FY24 (incl. the Sathavahana DI plant bought under the insolvency code), ₹1,031 cr in FY25 and ₹1,076 cr in FY26 (Screener basis). Operating cash flow was ₹1,616 cr (FY23), ₹2,593 cr (FY24), ₹2,335 cr (FY25) and ₹1,771 cr (FY26), so debt fell. Next: no new Indian capacity, ₹500-600 cr of Indian capex in FY27 and ₹400-500 cr in FY28 (management, 28-Apr-2026), plus a ~US$300 mn seamless plant in Abu Dhabi (100%, start-up in FY29) and a 51% share of Saudi SAW and DI pipe joint ventures. Term debt is guided to rise from ~₹500 cr to ~₹3,500 cr (15-Jul-2026).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex in each of the last four years', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 21% in FY24, 10% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E, below a ~13% cost of equity, while the company commits ~₹2,800 cr to an Abu Dhabi seamless plant in a region where Welspun, EPIC and others are also adding pipe capacity. ROCE above the cost of capital came only in FY24-25. The new plants have to run near capacity to change that, and management itself expects ~50% utilisation in their first year.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt ₹4,043 cr at Mar-2026 on our basis (company: ₹2,528 cr institutional), and working capital that swells with volume',
  blocks: [
    { p: 'At Mar-2026 Jindal Saw had ₹4,040 cr of borrowings plus ₹651 cr of leases (₹4,691 cr in all) against ₹543 cr of cash and bank balances and ₹105 cr of investments: net debt ₹4,043 cr on Screener\'s basis, which we use. The company quotes "net institutional debt" of ₹2,528 cr (₹2,472 cr at Jun-2026), of which long-term debt ₹692 cr; the difference is leases and the non-institutional loans of Jindal ITF. Working capital is heavy: inventory of ₹5,267 cr (191 days on Screener) and receivables of ₹3,094 cr against payables of ₹2,623 cr. Management says working capital will rise again when volumes recover (15-Jul-2026). CARE rates the long-term debt AA (Stable), reaffirmed in June 2026.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): 66 in FY26, from −17 in FY21', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings incl. leases: ₹6,031 cr (FY22) to ₹4,691 cr (FY26)', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (incl. JVs at equity-method value)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Contingent items (AR FY26, standalone note 51): bank guarantees ₹2,129 cr; corporate guarantees for subsidiaries and JVs ₹339 cr; letters of credit ₹1,078 cr. Non-controlling interest −₹292 cr (Jindal ITF −₹372 cr).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the P.R. Jindal family holds 63.25%; Indian funds bought the 2026 rally, foreign funds kept selling',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters flat at ~63%; foreign funds down, domestic funds up', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 1.16 lakh (Dec-23), 2.14 lakh (Dec-25), 1.78 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'otherIncome', name: 'Other income (incl. JV share)', flag: { type: 'pct', th: 60 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./JINDALSAW.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'JINDALSAW.research.js')) ? require('./JINDALSAW.research') : null;
  const report = {
    symbol: 'JINDALSAW', listing: 'NSE: JINDALSAW · BSE: 500378', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Steel Pipes',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
