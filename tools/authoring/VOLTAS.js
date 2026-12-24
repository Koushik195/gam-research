// Authoring source for the Voltas initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated; Net Profit on the after-minorities basis via
// VOLTAS.patch.js). Part B (VOLTAS.research.js + part2-6, shared VOLTAS.ctx.js) adds the research chapters. VOLTAS.val.js first
// syncs the reconciling line, the tax rate and the derived multiples into assumptions.json. Usage: node tools/authoring/VOLTAS.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'VOLTAS', 'research');
// As-of guard (as in TCS.js): after a results update the model is past the initiation date; leave the 30-Sep text and the
// initiation's derived multiples untouched (VOLTAS.val would otherwise re-derive them at the new as-of).
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('VOLTAS: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue doubled in five years; profit has beaten its FY21 level only once',
  blocks: [
    { p: 'Voltas\'s revenue grew from ₹7,556 cr in FY21 to ₹15,413 cr in FY25, as room-AC volumes took off and the projects business grew again, then slipped 7.6% to ₹14,244 cr in FY26 after a cool, early-monsoon summer. Profit tells a different story. EBITDA on Screener\'s basis (which also deducts the share of losses in Voltbek, the appliance joint venture) was ₹580 cr (7.7%) in FY21, fell to ₹336 cr (2.7%) in FY24 when the Middle East projects lost money, recovered to ₹990 cr (6.4%) in the FY25 heatwave, and halved to ₹516 cr (3.6%) in FY26. Net profit attributable to shareholders was ₹525 cr in FY21, ₹135 cr in FY23 (after a ₹244 cr provision on two terminated overseas contracts), ₹841 cr in FY25 and ₹376 cr in FY26. Over five years, the extra revenue has not produced extra profit except in one very hot year.' },
    { pair: [
      { type: 'column', title: 'Revenue: doubled from FY21 to FY25, then −8% in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹517 cr in FY20, ₹376 cr in FY26', unit: 'Net profit after minorities (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 8.1% in FY20, 2.7% in FY24, 3.6% in FY26', unit: 'EBITDA margin (%), after the JV loss', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: SRC.co },
      { type: 'column', title: 'Other income is a large share of pre-tax profit', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY20', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: SRC.co + '. FY23 is negative: Screener puts the ₹244 cr exceptional provision in other income.' },
    ] },
    { callout: '**Our view:** Voltas is a growth business with cyclical, thin margins. Revenue follows the summer and the projects order book; margin follows commodity costs, the rupee, competition in room ACs and the luck of the Middle East contracts. Three things have kept profit flat while revenue doubled: the room-AC margin halved (13.8% in FY21, 3.2% in FY26), international projects lost money in FY23-FY24, and Voltbek has cost ₹120-140 cr a year. Our forecasts assume the first improves, the second stays fixed and the third shrinks.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Light capex, heavy working capital, and returns that have halved',
  blocks: [
    { p: 'Voltas needs little fixed capital: net fixed assets were ₹1,080 cr at Mar-2026 against ₹14,244 cr of revenue, even after the Chennai room-AC plant (capex ₹293 cr in FY24 and ₹208 cr in FY25). Its cash goes into working capital: inventory rose from 79 days in FY24 to 113 days in FY26 after the unsold summer, and projects tie up receivables and retention money. Over FY21-FY26 the company generated ₹1,907 cr of cash from operations, spent ₹883 cr on capex, and paid dividends of ₹4-7 a share, while its 49% share of the losses of Voltbek (₹119-134 cr a year in FY25-FY26) had to be funded alongside Arçelik. ROCE fell from 18% (FY20) to 9% (FY26) and ROE from 12% to 6%; a ₹2,500 cr portfolio of mutual funds, bonds and listed shares earning 6-7% pulls both down further.' },
    { pair: [
      { type: 'column', title: 'Operating cash flow swings with working capital', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: 18% in FY20 and FY25, 9% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL.slice(-7), series: [{ name: 'ROCE', values: RR('ROCE %').slice(-7), fmt: 'pct0' }], labels: 'all', min: 0, max: 25, source: 'Screener.in' },
    ] },
    { callout: '**The capital question:** the Tata parent has let Voltas keep a large investment book (₹2,762 cr at Mar-2026, including ₹728 cr of listed shares) while the core business earns thin margins. The next calls on cash are the 50:50 compressor joint venture with Atomberg (amount not final) and continued support for Voltbek. We assume a 30% payout; net cash and investments rise to ~₹{{F.treasury.2|num}} cr by Mar-2029 in our base case.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹2,550 cr, but most of the balance sheet is working capital',
  blocks: [
    { p: 'At Mar-2026 Voltas had ₹781 cr of cash, ₹2,762 cr of investments (mutual funds ₹1,409 cr, bonds ₹152 cr, quoted equity ₹728 cr, joint ventures ₹177 cr) and ₹992 cr of borrowings, mostly short-term working-capital lines: net cash and investments of about ₹2,551 cr, ₹77 a share. Inventory (₹3,433 cr) and receivables (₹3,035 cr) were funded largely by suppliers (payables ₹5,228 cr). In Q1FY27 the court award in the Sidra (Qatar) dispute led to the cancellation of bank guarantees of QAR167 mn (~₹433 cr), removing a contingent exposure from the old international projects.' },
    { pair: [
      { type: 'line', title: 'Inventory 113 days and receivables 78 days in FY26', unit: 'Days (of revenue)', x: RL.slice(-7), series: [{ name: 'Inventory days', values: RR('Inventory Days').slice(-7), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days').slice(-7), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable').slice(-7), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Investments: ₹3,600 cr at the 2022 peak, ₹2,762 cr in FY26', unit: 'Investments (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Investments', ref: 'A.investments', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-21', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.6|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.6|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash', '{{A.cash.6|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Investments', '{{A.investments.6|num}}', '{{A.investments.9|num}}', '{{A.investments.10|num}}', '{{A.investments.11|num}}'],
      ['Net fixed assets', '{{A.fixedAssets.6|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.6|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.6|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.6|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Investment split: AR FY26 fair-value note.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Tata 30%, Indian institutions 39%, foreign funds 17%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions up, foreign funds down since Mar-2025', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: 2.6-3.2 lakh', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'all', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY20–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after the JV share)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (after minorities)', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 10 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (after the JV share)' },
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
  require('./VOLTAS.val').syncAll();
  const B = fs.existsSync(path.join(__dirname, 'VOLTAS.research.js')) ? require('./VOLTAS.research') : null;
  const report = {
    symbol: 'VOLTAS', listing: 'NSE: VOLTAS · BSE: 500575', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Consumer Durables',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
