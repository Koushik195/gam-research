// Radico Khaitan report, Part A (2): capital allocation, balance sheet & cash, ownership base, annotated statements.
const X = require('./RADICO.ctx');
const { C, D, F, A, n0, n1, pc, ix, FY26, netCash26, AS0, price, b } = X;
const DB = C.debt, ND = X.X.ND, CX = C.capexHistory, G = C.governance;
const SRC = 'Radico Khaitan annual reports and presentations; Screener.in (consolidated); GAM Research';
const yrs = ['FY24', 'FY25', 'FY26'], at = (k, fy) => A[k][ix(fy)];

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: a ₹1,100 cr distillery cycle (FY22-24) paid for with debt, now repaid; from FY27 Radico generates ~₹${n0(F.fcf[0])}-${n0(F.fcf[2])} cr a year of free cash and has not said what it will do with it`,
  blocks: [
    { p: `Between FY22 and FY24 Radico spent ₹${n0(CX.FY22 + CX.FY23 + CX.FY24)} cr on capex (₹${n0(CX.FY23)} cr in FY23 alone) on a dual-feed (molasses or grain) expansion at Rampur and a 350 KLPD grain distillery at **Sitapur** (UP; 108.9 mn litres a year), which qualifies as a "Super Mega Project" under UP's investment policy and will receive ₹${C.capacity.sitapurGrant.total} cr of subsidy in 12 annual instalments (first ₹${C.capacity.sitapurGrant.received} cr received in FY26). The aim was backward integration into grain-based extra-neutral alcohol (ENA) and malt for the premium portfolio. It was funded with debt: borrowings rose to ₹${n0(at('borrowings', 'FY24'))} cr (Mar-24) and the timing was unlucky, as grain prices spiked and EPS fell 16% in FY23. Since then capex has dropped to ₹${CX.FY25}-${CX.FY26} cr a year and the cash has gone to debt: company net debt (excluding leases and acceptances) fell from ₹${n0(DB.netDebtCompany['Mar-25'])} cr (Mar-25) to ₹${n0(DB.netDebtCompany['Mar-26'])} cr (Mar-26) and ₹${n0(DB.netDebtCompany['Jun-26'])} cr (Jun-26), and management expects to be net-debt-free in Q2FY27. Dividends are modest: ₹4 a share for FY25, ₹9 for FY26 under a new **minimum 20% payout** policy. Two smaller allocations deserve scrutiny: seven land-holding "builders" companies bought in Feb-2022 and funded by a ₹${n1(G.rpt.capitalAdvanceToRadicoSpiritzs)} cr advance (now being merged in), and ₹${n1(G.rpt.dyavolInvestment)} cr for 47.5% of D'YAVOL Spirits, an unlisted luxury-brand start-up (Oct/Dec-2025).` },
    { pair: [
      { type: 'column', title: `Company net debt: ₹${n0(DB.netDebtCompany['Mar-25'])} cr (Mar-25) to ₹${n0(DB.netDebtCompany['Jun-26'])} cr (Jun-26); net-debt-free guided for Q2FY27`, unit: '₹ crore; company basis (excludes ₹167 cr of leases and ₹300 cr of acceptances)', x: Object.keys(DB.netDebtCompany).filter(k => k !== 'note'), series: [{ name: 'Net debt', values: Object.entries(DB.netDebtCompany).filter(([k]) => k !== 'note').map(([, v]) => v), fmt: 'num' }], labels: 'all', source: 'Earnings presentations Q1FY26-Q1FY27' },
      { type: 'column', title: 'Operating cash flow vs capex: the FY23 capex spike, then free cash', unit: '₹ crore', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, consolidated)', head: ['', ...yrs, 'Note'], wide: [4], rows: [
      ['Cash from operations', ...yrs.map(y => n0(at('cfo', y))), 'FY24-25 held back by working capital (₹283 cr and ₹227 cr)'],
      ['Capex', ...yrs.map(y => n0(at('capex', y))), 'Sitapur and Rampur completed in FY24; maintenance and malt since'],
      ['Dividends paid', '40', '40', '54', 'FY26 paid = FY25 final (₹4); FY26 dividend ₹9 (₹120.5 cr) paid in FY27'],
      ['Investment in JVs', '–', '–', '39', 'D\'YAVOL Spirits (47.5%)'],
      { hl: true, cells: ['**Net debt at March (Screener: borrowings incl. leases − cash)**', ...yrs.map(y => `**${n0(ND[2000 + +y.slice(2)])}**`), '**Plus ₹352 cr (Mar-25) and ₹300 cr (Mar-26) of acceptances**'] },
    ], source: 'Screener.in cash flow and balance sheet; AR FY26 notes 4, 17, 22-24' } },
    { callout: `**The capital question.** On our numbers Radico turns net cash (after leases and acceptances) during FY28E and holds ~₹${n0(F.treasury[2])} cr by Mar-29 at a 20% payout. Management says it builds rather than buys brands and would only acquire above a 20-25% ROCE, and the existing distilleries cover its ENA needs (28-30 cr litres against ~33 cr litres made). A higher payout is the likely use; we assume only the 20% minimum and earn 6% on surplus cash, so a special payout would not change our value.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: "net-debt-free" excludes ₹300 cr of interest-bearing acceptances and ₹167 cr of leases; on our definition net debt was ₹${n0(-netCash26)} cr at Mar-26, turning to net cash in FY28E; working capital is ~30% of sales`,
  blocks: [
    { p: `At Mar-26 Radico had equity of ₹${n0(A.netWorth[b])} cr and borrowings of ₹${n0(A.borrowings[b])} cr: term loans ₹${DB.mar26.termLoans} cr (repayable by Aug-2027), working-capital loans ₹${n1(DB.mar26.workingCapital)} cr and leases ₹${n1(DB.mar26.leases)} cr, against cash of ₹${DB.mar26.cash} cr. It also had **₹${n1(DB.mar26.acceptances)} cr of acceptances**: bank-financed supplier credit at ${DB.mar26.acceptancesRate}, 30-180 days, shown as a separate financial liability (AR note 24) and inside "other liabilities" on Screener. The company's "net debt" (₹${n0(DB.netDebtCompany['Mar-26'])} cr) leaves out both leases and acceptances; we count them, so our opening net debt is ₹${n0(-netCash26)} cr. Working capital is heavy: receivables ₹${n0(A.receivables[b])} cr (~${A.debtorDays[b]} days; state corporations pay slowly in several states), inventory ₹${n0(A.inventories[b])} cr (~${A.inventoryDays[b]} days of cost of goods, including maturing malt for Rampur) against trade payables of ₹${n0(A.payables[b])} cr. Contingent liabilities are ₹${n0(DB.contingentLiabilities)} cr (mostly VAT/GST on ENA and excise disputes) and capital commitments ₹${n0(DB.capitalCommitments)} cr. ROE rose to ~${n1(A.roe[b])}% in FY26.` },
    { pair: [
      { type: 'line', title: 'Working capital: receivables down to 72 days; inventory ~220 days of cost', unit: 'Days (Screener; inventory and payables on cost of goods)', x: 'A.labels', from: 'FY17', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'line', title: 'ROE: 9% (FY23) to 20% (FY26); ~24% on our forecasts', unit: 'Return on average equity (%); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', series: [{ name: 'ROE', ref: 'fin.roe', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Modelling note.** (1) Acceptances are treated as debt (assumptions.json otherTreasury −₹300 cr), so the model's working capital is 29.8% of sales instead of 24.8% and each rupee of growth ties up ~30 paise; interest on them stays in our finance-cost forecast. (2) The ₹240 cr of "investments" on Screener are joint-venture stakes (RNV ₹201.8 cr, D'YAVOL ₹38.2 cr), not cash: RADICO.patch.js moves them out of treasury and their profit share stays in other income. (3) The engine earns 6% only on positive net cash (from FY29E).` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: the Khaitan family 40.2%, Indian institutions 28.1% and rising, foreign funds 18.2%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Indian institutions have been the buyers', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 40.2%, unchanged', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 30, max: 50, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts (RADICO.patch.js applied: Screener\'s stray FY07 column removed; the Mar-26 joint-venture stakes moved from investments to CWIP). Screener\'s "other income" line nets exceptional items and includes the share of joint-venture profit. Net profit is attributable to owners (no minorities). Quarters are as first reported. FY27-29E are GAM estimates (no exceptional items).' },
    { statement: { title: 'Profit & loss, FY16–FY29E', rows: [
      { key: 'sales', name: 'Net revenue', flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 40 } },
      { key: 'otherIncome', name: 'Other income (incl. JV share and exceptional items, Screener)', flag: { type: 'pct', th: 80 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 25 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (consolidated, as first reported)', rows: [
      { key: 'sales', name: 'Net revenue', yoy: true, flag: { type: 'pct', th: 15 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 30 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
