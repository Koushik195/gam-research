// Bharti Hexacom report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./BHARTIHEXA.ctx');
const { F, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, fwdEvNow, bld, medTp } = X;
const { ruleText } = require('../../src/ratings');

const risks = {
  id: 'risks', nav: 'Risks & verdict', kicker: 'Risks and honest summary', title: `What you buy, what you pay, and how we would act: ${rating} below ₹${n0(buyBelow)}`,
  blocks: [
    { exhibit: { type: 'table', title: 'Risks that matter', head: ['Risk', 'What could happen', 'How it shows up', 'Our view'], wide: [1, 2], rows: [
      ['No tariff round', 'Jio keeps entry prices to protect share before its IPO and Prime users to Sep-2027', 'ARPU grows ~4-5% a year from mix only', 'Our bear case; the biggest single risk to FY28E'],
      ['Competition in Rajasthan', 'A recapitalised Vi or an aggressive Jio pushes price or offers', 'Churn above 2.5%, net adds negative, ARPU flat', 'Rajasthan is the larger circle and the more contested'],
      ['TCIL sale', 'An OFS of up to 15% (₹10,700 cr at the 30-Sep close) at a discount', 'Weak price around the sale; larger free float afterwards', 'A timing risk, not a value risk'],
      ['Spectrum', 'An auction or renewal needs a large purchase', 'DPL rises by several thousand crore', 'Not modelled; would cut the dividend capacity, not the business'],
      ['Related-party terms', 'Network-sharing, brand or tower contracts reprice in the group\'s favour', 'Margin gap to Airtel India stays or widens', 'Approved by minorities each year; watch the AGM items'],
      ['Costs', 'Diesel, FWA devices, wages', 'Energy cost back above ₹215 cr a quarter', 'Partly offset by solar sites'],
      ['Regulation', 'Levies, subscriber-verification penalties, OTSC demand (₹458 cr under stay)', 'Exceptional charges', 'Recurring but small'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'The honest summary', head: ['', 'GAM Research view'], wide: [1], rows: [
      ['What you buy', 'Airtel\'s machine in two circles: 46% revenue share, a 55% mobile margin, almost no bank debt and a 50% payout. Growth is mostly price; customers grow ~2-3% a year.'],
      ['What you pay', `₹${n0(price)}: ${n1(fwdEvNow)}x FY28E EBITDA, below its ${n1(OWN.med)}x forward median since Oct-2024; the street's median target is ₹${n0(medTp)}.`],
      ['What has to go right', `One more industry tariff round (we assume ~10% late in FY27: ARPU ₹${bld.map(r => r.arpu).join(' / ')}) and steady share in Rajasthan.`],
      ['What would change our mind', 'No hike by mid-FY28, churn above 2.5% for two quarters, or a large spectrum bill.'],
      ['How we would act', `${ruleText} At our target of {{dcf.tp|inr}} that is BUY below ₹${n0(buyBelow)}, SELL above ₹${n0(sellAbove)}. On ${MULT.base}x Sep-28E EBITDA we rate it ${rating}; we would add on an OFS-driven dip.`],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Circle', 'A licensed telecom service area in India (22 in all); Hexacom holds Rajasthan and the North-East.'],
      ['ARPU', 'Average revenue per user per month: mobile revenue divided by the average number of customers.'],
      ['Churn', 'Customers leaving in a month, as a % of the base.'],
      ['Revenue market share (RMS)', 'An operator\'s share of the circle\'s adjusted gross revenue as reported to TRAI.'],
      ['AGR', 'Adjusted gross revenue, on which licence fees and spectrum charges are levied; also the dues from the long-running dispute over its definition.'],
      ['DPL', 'Deferred payment liabilities: spectrum and AGR dues payable to the government in instalments.'],
      ['USOF', 'Universal Service Obligation Fund: government subsidy for rural and highway coverage; Hexacom books it as a grant in other income.'],
      ['FWA', 'Fixed wireless access: home broadband delivered over the 5G network to a router.'],
      ['EBITDA (Screener basis)', 'Revenue less operating expenses, after Ind AS 116 (lease rentals are not in costs).'],
      ['EBITDAaL', 'EBITDA after leases: EBITDA less lease depreciation and interest; closer to cash for a telco.'],
      ['Net debt incl. leases', 'DPL + lease liabilities − cash and investments; the basis of our EV.'],
      ['EV/EBITDA', 'Enterprise value (market value + net debt) ÷ EBITDA. "Forward" uses the next full fiscal year.'],
      ['OFS', 'Offer for sale: an existing shareholder sells shares through the exchange.'],
      ['Sep-28E', 'The 12 months to Sep-2028: half of FY28E plus half of FY29E.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss after large exceptional charges (Screener other income −₹2,158 cr).',
  'otherIncome@FY22': 'Screener other income of ₹2,040 cr includes one-off items it nets from exceptional lines (breakdown not in the documents we used).',
  'pat@FY24': 'After a ₹407 cr exceptional charge (net income before exceptional items ₹912 cr).',
  'capex@FY24': '5G roll-out: company capex ₹2,024 cr.',
  'pat@FY25': 'Includes a ₹213 cr net exceptional gain before tax (AGR-linked interest waiver ₹318 cr, ITC reversal ₹35 cr, levies −₹140 cr).',
  'ebitda@FY25': 'ARPU ₹205 → ₹242 through the year after the Jul-2024 tariff round.',
  'otherIncome@FY26': 'Reported other income ₹224 cr (USOF grant ₹145 cr) less a ₹34 cr exceptional charge.',
  'pat@FY26': 'EPS ₹34.66; dividend ₹18 a share.',
  'ebitda@FY27E': 'GAM: ARPU ₹266 (one ~10% round late in FY27), homes +60%.',
  'ebitda@FY28E': 'GAM: full year of the tariff round; ARPU ₹295; margin ~56%.',
  'capex@FY27E': 'GAM: ~₹1,650 cr network and homes + ~₹350 cr new leases.',
  'pat@Q1FY27': '+23% YoY; no exceptional items.',
};

module.exports = { risks, glossary, statementNotes };
