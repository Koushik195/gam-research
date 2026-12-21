// Authoring source for the Oberoi Realty initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Part A (this file): chapters on reported financials. Part B: OBEROIRLTY.research.js, merging part2-6.
// Usage: node tools/authoring/OBEROIRLTY.js
const X = require('./OBEROIRLTY.ctx');
const { fs, path, RD, C, D, SG, M, A, F, Q, n0, n1, n2, pc1, sh, price, b } = X;
const f26 = C.fy26, q1 = C.q1fy27, SQ = SG.quarterly, SA = SG.annual, R = f26.revSplit, B1 = q1.balance, CF = q1.cashFlow, MG = f26.margins;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), yoy = v => pc1((v[0] / v[1] - 1) * 100);
const cashJun = B1.mutualFunds + B1.cashBank, cashMar = B1.mutualFundsMar26 + B1.cashBankMar26, ndJun = B1.borrowings - cashJun, ndMar = B1.borrowingsMar26 - cashMar;
const roeAt = j => Math.round(A.pat[j] / ((A.netWorth[j] + A.netWorth[j - 1]) / 2) * 1000) / 10;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: profit up from ₹${n0(A.pat[b - 5])} cr to ₹${n0(A.pat[b])} cr in five years, on margins few builders match`,
  blocks: [
    { p: `Oberoi Realty earned ₹${n0(A.pat[b])} cr in FY26 on revenue of ₹${n0(A.sales[b])} cr: 42 paise of every rupee of revenue reached net profit. Five years earlier profit was ₹${n0(A.pat[b - 5])} cr on revenue of ₹${n0(A.sales[b - 5])} cr. Two things drove the rise. Home sales grew, and rent from offices and malls more than tripled after FY23 as Commerz III and Sky City Mall opened.` },
    { pair: [
      { type: 'column', title: 'Revenue has nearly tripled since FY21', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Revenue', values: A.sales.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net profit has more than tripled', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit', values: A.pat.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { h: 'Where FY26 revenue came from' },
    { exhibit: { type: 'table', title: 'Revenue by line (₹ crore)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ...[['Homes sold (revenue from projects)', R.projects], ['Rent from offices and malls', R.rent], ['Hotel', R.hospitality], ['Property management', R.propertyMgmt], ['Other operating revenue', R.otherOperating]].map(([t, v]) => [t, n0(v[1]), n0(v[0]), yoy(v)]),
      { hl: true, cells: ['**Revenue from operations**', `**${n0(f26.revenueFy25)}**`, `**${n0(f26.revenue)}**`, `**${yoy([f26.revenue, f26.revenueFy25])}**`] },
    ], source: 'Annual report FY26, note 28 (p.163)' } },
    { exhibit: { type: 'table', title: 'Operating margin by line, before overheads (% of revenue)', head: ['', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Homes', ...[3, 2, 1, 0].map(i => `${n1(MG.res[i])}%`), `${n1(q1.resMarginPct)}%`], ['Rental', ...[3, 2, 1, 0].map(i => `${n1(MG.rent[i])}%`), `${n1(q1.rentMarginPct)}%`], ['Hotel', ...[3, 2, 1, 0].map(i => `${n1(MG.hotel[i])}%`), `${n1(q1.hotelMarginPct)}%`],
      { hl: true, cells: ['**All lines**', ...[3, 2, 1, 0].map(i => `**${n1(MG.total[i])}%**`), `**${n1(q1.adjOperatingMarginPct)}%**`] },
      ['Reported EBITDA margin (after overheads)', ...[3, 2, 1, 0].map(i => `${n1(A.ebitda[b - i] / A.sales[b - i] * 100)}%`), `${n1(q1.ebitdaMarginPct)}%`],
    ], source: 'Company results presentations (Q4FY24, Q4FY26, Q1FY27): "adjusted operating margin", which excludes indirect expenses and overheads; Screener.in for reported EBITDA' } },
    { p: `**Homes earn over 50% before overheads; rent earns over 90%.** Both are unusually high. The homes margin reflects land bought long ago and luxury prices; it moves with the mix of projects booked in a period (59% in FY25, 54% in FY26, 51% in Q1FY27). Management says project margins range from 43-44% to about 65%. Overheads not charged to any line were ₹${n0(f26.overheads)} cr in FY26, which is why reported EBITDA of ₹${n0(f26.ebitda)} cr (${n1(f26.ebitda / f26.revenue * 100)}%) is lower than the ₹${n0(f26.adjOperatingMargin)} cr the company shows by line.` },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Operating margin', ...last('opm').map(v => `${v}%`)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results' } },
    { p: `**Q1FY27 (June 2026): profit up ${n0(q1.patYoYPct)}% on a weak base, bookings down ${n0(-q1.bookingsYoYPct)}%.** Revenue was ₹${n0(q1.revenue)} cr (+${n1(q1.revenueYoYPct)}%) and net profit ₹${n0(q1.pat)} cr. Both were below each of the three quarters before. Homes revenue of ₹${n0(q1.revSplit.projects)} cr was low because finished flats are booked as revenue only when the buyer pays in full and takes possession; a payment a few days after the quarter end moves to the next quarter. Bookings were ₹${n0(q1.bookings)} cr with no large launch. The quarter's real news came after it closed: Three Sixty North in Gurugram took ₹${n0(C.ncr.bookingsCr)} cr of bookings, more than all of FY26.` },
    { pair: [
      { type: 'column', title: 'Bookings and collections by quarter, before the Gurugram launch', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Bookings', values: SQ.map(x => Math.round(x.bookings)), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => Math.round(x.collections)), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q4FY26, Q1FY27); Prabhudas Lilladher (21-Jul-2026) for Q1-Q3 FY26' },
      { type: 'column', title: 'Return on equity is steady at 14-16%', unit: 'Return on equity (%)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'RoE', values: [...[3, 2, 1, 0].map(i => roeAt(b - i)), ...F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates (FY27E onwards). Net profit ÷ average net worth' },
    ] },
    { callout: `**So what:** this is a very profitable builder whose reported revenue lags what it sells by years. FY26 profit says little about FY28; the ₹${n0(C.ncr.bookingsCr)} cr sold in Gurugram in July 2026 will reach the accounts only as those towers are built. Returns on equity of about 15% are good, not exceptional, because a large part of equity sits in land and half-built towers that earn nothing yet.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: almost no net debt, but ₹${n0(CF.upcomingProjects + CF.capex)} cr went out on land and buildings in one quarter`,
  blocks: [
    { p: `At 30 June 2026 Oberoi had borrowings of ₹${n0(B1.borrowings)} cr and cash, bank balances and mutual funds of ₹${n0(cashJun)} cr: net debt of ₹${n0(ndJun)} cr, ${n2(q1.netDebtToEquity)} times equity of ₹${n0(B1.equity)} cr. Three months earlier it had net cash of ₹${n0(-ndMar)} cr. Its debt is rated ${C.management.creditRating.split(',')[0]}. Rent of about ₹${n0(X.rentEbitdaNow)} cr a year alone covers interest about five times.` },
    { exhibit: { type: 'table', title: 'Where the cash went in Q1FY27, as the company presents it (₹ crore)', head: ['', 'Q1FY27'], rows: [
      ['Collections from homes, rent, hotel and other', n0(CF.collections)], ['Operating expenses', `−${n0(CF.opex)}`], { hl: true, cells: ['**Net surplus from operations**', `**${n0(CF.netSurplus)}**`] },
      ['Paid for upcoming development projects (land and approvals)', `−${n0(CF.upcomingProjects)}`], ['Capital spending and investment properties', `−${n0(CF.capex)}`], ['Repayment of borrowings', `−${n0(CF.borrowingsChange)}`], ['Finance cost (net), tax and dividend', `−${n0(CF.financeTaxDividend)}`],
      { hl: true, cells: ['**Net deficit for the quarter**', `**(${n0(-CF.netDeficit)})**`] },
    ], source: 'Q1FY27 results presentation (p.4). This format is new from Q1FY27; the company gave no comparable prior-period figures. About ₹200 cr of the amount for upcoming projects was for the NCR project (Q1FY27 call)' } },
    { p: `**The business throws off cash; management is spending it on the next decade.** Operations produced ₹${n0(CF.netSurplus)} cr in the quarter. ₹${n0(CF.upcomingProjects)} cr went to projects not yet launched and ₹${n0(CF.capex)} cr to rental and hotel buildings. Capital commitments not yet provided for were ₹${n0(f26.capitalCommitments)} cr at March 2026, against ₹${n0(f26.capitalCommitmentsFy25)} cr a year earlier; the annual report does not say what they are for. Audited cash flow from operations was ₹${n0(f26.cfo)} cr in FY26 (₹${n0(f26.cfoFy25)} cr in FY25) against net profit of ₹${n0(f26.pat)} cr, after land payments that accounting treats as operating.` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-26', 'Jun-26'], rows: [
      ['Inventories (land, work in progress, finished homes)', n0(f26.inventories), n0(B1.inventories)], ['Fixed assets: rental buildings, hotel, work in progress', '6,452', n0(B1.fixedAssets)], ['Cash, bank balances and mutual funds', n0(cashMar), n0(cashJun)], ['Other current assets', '3,173', n0(B1.otherCurrent)],
      { hl: true, cells: ['**Total assets**', '**25,328**', `**${n0(B1.totalAssets)}**`] }, ['Borrowings', n0(B1.borrowingsMar26), n0(B1.borrowings)], ['Other current liabilities (includes amounts billed to buyers ahead of revenue)', '2,796', n0(B1.otherCurrentLiab)], { hl: true, cells: ['**Total equity**', `**${n0(B1.equityMar26)}**`, `**${n0(B1.equity)}**`] },
    ], source: 'Q1FY27 results presentation (pp.3-6)' } },
    { p: `**What book value holds.** Inventories are ₹${n0(B1.inventories)} cr: ₹${n0(f26.wip)} cr of land and work in progress and ₹${n0(f26.finishedGoods)} cr of finished homes at March 2026, all at cost. Rental buildings and the hotel are also at cost less depreciation, though they earn about ₹${n0(X.rentEbitdaNow + X.hotelEbitdaNow)} cr a year. Book value therefore understates what the company owns, which is why the stock trades at ${n2(X.pbTrail)} times March 2026 book and why we value it against its own price-to-book history.` },
    { callout: `**Our view: the balance sheet is a strength.** Debt is small, the rating is AA+, and rent covers interest several times. The question is not safety but use: ₹${n0(f26.capitalCommitments)} cr is committed to capital projects that will take years to earn, and the cash from Gurugram will be needed for it.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./OBEROIRLTY.statements'));

if (require.main === module) {
  const B = require('./OBEROIRLTY.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'OBEROIRLTY', listing: 'NSE: OBEROIRLTY · BSE: 533273', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
