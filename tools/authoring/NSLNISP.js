// Authoring source for the NMDC Steel initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, standalone; no subsidiaries). NSLNISP.patch.js only
// restates FY26 EPS on the true share count. Part B (NSLNISP.research.js + part2-6, shared NSLNISP.ctx.js) adds the
// research chapters. NSLNISP.val.js first writes the derived EV/EBITDA multiples into assumptions.json.
// Usage: node tools/authoring/NSLNISP.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'NSLNISP', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/NSLNISP.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('NSLNISP: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const MOD =JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'NSLNISP.json'), 'utf8')).annual;
const SRC = { co: 'Company filings, Screener.in (standalone), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const v = (k, fy) => MOD[k][ix(fy)];
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const i4 = ix('FY24'), i5 = ix('FY25'), i6 = ix('FY26');
const DUES = { FY24: 3898, FY25: 5807, FY26: 6360 }, DTA = { FY24: 650, FY25: 1598, FY26: 1581 }; // company.json (AR FY25, FY26)
const adj = fy => v('netDebt', fy) + DUES[fy] - DTA[fy];

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Three years of accounts: two of start-up losses, one of profit; revenue ₹3,049 cr → ₹13,642 cr',
  blocks: [
    { p: `NSL has reported three years as an operating company. FY24 (seven months of production): revenue ₹${n0(v('sales', 'FY24'))} cr and an EBITDA loss of ₹${n0(-v('ebitda', 'FY24'))} cr. FY25 (first full year, plant half used): ₹${n0(v('sales', 'FY25'))} cr and a loss of ₹${n0(-v('ebitda', 'FY25'))} cr. FY26 (80% used, steel prices helped by the safeguard duty): ₹${n0(v('sales', 'FY26'))} cr and EBITDA of ₹${n0(v('ebitda', 'FY26'))} cr, an 11% margin. Below EBITDA sit ₹1,042 cr of depreciation on a ₹22,000 cr plant and ₹487 cr of finance cost, so net profit was only ₹${n0(v('pat', 'FY26'))} cr after losses of ₹${n0(-v('pat', 'FY24'))} cr and ₹${n0(-v('pat', 'FY25'))} cr. The years before FY24 show a project under construction, not a business.` },
    { pair: [
      { type: 'column', title: 'EBITDA: −₹1,788 cr (FY25) to ₹1,518 cr (FY26); we forecast ₹1,820-2,140 cr', unit: 'EBITDA (₹ crore, Screener basis)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'EBITDA', ref: 'fin.ebitda', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: first profit in FY26; ₹350-620 cr in FY27-29E', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue: ramp-up done; growth slows to 2% a year after FY27E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'EBITDA margin: 11% in FY26; we assume 12-13.6%', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY25', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** FY26 is the only year that says anything about earning power, and it was two different halves: ₹713 cr of EBITDA in nine months, ₹806 cr in the last three. We forecast between the two: ₹7,000-7,500 of EBITDA per tonne of coil against ₹6,184 in FY26. Depreciation and interest (~₹1,450 cr a year) take most of it, so profit stays thin and return on equity stays at 3-4%.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'A ₹24,000-25,000 cr plant that earned 3% on capital in FY26; the next few years are about repaying, not building',
  blocks: [
    { p: `The plant cost ₹24,000-25,000 cr (Crisil) and sits in the books at ₹${n0(v('fixedAssets', 'FY26'))} cr of net fixed assets. Almost all of it was funded by NMDC's equity before the demerger; bank and bond debt peaked at ₹${n0(v('borrowings', 'FY24'))} cr (Mar-24). Capex since commissioning has been small: ₹${n0(v('capex', 'FY25'))} cr in FY25 and ₹${n0(v('capex', 'FY26'))} cr in FY26, and Crisil expects no major project. Cash from operations was −₹${n0(-v('cfo', 'FY24'))} cr in FY24, then ₹${n0(v('cfo', 'FY25'))} cr and ₹${n0(v('cfo', 'FY26'))} cr, but ₹3,113 cr of the last two years' inflow was ore that NSL did not pay NMDC for. Screener's ROCE was −9%, −13% and 3% in FY24-26. No dividend has been paid.` },
    { pair: [
      { type: 'column', title: 'Operating cash turned positive, helped by unpaid ore bills', unit: '₹ crore', x: 'A.labels', from: 'FY24', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Free cash flow FY27-29E: ₹700-1,100 cr a year for debt and dues', unit: 'Free cash flow (₹ crore)', x: 'fin.labels', from: 'FY27E', to: 'FY29E', series: [{ name: 'Free cash flow', ref: 'fin.fcf', fmt: 'num' }], labels: 'all', source: 'GAM Research estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26'], rows: [
      ['Cash from operations', n0(v('cfo', 'FY24')), n0(v('cfo', 'FY25')), n0(v('cfo', 'FY26'))],
      ['of which: increase in ore dues to NMDC', 'n.a.', '2,260', '853'],
      ['Capex (fixed assets purchased)', n0(v('capex', 'FY24')), n0(v('capex', 'FY25')), n0(v('capex', 'FY26'))],
      ['Borrowings at year-end', n0(v('borrowings', 'FY24')), n0(v('borrowings', 'FY25')), n0(v('borrowings', 'FY26'))],
      ['Demerger liability to NMDC at year-end', '2,503', '2,151', '1,851'],
    ], source: 'Screener.in cash flow; AR FY25 and FY26 related-party notes. Interest paid (₹331 cr, ₹652 cr, ₹487 cr) comes on top.' } },
    { callout: '**The capital question:** NSL cannot earn its cost of capital on what the plant cost; at ₹2,100 cr of EBITDA the return on ₹24,000 cr is under 5% after depreciation. Shareholders did not pay that, though: the market values the plant below build cost, and what matters from here is how fast free cash flow repays the banks and NMDC, and whether a buyer pays more for the asset than the market does.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & debt', kicker: 'Balance sheet', title: `Bank net debt is ₹${n0(v('netDebt', 'FY26'))} cr; add what is owed to NMDC and it is ₹${n0(adj('FY26'))} cr even after the tax asset`,
  blocks: [
    { p: `At Mar-2026 NSL had borrowings of ₹${n0(v('borrowings', 'FY26'))} cr (an SBI term loan repayable to Sep-2031 and working-capital loans) and cash of ₹${n0(v('cash', 'FY26'))} cr: debt-to-equity of 0.35x on a net worth of ₹${n0(v('netWorth', 'FY26'))} cr. That looks comfortable. But current liabilities were ₹12,195 cr against current assets of ₹6,459 cr: working capital was negative by ₹5,736 cr (AR FY26). The gap is NMDC: ₹4,508 cr of unpaid iron-ore bills and a ₹1,851 cr demerger liability. Capital creditors (₹1,252 cr) and contractors' arbitration claims (₹2,805 cr, contingent) are further calls on cash. On the asset side inventories were ₹${n0(v('inventories', 'FY26'))} cr (raw materials ₹2,258 cr, up ₹982 cr in the year) and a deferred tax asset of ₹1,581 cr. By Jun-2026 borrowings had risen to ₹5,056 cr.` },
    { pair: [
      { type: 'column', title: 'Trade payables tripled in two years: mostly ore dues to NMDC', unit: '₹ crore', x: 'A.labels', from: 'FY24', series: [{ name: 'Trade payables', ref: 'A.payables', fmt: 'num' }, { name: 'Inventories', ref: 'A.inventories', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Adjusted net debt: ₹8,600-9,200 cr, more than twice the bank figure at Mar-26', unit: '₹ crore', x: ['Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Bank net debt', values: ['FY24', 'FY25', 'FY26'].map(f => v('netDebt', f)), fmt: 'num' }, { name: 'Adjusted net debt (NMDC dues in, tax asset out)', values: ['FY24', 'FY25', 'FY26'].map(adj), fmt: 'num' }], labels: 'all', source: SRC.co + '; AR FY25 and FY26 related-party and deferred-tax notes' },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', `{{A.netWorth.${i4}|num}}`, `{{A.netWorth.${i5}|num}}`, `{{A.netWorth.${i6}|num}}`],
      ['Borrowings', `{{A.borrowings.${i4}|num}}`, `{{A.borrowings.${i5}|num}}`, `{{A.borrowings.${i6}|num}}`],
      ['Cash and bank balances', `{{A.cash.${i4}|num}}`, `{{A.cash.${i5}|num}}`, `{{A.cash.${i6}|num}}`],
      ['Trade payables', `{{A.payables.${i4}|num}}`, `{{A.payables.${i5}|num}}`, `{{A.payables.${i6}|num}}`],
      ['of which ore dues to NMDC', '1,396', '3,655', '4,508'],
      ['Demerger liability to NMDC', '2,503', '2,151', '1,851'],
      ['Net fixed assets', `{{A.fixedAssets.${i4}|num}}`, `{{A.fixedAssets.${i5}|num}}`, `{{A.fixedAssets.${i6}|num}}`],
      ['Inventories', `{{A.inventories.${i4}|num}}`, `{{A.inventories.${i5}|num}}`, `{{A.inventories.${i6}|num}}`],
      ['Deferred tax asset', '650', '1,598', '1,581'],
    ], source: SRC.co + '. Dues to NMDC and deferred tax from AR FY25 and AR FY26 (notes 2.5, 2.15, 2.30.5).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Government 60.8%, LIC 13.5%, foreign funds 5.5%, seven lakh small holders',
  blocks: [
    { pair: [
      { type: 'line', title: 'Nothing has moved much since listing: the Government is still at 60.79%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }, { name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 8.1 lakh at the peak, 7.1 lakh now', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY24–FY29E (standalone; the plant started in Aug-2023)', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 20 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 400 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true },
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
  require('./NSLNISP.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'NSLNISP.research.js')) ? require('./NSLNISP.research') : null;
  const report = {
    symbol: 'NSLNISP', listing: 'NSE: NSLNISP · BSE: 543768', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & Mining',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
