// United Breweries report, Part A (2): capital allocation, balance sheet & cash, ownership base, annotated statements.
const X = require('./UBL.ctx');
const { C, F, A, n0, n1, pc, FY26, FY25, ND26, ndEnd, price, ix } = X;
const NDH = C.netDebtHistory;
const SRC = 'United Breweries results; Screener.in (consolidated); GAM Research';
const yrsND = ['2021', '2022', '2023', '2024', '2025', '2026'];

const capital = {
  id: 'capital', nav: 'Capital allocation', kicker: 'Capital allocation', title: `Capital allocation: a ₹10 dividend every year and capex doubled to ₹${n0(FY26.capex)} cr in FY26, paid for with short-term debt; net cash of ₹900 cr (Mar-22) became net debt of ₹${n0(ND26)} cr (Mar-26)`,
  blocks: [
    { p: `UBL pays ₹10 a share each year (FY24, FY25 and FY26; ${FY26.payoutPct}% of FY26 EPS, ₹${n0(FY26.dividendTotal)} cr). Dividends on Vijay Mallya's 8.08% are declared but withheld under debt-recovery tribunal orders (₹${n1(FY26.withheldDividend)} cr accumulated, held in bank). Capex jumped from ₹${n0(FY25.capex)} cr in FY25 to ₹${n0(FY26.capex)} cr in FY26 (breweries, can lines, coolers, premium localisation) and FY27 adds the UP greenfield and a ₹110 cr can line at Ellora. Operating cash flow was only ₹${n0(FY25.cfo)} cr in FY25 and ₹${n0(FY26.cfo)} cr in FY26 because state corporations paid slowly and inventory rose ₹${n0(-FY26.wcChange.inventories)} cr before the summer. The gap was filled with short-term loans: ₹${n0(FY26.stBorrowingsNet)} cr net in FY26 and ₹497 cr in FY25. The company also paid ₹${n0(FY26.leasePayments)} cr of lease liabilities in FY26 (the leased Ilios brewery in Andhra Pradesh among them) and sold land for ₹${n0(FY26.assetSales)} cr.` },
    { pair: [
      { type: 'column', title: `Net debt: from ₹900 cr of net cash (Mar-22) to ₹${n0(ND26)} cr of net debt (Mar-26)`, unit: '₹ crore at March; borrowings incl. leases less cash and bank (negative = net cash)', x: yrsND.map(y => `Mar-${y.slice(2)}`), series: [{ name: 'Net debt', values: yrsND.map(y => NDH[y]), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet; FY26 audited results' },
      { type: 'column', title: 'Operating cash flow vs capex: cash flow has not covered capex plus dividends since FY23', unit: '₹ crore (consolidated)', x: 'A.labels', from: 'FY19', series: [{ name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }, { name: 'Capex', ref: 'A.capex', fmt: 'num' }], labels: 'none', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore, standalone)', head: ['', 'FY25', 'FY26', 'Note'], wide: [3], rows: [
      ['Cash generated before tax', '403', '650', 'After working capital: receivables −₹559 cr (FY25), inventory −₹533 cr (FY26)'],
      ['Tax paid', '(191)', '(214)', ''],
      ['Cash from operations', n0(FY25.cfo), n0(FY26.cfo), ''],
      ['Capex', `(${n0(FY25.capex)})`, `(${n0(FY26.capex)})`, `FY26 asset sales ₹${n0(FY26.assetSales)} cr (land)`],
      ['Lease payments', '(10)', `(${n0(FY26.leasePayments)})`, 'Includes upfront payments for leased breweries'],
      ['Dividends paid', '(245)', `(${n0(FY26.dividendsPaid)})`, '₹10 a share less dividends withheld on DRT-attached shares'],
      { hl: true, cells: ['**Short-term borrowing (net)**', '**497**', `**${n0(FY26.stBorrowingsNet)}**`, `**Borrowings ₹${n0(FY25.borrowings)} cr → ₹${n0(FY26.borrowings)} cr**`] },
    ], source: 'FY26 audited results, standalone cash-flow statement (5-May-2026)' } },
    { callout: `**The capital question.** UBL is borrowing to pay its dividend and build capacity while states hold its cash. On our forecasts free cash flow after dividends stays negative and net debt rises to ~₹${n0(ndEnd[2])} cr by Mar-29 (~1x EBITDA), because the model ties up 29% of each extra rupee of sales in working capital. Faster collections (Q1FY27 working capital was 38% lower) or a lower payout would change that; Heineken has not signalled either. Debt is not dangerous at ~1x EBITDA, but it is a change from a decade of net cash.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Balance sheet & cash', kicker: 'Balance sheet', title: `Balance sheet: ₹${n0(FY26.receivables)} cr of receivables (mostly state corporations) and ₹${n0(FY26.inventories)} cr of inventory against ₹${n0(FY26.borrowings)} cr of short-term loans; a ₹${n0(FY26.cciDeposit)} cr deposit sits with the courts for the CCI penalty`,
  blocks: [
    { p: `At Mar-26 UBL had equity of ₹${n0(FY26.equity)} cr, short-term borrowings of ₹${n0(FY26.borrowings)} cr, leases of ₹${n0(FY26.leases)} cr and cash and bank balances of ₹${n0(FY26.cash + FY26.otherBank)} cr (of which ₹${n1(FY26.withheldDividend)} cr is withheld dividend). Debt to equity was ${FY26.debtEquity} (0.14 a year earlier) and net debt about ${FY26.netDebtEbitda}x EBITDA (company). Working capital is the issue: receivables of ₹${n0(FY26.receivables)} cr (~116 days of sales on Screener's basis) because in many states a government corporation is the only buyer and pays when it can; inventory of ₹${n0(FY26.inventories)} cr (malt, packing material, bottles and pre-summer stock); payables of ₹${n0(FY26.payables)} cr. Other non-current assets of ₹${n0(FY26.otherNonCurrentAssets)} cr include ₹${n0(FY26.cciDeposit)} cr of fixed deposits lodged with the NCLAT registrar against the ₹751.83 cr CCI penalty, which is not provided for. Income-tax assets are ₹${n0(FY26.incomeTaxAssets)} cr. CWIP was ₹${n0(FY26.cwip)} cr (UP greenfield, can lines). ROE was ~9% in FY26.` },
    { pair: [
      { type: 'line', title: 'Working capital days: receivables ~116, inventory and payables both rising', unit: 'Days (Screener; inventory and payables on cost of goods)', x: 'A.labels', from: 'FY18', series: [{ name: 'Receivable days', ref: 'A.debtorDays', fmt: 'num' }, { name: 'Inventory days', ref: 'A.inventoryDays', fmt: 'num' }, { name: 'Payable days', ref: 'A.payableDays', fmt: 'num' }], labels: 'last', source: 'Screener.in' },
      { type: 'column', title: 'Return on equity: 9-11% since FY22, vs 18% in FY19; we model a recovery to ~15%', unit: 'ROE (%)', x: [...['FY19', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ...X.YRS], series: [{ name: 'ROE', values: [...['FY19', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(A.pat[ix(y)] / ((A.netWorth[ix(y)] + A.netWorth[ix(y) - 1]) / 2) * 1000) / 10), ...F.roe.map(r => Math.round(r * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: `**Modelling note.** The engine treats Screener's "other assets" less "other liabilities" as working capital: 29% of FY26 sales (17% in FY22, 22% in FY23, 26% in FY24, 28% in FY25). It includes items that will not grow with sales (the CCI deposit, tax assets: ~₹450 cr, ~5% of sales), so our free cash flow is slightly conservative. Net debt in the model is borrowings including leases less cash (₹${n0(ND26)} cr at Mar-26). Interest is built on it (UBL.val.js), not linked automatically.` },
  ],
};

const ownershipBase = {
  id: 'ownership', nav: 'Who owns it', kicker: 'Ownership', title: 'Ownership: Heineken 61.5%, Vijay Mallya 8.1% (almost all pledged), Indian funds 17% and foreign funds under 5%',
  blocks: [
    { pair: [
      { type: 'line', title: 'Foreign funds selling, Indian institutions holding', unit: '% of shares', x: 'SH.periods', series: [{ name: 'FIIs', ref: 'SH.rows.FIIs', fmt: 'pct' }, { name: 'DIIs', ref: 'SH.rows.DIIs', fmt: 'pct' }], labels: 'last', source: 'BSE shareholding pattern, Screener.in' },
      { type: 'column', title: 'Promoter group: 70.83%, unchanged (Heineken 61.52% + Mallya-linked 9.32%)', unit: 'Promoter holding (%)', x: 'SH.periods', series: [{ name: 'Promoters', ref: 'SH.rows.Promoters', fmt: 'pct' }], labels: 'ends', min: 60, max: 75, source: 'BSE shareholding pattern, Screener.in' },
    ] },
  ],
};

const statements = {
  id: 'statements', nav: 'Annotated financials', kicker: 'Appendix', title: 'Annotated financials',
  blocks: [
    { p: 'Consolidated accounts as reported (Screener.in; no adjustments: Net Profit equals profit attributable to owners, the subsidiary\'s minority share is ~₹1 cr or less). Screener\'s "other income" line nets exceptional items (FY26 +₹55 cr: land gain less labour codes; FY25 −₹26 cr severance). Net sales are after excise. FY27-29E are GAM estimates with no exceptional items.' },
    { statement: { title: 'Profit & loss, FY15–FY29E', rows: [
      { key: 'sales', name: 'Net revenue', flag: { type: 'pct', th: 12 }, hl: true }, { key: 'ebitda', name: 'EBITDA (excl. other income)', hl: true },
      { key: 'ebitdaMargin', name: 'EBITDA margin %', fmt: 'pct', flag: { type: 'bps', th: 150 } }, { key: 'dep', name: 'Depreciation & amortisation', flag: { type: 'pct', th: 25 } },
      { key: 'otherIncome', name: 'Other income (incl. exceptional items, Screener)', flag: { type: 'pct', th: 60 } }, { key: 'pbt', name: 'Profit before tax' },
      { key: 'pat', name: 'Net profit', hl: true, flag: { type: 'pct', th: 20 } }, { key: 'eps', name: 'EPS (₹)', fmt: 'n1' },
      { key: 'cfo', name: 'Cash from operations' }, { key: 'capex', name: 'Capex' },
    ] } },
    { statement: { quarterly: true, title: 'Quarterly P&L (as reported)', rows: [
      { key: 'sales', name: 'Net revenue', yoy: true, flag: { type: 'pct', th: 8 }, hl: true }, { key: 'ebitda', name: 'EBITDA' },
      { key: 'opm', name: 'EBITDA margin %', fmt: 'pct0' }, { key: 'otherIncome', name: 'Other income' },
      { key: 'dep', name: 'Depreciation' }, { key: 'pat', name: 'Net profit', hl: true, yoy: true, flag: { type: 'pct', th: 20 } },
    ] } },
  ],
};

module.exports = { capital, balance, ownershipBase, statements };
