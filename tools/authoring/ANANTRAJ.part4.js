// ANANTRAJ report, part B-4: homes and land (what the township is worth), rent, competitive position, earnings quality.
const X = require('./ANANTRAJ.ctx');
const { C, SG, A, b, N, n0, n1, n2, fx, SH, price, MOSL, MP, SENS_NAV } = X;
const R = C.resi, RT = C.rent, f26 = C.fy26, f25 = C.fy25, f24 = C.fy24, B26 = f26.bs, RP = C.relatedParties, NB = N.now.by, B = N.BASE, ps = v => n0(v / SH), q1 = C.q1fy27;
const homes = NB.owed.v + NB.gh1.v + NB.pipe.v + NB.land.v, sens = t => SENS_NAV.find(s => s.name.includes(t)), sum = a => a.reduce((s, v) => s + v, 0), pat3 = A.pat.slice(-3), cfo3 = A.cfo.slice(-3);
const taxGap = f26.pbt * 0.2517 - f26.currentTax - f26.deferredTax;

const land = {
  id: 'land', nav: 'Homes and land', kicker: 'Deep-dive', title: `Homes and land: we count ₹${ps(homes)} a share for the township, most of it for homes not yet launched`,
  blocks: [
    { p: `The homes business is one township. To value it we cannot use the tables other developers publish (sales, collections, cash still to come by project), because Anant Raj does not publish them. We build the value from the audited balance sheet and from the sales values the company has given for its named projects. There are four layers, from the most certain to the least.` },
    { exhibit: { type: 'table', title: 'The township in four layers (₹ crore)', head: ['Layer', 'What we start from', 'What we take off', 'When', 'Value today', '₹ / share'], wide: [1, 2], rows: [
      ['**1. Owed by buyers for work already booked**', `Unbilled revenue ₹${n0(B26.unbilledRevenue)} cr + receivables ₹${n0(B26.tradeReceivables)} cr − customer advances ₹${n0(B26.customerAdvances)} cr = ₹${n0(NB.owed.gross)} cr`, 'Nothing: profit and tax on it are already booked', 'Two years', `**${n0(NB.owed.v)}**`, ps(NB.owed.v)],
      ['**2. The Estate Residences, the part still to build**', `Half of the ₹${n0(R.gh1.gdv)} cr sales value (our assumption): ₹${n0(NB.gh1.rev)} cr`, `Cost to finish ₹${n0(NB.gh1.cost)} cr, overheads ₹${n0(NB.gh1.oh)} cr, tax ₹${n0(NB.gh1.tax)} cr`, 'Two years', `**${n0(NB.gh1.v)}**`, ps(NB.gh1.v)],
      ['**3. Projects launched or ready to launch**', `Estate Apartments 1 and 2, The Estate One, Group Housing 3: sales value ₹${n0(NB.pipe.gdv)} cr`, `Construction ₹${n0(NB.pipe.cost)} cr (${n1(N.costRatio * 100)}%), selling and overheads ₹${n0(NB.pipe.oh)} cr (${B.ohNew}%), tax ₹${n0(NB.pipe.tax)} cr; plus ₹${n0(R.aashray2.gdv * 0.1)} cr for Aashray 2`, 'Six years', `**${n0(NB.pipe.v)}**`, ps(NB.pipe.v)],
      ['**4. The rest of the township**', `${n1(NB.land.msf)} million sq ft with no project name, at ₹${n0(B.landPx)} a sq ft: ₹${n0(NB.land.gdv)} cr`, `Same costs and tax: ₹${n0(NB.land.net)} cr after them`, `Years ${NB.land.TL[0] + 1}-${NB.land.TL[1]}, at ${B.pace} million sq ft a year`, `**${n0(NB.land.v)}**`, ps(NB.land.v)],
      { hl: true, cells: ['**Township in all**', '', '', '', `**${n0(homes)}**`, `**${ps(homes)}**`] },
    ], source: `FY26 annual report; Q1FY27 presentation; Q2FY26 call; GAM Research. Discount rate ${B.r}%. Values are at 30-Sep-2026. Land is owned, so no land cost is taken off; its book cost is not deducted for tax either, which makes the tax a little too high` } },
    { bullets: [
      `**Layer 1 is the firmest and the largest single piece of what exists today**: ₹${ps(NB.owed.v)} a share. It is firm only if buyers pay. The company has not said how much of it is overdue (see Earnings quality).`,
      `**Layer 3 depends on projects that had no published sales at 30 September 2026.** The Estate One was cleared for launch in August 2026 at a price about a quarter above the 2024 tower. We take the company's sales values as given.`,
      `**Layer 4 is the biggest judgement in our asset value**: ₹${ps(NB.land.v)} a share for land that has a licence position we cannot check, no launch dates and no prices. We assume it is developed at ${B.pace} million sq ft a year at the 2024 price. Faster development (1.5 million sq ft a year) adds ₹${n0(sens('1.5 million').t - SENS_NAV[0].t)} a share; nil value takes off ₹${n0(SENS_NAV[0].t - sens('township at nil').t)}.`,
    ] },
    { h: 'What we leave out' },
    { exhibit: { type: 'table', title: 'Not in our base case', head: ['Asset', 'What is known', 'What it could add'], wide: [1], rows: [
      ['**Land in and around Delhi**', `About ${n0(R.delhiLandAcres)} acres in six places: ${R.delhiLand.map(x => `${x[0]} (${n1(x[1])})`).join(', ')}. The company calls it fully paid freehold land. No approvals, plan or valuation published; Crisil calls it "unutilised land bank"`, `At ₹10 cr an acre (an illustration, not an estimate): ₹${n0(sens('Delhi land').t - SENS_NAV[0].t)} a share`],
      ['**Birla Navya joint venture**', `${fx(R.navya.note)}: ₹${n0(R.navya.cashFlowToAnantRaj)} cr. How much has already come in is not disclosed`, `If half is still to come: ₹${n0(sens('Navya').t - SENS_NAV[0].t)} a share`],
      ['**A premium for future land**', `Motilal Oswal adds 25% to its value of the homes business; Emkay added 75%`, `25% on our four layers: ₹${n0(sens('25% premium').t - SENS_NAV[0].t)} a share`],
    ], source: 'Q1FY27 presentation; Crisil (23-Sep-2025); broker notes as dated; GAM Research' } },
    { callout: `**How we compare.** Motilal Oswal values the homes business at ₹${MP.residential} a share including its 25% premium, or about ₹${n0(MP.residential / 1.25)} before it. Our four layers come to ₹${ps(homes)}. So on homes we are close to the broker before the premium. The difference between us and the street is not in the township.` },
  ],
};

const rent = {
  id: 'rent', nav: 'Rental assets', kicker: 'Deep-dive', title: `Rental assets: about ₹${n0(RT.currentRent)} cr a year now, worth ₹${ps(NB.rentOp.v + NB.rentNew.v)} a share with the extensions under way`,
  blocks: [
    { p: `Anant Raj owns ${n2(RT.leasableMsf)} million sq ft of offices, hotels and shops in Delhi and Gurugram. Motilal Oswal puts the rent at about ₹${n0(RT.currentRent)} cr a year. Management's aim is ${fx(RT.mgmtTarget).replace(' (mosl)', '')}, from extensions to two properties it already owns and a new office tower.` },
    { exhibit: { type: 'table', title: 'Rent: what exists and what is planned (₹ crore a year)', head: ['Asset', 'Rent', 'Status', 'In our value?'], wide: [2], rows: [
      ['**Buildings earning rent today**', n0(RT.currentRent), 'Broker figure; the annual report does not show rent as a separate line', `Yes: ${B.rentMargin}% of rent ÷ ${B.cap}% = ₹${n0(NB.rentOp.v)} cr`],
      ['**Anant Raj Center 1 extension**', n0(RT.addCenter1), 'Approval for the extra floor area received; construction under way', 'Yes'], ['**Ashok Tower**', n1(N.ashokRent), `${n2(RT.ashokTowerMsf)} million sq ft at ₹${RT.ashokTowerRentPerSfMonth} a sq ft a month; completion ${RT.ashokTowerCompletion}`, `Yes: with Center 1, ₹${n0(NB.rentNew.gross)} cr of value today, less ₹${n0(NB.rentNew.capex)} cr to build = ₹${n0(NB.rentNew.v)} cr`],
      ['**Anant Raj Center 2 extension**', n0(RT.addCenter2), 'Increase in permitted floor area (ratio from 0.15 to 1.75) awaiting approval', `No. Counting it would add ₹${n0(sens('Center 2').t - SENS_NAV[0].t)} a share`],
    ], source: `Q1FY27 presentation, pp.12 and 20-21; Motilal Oswal (11-Aug-2026); GAM Research. Cap rates ${B.cap}% for buildings earning rent (Motilal Oswal uses 8.0%) and ${B.capNew}% for those being built; build cost ₹${n0(B.buildCost)} a sq ft is our assumption` } },
    { p: `**A caution on the rent figure.** The FY26 annual report shows ₹${n0(f26.dcRentServices)} cr of revenue from "data centre, infrastructure, rental and other services", and the presentations give ₹${n0(f26.dc.revenue)} cr for data centres alone. That leaves about ₹${n0(f26.dcRentServices - f26.dc.revenue)} cr for rent and other services, far below ₹${n0(RT.currentRent)} cr. Some rent may be booked in other lines or in entities that are not consolidated; we could not reconcile the two. We use the broker's figure and flag it. The whole of this chapter is ₹${ps(NB.rentOp.v + NB.rentNew.v)} of our ₹${n0(X.navPs)} asset value, so the answer does not turn on it.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Competitive position', title: 'Competitive position: cheap land and cheap buildings are real advantages; neither is a moat that lasts beyond the land',
  blocks: [
    { p: 'Anant Raj\'s advantage in both its businesses is the same: it already owns the hard-to-get input. In homes that is licensed land in Gurugram bought long ago. In data centres it is large buildings with power connections that would take a new entrant years to put up. The question is what happens when that input is used up.' },
    { exhibit: { type: 'table', title: 'Competitive scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Land cost', `About ${R.estateAcres} acres in Sector 63A owned outright. At The Estate Residences construction is ${n0(N.costRatio * 100)}% of the sales value and there is no land to buy. A developer buying land in Gurugram today cannot match that`, 'GREEN'],
      ['Pricing and brand', `One tower project sold out at launch (₹${n0(R.gh1.gdv)} cr, February 2024). No sales figures since. The next project is priced about a quarter higher; whether it sells at that price was not known at 30 September 2026`, 'AMBER'],
      ['Diversification', 'One township in one sector of one city. Larger rivals sell in many cities and can move capital to where demand is', 'RED'],
      ['Data centres: cost of capacity', `Shells and land already owned: build cost about ₹${C.dc.coloCapexCrPerMw} cr a MW for colocation (management). Buildings for about ${C.dc.buildingsReadyMw} MW exist`, 'GREEN'],
      ['Data centres: customers and scale', `${C.dc.operationalMw} MW against ${n0(X.D.industry.dataCentres.cwH1_2026Mw)} MW in the top seven cities; about 75% of colocation is government. The rivals are global operators and large Indian groups with far cheaper capital`, 'AMBER'],
      ['Record of delivery', `${n2(R.completedMsf)} million sq ft completed over the company's life. In data centres capacity has been declared operational faster than it has been handed over (see Data centres)`, 'AMBER'],
      ['Returns', `Return on equity ${n1(A.roe[b])}% in FY26 and never above that in the last twelve years, in a boom for Gurugram homes. A business with a durable advantage usually earns more`, 'AMBER'],
    ], source: 'Company presentations and Q2FY26 call; Cushman & Wakefield (H1 2026); Screener.in; GAM Research' } },
    { callout: `**Verdict: AMBER.** The land is a genuine advantage and will last for the ${n2(R.ongoingPlannedMsf)} million sq ft the township still has to sell. It is an asset being run down, not a capability that renews itself: the company has not shown it can buy new land and earn a good return on it. In data centres the owned buildings give a head start on cost for the first 150 MW or so. After that the company competes on capital and customers, where it is small.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: ₹${n0(sum(pat3))} cr of profit in three years, minus ₹${n0(-sum(cfo3))} cr of cash from operations`,
  blocks: [
    { p: 'We value this company on book value, and book value is built from reported profit. So the quality of that profit matters more here than in most reports. Five things stand out. None is evidence of wrongdoing, and the auditor\'s opinion is not modified. Together they are the reason our accounting flag is amber.' },
    { exhibit: { type: 'table', title: 'Earnings-quality checks', head: ['Check', 'What we found', 'Score'], wide: [1], rows: [
      ['Profit against cash', `Net profit FY24-FY26: ₹${pat3.map(n0).join(' cr, ₹')} cr. Cash flow from operations: ₹${cfo3.map(n0).join(' cr, ₹')} cr`, 'RED'],
      ['Revenue recognition', `Revenue on homes is booked over time, as construction proceeds. Unbilled revenue rose from ₹${n0(f24.unbilledRevenue)} cr (March 2024) to ₹${n0(B26.unbilledRevenue)} cr (March 2026); ₹${n0(B26.unbilledNonCurrent)} cr of it is classed as non-current. Customer advances fell from ₹${n0(f24.customerAdvances)} cr to ₹${n0(B26.customerAdvances)} cr`, 'AMBER'],
      ['Disclosure of sales and collections', `None. The company publishes no bookings, collections or net cash by quarter. Crisil's figures (FY25 sales about ₹${n0(R.crisil.fy25Sales)} cr; FY26 collections expected ₹${n0(R.crisil.fy26CollectionsLow)}-${n0(R.crisil.fy26CollectionsHigh)} cr) are well below reported revenue of ₹${n0(f25.revenue)} cr and ₹${n0(f26.revenue)} cr`, 'RED'],
      ['Tax', `${n1((f26.currentTax + f26.deferredTax) / f26.pbt * 100)}% of profit before tax in FY26 against a standard 25.17%; not explained in the annual report. At the standard rate FY26 profit would have been about ₹${n0(taxGap)} cr (${n0(taxGap / f26.patOwners * 100)}%) lower. Q1FY27: ${n1(q1.taxRatePct)}%`, 'AMBER'],
      ['Interest', `₹${n1(f26.finance)} cr charged to profit on borrowings of ₹${n0(B26.borrowings)} cr. Interest on money spent on projects under construction is added to their cost and reaches profit later, through cost of sales`, 'AMBER'],
      ['Other income', `₹${n1(f26.oi.interestRelatedParties)} cr of the ₹${n1(f26.otherIncome)} cr is interest from related parties. Small against profit`, 'AMBER'],
      ['Share count', `Up ${n1((SH / C.sharesHistory.FY23 - 1) * 100)}% since March 2023 through four issues. EPS as reported uses the average number of shares (₹${n2(f26.epsReported)}); on year-end shares it is ₹${n2(A.eps[b])}`, 'GREEN'],
      ['Audit', `${fx(C.governance.auditor)}. Opinion not modified. A small firm for a company worth ₹${n0(price * SH / 100) * 100} cr; parts of the group are audited by other firms, on whose reports the auditor relies`, 'AMBER'],
    ], source: 'FY25 and FY26 annual reports; Screener.in cash-flow statement; Crisil (23-Sep-2025); Q1FY27 presentation; Motilal Oswal (11-Aug-2026) for the Q1FY27 tax rate' } },
    { p: `**The benign reading and the other one.** The benign reading is that luxury buyers pay most of the price near handover, that construction on a sold-out tower has run ahead of the payment plan, and that the cash arrives when The Estate Residences is handed over from ${R.gh1.completion}. By November 2025 buyers of that project had paid ₹${n0(R.gh1.collectedNov25)} cr of ₹${n0(R.gh1.gdv)} cr (${n0(R.gh1.collectedNov25 / R.gh1.gdv * 100)}%), which fits. The other reading is that some of the unbilled revenue relates to plots and floors where buyers are paying late, as Crisil noted for FY25, and that revenue has been booked faster than buyers are willing to pay. We cannot tell which from the published accounts, because unbilled revenue is not broken down by project.` },
    { callout: `**What would settle it.** A year in which cash flow from operations is close to profit, or a quarterly table of bookings and collections like those other developers publish. If FY27 collections reach the ₹${n0(R.moslFy27.collections[0])} cr Motilal Oswal expects, this flag turns green. Until then we treat ₹${ps(NB.owed.gross)} a share of the ₹${n0(A.bvps[b])} book value as money to be collected, not money in hand.` },
  ],
};
module.exports = { land, rent, moat, quality };
