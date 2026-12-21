// ABREL report, part B-4: leased offices, competitive advantage, earnings quality.
const X = require('./ABREL.ctx');
const { C, D, N, A, F, n0, n1, n2, chg, price, SH, b, TXB, OB } = X;
const K = C.kpis, f26 = C.fy26, f25 = C.fy25, q1 = C.q1fy27, R = C.rental, NB = N.now.by, OF = C.office, PS = C.paperSale, GV = C.governance;
const rent2 = R.aurora.rentFy26 + R.centurion.rentFy26, capNow = N.BASE.cap;

const rental = {
  id: 'rental', nav: 'Leased offices', kicker: 'Rent', title: `Leased offices: ₹${n0(rent2)} cr of rent today from two full buildings; the prize is the tower not yet built`,
  blocks: [
    { exhibit: { type: 'table', title: 'The two buildings', head: ['', 'Birla Aurora', 'Birla Centurion'], rows: [['Where', 'Prabhadevi, Mumbai', 'Worli, Mumbai'], ['Leasable area', `${n2(R.aurora.msf)} million sq ft`, `${n2(R.centurion.msf)} million sq ft`], ['Rent, FY26', `₹${R.aurora.rentFy26} cr`, `₹${R.centurion.rentFy26} cr`], ['Rent, Q1FY27', `₹${R.aurora.rentQ1} cr`, `₹${R.centurion.rentQ1} cr`], ['Let', `${R.aurora.occupancy}%`, `${R.centurion.occupancy}%`]], source: 'Q1FY27 results presentation, p.19' } },
    { p: `After the buildings' running costs the company kept ₹${n1(K.netLeasingFy26)} cr in FY26 and ₹${n1(q1.netLeasing)} cr in Q1FY27 ("net leasing income"). Both buildings are full, so growth is limited to rent increases written into leases: Axis Capital expects 4-5% a year. At a ${capNow}% capitalisation rate (a year's net rent divided by the value of the building) the two are worth ₹${n0(NB.rental.v)} cr, or ₹${n0(NB.rental.v / SH)} a share. Brokers use 7.0% to 8.0% and get ₹1,350 cr to ₹2,085 cr. Management has no plan to redevelop them.` },
    { p: `**The planned tower** would be about ${OF.msf} million sq ft on the Niyaara site, more than twice the two existing buildings together. Management hopes to start before March 2027, to reach leasing in about four years, and to earn "at least about ₹${OF.rentStabilised} crores" a year when full. It may bring in a private-equity partner. Rent on that scale would change the company: a steady income larger than today's whole revenue. But it is at least five years away and nothing is approved. Our value (₹${n0(NB.office.v)} cr) takes management's rent at a 90% margin and an 8% cap rate in FY32, discounts it at ${N.BASE.r}% and deducts our own guess of ₹${n0(OF.capexEstimate)} cr to build it.` },
    { callout: '**So what:** today\'s rent is a small, safe part of the value. The tower is a large, unsafe part. We keep them apart in the valuation for that reason.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: the land at Worli and the Birla name. The rest is an ordinary developer',
  blocks: [
    { exhibit: { type: 'table', title: 'Scorecard', head: ['Possible advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['**Irreplaceable land**', 'About 6.8 million sq ft of development at Worli on land owned for a century, at old cost. No rival can buy the same. Flats sell at ₹36,000-58,000 a sq ft and management expects margins above 40%.', '**Strong, but finite**'],
      ['**Brand and trust**', 'The Aditya Birla name. 76% of launched stock sold; launches in new cities (Gurugram, Thane, Pune) sold well at the first attempt; collections at 98% of what was due.', '**Real**'],
      ['**Cost of money**', 'AA credit rating; net debt about nil after the paper sale; IFC and Mitsubishi Estate invest alongside at project level.', '**Real**'],
      ['**Access to new land**', 'One new project in FY26. Management says it turns down deals on price, title and risk. Nomura: this caution "has started to weigh in on growth".', '**Weak so far**'],
      ['**Scale and execution record**', `Started in 2016. First large completions are still ahead: Niyaara tower A is due in March 2028. Bookings of ₹${n0(K.bookings[5])} cr are a fraction of the largest developers'.`, '**Unproven**'],
      ['**Recurring income**', `₹${n0(rent2)} cr of rent against overheads of about ₹570 cr. The office tower could change this after FY31.`, '**Not yet**'],
    ], source: 'GAM Research, from company filings and broker notes' } },
    { p: '**Our verdict: a narrow moat that sits in one place.** The Worli land gives returns no bought land can match, and the brand lets the company sell at launch in cities where it is new. Neither makes the business of buying land and building homes in Thane or Pune any better than a competitor\'s. Once Worli is sold, which will take many years, what remains is a developer of normal quality unless the land pipeline and the rental income have been built up by then. That is the job the paper money has been freed for.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: the accounts are conservative on revenue and need care everywhere else',
  blocks: [
    { exhibit: { type: 'table', title: 'What to know before reading the profit figure', head: ['Item', 'What the accounts do', 'Size', 'Our view'], wide: [1, 3], rows: [
      ['**Revenue on completion**', 'A home is booked as revenue only when it is finished and handed over. Selling and staff costs are charged as they are spent.', `Bookings ₹${n0(K.bookings[5])} cr, revenue from homes ₹${n0(f26.revDev)} cr in FY26. Customer advances ₹${n0(f26.contractLiabilities)} cr; revenue still to be booked on homes sold ₹${n0(f26.rpoLt3 + f26.rpoGt3)} cr`, 'Conservative. Reported losses today understate the business; profits from FY28 will overstate that year\'s effort.'],
      ['**Interest added to project cost**', 'Interest on money borrowed for projects is added to inventory, not charged to profit.', `₹${n0(f26.interestInventoried)} cr of ₹${n0(f26.interestTotal)} cr in FY26 (₹${n0(f25.interestInventoried)} cr of ₹${n0(f25.interestTotal)} cr in FY25)`, 'Allowed and normal for developers. It lowers future margins instead of today\'s profit. Watch it: nine-tenths of interest never touched the FY26 profit and loss account.'],
      ['**Tax credits on losses**', 'Losses create a deferred tax asset, booked as a credit.', `Credit of ₹${n0(-f26.taxCont)} cr on a loss before tax of ₹${n0(-f26.pbtCont)} cr; deferred tax asset ₹${n0(f26.deferredTaxAsset)} cr at March 2026`, 'Reasonable only if profits arrive. Niyaara should provide them.'],
      ['**Discontinued operations and one-offs**', 'Paper and textiles are shown on one line below continuing profit. Exceptional items recur.', `Paper profit ₹${n0(PS.fy26.pat)} cr in FY26. Exceptional charges ₹${n0(-f26.exceptional)} cr (FY26) and ₹${n0(-f25.exceptional)} cr (FY25) in continuing operations`, 'Read continuing operations only. Screener\'s "other income" mixes all of this in.'],
      ['**The rayon rent**', 'An upfront fee from Grasim in 2018 is released to revenue over 15 years.', `₹${n0(f26.rentOther)} cr a year, no cash`, 'Not wrong, but it is a quarter of reported "rent". We give it no value.'],
      ['**Partners\' shares**', 'Project companies with partners are consolidated; the partners\' share of profit is taken out at the end. Birla Evara (with Mitsubishi) is a joint venture on one line.', `Minorities\' share of loss ₹${n0(-f26.nci)} cr; joint-venture loss ₹${n0(-f26.jvLoss)} cr in FY26`, 'Will grow as partnered projects complete. Management\'s "surplus" may include partners\' money; it does not say.'],
    ], source: 'FY26 annual report, notes 16, 21, 26, 32, 33, 35 and 50; GAM Research' } },
    { p: `**The FY27 profit will look very large and should be ignored.** We estimate a gain of about ₹${n0(OB.paperGain[0])} cr before tax on the paper sale: the ₹${n0(PS.price)} cr price less net assets of ₹${n0(PS.netAssetsMar26)} cr at March 2026. The company had not published the gain or the tax by 30 September 2026; the finance chief said on 14 August that the tax was "in the process of being worked out". Our FY27E profit of ₹${n0(F.pat[0])} cr is that gain less tax of about ₹${n0(N.gainTax)} cr, less an operating loss. It adds about ₹${n0(X.gainPs)} a share to book value, which is why it matters for a price-to-book valuation; we show the valuation without it as a sensitivity.` },
    { p: `**Contingent liabilities are small.** Disputed income-tax demands are ₹${n0(GV.contingent.incomeTax)} cr and other tax claims ₹${n0(GV.contingent.indirectTax)} cr; ₹${n0(GV.disputedProvisions)} cr is already provided for old water-charge and octroi disputes. The auditor is ${C.management.auditor}. A text search of the FY26 audit reports found no qualified opinion and no emphasis-of-matter paragraph.` },
    { callout: '**Accounting flag: AMBER.** Nothing here is aggressive, and revenue recognition is the most cautious method available. The flag is for complexity: completion accounting, interest in inventory, discontinued businesses, partners\' shares and a large one-off gain all sit in the same set of accounts, and reported earnings will not be a fair guide to the business in any year of our forecast.' },
  ],
};
module.exports = { rental, moat, quality };
