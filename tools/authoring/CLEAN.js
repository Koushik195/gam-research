// Authoring source for the Clean Science and Technology initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Clean Fino-Chem is 100% owned, no minorities).
// Part B (CLEAN.research.js + part2-6, shared CLEAN.ctx.js) adds the research chapters. CLEAN.val.js first writes the derived
// multiples into assumptions.json. Usage: node tools/authoring/CLEAN.js
const fs = require('fs');
const path = require('path');
// As-of guard (TCS.js precedent; Team A, 24-Dec-2026): tools/publish.js runs this script before it records a results update.
// Past the 30-Sep-2026 initiation as-of it must not rewrite initiation.json or let CLEAN.val.js re-derive the multiples
// (that re-derivation put a target different from the Q2FY27 note into the history event on 22-Dec-2026).
if (require.main === module && JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'raw', 'CLEAN', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('CLEAN: model is past the initiation as-of; initiation.json and the multiples left unchanged (frozen text).'); process.exit(0); }
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'CLEAN', 'research');
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p) && +p.slice(4, 8) >= 2020);
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue went sideways for four years after FY23; margins fell from 51% to 37% as new plants and competition arrived',
  blocks: [
    { p: 'Clean Science\'s revenue rose from ₹512 cr in FY21 to ₹936 cr in FY23, when high prices for its molecules after the Covid shortages lifted sales by 37%. It then fell to ₹791 cr in FY24 as prices normalised, recovered to ₹967 cr in FY25 and slipped to ₹957 cr in FY26. Underneath, two different businesses are moving in opposite directions. The legacy standalone company (MEHQ, BHA, guaiacol, anisole, 4-MAP and their cousins) earned ₹815 cr in FY26, 12% less than in FY25 and 13% below FY23, after losing a large 4-MAP customer and cutting prices to hold MEHQ share against Chinese producers. The new subsidiary, Clean Fino-Chem, sold ₹142 cr of HALS (light stabilisers for plastics) to outside customers, up from ₹45 cr. EBITDA margin fell from 51% (FY21) to 37% (FY26) because the legacy margin slipped only slightly (43-44%) while the subsidiary ran near breakeven on a large, young asset base. Net profit peaked at ₹295 cr in FY23 and was ₹230 cr in FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹936 cr in FY23, ₹957 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: peak ₹295 cr in FY23, ₹230 cr in FY26', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 51% in FY21, 37% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 30, max: 55, source: SRC.co },
      { type: 'column', title: 'Depreciation tripled from FY22 to FY26 as Clean Fino-Chem came on stream', unit: 'Depreciation (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Depreciation', ref: 'fin.dep', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { callout: '**Our view:** the legacy business is still one of the most profitable chemical franchises in India (43% EBITDA margin on ₹815 cr), but it has not grown since FY23 and is now defending share. All of the growth since FY24 has come from the subsidiary, at a much lower margin. The question for the next three years is how fast Clean Fino-Chem\'s margin climbs, not whether the old molecules come back.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'About ₹890 cr of capex in five years, mostly into one subsidiary; returns on capital fell from 61% to 21%',
  blocks: [
    { p: 'Over FY22-FY26 Clean Science generated ₹1,131 cr of cash from operations and spent ₹891 cr on capex (Screener basis), most of it on Clean Fino-Chem\'s 34-acre site at Kurkumbh: HALS lines commissioned from March 2024, a hydroquinone and catechol plant in December 2025, and Performance Chemicals-2 due in late 2026. By June 2026 the parent had invested ~₹850 cr in the subsidiary. Dividends took about ₹225 cr; there were no share issues (the 2021 IPO was a pure offer for sale by shareholders) and no debt. ROCE (Screener basis) fell from 61% in FY21 to 21% in FY26: the legacy plants still earn very high returns, but about half the gross block now sits in a subsidiary that only broke even in FY26.' },
    { pair: [
      { type: 'column', title: 'Capex absorbed most of the operating cash flow in FY22-FY26', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 61% in FY21, 21% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 70, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went, FY22-FY26 (₹ crore)', head: ['', 'FY22-FY23', 'FY24-FY26', 'Five years'], rows: [
      ['Cash from operations', '406', '725', '1,131'],
      ['Capex (Screener: CFO less free cash flow)', '322', '569', '891'],
      ['Dividends paid (financing outflow)', '55', '170', '225'],
      { hl: true, cells: ['**Left over (into cash and liquid funds)**', '**29**', '**−14**', '**15**'] },
      ['Memo: investment in Clean Fino-Chem (cumulative, Jun-2026)', '', '', '~850'],
    ], source: 'Screener.in cash flow (consolidated); Q4FY26 and Q1FY27 calls (CFCL investment)' } },
    { callout: '**The capital question:** management guided FY27 capex of "max ₹80-100 cr" in May 2026, then put ₹100 cr into the subsidiary in Q1 alone and announced new capacity for the Kemin contract and the Geneus NOR-HALS line. We model ₹{{as.capex.0|num}} / ₹{{as.capex.1|num}} / ₹{{as.capex.2|num}} cr and a 28% payout; free cash flow is ₹{{F.fcf.0|num}} / ₹{{F.fcf.1|num}} / ₹{{F.fcf.2|num}} cr. ROE recovers only to {{F.roe.0|pct0}} / {{F.roe.1|pct0}} / {{F.roe.2|pct0}}, far below the 30-40% of FY21-FY23, because the new assets earn less than the old ones.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'No debt, ~₹430 cr of cash and liquid funds, and 157 days of inventory',
  blocks: [
    { p: 'At Mar-2026 Clean Science had no borrowings (₹2 cr of lease liabilities) and ₹433 cr of cash, bank balances and investments (mostly liquid and debt mutual funds), 27% of net worth. Net worth was ₹1,584 cr. Fixed assets were ₹760 cr net (Screener) with ₹118 cr of capital work in progress, up from ₹30 cr, as Performance Chemicals-2 and the HQ/catechol plant were built. Working capital is heavy for a chemical maker: 157 inventory days and 79 receivable days (Screener), because the company holds safety stocks of imported phenol, acetone and other inputs and ships two-thirds of standalone sales abroad. Contingent liabilities are trivial (₹15 cr of income-tax and customs claims, standalone) and capital commitments only ₹11 cr.' },
    { pair: [
      { type: 'line', title: 'Inventory 157 days, receivables 79 days, payables 118 days', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Cash and investments ~₹430 cr; no debt', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'Cash and investments', ref: 'A.cashAndInvestments', fmt: 'num' }, { name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'none', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.4|num}}', '{{A.netWorth.6|num}}', '{{A.netWorth.7|num}}', '{{A.netWorth.8|num}}'],
      ['Borrowings (leases)', '{{A.borrowings.4|num}}', '{{A.borrowings.6|num}}', '{{A.borrowings.7|num}}', '{{A.borrowings.8|num}}'],
      ['Cash and bank', '{{A.cash.4|num}}', '{{A.cash.6|num}}', '{{A.cash.7|num}}', '{{A.cash.8|num}}'],
      ['Investments (liquid and debt funds)', '{{A.investments.4|num}}', '{{A.investments.6|num}}', '{{A.investments.7|num}}', '{{A.investments.8|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.4|num}}', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.8|num}}'],
      ['Capital work in progress', '{{A.cwip.4|num}}', '{{A.cwip.6|num}}', '{{A.cwip.7|num}}', '{{A.cwip.8|num}}'],
      ['Inventories', '{{A.inventories.4|num}}', '{{A.inventories.6|num}}', '{{A.inventories.7|num}}', '{{A.inventories.8|num}}'],
      ['Trade receivables', '{{A.receivables.4|num}}', '{{A.receivables.6|num}}', '{{A.receivables.7|num}}', '{{A.receivables.8|num}}'],
    ], source: SRC.co + '. Contingent liabilities and commitments: AR FY26 standalone note 34.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: promoters sold a quarter of the company in 2025; funds bought it',
  blocks: [
    { pair: [
      { type: 'line', title: 'Promoters: 75% to 51% in one quarter (Sep-2025)', unit: '% of shares', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'line', title: 'Funds absorbed the sale: FIIs 6% to 13%, DIIs 6% to 16%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } },
      { key: 'dep', name: 'Depreciation', flag: { type: 'pct', th: 30 } },
      { key: 'otherIncome', name: 'Other income' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 15 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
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
  require('./CLEAN.val').syncMultiples();
  const B = fs.existsSync(path.join(__dirname, 'CLEAN.research.js')) ? require('./CLEAN.research') : null;
  const report = {
    symbol: 'CLEAN', listing: 'NSE: CLEAN · BSE: 543318', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Specialty Chemicals',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
