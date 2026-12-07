// JSW Cement report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JSWCEMENT.ctx');
const { C, D, n0, n1, bld, EPT, yr, Q1 } = X;
const CAP = C.capacity, A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A slag-based cement maker: India\'s largest GGBS producer, a South-and-East cement brand, and since Mar-2026 a new entrant in the North',
  blocks: [
    { p: `JSW Cement is the JSW group's cement company (promoter group 72%). It started in 2009 with a simple idea: JSW Steel's blast furnaces produce millions of tonnes of granulated slag, which can be dried and ground into GGBS (a cement substitute in concrete) or blended with clinker to make Portland slag cement, using far less clinker (the energy- and CO2-heavy part of cement) than ordinary OPC. Its grinding units sit next to JSW Steel at Vijayanagar (Karnataka) and Dolvi (Maharashtra); clinker comes from its own kilns at Nandyal (Andhra Pradesh), Shiva Cement (Odisha) and, since Mar-2026, Nagaur (Rajasthan), plus a joint-venture kiln in Fujairah (UAE). FY26: revenue ₹${n0(A26.revenue)} cr on ${n1(A26.totalMt)} MT sold (cement ${n1(A26.cementMt)} MT at ₹${n0(A26.cementNsr)}/t, GGBS ${n1(A26.ggbsMt)} MT at ₹${n0(A26.ggbsNsr)}/t, clinker ${n1(A26.clinkerMt)} MT), RMC ₹${n0(A26.rmcRevenue)} cr; clinker-to-cement ratio ${A26.clinkerFactor}% (industry ~70%); CO2 intensity 268-269 kg/t, the lowest in Indian cement (company). Capacity: ${CAP.now}` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from', head: ['Part', 'What it is', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'AR FY26 (Form AOC-1, notes 9 and 38, KPI page); Q4FY26 call (21-May-2026); Q1FY27 call (14-Aug-2026); Aug-2026 presentation' } },
    { pair: [
      { type: 'column', title: 'Volume sold: 10.5 MT (FY23) → 14.0 MT (FY26) → 16.5 MT (FY27E)', unit: 'Volume sold, cement + GGBS + clinker (MT)', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E'], series: [{ name: 'Volume', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(f => yr(f).totalMt), Math.round(bld[0].vol * 100) / 100], fmt: 'n1' }], labels: 'all', source: 'Abridged prospectus (FY23-FY25); AR FY26; GAM estimate FY27E' },
      { type: 'column', title: 'Grinding capacity: 16.3 MTPA (Mar-23) → 24.1 (Mar-26) → 43.3 approved → 68.3 potential', unit: 'Grinding capacity incl. GGBS (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'Abridged prospectus (FY23-FY25); Aug-2026 presentation p.14 (plan)' },
    ] },
    { p: `**Costs decide the margin.** Per tonne in Q1FY27 (company presentation): raw materials plus power and fuel ₹2,125 (fuel ₹1.80 per Mcal after ₹1.49 in Q4FY26; India operations), logistics ₹1,091 (lead distance 285 km), employees ₹257 and other expenses ₹726 (incl. ~₹33 cr of North marketing). Slag is bought from JSW Steel under a five-year contract (from Oct-2024) with a price reset every 2.5 years; GGBS needs only drying and grinding, so its cost is mostly power and freight. Green power was ~30% of the mix in Q1FY27 (target '60% plus' from Q3FY27).` },
    { callout: '**So what:** JSW Cement is two businesses on one balance sheet. GGBS is a near-monopoly by-product business with steady prices and modest capital needs, but its growth depends on ready-mix concrete and on slag from a related party. Cement is a mid-sized regional business (South and East) now buying its way into the North and Central India with new plants. The investment case rests on the second turning into the first\'s quality.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From one slag grinding unit (2009) to 24 MTPA, a pre-IPO CCPS round, and an IPO in Aug-2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'Aug-2026 presentation (journey); AR FY26 (notes 9, 19, 29, 39); Q4FY26 presentation p.30-31; Q3FY26 presentation; Q1FY27 call; abridged prospectus' } },
    { callout: `**Pattern:** JSW Cement grows by building next to JSW Steel or next to its own limestone, not by buying. The two financial events that distort the history are the CCPS (booked as a liability at fair value, so FY23-FY26 profits carry ₹134-1,466 cr of non-cash charges) and the IPO (shares 98.6 cr → 136.3 cr). Shiva Cement, bought in FY17, has never made money: ₹125.5 cr loss in FY26, net worth −₹22 cr, kept going by ₹303 cr of loans from the parent.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +6-8% a year, capacity growing as fast; GGBS grows faster but is tied to ready-mix concrete',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for JSW Cement'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** cement demand is good, but supply keeps pace, and JSW is entering the North just as the incumbents add capacity there. Its edge is GGBS, where it has little competition: the risk there is not rivals but demand (ready-mix concrete activity, infrastructure) and slag supply.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction and green-building tailwinds reach JSW Cement\'s shareholders? Volume yes; margin only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JSW Cement', 'Verdict'], wide: [1], rows: [
      ['Infrastructure and RMC (GGBS end-use)', 'GGBS +12% in FY26; 29 large infrastructure project approvals in Q1FY27; but RMC closures and aggregate shortages cut Q1FY27 growth to 2.6%', 'Reaches it, unevenly'],
      ['Housing (cement trade sales)', 'Trade share 51% of cement; ex-North cement +8% in Q1FY27 vs ~6% for its markets', 'Reaches it'],
      ['North India growth (~11% in Q1FY27)', 'Nagaur at 55% → 68% utilisation in its first quarter', 'Reaches it in volume; margin after the start-up'],
      ['Decarbonisation / green cement', 'Lowest CO2 intensity in Indian cement (268-269 kg/t); clinker factor ~51-55%', 'Helps tenders and ESG ratings; no visible price premium'],
      ['GST cut on cement (28% → 18%, Sep-2025)', 'Passed on to buyers; prices flat since', 'Neutral for margin'],
      ['State incentives for new plants', 'Rajasthan ~₹50 cr a year for three years (not yet booked); West Bengal revoked several incentive schemes in 2025 (AR FY26)', 'Mixed'],
    ], source: 'Q4FY26 call (21-May-2026); Q1FY27 call (14-Aug-2026) and presentation; AR FY26' } },
    { callout: `**Verdict:** volume growth reaches JSW Cement in full (+11% in FY26, +15% in Q1FY27). Margin is another matter: operating EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25, ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.opEbitdaPerT)} in Q1FY27, below the large peers, and the green-cement advantage has not shown up in price.` },
  ],
};

module.exports = { business, history, industry, tailwind };
