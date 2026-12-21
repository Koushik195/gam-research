// Signatureglobal report, part B-4: competitive advantage scorecard, earnings quality.
const X = require('./SIGNATURE.ctx');
const { C, D, A, n0, n1, n2, PS } = X;
const f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, S0 = C.snapshot, DB = C.debt, H = D.evHistory, L = A.labels.length - 1;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: fast selling and a proven record in cheap homes; unproven in expensive ones',
  blocks: [
    { exhibit: { type: 'table', title: 'Scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Brand', `${S0.deliveredMsf} mn sq ft handed over in ${S0.completedProjects} projects, almost all affordable flats and mid-income floors. The name is known to Gurugram buyers and brokers. At ₹17,000 a sq ft it is new: the company leans on co-brands (Tonino Lamborghini) and on its launch pricing`, 'AMBER'],
      ['Speed of selling', `Sold about ₹${n0(S0.recentLaunchSold)} cr of the ₹${n0(S0.recentLaunchGdv)} cr launched since February 2024; CARE counts ${DB.areaSoldPct}% of the area under way as sold. A network of about ${n0(S0.channelPartners)} brokers`, 'GREEN'],
      ['Land', 'Land is bought parcel by parcel in three corridors, often from partners, and launched within about 18 months. This keeps capital turning but gives no stock of cheap old land: management says land prices have risen', 'AMBER'],
      ['Building on time', 'Uses large outside contractors for towers. FY25 and FY26 revenue and collections fell well short of plan because building ran late. No tower project has been completed yet', 'AMBER'],
      ['Cost of capital', `CARE A+ (Stable). ₹${n0(DB.ifcNcd)} cr of debentures at ${DB.ifcNcdRatePct}%; CARE calls the cost of debt elevated.`, 'AMBER'],
      ['Spread', 'One city, and more than half of the unlaunched value on one road', 'RED'],
    ], source: 'Company presentations and calls; CARE Ratings, 22-Sep-2026; GAM Research' } },
    { p: '**Property development has few moats.** A buyer compares location, price and the builder\'s record, one project at a time. Signature\'s real strength has been speed: buy land, launch within months, sell half the project at launch and build with the buyers\' money. That model let it grow on very little equity in affordable housing, where the state fixed the price and flats were allotted by lottery. In luxury towers the same model carries more risk: buildings take four to five years, buyers are fewer, and a late project costs more.' },
    { callout: '**Verdict: no durable moat; a good operator in a new segment.** If Signature hands over its first towers on time and at the promised quality in FY28-29, the brand will have earned its place at the higher price. Until then it is a fast seller with something still to prove, and we do not pay for more than the market already has.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative on revenue, but FY26 profit and book value rest on one re-valuation',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checklist', head: ['Area', 'What we found', 'Flag'], wide: [1], rows: [
      ['Revenue recognition', `Homes are booked at handover (a point in time). Conservative, and a key audit matter. It leaves about ₹8,400 cr of customer money on the balance sheet as a liability and makes yearly profit a poor guide`, 'AMBER'],
      ['The RMZ gain', `₹${n0(f26.exceptional)} cr before tax in FY26. Only ₹${n0(f26.exceptionalRealised)} cr is profit on the shares sold. ₹${n0(f26.exceptionalFairValue)} cr comes from re-valuing the half the company kept at the price RMZ paid. It is allowed under the accounting standard, it is not cash, and it is ${n0((f26.exceptionalFairValue - f26.deferredTaxOnJv) / f26.netWorth * 100)}% of net worth after deferred tax`, 'AMBER'],
      ['Interest', `₹${n0(f26.interestIncurred)} cr incurred in FY26; ₹${n0(f26.interestCapitalised)} cr added to project cost and ₹${n0(f26.financeCost)} cr charged to profit. Normal for a developer, but it means inventory carries interest and reported gross margin (${n1((f26.revenue - f26.costOfRevenue) / f26.revenue * 100)}%) is below the margin management quotes (${f26.adjGrossMarginPct}%)`, 'AMBER'],
      ['Other income', `₹${n0(f26.otherIncome)} cr in FY26, of which ₹${n0(f26.remeasurementGain)} cr is a non-cash gain on re-measuring a financial liability. Without other income the company made an operating loss`, 'AMBER'],
      ['Management metrics', `Pre-sales, collections, "adjusted" margins and the ${PS.embeddedMarginPct}% "embedded EBITDA" are management figures and are not audited. Embedded EBITDA is an estimate of profit on homes that will be built over four to five years. Our target rests on it`, 'AMBER'],
      ['Net debt definition', `The company's net debt (₹${n0(q1.netDebt)} cr) deducts all cash and bank balances, including about ₹${n0(DB.reraEscrowJun26)} cr in RERA and escrow accounts that can be spent only on the projects concerned`, 'AMBER'],
      ['Cash against profit', `Cash from operations was ₹${n0(A.cfo[L])} cr in FY26 and ₹${n0(A.cfo[L - 1])} cr in FY25 (Screener). Positive in both years, after land bought through inventory`, 'GREEN'],
      ['Auditor and opinion', `${C.management.auditor} (a large network firm); opinion unmodified. Key audit matters: revenue recognition, and whether inventory, land advances and deposits with land partners can be recovered`, 'GREEN'],
      ['Tax and contingent items', `Income-tax demands under appeal of about ₹${n0(C.contingent.incomeTaxDemands)} cr. FY26 effective tax rate 16%, low because the re-valuation gain carries deferred tax at a lower rate`, 'GREEN'],
    ], source: 'Annual report FY26 (consolidated accounts, notes 31-36B, 41, 53; auditor\'s report); CARE Ratings; Screener.in' } },
    { pair: [
      { type: 'column', title: 'Net profit: FY26 is the gain; before it, close to nil', unit: '₹ crore', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26 as reported', 'FY26 without the gain'], series: [{ name: 'Net profit', values: [...A.pat.slice(2, 6), Math.round(f26.pat), Math.round(f26.pat - (f26.exceptional - f26.deferredTaxOnJv))], fmt: 'num' }], labels: 'all', source: 'Screener.in; annual report FY26. "Without the gain" removes ₹1,267 cr less the ₹174 cr of deferred tax on it, and no other tax effect' },
      { type: 'column', title: 'Book value per share tripled in one quarter', unit: '₹ per share', x: ['Mar-23', 'Mar-24', 'Mar-25', 'Mar-26'], series: [{ name: 'Book value per share', values: A.bvps.slice(3).map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in' },
    ] },
    { p: `**How to read the next two years of results.** Reported revenue should rise as the mid-income projects are handed over, but those homes were sold at old prices and carry thin margins: Q1FY27 gross margin before interest was ${q1.adjGrossMarginPct}%. The 35% margin management talks about belongs to homes sold since 2024, which reach the accounts from FY28-29. Until then, small profits or losses do not mean the new projects are unprofitable; and the 35% remains a forecast until a tower is handed over and its final cost is known.` },
    { callout: '**Accounting flag: AMBER.** We found nothing aggressive in how revenue or cost is booked, and the auditor is a large firm with a clean opinion. The flag is for how far the headline numbers are from the business: FY26 profit and more than half of book value come from one re-valuation, and the figures that matter most (pre-sales, embedded margin, net debt) are management\'s own, unaudited.' },
  ],
};
module.exports = { moat, quality };
