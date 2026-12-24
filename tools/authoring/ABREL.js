// Authoring source for the Aditya Birla Real Estate (ABREL) initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated, continuing operations. Method note: top of ABREL.ctx.js (follows DLF.ctx.js and EMBDL.ctx.js).
// Part A (this file): reported financials. Part B: ABREL.research.js (part2-6). Usage: node tools/authoring/ABREL.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/ABREL.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'ABREL', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('ABREL: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./ABREL.ctx');
const { fs, path, RD, C, SG, M, A, F, Q, N, n0, n1, n2, SH, price, mcap, b } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, K = C.kpis, SU = C.surplus, DB = C.debt, PS = C.paperSale, NB = N.now.by;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5);
const op = f => f.revenue - f.costOfSales - (f.invChange || 0) - f.employee - f.otherExp, overhead26 = f26.employee + f26.otherExp, liquid = q1.cashBank + q1.mutualFunds + q1.reraBalances;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: ₹${n0(K.bookings[5])} cr of homes sold in FY26, ₹${n0(f26.revDev)} cr booked as revenue, and a loss`,
  blocks: [
    { p: `The company sold homes worth ₹${n0(K.bookings[5])} cr in FY26 and collected ₹${n0(K.collectionsFy26)} cr from buyers. Its accounts show revenue of ₹${n0(f26.revenue)} cr, of which only ₹${n0(f26.revDev)} cr came from homes, and a loss from continuing operations of ₹${n0(-f26.patCont)} cr. Both pictures are true. The company books a home as revenue only when the project is finished and handed over (the "completed contract" method), and no large project finished in FY26. Meanwhile it spent ₹${n0(overhead26)} cr on staff, advertising and other overheads to sell and run projects whose revenue is still years away.` },
    { pair: [
      { type: 'column', title: 'Sales and cash have grown; reported revenue has not followed yet', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'Bookings', values: [K.bookings[4], K.bookings[5]], fmt: 'num' }, { name: 'Collections', values: [K.collectionsFy25, K.collectionsFy26], fmt: 'num' }, { name: 'Revenue booked', values: [f25.revenue, f26.revenue].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Company presentations; FY26 annual report' },
      { type: 'column', title: 'Money collected from buyers and not yet booked as revenue', unit: 'Customer advances (₹ crore, 31 March)', x: ['2025', '2026'], series: [{ name: 'Customer advances', values: [f25.contractLiabilities, f26.contractLiabilities].map(Math.round), fmt: 'num' }], labels: 'all', source: 'FY26 annual report, note 21C (contract liabilities)' },
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company reports it, continuing operations (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations', n0(f25.revenue), n0(f26.revenue), n0(q1.revenue)], ['  of which homes and land', n0(f25.revDev), n0(f26.revDev), '–'], ['Cost of land and construction', n0(f25.costOfSales), n0(f26.costOfSales), '–'], ['Employee costs', n0(f25.employee), n0(f26.employee), '–'], ['Other expenses (incl. advertising)', n0(f25.otherExp), n0(f26.otherExp), '–'],
      { hl: true, cells: ['**Operating profit before other income**', `**${n0(A.ebitda[b - 1])}**`, `**${n0(A.ebitda[b])}**`, `**${n0(q1.ebitdaInclOi - q1.otherIncome)}**`] },
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), n0(q1.otherIncome)], ['Finance costs charged to profit', n0(f25.finance), n0(f26.finance), n0(q1.finance)], ['Depreciation', n0(f25.dep), n0(f26.dep), n0(q1.dep)], ['Joint-venture loss, exceptional items and other', n0(f25.pbtCont - (A.ebitda[b - 1] + f25.otherIncome - f25.finance - f25.dep)), n0(f26.pbtCont - (A.ebitda[b] + f26.otherIncome - f26.finance - f26.dep)), n0(q1.pbtCont - (q1.ebitdaInclOi - q1.finance - q1.dep))],
      ['Loss before tax', n0(f25.pbtCont), n0(f26.pbtCont), n0(q1.pbtCont)], { hl: true, cells: ['**Loss after tax, continuing operations**', `**${n0(f25.patCont)}**`, `**${n0(f26.patCont)}**`, `**${n0(q1.patCont)}**`] },
      ['Profit of discontinued operations (paper, textiles)', n0(f25.patDisc), n0(f26.patDisc), n0(q1.patDisc)], { hl: true, cells: ['**Loss for the period**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(q1.pat)}**`] },
    ], source: 'FY26 annual report (audited); Q1FY27 results presentation, 13-Aug-2026 ("–": not shown in the presentation). Operating profit is Screener\'s figure for the years and the presentation\'s EBITDA less other income for the quarter' } },
    { h: 'Three things this table shows' },
    { bullets: [
      `**The loss is a timing loss.** Overheads of ₹${n0(overhead26)} cr (advertising alone ₹${n0(f26.advertising)} cr, up from ₹${n0(f25.advertising)} cr) support bookings of ₹${n0(K.bookings[5])} cr. They are about ${n1(overhead26 / K.bookings[5] * 100)}% of bookings, a normal level for a developer. The revenue they earn is booked later.`,
      `**Paper carried the group.** The paper business earned ₹${n0(PS.fy26.pat)} cr after tax in FY26 on sales of ₹${n0(PS.fy26.sales)} cr. From August 2026 that profit is gone, replaced by interest on the sale money.`,
      `**Finance costs look small because most interest is added to project cost.** ₹${n0(f26.finance)} cr was charged to profit; ₹${n0(f26.interestInventoried)} cr went into inventory (see Earnings quality).`,
    ] },
    { exhibit: { type: 'table', title: 'Last five quarters (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income incl. discontinued operations and one-offs', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit to shareholders**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results. Screener puts the profit of discontinued businesses and exceptional items inside "other income"; net profit is after partners\' shares' } },
    { p: `**Q1FY27 (June 2026).** Revenue was ₹${n0(q1.revenue)} cr (+${q1.yoy.revenue}%), the loss from continuing operations ₹${n0(-q1.patCont)} cr and the loss for the quarter ₹${n0(-q1.pat)} cr after ₹${n0(q1.patDisc)} cr of paper profit. Bookings were ₹${n0(q1.bookings)} cr against ₹${n0(q1.bookingsQ1FY26)} cr: nothing was launched and four Niyaara bookings were cancelled. Collections rose ${q1.yoy.collections}% to ₹${n0(q1.collections)} cr, and net leasing income was ₹${n1(q1.netLeasing)} cr. The quarter's real news came after it ended: the paper sale closed on 1 August.` },
    { callout: `**So what:** reported profit will be a loss before one-offs in FY27, a very large profit after the paper gain, and then real profits from FY28 as Niyaara's first tower is handed over. None of these three figures describes the business in its year. Bookings, collections and debt do; they are in the next chapter.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Cash and balance sheet', kicker: 'Balance sheet', title: `Cash and balance sheet: net debt of ₹${n0(q1.netDebt)} cr in June, about nil after the paper sale`,
  blocks: [
    { p: `At 30 June 2026 the company owed ₹${n0(q1.grossDebt)} cr and held ₹${n0(liquid)} cr of cash, mutual funds and money in project (RERA) accounts: net debt of ₹${n0(q1.netDebt)} cr, including ₹${n0(q1.ifcFundingInDebt)} cr from IFC. On 1 August it sold the paper business for ₹${n0(PS.price)} cr and had received ₹${n0(PS.received)} cr by mid-August. The finance chief called net debt "virtually zero". Gross debt stays for now, because construction loans and debentures cannot be prepaid; short-term loans are being repaid as they fall due. Our estimate of net debt after the sale and tax on the gain is ₹${n0(NB.debt.netDebt)} cr.` },
    { pair: [
      { type: 'column', title: 'Net debt rose as land was bought, then the paper sale cleared it', unit: 'Net debt (₹ crore)', x: [...DB.dates, 'After sale (est.)'], series: [{ name: 'Net debt', values: [...DB.net, Math.round(NB.debt.netDebt)], fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27); last bar is our estimate' },
      { type: 'column', title: 'Borrowings on the balance sheet', unit: '₹ crore, 31 March', x: A.labels.slice(-7), series: [{ name: 'Borrowings', values: A.borrowings.slice(-7).map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in consolidated balance sheet' },
    ] },
    { exhibit: { type: 'table', title: 'What launched projects should still release (₹ crore, management estimates)', head: ['', '31-Mar-2026', '30-Jun-2026'], rows: [
      ['Sales value of launched projects', ...SU.launchedGdv.map(n0)], ['Already collected', ...SU.collected.map(n0)], ['Still to collect on homes sold', ...SU.pendingCollections.map(n0)], ['Value of unsold stock', ...SU.unsold.map(n0)], ['Cost still to be spent (incl. payments to partners)', ...SU.remainingCost.map(v => n0(-v))],
      { hl: true, cells: ['**"Surplus cash flow potential"**', ...SU.surplus.map(v => `**${n0(v)}**`)] }, ['Per share (₹)', ...SU.surplus.map(v => n0(v / SH))],
    ], source: 'Q4FY26 presentation p.28; Q1FY27 presentation p.27. Before overheads and tax. Excludes projects not yet launched' } },
    { p: `**This table is the countable part of the homes business.** Projects already launched should leave ₹${n0(SU.surplus[1])} cr once built and sold, on management's numbers: ₹${n0(SU.surplus[1] / SH)} a share before overheads, tax and time. After those we value it at ₹${n0(NB.launched.v)} cr (₹${n0(NB.launched.v / SH)} a share). The figure fell slightly in the quarter because little was sold and nothing launched.` },
    { exhibit: { type: 'table', title: 'Where the cash went in Q1FY27 (₹ crore, company presentation)', head: ['', 'Q1FY27'], rows: [['Collections from buyers (excl. the joint venture)', '655'], ['Net leasing and other inflows', '45'], ['Construction and related', '(437)'], ['Other project costs, selling and overheads', '(211)'], { hl: true, cells: ['**Operating cash flow**', `**${n0(q1.ocf)}**`] }, ['Land, approvals and deposits; partner payments', '(292)'], ['Paper and other businesses', '98'], ['Interest and tax', '(91)'], ['Net new borrowing', '176'], { hl: true, cells: ['**Change in cash**', '**(58)**'] }], source: 'Q1FY27 presentation p.29. Not the audited cash-flow statement' } },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore, 31 March)', head: ['', '2025', '2026', 'What it is'], wide: [3], rows: [
      ['Inventories', n0(f25.inventories), n0(f26.inventories), 'Land and homes under construction, at cost, including interest'], ['Investment property', '–', n0(f26.investmentProperty), 'The two leased offices, at cost less depreciation'], ['Assets held for sale (paper), net', '–', n0(PS.netAssetsMar26), `Sold in August 2026 for ₹${n0(PS.price)} cr`],
      ['Cash and current investments', '–', n0(f26.cash + f26.currentInvestments), 'Includes money in project accounts'], ['Customer advances', n0(f25.contractLiabilities), n0(f26.contractLiabilities), 'Paid by buyers for homes not yet handed over'], ['Borrowings', '–', n0(f26.borrowingsNonCurrent + f26.borrowingsCurrent), 'Long-term ₹3,761 cr; short-term ₹1,875 cr'],
      { hl: true, cells: ['**Shareholders\' equity**', `**${n0(f25.equity)}**`, `**${n0(f26.equity)}**`, `₹${n0(f26.equity / SH)} a share. It has fallen for two years because of losses`] },
    ], source: 'FY26 annual report, consolidated balance sheet. "–": not extracted for the earlier year' } },
    { callout: `**Our view: the balance sheet is now a strength, and the test is how the money is used.** About ₹3,400 cr has come in. Management says it will stay disciplined on land. If it signs ₹${n0(C.guidance.bdFy27[0])}-${n0(C.guidance.bdFy27[1])} cr of new projects a year, debt will come back, as it should for a growing developer. Book value (₹${n0(f26.equity / SH)} a share) carries the Worli land at old cost, so price-to-book of ${n2(price / A.bvps[b])} times is high for a reason.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./ABREL.statements'));

if (require.main === module) {
  const B = require('./ABREL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'ABREL', listing: 'NSE: ABREL · BSE: 500040', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
