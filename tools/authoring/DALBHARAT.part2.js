// Dalmia Bharat report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./DALBHARAT.ctx');
const { C, D, SA, Q1, n0, n1, bld, EPT, yr } = X;
const CAP = C.capacity;
const yrs = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'India\'s No. 4 cement maker (54.7 MTPA): strong in the South and North-East, biggest in the low-price East, new in Central India',
  blocks: [
    { p: `Dalmia Bharat is controlled by the Dalmia family (55.8%). It is a pure cement company: it mines limestone, makes clinker and grinds it with slag and fly ash into mostly blended cement (82% of production in FY26) at 19 plants serving 23 states. FY26 consolidated revenue was ₹${n0(A26.sales)} cr on 30.0 MT sold (61% utilisation of 49.5 MTPA); EBITDA ₹3,083 cr, ₹${n0(EPT.FY26)} a tonne. Capacity: ${CAP.now}. Two-thirds of sales are trade (bags through ~49,700 dealers and retailers to individual builders); premium products were 25% of trade volume in Q1FY27. Besides cement it holds 10.8% of the Indian Energy Exchange and a stake in the family's sugar company, both listed and both treated as non-core.` },
    { exhibit: { type: 'table', title: 'Where the capacity is (Jun-2026)', head: ['Region', 'Plants', 'Size'], wide: [1, 2], rows: C.business.parts, source: 'Q1FY27 earnings release (24-Jul-2026) p.11 and p.15; AR FY26 note 9; Q4FY26 call' } },
    { pair: [
      { type: 'column', title: 'Sales volume: 20.7 MT (FY21) → 30.0 MT (FY26); +2% a year in FY25-26', unit: 'Sales volume (MT)', x: [...yrs, 'FY27E'], series: [{ name: 'Sales volume', values: [...yrs.map(f => yr(f).salesMt), bld[0].vol], fmt: 'n1' }], labels: 'all', source: 'Q4FY22, Q4FY24, Q4FY26 presentations; GAM estimate FY27E' },
      { type: 'column', title: 'Cement capacity: 35.9 MTPA (Mar-22) → 54.7 (Jun-26) → 66.7 MTPA (Q3FY28)', unit: 'Cement capacity (MTPA)', x: CAP.path.map(p => p[0]), series: [{ name: 'MTPA', values: CAP.path.map(p => p[1]), fmt: 'n1' }], labels: 'all', source: 'Q4FY22 and Q4FY24 presentations; AR FY26; Q1FY27 earnings release p.18' },
    ] },
    { p: '**Costs decide the margin.** Total cost per tonne was ₹3,906 in FY26 (AR) and ₹3,790 in Q4FY26, the lowest in five years (company). In Q1FY27, per tonne of cement produced: raw materials ₹823 (including Tamil Nadu\'s ₹160/t mineral tax), power and fuel ₹1,045 (₹1.47 per thousand kcal; 48% renewable power); cement freight was flat on the quarter and clinker freight up 11%, with ~65% of cement sent direct to customers; employee cost ₹245 cr and other expenses ₹632 cr a quarter (packing bags up from ₹9.5 to ~₹14 a bag). State incentives (₹275 cr in FY26, ~₹45-50 cr a quarter guided) are booked in revenue; ₹822 cr was owed by state governments at Jun-26.' },
    { callout: '**So what:** Dalmia is a well-run, low-cost producer whose map is its problem: half of its capacity sits in the East and North-East, the regions with the most new supply and the lowest prices. Its answer is to diversify: the central India plants, Belgaum and Pune in the West, Kadapa in the South. That costs capital first and pays later.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Built by buying distressed plants and selling non-core holdings: from 6.5 MTPA (2009) to 54.7 MTPA (2026)',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'Q1FY27 earnings release (timeline p.10); Q4FY22 presentation; AR FY26 (notes 9, 47; directors\' report); Construction World (28-Mar-2023); Business Standard (13-Dec-2022); S&P Global (22-May-2026); Q1FY27 call' } },
    { callout: '**Pattern and the questions it answers:** (1) **Refractories** are gone: the business was moved to discontinued operations in FY22 and the 42.36% stake in Dalmia Bharat Refractories sold to a promoter-group company for ₹800 cr (2023); FY21-22 figures are restated without it. (2) **Jaiprakash Associates:** the 2022 deal for 9.4 MTPA at ₹5,666 cr lapsed when JAL went into insolvency; Dalmia then bought the central plants (5.2 MTPA, EV ₹2,850 cr) from JAL and the Adani Group, which won JAL, completing on 29-May-2026, and is now bidding for Bhilai Jaypee (NCLT approval pending at 30-Sep-2026). (3) **IEX:** Dalmia has sold about half its original holding; 9.64 cr shares (10.8%) remain. (4) **Shares:** 18.76 cr, unchanged in substance since 2021; a ₹4,000 cr fund-raising approval (Jun-2026 AGM) has not been used.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian cement: demand +7-8% a year, capacity growing as fast, and the East is the most crowded region',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.capacity}` },
    { exhibit: { type: 'table', title: 'What drives cement earnings (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for Dalmia'], wide: [1], rows: D.industry.drivers, source: D.industry.src } },
    { p: D.competition },
    { callout: '**So what:** demand is good, but supply keeps pace, and Dalmia\'s largest region gets 10-11 MTPA of new capacity in each of FY27 and FY28 (company). Prices in the East rose in Q1FY27 only because costs forced them. Central India, where Dalmia now sells, is a better-priced market (company: "strong pricing"), but Dalmia enters it with old plants that need catch-up spending.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do India\'s construction tailwinds reach Dalmia\'s shareholders? Volumes yes, through new capacity; returns not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Dalmia', 'Verdict'], wide: [1], rows: [
      ['Housing and individual builders', 'Trade share 66-68% of volume; premium products 25% of trade (Q1FY27); new Weather365 premium brand', 'Reaches it'],
      ['Government capex (centre and states)', 'Central capex spending 21% of the annual budget in Apr-May 2026 (company); infrastructure demand in the South and East', 'Reaches it, at non-trade prices'],
      ['Demand growth 7-8% a year', 'Volume +2% in FY25 and FY26 (share loss, the Rajgangpur breakdown in Mar-2026), +9% in Q1FY27', 'Only partly: organic volume grows "in line with the industry"; growth above it needs new plants'],
      ['Lower carbon and cost (blending, green power)', 'Blended cement 82%, renewable power 48%, cost per tonne −₹183 since Q1FY25 (company)', 'Reaches it: Dalmia\'s clearest edge'],
      ['State incentives', '₹336 cr (FY25), ₹275 cr (FY26), ~₹180-200 cr guided for FY27', 'Fading: ~₹30/t less in FY27'],
      ['Consolidation by the top two', 'UltraTech and Adani hold ~43% of capacity; Dalmia bought the central assets from the Adani-owned JAL', 'Mixed: discipline at the margin; Dalmia must keep buying to stay relevant'],
    ], source: 'Q4FY26 call (28-Apr-2026); Q1FY27 earnings release and call (24-Jul-2026); AR FY26' } },
    { callout: `**Verdict:** the volume tailwind reaches Dalmia only through capacity it adds; on its existing plants it has lost share for two years. The margin tailwind is mostly Dalmia's own doing (costs): EBITDA per tonne was ₹${n0(EPT.FY25)} in FY25, ₹${n0(EPT.FY26)} in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (Screener basis), while incentives fall. Our forecasts take the new capacity and keep margins near FY26.` },
  ],
};

module.exports = { business, history, industry, tailwind };
