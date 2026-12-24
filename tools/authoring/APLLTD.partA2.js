// Alembic Pharmaceuticals report, Part A (2): capital allocation and capex, balance sheet and cash, ownership base,
// annotated statements and their notes. Built on reported financials (Screener, consolidated) and APLLTD.ctx.js.
const fs = require('fs');
const path = require('path');
const X = fs.existsSync(path.join(__dirname, 'APLLTD.ctx.js')) ? require('./APLLTD.ctx') : null;
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const capital = X && (() => {
  const { A, ix, n0, n1, FY26, F, AS } = X;
  const sum = k => FYS.reduce((s, f) => s + A[k][ix(f)], 0);
  const cfo = sum('cfo'), capex = sum('capex'), div = sum('dividendsPaid');
  const cw = f => A.cwip[ix(f)];
  return {
    id: 'capital', nav: 'Capital allocation & capex', kicker: 'Capital allocation', title: 'Capital allocation: a ₹3,000 cr+ plant build-out that has not yet earned its cost of capital; capex now falls to ₹300-350 cr',
    blocks: [
      { p: `Over FY20-26 Alembic generated ₹${n0(cfo)} cr of operating cash flow, spent ₹${n0(capex)} cr on capex and paid ₹${n0(div)} cr of dividends. Most of the capex went into US-facing plants: an oncology block and injectables at Panelav and Karkhadi, a dermatology plant (Aleor, now merged) and a new oral-solids plant at Jarod. Capital work in progress peaked at ₹${n0(cw('FY22'))} cr in FY22 and was still ₹${n0(cw('FY26'))} cr at Mar-26. The plants cleared FDA inspections (the Karkhadi F3 EIR came in May-2026) but filled slowly, so ROCE fell from ${A.roce[ix('FY21')]}% in FY21 to ${A.roce[ix('FY23')]}% in FY23 and has been ${A.roce[ix('FY26')]}% since FY24: about the cost of capital, not above it. Management now says the capex cycle is "broadly done" (₹300-350 cr guided for FY27). The new uses of capital are R&D (₹750-800 cr a year, expensed) and in-licensing for the US branded business: Utility Therapeutics (Pivya) was bought in Jul-2025 for a mix of upfront and milestone payments (₹${n0(FY26.intangibles)} cr of intangibles at Mar-26, ₹180 cr of other non-current liabilities).` },
      { pair: [
        { type: 'column', title: 'Cash flow: FY25 lost to working capital; dividends ~₹200 cr a year', unit: '₹ crore', x: FYS, series: [{ name: 'Cash from operations', values: FYS.map(f => A.cfo[ix(f)]), fmt: 'num' }, { name: 'Capex', values: FYS.map(f => A.capex[ix(f)]), fmt: 'num' }, { name: 'Dividends paid', values: FYS.map(f => A.dividendsPaid[ix(f)]), fmt: 'num' }], labels: 'none', source: 'Screener.in cash flow' },
        { type: 'line', title: 'ROCE: 26% (FY21) to 7% (FY23), 13% since', unit: 'Return on capital employed (%)', x: FYS, series: [{ name: 'ROCE', values: FYS.map(f => A.roce[ix(f)]), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
      ] },
      { exhibit: { type: 'table', title: 'Capex and depreciation: history and our path (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', ...F.years], rows: [
        ['Capex (cash flow; FY27-29E GAM)', ...['FY24', 'FY25', 'FY26'].map(f => n0(A.capex[ix(f)])), ...AS.capex.map(n0)],
        ['Capex, % of revenue', ...['FY24', 'FY25', 'FY26'].map(f => n1(A.capex[ix(f)] / A.sales[ix(f)] * 100) + '%'), ...AS.capex.map((c, i) => n1(c / F.sales[i] * 100) + '%')],
        ['Depreciation & amortisation', ...['FY24', 'FY25', 'FY26'].map(f => n0(A.dep[ix(f)])), ...F.dep.map(n0)],
        ['Gross block (year end)', ...['FY24', 'FY25', 'FY26'].map(f => n0(A.grossBlock[ix(f)])), ...F.grossBlock.map(n0)],
        ['Capital work in progress', ...['FY24', 'FY25', 'FY26'].map(f => n0(cw(f))), 'held flat', 'held flat', 'held flat'],
      ], source: 'Screener.in; Q4FY26 call (FY27 ₹300-350 cr); GAM (no guidance beyond FY27; the engine holds CWIP flat)' } },
      { callout: `**Our read:** the build-out was a bet on US generics that priced badly; the assets are now paid for and mostly approved, so the question is utilisation, not more spending. We model capex of ₹${AS.capex.join(' / ')} cr and a ${AS.payout[0]}% payout; free cash flow then pays down debt (net debt ₹${n0(X.nd26)} cr at Mar-26 to ₹${n0(-F.treasury[2])} cr by Mar-29E). The risk is that in-licensed US brands become the next cash sink: Pivya's milestones and two more in-licensed products are still to prove themselves.` },
    ],
  };
})();

const balance = X && (() => {
  const { A, ix, n0, n1, FY26, F, Q1, nd26 } = X;
  const nd = f => A.borrowings[ix(f)] - A.cash[ix(f)] - A.investments[ix(f)];
  return {
    id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: 'Balance sheet: ₹1,100 cr of net debt, ~460 days of inventory on Screener\'s measure, and debt rising with US receivables',
    blocks: [
      { p: `At Mar-26 Alembic had ₹${n0(FY26.borrowingsSt)} cr of short-term and ₹${n0(FY26.borrowingsLt)} cr of long-term borrowings plus ₹${n0(FY26.leases)} cr of leases, against ₹${n0(FY26.cash + FY26.bankOther)} cr of cash and bank balances: net debt of ₹${n0(nd26)} cr on Screener's basis (after ₹${n0(A.investments[X.b])} cr of investments, mostly strategic stakes), ~1x EBITDA. Gross debt rose to ~₹${n0(Q1.grossDebt)} cr at Jun-26 as US receivables grew with sales; the CFO expects it back to the March level or lower. The balance sheet is working-capital heavy: inventory ₹${n0(FY26.inventory)} cr (${A.inventoryDays[ix('FY26')]} days of cost of goods on Screener's measure), receivables ₹${n0(FY26.receivables)} cr (${A.debtorDays[ix('FY26')]} days), payables ₹${n0(FY26.payables)} cr; the company puts net working capital at ~₹${n0(FY26.nwcCompany)} cr. Other assets also carry a ₹${n1(FY26.dta)} cr deferred tax asset (MAT credit and regime adjustments). Contingent liabilities are modest (₹${n1(FY26.contingent.lcGuarantees)} cr of letters of credit and guarantees, a ₹${n1(FY26.contingent.solarRooftop)} cr rooftop-solar dispute, ₹${n1(FY26.contingent.indirectTax)} cr of indirect-tax appeals).` },
      { pair: [
        { type: 'column', title: 'Net debt: back above ₹1,000 cr since FY25; our path pays it down', unit: 'Net debt (₹ crore): borrowings incl. leases − cash − investments (Screener basis); FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Net debt', values: [...['FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(nd), ...F.treasury.map(v => Math.round(-v))], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in; GAM (engine)' },
        { type: 'column', title: 'Working capital: inventory is the big block', unit: '₹ crore, year end', x: FYS, series: [{ name: 'Inventory', values: FYS.map(f => A.inventories[ix(f)]), fmt: 'num' }, { name: 'Receivables', values: FYS.map(f => A.receivables[ix(f)]), fmt: 'num' }, { name: 'Payables', values: FYS.map(f => A.payables[ix(f)]), fmt: 'num' }], labels: 'none', source: 'Screener.in balance-sheet schedules' },
      ] },
      { exhibit: { type: 'table', title: 'Debt and our path (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Mar-27E', 'Mar-28E', 'Mar-29E'], rows: [
        ['Borrowings incl. leases (Screener)', n0(A.borrowings[ix('FY25')]), n0(A.borrowings[ix('FY26')]), '–', '–', '–'],
        ['Cash + investments (Screener)', n0(A.cash[ix('FY25')] + A.investments[ix('FY25')]), n0(A.cash[ix('FY26')] + A.investments[ix('FY26')]), '–', '–', '–'],
        { hl: true, cells: ['**Net debt (engine basis)**', `**${n0(nd('FY25'))}**`, `**${n0(nd26)}**`, ...F.treasury.map(v => `**${n0(-v)}**`)] },
        ['Net debt / EBITDA', n1(nd('FY25') / A.ebitda[ix('FY25')]) + 'x', n1(nd26 / A.ebitda[X.b]) + 'x', ...F.treasury.map((v, i) => n1(-v / F.ebitda[i]) + 'x')],
        ['Engine working capital, % of revenue', '–', n1(F.owcPct) + '%', n1(F.owcPct) + '%', n1(F.owcPct) + '%', n1(F.owcPct) + '%'],
      ], source: 'AR FY26 balance sheet; Screener.in; GAM. The engine holds working capital at its FY26 share of revenue (incl. the ₹270 cr deferred tax asset), so every ₹100 of extra sales ties up ~₹41' } },
      { callout: '**What to watch.** (1) Inventory: ~460 days on Screener\'s cost-of-goods measure is high even for an API-integrated generics maker; it protected Alembic from solvent inflation in FY27 but ties up ~₹2,500 cr. (2) Debt: management targets ~1x EBITDA; receivables-led borrowing in Q1 should unwind as sales are collected. (3) Milestone payments to Utility Therapeutics\' sellers sit in other liabilities and will consume cash if Pivya succeeds.' },
    ],
  };
})();

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Amin family owns ~70% and is edging up; domestic funds ~16%, foreign funds ~4%',
  blocks: [
    { pair: [
      { type: 'line', title: 'DIIs ~16%; FIIs ~4%', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoters: 69.6% → 69.9%', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Net profit is profit attributable to owners (APLLTD.patch.js; minorities are tiny and negative). Screener\'s annual other income is net of exceptional items (FY26: ₹54 cr less ₹69 cr). EBITDA is Screener\'s operating profit, after R&D and before other income. Forecasts exclude FX gains.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA (after R&D)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 300 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (history net of exceptional items)', flag: { type: 'pct', th: 50 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit (to owners)', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations', flag: { type: 'pct', th: 40 } }, { key: 'capex', name: 'Capex', flag: { type: 'pct', th: 60 } },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L', rows: [
      { key: 'sales', name: 'Revenue', yoy: true, flag: { type: 'pct', th: 20 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income (net of exceptional items)' },
      { key: 'dep', name: 'Depreciation & amortisation' }, { key: 'interest', name: 'Interest' }, { key: 'pat', name: 'Net profit', hl: true },
    ] } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '27.4%: COVID-era US demand (sartans, azithromycin).',
  'pat@FY21': 'Peak profit; a share issue lifted equity by ~4%.',
  'ebitdaMargin@FY22': '−1,090bp to 16.5%: US price erosion; new plants under-used.',
  'dep@FY22': '+57%: new FDA plants capitalised.',
  'ebitdaMargin@FY23': '12.1%: the trough.',
  'pat@FY23': '−34%: Aleor write-off (company: ₹497 cr without it).',
  'pat@FY24': '+80%: margin recovery; tax ~3%.',
  'cfo@FY25': '₹88 cr: receivables +₹395 cr and inventory build.',
  'otherIncome@FY26': 'Net of ₹67 cr exceptional items (labour codes ₹49 cr, Sikkim write-down ₹18 cr); includes ₹50 cr FX gain.',
  'pat@FY26': 'Includes a ₹101 cr one-time tax credit (new regime).',
  'ebitdaMargin@Q4FY26': '12.3%: R&D 11% of sales (peptides); US branded launch costs.',
  'pat@Q4FY26': 'Tax credit ₹83 cr net; exceptional −₹25 cr.',
  'sales@Q1FY27': '+26%: US +49% (Bosutinib, launches, rupee), API +33%, ex-US +17%, India +7%.',
  'dep@Q1FY27': '+32%: amortisation of the Pivya intangibles.',
};

module.exports = { capital, balance, ownershipBase, statements, statementNotes };
