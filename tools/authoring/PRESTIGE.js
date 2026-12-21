// Authoring source for the PRESTIGE initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Basis: consolidated.
// Method note: top of PRESTIGE.ctx.js (and DLF.ctx.js). Part A (this file): reported financials. Part B: PRESTIGE.research.js (part2-6).
// Usage: node tools/authoring/PRESTIGE.js
const X = require('./PRESTIGE.ctx');
const { fs, path, RD, C, SG, A, F, Q, n0, n1, n2, SH, price, mcap, b } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, O = C.fy26ops, R = C.resi, G = C.guidance, SA = SG.annual, SQ = SG.quarterly;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), op = f => f.pbt - f.jvShare - f.otherIncome + f.finance + f.dep;
const op25 = op(f25), op26 = op(f26), cf = [O.cash, q1.cash], cfRow = (name, k, sign = 1) => [name, ...cf.map(c => n0(sign * c[k]))];
const gap = c => c.operatingNet - c.capexAnnuity - c.land - c.financeCost;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: ₹${n0(O.preSales)} cr of homes sold in FY26, ₹${n0(f26.revenue)} cr booked as revenue`,
  blocks: [
    { p: `Prestige sold homes worth ₹${n0(O.preSales)} cr in FY26 and reported revenue of ₹${n0(f26.revenue)} cr. Both numbers are right. Under Indian accounting rules a developer books the sale of a home only when the home is finished and handed over, three to four years after the buyer signs. So the revenue of FY26 is mostly homes sold in FY22 and FY23, when Prestige was selling ₹10,000-13,000 cr a year. At 30 June 2026, ₹${n0(q1.unrecognisedRevenue)} cr of homes already sold had not yet been booked as revenue. That is more than five times FY26 revenue.` },
    { pair: [
      { type: 'column', title: 'Homes sold have run far ahead of revenue booked', unit: '₹ crore', x: SA.map(x => x.fy), series: [{ name: 'Homes sold (pre-sales)', values: SA.map(x => Math.round(x.preSales)), fmt: 'num' }, { name: 'Revenue booked (all businesses)', values: SA.map(x => Math.round(A.sales[A.labels.indexOf(x.fy)])), fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in (consolidated)' },
      { type: 'column', title: 'Sales come in bursts, when a big project is launched; cash is steadier', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Homes sold', values: SQ.map(x => Math.round(x.preSales)), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => Math.round(x.collections)), fmt: 'num' }], labels: 'all', source: 'Company presentations, Q1FY26 to Q1FY27. Q1FY26 included a single launch in Indirapuram, near Delhi' },
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company reports it (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations', n0(f25.revenue), n0(f26.revenue), n0(q1.revenue)], ['  of which homes and offices sold', n0(f25.revDev), n0(f26.revDev), '–'], ['  of which rent', n0(f25.revRental), n0(f26.revRental), '–'], ['  of which hotels', n0(f25.revHospitality), n0(f26.revHospitality), n0(q1.hotelRevenue)],
      { hl: true, cells: ['**Operating profit before other income**', `**${n0(op25)}**`, `**${n0(op26)}**`, `**${n0(q1.opProfit)}**`] },
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), n0(q1.otherIncome)], ['Finance costs', n0(-f25.finance), n0(-f26.finance), n0(-q1.interest)], ['Depreciation', n0(-f25.dep), n0(-f26.dep), n0(-q1.dep)], ['Share of joint ventures\' loss', n0(f25.jvShare), n0(f26.jvShare), 'in other income'],
      ['Profit before tax', n0(f25.pbt), n0(f26.pbt), n0(q1.pbt)], ['Tax', n0(-f25.tax), n0(-f26.tax), n0(-(q1.pbt - q1.pat))], ['Net profit', n0(f25.pat), n0(f26.pat), n0(q1.pat)], ['Share of partners in subsidiaries', n0(-f25.minorities), n0(-f26.minorities), n0(-(q1.pat - q1.patOwners))],
      { hl: true, cells: ['**Net profit to Prestige shareholders**', `**${n0(f25.patOwners)}**`, `**${n0(f26.patOwners)}**`, `**${n0(q1.patOwners)}**`] }, ['EPS (₹)', n2(f25.eps), n2(f26.eps), n2(q1.eps)],
    ], source: 'FY26 annual report (audited); Q1FY27 results, 29-Jul-2026. Operating profit is derived from profit before tax. "–": the quarterly results do not split revenue this way. FY25 EPS is on the average number of shares in the year; our appendix tables show ₹10.9, on year-end shares (Screener)' } },
    { h: 'Three things this table shows' },
    { bullets: [
      `**Profit follows handovers, not sales.** Revenue from homes more than doubled to ₹${n0(f26.revDev)} cr in FY26 because more projects were completed. Net profit to shareholders rose from ₹${n0(f25.patOwners)} cr to ₹${n0(f26.patOwners)} cr. That is still only ${n1(f26.patOwners / mcap * 100)}% of the company's market value of ₹${n0(mcap)} cr.`,
      `**Interest and depreciation take two-thirds of operating profit.** Of ₹${n0(op26)} cr of operating profit in FY26, finance costs took ₹${n0(f26.finance)} cr and depreciation ₹${n0(f26.dep)} cr. Prestige borrows to build offices, malls and hotels that will earn rent later, and to buy land. This is the main way it differs from a debt-free developer such as DLF.`,
      `**Partners take a slice.** ₹${n0(f26.minorities)} cr of FY26 profit (${n0(f26.minorities / f26.pat * 100)}%) belonged to partners in subsidiaries. Several large projects are built with landowners or co-investors. All our profit and per-share figures are after this share.`,
    ] },
    { exhibit: { type: 'table', title: 'Last five quarters (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit to Prestige shareholders**', ...last('pat').map(v => `**${n0(v)}**`)] },
      ['Homes sold in the quarter', ...SQ.map(x => n0(x.preSales))], ['Collections', ...SQ.map(x => n0(x.collections))],
    ], source: 'Screener.in consolidated quarterly results (net profit after partners\' share); company presentations' } },
    { p: `**Q1FY27 (June 2026) was weaker than it looks.** Total income rose ${n0(q1.yoy.totalIncome)}%, but operating profit fell ${n0(-q1.yoy.ebitda)}% and net profit ${n0(-q1.yoy.pat)}%. Homes sold were ₹${n0(q1.preSales)} cr, ${-q1.yoy.preSales}% below a year earlier, when one project near Delhi brought in most of ₹12,126 cr. Half of the quarter's sales (${q1.geoPct.Hyderabad}%) came from Hyderabad, where one project, Golden Grove, sold ₹${n0(q1.goldenGroveSales)} cr. Management kept its target of ${G.fy27PreSalesGrowth} growth in sales for FY27, which needs about ₹${n0((G.fy27PreSalesLow - q1.preSales) / 3 / 100) * 100} cr a quarter for the rest of the year, and it cut its estimate of FY27 revenue from homes from ₹${G.fy27ResiRevenueMay} cr to ₹${G.fy27ResiRevenueJul} cr because labour shortages delayed handovers.` },
    { callout: `**So what:** reported profit tells you about homes sold years ago. It will rise for several years as the ₹${n0(q1.unrecognisedRevenue)} cr backlog is handed over; our forecasts show that. What tells you about the present is sales, collections and debt, and on those the picture is mixed: sales are lumpy and depend on approvals, and debt is rising.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Cash and balance sheet', kicker: 'Balance sheet', title: `Cash and balance sheet: net debt up from ₹${n0(SQ[1].netDebt)} cr to ₹${n0(q1.netDebt)} cr in nine months, spent on land and on buildings to rent`,
  blocks: [
    { p: `Prestige raised ₹5,000 cr of new equity in September 2024. By 30 June 2026 its net debt was back to ₹${n0(q1.netDebt)} cr, ${n2(q1.debtEquity)} times equity, against a ceiling of ${G.debtEquityCap} times that management has set itself. Its share of the net debt of joint ventures, about ₹${n0(q1.jvNetDebtShare)} cr, is on top of that. The homes business produces cash. The cash, and more, goes into land for future projects and into offices, malls and hotels that will earn rent later.` },
    { pair: [
      { type: 'column', title: 'Net debt has risen every quarter since the share issue', unit: 'Net debt, ₹ crore (company definition)', x: ['Sep-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net debt', values: SQ.slice(1).map(x => Math.round(x.netDebt)), fmt: 'num' }], labels: 'all', source: 'Company presentations. Excludes lease liabilities and the share of joint ventures\' debt' },
      { type: 'column', title: 'Borrowings on the balance sheet', unit: '₹ crore, 31 March (incl. lease liabilities)', x: A.labels.slice(-7), series: [{ name: 'Borrowings', values: A.borrowings.slice(-7).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in consolidated balance sheet' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, company presentation)', head: ['', 'FY26', 'Q1FY27'], rows: [
      cfRow('Collections and other operating receipts', 'operatingInflow'), cfRow('Construction', 'construction', -1), cfRow('Overheads, tax and landowners\' share', 'overheadsTaxLandowners', -1), { hl: true, cells: ['**Operating cash flow**', ...cf.map(c => `**${n0(c.operatingNet)}**`)] },
      cfRow('Offices, malls and hotels being built', 'capexAnnuity', -1), cfRow('Land and new projects', 'land', -1), cfRow('Interest paid', 'financeCost', -1), { hl: true, cells: ['**Shortfall, met by borrowing**', ...cf.map(c => `**${n0(gap(c))}**`)] }, cfRow('Net new debt drawn', 'debtDrawn'),
    ], source: 'Q4FY26 presentation; Q1FY27 presentation, p.23. Not the audited cash-flow statement' } },
    { p: `**The homes business funds itself; the growth plan does not.** In FY26 operations brought in ₹${n0(O.cash.operatingNet)} cr. Prestige then spent ₹${n0(O.cash.land)} cr on land and new projects and ₹${n0(O.cash.capexAnnuity)} cr on buildings to rent, and paid ₹${n0(O.cash.financeCost)} cr of interest. For FY27 management expects operating cash flow of ₹${G.fy27OperatingCashFlow} cr, land spending of ₹${n0(G.fy27BdSpend)} cr and capital spending of ₹${G.capex} cr, with net debt rising by at most ₹1,000-1,500 cr. ICRA, the rating agency, expects more capital spending than that: ₹5,900-6,100 cr.` },
    { exhibit: { type: 'table', title: 'What homes already launched and planned should release (₹ crore, management estimates, Prestige\'s share)', head: ['', 'Launched projects', 'Projects not yet launched'], rows: [
      ['Total sale value', n0(R.ongoing.saleValue), n0(R.upcoming.saleValue)], ['  already sold', n0(R.ongoing.sold), '–'], ['Still to collect on homes sold', n0(R.ongoing.balanceToCollect), '–'], ['Value of unsold stock', n0(R.ongoing.stock), n0(R.upcoming.saleValue)], ['Cost still to be spent', n0(-R.ongoing.balanceToSpend), n0(-R.upcoming.balanceToSpend)],
      { hl: true, cells: ['**Free cash flow still to come**', `**${n0(R.ongoing.freeCashFlow)}**`, `**${n0(R.upcoming.freeCashFlow)}**`] },
    ], source: `Q1FY27 presentation, pp.18 and 43, at 30-Jun-2026. Before overheads and tax. The two columns add to ₹${n0(R.total)} cr (₹${n0(R.mar26.total)} cr at 31-Mar-2026)` } },
    { p: `**This table is the heart of the homes business.** On management's numbers, projects already launched should leave ₹${n0(R.ongoing.freeCashFlow)} cr once built and sold, and those planned another ₹${n0(R.upcoming.freeCashFlow)} cr: ₹${n0(R.total / SH)} a share together, before overheads, tax and the wait. The first column depends on collecting ₹${n0(R.ongoing.balanceToCollect)} cr from buyers and selling ₹${n0(R.ongoing.stock)} cr of stock. The second depends on approvals and on demand that has not been tested. We take both into our asset value after overheads, tax and a discount for time (see Valuation).` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore, 31 March)', head: ['', '2025', '2026', 'What it is'], wide: [3], rows: [
      ['Inventories', n0(f25.inventories), n0(f26.inventories), 'Land and homes under construction, at cost, including interest added to cost'], ['Investment property and buildings in progress', '–', n0(f26.investmentProperty + f26.cwip), 'Offices and malls owned or being built, at cost'], ['Customer advances (unearned revenue)', n0(f25.unearnedRevenue), n0(f26.unearnedRevenue), 'Paid by buyers for homes not yet handed over'],
      ['Borrowings', n0(f25.grossBorrowings), n0(f26.grossBorrowings), `₹${n0(f26.borrowingsCurrent)} cr of it is classed as current. Lease liabilities are a further ₹${n0(f26.leaseLiabilities)} cr`], ['Owed to landowners under joint development', '–', n0(f26.jdaLiabilities), 'Homes Prestige must build and hand to the landowner in exchange for the land'],
      { hl: true, cells: ['**Shareholders\' equity**', `**${n0(f25.equityOwners)}**`, `**${n0(f26.equityOwners)}**`, `₹${n0(f26.equityOwners / SH)} a share. Partners\' share of subsidiaries is a further ₹${n0(f26.nci)} cr`] },
    ], source: 'FY26 annual report, consolidated balance sheet. "–": not extracted for the earlier year' } },
    { callout: `**Our view: the balance sheet is adequate, not strong.** ICRA rates the company A+ with a stable outlook (CRISIL rates DLF AA+, three notches higher), and notes that its borrowing cost (${n2(q1.costOfDebtPct)}%) "remains on the higher side". Nothing here points to distress: collections are ₹${n0(O.collections)} cr a year and debt is ${n2(q1.debtEquity)} times equity. But this is a company that is spending ahead of its cash flow, and the investor is relying on the new offices in Mumbai and Bengaluru being let on time.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./PRESTIGE.statements'));

if (require.main === module) {
  const B = require('./PRESTIGE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'PRESTIGE', listing: 'NSE: PRESTIGE · BSE: 533274', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
