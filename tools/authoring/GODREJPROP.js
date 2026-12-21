// Authoring source for the Godrej Properties initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Part A (this file): chapters on reported financials. Part B: GODREJPROP.research.js, merging part2-6.
// Usage: node tools/authoring/GODREJPROP.js
const X = require('./GODREJPROP.ctx');
const { fs, path, RD, C, D, SG, M, A, F, Q, n0, n1, n2, pc1, sh, price, b } = X;
const f26 = C.fy26, q1 = C.q1fy27, H = C.history6y, SQ = SG.quarterly, R = f26.revSplit, OI = f26.otherIncomeSplit, CF = f26.mgmtCashFlow, G = C.guidance, B1 = q1.balance;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), chg = (a, c) => pc1((a / c - 1) * 100);
const op26 = f26.revenue - f26.costOfSales - f26.employee - f26.otherExpenses, op25 = f26.revenueFy25 - f26.costOfSalesFy25 - f26.employeeFy25 - f26.otherExpensesFy25;
const gain = OI.fairValueGainOnAcquiringControl, exG26 = f26.pbtBeforeExceptional - gain[0], exG25 = f26.pbtFy25 - gain[1];
const roeA = j => Math.round(A.pat[j] / ((A.netWorth[j] + A.netWorth[j - 1]) / 2) * 1000) / 10;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: profit of ₹${n0(A.pat[b])} cr in FY26, of which ₹${n0(gain[0])} cr was a gain on buying out partners`,
  blocks: [
    { p: `Godrej Properties reported net profit of ₹${n0(A.pat[b])} cr in FY26, up from ₹${n0(A.pat[b - 1])} cr in FY25 and a loss of ₹${n0(-A.pat[b - 5])} cr in FY21. Revenue was ₹${n0(f26.revenue)} cr. Neither number describes the business well. The company sold homes worth ₹${n0(H.bookingValue[5])} cr in the year, more than six times its revenue, because revenue is booked only when a finished home is handed over. And most of the profit did not come from handing over homes.` },
    { pair: [
      { type: 'column', title: 'Homes sold run far ahead of revenue booked', unit: '₹ crore', x: H.years, series: [{ name: 'Booking value (homes sold)', values: H.bookingValue, fmt: 'num' }, { name: 'Revenue in the accounts', values: A.sales.slice(-6), fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation (p.14) for booking value, which covers all projects including joint ventures; Screener.in (consolidated) for revenue' },
      { type: 'column', title: 'Profit before tax, with and without other income', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Profit before tax', values: A.pbt.slice(-6), fmt: 'num' }, { name: 'Operating profit before other income', values: A.ebitda.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated). Operating profit is after the share of joint-venture results' },
    ] },
    { h: 'Where FY26 revenue came from' },
    { exhibit: { type: 'table', title: 'Revenue by line (₹ crore)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ...[['Homes, plots and land handed over (sale of real estate)', R.saleOfRealEstate], ['Development-management fees', R.dmFees], ['Hotel and hospitality', R.hospitality], ['Other income from customers', R.otherFromCustomers], ['Other operating revenue', R.otherOperating]].map(([t, v]) => [t, n0(v[1]), n0(v[0]), chg(v[0], v[1])]),
      { hl: true, cells: ['**Revenue from operations**', `**${n0(f26.revenueFy25)}**`, `**${n0(f26.revenue)}**`, `**${chg(f26.revenue, f26.revenueFy25)}**`] },
    ], source: 'Annual report FY26, revenue note. Development-management fees are earned on projects the company builds and sells for landowners' } },
    { exhibit: { type: 'table', title: 'FY26 profit and loss on the company\'s lines (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Revenue from operations', n0(f26.revenueFy25), n0(f26.revenue)], ['Cost of sales (includes interest earlier added to project cost)', n0(f26.costOfSalesFy25), n0(f26.costOfSales)], ['Employee costs', n0(f26.employeeFy25), n0(f26.employee)], [`Other expenses (of which advertising, brokerage and marketing ₹${n0(f26.marketingFy25)} cr and ₹${n0(f26.marketing)} cr)`, n0(f26.otherExpensesFy25), n0(f26.otherExpenses)],
      { hl: true, cells: ['**Operating profit before other income**', `**${n0(op25)}**`, `**${n0(op26)}**`] }, ['Share of loss of joint ventures', n0(f26.jvShareFy25), n0(f26.jvShare)],
      ['Other income: gains on taking control of joint ventures', n0(gain[1]), n0(gain[0])], ['Other income: interest, investment gains and the rest', n0(f26.otherIncomeFy25 - gain[1]), n0(f26.otherIncome - gain[0])],
      ['Finance costs charged to profit', `−${n0(f26.financeCostFy25[2])}`, `−${n0(f26.financeCost)}`], ['Depreciation', `−${n0(A.dep[b - 1])}`, `−${n0(f26.depreciation)}`], ['Exceptional item', '0', n0(f26.exceptional)],
      ['Profit before tax', n0(f26.pbtFy25), n0(f26.pbt)], ['Tax', `−${n0(f26.taxFy25)}`, `−${n0(f26.tax)}`], { hl: true, cells: ['**Net profit to owners**', `**${n0(f26.patOwnersFy25)}**`, `**${n0(f26.patOwners)}**`] },
      ['Profit before tax and exceptional item, without the gains on taking control', n0(exG25), n0(exG26)],
    ], source: 'Annual report FY26, consolidated statement of profit and loss and notes 30-38 and 45. Screener shows operating profit after the joint-venture share: −₹74 cr and −₹453 cr' } },
    { p: `**Three things to take from this table.** First, the business of handing over homes lost money before other income in FY26: overheads of ₹${n0(f26.employee + f26.otherExpenses)} cr (up ${n0(((f26.employee + f26.otherExpenses) / (f26.employeeFy25 + f26.otherExpensesFy25) - 1) * 100)}%) are charged in the year they are spent, mostly to sell homes whose revenue arrives three or four years later. That is a timing effect and is normal for a fast-growing developer. Second, ₹${n0(gain[0])} cr of other income, ${n0(gain[0] / f26.pbtBeforeExceptional * 100)}% of profit before tax, is a gain booked when the company bought partners out of joint ventures and re-measured the whole project at fair value. No cash came in; the gain sits in inventory and will lower profit when those homes are handed over. Third, without that gain, profit before tax fell from ₹${n0(exG25)} cr to ₹${n0(exG26)} cr.` },
    { p: `**Management's measures.** The company reports "EBITDA" of ₹${n0(f26.mgmt.ebitda)} cr for FY26. That figure includes all other income. It also publishes an "imputed" profit: what the homes sold in the year should earn once built, on its own cost estimates. For FY26 that was ₹${n0(C.imputed.pat[2])} cr after tax, ${C.imputed.patMarginPct[2]}% of booking value (₹${n0(C.imputed.pat[1])} cr and ${C.imputed.patMarginPct[1]}% for FY25). The imputed figure is the better guide to what the company is building, but it is an estimate that no auditor signs. Our forecasts use reported lines.` },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
      ['Booking value (all projects)', ...SQ.slice(-5).map(x => n0(x.bookingValue))],
    ], source: 'Screener.in consolidated quarterly results; Q1FY27 presentation (p.16) for booking value' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n0(q1.revenue)} cr (${chg(q1.revenue, q1.revenueQ1Fy26)}); operating loss before other income ₹${n0(-q1.ebitdaExOtherIncome)} cr; other income ₹${n0(q1.otherIncome)} cr; net profit ₹${n0(q1.pat)} cr, down ${n0((1 - q1.pat / q1.patQ1Fy26) * 100)}% from ₹${n0(q1.patQ1Fy26)} cr. The presentation does not split other income for the quarter; on the FY26 run-rate of about ₹300 cr a quarter without buy-out gains, we infer that roughly ₹500 cr was again of the one-off kind. That is our inference, not a company figure. Sales were strong: booking value ₹${n0(q1.bookingValue)} cr (+${q1.bookingValueYoYPct}%), the best first quarter so far, and collections ₹${n0(q1.collections)} cr (+${q1.collectionsYoYPct}%). Only ${q1.deliveriesMsf} million square feet were delivered against ${G.fy27.deliveriesMsf} million guided for the year, so revenue is again loaded into the last quarter.` },
    { pair: [
      { type: 'column', title: 'Booking value by quarter', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Booking value', values: SQ.map(x => x.bookingValue), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (p.16), read from the nine-quarter chart; quarters sum to the annual figures' },
      { type: 'column', title: 'Return on equity: low now, and we do not forecast the 20% management targets', unit: 'Return on equity (%)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'RoE', values: [...[b - 3, b - 2, b - 1, b].map(roeA), ...F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates (FY27E onwards). Net profit ÷ average net worth' },
    ] },
    { callout: `**So what:** the reported accounts lag the business by years, and in FY25 and FY26 the gap was filled by accounting gains. The test of this company is FY27 and FY28, when management says about ₹${n0(40000)} cr of homes already sold will be handed over and booked. Until then, reported profit says little about how much the business earns.` },
  ],
};

const nd = SQ.filter(x => x.netDebt != null);
const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: net debt has more than doubled to ₹${n0(q1.netDebt)} cr in fifteen months, spent on land`,
  blocks: [
    { p: `In December 2024 the company raised ₹6,000 cr by selling new shares to institutions. At 31 March 2025 net debt was ₹${n0(f26.netDebtFy25)} cr. Fifteen months later, at 30 June 2026, it was ₹${n0(q1.netDebt)} cr, ${n2(q1.netDebtToEquity)} times net worth of ₹${n0(q1.netWorth)} cr. The debt is cheap (average cost ${q1.avgBorrowingCostPct}%) and rated ${C.snapshot.rating.split(' on ')[0]}. The question is not whether the company can carry it but why a business that collected ₹${n0(H.collections.FY26)} cr from customers in a year still needs more.` },
    { pair: [
      { type: 'column', title: 'Net debt, as the company computes it', unit: '₹ crore', x: nd.map(x => x.period), series: [{ name: 'Net debt', values: nd.map(x => x.netDebt), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations. Excludes debt inside joint-venture project companies' },
      { type: 'column', title: 'Audited cash flow from operations has been negative for seven years', unit: '₹ crore', x: A.labels.slice(-7), series: [{ name: 'Cash flow from operations (audited)', values: A.cfo.slice(-7), fmt: 'num' }, { name: 'Net profit', values: A.pat.slice(-7), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated cash-flow statement); annual report FY26 for FY25 and FY26' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went in FY26, as management presents it (₹ crore)', head: ['', 'FY26'], rows: [
      ['Collections and other operating inflows', n0(CF.operatingInflow)], ['Construction', `−${n0(CF.construction)}`], ['Other project-related outflows', `−${n0(CF.otherProject)}`],
      { hl: true, cells: ['**Operating cash flow (company definition)**', `**${n0(CF.operatingCashFlow)}**`] }, ['Interest, tax and other', `−${n0(CF.interestTaxOther)}`], ['Land, approvals and capital put into projects', `−${n0(CF.landApprovalCapital)}`], ['Advances to joint-venture partners', `−${n0(CF.advanceToJvPartners)}`],
      { hl: true, cells: ['**Net cash flow**', `**${n0(CF.netCashFlow)}**`] }, ['Joint-venture and accounting adjustments', n0(CF.jvAdjustment + CF.indAs)], { hl: true, cells: ['**Rise in net debt**', `**${n0(CF.netDebtIncrease)}**`] },
    ], source: 'Q4FY26 presentation (p.39). In Q1FY27: collections ₹4,348 cr, construction ₹2,244 cr (+54%), operating cash flow ₹399 cr (₹947 cr a year earlier), land and approvals ₹1,211 cr; net debt rose ₹1,223 cr' } },
    { p: `**Two cash-flow numbers, both true.** Management's "operating cash flow" was ₹${n0(CF.operatingCashFlow)} cr in FY26. The audited cash flow from operations was −₹${n0(-f26.cfo)} cr (−₹${n0(-f26.cfoFy25)} cr in FY25). The difference is mostly land: accounting rules treat the ₹${n0(CF.landApprovalCapital)} cr paid for land and approvals as operating spending, and management treats it as investment. In FY26 the company added ${f26.businessDev.projects} projects with expected booking value of ₹${n0(f26.businessDev.expectedBookingValue)} cr against guidance of ₹${n0(f26.businessDev.guidance)} cr. Management now guides to ₹${n0(G.fy27.businessDev)} cr of additions in FY27 (₹${n0(q1.businessDev.value)} cr was added in the first quarter alone), operating cash flow of ₹20,000-22,000 cr over FY27 and FY28 together, and positive free cash flow by FY28. That is a promise. The record is seven years of negative audited operating cash flow.` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-25', 'Mar-26', 'Jun-26'], rows: [
      ['Inventories (land, work in progress, finished homes)', n0(f26.inventoriesFy25), n0(f26.inventories), n0(B1.inventories)], ['Advances from customers', n0(f26.customerAdvancesFy25), n0(f26.customerAdvances), 'n.a.'],
      ['Borrowings', n0(A.borrowings[b - 1]), n0(A.borrowings[b]), n0(B1.borrowingsCurrent + B1.borrowingsNonCurrent)], ['Cash, bank balances and current investments', 'n.a.', 'n.a.', n0(B1.cash + B1.bankBalances + B1.currentInvestments)],
      ['Net debt (company figure)', n0(f26.netDebtFy25), n0(f26.netDebt), n0(q1.netDebt)], { hl: true, cells: ['**Equity of owners**', `**${n0(f26.equityOwnersFy25)}**`, `**${n0(f26.equityOwners)}**`, `**${n0(q1.netWorth)}**`] },
      ['Sales value of homes sold, not yet booked as revenue', n0(f26.unrecognisedRevenueFy25), n0(f26.unrecognisedRevenue), 'n.a.'],
    ], source: 'Annual report FY26; Q1FY27 presentation (pp.25-26); Screener.in for borrowings at March. Net debt is the company\'s computation and nets some balances we cannot see in the summary balance sheet' } },
    { p: `**Book value is inventory, and part of it is now at fair value.** Inventories of ₹${n0(B1.inventories)} cr are three times equity. Most of it is land and construction at cost, including ₹${n0(f26.financeCostToInventory)} cr of interest added in FY26 alone. But ₹${n0(f26.inventoryAcquiredInBuyouts)} cr of inventory came in during FY26 through joint ventures the company took control of, re-measured at fair value. Book value is therefore a mix of cost and recent market value. We come back to this in Earnings quality and in Valuation, because our target is a multiple of book.` },
    { callout: `**Our view: sound, but stretched by choice.** Debt at ${n2(q1.netDebtToEquity)} times equity and an AA+ rating are not a risk to the company. The risk is to shareholders' returns: the ₹6,000 cr raised in December 2024 and ₹${n0(q1.netDebt - f26.netDebtFy25)} cr of new debt have gone into land that will earn nothing in the accounts for three to four years. If handovers come on time in FY28 this will look like good timing. If they slip, the company will need more debt or more equity to keep buying.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./GODREJPROP.statements'));

if (require.main === module) {
  const B = require('./GODREJPROP.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'GODREJPROP', listing: 'NSE: GODREJPROP · BSE: 533150', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
