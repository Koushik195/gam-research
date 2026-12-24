// Bagmane Prime Office REIT report, part 2: what the REIT owns, history and formation, industry, tailwind test.
const X = require('./BAGMANE.ctx');
const { C, n0, n1, n2, PR, PK, Q1 } = X;
const pk = PK.filter(r => r.msf);

const business = {
  id: 'business', nav: 'What it owns', kicker: 'The business', title: 'A landlord to global technology companies: 16.6 msf of let offices in six Bengaluru parks, plus solar plants and two hotels being built',
  blocks: [
    { p: `Bagmane Prime Office REIT is a trust listed on NSE and BSE that owns, through a holding company and two SPVs, **six business parks in Bengaluru** with ${PR.leasableMsf} msf of leasable area: ${PR.completedMsf} msf completed, ${PR.underConstructionMsf} msf under construction and ${PR.futureMsf} msf of future development. Four parks sit on the Outer Ring Road (ORR) and two in SBD City (the area around the old airport road, near the city centre). It also owns ${PR.solarMwDc} MW (DC) of solar parks (${PR.solarOperationalMwDc} MW operating) that supply its tenants, and is building two hotels with ${PR.hotelKeysUc} keys inside Bagmane World Technology Centre.` },
    { p: `The REIT earns rent. Tenants sign multi-year leases with a lock-in period, pay rent per square foot per month plus maintenance charges, and rent rises 15% every three years. The weighted average lease expiry was ${PR.waleYearsDec25} years in December 2025 and committed occupancy ${PR.committedOccupancyJun26}% in June 2026. **Net operating income (NOI)** is rent and other operating income less property costs; the margin was 90% in Q1FY27. A REIT pays at least 90% of its distributable cash to unitholders, mostly as dividends from the SPVs.` },
    { exhibit: { type: 'table', title: 'The portfolio (31-Dec-2025)', head: ['Park', 'Leasable (msf)', 'Completed (msf)', 'WALE (years)', 'Committed occupancy', 'FY25 revenue (₹ cr)', 'Market value (₹ cr)'], rows: [
      ...pk.map(r => [r.name, n1(r.msf), n1(r.completed), n1(r.wale), `${n1(r.occ)}%`, n0(r.revFY25), n0(r.mv)]),
      ['Hotels (607 keys, under construction)', '–', '–', '–', '–', '–', n0(PK[6].mv)], ['Solar parks (164.4 MW DC)', '–', '–', '–', '–', n0(PK[7].revFY25), n0(PK[7].mv)],
      { hl: true, cells: ['**Total**', '**19.6**', '**16.6**', '**7.4**', '**98.8%**', '**2,371**', `**${n0(C.parks.gavCr)}**`] },
    ], source: 'FOD p.39. Rio: 93% owned (Blackstone holds 7%); market value is the REIT\'s share' } },
    { p: `The tenant list is the selling point. ${PR.gcvShares.foreignMncPct}% of gross contracted rent comes from foreign multinationals and ${PR.gcvShares.gccPct}% from global capability centres (GCCs: in-house engineering, research and back-office centres of foreign companies). By sector, technology is ${PR.gcvShares.technologyPct}%, semiconductors ${PR.gcvShares.semiconductorPct}% and electronics and e-commerce ${PR.gcvShares.electronicsEcommercePct}% (FOD). The Q1 deck names Amazon, Google, Nvidia, Qualcomm, Texas Instruments, Samsung, Nike, BNP Paribas and AB InBev among the largest tenants; Amazon's five-tower campus and Google's and Samsung's largest centres outside their home countries are in these parks.` },
    { callout: '**In one line:** a pure-play, nearly full, Grade A+ office landlord in India\'s strongest office city, paying out its cash. The risks come with that: one city, one tenant type (technology), and an 83% sponsor that is also the developer of the next assets the REIT may buy.' },
  ],
};

const history = {
  id: 'history', nav: 'History & formation', kicker: 'History', title: 'Built by Bagmane over 25 years, part-owned by Blackstone, listed in May 2026 at ₹100 a unit',
  blocks: [
    { p: 'The Bagmane Group (Raja Bagmane and family) developed these parks and still runs them through the sponsor and the manager; the Q1 deck traces relationships with some of today\'s anchor tenants back to 2005. Blackstone invested in the holding company (BDPL) and in Bagmane Rio. The trust was registered on 30-May-2025 and as a SEBI REIT on 15-Jul-2025.' },
    { exhibit: { type: 'table', title: 'Formation and IPO', head: ['Date', 'Event', 'Effect'], wide: [2], rows: [
      ['1-Dec-2025', 'Luxor @ Bagmane Capital Tech Park becomes 100% owned (was 83.39% under a joint development agreement)', 'History before Dec-2025 excludes the partners\' 16.61%: combined revenue understates the asset'],
      ['22-Apr-2026', 'Manager adopts the FY27-FY30 projections (examined by the auditor)', 'FY27 NDCF ₹2,096 cr, DPU ₹6.16'],
      ['5 to 7-May-2026', 'IPO: ₹3,405 cr at ₹100 (₹2,390 cr new units, ₹1,015 cr sold by Blackstone), price band ₹95-100', 'Main book subscribed 24.35x; strategic investors ₹850 cr'],
      ['8-May-2026', 'Formation: the REIT acquires the holding company (89.07% from the sponsor group, 6.63% from Blackstone, 4.30% from other investors) and the SPVs for units', '340 crore units in issue; the REIT\'s accounts start on this date'],
      ['14-May-2026', 'Listing on NSE (BAGMANE) and BSE (544758)', 'First close ₹103.60'],
      ['May-Jun 2026', 'Net IPO proceeds used for part funding of BDPL\'s acquisition of Luxor (₹1,420 cr) and of 93% of Bagmane Rio\'s company (₹820 cr), as set out in the FOD', 'Gross debt ₹2,300 cr at Jun-2026'],
      ['11-Aug-2026', 'First results and first distribution, ₹1.50 a unit for the full June quarter', 'Annualised ₹6.00'],
    ], source: 'FOD pp.1, 39-40, 320-321, 409-411, 513; Q1FY27 deck p.3; Screener.in prices' } },
    { callout: '**Why the history needs care.** The combined accounts show the portfolio as the sponsor owned it, with higher debt, no REIT fees and Luxor at 83%. They are a guide to the rent business, not to distributions. The REIT\'s own first full year will be FY27.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian office demand is at a record, led by global capability centres, and Bengaluru takes nearly a third of it',
  blocks: [
    { bullets: [
      '**Demand.** JLL counts 37.9 msf of gross office leasing and 26.9 msf of net leasing in India in the first half of calendar 2026, one of the strongest half-years on record; GCCs took 41.7% of gross leasing (Q1 call, citing JLL).',
      '**Bengaluru leads.** About 31% of India\'s net absorption in H1CY26, up 24% year on year. ORR and SBD City took more than 60% of Bengaluru\'s net leasing.',
      '**Tight where Bagmane is.** Vacancy is about 11.4% for Bengaluru but about 6% in ORR and SBD City; rents there rose 5.8% year on year (Q1 call). The offer document puts SBD City base-rent growth at about 5.5% a year in CY2021-CY2025 (FOD p.41).',
      '**REITs.** Five office/retail REITs were listed before Bagmane (Embassy, Mindspace, Brookfield India, Nexus Select, Knowledge Realty). At the IPO, the four office REITs traded between 14% below and 0.3% above their last published NAV (FOD p.416).',
      '**Supply and SEZs.** Older special economic zone (SEZ) space is harder to let to domestic tenants; rules now allow floors to be converted to non-processing use, which Bagmane did for 200 ksf in Q1FY27.',
    ] },
    { callout: '**So what:** the market backdrop is as good as it has been; the risk is not demand today but its concentration in one tenant type, technology GCCs, whose hiring follows US technology spending.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the GCC boom reach Bagmane\'s unitholders? Yes, but slowly: through renewals and new towers, not through occupancy',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Bagmane?', 'Evidence', 'How much'], wide: [2], rows: [
      ['GCC demand in Bengaluru', 'Yes', `${PR.gcvShares.gccPct}% of rent from GCCs; tenants expanded multifold (Amazon, Qualcomm, Texas Instruments, Q1 deck p.22)`, 'Already full: occupancy cannot rise much from 98.7%'],
      ['Rising market rents', 'Yes, with a lag', `In-place rent ₹${PR.inPlaceRentPsfJun26} psf a month, ${PR.mtmPotentialPct}% below market; about 1 msf a year renews (CFO, Q1 call)`, `Q1FY27 renewals and new leases +${Q1.mtmAchievedPct}%; about 5-6% of rent renews each year`],
      ['New supply in the parks', 'Yes', '1.0 msf at Cosmos due H2FY27; 2.0 msf more to build in three buildings', 'Projection: Cosmos revenue ₹241 cr in FY27 to ₹549 cr in FY29'],
      ['Falling interest rates', 'Partly', 'All debt floating at 7.4%', 'Small: debt is low; matters more for the yield investors ask'],
      ['Sponsor pipeline (ROFO)', 'Not yet', '47.2 msf in Bengaluru, Delhi and Chennai; offers expected in two to five years', 'Zero in our numbers'],
    ], source: 'Q1FY27 deck and call; FOD; GAM Research' } },
    { callout: '**Verdict:** the tailwind is real and reaches Bagmane through contracted escalations, re-leasing at higher rent and Cosmos. It shows up as DPU growth of about 5% a year, not as a step change. The big upside, the ROFO pipeline, depends on prices the sponsor and the REIT have not yet agreed.' },
  ],
};

module.exports = { business, history, industry, tailwind };
