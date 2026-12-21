// PRESTIGE report, part B-3: industry, tailwind test, the rental business and hotels.
const X = require('./PRESTIGE.ctx');
const { C, D, SG, N, ASJ, n0, n1, n2, fx, chg, SH, price, PB5, OWNPB } = X;
const q1 = C.q1fy27, O = C.fy26ops, f26 = C.fy26, f25 = C.fy25, AN = C.annuity, G = C.guidance, HD = C.hotelDeal, SA = SG.annual, SQ = SG.quarterly, NB = N.now.by, I = D.industry, A2 = I.anarockQ2_2026, A3 = I.anarockQ3_2026, KF = I.knightFrankH1_2026, SB = ASJ.servicesBuild;
const short = n => n.replace(/ Ltd\.?$| Limited$/, ''), MS = AN.mar26Schedule, capexLeft = AN.officeCapex.ongoingBalance + AN.officeCapex.upcomingBalance + AN.retailCapex.ongoingBalance + AN.retailCapex.upcomingBalance;
const rentFy29 = ASJ.segments[1].growth.reduce((s, g) => s * (1 + g / 100), ASJ.segments[1].base);
const rentNow = AN.officeOperating.rent + AN.retailOperating.rent, exit = i => AN.officeExitRent[i] + AN.retailExitRent[i], ps = v => n0(v / SH);

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing in 2026: fewer homes at higher prices, with Bengaluru and Hyderabad holding up better than the rest',
  blocks: [
    { p: `The housing market cooled in the first half of 2026 and steadied in the September quarter. In the June quarter the top seven cities sold about ${n0(A2.salesUnits)} homes, ${-A2.salesYoY}% fewer than a year before; in the September quarter about ${n0(A3.salesUnits)}, ${A3.salesYoY}% more (Anarock). Prices were ${A3.priceYoY}% higher than a year earlier in both quarters. Prestige's two largest markets did better than the average: Bengaluru sales rose ${A2.bengaluruYoY}% and then ${A3.bengaluruYoY}%, Hyderabad ${A3.hyderabadYoY}% in the September quarter. The Reserve Bank's policy rate has been ${I.repo.rate}% since December 2025, after cuts of 1.25 points during 2025, so home loans are cheaper than two years ago.` },
    { p: `**Supply is the thing to watch.** Developers launched ${A3.launchesYoY}% more homes in the September quarter than a year before, and unsold stock across the seven cities was ${A3.unsoldYoY}% higher. In Bengaluru unsold stock was up ${KF.bengaluruUnsoldYoY}% at June 2026 (Knight Frank). Prestige alone plans to launch about ₹45,000 cr of homes in the rest of FY27. A market where launches grow faster than sales still supports prices for a while; it does not support them for ever.` },
    { pair: [
      { type: 'column', title: 'Prestige\'s own sales by quarter: one launch makes or breaks a quarter', unit: 'Homes sold (₹ crore)', x: SQ.map(x => x.q), series: [{ name: 'Pre-sales', values: SQ.map(x => Math.round(x.preSales)), fmt: 'num' }], labels: 'all', source: 'Company presentations. Q1FY26 was the Indirapuram launch near Delhi' },
      { type: 'hbar', title: 'The stock market has marked most developers down from their five-year norms', unit: 'Price-to-book on 30-Sep-2026 against own five-year median (%)', x: [...PB5.rows.map(p => short(p.name)), 'Prestige (not in the factor)'], series: [{ name: 'P/B vs five-year median', values: [...PB5.rows.map(p => Math.round(p.move * 10) / 10), Math.round(OWNPB.move * 10) / 10], fmt: 'chg' }], labels: 'all', highlight: 'Prestige (not in the factor)', source: 'NSE closes; Screener.in book value per share as published at each date; GAM Research' },
    ] },
    { h: 'What matters for Prestige in this phase' },
    { bullets: I.points.map(p => `**${p[0]}.** ${fx(p[1])}`) },
    { callout: `**Our read:** demand in Prestige's cities is sound, and the company's problem in 2026 has been getting projects approved, not selling them. But the stock market is no longer paying boom multiples for developers: the median of seven realty peers trades ${n1(-PB5.f)}% below its five-year price-to-book median. Prestige itself trades ${n1(Math.abs(OWNPB.move))}% ${OWNPB.move >= 0 ? 'above' : 'below'} its own.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Does the tailwind reach Prestige?', kicker: 'Tailwind test', title: 'Does the housing upswing reach Prestige? Sales yes, cash partly, shareholders not yet',
  blocks: [
    { p: 'A good industry does not help a shareholder unless it shows up in this company\'s sales, margins, cash and returns. For Prestige it has shown up strongly in sales. It is weaker the further down that list one goes.' },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Did sales rise with the cycle?', `Homes sold went from ₹${n0(SA[0].preSales)} cr in FY22 to ₹${n0(SA[4].preSales)} cr in FY26`, '**Yes**'],
      ['Are they still rising?', `FY27 guidance is ${G.fy27PreSalesGrowth} growth. Q1FY27 brought ₹${n0(q1.preSales)} cr, ${-q1.yoy.preSales}% below a year earlier; the year depends on about ₹45,000 cr of launches getting approved`, '**Not proven**'],
      ['Is the company gaining share?', `Sales tripled while it entered Mumbai, NCR and Hyderabad in size; ICRA notes a "sizeable market share" in Bengaluru`, '**Yes**'],
      ['Did margins rise?', `Homes segment operating margin 25% in FY25, 21% in FY26, 22% in Q1FY27. Management: ${G.marginStable}% on a steady business`, '**No**'],
      ['Did the cash arrive?', `Collections ₹${n0(O.collections)} cr in FY26 (+${O.collectionsYoy}%); operating cash flow ₹${n0(O.cash.operatingNet)} cr. All of it and more went into land (₹${n0(O.cash.land)} cr) and rental buildings (₹${n0(O.cash.capexAnnuity)} cr); net debt rose`, '**Partly**'],
      ['Has it reached reported profit?', `Net profit to shareholders ₹${n0(f26.patOwners)} cr in FY26; return on equity ${n1(f26.patOwners / ((f26.equityOwners + f25.equityOwners) / 2) * 100)}%. ₹${n0(q1.unrecognisedRevenue)} cr of sales waits for handover`, '**From FY28**'],
      ['Do shareholders get it?', `Dividend ₹${f26.dps} a share (${n1(f26.dps / price * 100)}% of the price). New shares issued in 2024 (${n1((1 - C.structure.sharesBeforeQip / SH) * 100)}% dilution)`, '**No**'],
    ], source: 'Company presentations and calls; FY26 annual report; ICRA, 19-Aug-2026' } },
    { callout: '**Verdict:** the upswing reached Prestige\'s order book in full. It has not yet reached the shareholder, because the company spends what it earns, and more, on the next round of growth. That is a reasonable way to run a developer. It means the value is in assets that are still being built, which is why we value the company on its book and check it against a count of those assets.' },
  ],
};

const rental = {
  id: 'rental', nav: 'Rental assets and hotels', kicker: 'Segment', title: `Offices, malls and hotels: ₹${n0(rentNow)} cr of rent today, ₹${n0(exit(4))} cr promised for FY31, and ₹${n0(capexLeft)} cr still to spend to get there`,
  blocks: [
    { p: `Prestige sold a number of its earlier offices and malls in the years after 2021. It is now building a second set that is much larger. At June 2026 its share of buildings in use earned annual rent of ₹${n0(AN.officeOperating.rent)} cr from offices (${n1(AN.officeOperating.pgMsf)} million sq ft) and ₹${n0(AN.retailOperating.rent)} cr from malls (${n1(AN.retailOperating.pgMsf)} million sq ft). Offices were ${O.officeOccupancyPct}% let and malls ${O.retailOccupancyPct}% at March 2026. Management's schedule shows rent of ₹${n0(exit(4))} cr a year by the end of FY31.` },
    { pair: [
      { type: 'column', title: 'Management\'s rent schedule: most of the rise comes in FY28 and FY29', unit: 'Annualised rent at year end (₹ crore, Prestige\'s share)', x: AN.years.map(y => y + 'E'), series: [{ name: 'Offices', values: AN.officeExitRent.map(Math.round), fmt: 'num' }, { name: 'Malls', values: AN.retailExitRent.map(Math.round), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation, pp.40-42 (management projections)' },
      { type: 'table', title: 'The office schedule slipped between May and July 2026', head: ['Office rent at year end (₹ cr)', 'As shown in May 2026', 'As shown in July 2026'], rows: [['FY27', n0(MS.officeFy27), n0(AN.officeExitRent[0])], ['FY28', n0(MS.officeFy28), n0(AN.officeExitRent[1])], ['FY29', n0(MS.officeFy29), n0(AN.officeExitRent[2])], ['FY30', n0(MS.officeFy30), n0(AN.officeExitRent[3])]], source: 'Q4FY26 presentation, p.32; Q1FY27 presentation. Two completions moved from March to June 2027' },
    ] },
    { bullets: [
      `**The big buildings are in Mumbai.** The schedule rests on towers at Bandra-Kurla Complex and Mahalaxmi, where management quotes rents of about ₹360 a sq ft a month, against ₹60-130 in most of Bengaluru. ${fx(AN.preLeasing)}`,
      `**The bill is large.** ₹${n0(AN.officeCapex.ongoingBalance + AN.retailCapex.ongoingBalance)} cr is still to be spent on buildings under construction and ₹${n0(AN.officeCapex.upcomingBalance + AN.retailCapex.upcomingBalance)} cr on those planned. That is more than today's net debt of ₹${n0(q1.netDebt)} cr.`,
      `**The schedule has already moved once.** Between the May and July 2026 presentations the office rent shown for the end of FY28 fell from ₹${n0(MS.officeFy28)} cr to ₹${n0(AN.officeExitRent[1])} cr. The later years hardly changed, so this is delay, not a cut. We allow for more of it: our rent forecast for FY29E is ₹${n0(rentFy29)} cr of revenue (including sub-lease rent of about ₹700 cr), and our asset value counts only ${N.BASE.occ}% of the new rent.`,
    ] },
    { exhibit: { type: 'table', title: 'What we count for rental assets and hotels in our asset value (₹ crore)', head: ['Part', 'How we value it', 'Value', '₹ a share'], wide: [1], rows: [
      ['**Offices and malls earning rent**', `FY27 exit rent × operating margin (offices ${N.BASE.mOffice}%, malls ${N.BASE.mRetail}%) = ₹${n0(NB.rentOp.noi)} cr, at a ${N.BASE.capOp}% cap rate`, `**${n0(NB.rentOp.v)}**`, ps(NB.rentOp.v)],
      ['**Offices and malls being built or planned**', `Each year's rise in the rent schedule to FY31 × ${N.BASE.occ}% × margin, at an ${N.BASE.capNew}% cap rate, discounted to today: ₹${n0(NB.rentNew.gross)} cr; less the cost still to spend, ₹${n0(NB.rentNew.capex)} cr in today's money`, `**${n0(NB.rentNew.v)}**`, ps(NB.rentNew.v)],
      ['**Hotels**', `${N.BASE.hotelX} times September 2028E EBITDA of ₹${n0(NB.hotels.ebitda)} cr (Motilal Oswal's multiple)`, `**${n0(NB.hotels.v)}**`, ps(NB.hotels.v)],
    ], source: 'Q1FY27 presentation; GAM Research. Debt on these assets is inside the group net debt we deduct (see Valuation)' } },
    { h: 'Hotels: a stake sale instead of an IPO' },
    { p: `The hotels sit in Prestige Hospitality Ventures (PHVL), wholly owned at 30 September 2026: ${n0(C.profile.hotelKeys)} rooms open, including the Conrad and Sheraton Grand in Bengaluru and the JW Marriott at Golfshire. Hotel revenue was ₹${n0(O.hotelRevenue)} cr in FY26 with EBITDA of about ₹${n0(O.hotelEbitda)} cr; Q1FY27 revenue was about ₹${n0(q1.hotelRevenue)} cr at a ${q1.hotelEbitdaPct}% margin. Two large hotels at Delhi Aerocity (a St Regis and a Marriott Marquis) are due to open; we forecast hotel EBITDA of ₹${SB.hotelEbitda.map(n0).join(' cr, ₹')} cr for FY27-29E.` },
    { p: `**What happened in August and September 2026.** ${fx(HD.ipo)}. On 10 August 2026 Prestige told the exchanges it had signed a binding framework with CPP Investments, the Canadian pension fund, for up to ₹3,000 cr for up to 28% of PHVL, part new shares and part shares sold by Prestige. ${fx(HD.definitive)}.` },
    { p: `**How we treat it.** The deal had not closed by 30 September 2026, so it is in neither our forecasts nor our book value. ${fx(HD.impliedEquityNote)}. For comparison, we value all the hotels at ₹${n0(NB.hotels.v)} cr before debt. The two figures are not like for like, but they are of the same order, so the deal does not suggest our hotel value is too low by much. When it closes, Prestige's debt falls by the money received and a quarter of the hotel profit goes to the new partner.` },
    { callout: `**Our view:** this is where the future value of Prestige lies, and where the risk lies too. Rental assets and hotels are ₹${ps(NB.rentOp.v + NB.rentNew.v + NB.hotels.v)} a share of our ₹${n0(N.now.navPs)} asset value, and ₹${ps(NB.rentNew.v)} of that is buildings not yet finished. If the new offices are let on time, this business alone will earn more operating profit than the whole company did in FY26. If they are late or half empty, the debt taken to build them will weigh on the homes business.` },
  ],
};
module.exports = { industry, tailwind, rental };
