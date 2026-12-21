// Authoring source for the DLF initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Basis: consolidated.
// Method note for large developers: top of DLF.ctx.js. Part A (this file): reported financials. Part B: DLF.research.js (part2-6).
// Usage: node tools/authoring/DLF.js
const X = require('./DLF.ctx');
const { fs, path, RD, C, SG, M, A, F, Q, n0, n1, n2, SH, price, mcap, b } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, K = C.kpis, CF = C.cashFlow, SU = C.surplus, SQ = SG.quarterly;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), ky = K.years.map(y => A.labels.indexOf(y));
const ownOi26 = f26.otherIncome, opProfit26 = A.ebitda[b], pbt25 = f25.pbtBeforeExc + f25.exceptional;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: ₹${n0(K.salesBookings[4])} cr of homes sold in FY26, ₹${n0(f26.revenue)} cr booked as revenue`,
  blocks: [
    { p: `DLF sold homes worth ₹${n0(K.salesBookings[4])} cr in FY26 and ₹${n0(K.salesBookings[3])} cr in FY25. It reported revenue of ₹${n0(f26.revenue)} cr and ₹${n0(f25.revenue)} cr. Both sets of numbers are right. Under Indian accounting rules DLF books the sale of a home only when the project is completed and handed over. The revenue of FY26 came mainly from independent floors and older projects. The big sales of the past three years (The Arbour, Privana, The Dahlias: about ₹51,000 cr booked in all) have not produced a rupee of revenue yet.` },
    { pair: [
      { type: 'column', title: 'Homes sold have run far ahead of revenue booked', unit: '₹ crore', x: [...K.years, 'FY27E'], series: [{ name: 'New sales bookings', values: [...K.salesBookings, C.guidance.fy27SalesBookings], fmt: 'num' }, { name: 'Revenue booked', values: [...ky.map(i => Math.round(A.sales[i])), Math.round(F.sales[0])], fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in. FY27E: management\'s bookings guidance and our revenue estimate' },
      { type: 'column', title: 'Bookings come in bursts, when a project is launched; cash is steadier', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'New sales bookings', values: SQ.map(x => x.salesBookings), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company presentations, Q1FY26 to Q1FY27' },
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company reports it (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations', n0(f25.revenue), n0(f26.revenue), n0(q1.revenue)], ['Cost of land, construction and services', n0(f25.costOfSales), n0(f26.costOfSales), n0(q1.costOfSales)], ['Employee costs', n0(f25.employee), n0(f26.employee), n0(q1.staff)], ['Other expenses', n0(f25.otherExp), n0(f26.otherExp), n0(q1.otherExp)],
      { hl: true, cells: ['**Operating profit before other income**', `**${n0(f25.revenue - f25.costOfSales - f25.employee - f25.otherExp)}**`, `**${n0(f26.revenue - f26.costOfSales - f26.employee - f26.otherExp)}**`, `**${n0(q1.revenue - q1.costOfSales - q1.staff - q1.otherExp)}**`] },
      ['Other income (mostly interest)', n0(f25.otherIncome), n0(ownOi26), n0(q1.otherIncome + q1.reraInterest)], ['Finance costs', n0(f25.finance), n0(f26.finance), n0(q1.finance)], ['Depreciation', n0(f25.dep), n0(f26.dep), n0(q1.dep)], ['Exceptional items', n0(f25.exceptional), n0(f26.exceptional), '–'],
      ['Profit before tax and JV share', n0(pbt25), n0(f26.pbt), n0(q1.pbt)], ['Tax charge / (credit)', n0(f25.tax), n0(f26.tax), n0(q1.tax)], ['**Share of profit of DCCDL and other joint ventures (after tax)**', n0(f25.jvShare), n0(f26.jvShare), n0(q1.jvShare)],
      { hl: true, cells: ['**Net profit**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(q1.pat)}**`] },
    ], source: 'FY26 annual report (audited); Q1FY27 results presentation, 3-Aug-2026. The Q4FY26 presentation shows FY26 revenue of ₹8,552 cr after regrouping about ₹358 cr into both revenue and cost; we use the audited figures' } },
    { h: 'Three things this table shows' },
    { bullets: [
      `**The homes business earned little in reported terms.** Operating profit before other income was ₹${n0(opProfit26)} cr in FY26, a margin of ${n1(opProfit26 / f26.revenue * 100)}%. Selling costs, salaries and launch expenses (₹${n0(f26.employee + f26.otherExp)} cr) are charged when spent, for a business selling ₹20,000 cr of homes a year; revenue was booked on ₹${n0(f26.revDev)} cr.`,
      `**Four rupees in ten of net profit is the rental joint venture.** DLF's share of DCCDL and other joint ventures was ₹${n0(f26.jvShare)} cr of the ₹${n0(f26.pat)} cr net profit (${n0(f26.jvShare / f26.pat * 100)}%). This line grows steadily: ₹${n0(f25.jvShare)} cr in FY25, ₹${n0(q1.jvShare)} cr in Q1FY27 against ₹${n0(SQ[0].jvShare)} cr a year earlier.`,
      `**Interest on customers' money is the third leg.** DLF holds ₹${n0(q1.netCash)} cr of net cash, most of it collected from buyers and kept in project accounts. Interest income was ₹${n0(f26.oiInterestTotal)} cr in FY26. Tax was only ₹${n0(f26.tax)} cr because past losses were used and recognised (see Earnings quality).`,
    ] },
    { exhibit: { type: 'table', title: 'Last five quarters (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income incl. JV share', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results; we add the share of joint-venture profit to other income (Screener shows it on a separate line). Q2FY26 other income includes exceptional gains' } },
    { p: `**Q1FY27 (June 2026) was a thin quarter.** Revenue fell ${-q1.yoy.revenue}% to ₹${n0(q1.revenue)} cr because few projects were completed. Net profit rose ${q1.yoy.pat}% to ₹${n0(q1.pat)} cr, carried by interest income and the DCCDL share. New sales bookings were ₹${n0(q1.salesBookings)} cr against ₹${n0(q1.yoy.salesBookingsQ1FY26)} cr a year earlier, when Privana North was launched. Nothing was launched in the quarter: the Aureva senior-living project was waiting for its approval. Of the ₹${n0(q1.salesBookings)} cr, ₹${n0(q1.dahliasValue)} cr was ${q1.dahliasUnits} apartments in The Dahlias. Management kept its FY27 guidance of about ₹${n0(C.guidance.fy27SalesBookings)} cr of bookings, which now needs about ₹${n0((C.guidance.fy27SalesBookings - q1.salesBookings) / 3)} cr a quarter for the rest of the year.` },
    { callout: `**So what:** reported profit says little about how the homes business is doing this year. FY27 revenue will fall on our estimates because few projects complete, and FY28-FY29 will jump when The Arbour and Privana are handed over. Bookings, collections and net cash are the numbers that describe the present; they are in the next chapters.` },
  ],
};

const cfRow = (name, k, sign = 1) => [name, ...[0, 1, 4].map(i => n0(sign * CF[k][i]))];
const balance = {
  id: 'balance', nav: 'Cash and balance sheet', kicker: 'Balance sheet', title: `Cash and balance sheet: ₹${n0(q1.netCash)} cr of net cash, three-quarters of it buyers' money held for construction`,
  blocks: [
    { p: `Six years ago DLF owed ₹${n0(A.borrowings[b - 6])} cr. At 30 June 2026 the development business had no borrowings and held ₹${n0(q1.netCash)} cr of cash (₹${n0(q1.netCash / SH)} a share, ${n0(q1.netCash / mcap * 100)}% of the market value). This is the single biggest change in the company. But the cash is not all free. ₹${n0(q1.reraCash)} cr of it sits in project accounts required by the real-estate regulator (RERA), where buyers' payments must stay until they are spent on that project or the project is finished. Against it, DLF still has to spend ₹${n0(SU.costToComplete[1])} cr to finish the homes it has sold.` },
    { pair: [
      { type: 'column', title: 'From heavy debt to net cash', unit: 'Net cash / (net debt) of the development business, ₹ crore', x: ['Mar-22', 'Mar-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Net cash', values: [K.netCash[0], K.netCash[3], K.netCash[4], q1.netCash], fmt: 'num' }], labels: 'all', source: 'Company presentations. Mar-25 is derived (Mar-26 less the FY26 net surplus). DCCDL\'s debt is separate (see Rental business)' },
      { type: 'column', title: 'Borrowings on the balance sheet', unit: '₹ crore, 31 March', x: A.labels.slice(-7), series: [{ name: 'Borrowings incl. leases', values: A.borrowings.slice(-7).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in consolidated balance sheet' },
    ] },
    { exhibit: { type: 'table', title: 'What launched projects should still release (₹ crore, management estimates)', head: ['', '31-Mar-2026', '30-Jun-2026'], rows: [
      ['Net cash', ...SU.cash.map(n0)], ['  of which in RERA project accounts', ...SU.reraCash.map(n0)], ['Still to collect on homes sold', ...SU.receivables.map(n0)], ['Cost to finish those homes', ...SU.costToComplete.map(v => n0(-v))],
      { hl: true, cells: ['**Surplus from homes already sold**', ...SU.soldSurplus.map(v => `**${n0(v)}**`)] }, ['Surplus in launched, unsold stock (mostly The Dahlias)', ...SU.unsoldSurplus.map(n0)], { hl: true, cells: ['**Total "surplus cash potential"**', ...SU.total.map(v => `**${n0(v)}**`)] },
      ['Gross margin not yet booked as profit: sold homes', ...SU.residualMarginSold.map(n0)], ['Gross margin not yet booked: unsold stock', ...SU.unsoldMargin.map(n0)],
    ], source: 'Q4FY26 and Q1FY27 results presentations. Before overheads and tax. The margin lines are the profit still to pass through the accounts' } },
    { p: `**This table is the heart of the homes business.** Projects already launched should leave DLF with about ₹${n0(SU.total[1])} cr of cash once built and sold, on management's numbers: ₹${n0(SU.total[1] / SH)} a share, before overheads and tax. About ₹${n0(SU.marginTotal[1])} cr of gross margin on these projects has yet to appear in reported profit. That is what will lift earnings in FY28 and FY29. We take it into our valuation after overheads, tax and a discount for time (see Valuation).` },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, company presentation)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      cfRow('Collections from home buyers', 'collectionsSales'), cfRow('Rent received', 'rentalInflow'), cfRow('Construction', 'construction', -1), cfRow('Approvals and government charges', 'approvals', -1), ['Overheads and marketing', ...[0, 1, 4].map(i => n0(-CF.overheads[i] - CF.marketing[i]))],
      ['Net interest received and tax', ...[0, 1, 4].map(i => n0(-CF.financeNet[i] - CF.taxNet[i]))], { hl: true, cells: ['**Operating cash flow after tax**', ...[0, 1, 4].map(i => `**${n0(CF.ocfAfterTax[i])}**`)] },
      cfRow('Capital spending (rental assets, hotels)', 'capex', -1), cfRow('Land bought', 'land', -1), { hl: true, cells: ['**Surplus before dividends**', ...[0, 1, 4].map(i => `**${n0(CF.surplusBeforeDividend[i])}**`)] }, cfRow('Dividend received from DCCDL', 'dccdlDividendIn'), cfRow('Dividend paid to shareholders', 'dividendOut', -1),
    ], source: 'Q4FY26 presentation p.29; Q1FY27 presentation p.26. Not the audited cash-flow statement' } },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore, 31 March)', head: ['', '2025', '2026', 'What it is'], wide: [3], rows: [
      ['Inventories', n0(f25.inventories), n0(f26.inventories), 'Land and homes under construction, at cost'], ['Investment in joint ventures', '–', n0(f26.investJv), 'Mostly DCCDL, at cost plus retained profit; far below its market value'], ['Investment property', '–', n0(f26.investmentProperty), 'DLF\'s own offices and malls, at cost'],
      ['Cash and bank balances', '–', n0(f26.cash + f26.otherBank), 'Net cash on the company\'s definition was ₹14,155 cr including investments'], ['Customer advances (contract liabilities)', n0(f25.contractLiabilities), n0(f26.contractLiabilities), 'Paid by buyers for homes not yet handed over'], ['Borrowings', n0(f25.borrowings), n0(f26.borrowings), 'Screener shows ₹306 cr including lease liabilities'],
      { hl: true, cells: ['**Shareholders\' equity**', `**${n0(f25.equity)}**`, `**${n0(f26.equity)}**`, `₹${n0(f26.equity / SH)} a share; ₹${n0(q1.equity)} cr at 30-Jun-2026`] },
    ], source: 'FY26 annual report, consolidated balance sheet. "–": not extracted for the earlier year' } },
    { callout: `**Our view: the balance sheet is very strong, and that is already known.** There is no refinancing risk and no need to raise equity. The question for the stock is different: how much to pay for land that will take decades to build out. Book value carries that land at old cost, so price-to-book of ${n2(price / A.bvps[b])} times (on March 2026 book) is not directly comparable with a company that bought its land recently.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./DLF.statements'));

if (require.main === module) {
  const B = require('./DLF.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'DLF', listing: 'NSE: DLF · BSE: 532868', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
