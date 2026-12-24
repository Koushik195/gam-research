// Authoring source for the Gravita India initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Part A (this file): chapters built on reported financials (Screener, consolidated). Part B (GRAVITA.research.js + part2-6,
// shared GRAVITA.ctx.js) adds the research chapters. GRAVITA.ctx.js first syncs the volume build and the derived multiples
// into assumptions.json. Usage: node tools/authoring/GRAVITA.js
const fs = require('fs');
const path = require('path');
const RD = path.join(__dirname, '..', '..', 'data', 'raw', 'GRAVITA', 'research');
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/GRAVITA.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(fs.readFileSync(path.join(RD, 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('GRAVITA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const SCR = JSON.parse(fs.readFileSync(path.join(RD, '..', 'screener.json'), 'utf8'));
const RT = SCR.tables.ratios;
const keepR = RT.periods.map(p => /^Mar 20(19|2[0-6])$/.test(p));
const RL = RT.periods.filter((_, i) => keepR[i]).map(p => 'FY' + p.slice(-2));
const RR = k => RT.rows[k].filter((_, i) => keepR[i]);
const CF = SCR.schedules['cash-flow'];
const cf = (par, item, yrs) => yrs.reduce((s, y) => s + (CF[par][item][`Mar ${y}`] || 0), 0);
const Y1 = [2021, 2022, 2023], Y2 = [2024, 2025, 2026];
const cash = yrs => { const cfo = cf('Cash from Operating Activity', 'Profit from operations', yrs) + cf('Cash from Operating Activity', 'Working capital changes', yrs) + cf('Cash from Operating Activity', 'Direct taxes', yrs);
  const capex = -cf('Cash from Investing Activity', 'Fixed assets purchased', yrs), acq = -cf('Cash from Investing Activity', 'Acquisition of companies', yrs), div = -cf('Cash from Financing Activity', 'Dividends paid', yrs), int = -cf('Cash from Financing Activity', 'Interest paid fin', yrs);
  const inv = -(cf('Cash from Investing Activity', 'Investments purchased', yrs) + cf('Cash from Investing Activity', 'Investments sold', yrs) + cf('Cash from Investing Activity', 'Other investing items', yrs) + cf('Cash from Investing Activity', 'Interest received', yrs));
  const eq = cf('Cash from Financing Activity', 'Proceeds from shares', yrs), debt = cf('Cash from Financing Activity', 'Proceeds from borrowings', yrs) + cf('Cash from Financing Activity', 'Repayment of borrowings', yrs);
  return { cfo, capex, acq, div, int, inv, left: cfo - capex - acq - div - int, eq, debt }; };
const c1 = cash(Y1), c2 = cash(Y2);
const f0 = v => Math.round(v).toLocaleString('en-IN');
const SRC = { co: 'Company filings, Screener.in (consolidated), GAM Research' };

const financials = {
  id: 'trajectory', nav: 'Financial trajectory', kicker: 'Financials', title: 'Revenue tripled and profit grew 6.6x in five years; EBITDA margin stayed at 7-10%',
  blocks: [
    { p: 'Gravita\'s consolidated revenue rose from ₹1,410 cr in FY21 to ₹4,265 cr in FY26 (25% a year) and net profit from ₹57 cr to ₹378 cr (46% a year). Three things did it. Lead volumes grew as new plants opened in India (Mundra, Chittoor, Phagi expansions) and abroad, and as battery-waste rules pushed more scrap to registered recyclers. The lead spread improved: EBITDA per tonne of lead was ~₹20,000-22,000 in FY25-26. And interest costs fell after the Rs1,000 cr QIP (Dec-2024), while the cash earned interest. Lead price movements pass through: revenue moves with LME lead, so the margin on revenue matters less than EBITDA per tonne. The EBITDA margin on Screener\'s basis has stayed between 7% and 10% (FY26 10.3%); the company\'s "adjusted" EBITDA, which adds back hedging gains booked in other income, was 10.6% in FY26. From Mar-2026 the copper business (RMIL) adds ~₹1,500 cr a year of revenue at a ~6% margin.' },
    { pair: [
      { type: 'column', title: 'Revenue: ₹1,410 cr (FY21) to ₹4,265 cr (FY26)', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: SRC.co },
      { type: 'column', title: 'Net profit: ₹57 cr (FY21) to ₹378 cr (FY26)', unit: 'Net profit (₹ crore)', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'Net profit', ref: 'fin.pat', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin (Screener basis): 7-10% every year since FY20', unit: 'EBITDA margin (%), Screener basis', x: 'fin.labels', from: 'FY19', to: 'FY26', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: SRC.co + '. Excludes hedging gains in other income (FY25 ₹76 cr).' },
      { type: 'line', title: 'ROCE: 31-32% in FY22-23, 16% in FY26 after the QIP cash and RMIL', unit: 'Return on capital employed (%), Screener basis', x: RL, series: [{ name: 'ROCE', values: RR('ROCE %'), fmt: 'pct0' }], labels: 'all', min: 0, max: 40, source: 'Screener.in' },
    ] },
    { callout: '**Our view:** Gravita has been a genuine compounder: a spread business (it earns a fee per tonne for turning scrap into metal) that grew volumes and widened its spread as the industry formalised. The ROCE fall from ~32% to 16% is partly optical (₹1,000 cr of QIP cash earning 7% in funds, and RMIL bought in Mar-2026 with only 20 days of profit in FY26), and partly real: new lead capacity ran at ~50% in Q1FY27 because scrap could not reach it.' },
  ],
};

const capital = {
  id: 'capital', nav: 'Capex & returns', kicker: 'Capital allocation', title: 'Working capital, not capex, has absorbed the cash; the QIP paid for debt reduction and RMIL',
  blocks: [
    { p: `Gravita is light on fixed capital and heavy on working capital. Capex was ₹${f0(c2.capex)} cr in FY24-26 (Screener; ₹${f0(c1.capex)} cr in FY21-23), while working capital absorbed ₹532 cr in the same three years: a recycler must buy scrap (much of it imported, weeks in transit), smelt and refine it and give customers credit, so 3-4 months of revenue sit in inventory and receivables. Cash from operations of ₹${f0(c2.cfo)} cr in FY24-26 therefore barely covered capex, interest and dividends. The ₹1,000 cr QIP of Dec-2024 (₹2,096 a share) repaid ₹530 cr of debt and funded working capital; RMIL (₹${f0(c2.acq)} cr in FY26) was paid from cash and mutual funds. The company's rule for new projects: pre-tax ROIC of 25%+, payback within three years, asset turns of 8x+.` },
    { pair: [
      { type: 'column', title: 'Operating cash flow vs capex: thin cover, because of working capital', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC.co },
      { type: 'line', title: 'Cash conversion cycle: 90-140 days (FY26 139 days with RMIL\'s year-end stock)', unit: 'Days', x: RL, series: [{ name: 'Cash conversion cycle', values: RR('Cash Conversion Cycle'), fmt: 'num' }, { name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY21-23', 'FY24-26'], rows: [
      ['Cash from operations (after working capital and tax)', f0(c1.cfo), f0(c2.cfo)],
      ['Capex', f0(c1.capex), f0(c2.capex)],
      ['Acquisitions (RMIL in FY26)', f0(c1.acq), f0(c2.acq)],
      ['Interest paid', f0(c1.int), f0(c2.int)],
      ['Dividends paid', f0(c1.div), f0(c2.div)],
      { hl: true, cells: ['**Left over**', `**${f0(c1.left)}**`, `**${f0(c2.left)}**`] },
      ['Funded by: share issues (QIP, Dec-2024)', f0(c1.eq), f0(c2.eq)],
      ['Funded by: net borrowing', f0(c1.debt), f0(c2.debt)],
      ['Mutual funds and deposits bought (−) or sold (+), net', f0(-c1.inv), f0(-c2.inv)],
    ], source: 'Screener.in cash flow schedules (consolidated); AR FY26 (QIP use of proceeds).' } },
    { callout: '**The capital question:** management plans ₹1,680 cr of capex in FY27-29 (3x the last three years) and copper needs ~90 days of working capital on ~₹2,000 cr of revenue. Growth will consume cash for at least two more years; our model has free cash flow negative in FY28E. Returns depend on filling the new capacity: at ~50% utilisation the new lead lines earn little.' },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Net debt only ~₹120 cr at Mar-26 after paying ₹558 cr for RMIL; working-capital debt will rise',
  blocks: [
    { p: 'At Mar-2026 Gravita had ₹736 cr of borrowings (₹610 cr short-term working-capital lines, ₹123 cr long-term, ₹4 cr leases) against ₹202 cr of cash and bank balances and ₹413 cr of investments (mostly liquid mutual funds): net debt ₹121 cr (the company says ₹118 cr), ~0.3x EBITDA. Borrowings rose from ₹286 cr a year earlier because RMIL\'s debt and working capital came in. Net debt was ~₹150 cr at Jun-2026. Management expects working-capital debt to peak at ₹800-900 cr as copper ramps and calls it inventory funding, since its metal stock is hedged. ICRA upgraded the long-term rating to AA in 2026. In our model we treat the ₹610 cr of short-term borrowings as working-capital funding (it sits inside working capital, which then starts at ~84 days of revenue), so the engine\'s "net cash" excludes it; we show the cross-checks with and without it.' },
    { pair: [
      { type: 'line', title: 'Inventory 70-115 days; receivables up with copper', unit: 'Days', x: RL, series: [{ name: 'Inventory days', values: RR('Inventory Days'), fmt: 'num' }, { name: 'Receivable days', values: RR('Debtor Days'), fmt: 'num' }, { name: 'Payable days', values: RR('Days Payable'), fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Borrowings: ₹548 cr (FY24) → ₹286 cr after the QIP → ₹736 cr with RMIL', unit: 'Borrowings incl. leases (₹ crore)', x: 'A.labels', from: 'FY19', series: [{ name: 'Borrowings', ref: 'A.borrowings', fmt: 'num' }], labels: 'all', source: SRC.co },
    ] },
    { exhibit: { type: 'table', title: 'Balance sheet snapshot (₹ crore)', head: ['', 'Mar-22', 'Mar-24', 'Mar-25', 'Mar-26'], rows: [
      ['Net worth', '{{A.netWorth.7|num}}', '{{A.netWorth.9|num}}', '{{A.netWorth.10|num}}', '{{A.netWorth.11|num}}'],
      ['Borrowings (incl. leases)', '{{A.borrowings.7|num}}', '{{A.borrowings.9|num}}', '{{A.borrowings.10|num}}', '{{A.borrowings.11|num}}'],
      ['Cash and investments', '{{A.cashAndInvestments.7|num}}', '{{A.cashAndInvestments.9|num}}', '{{A.cashAndInvestments.10|num}}', '{{A.cashAndInvestments.11|num}}'],
      ['Net fixed assets (incl. goodwill)', '{{A.fixedAssets.7|num}}', '{{A.fixedAssets.9|num}}', '{{A.fixedAssets.10|num}}', '{{A.fixedAssets.11|num}}'],
      ['Inventories', '{{A.inventories.7|num}}', '{{A.inventories.9|num}}', '{{A.inventories.10|num}}', '{{A.inventories.11|num}}'],
      ['Trade receivables', '{{A.receivables.7|num}}', '{{A.receivables.9|num}}', '{{A.receivables.10|num}}', '{{A.receivables.11|num}}'],
      ['Trade payables', '{{A.payables.7|num}}', '{{A.payables.9|num}}', '{{A.payables.10|num}}', '{{A.payables.11|num}}'],
    ], source: SRC.co + '. Mar-26 includes RMIL (goodwill ₹163 cr, inventory, receivables and debt).' } },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the founder family 55.9%, foreign funds 12.9%, Indian funds only 5.5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds rose to ~15-16% and eased to 12.9%; Indian institutions ~5%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 66.5% (Dec-23) to 55.9% (Jun-25 onwards)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 0, max: 80, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { statement: { title: 'Profit & loss, FY19–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } },
      { key: 'dep', name: 'Depreciation' },
      { key: 'otherIncome', name: 'Other income (incl. hedging gains)', flag: { type: 'pct', th: 50 } },
      { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } },
      { key: 'eps', name: 'EPS (₹)', fmt: 'n2' },
      { key: 'cfo', name: 'Cash from operations' },
      { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported by 30-Sep-2026)', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 25 }, hl: true },
      { key: 'ebitda', name: 'EBITDA (Screener basis)' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' },
      { key: 'otherIncome', name: 'Other income (incl. hedging gains)' },
      { key: 'interest', name: 'Interest' },
      { key: 'dep', name: 'Depreciation' },
      { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

module.exports = { financials, capital, balance, ownershipBase, statements, RD, c1, c2 };

if (require.main === module) {
  const X = require('./GRAVITA.ctx');
  if (X.syncBuild() || X.syncMultiples()) { console.log('Assumptions changed: run node src/model.js GRAVITA, then this script again.'); process.exit(0); }
  const B = fs.existsSync(path.join(__dirname, 'GRAVITA.research.js')) ? require('./GRAVITA.research') : null;
  const report = {
    symbol: 'GRAVITA', listing: 'NSE: GRAVITA · BSE: 533282', date: '30 September 2026', rating: B?.rating || 'HOLD', analysts: 'GAM Research — Metals & mining (recycling)',
    cover: B?.cover || { headline: 'Draft', lead: 'Research in progress.', arguments: [], flags: [], catalysts: [] },
    sections: B ? B.sections({ financials, capital, balance, ownershipBase, statements }) : [financials, capital, balance, ownershipBase, statements],
    statementNotes: { ...(B?.statementNotes || {}) },
  };
  fs.mkdirSync(RD, { recursive: true });
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections`);
}
