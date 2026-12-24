// Authoring source for the Brigade Enterprises initiating-coverage report (as of 30-Sep-2026, Q1FY27 basis).
// Basis: consolidated. Part A (this file): chapters on reported financials. Part B: BRIGADE.research.js, merging part2-6.
// Usage: node tools/authoring/BRIGADE.js
// The initiation text is frozen at 30-Sep-2026. Once the model rolls to a results-update date, the update
// is written by tools/authoring/BRIGADE.update-Q2FY27.js instead, and initiation.json is left as published.
if (require.main === module && JSON.parse(require('fs').readFileSync(require('path').join(__dirname, '..', '..', 'data', 'raw', 'BRIGADE', 'research', 'assumptions.json'), 'utf8')).asOf !== '2026-09-30') { console.log('BRIGADE: model is past the initiation as-of; initiation.json left unchanged (frozen text).'); process.exit(0); }
const X = require('./BRIGADE.ctx');
const { fs, path, RD, C, SG, A, F, Q, n0, n1, n2, pc1, price, b } = X;
const f26 = C.fy26, q1 = C.q1fy27, CF = C.mgmtCashFlow, SA = SG.annual, L = q1.launched;
const last = (k, n = 5) => Q[k].slice(-n), ql = Q.labels.slice(-5), qe = Q.pat.length - 1;
const roe = j => Math.round(A.pat[j] / ((A.netWorth[j] + A.netWorth[j - 1]) / 2) * 1000) / 10;

const financials = {
  id: 'trajectory', nav: 'Reported results', kicker: 'Financials', title: `Reported results: profit for owners went from a loss in FY21 to ₹${n0(A.pat[b])} cr, then slipped in FY26`,
  blocks: [
    { p: `Brigade lost ₹${n0(Math.abs(A.pat[b - 5]))} cr for its owners in FY21, the Covid year, when hotels and malls were shut. Five years later it earned ₹${n0(A.pat[b])} cr on revenue of ₹${n0(A.sales[b])} cr. But FY26 profit was ${n0(Math.abs((A.pat[b] / A.pat[b - 1] - 1) * 100))}% lower than FY25 even though revenue rose ${n0((A.sales[b] / A.sales[b - 1] - 1) * 100)}%. Two things explain it: the homes handed over in FY26 had been sold three to four years earlier at lower prices, and outside shareholders now take a share of profit.` },
    { pair: [
      { type: 'column', title: 'Revenue has almost tripled since FY21', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Revenue', values: A.sales.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Profit for owners: a loss in FY21, a peak in FY25', unit: '₹ crore', x: A.labels.slice(-6), series: [{ name: 'Net profit for owners', values: A.pat.slice(-6), fmt: 'num' }], labels: 'all', source: 'Screener.in ("profit for EPS": after minority interests)' },
    ] },
    { h: 'Three businesses with very different margins' },
    { exhibit: { type: 'table', title: 'Segment revenue and EBITDA (₹ crore)', head: ['', ...SA.map(x => x.fy)], rows: [
      ['Real estate revenue', ...SA.map(x => n0(x.reRev))], ['Real estate EBITDA', ...SA.map(x => n0(x.reEbitda))], ['margin', ...SA.map(x => `${n1(x.reMargin)}%`)],
      ['Leasing revenue', ...SA.map(x => n0(x.leaseRev))], ['Leasing EBITDA', ...SA.map(x => n0(x.leaseEbitda))], ['margin', ...SA.map(x => `${n1(x.leaseMargin)}%`)],
      ['Hospitality revenue', ...SA.map(x => n0(x.hospRev))], ['Hospitality EBITDA', ...SA.map(x => n0(x.hospEbitda))], ['margin', ...SA.map(x => `${n1(x.hospMargin)}%`)],
      ['Corporate costs not allocated', ...SA.map(x => `−${n0(x.unallocated)}`)],
      { hl: true, cells: ['**Operating profit before other income**', ...SA.map(x => `**${n0(x.reEbitda + x.leaseEbitda + x.hospEbitda - x.unallocated)}**`)] },
    ], source: 'Annual reports FY24 and FY26, segment notes. Segment EBITDA = segment profit plus segment depreciation. Totals differ from Screener by ₹6-8 cr a year (rounding and classification)' } },
    { p: `**Rent earns most of the profit.** In FY26 leasing was ${n0(SA[3].leaseRev / SA[3].revenue * 100)}% of revenue but ₹${n0(SA[3].leaseEbitda)} cr of EBITDA, more than homes (₹${n0(SA[3].reEbitda)} cr) and hotels (₹${n0(SA[3].hospEbitda)} cr) together. The homes business earned only ${n1(SA[3].reMargin)}% on revenue in FY26, down from ${n1(SA[2].reMargin)}%. Corporate costs that the company does not allocate have nearly doubled in three years, to ₹${n0(SA[3].unallocated)} cr.` },
    { p: `**Which profit measure to use.** Management's presentations quote "EBITDA" of ₹${n0(f26.ebitdaMgmt)} cr for FY26 (28% of revenue). That figure includes other income of ₹${n0(f26.otherIncome)} cr, mostly interest on deposits. Operating profit before other income was ₹${n0(A.ebitda[b])} cr (${n1(A.ebitda[b] / A.sales[b] * 100)}%). We use the second. Net profit was ₹${n0(f26.pat)} cr before minorities and ₹${n0(f26.patOwners)} cr for Brigade's owners; every profit and per-share figure in this report is the owners' figure, on the share count after the June 2026 bonus.` },
    { exhibit: { type: 'table', title: 'Last five quarters as filed (₹ crore)', head: ['', ...ql], rows: [
      ['Revenue', ...last('sales').map(n0)], ['Operating profit before other income', ...last('ebitda').map(n0)], ['Operating margin', ...last('opm').map(v => `${v}%`)], ['Other income (incl. exceptional items)', ...last('otherIncome').map(n0)], ['Interest', ...last('interest').map(n0)], { hl: true, cells: ['**Net profit for owners**', ...last('pat').map(v => `**${n0(v)}**`)] },
    ], source: 'Screener.in consolidated quarterly results; net profit is after minority interests' } },
    { p: `**Q1FY27 (June 2026): less revenue, more profit.** Revenue fell ${n0(Math.abs((Q.sales[qe] / Q.sales[qe - 4] - 1) * 100))}% to ₹${n0(Q.sales[qe])} cr because few projects were handed over. Operating profit still rose to ₹${n0(Q.ebitda[qe])} cr, a margin of ${Q.opm[qe]}%, because the homes that were handed over carried better prices: the real-estate margin on management's basis was 21% against 12% a year earlier. Profit for owners was ₹${n0(q1.patOwners)} cr (+${n0((q1.patOwners / q1.patOwnersQ1Fy26 - 1) * 100)}%), of which ₹${n1(q1.exceptionalAfterTax)} cr was a one-time accounting gain when Bain Capital invested in a subsidiary. Without it the rise was about ${n0(((q1.patOwners - q1.exceptionalAfterTax) / q1.patOwnersQ1Fy26 - 1) * 100)}%.` },
    { pair: [
      { type: 'column', title: 'Homes sold: a weak first quarter after a strong fourth', unit: 'Pre-sales (₹ crore)', x: SG.quarterly.map(x => x.q), series: [{ name: 'Pre-sales', values: SG.quarterly.map(x => x.preSales), fmt: 'num' }], labels: 'all', source: 'Company presentations (Q2FY26 derived from the FY26 total)' },
      { type: 'column', title: 'Return on equity fell when new shares were sold', unit: 'Return on equity (%)', x: [...A.labels.slice(-4), ...F.years], series: [{ name: 'RoE', values: [...[3, 2, 1, 0].map(i => roe(b - i)), ...F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM estimates (FY27E onwards). Profit for owners ÷ average net worth' },
    ] },
    { callout: `**So what:** this is a business earning about ${n0(roe(b))}% on its owners' money, below the 13-15% it earned in FY24-FY25. The fall is partly arithmetic (₹1,500 cr of new equity in 2024 and a ₹584 cr gain added to book in 2025) and partly weak homes margins. The case for the stock rests on margins recovering as better-priced projects complete, and on rent growing.` },
  ],
};

const balance = {
  id: 'balance', nav: 'Cash and debt', kicker: 'Balance sheet', title: `Cash and debt: net debt of ₹${n0(q1.netDebt)} cr is a quarter of equity, and almost all of it sits against rented buildings`,
  blocks: [
    { p: `At 30 June 2026 Brigade had gross debt of ₹${n0(q1.grossDebt)} cr and cash and deposits of ₹${n0(q1.cash)} cr. Net debt was ₹${n0(q1.netDebt)} cr, ${n2(q1.netDebtToEquity)} times equity; after the share that belongs to partners in jointly owned companies, Brigade's own net debt was ₹${n0(q1.belNetDebt)} cr. ${q1.lrdSharePct}% of the gross debt is borrowed against rent from leased offices and malls. The average cost is ${q1.costOfDebtPct}% and the company is rated ${C.snapshot.rating}.` },
    { exhibit: { type: 'table', title: 'Capital by business at 30 June 2026 (₹ crore)', head: ['Business', 'Equity', 'Debt', 'Debt ÷ equity'], rows: [
      ...[['Real estate', q1.capital.re], ['Leasing', q1.capital.lease], ['Hospitality', q1.capital.hosp]].map(([t, v]) => [t, n0(v[0]), n0(v[1]), `${n2(v[1] / v[0])}x`]),
      { hl: true, cells: ['**Total (before cash of ₹' + n0(q1.cash) + ' cr)**', `**${n0(q1.capital.re[0] + q1.capital.lease[0] + q1.capital.hosp[0])}**`, `**${n0(q1.grossDebt)}**`, `**${n2(q1.netDebtToEquity)}x net**`] },
    ], source: 'Q1FY27 presentation (pp.22-23). Equity here includes minority interests' } },
    { exhibit: { type: 'table', title: 'Where the cash went, as management presents it (₹ crore)', head: ['', ...CF.years], rows: [
      ['Collections from customers, tenants and guests', ...CF.collections.map(n0)], ['Construction cost', ...CF.construction.map(n0)], ['Payments to landowners', ...CF.landownerPayments.map(n0)], ['Staff, administration, sales and marketing', ...CF.overheads.map(n0)], ['Taxes and duties', ...CF.statutory.map(n0)],
      { hl: true, cells: ['**Operating cash flow (company format)**', ...CF.operatingCashFlow.map(v => `**${n0(v)}**`)] }, ['Building rental and hotel assets', ...CF.capexProjects.map(n0)], ['Land, joint developments and joint ventures', ...CF.landAndJv.map(n0)], ['Finance costs paid', ...CF.financeCosts.map(n0)], ['Equity raised (share sale, hotel IPO, options)', ...CF.equityRaised.map(n0)],
    ], source: 'Q4FY26 presentation (p.20); Q1FY27 presentation (p.21). Small "other payments" are inside the operating total' } },
    { p: `**Cash from operations fell while land buying doubled.** Collections grew only 3% in FY26, construction spending grew 26%, and operating cash flow on the company's format fell from ₹${n0(CF.operatingCashFlow[0])} cr to ₹${n0(CF.operatingCashFlow[1])} cr. In the same year ₹${n0(-CF.landAndJv[1])} cr went into land and joint developments, twice the FY25 figure. The audited cash flow from operations, which counts land as an operating cost, was −₹${n0(-f26.cfoAudited)} cr (Screener). The gap was filled by the ₹760 cr hotel IPO and by ₹800 cr of net new borrowing. Net debt rose from ₹961 cr to ₹2,278 cr in the year.` },
    { exhibit: { type: 'table', title: 'What the launched housing projects still have to deliver (₹ crore, 30 June 2026)', head: ['', 'Amount'], rows: [
      ['Sale value of launched projects (Brigade\'s share)', n0(L.saleValue)], ['of which already sold', n0(L.sold)], ['Still to collect on homes sold', n0(L.toCollect)], ['Unsold stock at estimated prices', n0(L.unsold)], ['Cost still to be spent to finish', `−${n0(L.costToGo)}`], ['Project borrowings', `−${n0(L.projectDebt)}`],
      { hl: true, cells: ['**Net cash the projects should release**', `**${n0(L.netCashFlow)}**`] },
    ], source: 'Q1FY27 presentation (p.12). Before selling costs, overheads and tax. Includes ₹650 cr of unsold stock at Morgan Heights, Chennai, whose environmental clearance was revoked' } },
    { p: `**Book value is mostly inventory, and customers fund most of it.** Inventories were ₹${n0(f26.inventories)} cr at March 2026 against owners' equity of ₹${n0(f26.ownersEquity)} cr. Customers had paid ₹${n0(f26.contractLiabilities)} cr in advance for homes not yet handed over, and signed contracts worth ₹${n0(f26.remainingPerformanceObligation)} cr were still to be booked as revenue. Rental buildings under construction were ₹${n0(f26.investmentPropertyUnderDev)} cr, up from ₹${n0(f26.investmentPropertyUnderDevFy25)} cr.` },
    { callout: `**Our view: the balance sheet is sound, but it is about to be used.** About ₹${n0(q1.leasing.ucBalance)} cr is still to be spent on ${q1.leasing.ucMsf} mn sq ft of rental buildings, ₹${n0(q1.landBank.payable)} cr is owed for land, and operating cash flow has fallen. Management says debt will stay "well under" one times equity. We expect net debt to rise for three years before the new buildings earn rent.` },
  ],
};

module.exports = { financials, balance, RD };
Object.assign(module.exports, require('./BRIGADE.statements'));

if (require.main === module) {
  const B = require('./BRIGADE.research'), { ownershipBase, statements } = module.exports;
  const report = { symbol: 'BRIGADE', listing: 'NSE: BRIGADE · BSE: 532929', date: '30 September 2026', rating: B.rating, analysts: 'GAM Research — Realty', cover: B.cover, sections: B.sections({ financials, balance, ownershipBase, statements }), statementNotes: B.statementNotes };
  fs.writeFileSync(path.join(RD, 'initiation.json'), JSON.stringify(report, null, 1));
  console.log(`wrote initiation.json: ${report.sections.length} sections, ${B.rating}`);
}
