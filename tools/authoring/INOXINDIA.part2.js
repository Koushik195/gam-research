// INOX India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./INOXINDIA.ctx');
const { C, D, SA, SQ, QL, n0, Q1, FY26 } = X;
const PR = C.profile, A26 = SA.at(-1);
const sh = v => Math.round(v / A26.ti * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s largest cryogenic-equipment maker: tanks that keep gases liquid, sold mostly abroad',
  blocks: [
    { p: `Gases such as oxygen, nitrogen, argon and natural gas are cheapest to store and move as liquids, but only at very low temperatures (about −162°C for LNG, −183°C for oxygen, colder for hydrogen and helium). INOX India (brand INOXCVA) makes the vacuum-insulated equipment that keeps them cold: storage tanks up to 15 lakh litres, transport tanks and semi-trailers, ISO tank containers, vaporisers and cryogenic piping, small liquid cylinders, LNG fuel tanks for trucks and ships, LNG fuelling stations and small LNG terminals. It also builds one-off systems for science (cryostat parts for the ITER fusion reactor in France, modules for CERN), launch-pad tanks for space companies, single-use refrigerant cylinders (over 2 million in FY26) and stainless-steel beer kegs (61,000 in FY26). Plants: Kalol, Kandla SEZ, Savli and Silvassa, with a fifth near Kandla port for ultra-large tanks due by Dec-2026/Jan-2027. In FY26 ${n0(FY26.overseas / (FY26.india + FY26.overseas) * 100)}% of standalone revenue came from outside India (AR FY26 note 40).` },
    { pair: [
      { type: 'hbar', title: `Industrial Gas: ${sh(A26.ig)}% of FY26 total income`, unit: 'FY26 total income by vertical (₹ crore)', x: ['Industrial Gas', 'LNG', 'Cryo-Scientific', 'Others (kegs)'], series: [{ name: 'FY26', values: [A26.ig, A26.lng, A26.csd, A26.oth], fmt: 'num' }], labels: 'all', source: 'AR FY26 (verticals; total income incl. other income)' },
      { type: 'stacked', title: 'Exports were 56-62% of each quarter\'s total income', unit: 'Total income by market (₹ crore)', x: QL, series: [{ name: 'Export', values: SQ.map(q => q.exp), fmt: 'num' }, { name: 'Domestic', values: SQ.map(q => q.dom), fmt: 'num' }], minLabel: 60, source: 'Q1FY27 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'INOX India at a glance (FY26 unless stated)', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Industrial Gas (IG)', `₹${n0(A26.ig)} cr: storage and transport tanks, ISO containers, cylinders, Cryoseal liquid cylinders, disposable refrigerant cylinders; >300 transport tanks and semi-trailers in FY26; launch-pad tanks for a US space company`],
      ['LNG', `₹${n0(A26.lng)} cr: truck fuel tanks, semi-trailers (250+ on Indian roads), ~70 fuelling stations awarded, small LNG terminals (Bahamas), marine fuel tanks (Cochin Shipyard)`],
      ['Cryo-Scientific (CSD)', `₹${n0(A26.csd)} cr: ITER cryostat panels and thermal shields; CERN modules (order in Q1FY27); defence LOX tanks`],
      ['Others', `₹${n0(A26.oth)} cr, mainly kegs (₹26 cr; approved by Heineken, AB InBev and Molson Coors)`],
      ['Customers', 'Industrial-gas majors, gas distributors and PSUs (BPCL, Gujarat Gas, Sabarmati Gas), space companies, science institutions; ~9% of revenue to INOX Air Products, a family company (AR FY26)'],
      ['Order book', `₹${n0(Q1.orderBook)} cr at Jun-2026 (1.1x FY26 revenue), ₹${n0(Q1.exportBacklog)} cr of it exports`],
      ['People', PR.employees],
    ], source: 'AR FY26; Q4FY26 call (13-May-2026); Q1FY27 presentation and call (4-Aug-2026)' } },
    { callout: '**So what:** INOX is a precision fabricator of stainless-steel pressure vessels with deep know-how in vacuum insulation and welding. Most products are engineered to order, so revenue follows the order book and the timing of big projects. The business is spread across many end-markets, which is why growth has been steady, but no vertical is large enough to make the company a price-setter worldwide.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Fifty years in cryogenics; a family IPO in 2023 that raised no new money',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1976', 'Incorporated in Gujarat (CIN L99999GJ1976PLC018945); controlled by the Jain family, whose INOX Air Products (industrial gases) is under common control', 'Industrial-gas tanks for the Indian market'],
      ['1999', 'Hydrogen equipment ("INOX did it in 1999", Q1FY27 presentation)', 'Technology base for space and hydrogen work'],
      ['Nov-2018 / FY20', 'Assets of the US subsidiary Cryogenic Vessels Alternatives (CVA) sold to Taylor-Wharton with a 10-year US non-compete; CVA wound up in FY20', 'Losses written off in FY19; INOX cannot make or distribute in the US until Nov-2028'],
      ['FY25-FY26', 'ITER (France) cryostat work at scale; repeat orders in Q4FY26', 'Cryo-Scientific ₹79 cr (FY24) to ₹228 cr (FY25 and FY26)'],
      ['Dec-2023', 'IPO: 2.21 cr shares sold by the promoter family at up to ₹660 (~₹1,459 cr), no new shares', 'No change to the company\'s cash or share count (9.08 cr shares); promoters 75%'],
      ['FY25-FY26', 'Savli plant (cryogenic tanks and kegs) built; LNG trailers leased in Brazil', 'Capex ₹125 cr and ₹106 cr; depreciation up from ₹18 cr (FY24) to ₹34 cr (FY26)'],
      ['FY26', 'US arbitral award to Taylor-Wharton America (₹8.5 cr of costs) for breaching the non-compete through a storage agency; final CVA settlement received (₹5.2 cr)', 'Net exceptional charge ₹3.3 cr'],
      ['Q4FY26-Q2FY27', 'Orders above ₹1,000 cr from one US private space company; AS9100D aerospace certification', 'Order book to ₹1,686 cr (Jun-2026)'],
      ['Dec-2026/Jan-2027', 'Kandla ultra-large tank plant due to start (7 acres, 30-year lease, 2.5 km from the port)', 'Can build tanks 8-9 m wide, 60 m long, 500 t'],
    ], source: 'AR FY26 (notes 18, 35; board\'s report); Q4FY26 and Q1FY27 calls; IPO notes (Dec-2023)' } },
    { callout: '**Corporate actions:** no equity has been issued since the IPO, which was entirely an offer for sale; shares outstanding are 9,07,63,500 of ₹2 each. Dividends of ₹2 a share were paid for FY25 and FY26. ESOP grants are small (3.65 lakh options in Aug-2023, under 10,000 since; ₹3.9 cr expense in FY26). The open governance items are the related-party sales to INOX Air Products and the US non-compete.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a ~US$14 bn global market growing ~9% a year, with LNG and space as the swing factors',
  blocks: [
    { p: D.industry.demand },
    { pair: [
      { type: 'stacked', title: 'Quarterly total income by vertical: IG carried growth; LNG fell in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Industrial Gas', values: SQ.map(q => q.ig), fmt: 'num' }, { name: 'LNG', values: SQ.map(q => q.lng), fmt: 'num' }, { name: 'Cryo-Scientific', values: SQ.map(q => q.csd), fmt: 'num' }, { name: 'Others', values: SQ.map(q => q.oth), fmt: 'num', color: '#8a8f98' }], minLabel: 40, source: 'Company presentations (Q2/Q3FY26 from chart labels)' },
      { type: 'column', title: `Order book: ₹1,457 cr (Dec-25) to ₹${n0(Q1.orderBook)} cr (Jun-26)`, unit: 'Order book at period end (₹ crore)', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls; Eastern Financiers (Dec-2025)' },
    ] },
    { exhibit: { type: 'table', title: 'Who INOX competes with', head: ['Who', 'What'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'INOX calls (13-May and 4-Aug-2026); AR FY26 note 35; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach INOX? Space and industrial gas, yes; LNG and hydrogen, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Private space launches (US)', 'Yes, from FY27', 'Probably', '>₹1,000 cr of orders from one customer; deliveries by end-FY28; Chart Industries the only named rival (Q1FY27 call)'],
      ['Industrial gas capacity (steel, healthcare, electronics)', 'Yes', 'Yes', 'IG total income ₹685 cr (FY23) to ₹874 cr (FY26); non-aerospace IG growth guided at 15-18%'],
      ['Semiconductor fabs in India', 'Small', 'Small', 'Orders from Micron, Tata (Dholera, Assam); ~₹30 cr Dholera order in Q1FY27'],
      ['LNG as a truck and marine fuel', 'Partly', 'Partly', 'LNG revenue doubled in FY26 on the Bahamas terminal, but truck demand is slow (~1,500 LNG trucks in India) and Q1FY27 LNG revenue fell 16%'],
      ['Big science (fusion, particle physics)', 'Yes', 'Yes', 'ITER repeat orders; first CERN order (Q1FY27)'],
      ['Hydrogen, data-centre cooling', 'Not yet', 'No', 'MoU for liquid-nitrogen data-centre cooling; commercialisation "at least 1 to 1.5 years" away (Q1FY27 call)'],
    ], source: 'Company calls (13-May and 4-Aug-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach INOX\'s order book, and the space orders are a genuine step-up. But they arrive as large, lumpy projects booked on percentage of completion, which is why cash flow has lagged. LNG, the theme the market most associates with INOX, has not yet become a steady earner outside one-off terminals.' },
  ],
};

module.exports = { business, history, industry, tailwind };
