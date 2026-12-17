// Maharashtra Seamless report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./MAHSEAMLES.ctx');
const { C, D, n0 } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const CAP = C.capacity, TR = C.treasury;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'India\'s largest seamless-pipe maker, a small rig and solar business, and a ₹3,848 cr fund portfolio',
  blocks: [
    { p: 'Maharashtra Seamless (D.P. Jindal group; not the O.P. Jindal or P.R. Jindal companies) makes **seamless pipe**: a solid steel billet is heated, pierced and rolled into a tube with no weld, which is why oil companies use it for well casing and tubing (OCTG) and power plants for boiler tubes. The company says it has 55% of the Indian seamless market (ICRA: "more than 50%") and is the only Indian maker with sizes up to 20 inches. It also makes **ERW pipe** (welded from steel coil; API-grade for oil and gas, IS-grade for water), with an 18% share of API-grade high-frequency ERW. It is a registered vendor to ONGC, Oil India and the refiners (ICRA), and also sells to boiler, bearing, cylinder and engineering users and to North America.' },
    { p: 'Pipe is sold against orders, many of them PSU tenders. The company buys billets back-to-back against each order, so steel prices pass through and the order book never covers more than three to four months. Profit therefore depends on two things it does not control: how much ONGC and Oil India drill, and how cheaply Chinese mills sell. Around the mills sit three other things: 57 MW of solar and wind power (mostly for its own plants), one offshore jack-up rig on charter, and a treasury that is now half the balance sheet.' },
    { exhibit: { type: 'table', title: 'The businesses', head: ['Business', 'Where', 'Capacity / size', 'FY26 EBITDA (₹ cr)', 'What matters now'], wide: [4], rows: [
      ['Seamless pipes', 'Nagothane and Mangaon (Maharashtra); Narketpally (Telangana)', `${n0(CAP.seamlessActiveKt)} kt active + ${CAP.seamlessIdleKt} kt idle; 419 kt sold in FY26`, '527', 'EBITDA per tonne ₹12,591 in FY26 (₹25,931 in FY24); ₹15,660 in Q1FY27'],
      ['ERW pipes', 'Nagothane', `${CAP.erwKt} kt; 92 kt sold`, '62', 'Swings with the API / water mix: ₹2 cr in Q1FY27'],
      ['Renewable power', 'Maharashtra and Rajasthan', `${CAP.solarMw} MW solar, ${CAP.windMw} MW wind`, '70', 'Mostly captive; ₹80 cr more solar planned'],
      ['Rig', 'Offshore India', 'One jack-up rig, Jindal Explorer', '25', 'Three-year contract from 15-Nov-2025; ~₹14 cr EBITDA a quarter since'],
      ['Premium connections', 'Jindal Premium Connections (100%; agreement with JFE)', '8,000-10,000 t a year', 'start-up', 'Production began in 2026; booked to April 2027'],
      ['Treasury', 'Mutual funds, bonds, deposits', `₹${n0(TR.jun26.total)} cr at Jun-2026`, 'other income ₹388 cr', 'Equity, hybrid, bond, gold and silver funds; split not disclosed'],
    ], source: 'Q1FY27 presentation (7-Aug-2026); Annual Report FY26; calls of 29-Jan-2026 and 8-Aug-2026; ICRA (18-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: one good acquisition, several bad diversifications, and a demerger approved and withdrawn in 2026',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1988 onward', 'Incorporated; seamless mills at Nagothane (technical tie-up with SMS Meer, formerly Mannesmann Demag), later ERW and Mangaon', 'A registered supplier of casing and tubing to ONGC and Oil India'],
      ['Before FY22', 'Investments outside pipes through Singapore and UAE subsidiaries and JVs (drilling, oil and mines, a coal-mining JV); ICRA: acquisitions "in the pipes as well as other segments, such as mines and oil rigs"', 'Screener shows exceptional losses of ₹201 cr (FY19), ₹229 cr (FY20) and ₹175 cr (FY21); the AR says these investments "had already been diminished earlier" and the entities are being struck off. Linking the two is our inference'],
      ['Feb-2020', 'Took control of bankrupt United Seamless Tubulaar (Narketpally) for ₹477 cr, plus ₹73 cr to restart it', 'Fixed assets doubled; the mill earns "₹100 crores to ₹200 crores of EBITDA every year" (management)'],
      ['FY22', 'Tax credit after the merger of United Seamless Tubulaar: its losses of over ₹1,500 cr saved ~₹375 cr of tax (management)', 'FY22 tax rate −35%: profit ₹692 cr on pre-tax profit of ₹511 cr'],
      ['FY23', '1:1 bonus issue; borrowings fall from ₹709 cr to ₹244 cr, then to nil in FY24', '13.4 cr shares; debt-free'],
      ['FY23-FY24', 'Oil-capex and export boom after the Ukraine war', 'Operating EBITDA ₹1,011 cr and ₹1,199 cr; exports 25% of dispatches in FY23'],
      ['FY25-FY26', 'Tenders slow, Chinese imports rise, exports fall below 10%', 'Operating EBITDA ₹908 cr and ₹669 cr; treasury ₹2,154 cr to ₹3,887 cr'],
      ['15-Nov-2025', 'Rig Jindal Explorer back on a three-year contract after an ₹88 cr refurbishment', 'Rig EBITDA ₹14 cr a quarter; refurbishment written off over three years'],
      ['22-May-2026', 'Board approves a scheme to split the company in three: Mangaon plant into MSL Seamless Tubes, Narketpally plant, 25 MW of solar and the rig into United Seamless; one share of each for every five held', 'ICRA puts the rating on watch'],
      ['8-Aug-2026', 'Management: "The scheme has been withdrawn." ICRA (18-Aug): withdrawn "owing to certain operational challenges"', 'One company again; rating watch removed'],
    ], source: 'Annual Report FY26 (notes 2.31, 2.32, 2.51); exchange filing of 22-May-2026; calls of 29-Jan-2026 and 8-Aug-2026; ICRA (18-Aug-2026); Screener.in; Ashika Research (2-Jan-2018) and ICICI Securities (27-Aug-2020) via Trendlyne' } },
    { callout: '**Pattern:** the pipe business has been run conservatively and bought its best asset out of bankruptcy at the bottom. Money sent outside the core (overseas rigs and mines in the 2010s) was largely lost. Today the surplus goes into mutual funds instead, and management says it is waiting for another distressed asset. The 2026 demerger, announced and dropped within three months without an explanation to shareholders on the call, tells you how little the minority shareholder is told.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a 9 lakh tonne market, a quarter of it imported, tied to two PSU drilling budgets',
  blocks: [
    { p: 'India uses about 9 lakh tonnes of seamless pipe a year and imports 20-25% of it, mostly from China (management, 29-Jan-2026). Oil and gas is the main use. The company estimates ONGC and Oil India drill ~500 wells a year, each needing ~200 tonnes: ~100,000 tonnes a year before development and work-over wells. An anti-dumping duty (a minimum import price) has shielded the market since 2016; it was renewed in October 2021 for five years and has been extended only to 27-Jan-2027 while the government reviews it. Management says it "has become less prohibitive than it was before" because some products fall outside it; the company has asked for all products to be covered. PSU buying rules help: only pipe made from Indian-melted steel qualifies, and tenders up to ₹200 cr are open to domestic bidders only.' },
    { exhibit: { type: 'table', title: 'Demand and policy', head: ['Topic', 'Facts at 30-Sep-2026'], wide: [1], rows: D.industry.demand.map(r => [r[0], rup(r[1])]), source: D.industry.src } },
    { exhibit: { type: 'table', title: 'Who competes where', head: ['Product', 'Competitors'], wide: [1], rows: D.competition, source: 'Company calls (29-Jan-2026, 8-Aug-2026); peers\' annual reports; GAM Research' } },
    { callout: '**So what:** this is a small, policy-protected market with one dominant domestic maker and a large, cheap foreign supplier. In FY26, with the duty in place, the company still lost half its FY24 margin per tonne. The duty review due by 27-Jan-2027 is the single most important date for the pipe business.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Maharashtra Seamless?', title: 'Tailwind test: the order book says yes for the next two quarters; nothing is visible beyond that',
  blocks: [
    { verdicts: [
      ['ONGC / Oil India drilling', 'Reaching, short visibility', 'Oil-sector orders ₹714 cr in the Jul-2026 book (42%), from ₹288 cr a year earlier; new offshore discoveries; but "tender issuance ... have slowed from the levels seen in earlier years" (presentation)', 'Good for H1FY27; PSU budgets decide the rest.'],
      ['Exports to North America', 'Reaching', '~22% of Q1FY27 dispatches and 20% of the order book (~₹340 cr), from under 10% in FY26; tariffs passed on in price (management)', 'High margin but volatile: 25% in FY23, under 5% in FY24-25.'],
      ['Import substitution (cylinder, drill, sour-service pipes; premium connections)', 'Small', 'Cylinder-pipe orders ₹100 cr; drill-pipe market ~10,000 t; premium connections 8,000-10,000 t capacity', 'Lifts mix, not volume.'],
      ['Policy shelter (anti-dumping, melt-and-pour)', 'At risk', 'Duty extended only to 27-Jan-2027; imports still 20-25% of the market', 'Renewal with wider coverage is the bull case; lapse is the bear case.'],
      ['A rival\'s API licence disruption', 'One-off', 'An analyst said a larger competitor was out of tenders after an API certification problem; management: "we\'ve also benefited" (8-Aug-2026)', 'Orders gained in 2026 may not repeat.'],
      ['Equity and gold markets', 'Reaching the P&L', 'Other income ₹388 cr in FY26, ₹175 cr in Q1FY27', 'Not a business tailwind; it reverses (−₹48 cr in Q4FY26).'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q1FY27 presentation and call (7/8-Aug-2026); Q3FY26 call (29-Jan-2026); Q1FY26 presentation (order book at 25-Jul-2025)' },
  ],
};

module.exports = { business, history, industry, tailwind };
