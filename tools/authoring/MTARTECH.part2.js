// MTAR Technologies report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./MTARTECH.ctx');
const { C, D, BUS, n0, n1 } = X;
const s26 = BUS.sectorsFy26, sq = BUS.sectorsQ1fy27, tc = BUS.topCustomer;

const business = {
  id: 'business', nav: 'What MTAR does', kicker: 'The business', title: 'A precision machine shop for four strategic markets, with one customer buying almost three-quarters of the output',
  blocks: [
    { p: `MTAR Technologies machines, fabricates and assembles high-precision parts in seven units around Hyderabad. It reports one business segment, but its presentations split revenue into four sectors. In FY26: **clean energy - fuel cells, hydel and others** ₹${n0(s26.clean)} cr (70%), almost all solid-oxide fuel-cell hot boxes and assemblies for Bloom Energy; **products and others** ₹${n0(s26.products)} cr (15%: ball screws, roller screws, water-lubricated bearings, enclosures and other import substitutes); **aerospace and defence** ₹${n0(s26.aero)} cr (12%: ISRO liquid-propulsion engines and launch-vehicle modules, LCA Tejas actuators, MNC aerospace parts for Thales, GKN, IAI, Rafael, Elbit); and **civil nuclear** ₹${n0(s26.nuclear)} cr (3%: fuel-handling machines, coolant-channel assemblies and reactor-core parts for NPCIL and the fast-breeder programme).` },
    { exhibit: { type: 'table', title: 'Revenue by sector (₹ crore)', head: ['Sector', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27', 'Share, Q1FY27'], rows: [
      ...[['Clean energy - fuel cells, hydel & others', 'clean'], ['Products & others', 'products'], ['Aerospace & defence', 'aero'], ['Clean energy - civil nuclear', 'nuclear']].map(([name, key]) => [name, ...X.SG.annual.map(r => n1(r[key])), n1(sq[key]), `${Math.round(sq[key] / X.Q1.revenue * 100)}%`]),
      { hl: true, cells: ['**Revenue from operations**', ...X.SG.annual.map(r => `**${n1(r.revenue)}**`), `**${n1(X.Q1.revenue)}**`, '**100%**'] },
    ], source: 'Q1FY27 investor presentation (Jul-2026), slides 7-10; sectors sum to revenue within ₹0.7 cr (rounding in the slides).' } },
    { callout: `**How it makes money:** MTAR is a build-to-print and build-to-specification supplier. It wins a part through first-article qualification, then supplies volumes under long-term contracts; margins come from precision, special processes (it runs a NADCAP-accredited special-process facility) and the cost of switching a qualified supplier. ${n0(BUS.exportShare.FY26)}% of FY26 revenue was exported. One customer bought ₹${n0(tc.FY26)} cr, ${n1(tc.shareFy26)}% of FY26 revenue (${n1(tc.shareFy25)}% in FY25) (AR FY26 note 40). The note does not name it; given the size of the fuel-cell business, it can only be Bloom Energy (our inference).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty-five years of strategic engineering; five years as a listed company that has lived through one boom-bust already',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['Date', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1970', 'Founded in Hyderabad to supply India\'s nuclear, space and defence programmes', 'Decades of ISRO, NPCIL and DRDO work; small revenue'],
      ['c.2010', 'Export strategy and the fuel-cell relationship begin (management: "the vision laid out way back in 2010"; "15+ years" in solid-oxide fuel cells)', 'Exports become the majority of revenue'],
      ['Mar-2021', 'IPO at ₹575 a share; listed on NSE and BSE', 'Equity ₹225 cr → ₹477 cr in FY21'],
      ['FY23', 'First Bloom boom: revenue +78%, EBITDA margin 26.8%', 'EPS ₹33.6, the peak until FY27'],
      ['FY24-FY25', 'Bloom orders pause; revenue flat; margin 18-19%', 'EPS ₹18.2 / ₹17.2; stock fell to ~₹1,260 (Mar-2025)'],
      ['Jan-2025', 'Dedicated aerospace facility commissioned; NADCAP special-process facility', 'MNC aerospace parts move to volume in FY26-27'],
      ['FY26', 'Record order inflow ₹2,453 cr; first SLB data-centre order', 'Revenue +30%; order book ₹2,582 cr at Mar-2026'],
      ['13-May-2026', 'FY27 guidance raised from 50% to 80% revenue growth, 24% EBITDA margin', 'Stock peaked at ~₹8,715 in Jun-2026'],
      ['Q1FY27', 'Record ₹2,895 cr order inflow incl. ₹504 cr Kaiga 5&6 nuclear order; ~₹3,100 cr of orders announced on 30-Jul-2026', 'Order book ₹5,143 cr at 30-Jun-2026'],
      ['26-Aug-2026', '₹126.74 cr NPCIL refurbishment orders (RAPS-4, MAPS-2)', 'Nuclear order book above ₹775 cr'],
    ], source: 'Company presentations and call transcripts (May and Jul-2026); AR FY26; exchange filing of 26-Aug-2026 as reported; Screener.in' } },
    { callout: 'The lesson of FY24-FY25 matters for valuation. The market paid 100-160x forward earnings for MTAR in 2023-24 because those earnings had halved, and 20-25x in 2025 when it doubted the recovery. Our house rule takes the median across both, which is why we test the result against narrower windows later.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: D.industry.title,
  blocks: [
    { p: D.industry.p1 },
    { p: D.industry.p2 },
    { exhibit: { type: 'table', title: 'MTAR\'s markets and who else serves them', head: ['Market', 'Buyer', 'What MTAR supplies', 'Other suppliers (as we understand it)'], wide: [2, 3], rows: [
      ['Solid-oxide fuel cells', 'Bloom Energy (US)', 'Hot boxes, assemblies, electrolyser parts', 'At least one other vendor; Bloom also makes in-house (management: MTAR holds "a majority of the share")'],
      ['Civil nuclear', 'NPCIL, BHAVINI/IGCAR, EPC contractors', 'Fuel-handling machines, coolant-channel and core assemblies', 'Larsen & Toubro, Godrej & Boyce, Walchandnagar (heavy equipment); MTAR cites a 60-70% share of its orders'],
      ['Space', 'ISRO', 'Vikas and cryogenic engine assemblies, launch-vehicle modules', 'HAL, Godrej Aerospace, Walchandnagar, others'],
      ['Defence and MNC aerospace', 'HAL / ADA programmes; Thales, GKN, IAI, Rafael, Elbit', 'Actuators, structures, engine parts, storage boxes', 'Azad Engineering, Data Patterns (electronics), PTC Industries (materials), many build-to-print shops'],
      ['Data-centre infrastructure, oil & gas', 'SLB; Weatherford', 'Sheet-metal assemblies; whipstock assemblies', 'New for MTAR in FY26-27'],
    ], source: 'Company presentations and calls (May / Jul-2026); AR FY26; GAM Research (competitor list is our understanding, not company disclosure)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach MTAR? Data-centre power: yes, directly. Nuclear: yes, from H2FY27. Defence: slowly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach MTAR?', 'Evidence'], wide: [2], rows: [
      ['US data-centre power demand (on-site fuel cells)', 'Yes, now', `Clean-energy order book ₹${n0(X.Q1.orderBookCleanEnergy)} cr at 30-Jun-2026; Q1FY27 fuel-cell revenue +110% YoY; Phase 3 capacity by Mar-2027`],
      ['India\'s nuclear build-out (100 GW by 2047)', 'Yes, from H2FY27', `Nuclear order book ₹${n0(X.Q1.orderBookNuclear)} cr (Jun-2026), above ₹775 cr after the Aug-2026 order; Q1FY27 nuclear revenue only ₹3 cr`],
      ['Defence indigenisation, LCA Tejas Mk-1A, AMCA', 'Partly', 'Actuator opportunity ₹140-150 cr (MD); AMCA test-box order; L1 on a fuselage door assembly'],
      ['Global aerospace backlogs', 'Yes, small', 'MNC first articles moving to volume; management expects A&D revenue to double in FY27 from ₹104 cr'],
      ['Data-centre racks / enclosures (beyond fuel cells)', 'Early', 'SLB first order ₹45 cr, potential 8 sets a year'],
    ], source: 'Q1FY27 presentation and call (30-Jul-2026); Q4FY26 call (13-May-2026); exchange filing (26-Aug-2026); fuel-cell growth: Motilal Oswal (30-Jul-2026)' } },
    { callout: `**Verdict:** this is the rare case where a global theme reaches a small Indian company's P&L directly and fast. ${D.industry.tailwind[2]} The tailwind is real; its owner is the customer, not MTAR.` },
  ],
};

module.exports = { business, history, industry, tailwind };
