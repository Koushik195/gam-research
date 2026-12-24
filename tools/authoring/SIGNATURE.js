// Authoring source for the Signatureglobal initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Part A (this file): chapters on reported financials. Part B: SIGNATURE.research.js, merging part2-6.
// Usage: node tools/authoring/SIGNATURE.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SIGNATURE.update-Q2FY27.js instead, and initiation.json is left as published.
if (JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'SIGNATURE', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SIGNATURE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./SIGNATURE.ctx');
const { fs, path, RD, C, D, SG, M, n0, n1, n2, SH, price, F, A, N } = X;
const Q = M.quarterly, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, SQ = SG.quarterly, H = D.evHistory, DB = C.debt;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5);
const YRS = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'];

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: 'Reported results: ₹8,250 cr of homes sold, ₹2,596 cr booked, and a profit that is mostly one land deal',
  blocks: [
    { p: `In FY26 Signature sold homes worth ₹${n0(f26.preSales)} cr and collected ₹${n0(f26.collections)} cr from buyers. It reported revenue of ₹${n0(f26.revenue)} cr and a net profit of ₹${n0(f26.pat)} cr. Neither reported number describes the business. Under Indian accounting rules the company books a sale only when the home is finished and handed over, so FY26 revenue came mostly from homes sold around FY22-FY23, when the average price was ₹4,700-7,900 a sq ft. And ₹${n0(f26.exceptional)} cr of the pre-tax profit was a one-off gain on selling half of a land-owning subsidiary to RMZ. Without it, profit before tax was ₹${n0(f26.pbtBeforeExceptional)} cr.` },
    { pair: [
      { type: 'column', title: 'Homes sold and revenue booked are three to four years apart', unit: '₹ crore', x: YRS, series: [{ name: 'Pre-sales', values: YRS.map(y => H.preSales[y]), fmt: 'num' }, { name: 'Revenue booked', values: YRS.map(y => A.sales[A.labels.indexOf(y)]), fmt: 'num' }], labels: 'all', source: 'Company investor presentations; Screener.in' },
      { type: 'column', title: 'Each quarter: sales near ₹2,000 cr, collections near ₹1,000 cr', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => x.preSales), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company investor presentations' },
    ] },
    { h: 'Why reported operating profit is close to zero' },
    { bullets: [
      `**Selling costs come first.** Brokerage (₹${n0(f26.brokerage)} cr in FY26), advertising (₹${n0(f26.advertising)} cr) and salaries are charged in the year they are spent. The revenue from the same homes arrives three to four years later. Employee and other expenses were ₹${n0(f26.employee + f26.otherExp)} cr in FY26 against ₹${n0(f25.employee + f25.otherExp)} cr in FY25: equal to ${n1((f26.employee + f26.otherExp) / f26.preSales * 100)}% of the homes sold in the year, but ${n1((f26.employee + f26.otherExp) / f26.revenue * 100)}% of the revenue booked.`,
      `**Old prices.** Homes handed over in Q1FY27 had been sold at less than ₹${n0(q1.recognisedRealisationBelow)} a sq ft; homes sold in the same quarter went for ₹${n0(q1.realisation)} (Q1FY27 call).`,
      `**Interest sits inside cost.** The company incurred ₹${n0(f26.interestIncurred)} cr of interest in FY26 and added ₹${n0(f26.interestCapitalised)} cr of it to project cost. It reaches the profit and loss account through cost of revenue when homes are handed over. Management's "adjusted" gross profit and EBITDA add this back.`,
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company presents it (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from homes handed over', '2,430', '2,540', '530'], ['Cost of those homes, before capitalised interest', '1,690', '1,790', '400'],
      { hl: true, cells: ['**Adjusted gross profit**', '**750**', '**760**', '**130**'] }, ['Adjusted gross margin', `${f25.adjGrossMarginPct}%`, `${f26.adjGrossMarginPct}%`, `${q1.adjGrossMarginPct}%`], ['Other operating revenue and income', '160', '200', '70'],
      ['Employee costs', '170', '250', '60'], ['Selling, general and administrative costs', '270', '440', '100'], ['Other expenses', '110', '30', '10'],
      { hl: true, cells: ['**Adjusted EBITDA**', `**${n0(f25.adjEbitda)}**`, `**${n0(f26.adjEbitda)}**`, `**${n0(q1.adjEbitda)}**`] }, ['Adjusted EBITDA margin', `${f25.adjEbitdaMarginPct}%`, `${f26.adjEbitdaMarginPct}%`, `${q1.adjEbitdaMarginPct}%`],
      ['Exceptional gain (RMZ joint venture)', '–', n0(f26.exceptional), '–'], { hl: true, cells: ['**Net profit / (loss), as reported**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(q1.pat)}**`] },
    ], source: 'Investor presentations of 13-May-2026 (p.22) and 6-Aug-2026 (p.23), converted from ₹ billion; annual report FY26. "Adjusted" figures add back interest that was capitalised into project cost' } },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income (Q4FY26 includes the ₹1,267 cr gain)', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit / (loss)**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n0(q1.revenue)} cr (−36% on a year earlier), a loss of ₹${n0(-q1.pat)} cr. Pre-sales were ₹${n0(q1.preSales)} cr (${q1.preSalesYoY}%) and collections ₹${n0(q1.collections)} cr (${q1.collectionsYoY}%), the lowest since Q2FY24 (Motilal Oswal). One project was launched: Tonino Lamborghini Residences in Sector 71, with about ₹${n0(q1.tlrGdv)} cr of sales value, of which more than ₹${n0(q1.tlrSalesAbove)} cr was sold. Management kept its FY27 targets: ₹${n0(C.guidance.fy27PreSales)} cr of pre-sales, ₹${n0(C.guidance.fy27Collections)} cr of collections and ₹${n0(C.guidance.fy27Revenue)} cr of revenue. It called the weak collections "a bit of an aberration" caused by building milestones that slipped into the next quarter.` },
    { callout: '**So what:** reported profit says little about this company today, in either direction. The FY26 profit overstates it; the Q1FY27 loss understates it. Watch pre-sales, collections and net debt each quarter. That is also why we, like the brokers, value the company on the homes it sells and not on the profit it books.' },
  ],
};

const ndX = ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'Jun-26'], ndV = [520, 1090, 1160, 880, 200, 390], osV = [470, 690, 910, 1630, 2150];
const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: net debt of ₹${n0(q1.netDebt)} cr, but only because customers and the RMZ deal paid for the land`,
  blocks: [
    { p: `Net debt, as the company defines it, was ₹${n0(q1.netDebt)} cr at 30 June 2026, against ₹${n0(f25.netDebt)} cr in March 2025. The fall came in one step: RMZ paid ₹${n0(f26.rmzProceeds)} cr into the joint venture in March 2026 and that money came back to Signature. The business itself produced ₹${n0(f26.opSurplus - f26.rmzProceeds)} cr of operating cash in FY26 before land, spent ₹${n0(f26.landSpend)} cr on land and ₹390 cr on approvals for new projects, and paid ₹360 cr of interest: about ₹470 cr more than it earned. In Q1FY27 the operating surplus was ₹${n0(q1.opSurplus)} cr, land took ₹${n0(q1.landSpend)} cr and interest ₹${n0(q1.interestPaid)} cr, so net debt rose by ₹190 cr.` },
    { pair: [
      { type: 'column', title: 'Net debt fell sharply in March 2026, when RMZ paid', unit: 'Net debt, company definition (₹ crore)', x: ndX, series: [{ name: 'Net debt', values: ndV, fmt: 'num' }], labels: 'all', source: 'Company investor presentations (₹ billion × 100)' },
      { type: 'column', title: 'Operating cash before land: FY26 includes ₹1,160 cr from RMZ', unit: '₹ crore', x: YRS, series: [{ name: 'Operating cash surplus before land', values: osV, fmt: 'num' }], labels: 'all', source: 'Company investor presentations. Collections less construction, selling and overhead costs and tax; before land, approvals for new projects and interest' },
    ] },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Inventories (land and homes under construction, at cost)', '9,280', n0(f26.inventories)], ['Cash and bank balances', '1,498', n0(f26.cashAndBank)], ['Investment in the RMZ joint venture (at the price RMZ paid)', '–', n0(f26.jvInvestment)], ['Advances, tax assets and other assets', '2,088', '2,351'],
      { hl: true, cells: ['**Total assets**', '**12,866**', '**17,255**'] }, ['Borrowings', '2,366', n0(f26.grossBorrowings)], ['Trade payables (contractors and land owners)', '2,308', n0(f26.tradePayables)], ['Customer advances and other current liabilities', '7,245', n0(f26.customerAdvancesEtc)], ['Other liabilities and provisions', '217', '256'], { hl: true, cells: ['**Equity**', '**730**', `**${n0(f26.netWorth)}**`] },
    ], source: 'Annual report FY26, consolidated balance sheet (p.384), ₹ million ÷ 10. Mar-25 equity includes ₹3 cr of minority interest' } },
    { p: `**Read the balance sheet this way.** Customers have paid about ₹8,400 cr for homes not yet handed over (Screener's split of the ₹${n0(f26.customerAdvancesEtc)} cr of other current liabilities). That money, plus ₹${n0(f26.tradePayables)} cr owed to contractors and land owners and ₹${n0(f26.grossBorrowings)} cr of loans, funds ₹${n0(f26.inventories)} cr of land and construction. Shareholders' equity is small: ₹${n0(f26.netWorth)} cr, of which ₹${n0(f26.jvInvestment - f26.deferredTaxOnJv)} cr (after deferred tax) is the re-valued joint-venture stake. Before that gain, equity was about ₹760 cr against ₹${n0(f26.inventories)} cr of inventory. The model works while homes keep selling and buyers keep paying on schedule.` },
    { p: `**Cash is large but mostly tied.** The company held ₹${n0(DB.liquidityJun26)} cr of cash and bank balances at June 2026; about ₹${n0(DB.reraEscrowJun26)} cr of it sat in RERA and escrow accounts that can be used only for the projects they belong to (CARE Ratings, 22-Sep-2026). Gross debt was about ₹${n0(DB.grossAug26)} cr in August 2026, including ₹${n0(DB.ifcNcd)} cr of ${DB.ifcNcdRatePct}% debentures placed with IFC in October 2025. CARE rates the debt A+ (Stable) and notes that "the overall cost of debt continues to remain elevated".` },
    { callout: `**Our view: comfortable today, with one thing to watch.** Money still due from buyers on homes already sold is about ₹${n0(DB.committedReceivables)} cr (CARE), far more than the debt. But management plans to spend ₹1,500-1,800 cr on land in FY27, more than twice FY26, and says net debt "could go a little bit higher". Collections were ₹${n0(q1.collections)} cr in Q1 against a full-year target of ₹${n0(C.guidance.fy27Collections)} cr. If collections stay weak while land spending rises, debt will climb quickly.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./SIGNATURE.statements'));

if (require.main === module) {
  const B = require('./SIGNATURE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'SIGNATURE', listing: 'NSE: SIGNATURE · BSE: 543990', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
