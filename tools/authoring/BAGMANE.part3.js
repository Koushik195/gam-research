// Bagmane Prime Office REIT report, part 3: the parks, leasing and rent, growth (development, hotels, solar, ROFO), moat.
const X = require('./BAGMANE.ctx');
const { C, F, n0, n1, n2, PR, PK, Q1, PJ, SG } = X;
const Qq = SG.quarterly, q0 = Qq[0], q1 = Qq[1];

const parks = {
  id: 'parks', nav: 'The parks', kicker: 'Segment: office parks', title: 'Offices are 97% of value and of revenue; Tech Park, Constellation and World Technology Centre are 71% of the value',
  blocks: [
    { p: `In Q1FY27 the office parks earned ₹${n0(q1.officeRev)} cr of revenue (management estimate, full quarter) and ₹${n0(q1.officeNoi)} cr of NOI, up ${Math.round((q1.officeRev / q0.officeRev - 1) * 100)}% and ${Math.round((q1.officeNoi / q0.officeNoi - 1) * 100)}% on a year earlier. The three largest parks carry most of the value: Bagmane Tech Park (₹${n0(PK[0].mv)} cr, SBD City), Constellation (₹${n0(PK[1].mv)} cr, ORR, 100% committed) and World Technology Centre (₹${n0(PK[2].mv)} cr, ORR). Cosmos (₹${n0(PK[3].mv)} cr) is the growth park: 1.0 msf completed, 1.0 msf under construction and 1.5 msf still to build.` },
    { p: `World Technology Centre is the one soft spot: physical occupancy fell 3-4 points from the December quarter when a long-standing tenant left to consolidate in a larger campus elsewhere. Management says the space is largely re-let and will be occupied by October-November 2026; committed occupancy is 96.4%. Four SEZ floors (200 ksf) were converted to non-SEZ use in Q1FY27 and 149 ksf of them are already let; SEZ space is 20% of area but 14% of rent, with 96.5% committed.` },
    { pair: [
      { type: 'column', title: 'Office revenue: projection and GAM', unit: '₹ crore; FY25 actual, FY26 pro-forma', x: ['FY25', 'FY26', ...F.years], series: [{ name: 'Office revenue', values: [2296, 2509, ...F.seg.office.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'FOD; GAM estimates' },
      { type: 'column', title: 'Cosmos drives most of the growth', unit: 'Projected Cosmos revenue (₹ crore)', x: PJ.years, series: [{ name: 'Cosmos', values: PJ.cosmosRevenue.map(v => Math.round(v / 10)), fmt: 'num' }], labels: 'all', source: 'FOD p.379 (manager\'s projection)' },
    ] },
    { p: `**Solar.** ${PR.solarOperationalMwDc} MW (DC) operates (Yadgir, 17.5 MW, began operating within the past year) and Chitradurga's 72.5 MW is due by Q2FY27 (33.25 MW installed, waiting for the state utility to charge the substation). Q1FY27 solar revenue was ₹${n0(q1.solarRev)} cr (+${Math.round((q1.solarRev / q0.solarRev - 1) * 100)}%). We use the projection: ₹${n0(F.seg.solar.revenue[0])} cr in FY27E, EBITDA margin about 80%, falling to 67% in FY29E in the manager's numbers.` },
  ],
};

const leasing = {
  id: 'leasing', nav: 'Leasing & rent', kicker: 'Leasing', title: 'Rent is 18% below market and about 1 msf a year renews: the mark-to-market is the main organic growth lever',
  blocks: [
    { bullets: [
      `**Q1FY27 leasing:** 260 ksf, 55% new leases and 45% renewals, all to existing tenants (Nike, BNP Paribas, Google, Boeing among them), at an average ₹${Q1.avgRentAchievedPsf} psf a month and ${Q1.mtmAchievedPct}% above the rent they replaced (Q1 deck p.6).`,
      `**Gap to market:** in-place rent ₹${PR.inPlaceRentPsfJun26} psf a month is ${PR.mtmPotentialPct}% below market (FOD: 17.6% at Dec-2025). Average re-leasing spread FY23 to Jun-2026: about 15%; 89% of leasing in that period went to existing tenants (Q1 deck p.21).`,
      '**Expiries:** close to 1 msf comes up for renewal every year over the next 3.5 years (CFO, Q1 call). With 16.6 msf let, that is about 6% of area a year, so even a 15-18% uplift adds only about 1% a year to rent on its own.',
      '**Escalations:** most leases rise 15% at the end of every three years (about 4.8% a year); the projections assume market rent growth of 5% a year at Cosmos (FOD p.395).',
      '**Track record:** committed occupancy has stayed above 94% since March 2021 and in-place rent grew at a 6.1% compound rate, against weaker Bengaluru averages (Q1 deck p.20, JLL data).',
    ] },
    { callout: `**So what:** rent growth of about 6% a year is close to locked in by contracts and renewals; Cosmos adds about ₹${n0((PJ.cosmosRevenue[2] - PJ.cosmosRevenue[0]) / 10)} cr of revenue by FY29 in the projection. Together they give revenue growth of 9-11% and DPU growth of about 5% (interest on the debt that builds Cosmos takes part of it).` },
  ],
};

const growth = {
  id: 'growth', nav: 'Development & ROFO', kicker: 'Growth', title: 'Growth after FY27: Cosmos, two hotels, three more office buildings, and a 47 msf sponsor pipeline that is not in our numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'What is being built (30-Jun-2026)', head: ['Project', 'Size', 'Status', 'Balance cost', 'Timing'], rows: [
      ['Cosmos: Ceres and Aurora', '1.0 msf', 'Floor slabs; facade work started', '₹120 cr + ₹170 cr', 'Q3 and Q4 FY27'],
      ['Cosmos and Tech Park: future buildings', '2.0 msf', 'Three buildings; one to start in FY27', '–', 'After FY27'],
      ['Hotels at World Technology Centre', '607 keys (207 luxury, 400 upscale) + convention centre', 'Two of three basements done; operator being finalised', '₹840 cr', 'Back end of 2029 (projection: FY29)'],
      ['Chitradurga solar', '72.5 MW (DC)', '33.25 MW installed', '₹70 cr', 'Q2FY27'],
    ], source: 'Q1FY27 deck pp.24-25; Q1 call' } },
    { p: '**Hotels.** The projections assume the hotels open in FY29 (revenue ₹163 cr, EBITDA ₹20 cr) and reach a 25% margin in FY30. On the call, the CEO said completion is "still the back end of 2029", which is FY30 in Indian fiscal years. We therefore take no hotel cash flow in FY29E. Hotels are a new asset class for an office REIT, with lower margins and more operating risk than leases; management presents them as amenities for captive tenants.' },
    { p: '**ROFO.** The sponsor has given the REIT a right of first offer on 47.2 msf in Bengaluru (Bagmane Capital Tech Park, Capital South, Solarium City, Sierra Business District), Delhi and Chennai, some of it built and let. The CFO expects offers "in the range of next two to five years"; the sponsor is still carving the assets out. With net debt at 4% of asset value, the REIT could fund large purchases with debt. What it pays, in yield terms, will decide whether ROFO adds to DPU. Nothing is in our forecasts.' },
    { callout: '**So what:** the visible pipeline (Cosmos, hotels, solar) is funded by debt and lifts NDCF from FY28; the much larger ROFO pipeline is an option. A related-party purchase at a full price, paid for with new units, is the outcome to watch for.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real location moat in Bengaluru\'s best districts, narrowed by one-city and one-sector concentration',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Score (1-5)', 'Evidence'], wide: [2], rows: [
      ['Location and scale', '5', 'Six campus parks in ORR and SBD City; vacancy about 6% vs 11.4% for Bengaluru; land for 2.0 msf more inside the parks'],
      ['Tenant quality and stickiness', '4', '98.7% foreign MNC rent; 89% of leasing to existing tenants FY23-Jun-26; occupancy above 94% since Mar-2021'],
      ['Pricing power', '3', 'Re-leasing about 15% above expiring rent; but in-place rent 18% below market shows rents lag the market for years'],
      ['Cost and balance sheet', '4', '90% NOI margin with in-house facility management; LTV 4%; AAA rating'],
      ['Diversification', '2', '100% Bengaluru; technology, semiconductors and e-commerce about 75% of rent'],
    ], source: 'FOD; Q1FY27 deck and call; GAM Research' } },
    { callout: '**Verdict:** a genuine but local moat. Tenants who have expanded several times inside these parks are unlikely to leave, and new Grade A+ campuses at this scale near the city cannot easily be built. The moat protects occupancy and rent growth; it does not protect against a sector-wide slowdown in technology GCC hiring in Bengaluru, which would hit every park at once.' },
  ],
};

module.exports = { parks, leasing, growth, moat };
