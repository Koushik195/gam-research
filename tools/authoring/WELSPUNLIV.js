// Authoring source for the Welspun Living initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners and the
// post-buyback share count via WELSPUNLIV.patch.js). Part B (WELSPUNLIV.research.js + part2-6, shared
// WELSPUNLIV.ctx.js / ctx2.js) adds the research chapters. WELSPUNLIV.val.js first syncs the revenue build and the
// derived multiples into assumptions.json. Usage: node tools/authoring/WELSPUNLIV.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'WELSPUNLIV', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/WELSPUNLIV.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('WELSPUNLIV: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'A cyclical exporter: EBITDA has swung between ₹750 cr and ₹1,370 cr in five years, and FY26 was the second trough',
  blocks: [
    { p: 'Revenue grew from ₹6,741 cr in FY20 to ₹10,545 cr in FY25 (9.4% a year), then fell 11% to ₹9,399 cr in FY26 when the US raised duties on Indian goods to 50%. Operating EBITDA (before other income) shows the cycle more plainly: ₹1,362 cr in FY22, ₹753 cr in FY23 (cotton at record prices and US retailers cutting stock), ₹1,369 cr in FY24, ₹1,299 cr in FY25 and ₹794 cr in FY26. The margin has been 18% (FY20-21), 9% (FY23), 14% (FY24) and 8.4% (FY26). Profit to owners was ₹601 cr in FY22, ₹199 cr in FY23, ₹681 cr in FY24 and ₹204 cr in FY26. The margin was last above 15% in FY21.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹10,545 cr in FY25, ₹9,399 cr in FY26 (−11%)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: two troughs in four years (9.3% in FY23, 8.4% in FY26)', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'The two segments in FY25 and FY26 (₹ crore; EBITDA on the company\'s basis, which includes other income)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ['Home textiles: external revenue', '9,834', '8,940', '−9%'],
      ['Home textiles: EBITDA (margin)', '1,290 (13.1%)', '779 (8.7%)', '−40%'],
      ['Home textiles: profit before tax', '813', '317', '−61%'],
      ['Flooring: external revenue', '889', '736', '−17%'],
      ['Flooring: EBITDA (margin)', '74 (8.3%)', '29 (3.9%)', '−61%'],
      ['Flooring: profit before tax', '−40', '−64', 'loss widened'],
      ['Unallocated income (treasury and other)', '87', '54', ''],
      { hl: true, cells: ['**Consolidated EBITDA, company basis / Screener basis**', '**1,451 / 1,299**', '**862 / 794**', '**−41% / −39%**'] },
    ], source: 'Annual Report FY26, consolidated note 28 (segment information). Screener\'s operating profit leaves out other income (₹152 cr in FY25, ₹69 cr in FY26).' } },
    { callout: '**Our view:** this is a volume-and-spread business with high fixed costs. A 9% fall in home-textile revenue took 40% off its EBITDA in FY26. The same gearing works on the way up, which is what Q1FY27 showed (revenue +24%, operating EBITDA +43%). Flooring has lost money before tax in both years on ₹1,570 cr of segment assets.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE of 14-16% in good years and 6% in bad ones; cash has gone to debt reduction and two buybacks',
  blocks: [
    { p: 'Capex was ₹275 cr a year in FY23-24, ₹713 cr in FY25 (Screener; advanced textiles, the US pillow plant, flooring) and ₹451 cr in FY26 (the company says ₹472 cr). Operating cash flow was ₹756 cr, ₹533 cr, ₹688 cr and ₹1,175 cr in FY23-26; FY26 was helped by ₹776 cr released from working capital (management). The company used the cash to cut net debt from ₹2,333 cr (Mar-21) to ₹775 cr (Mar-26, its own definition, before leases) and to buy back shares: ₹278 cr at ₹220 in August 2024 and ₹252 cr at ₹175 in June 2026. Dividends are token (₹0.10 a share for FY26).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow covered capex every year since FY20', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener): 16% in FY24, 6% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 20, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** management targets ROCE "in the low teens" for FY27 and wants to be net-debt-free (on its definition) next year. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. Even at the top of the cycle (FY24) ROE was 15.8%: returns are close to the cost of equity in good years and far below it in bad ones. Buying shares back at ₹175-220 has been a better use of cash than the flooring plant, which has yet to earn its cost of capital.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: net debt of ₹775 cr at Mar-2026 on the company\'s count, ₹1,276 cr with leases; no longer a constraint',
  blocks: [
    { p: 'At Mar-2026 borrowings were ₹1,802 cr (₹871 cr long-term, ₹931 cr short-term) and lease liabilities ₹512 cr, against ₹1,027 cr of cash and liquid investments: net debt ₹775 cr on the company\'s definition (0.9x its EBITDA) and ₹1,276 cr on Screener\'s, which adds leases and which we use for valuation. A year earlier the company figure was ₹1,603 cr. Inventory is large (₹2,171 cr, 84 days of sales on the company\'s count) because cotton is bought in season. The June 2026 buyback took ₹252 cr; the company has not published a June balance sheet. Contingent liabilities are small (₹55 cr of tax and duty matters).' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): debtors 51, inventory 168 on cost, payables 107', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Days payable', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory and payable days are on cost of materials, so higher than the company\'s 84 and 53 days on sales)' },
      { type: 'column', title: 'Borrowings incl. leases: ₹3,304 cr (FY22) → ₹2,315 cr (FY26)', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings incl. leases', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (mostly liquid funds)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Minorities ₹61 cr at Mar-26 (₹100 cr at Mar-25). Other comprehensive income carried a ₹131 cr loss on currency hedges in FY26 (AR FY26).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 66.4% at Jun-2026; the family trust was reported to have sold 2.6% in September',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 70.5% → 66.2% in Aug-2024; domestic funds up from 5% to 11%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.74 lakh (Sep-25) → 2.24 lakh (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY21–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis, excl. other income)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener nets exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹; FY26 onward on 94.47 cr shares)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 12 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit to owners', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD };

if (require.main === module) {
  require('./WELSPUNLIV.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'WELSPUNLIV.research.js')) ? require('./WELSPUNLIV.research') : null;
  const report = {
    symbol: 'WELSPUNLIV', listing: 'NSE: WELSPUNLIV · BSE: 514162', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Textiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
