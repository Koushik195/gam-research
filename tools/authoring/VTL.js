// Authoring source for the Vardhman Textiles initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit to owners and EPS per
// share outside the group via VTL.patch.js). Part B (VTL.research.js + part2-6, shared VTL.ctx.js / ctx2.js) adds the
// research chapters. VTL.val.js first syncs the revenue build and the derived multiples into assumptions.json.
// Usage: node tools/authoring/VTL.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'VTL', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/VTL.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('VTL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue has been flat for five years; profit has moved with the cotton-yarn spread, from ₹1,547 cr to ₹632 cr and back to ₹745 cr',
  blocks: [
    { p: 'Revenue was ₹9,622 cr in FY22 and ₹9,869 cr in FY26: growth of 0.6% a year in four years, because spindles were full and yarn prices fell from the FY22 peak. Operating EBITDA (before other income) shows the cycle: ₹814 cr in FY21, ₹2,274 cr in FY22 (cotton bought cheap, yarn sold into a shortage), ₹1,324 cr in FY23, ₹973 cr in FY24, ₹1,263 cr in FY25 and ₹1,239 cr in FY26. The margin was 23.6% in FY22 and between 10.2% and 13.1% in every year since. Profit to owners was ₹1,547 cr in FY22, ₹632 cr in FY24 and ₹745 cr in FY26. Over ten years (FY16 to FY26) revenue grew 5.4% a year and profit to owners 1.9% a year.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹9,622 cr in FY22, ₹9,869 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'Operating margin: 23.6% in FY22, 10-13% in the four years since', unit: 'EBITDA margin, excl. other income (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 28, source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'The two reported segments in FY25 and FY26 (₹ crore, consolidated)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ['Textiles (yarn, fabric, garments): revenue', '9,587', '9,652', '+0.7%'],
      ['Textiles: segment result', '1,144', '1,008', '−12%'],
      ['Acrylic fibre: external revenue', '198', '217', '+10%'],
      ['Acrylic fibre: segment result', '4', '18', ''],
      ['Other income (company; before share of associates)', '336', '223', '−33%'],
      ['Share of profit of associates', '48', '50', '+5%'],
      { hl: true, cells: ['**Profit to owners**', '**883**', '**745**', '**−16%**'] },
    ], source: 'Annual Report FY26, consolidated note 40 (segment information) and statement of profit and loss. Textiles revenue equals the standalone revenue; Screener adds the share of associates to other income (₹384 cr and ₹274 cr).' } },
    { callout: '**Our view:** this is a spread business on a fixed base of spindles. Volume moves 2-4% a year; price and the cotton-yarn spread do the rest. In FY26 yarn output rose 4% and profit fell 16%, because the spread narrowed and other income fell by ₹113 cr. Q1FY27 showed the other side: revenue +13% and operating profit +45% on higher yarn prices and cheap cotton in stock.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Returns: ROCE of 9-11% outside the FY22 boom, and ₹3,660 cr of capex that started to produce in March 2026',
  blocks: [
    { p: 'Capex was ₹284 cr in FY24, ₹1,033 cr in FY25 and ₹1,738 cr in FY26 (Screener cash flow): about 35,000 spindles, a fourth fabric-processing line, a synthetic-fabric plant, modernisation, green power and boilers. The announced programme is ₹3,660 cr; the Joint Managing Director said on 31-Jul-2026 that "only about ₹800 crores, ₹900 crores will go to the next year". Operating cash flow was ₹1,853 cr in FY23, −₹1,055 cr in FY24 (inventory rose from ₹2,395 cr to ₹4,182 cr as the company stocked cotton), ₹1,644 cr in FY25 and ₹1,108 cr in FY26. Over FY22-26 operating cash flow of ₹4,995 cr paid for capex of ₹4,196 cr. The dividend is ₹5 a share (19% of FY26 profit).' },
    { pair: [
      { type: 'column', title: 'Operating cash flow and capex: FY24 went into cotton stock, FY26 into plant', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'line', title: 'ROCE (Screener): 23% in FY22, 9% in FY26', unit: 'Return on capital employed (%)', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 26, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** ROE was 7.3% in FY26 and above 12% in only one of the last seven years (FY22). About ₹1,900 cr of net worth sits in investments and cash that earn a treasury return, which dilutes ROE; the operating business earned about 9% on capital employed. We forecast ROE of {{F.roe.0|pct}} / {{F.roe.1|pct}} / {{F.roe.2|pct}} for FY27-29E. The new capex is mostly in spinning and fabric, the same businesses at the same returns; management has not said what return it expects on the ₹3,660 cr.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: borrowings of ₹1,855 cr against ₹1,911 cr of cash and investments; the capital is tied up in cotton',
  blocks: [
    { p: 'At Mar-2026 borrowings were ₹1,855 cr, cash ₹83 cr and investments ₹1,828 cr (of which associates at book ₹239 cr; the company counts ₹1,353 cr of investments outside the group in its standalone accounts). On Screener\'s basis, which we use for valuation, that is net cash of ₹56 cr. The company\'s own standalone figure, which leaves out group investments, is net debt of ₹422 cr (net cash of ₹231 cr a year earlier): FY26 capex of ₹1,738 cr was more than the operating cash flow of the year. Inventory was ₹3,646 cr, 37% of revenue, because a year\'s cotton is bought between October and March. Net worth to owners was ₹10,514 cr (₹369 a share). Disputed income-tax demands are ₹228 cr, fully deposited. CRISIL rates the debt AA+ with a stable outlook.' },
    { pair: [
      { type: 'line', title: 'Working-capital days (Screener): inventory 244 days on cost, debtors 48', unit: 'Days', x: RL, series: [{ name: 'Debtor days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Days payable', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in (inventory and payable days are on cost of materials)' },
      { type: 'column', title: 'Borrowings: ₹2,221 cr (FY20) → ₹1,238 cr (FY25) → ₹1,855 cr (FY26)', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth (owners)', '{{A.netWorth.8|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.8|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank (Screener)', '{{A.cash.8|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments (treasury investments and associates at book)', '{{A.investments.8|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.8|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.8|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.8|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.8|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.8|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Minorities ₹74 cr at Mar-26 (29.26% of Vardhman Acrylics). No balance sheet is published with first-quarter results.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters 65.1%, domestic funds 14.7%; a tightly held stock',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters 64.1% → 65.1%; domestic funds 16.8% → 14.7%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }, { name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 67,848 (Dec-23) → 84,595 (Jun-26)', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'none', source: 'BSE shareholding pattern, Screener.in' },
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
      { key: 'otherIncome', name: 'Other income (incl. share of associates)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit to owners', hl: true, flag: { type: 'pct', th: 40 } },
      { key: 'eps', name: 'EPS (₹; per share outside the group, 28.48 cr from FY26)', fmt: 'n2' },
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
  require('./VTL.val').syncVal();
  const B = fs.existsSync(path.join(__dirname, 'VTL.research.js')) ? require('./VTL.research') : null;
  const report = {
    symbol: 'VTL', listing: 'NSE: VTL · BSE: 502986', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Textiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
