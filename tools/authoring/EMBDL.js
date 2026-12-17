// Authoring source for the Embassy Developments initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Reverse merger effective 24-Jan-2025: FY25 = 12 months of NAM Estates + 2 months of the old company.
// Part A (this file): chapters on reported financials. Part B: EMBDL.research.js, merging part2-6.
// Usage: node tools/authoring/EMBDL.js
const X = require('./EMBDL.ctx');
const { fs, path, RD, C, D, SG, M, n0, n1, n2, sh, price, R, cur, bookNow, pbNow, goodwill } = X;
const Q = M.quarterly, f26 = C.fy26, q1 = C.q1fy27, SA = SG.annual, SQ = SG.quarterly, a25 = SA[0], a26 = SA[1];
const SRC = 'Company investor updates (Q4FY26, Q1FY27); FY26 annual report; Screener.in (consolidated); GAM Research';
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5);

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: 'Reported results: record sales, a ₹872 cr loss, and why both are true',
  blocks: [
    { p: `In FY26 Embassy sold homes worth ₹${n0(f26.preSales)} cr, more than double the year before. In the same year it reported revenue of ₹${n0(f26.revenue)} cr and a loss of ₹${n0(-f26.pat)} cr. Both numbers are right. Under Indian accounting rules a developer books the sale of a home only when the home is finished and handed over. The homes sold in FY26 will be handed over between FY28 and FY35. The revenue booked in FY26 came from old projects sold years ago.` },
    { pair: [
      { type: 'column', title: 'Homes sold (pre-sales) and revenue booked are years apart', unit: '₹ crore', x: ['FY25', 'FY26', 'FY27 guidance / GAM est.'], series: [{ name: 'Pre-sales (own projects)', values: [a25.preSales, a26.preSales, C.guidance.fy27PreSalesOwn], fmt: 'num' }, { name: 'Revenue booked', values: [Math.round(a25.revenue), Math.round(a26.revenue), Math.round(M.forecast.F.sales[0])], fmt: 'num' }], labels: 'all', source: 'Company investor updates; FY27: management pre-sales target of ₹6,000 cr and our revenue estimate' },
      { type: 'column', title: 'Each quarter: sales jumped with the launches; cash collected rose more slowly', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => x.preSales), fmt: 'num' }, { name: 'Collections', values: SQ.map(x => x.collections), fmt: 'num' }], labels: 'all', source: 'Company investor updates' },
    ] },
    { h: 'Three reasons for the loss' },
    { bullets: [
      `**Timing.** Selling costs, salaries and launch expenses are charged when spent. The revenue from the same homes waits for handover. Employee and other expenses were ₹${n0(f26.employee + f26.otherExp)} cr in FY26 (₹${n0(a25.employee + a25.otherExp)} cr in FY25).`,
      `**Merger accounting.** The Embassy side (NAM Estates) is the buyer in the accounts. The old Indiabulls projects were written up to fair value on the merger date. When those homes are handed over there is little profit left to book: gross profit was ₹${n0(a26.gross)} cr on ₹${n0(a26.revenue)} cr of revenue in FY26, before other income. The cash from those homes is not affected.`,
      `**Interest.** ₹${n0(M.annual.interest[M.annual.interest.length - 1])} cr of interest was charged to profit. Interest on a project under construction is added to its cost; interest on money spent finishing completed projects and on head-office costs is not. Management said most of the borrowing in FY26 went there (Q4FY26 call).`,
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company presents it (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations', n0(a25.revenue), n0(f26.revenue), n0(q1.revenue)], ['Other income', '367', n0(f26.otherIncome), n0(q1.otherIncome)], ['Construction and other project costs (incl. interest added to cost)', n0(a25.construction), n0(f26.constructionCost), n0(q1.constructionCost)],
      { hl: true, cells: ['**Gross profit**', '**944**', `**${n0(f26.grossProfit)}**`, `**${n0(q1.grossProfit)}**`] }, ['Employee costs', n0(a25.employee), n0(f26.employee), n0(q1.employee)], ['Other expenses', n0(a25.otherExp), n0(f26.otherExp), n0(q1.otherExp)],
      { hl: true, cells: ['**EBITDA (company definition, includes other income)**', '**531**', `**${n0(f26.ebitdaCompany)}**`, `**${n0(q1.ebitdaCompany)}**`] }, ['Profit before tax', '27', n0(f26.pbt), n0(q1.pbt)], { hl: true, cells: ['**Net profit / (loss)**', '**194**', `**${n0(f26.pat)}**`, `**${n0(q1.pat)}**`] },
    ], source: 'Investor updates of 21-May-2026 and 10-Aug-2026. FY25 has twelve months of the Embassy side and two months of the old company, and included ₹308 cr of gains on sale of investments (FY26 annual report, other income note)' } },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit / (loss)**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results' } },
    { p: `**Q1FY27 (June 2026).** Revenue ₹${n0(q1.revenue)} cr, loss ₹${n0(-q1.pat)} cr. Pre-sales were ₹${n0(q1.preSales)} cr (₹198 cr a year earlier) and collections ₹${n0(q1.collections)} cr (+${q1.collectionsYoY}%). No project was launched in the quarter; management called this deliberate and kept its FY27 targets: ₹6,000 cr of pre-sales from its own projects, ₹2,000 cr from development-management projects and ₹3,000 cr of collections. Operating cash flow was −₹${n0(-q1.opCashFlow)} cr.` },
    { callout: '**So what:** the profit and loss account will show losses for at least two more years, whatever happens to sales. Watch three other numbers instead: pre-sales, collections and net debt. That is also why we value the company on its projects, not on earnings.' },
  ],
};

const dRows = [['Mar-25', 2273, null, 9327], ...R.map(r => [X.qlab(r.d), r.netDebt, r.shDebt, null])];
const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: ₹${n0(cur.netDebt + cur.shDebt)} cr of net debt at about 14%, and rising`,
  blocks: [
    { p: `This is the weak point. At 30 June 2026 Embassy owed about ₹4,565 cr to lenders and held ₹${n0(q1.cash)} cr of cash: net institutional debt of ₹${n0(q1.netInstDebt)} cr. On top of that it owed ₹${n0(q1.shareholderDebt)} cr to two shareholders: ₹${C.debt.blackstone} cr to Blackstone at ${C.debt.blackstoneRatePct}% and ₹${C.debt.promoter} cr to the Embassy group at about ${C.debt.promoterRatePct}%. Management leaves the shareholder loans out of its debt ratios. We count them: total net debt is ₹${n0(cur.netDebt + cur.shDebt)} cr, or ₹${n0((cur.netDebt + cur.shDebt) / sh)} a share against a share price of ₹${n0(price)}.` },
    { pair: [
      { type: 'stacked', title: 'Net debt has almost doubled since March 2025', unit: '₹ crore', x: dRows.map(r => r[0]), series: [{ name: 'Net institutional debt', values: dRows.map(r => r[1]), fmt: 'num' }, { name: 'Shareholder debt', values: dRows.map(r => r[2] || 0), fmt: 'num' }], labels: 'none', source: 'Company investor updates. Mar-25: net debt ₹2,273 cr as stated then (the gross figure included shareholder debt). Sep-25 and Dec-25 are rounded in the source' },
      { type: 'column', title: 'What the debt costs', unit: 'Interest rate (% a year)', x: ['Average on Embassy debt', 'Promoter loan', 'Blackstone loan'], series: [{ name: 'Rate', values: [C.debt.avgCostPct, C.debt.promoterRatePct, C.debt.blackstoneRatePct], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 call (11-Aug-2026); AGM notice (promoter loan about 16%).' },
    ] },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore)', head: ['', 'Mar-25', 'Mar-26'], rows: [
      ['Inventories and work in progress', '12,051', n0(f26.inventories)], ['Property, plant and equipment; investment property', '3,382', n0(f26.ppeInvProperty)], ['Goodwill', '2,516', n0(f26.goodwill)], ['Cash, bank balances and short-term investments', '484', n0(f26.cash)], ['Receivables and other assets', '2,051', '1,924'],
      { hl: true, cells: ['**Total assets**', '**20,484**', '**21,538**'] }, ['Gross borrowings (including shareholder debt)', '4,540', n0(f26.grossBorrowings)], ['Payables and other liabilities (incl. customer advances ₹2,560 cr)', '6,618', '6,356'], { hl: true, cells: ['**Equity**', '**9,327**', `**${n0(f26.equity)}**`] },
    ], source: 'Investor update of 21-May-2026; FY26 annual report (contract liabilities). Equity here includes small minority interests; Screener shows ₹9,868 cr for shareholders' } },
    { p: `**Book value needs care.** Equity of ₹${n0(bookNow)} cr is ₹${n0(bookNow / sh)} a share; the stock trades at ${n2(pbNow)} times that. But ₹${n0(goodwill)} cr of it (₹${n0(goodwill / sh)} a share) is goodwill from the merger, and the old Indiabulls inventory was written up to fair value at the same time. Book value is therefore closer to a January 2025 valuation than to cost. A price below book is not, by itself, a bargain here.` },
    { exhibit: { type: 'table', title: 'Where the cash went (₹ crore)', head: ['', 'FY26', 'Q1FY27'], rows: [
      ['Opening cash and equivalents', '501', '1,165'], ['Cash from operations', n0(f26.opCashFlow), n0(q1.opCashFlow)], ['Cash from investing', '−23', '58'], ['Cash from financing (new borrowing and warrant money)', '629', n0(q1.finCashFlow)], { hl: true, cells: ['**Closing cash and equivalents**', `**${n0(f26.cash)}**`, `**${n0(q1.cash)}**`] },
    ], source: 'Investor updates (cash-flow abstract). FY26 financing includes ₹1,406 cr received on conversion of warrants (FY26 annual report)' } },
    { p: `**The business does not yet fund itself.** In FY26 customers paid ₹${n0(f26.collections)} cr; construction took ₹${n0(f26.constructionSpend)} cr, and overheads and interest took the rest and more. Operations produced ₹${n0(f26.opCashFlow)} cr only because of earlier collections; in Q1FY27 they used ₹${n0(-q1.opCashFlow)} cr. The gap was filled by ₹1,406 cr of warrant money from the promoters and others in FY26 and by new loans. Management expects collections to reach ₹3,000 cr in FY27 and to pass a turning point around mid-2027, when the big FY26 projects come out of the ground and stage payments start. It plans to refinance the debt around March-April 2027 at a lower rate.` },
    { callout: `**Our view: the balance sheet is workable but not comfortable.** Debt is small against ₹${n0(X.now.gross)} cr of project value (our estimate, after tax) and ₹${n0(f26.equity)} cr of equity. But it costs 14%, the largest project (Citadel) does not complete until FY35, and the promoters have pledged ${D.ownership.pledgedPctOfPromoter}% of their own shares. A slow year for sales would be felt quickly.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./EMBDL.statements'));

if (require.main === module) {
  const B = require('./EMBDL.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'EMBDL', listing: 'NSE: EMBDL · BSE: 532832', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
