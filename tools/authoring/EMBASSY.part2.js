// Embassy REIT part 2: business, history, industry, tailwind test, portfolio, hotels & solar, moat.
const X = require('./EMBASSY.ctx');
const { C, D, n0, n1, n2, Q, Y, G27, PF } = X;
const S = { q1: 'Q1FY27 earnings presentation (30-Jul-2026)', q4: 'Q4FY26 earnings presentation (27-Apr-2026)', ar: 'Annual Report FY2025-26' };

const business = {
  id: 'business', nav: 'The business', kicker: 'What Embassy REIT does', title: 'A trust that owns office parks and pays out almost all its cash: 14 office assets, 285 tenants, five hotels and a solar farm',
  blocks: [
    { p: `Embassy Office Parks REIT is a trust listed on 1-Apr-2019, India's first REIT. It owns, through companies called SPVs, **${PF.completedMsf} msf of completed offices** in Bengaluru, Mumbai, Pune, Noida and Chennai, ${PF.underConstructionMsf} msf under construction and ${PF.futureMsf} msf of future development. Tenants are mostly global companies running back-office, technology and research centres in India (global capability centres, or GCCs: ${PF.gccShareRentals}% of gross rent). The top five tenants pay 25% of rent; IT services firms are now ${PF.itServicesShare}% of rent, down from ${PF.itServicesShareAtListing}% at listing. It also owns ${PF.hotelKeysCompleted} hotel keys on or next to its office parks and a 100 MW solar park that supplies its tenants.` },
    { p: `A REIT must pay out at least 90% of its net distributable cash flow (NDCF). Rent comes in at the SPVs; after property costs, fees, cash tax and SPV interest, the SPVs pass the cash up to the trust as interest, dividends and repayment of loans from the trust; the trust pays its own interest and distributes the rest. In FY26 that was **₹${n0(Y.distribution)} cr, ₹${n2(Y.dpu)} a unit**. The manager, Embassy Office Parks Management Services, is owned 51% by the Embassy group sponsor and 49% by Blackstone entities; it earns 3% of office rent as a property management fee and 1% of distributions as a REIT fee.` },
    { exhibit: { type: 'table', title: 'The portfolio at a glance (Jun-2026)', head: ['Item', 'Value'], rows: [
      ['Leasable area', `${PF.areaMsf} msf (${PF.completedMsf} msf completed)`], ['Occupancy', `${PF.occupancyArea}% by area, ${PF.occupancyValue}% by value`], ['Weighted average lease expiry (WALE)', `${PF.wale} years`],
      ['In-place vs market rent (offices)', `₹${PF.inPlaceRent} vs ₹${PF.marketRent} psf a month (${PF.mtmPct}% below market)`], ['Gross asset value (Mar-2026)', `₹${n0(Y.gav)} cr; offices 93%, hotels 7%`], ['Tenants', `${PF.occupiers}; GCCs ${PF.gccShareRentals}% of rent`],
      ['Hotels', `${PF.hotelKeysCompleted} keys operating, ${PF.hotelKeys - PF.hotelKeysCompleted} under construction`], ['Units outstanding', '94.79 crore'],
    ], source: `${S.q1} p40-42; ${S.q4} p35` } },
    { exhibit: { type: 'table', title: 'Top five tenants (share of gross rent, Jun-2026)', head: ['Tenant', 'Sector', 'Share of rent'], rows: PF.topTenants.map(t => [t[0], t[1], `${t[2]}%`]), source: `${S.q1} p41` } },
    { callout: '**What you own:** a claim on rent from large Bengaluru campuses let to multinationals on long leases with contracted rent escalations. It is closer to a bond with growth than to a property developer: no land bank to monetise, no flats to sell.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Seven years of buying and building: completed area up 75% and asset value up 123% since listing',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], rows: C.history.map(h => [h[0], h[1], h[2]]), source: `${S.q4} p6; ${S.q1}; ${S.ar} p5` } },
    { p: `Since listing (to Mar-2026) completed area rose from ${C.sinceListing.completedFrom} msf to ${C.sinceListing.completedTo} msf, GAV from about ₹31,600 cr to ₹${n0(C.sinceListing.gavTo)} cr, in-place rent from ₹${C.sinceListing.rentFrom} to ₹${C.sinceListing.rentTo} psf a month, and cumulative distributions passed ₹${n0(C.sinceListing.cumDistributions)} cr. The REIT reports a 12% annualised total return to unitholders from the ₹300 IPO price. Blackstone, a co-sponsor, has sold all its units (none at Mar-2026, AR FY26 note 13) but its entities still own 49% of the manager.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India\'s office market is now driven by global capability centres, and listed REITs have become a mainstream asset class',
  blocks: [
    { bullets: D.industry.points },
    { p: 'Five office REITs were listed at 30-Sep-2026. Embassy is the largest by area. Mindspace and Brookfield India are the two with a five-year trading record; Knowledge Realty Trust listed in Aug-2025 and Bagmane Prime Office in May-2026. Their yields set the market price of Indian office rent: at 30-Sep-2026 trailing yields were about 5.0% (Mindspace), 6.5% (Brookfield) and 5.9% (Embassy).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Embassy?', title: 'Yes: Embassy is leasing above market rent and occupancy is rising, though Pune and the hotels lag',
  blocks: [
    { exhibit: { type: 'table', title: 'Sector tailwind vs Embassy\'s numbers', head: ['Tailwind', 'Evidence at Embassy', 'Verdict'], rows: [
      ['GCC expansion', `${Q.gccShare}% of Q1FY27 leasing; 86% of new leasing from new tenants; ${Q.aiShare}% from AI-related firms`, 'Reaching'],
      ['Rent growth', `New leases ${Q.newLeaseSpread}% above previous rent and ${Q.premiumToMarket}% above market; renewals +${Q.renewalSpread}%; FY26 re-leasing +24%`, 'Reaching'],
      ['Occupancy recovery', `87% (FY25) to 90% (FY26); guided 92-93% in FY27; 4.6 msf still vacant`, 'Partly'],
      ['Bengaluru demand', 'Manyata leasing at over ₹125 psf a month, about 20% above market (Axis, 31-Jul-2026, from the call)', 'Reaching'],
      ['Pune and NCR', 'Pune 59% occupied (Quadron 24%); Noida 93%', 'Not reaching Pune'],
      ['Lower rates', 'Average cost of debt 7.25% in FY26 from 7.90%; Q1FY27 new debt 7.46%; 44% of debt matures in FY27-29 (BoB Capital)', 'Mixed'],
    ], source: `${S.q1} p2-3, p14, p27-28; ${S.ar}; broker notes 31-Jul-2026` } },
    { callout: '**Verdict:** the demand tailwind reaches Embassy\'s Bengaluru and Mumbai assets clearly. The two drags are its own: Pune vacancy and the cost of the debt that funds growth.' },
  ],
};

const portfolio = {
  id: 'portfolio', nav: 'Office portfolio', kicker: 'Segment: commercial offices', title: 'Manyata and TechVillage are 59% of value and 95%+ let; Pune is the only real problem',
  blocks: [
    { exhibit: { type: 'table', title: 'Office assets (Jun-2026)', head: PF.assetsHead, rows: PF.assets.map(a => [a[0], n1(a[1]), n1(a[2]), `${a[3]}%`, a[4] ?? '–', a[5] ?? '–', n0(a[6])]), source: `${S.q1} p42. GolfLinks at the REIT's 50%; Mumbai, Pune and Noida rows are sums of the listed assets (rent shown for the largest)` } },
    { p: `Bengaluru holds 75% of value: Embassy Manyata (14.6 msf completed, 93% let, rent ₹98 vs ₹105 market) and Embassy TechVillage (9.2 msf, 96%, rent ₹90 vs ₹105, 16% below market) are the engine. Mumbai's three assets are full and earn an average ₹197 psf (₹118-327). Pune is the weak spot: 6.4 msf at 59% occupancy, with Quadron at 24% and rents already at or above market, so vacancy is the issue, not price. Chennai (Embassy Splendid TechZone, bought in 2024) is 92% let. The 6.2 msf under construction is about 60% pre-let for deliveries in the next two years.` },
    { callout: '**So what:** most of the growth we forecast comes from three things in Bengaluru: leasing the remaining vacancy at Manyata (including the refurbished Block H1), marking TechVillage rents to market on renewal, and new pre-let blocks. Pune is an option, not in our numbers beyond slow improvement.' },
  ],
};

const hotels = {
  id: 'hotels', nav: 'Hotels & solar', kicker: 'Segments: hospitality and solar', title: 'Hotels are 7% of value and growing; the Four Seasons exit is a small risk, the new Hiltons a small gain',
  blocks: [
    { exhibit: { type: 'table', title: 'Hotels (Jun-2026)', head: ['Hotel', 'Keys', 'Occupancy', 'Note'], rows: C.hotels.items.map(h => [h[0], h[1], h[2] == null ? '–' : `${h[2]}%`, h[3] || '–']), source: `${S.q1} p3, p7, p42` } },
    { p: `Hotel NOI grew ${C.hotels.q1HotelNoiGrowth}% in Q1FY27 with occupancy at ${C.hotels.q1Occupancy}% (+100 bp) and ADR +5%. The 211-key Hilton Garden Inn at TechVillage opened on 30-Jun-2026 and achieved ADR above ₹19,000 in its first month; the 318-key Hilton and a convention centre follow. Four Seasons will stop managing the 230-key hotel at Embassy One on 28-Feb-2027 (33% occupied). The 100 MW solar park generated 44 million units in Q1 and a stabilised quarterly NOI of ₹23 cr.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive advantage', title: 'A real but narrow moat: the best-located campuses in Bengaluru and a low cost of capital',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], rows: D.moat, source: 'Company presentations; GAM Research' } },
    { callout: '**Honest verdict:** office space is not unique, but large, amenity-rich campuses near Bengaluru\'s talent pools are hard to replicate and tenants pay a premium for them. That is a location moat, not a pricing monopoly: rents follow the market, and Pune shows what happens when the location is not first choice.' },
  ],
};

module.exports = { business, history, industry, tailwind, portfolio, hotels, moat };
