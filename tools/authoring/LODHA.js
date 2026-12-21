// Authoring source for the Lodha Developers initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Part A (this file): chapters on reported financials. Part B: LODHA.research.js, merging part2-6.
// Usage: node tools/authoring/LODHA.js
const X = require('./LODHA.ctx');
const { fs, path, RD, C, D, SG, M, A, F, Q, n0, n1, n2, sh, price, b } = X;
const f26 = C.fy26, q1 = C.q1fy27, H = C.history6y, SQ = SG.quarterly, cr = bn => bn * 100, R = f26.revSplit, CF = f26.mgmtCashFlowBn;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5);
const SRC = 'Annual report FY26; Q4FY26 and Q1FY27 investor presentations; Screener.in (consolidated); GAM Research';

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: profit up from ₹48 cr to ₹${n0(A.pat[b])} cr in five years, and a record first quarter helped by land`,
  blocks: [
    { p: `Lodha's profit has grown every year but one since it listed. Net profit was ₹${n0(A.pat[b - 5])} cr in FY21, when the company was carrying ₹${n0(cr(H.netDebtBn[0]))} cr of net debt, and ₹${n0(A.pat[b])} cr in FY26. Revenue rose from ₹${n0(A.sales[b - 5])} cr to ₹${n0(A.sales[b])} cr. The one dip, FY23, came from an exceptional loss of ₹1,058 cr (Screener), not from the homes business.` },
    { pair: [
      { type: 'column', title: 'Revenue has tripled since FY21', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Revenue', values: A.sales.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Net profit: one exceptional year, otherwise a steady climb', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit', values: A.pat.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in. FY21 and FY23 include exceptional losses of ₹456 cr and ₹1,058 cr' },
    ] },
    { h: 'Where FY26 revenue came from' },
    { exhibit: { type: 'table', title: 'Revenue by line (₹ crore)', head: ['', 'FY25', 'FY26', 'Change'], rows: [
      ...[['Homes and offices sold (property development)', R.propertyDevelopment], ['Land and development rights sold', R.landAndDevRights], ['Lease rentals', R.leaseRentals], ['Building materials sold', R.buildingMaterials], ['Other operating revenue', R.otherOperating]].map(([t, v]) => [t, n0(v[1]), n0(v[0]), X.pc1((v[0] / v[1] - 1) * 100)]),
      { hl: true, cells: ['**Revenue from operations**', `**${n0(f26.revenueFy25)}**`, `**${n0(f26.revenue)}**`, `**${X.pc1((f26.revenue / f26.revenueFy25 - 1) * 100)}**`] },
    ], source: 'Annual report FY26, revenue note (p.260)' } },
    { p: `**Homes are 87% of revenue; land is 9% but a much larger share of profit.** Land in the Palava data-centre park sits in the books at a small fraction of today's price, so most of the sale price is profit. Management said the land sold in Q1FY27 (about ₹${n0(q1.landSales.preSalesCr)} cr booked, 85-90% of it recognised as revenue) added about ₹${n0(q1.landSales.patContributionCr)} cr to profit after tax. That is 44% of the quarter's profit from about a fifth of its revenue.` },
    { exhibit: { type: 'table', title: 'FY26 profit and loss on the company\'s lines (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Revenue from operations', n0(f26.revenueFy25), n0(f26.revenue)], ['Cost of projects (includes ₹133 cr of interest in FY26)', '8,250', n0(f26.costOfProjects)], ['Employee costs (after ₹464 cr charged to projects)', '543', n0(f26.employee)], ['Other expenses', '999', n0(f26.otherExpenses)],
      { hl: true, cells: ['**EBITDA as reported**', '**3,988**', `**${n0(f26.revenue - f26.costOfProjects - f26.employee - f26.otherExpenses)}**`] }, ['Other income', '390', n0(f26.otherIncome)], ['Finance costs charged to profit', '550', n0(f26.financeCost)], ['Depreciation', '272', n0(f26.depreciation)],
      ['Profit before tax (after share of joint ventures)', '3,556', n0(f26.pbt)], ['Tax', '789', n0(f26.tax)], { hl: true, cells: ['**Net profit**', '**2,767**', `**${n0(f26.pat)}**`] },
    ], source: 'Annual report FY26, consolidated statement of profit and loss (p.230) and notes 35-39' } },
    { p: `**Three profit measures, and which to trust.** Management quotes "adjusted EBITDA" of ₹${n0(cr(f26.adjEbitdaBn))} cr (${f26.adjEbitdaMarginPct}% of revenue): reported EBITDA plus interest that was added to project cost. It also quotes an "embedded EBITDA margin" of ${f26.embeddedEbitdaMarginPct}% on the homes sold in the year, which is an estimate of future profit. The audited figure is reported EBITDA of ₹${n0(A.ebitda[b])} cr (${n1(A.ebitda[b] / A.sales[b] * 100)}%). From Q1FY27 management has asked investors to judge it on audited profit after tax. We agree, and our forecasts use reported figures.` },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Operating margin', ...last('opm').map(v => `${v}%`)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results' } },
    { p: `**Q1FY27 (June 2026): the best quarter ever, with an asterisk.** Revenue ₹${n0(q1.revenue)} cr (+${q1.revenueYoYPct}%), net profit ₹${n0(Q.pat[Q.pat.length - 1])} cr (more than double). The operating margin jumped to ${Q.opm[Q.opm.length - 1]}% because about half the land sales planned for the whole year closed in this one quarter. Management said so plainly: "Please do not annualize any single quarter, and that includes this one." Home sales were weak: pre-sales of ₹${n0(cr(q1.preSalesBn))} cr rose only ${q1.preSalesYoYPct}%, because launches were held back during the Middle East conflict. Collections were ₹${n0(cr(q1.collectionsBn))} cr (+${q1.collectionsYoYPct}%).` },
    { pair: [
      { type: 'column', title: 'Pre-sales and collections by quarter', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => x.preSales), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company presentations; Emkay Global (28-Jul-2026) for FY26 quarters' },
      { type: 'column', title: 'Returns are improving but are not yet high', unit: 'Return on equity (%)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'RoE', values: [...A.labels.slice(-4).map((_, i) => { const j = b - 3 + i; return Math.round(A.pat[j] / ((A.netWorth[j] + A.netWorth[j - 1]) / 2) * 1000) / 10; }), ...F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates (FY27E onwards). Net profit ÷ average net worth' },
    ] },
    { callout: `**So what:** profit growth is real and broad, but the latest jump leans on land. Homes earn about 16% on equity; land sold at 16 times its 2021 price earns far more. The question for the next three years is how much land Lodha can sell at these prices, and the answer is outside its control: it depends on global demand for data centres.` },
  ],
};

const dY = H.years, B1 = q1.balance;
const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: net debt down from ₹${n0(cr(H.netDebtBn[0]))} cr to ₹${n0(cr(q1.netDebtBn))} cr; the balance sheet is no longer the risk`,
  blocks: [
    { p: `When Lodha listed in April 2021 it owed 3.5 times its equity. At 30 June 2026 net debt was ₹${n0(cr(q1.netDebtBn))} cr, 0.20 times equity of ₹${n0(cr(q1.netWorthBn))} cr, at an average cost of ${q1.avgCostOfDebtPct}%. Management's own ceiling is 0.5 times. The company is rated ${C.snapshot.rating.split(';')[0]}. Debt was cut with share sales and, more importantly, with cash from customers.` },
    { pair: [
      { type: 'column', title: 'Net debt has fallen by two-thirds since listing', unit: 'Net debt (₹ crore)', x: [...dY, 'Jun-26'], series: [{ name: 'Net debt', values: [...H.netDebtBn.map(cr), cr(q1.netDebtBn)], fmt: 'num' }], labels: 'all', source: 'Annual report FY26; Q1FY27 presentation' },
      { type: 'column', title: 'Homes sold and cash collected, by year', unit: '₹ crore', x: dY, series: [{ name: 'Pre-sales', values: H.preSalesBn.map(cr), fmt: 'num' }, { name: 'Collections', values: H.collectionsBn.map(cr), fmt: 'num' }], labels: 'all', source: 'Annual report FY26 (six-year charts)' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash went in FY26 and Q1FY27, as management presents it (₹ crore)', head: ['', 'FY26', 'Q1FY27'], rows: [
      ['Collections from customers and rent', n0(cr(CF.collections)), n0(cr(q1.collectionsBn))], ['Construction spend', `−${n0(cr(CF.construction))}`, '−1,330'], ['Selling, general and administrative costs', `−${n0(cr(CF.sga))}`, '−510'], ['Taxes', `−${n0(cr(CF.taxes))}`, '−150'],
      { hl: true, cells: ['**Operating cash flow (company definition)**', `**${n0(cr(CF.operatingCashFlow))}**`, `**${n0(cr(q1.operatingCashFlowBn))}**`] }, ['Interest paid', `−${n0(cr(CF.interest))}`, '−140'], ['Land and approvals for new projects', `−${n0(cr(CF.growthInvestDevCo))}`, '−1,150'], ['Investment in rental assets', `−${n0(cr(CF.investRentCo))}`, '−150'], ['Dividend', `−${n0(cr(CF.dividend))}`, '0'],
      { hl: true, cells: ['**Fall / (rise) in net debt**', `**(${n0(cr(CF.netDebtIncrease))})**`, '**450**'] },
    ], source: 'Q4FY26 presentation (p.14) and Q1FY27 presentation (p.11). Collections are net of stamp duty and GST in the operating line; rows do not add exactly because of that' } },
    { p: `**Two cash-flow numbers, both true.** Management's "operating cash flow" was ₹${n0(cr(CF.operatingCashFlow))} cr in FY26. The audited cash flow from operations was ₹${n0(f26.cfo)} cr (₹${n0(f26.cfoFy25)} cr in FY25). The gap is land: accounting rules treat land and approval payments for new projects (₹${n0(cr(CF.growthInvestDevCo))} cr) as operating spending, while management treats them as investment. In FY26 Lodha signed projects with ₹${n0(cr(f26.businessDev.gdvBn))} cr of sales value, ${f26.businessDev.vsGuidance} its own plan, and net debt rose by ₹${n0(cr(CF.netDebtIncrease))} cr. Management now says it has enough land for five years and will buy less. If that holds, free cash flow should rise sharply. It is a promise, not yet a record.` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-26', 'Jun-26'], rows: [
      ['Inventories (land and work in progress, finished homes)', n0(f26.inventories), n0(cr(B1.inventoriesBn))], ['Cash and bank balances', '3,940', n0(cr(B1.cashBn))], ['Investments', '1,450', n0(cr(B1.investmentsBn))], ['Receivables including accrued revenue', '3,540', n0(cr(B1.tradeRecBn))],
      { hl: true, cells: ['**Total assets**', '**58,940**', '**59,700**'] }, ['Borrowings', '9,880', n0(cr(B1.borrowingsBn))], ['Other liabilities (mainly advances from customers)', '11,350', n0(cr(B1.otherLiabilitiesBn))], ['Other financial liabilities', '10,320', n0(cr(B1.otherFinLiabBn))], { hl: true, cells: ['**Total equity**', '**23,430**', `**${n0(cr(B1.totalEquityBn))}**`] },
    ], source: 'Q1FY27 presentation (p.21). Net debt of ₹4,930 cr = borrowings less cash, bank balances and liquid investments, as the company computes it' } },
    { p: `**Book value is mostly inventory at cost.** Inventories are ₹${n0(cr(B1.inventoriesBn))} cr against equity of ₹${n0(cr(B1.totalEquityBn))} cr. Land bought long ago sits in that figure at what was paid for it. That is why the stock trades at ${n2(X.pbTrail)} times March 2026 book, and why we value it against its own price-to-book history, not against a "fair" multiple of book.` },
    { callout: `**Our view: the balance sheet is sound.** Net debt is a fifth of equity and about one year of company-defined operating cash flow covers it. The risk has moved from debt to capital allocation: about ₹12,000-13,000 cr is to be spent on rental assets by FY32, mostly data-centre shells that have no tenant yet.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./LODHA.statements'));

if (require.main === module) {
  const B = require('./LODHA.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'LODHA', listing: 'NSE: LODHA · BSE: 543287', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
