// Mindspace REIT part 3: portfolio and leasing, development pipeline, moat.
const X = require('./MINDSPACE.ctx');
const { C, n0, n1 } = X;
const PF = C.portfolio, E = C.expiries, PL = C.pipeline;
const S = { q1: 'Q1FY27 investor presentation (5-Aug-2026)', corp: 'Q1FY27 corporate presentation (21-Aug-2026)', call: 'Q1FY27 earnings call (6-Aug-2026)' };
const acq = C.acquisitions;

const portfolio = {
  id: 'portfolio', nav: 'Portfolio & leasing', kicker: 'Segment: office parks', title: `Rent ${PF.mtmPct}% below market and the two Chennai parks half let: the growth is already in the buildings`,
  blocks: [
    { p: `Hyderabad is the core: 17.1 msf, with Mindspace Madhapur (89% owned by the REIT) the largest park, 93% committed and rent of about ₹80 psf a month against deals now signed at about ₹132 (CEO). The Mumbai region (16.5 msf: Airoli East and West, Malad, Worli, BKC) is 92% committed and earns the highest rents; Pune (6.3 msf) is 99% let. **Chennai is the open question**: 6.3 msf, 71% committed and 65% economically occupied, because Commerzone Pallikaranai (${acq[0].occ}% committed, 55.1% economic at June) and One Radial (${acq[1].occ}% and 55.0%) came with 1.45 msf of vacancy. Management is "reasonably confident" of letting it by March 2027.` },
    { exhibit: { type: 'table', title: 'Lease expiries: rent at expiry against ₹96.8 market rent', head: ['', 'Area (msf)', 'Share of rent', 'Rent at expiry (₹ psf pm)', 'Below market'], rows: [
      ['Rest of FY27', n1(E.FY27rest[0]), `${E.FY27rest[1]}%`, n1(E.FY27rest[2]), `${n0((PF.marketRent / E.FY27rest[2] - 1) * 100)}%`],
      ['FY28', n1(E.FY28[0]), `${E.FY28[1]}%`, n1(E.FY28[2]), `${n0((PF.marketRent / E.FY28[2] - 1) * 100)}%`],
      ['FY29', n1(E.FY29[0]), `${E.FY29[1]}%`, n1(E.FY29[2]), `${n0((PF.marketRent / E.FY29[2] - 1) * 100)}%`],
    ], source: `${S.q1} p9, p70. Below market = portfolio market rent ÷ rent at expiry − 1 (our arithmetic; market rent differs by park)` } },
    { p: `Leases covering 17.6% of rent expire between now and March 2029, at rents 12-32% below the portfolio's market rent. Management has about 67% visibility on re-letting the 2.2 msf of FY27 expiries and expects 0.9 msf of exits. Gross leasing was ${C.q1fy27.grossLeasingMsf} msf in Q1FY27 at a ${C.q1fy27.releaseSpread}% re-leasing spread, after ${C.fy26.grossLeasingMsf} msf and ${C.fy26.releaseSpread}% in FY26. Contracted escalations add to rent without any re-letting.` },
    { exhibit: { type: 'table', title: 'The Q1FY27 acquisitions', head: ['Asset', 'Area (msf)', 'Price (₹ cr)', 'Value (₹ cr)', 'Committed / economic occupancy, Jun-2026'], rows: [
      ['Commerzone Pallikaranai (100%)', n1(acq[0].msf), n0(acq[0].gpcBn * 100), n0(acq[0].gavBn * 100), `${acq[0].occ}% / 55.1%`],
      ['One Radial (51%; 49% with 360 ONE affiliates)', n1(acq[1].msf), `${n0(acq[1].gpcBnFor100 * 100)} (100%)`, `${n0(acq[1].gavBnFor100 * 100)} (100%)`, `${acq[1].occ}% / 55.0%`],
    ], source: 'Q4FY26 presentation p8-9; Q1FY27 investor presentation p7, p69' } },
    { callout: '**So what:** most of our FY28-FY29 revenue growth needs no new building beyond what is already pre-let: Chennai lease-up, escalations and re-pricing of expiring leases. That makes the forecast more predictable than a development story, and it is why Mindspace trades at a lower yield than its peers.' },
  ],
};

const development = {
  id: 'development', nav: 'Development pipeline', kicker: 'Development', title: '10.2 msf under construction or planned, mostly pre-let, with ₹5,415 cr still to spend',
  blocks: [
    { exhibit: { type: 'table', title: 'Projects (Jun-2026)', head: ['Project', 'Area (msf)', 'Completion', 'Cost (₹ cr)', 'Status'], rows: [...PL.deliveries, ...PL.later].map(r => [r[0], n1(r[1]), r[2], n0(r[3] / 10), r[4] || '–']), source: `${S.q1} p11-16` } },
    { p: `${PL.fy27DeliveriesMsf} msf is due in FY27, of which the two Madhapur redevelopments (3.2 msf replacing 0.7 msf of old buildings) are 84-100% pre-let to GCCs. The data-centre shells at Airoli are pre-committed to Princeton Digital Group and the hotel buildings to Chalet Hotels, a K Raheja group company (a related party). Balance capex is **₹${n0(PL.balanceCapexMn / 10)} cr** (${PL.capexSplit}). Management expects **₹1,700-1,800 cr of extra NOI over three years** from leasing vacant space, ramping up the acquisitions, deliveries, escalations and re-pricing. New projects announced: ${PL.newAnnounced}.` },
    { callout: '**Our read:** the pipeline is mostly pre-let and on land the REIT owns, so the risk is cost and timing, not demand. The catch is funding: ₹5,415 cr of capex against ₹408 cr of undrawn lines means more debt, and interest is capitalised only until a building is delivered.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive advantage', title: 'A real but narrow moat: large integrated parks in Hyderabad and Mumbai, and a sponsor that keeps building',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Strength'], rows: [
      ['Location and scale', 'Madhapur sits in the Hitec City cluster where institutional vacancy is below 2% (management); Airoli serves the Navi Mumbai IT corridor', 'Strong'],
      ['Tenant stickiness', `WALE ${PF.wale} years; GCC tenants fit out heavily and rarely move; top ten tenants ${PF.top10Share}% of rent`, 'Moderate'],
      ['Rent below market', `${PF.mtmPct}% (Hyderabad ${PF.hydMtmPct}%): renewals raise rent without new capital`, 'Strong (for now)'],
      ['Cost of capital', `AAA rating; ${C.debt.cost}% average cost; units trade at a ~5% trailing yield, lowest of the three seasoned office REITs`, 'Moderate'],
      ['Sponsor pipeline', 'K Raheja Corp builds and sells assets to the REIT (three in Jan-2026); also an agency risk', 'Two-sided'],
      ['Pricing power', 'Rents follow the market; Chennai shows that a new park in a weaker micro-market takes time to let', 'Weak'],
    ], source: `${S.q1}; ${S.call} p9-11; GAM Research` } },
    { callout: '**Honest verdict:** office space is not unique, but large, amenity-rich parks next to Hyderabad\'s talent pool are hard to replicate, and tenants pay for them. That is a location moat, not a pricing monopoly; it earns a GREEN for competitive position, with Chennai as the test of whether the platform can lift weaker assets.' },
  ],
};

module.exports = { portfolio, development, moat };
