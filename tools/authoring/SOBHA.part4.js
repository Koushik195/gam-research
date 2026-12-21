// SOBHA report, part B-4: land and launch pipeline, competitive advantage, earnings quality.
const X = require('./SOBHA.ctx');
const { C, D, N, A, n0, n1, n2, fx, SH, b, BROKER_LAND } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, O = C.fy26ops, PJ = C.projects, G = C.guidance, P = C.profile, GV = C.governance, RI = C.rights, NB = N.now.by, FO = PJ.forthcoming, SUB = PJ.subsequent, M26 = PJ.mar26;
const ps = v => n0(v / SH), landAcres = PJ.landByRegionAcres.reduce((s, r) => s + r[1], 0);

const land = {
  id: 'land', nav: 'Land and launch pipeline', kicker: 'Pipeline', title: `Land and pipeline: ${n1(FO.msf)} million sq ft to launch in six to eight quarters, ${n1(SUB.msf)} million after that, and ${n0(PJ.otherLandAcres)} acres with no dated plan`,
  blocks: [
    { p: `A developer is worth what it has sold, what it can launch, and the land behind that. Sobha gives all three in each quarterly presentation. We set them out in the order of how sure they are.` },
    { exhibit: { type: 'table', title: 'What Sobha has to sell (30 June 2026)', head: ['Layer', 'Size', 'What management says it is worth', 'How sure'], wide: [2, 3], rows: [
      ['**Homes sold, not yet handed over**', `₹${n0(q1.unrecognisedRevenue)} cr of revenue to be booked`, `₹${n0(PJ.total.receivables)} cr still to be collected from buyers`, 'Contracted. Depends on building on time and on budget'],
      ['**Unsold homes in projects under way**', `${n1(PJ.total.unsoldMsf)} million sq ft, of which ${n1(PJ.ongoingUnreleased.unsoldMsf)} million not yet released`, `₹${n0(PJ.total.unsoldValue)} cr at current prices`, 'Approved and being built. Depends on demand'],
      ['**Forthcoming projects**', `${FO.projects} projects, ${n1(FO.msf)} million sq ft on ${FO.acres} acres; Sobha's share ${n1(FO.sobhaSharePct)}%`, `Sale value ₹${n0(FO.gdv)} cr; cash to come ₹${n0(FO.marginal)} cr`, 'Planned for the next six to eight quarters. Depends on approvals'],
      ['**Subsequent projects**', `${n1(SUB.msf)} million sq ft on ${SUB.acres} acres; Sobha's share ${n1(SUB.sobhaSharePct)}%`, 'No value given', 'Land identified; no launch date'],
      ['**Other land**', `${n0(PJ.otherLandAcres)} acres, owned, under joint development or leased`, 'No value given', fx(PJ.otherLandNote.replace('(q1ppt p.18)', '(Q1FY27 presentation, p.18)'))],
    ], source: 'Q1FY27 presentation, pp.15-18. Values are Sobha\'s share' } },
    { pair: [
      { type: 'hbar', title: 'Forthcoming projects: half the area is in Bengaluru', unit: 'Million sq ft to be launched', x: PJ.forthcomingByCity.map(c => `${c[0]} (${c[1]})`), series: [{ name: 'Million sq ft', values: PJ.forthcomingByCity.map(c => c[2]), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation. Number of projects in brackets' },
      { type: 'hbar', title: `Land for forthcoming and subsequent projects: ${n0(landAcres)} acres`, unit: 'Acres', x: PJ.landByRegionAcres.map(c => c[0]), series: [{ name: 'Acres', values: PJ.landByRegionAcres.map(c => c[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, p.17' },
    ] },
    { exhibit: { type: 'table', title: 'Launched in Q1FY27', head: ['Project', 'Million sq ft', 'Sale value (₹ cr)', 'Note'], wide: [3], rows: q1.launches.map(l => [l[0], n2(l[1]), n0(l[2]), fx(l[3])]), source: 'Q1FY27 presentation and earnings call' } },
    { h: 'Three things to notice' },
    { bullets: [
      `**The numbers move when a project moves.** At 31 March 2026 the forthcoming projects were expected to bring in ₹${n0(M26.marginalForthcoming)} cr and those under way ₹${n0(M26.marginalCompletedOngoing)} cr. Three months later the figures were ₹${n0(FO.marginal)} cr and ₹${n0(PJ.total.marginal)} cr. The Hoskote project, on land Sobha owns, had moved from one column to the other, and the projects added to the forthcoming list are mostly joint developments with a lower share for Sobha. The total rose from ₹${n0(M26.marginalForthcoming + M26.marginalCompletedOngoing)} cr to ₹${n0(PJ.totalMarginal)} cr.`,
      `**Hoskote is a large bet on one location.** SOBHA OneWorld is ${n2(q1.launches[0][1])} million sq ft with a sale value of about ₹${n0(q1.launches[0][2])} cr, close to a full year of Sobha's sales, at Hoskote, on the eastern edge of Bengaluru. ${fx(q1.launches[0][3])}.`,
      `**The other ${n0(PJ.otherLandAcres)} acres are the hardest part to value.** The company gives no location split, book value or plan for them. Emkay and Motilal Oswal each put ₹2,000 cr on the land (₹${BROKER_LAND} a share). We value it as plotted development sold over ${NB.land.yrs} years starting ${N.BASE.landStart} years from now, at the price of Sobha's own plot launch this quarter (₹${n0(NB.land.px)} a sq ft): ₹${n0(NB.land.v)} cr, or ₹${ps(NB.land.v)} a share, about ₹${n0(NB.land.perAcre * 100)} lakh an acre. At nil, our asset value falls by that amount (see Valuation).`,
    ] },
    { callout: `**Our view:** Sobha has enough approved and planned projects for about five years of sales at the FY27 target rate (₹${n0(PJ.inventoryVisibilityGdv)} cr of unsold and forthcoming sale value against a target of ₹${n0(G.fy27PreSales)} cr). The pipeline is real but it leans more on joint development than the past did, so each rupee of sales will bring less to Sobha.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a name for build quality that lets Sobha charge more, with fixed costs and two-city dependence as the price',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand and build quality', `Average selling price ₹${n0(q1.realisation)} a sq ft in Q1FY27, up from ₹${n0(q1.realisationQ1fy26)} a year earlier; ${q1.priceBandsPct.above5cr}% of sales above ₹5 crore a home. ${n0(P.deliveredMsf)} million sq ft delivered since ${P.founded}`, 'GREEN'],
      ['Own construction and factories', `${C.structure.technicians} technicians and factories on ${P.factoriesAcres} acres. Gives control of quality and timing. It also means fixed costs: employee cost was ₹${n0(f26.employeeCost)} cr in FY26 (${n1(f26.employeeCost / f26.revenue * 100)}% of revenue), and a labour shortage in April-May 2026 delayed billing`, 'AMBER'],
      ['Landowners\' trust', `Sobha's share of forthcoming projects is ${n1(FO.sobhaSharePct)}%: landowners take the rest in return for land, so Sobha pays a deposit and not the full price. ${FO.projects} projects are lined up`, 'GREEN'],
      ['Balance sheet', `Net cash of ₹${n0(q1.netCash)} cr; rated ${C.ratings.icra} by ICRA and India Ratings; borrowing cost ${n2(q1.costOfDebtPct)}%. This came partly from the ₹${n0(RI.amount)} cr rights issue, not only from operations`, 'GREEN'],
      ['Scale', `₹${n0(O.preSales)} cr of sales in FY26: about a quarter of Prestige's. Mid-sized; cannot spread overheads as the largest developers can`, 'AMBER'],
      ['Spread of markets', `${n0(q1.regions[0][2] + q1.regions[1][2])}% of Q1FY27 sales from Bengaluru and the Delhi region. Tamil Nadu, Hyderabad, GIFT City, Pune and Mumbai were ${n1(q1.regions[3][2] + q1.regions[4][2])}% together`, 'RED'],
      ['Returns', `Return on equity ${n1(A.roe[b])}% in FY26 and below 8% in every year since FY21. The advantage has not yet shown up in profit`, 'RED'],
    ], source: 'Company presentations; FY26 annual report; Screener.in; GAM Research' } },
    { p: `**The advantage is real on the selling side.** Buyers pay more for a Sobha home, and landowners bring it land. Both are worth something a new entrant cannot buy quickly. **It is unproven on the profit side.** Doing your own construction is a choice about quality, not a way to make more money: the reported margin has fallen in each of the past five years. If the margin in the backlog is what management says it is, that will change over FY27-FY29. Until it does, we score the position as AMBER.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative on revenue, but ₹1,805 cr is out with land sellers and landowners, and FY26 profit leaned on other income and a tax credit',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'What we found', 'Score'], wide: [1], rows: [
      ['Revenue recognition', 'Homes are booked at handover, the most cautious method. Profit cannot be pulled forward by estimating progress', 'GREEN'],
      ['Cash against profit', `Audited cash from operations was ₹${n0(f26.cfo)} cr in FY26, after ₹${n0(f26.taxPaid)} cr of tax paid, against net profit of ₹${n0(f26.pat)} cr. Cash runs ahead of profit because buyers pay before revenue is booked`, 'GREEN'],
      ['Other income', `₹${n0(f26.otherIncome)} cr in FY26, ${n0(f26.otherIncome / f26.pbt * 100)}% of profit before tax: bank interest ₹${n0(f26.oi.bankDeposits)} cr, interest on deposits with landowners ₹${n0(f26.oi.refundableDeposits)} cr, unwinding of discounts ₹${n0(f26.oi.unwinding)} cr. The company counts it in its "EBITDA"`, 'AMBER'],
      ['Tax', `The FY26 charge of ₹${n0(f26.tax)} cr is current tax of ₹${n0(f26.currentTax)} cr less a deferred tax credit of ₹${n0(f26.deferredTaxCredit)} cr. Sobha pays tax as it bills buyers and books the profit later, so a deferred tax asset builds up (₹${n0(f26.deferredTaxAsset)} cr). It reverses as homes are handed over; it is real only if those profits arrive`, 'AMBER'],
      ['Advances for land', fx(GV.landAdvancesNote), 'AMBER'],
      ['Deposits with landowners', `₹${n0(f26.jdaDepositsCurrent)} cr of refundable deposits under joint-development agreements (current part). Recovered from the landowner's share as the project sells`, 'AMBER'],
      ['Contingent liabilities', `₹${n0(GV.contingent.total)} cr disclosed: ₹${n0(GV.contingent.pmla)} cr for land attached under the money-laundering law, ₹${n0(GV.contingent.indirectTax)} cr of indirect tax and ₹${n0(GV.contingent.incomeTax)} cr of income tax. No provision. A further claim of ₹296 cr on a subsidiary is in arbitration (see Governance)`, 'AMBER'],
      ['Auditor', `${P.auditor}. Opinion not modified. An emphasis-of-matter paragraph on the income-tax search of March 2023; land advances are a key audit matter`, 'GREEN'],
    ], source: 'FY26 annual report: consolidated statements, notes 25, 35 and 38, audit report' } },
    { p: `**The profit is understated by the method and flattered by two items.** Handover accounting holds back the profit on ₹${n0(q1.unrecognisedRevenue)} cr of homes already sold. Against that, without the deferred tax credit FY26 net profit would have been about ₹${n0(f26.pbt - f26.currentTax)} cr, and without interest on the rights-issue cash lower again. Neither is improper. Both mean FY26 EPS of ₹${n2(f26.eps)} is a soft number.` },
    { p: `**The item to watch is land money.** Advances for land (₹${n0(f26.landAdvances)} cr) and deposits with landowners (₹${n0(f26.jdaDepositsCurrent)} cr) come to ₹${n0(f26.landAdvances + f26.jdaDepositsCurrent)} cr, ${n0((f26.landAdvances + f26.jdaDepositsCurrent) / f26.equity * 100)}% of shareholders' equity. This is how land is assembled in India, and Sobha has written off little so far (₹12.5 cr in FY25). But the land provisionally attached under the money-laundering law (see Governance) is held by a company that buys land with Sobha's advances. **We score accounting AMBER.**` },
  ],
};
module.exports = { land, moat, quality };
