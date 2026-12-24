// Authoring source for the SOBHA initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis). Basis: consolidated.
// Method note: top of SOBHA.ctx.js (and DLF.ctx.js). Part A (this file): reported financials. Part B: SOBHA.research.js (part2-6).
// Usage: node tools/authoring/SOBHA.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/SOBHA.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'SOBHA', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('SOBHA: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./SOBHA.ctx');
const { fs, path, RD, C, SG, A, Q, n0, n1, n2, SH, mcap } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, O = C.fy26ops, PJ = C.projects, G = C.guidance, RI = C.rights, SA = SG.annual, SQ = SG.quarterly;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), q1op = q1.ebitdaCompany - q1.otherIncome, q1rev = q1.revRealEstate + q1.revCm;
const cf = [O, q1], cfRow = (name, k, sign = 1) => [name, ...cf.map(c => (c[k] == null ? '–' : n0(sign * c[k])))], rest = c => c.collectionsTotal - c.projectOutflow - c.jdPartnerPayments - c.overheads - c.salesMarketing - c.netOpCf;
const needQ = (G.fy27PreSales - q1.preSales) / 3, sa5 = SA.filter(x => x.preSales && A.labels.includes(x.fy));

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: ₹${n0(O.preSales)} cr of homes sold in FY26, ₹${n0(f26.revenue)} cr booked as revenue and ₹${n0(f26.pat)} cr of profit`,
  blocks: [
    { p: `Sobha sold homes worth ₹${n0(O.preSales)} cr in FY26 and reported revenue of ₹${n0(f26.revenue)} cr. Both numbers are right. Sobha books the sale of a home only when the home is finished and handed over, three to four years after the buyer signs. So the revenue of FY26 is mostly homes sold in FY22 and FY23, when Sobha was selling ₹3,900-5,200 cr a year at lower prices. At 30 June 2026, ₹${n0(q1.unrecognisedRevenue)} cr of homes already sold had not yet been booked as revenue. That is almost four times FY26 revenue.` },
    { pair: [
      { type: 'column', title: 'Homes sold have run ahead of revenue booked', unit: '₹ crore', x: sa5.map(x => x.fy), series: [{ name: 'Homes sold (pre-sales)', values: sa5.map(x => Math.round(x.preSales)), fmt: 'num' }, { name: 'Revenue booked (all businesses)', values: sa5.map(x => Math.round(A.sales[A.labels.indexOf(x.fy)])), fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in (consolidated). FY23 pre-sales from press coverage of the company\'s update' },
      { type: 'column', title: 'Q1FY27 was a record for sales; cash collected was flat', unit: '₹ crore', x: SQ.map(x => x.q), series: [{ name: 'Homes sold', values: SQ.map(x => Math.round(x.preSales)), fmt: 'num' }, { name: 'Total cash collected', values: SQ.map(x => Math.round(x.collections)), fmt: 'num' }], labels: 'all', source: 'Company presentations, Q1FY26 to Q1FY27. Q1FY27 included two large launches (Hoskote in Bengaluru and Sector 63A in Gurugram)' },
    ] },
    { exhibit: { type: 'table', title: 'Profit and loss as the company reports it (₹ crore)', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Revenue from operations', n0(f25.revenue), n0(f26.revenue), n0(q1rev)], ['  of which real estate (homes handed over)', n0(f25.revRealEstate), n0(f26.revRealEstate), n0(q1.revRealEstate)], ['  of which contracts and manufacturing', n0(f25.revCmExternal), n0(f26.revCmExternal), n0(q1.revCm)],
      { hl: true, cells: ['**Operating profit before other income**', `**${n0(f25.opProfit)}**`, `**${n0(f26.opProfit)}**`, `**${n0(q1op)}**`] }, ['  as % of revenue', n1(f25.opProfit / f25.revenue * 100) + '%', n1(f26.opProfit / f26.revenue * 100) + '%', n1(q1op / q1rev * 100) + '%'],
      ['Other income', n0(f25.otherIncome), n0(f26.otherIncome), n0(q1.otherIncome)], ['Finance costs', n0(-f25.finance), n0(-f26.finance), n0(-q1.finance)], ['Depreciation', n0(-f25.dep), n0(-f26.dep), n0(-q1.dep)],
      ['Profit before tax', n0(f25.pbt), n0(f26.pbt), n0(q1.pbt)], ['Tax', n0(-f25.tax), n0(-f26.tax), n0(-q1.tax)], { hl: true, cells: ['**Net profit**', `**${n0(f25.pat)}**`, `**${n0(f26.pat)}**`, `**${n0(q1.pat)}**`] }, ['EPS (₹)', n2(f25.eps), n2(f26.eps), n2(q1.pat / SH)],
    ], source: 'FY26 annual report (audited); Q1FY27 results, 20-Jul-2026. The company\'s own "EBITDA" (₹503 cr in FY26, ₹130 cr in Q1FY27) includes other income; the operating profit shown here does not. FY25 EPS is on the average number of shares in the year; our appendix tables show ₹8.9, on year-end shares (Screener). Q1FY27 EPS is not annualised' } },
    { h: 'Three things this table shows' },
    { bullets: [
      `**The margin is thin.** Operating profit was ${n1(f26.opProfit / f26.revenue * 100)}% of revenue in FY26 and ${n1(f25.opProfit / f25.revenue * 100)}% in FY25. In FY21 it was ${n0(A.ebitdaMargin[A.labels.indexOf('FY21')])}%. Management's explanation is that the homes handed over in these years were sold at older, lower prices and built at today's costs. Selling costs and overheads for today's much larger sales are also charged as they are spent: ₹${n0(O.overheads + O.salesMarketing)} cr in FY26 on the company's cash table. Management says this will reverse (see Margins).`,
      `**Other income is ${n0(f26.otherIncome / f26.pbt * 100)}% of profit before tax.** Other income was ₹${n0(f26.otherIncome)} cr in FY26, of which ₹${n0(f26.oi.bankDeposits)} cr was interest on bank deposits and ₹${n0(f26.oi.refundableDeposits)} cr interest on deposits paid to landowners. The deposits are partly the ₹${n0(RI.amount)} cr rights-issue money. As that cash is spent on land, this income will fall.`,
      `**Net profit is ${n1(f26.pat / mcap * 100)}% of market value.** ₹${n0(f26.pat)} cr of FY26 profit against a market value of ₹${n0(mcap)} cr is a price-to-earnings ratio of ${n0(mcap / f26.pat)}. Nobody values Sobha on that number, and neither do we; but it shows how much of the price rests on profit that has not been reported yet.`,
    ] },
    { exhibit: { type: 'table', title: 'Last five quarters (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Other income', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit**', ...last('pat').map(v => `**${n0(v)}**`)] },
      ['Homes sold in the quarter', ...SQ.map(x => n0(x.preSales))], ['Total cash collected', ...SQ.map(x => n0(x.collections))], ['Net operating cash flow (company table)', ...SQ.map(x => n0(x.netOpCf))],
    ], source: 'Screener.in consolidated quarterly results; company presentations' } },
    { p: `**Q1FY27 (June 2026): record sales, ordinary profit.** Homes sold were ₹${n0(q1.preSales)} cr, ${n0((q1.preSales / q1.preSalesQ1fy26 - 1) * 100)}% above a year earlier and the highest for any quarter, because two large projects were launched. Real-estate revenue rose ${n0((q1.revRealEstate / q1.revReQ1fy26 - 1) * 100)}% to ₹${n0(q1.revRealEstate)} cr and net profit was ₹${n0(q1.pat)} cr (₹${n1(q1.patQ1fy26)} cr a year earlier). The margin on the company's definition was ${q1.ebitdaCompanyPct}%. The managing director said labour shortages in April and May held back construction milestones: ${G.wording.labour}. Management kept its target of at least ${G.fy27PreSalesGrowthPct}% growth in home sales for FY27, which is ₹${n0(G.fy27PreSales)} cr; that needs about ₹${n0(Math.round(needQ / 50) * 50)} cr a quarter for the rest of the year, a little more than the ₹${n0((O.preSales) / 4)} cr a quarter of FY26.` },
    { callout: `**So what:** reported profit tells you about homes sold years ago at old prices. It should rise for several years as the ₹${n0(q1.unrecognisedRevenue)} cr backlog is handed over; our forecasts show that. How fast depends on the margin in that backlog, which is the question this report spends most time on.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Cash and balance sheet', kicker: 'Balance sheet', title: `Cash and balance sheet: net cash of ₹${n0(q1.netCash)} cr after the rights issue, now being spent on land`,
  blocks: [
    { p: `Four years ago Sobha owed ₹${n0(SA.find(x => x.fy === 'FY22').netDebt)} cr net of cash. At 30 June 2026 it held ₹${n0(q1.cash)} cr of cash against ₹${n0(q1.grossDebt)} cr of borrowings: net cash of ₹${n0(q1.netCash)} cr. Two things did that. The homes business produced cash every year, and in 2024 shareholders put in ₹${n0(RI.amount)} cr through a rights issue. The company is now spending on land faster than operations bring cash in, and management expects net debt to be about zero by March 2027.` },
    { pair: [
      { type: 'column', title: 'From ₹2,337 cr of net debt to net cash', unit: 'Net debt, ₹ crore (negative = net cash)', x: [...SA.filter(x => x.netDebt != null).map(x => 'Mar-' + x.fy.slice(2)), 'Jun-26'], series: [{ name: 'Net debt', values: [...SA.filter(x => x.netDebt != null).map(x => Math.round(x.netDebt)), -q1.netCash], fmt: 'num' }], labels: 'all', source: 'Company presentations. The fall in FY25 includes ₹1,999 cr from the rights issue' },
      { type: 'column', title: 'Cash from operations has doubled in four years', unit: 'Net operating cash flow, ₹ crore (company definition, before land)', x: SA.filter(x => x.netOpCf).map(x => x.fy), series: [{ name: 'Net operating cash flow', values: SA.filter(x => x.netOpCf).map(x => Math.round(x.netOpCf)), fmt: 'num' }], labels: 'all', source: 'Company presentations. FY23 and FY24 were not extracted' },
    ] },
    { exhibit: { type: 'table', title: 'Where the cash came from and went (₹ crore, company presentation)', head: ['', 'FY26', 'Q1FY27'], rows: [
      cfRow('Cash collected (homes, contracts and manufacturing)', 'collectionsTotal'), cfRow('Construction and project costs', 'projectOutflow', -1), cfRow('Paid to landowners under joint development', 'jdPartnerPayments', -1), cfRow('Overheads', 'overheads', -1), cfRow('Selling and marketing', 'salesMarketing', -1),
      ['Taxes, costs of contracts and manufacturing, other', ...cf.map(c => n0(-rest(c)))], { hl: true, cells: ['**Net operating cash flow**', ...cf.map(c => `**${n0(c.netOpCf)}**`)] },
      cfRow('Land', 'land', -1), cfRow('Capital spending', 'capex', -1), cfRow('Interest and finance costs', 'financeOutflow', -1), cfRow('Dividend', 'dividend', -1), { hl: true, cells: ['**Net cash flow**', ...cf.map(c => `**${n0(c.netCashFlow)}**`)] },
    ], source: 'Q4FY26 and Q1FY27 presentations. Not the audited cash-flow statement. The "taxes, contracts and other" line is the remainder after the lines the company shows separately. "–": none in the quarter' } },
    { p: `**Operations fund the land; nothing is left over.** In FY26 operations brought in ₹${n0(O.netOpCf)} cr and land took ₹${n0(O.land)} cr. In Q1FY27 land (₹${n0(q1.land)} cr) took more than operations produced (₹${n0(q1.netOpCf)} cr). For FY27 management expects net operating cash flow of about ₹${n0(G.netOpCf)} cr and land spending of ₹${G.landSpend} cr, and the board has approved up to ₹${n0(G.ncdApproved)} cr of debentures to pay for land. Sobha is a growing developer that needs new land every year: free cash to shareholders is small (a ₹${f26.dps} dividend, ₹${n0(f26.dividendTotal)} cr).` },
    { exhibit: { type: 'table', title: 'What the projects should release (₹ crore, Sobha\'s share, management estimates at 30 June 2026)', head: ['', 'Completed', 'Ongoing, released for sale', 'Ongoing, not yet released', 'Total'], rows: [
      ...[['Still to collect on homes sold', 'receivables', 1], ['Value of unsold homes', 'unsoldValue', 1], ['Cost still to be spent', 'balanceCost', -1]].map(([t, k, s]) => [t, ...[PJ.completed, PJ.ongoingReleased, PJ.ongoingUnreleased, PJ.total].map(p => n0(s * p[k]))]),
      { hl: true, cells: ['**Cash still to come (before overheads and tax)**', ...[PJ.completed, PJ.ongoingReleased, PJ.ongoingUnreleased, PJ.total].map(p => `**${n0(p.marginal)}**`)] }, ['Unsold area (million sq ft)', ...[PJ.completed, PJ.ongoingReleased, PJ.ongoingUnreleased, PJ.total].map(p => n2(p.unsoldMsf))],
    ], source: `Q1FY27 presentation, p.16. Net of payments to joint-development partners. A further ₹${n0(PJ.forthcoming.marginal)} cr is expected from ${PJ.forthcoming.projects} forthcoming projects (${n1(PJ.forthcoming.msf)} million sq ft), making ₹${n0(PJ.totalMarginal)} cr in all` } },
    { p: `**This table is the heart of the company's value.** On management's numbers, projects already under way should leave ₹${n0(PJ.total.marginal)} cr once built and sold, and the forthcoming projects another ₹${n0(PJ.forthcoming.marginal)} cr: ₹${n0(PJ.totalMarginal / SH)} a share together, before overheads, selling costs, tax and the wait. It depends on collecting ₹${n0(PJ.total.receivables)} cr from buyers, selling ₹${n0(PJ.total.unsoldValue)} cr of unsold homes at today's prices, and building for the ₹${n0(PJ.total.balanceCost)} cr budgeted. We take it into our asset value after overheads, tax and a discount for time (see Valuation).` },
    { exhibit: { type: 'table', title: 'Consolidated balance sheet in brief (₹ crore, 31 March)', head: ['', '2025', '2026', 'What it is'], wide: [3], rows: [
      ['Inventories', n0(f25.inventories), n0(f26.inventories), 'Land and homes under construction, at cost'], ['Other current liabilities', n0(f25.otherCurrentLiabilities), n0(f26.otherCurrentLiabilities), 'Mostly money paid by buyers for homes not yet handed over'],
      ['Advances paid for land', '–', n0(f26.landAdvances), `Paid to sellers and intermediaries for land not yet registered; ₹${n0(f26.landAdvanceProvision)} cr provided as doubtful`], ['Deposits with landowners', '–', n0(f26.jdaDepositsCurrent), 'Refundable deposits under joint-development agreements (current part)'],
      ['Borrowings', n0(f25.borrowings), n0(f26.borrowings), `₹${n0(f26.borrowingsCurrent)} cr of it due within a year. Cash and bank balances: ₹${n0(f26.cashAndBank)} cr`],
      { hl: true, cells: ['**Shareholders\' equity**', `**${n0(f25.equity)}**`, `**${n0(f26.equity)}**`, `₹${n0(f26.equity / SH)} a share. No outside partners in subsidiaries`] },
    ], source: 'FY26 annual report, consolidated balance sheet. "–": not extracted for the earlier year' } },
    { callout: `**Our view: the balance sheet is the strongest it has been.** ${C.ratings.note.split('.')[0]}. Borrowings cost ${n2(q1.costOfDebtPct)}% a year. The weak spot is not debt but the ₹${n0(f26.landAdvances + f26.jdaDepositsCurrent)} cr paid out for land the company does not yet own outright; the auditor lists the land advances as a key audit matter (see Earnings quality).` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./SOBHA.statements'));

if (require.main === module) {
  const B = require('./SOBHA.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'SOBHA', listing: 'NSE: SOBHA · BSE: 532784', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
