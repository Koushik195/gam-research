// Authoring source for the Force Motors initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated).
// Part B (FORCEMOT.research.js + part2-6, shared FORCEMOT.ctx.js) adds the research chapters. FORCEMOT.mult.js
// first writes the derived multiples into assumptions.json. Usage: node tools/authoring/FORCEMOT.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'FORCEMOT', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/FORCEMOT.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('FORCEMOT: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8')).tables.ratios;
const MOD = JSON.parse(fs.readFileSync(path.join(__dirname, '..', '..', 'data', 'models', 'FORCEMOT.json'), 'utf8')).annual;
const keepR = SCR.periods.map(p => `${p.slice(4, 8)}-05-30` <= '2026-09-30' && /^Mar \d{4}$/.test(p));
const RL = SCR.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(6, 8));
const RR = k => SCR.rows[k].filter((_, i) => keepR[i]);
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };
const n0 = v => Math.round(v).toLocaleString('en-IN');
const ix = fy => MOD.labels.indexOf(fy);
const sum = (k, a, z) => MOD[k].slice(ix(a), ix(z) + 1).reduce((s, x) => s + (x || 0), 0);
const cash = { cfo1: sum('cfo', 'FY21', 'FY23'), cfo2: sum('cfo', 'FY24', 'FY26'), cx1: sum('capex', 'FY21', 'FY23'), cx2: sum('capex', 'FY24', 'FY26'), dv1: Math.abs(sum('dividendsPaid', 'FY21', 'FY23')), dv2: Math.abs(sum('dividendsPaid', 'FY24', 'FY26')) };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'From losses in FY21-22 to a 16% margin in FY26: revenue up 4.6x in five years',
  blocks: [
    { p: 'Force Motors made losses in FY21 and FY22 (revenue ₹1,988 cr and ₹3,240 cr; EBITDA margin 1-2%) as Covid shut its travel, school and staff-transport customers and BS-VI costs hit. Then everything turned at once: revenue reached ₹5,029 cr in FY23, ₹6,992 cr in FY24, ₹8,072 cr in FY25 and ₹9,057 cr in FY26 (35% a year from FY21), and EBITDA margin rose to 16.4% as the Traveller and Urbania filled the Pithampur plant and prices rose faster than costs. Reported net profit went from a loss of ₹124 cr to ₹1,212 cr (EPS ₹920). That headline flatters the run-rate: FY25 and FY26 include ₹395 cr and ₹211 cr of exceptional items (mostly Madhya Pradesh investment incentives for earlier years) and FY26 a ₹85 cr tax credit; before them, EPS was ~₹413 in FY25 and ~₹735 in FY26.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,988 cr in FY21, ₹9,057 cr in FY26', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: losses to ₹1,212 cr (incl. one-offs)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 1.2% in FY21, 16.4% in FY26', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 18, source: SRC.co },
      { type: 'column', title: 'Other income (incl. exceptional items) swung profit in FY23 and FY25', unit: 'Other income, % of profit before tax', x: 'fin.labels', from: 'FY23', to: 'FY26', series: [{ name: 'Share of PBT', ref: 'fin.otherIncomeShare', fmt: 'pct0' }], labels: 'all', source: 'Screener.in (adds exceptional items to other income)' },
    ] },
    { callout: '**Our view:** FY21-FY26 was a recovery from a deep trough plus a real product and pricing story (Urbania, new Traveller, Gurkha, Trax) and a step-up in demand after the FY26 GST rationalisation. The base we forecast from is FY26 recurring profit (~₹968 cr), not the reported ₹1,212 cr. The MP incentives may recur (they have been sanctioned for FY23, FY24 and FY25 in turn), but their size, timing and remaining life are not disclosed, so we leave them out of forecasts and treat any new sanction as upside.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Debt-free since FY26: cash flow went to repaying ₹1,069 cr of debt, not to dividends',
  blocks: [
    { p: `Force funded its loss years with debt (borrowings peaked at ₹1,069 cr in Mar-2022) and used the recovery to repay it: borrowings were ₹17 cr at Mar-2025 and nil at Mar-2026. Over FY24-FY26 cash from operations was ₹${n0(cash.cfo2)} cr against capex of ₹${n0(cash.cx2)} cr and dividends of ₹${n0(cash.dv2)} cr. Working capital is light because customers pay advances (₹595 cr at Mar-2026) and suppliers are paid in ~59 days. Returns are now high: ROCE 36% and ROE 34% in FY26 on Screener's basis (~27% ROE on recurring profit). Capex is rising: ₹540 cr in FY26 (incl. ₹192 cr of capitalised R&D) and a ~₹2,000 cr three-year plan announced in Nov-2025.` },
    { pair: [
      { type: 'column', title: 'Cash from operations now covers capex 2-4 times', unit: '₹ crore', x: 'A.labels', from: 'FY21', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'ROCE: negative in FY21-22, 36% in FY26', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: -10, max: 40, source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26', 'Six years'], rows: [
      ['Cash from operations', n0(cash.cfo1), n0(cash.cfo2), n0(cash.cfo1 + cash.cfo2)],
      ['Capex', n0(cash.cx1), n0(cash.cx2), n0(cash.cx1 + cash.cx2)],
      ['Dividends paid', n0(cash.dv1), n0(cash.dv2), n0(cash.dv1 + cash.dv2)],
      { hl: true, cells: ['**Left over**', `**${n0(cash.cfo1 - cash.cx1 - cash.dv1)}**`, `**${n0(cash.cfo2 - cash.cx2 - cash.dv2)}**`, `**${n0(cash.cfo1 + cash.cfo2 - cash.cx1 - cash.cx2 - cash.dv1 - cash.dv2)}**`] },
      ['Memo: borrowings at the end', '955 (Mar-23)', '0 (Mar-26)', ''],
    ], source: 'Screener.in cash flow (consolidated); capex = purchase of fixed assets incl. capitalised R&D.' } },
    { callout: '**The capital question:** with no debt, ~₹1,800 cr of cash and deposits and a payout of only ~6%, Force will build cash quickly (we estimate ~₹2,300 cr of net treasury by Mar-2027 and ~₹4,000 cr by Mar-2029) unless the ₹2,000 cr plan grows, acquisitions follow (it bought Veera Tanneries for ₹162 cr in Apr-2026, purpose undisclosed) or payouts rise. Cash at ~6.5% pre-tax dilutes ROE over time.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net cash of ~₹1,800 cr (₹1,370 a share) and ₹389 cr of incentives still to be received',
  blocks: [
    { p: 'At Mar-2026 Force held ₹830 cr of cash and ₹975 cr of fixed deposits with financial institutions (inside other financial assets) and no borrowings: ~₹1,806 cr of net cash, ~₹1,370 a share (8% of the market value); ₹162 cr went on Veera Tanneries in Apr-2026. A further ₹389 cr of government incentives was receivable (₹50 cr received in Apr-2026). Customer advances (₹595 cr) and trade payables (₹1,040 cr) fund inventory (₹1,258 cr, ~72 days). Deferred tax liability fell to ₹228 cr after the move to the lower tax regime. Contingent liabilities are modest (taxes ₹79 cr, other claims ₹45 cr), plus an undisclosed arbitration over a technology-transfer agreement with a counterclaim against Force.' },
    { pair: [
      { type: 'line', title: 'Inventory is the big working-capital item; customers pay fast', unit: 'Days (of revenue)', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings repaid: ₹1,069 cr (Mar-22) to nil (Mar-26)', unit: 'Borrowings (₹ crore)', x: 'A.labels', from: 'FY20', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and bank balances (excl. deposits with financial institutions)', '{{A.cash.7|num}}', '{{A.cash.9|num}}', '{{A.cash.10|num}}', '{{A.cash.11|num}}'],
      ['Fixed deposits with financial institutions', '–', '–', '575', '975'],
      ['Net fixed assets', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Capital work in progress', '{{A.cwip.7|num}}', '{{A.cwip.9|num}}', '{{A.cwip.10|num}}', '{{A.cwip.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade payables', '{{A.payables.7|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Deposits: AR FY26 note 13 (Mar-24 split not read: –). Contingent liabilities: AR FY26 standalone note 31.' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Firodia family 61.6%; foreign funds ~10%, Indian funds almost absent',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds rose to ~11% by Mar-26; Indian funds stay below 2%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Shareholders: ~48,000 in Mar-24, ~94,000 in Jun-26', unit: 'Number of shareholders', x: 'SH.periods', series: [{ name: 'Shareholders', ref: 'SH.rows.No. of Shareholders', fmt: 'num' }], labels: 'ends', source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (Screener: incl. exceptional items)' },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true },
      { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. exceptional)' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {};

module.exports = { financials, capital, balance, ownershipBase, statements, statementNotes, RD };

if (require.main === module) {
  require('./FORCEMOT.mult').syncMult();
  const B = fs.existsSync(path.join(__dirname, 'FORCEMOT.research.js')) ? require('./FORCEMOT.research') : null;
  const report = {
    symbol: 'FORCEMOT', listing: 'NSE: FORCEMOT · BSE: 500033', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Automobiles',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...statementNotes, ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
