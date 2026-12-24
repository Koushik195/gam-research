// Authoring source for the HFCL initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners via HFCL.patch.js).
// Part B (HFCL.research.js + part2-6, shared HFCL.ctx.js / ctx2.js) adds the research chapters.
// HFCL.val.js first writes the derived multiples into assumptions.json. Usage: node tools/authoring/HFCL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'HFCL', 'research');
// As-of guard (added with the Q2FY27 results update, as in TCS.js): after the 30-Sep-2026 initiation the text and the
// derived multiples (HFCL.val.js) stay as published; tools/publish.js runs this file on every publish.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('HFCL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Ten flat years, then one that changed everything: revenue +22% in FY26 and +120% in Q1FY27',
  blocks: [
    { p: 'For a decade HFCL was a ₹4,000-4,700 cr business: revenue was ₹4,738 cr in FY19 and ₹4,949 cr in FY26, with an operating margin (EBITDA before other income) of 9-14% and profit to owners of ₹220-330 cr. FY25 was the low point: optical fibre prices slumped, the turnkey book thinned and Q4FY25 made a loss (operating margin 11%, profit ₹177 cr). Then the mix changed. Exports rose from 12% of revenue in FY25 to 41% in FY26 and 55% in Q1FY27 as US hyperscalers bought high-fibre-count cable; the operating margin went to 15.4% in FY26 and 21.6% in Q1FY27, when one quarter\'s profit to owners (₹229 cr) was 73% of FY26\'s. Turnkey (EPC) revenue fell from ₹3,218 cr in FY21 to ₹1,875 cr in FY26 and lost money.' },
    { pair: [
      { type: 'column', title: 'Revenue: flat at ₹4,000-5,000 cr for eight years, then a jump', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 11% in FY25, 15.4% in FY26 (21.6% in Q1FY27)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 5, max: 18, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Where the profit came from: segment EBITDA (₹ crore; result + depreciation)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Telecom products (fibre, cable, data-centre, networking)', '483', '295', '234', '911', '~531'],
      ['  margin', '18.3%', '15.8%', '9.8%', '31.1%', '~33%'],
      ['Turnkey contracts and services (EPC, O&M)', '174', '370', '255', '−111', '~−87'],
      ['  margin', '8.3%', '14.2%', '16.0%', '−5.9%', '~−31%'],
      ['Defence and others', '2', '4', '−2', '1', 'n.d.'],
      { hl: true, cells: ['**Operating EBITDA (Screener, excl. other income)**', '**619**', '**582**', '**449**', '**764**', '**414**'] },
    ], source: 'AR FY24 and FY26 consolidated segment notes; Q1FY27 segment results as reported on 22-Jul-2026 (telecom products result ₹483.9 cr, turnkey −₹87.5 cr) plus ~₹47 cr depreciation (estimate from the FY26 split); Screener.in. Segment results include part of other income.' } },
    { callout: '**Our view:** HFCL\'s earnings are now one business: optical fibre and cable sold into an AI-driven up-cycle, mostly for export. That business earned a 31% segment margin in FY26 and ~33% in Q1FY27 against 10-18% in FY23-25. Turnkey projects, once the larger half, are now a drag. The question for the valuation is how much of the telecom-products margin is structural (mix, high-count cable, data-centre products) and how much is the price cycle.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns were poor for a decade; growth was funded by equity, debt and suppliers',
  blocks: [
    { p: 'Between FY22 and FY26 HFCL generated ₹413 cr of operating cash in total (₹205, 235, −45, 396 and −378 cr) while spending ₹1,689 cr on fixed assets (Screener): free cash flow was negative in four of five years. The gap was filled with equity (₹606 cr in FY22, warrant conversions of ₹111 cr in FY24, a ₹550 cr QIP in Dec-2025 and ₹139 cr of the ₹555 cr promoter warrants in May-2026) and debt (₹783 cr in FY22, ₹1,896 cr in FY26). ROCE (Screener) fell from 20% in FY21 to 8% in FY25 and was 11% in FY26. The next wave of capex is bigger: ₹640 cr in FY27 and ₹615 cr in FY28 for fibre draw towers, IBR cable lines, a 300 MT preform plant (₹580 cr, Jul-2029), data-centre connectivity plants (5x capacity) and a 1,000-acre ammunition complex in Andhra Pradesh.' },
    { pair: [
      { type: 'column', title: 'Capex above operating cash in four of the last five years', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener basis): 20% in FY21, 8% in FY25, 11% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** we forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E on peak-cycle telecom-products margins, well above HFCL\'s 7-11% of FY23-26 and above a ~13.7% cost of equity. Whether that lasts depends on fibre prices, not on HFCL alone. Dividends are token (₹0.10 a share for FY26).' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Working capital is the problem: 208 working-capital days and negative operating cash in a record year',
  blocks: [
    { p: 'At Mar-2026 HFCL had ₹1,896 cr of borrowings (incl. ₹152 cr of buyers\' credit and leases) against ₹468 cr of cash and bank balances (₹328 cr of the deposits are pledged as margin money for guarantees). Net debt was ~₹1,290 cr. The balance sheet is heavy with working capital: trade receivables ₹2,212 cr (plus ₹270 cr non-current), inventory ₹1,416 cr, project and vendor advances ₹791 cr, unbilled revenue ₹604 cr and indirect-tax credits ₹358 cr, against trade payables of ₹1,007 cr, ₹434 cr of which the suppliers have been paid early by a finance provider (supplier finance; credit period 120-240 days). Operating cash flow was −₹378 cr in FY26 despite record profit. CARE (14-Jul-2026) puts the operating cycle at 191 days (214 in FY25), 57% of debtors from strong counterparties (BSNL, state water boards) and ₹1,439 cr of receivables not yet due.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): 208 in FY26', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Working-capital days', values: RR('Working Capital Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹783 cr (FY22) to ₹1,896 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases and buyers\' credit', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (incl. pledged deposits)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Net fixed assets (incl. intangibles)', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress (incl. intangibles under development)', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables (current)', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
    ], source: SRC.co + '. Contingent liabilities (AR FY26 note 47): bank guarantees ₹764 cr, letters of credit ₹358 cr, tax and other claims ₹74 cr.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 28.3% (31.7% after the warrants), foreign funds doubled to 15.7% in one quarter',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters sold and were diluted; foreign funds bought the re-rating', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 6.5 lakh (Dec-23) to 8.7 lakh (Sep-25), 7.3 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 30 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 100 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 40 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (excl. other income)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct' },
      { key: 'otherIncome', name: 'Other income', flag: { type: 'pct', th: 200 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./HFCL.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'HFCL.research.js')) ? require('./HFCL.research') : null;
  const report = {
    symbol: 'HFCL', listing: 'NSE: HFCL · BSE: 500183', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Telecom Equipment',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
