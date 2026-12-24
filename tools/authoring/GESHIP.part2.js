// GE Shipping report, part 2: what the company does, history and corporate actions, industry, tailwind test, the shipping
// and offshore segments.
const X = require('./GESHIP.ctx');
const { C, n0, n1, rup, TCY, FL, QS, qq, CAP } = X;
const S26 = C.segmentsFY.FY26, S25 = C.segmentsFY.FY25, Q1 = C.q1fy27, MK = TCY.market, OB = TCY.orderbookPctFleet, CV = TCY.q2Cover;
const QL = ['Q1FY25', 'Q2FY25', 'Q3FY25', 'Q4FY25', 'Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'];
const yoy = (a, c) => `${a >= c ? '+' : '−'}${Math.abs(Math.round((a / c - 1) * 100))}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What GE Shipping does: rents out 40 ships, mostly at the day\'s market rate, plus an offshore oilfield-services arm',
  blocks: [
    { p: `GE Shipping owns ships and hires them out. It does not own cargo. A ship earns a daily rate (the **time-charter equivalent**, TCY: voyage revenue less fuel and port costs, per day) for the days it works. Revenue is therefore fleet days × TCY, and the TCY is set by the world market. About ${FL.timeCharterCoverPct}% of the fleet was on fixed time charters at Aug-2026; the rest trades on the **spot** market, voyage by voyage. That is a deliberate bet on rates, and it is why Q1FY27 profit more than doubled.` },
    { exhibit: { type: 'table', title: 'The fleet at 3-Aug-2026', head: ['Type', 'Ships', 'Deadweight (tonnes)', 'Average age (years)', 'What it carries'], rows: [
      ...FL.shipping.map((s, i) => [s.type, s.no, n0(s.dwt), n1(s.age), ['Crude oil (1 mn / 0.7 mn barrels a voyage)', 'Petrol, diesel, jet fuel, naphtha', 'LPG (cooking gas); mostly on fixed charters', 'Coal, iron ore, grain, bauxite'][i]]),
      { hl: true, cells: ['**Shipping total**', `**${FL.shippingTotal.no}**`, `**${n0(FL.shippingTotal.dwt)}**`, `**${n1(FL.shippingTotal.age)}**`, ''] },
      ...FL.offshore.map((s, i) => [s.type, s.no, '–', n1(s.age), i === 0 ? 'Greatship (India): drilling and support for offshore oil and gas producers (clients include ONGC)' : 'Offshore support (Greatship)']),
    ], source: 'Q1FY27 investor presentation (BSE, 4-Aug-2026)' } },
    { pair: [
      { type: 'column', title: `Segment revenue FY26: shipping ₹${n0(S26.shipRev)} cr, offshore ₹${n0(S26.offRev)} cr`, unit: '₹ crore (incl. other income)', x: ['FY25', 'FY26'], series: [{ name: 'Shipping', values: [S25.shipRev, S26.shipRev].map(Math.round), fmt: 'num' }, { name: 'Offshore', values: [S25.offRev, S26.offRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26, consolidated segment note 35' },
      { type: 'column', title: `Segment profit before interest and tax: offshore up ${yoy(S26.offPbit, S25.offPbit)} in FY26`, unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Shipping', values: [S25.shipPbit, S26.shipPbit, Q1.segment.shipPbit].map(Math.round), fmt: 'num' }, { name: 'Offshore', values: [S25.offPbit, S26.offPbit, Q1.segment.offPbit].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 from a press summary of the filing (JM Financial)' },
    ] },
    { callout: `**So what:** shipping is ~76% of revenue and ~83% of profit, and it is a spot-rate business. Offshore (~24% of revenue) runs on contracts of months to years with ONGC and Middle East producers, so it is steadier, but it rides a different cycle (oil companies' spending). Neither part has pricing power; both earn what the market pays.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: 78 years, three generations of the Sheth family, one offshore spin-off and three buybacks',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1948', 'Founded by Vasant J. Sheth and the Bhiwandiwalla family', '–'],
      ['2005-06', 'Offshore business demerged into the separately listed Great Offshore; the group then built a new offshore company, Greatship (India), kept wholly owned', 'Offshore is 100% consolidated today; no minorities'],
      ['FY20 and FY22', `Buybacks by tender offer: 38,10,581 and 41,99,323 shares`, 'Shares down from ~15.1 cr to 14.28 cr'],
      ['FY23-FY26', 'Ukraine war, Red Sea diversions and sanctions lift tanker rates; old ships sold into high prices', 'Borrowings ₹3,649 cr (FY23) to ₹1,087 cr (FY26); ship-sale gains ₹117-490 cr a year'],
      ['Nov-2025', 'Bharat K. Sheth becomes Chairman and MD; K. M. Sheth Chairman Emeritus', '–'],
      ['Feb-Jun 2026', 'Strait of Hormuz disruption (US-Iran conflict): record tanker and LPG rates', 'Q4FY26 profit ₹1,044 cr, Q1FY27 ₹1,309 cr'],
      ['27-Aug-2026', `First open-market buyback: up to ₹900 cr at up to ₹1,530 a share; opened 4-Sep`, `${n0(CAP.buybackShares30Sep)} shares (₹${n1(CAP.buybackCr30Sep)} cr) bought by 30-Sep-2026: shares 14.28 cr to 14.09 cr (our model)`],
    ].map(r => r.map(rup)), source: 'AR FY26 (note 13, group structure); Q1FY27 presentation; exchange filings on the buyback (2-Sep-2026); GAM Research' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a war lengthened voyages and lifted rates to records; the order book is the cure, and it is growing',
  blocks: [
    { p: `Freight rates are set by ton-miles (cargo × distance) against the number of ships. In Q1FY27 the Strait of Hormuz disruption cut Middle East exports (dirty tanker volumes −12% YoY, VLGC trade −13%, Asia and Middle East product exports −33%), but Asian buyers replaced Gulf oil and LPG with US and Brazilian cargoes, much longer voyages. About 25% of the LR2 product fleet switched to crude. Market earnings: Suezmax USD${n0(MK.Q1FY27.suezmax)}/day (USD${n0(MK.Q1FY26.suezmax)} a year earlier), MR USD${n0(MK.Q1FY27.mr)} (${n0(MK.Q1FY26.mr)}), VLGC USD${n0(MK.Q1FY27.vlgc)} (${n0(MK.Q1FY26.vlgc)}), Capesize USD${n0(MK.Q1FY27.capesize)} (${n0(MK.Q1FY26.capesize)}). Dry bulk gained from coal replacing Qatari LNG and a strong grain season. Ship prices rose another 5-10% in the quarter.` },
    { pair: [
      { type: 'column', title: 'Market earnings, Q1FY27 vs Q1FY26: two to three times higher', unit: 'USD per day (industry averages)', x: ['Suezmax', 'MR tanker', 'VLGC', 'Capesize', 'Supramax'], series: [{ name: 'Q1FY26', values: [MK.Q1FY26.suezmax, MK.Q1FY26.mr, MK.Q1FY26.vlgc, MK.Q1FY26.capesize, MK.Q1FY26.supramax], fmt: 'num' }, { name: 'Q1FY27', values: [MK.Q1FY27.suezmax, MK.Q1FY27.mr, MK.Q1FY27.vlgc, MK.Q1FY27.capesize, MK.Q1FY27.supramax], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (industry reports)' },
      { type: 'column', title: 'Order books as a share of the fleet (Jun-2026)', unit: '%', x: ['Crude tankers', 'Product tankers', 'VLGC', 'Dry bulk', 'Jack-up rigs', 'Offshore vessels'], series: [{ name: 'Order book', values: [OB.crude, OB.product, OB.vlgc, OB.bulk, 2.4, 3.0], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation (industry reports)' },
    ] },
    { callout: '**The cycle in one line:** high rates bring orders, orders bring ships two to three years later, and ships bring lower rates. Crude-tanker orders went from under 10% of the fleet to 27% in about a year; VLGCs are at 35%. Management\'s own words: "as we get further into this cycle, the chances of the market coming off due to oversupply increase." Offshore is the exception: almost nothing is on order and 31% of rigs are over 30 years old.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach GE Shipping? Yes, fully and quickly, because it trades on spot; and it will leave the same way',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Answer', 'Evidence'], wide: [2], rows: [
      ['Is the company exposed to the market rate?', 'Yes, ~75%', `About ${FL.timeCharterCoverPct}% of days on time charter; the rest spot (Q1 call)`],
      ['Did its own earnings follow the market?', 'Yes, with a lag and a discount', `Crude TCY USD${n0(TCY.Q1FY27.crude)}/day vs Suezmax market USD${n0(MK.Q1FY27.suezmax)}; product USD${n0(TCY.Q1FY27.product)} vs MR USD${n0(MK.Q1FY27.mr)}`],
      ['LPG?', 'Mostly missed', `All four VLGCs on fixed charters: TCY USD${n0(TCY.Q1FY27.lpg)}/day vs a USD${n0(MK.Q1FY27.vlgc)} market; one re-priced 25-30% higher, one has profit sharing`],
      ['Is Q2 locked in?', 'Partly', `Q2FY27 days fixed at the Q1 call: crude ${CV.crude}%, product ${CV.product}%, LPG ${CV.lpg}%, bulk ${CV.bulk}%`],
      ['Does it reach shareholders?', 'Yes', 'Record ₹14.40 quarterly dividend; buyback from Sep-2026'],
      ['Does the company add capacity into the boom?', 'No', '"Replace, not expand": two-for-two switch trades; ~₹550-600 cr spent in Apr-Jul 2026'],
    ].map(r => r.map(rup)), source: 'Q1FY27 presentation and call (BSE, Aug-2026)' } },
    { callout: '**Verdict:** the tailwind reaches the P&L almost one-for-one and within a quarter, because the fleet trades on spot. The same structure means a fall in rates reaches it just as fast. The company\'s answer is not to chase the cycle with new ships, which protects the balance sheet but caps the upside to the existing fleet.' },
  ],
};

const shipping = {
  id: 'shipping', nav: 'Shipping', kicker: 'Segment: shipping', title: 'Shipping: tankers drive the profit; dry bulk is steady; LPG is on fixed charters',
  blocks: [
    { pair: [
      { type: 'line', title: 'Fleet earnings by type: tankers jumped, LPG flat on fixed charters', unit: 'TCY (USD per day)', x: QL, series: [{ name: 'Crude', values: QL.map(q => TCY[q].crude), fmt: 'num' }, { name: 'Product', values: QL.map(q => TCY[q].product), fmt: 'num' }, { name: 'LPG', values: QL.map(q => TCY[q].lpg), fmt: 'num' }, { name: 'Dry bulk', values: QL.map(q => TCY[q].bulk), fmt: 'num', color: '#8a6d3b' }], labels: 'last', source: 'Company quarterly presentations (Q3FY26 from the Q4FY26 comparison column)' },
      { type: 'column', title: 'Shipping revenue days: ~3,300-3,800 a quarter; the fleet is not growing', unit: 'Owned revenue days per quarter', x: QS.filter(q => q.daysOwned).map(q => q.q), series: [{ name: 'Owned', values: QS.filter(q => q.daysOwned).map(q => q.daysOwned), fmt: 'num' }], labels: 'all', source: 'Company quarterly presentations (Q3FY26 not available)' },
    ] },
    { p: `FY26 shipping revenue was ₹${n0(S26.shipRev)} cr (flat on FY25's ₹${n0(S25.shipRev)} cr) and its profit before interest and tax ₹${n0(S26.shipPbit)} cr (${n0(S25.shipPbit)}), helped by ₹441 cr of ship-sale gains. Q1FY27 shipping revenue was ₹${n0(Q1.segment.shipRev)} cr and segment profit ₹${n0(Q1.segment.shipPbit)} cr. Every USD10,000/day on 3,500 revenue days a quarter is ~USD35 mn, ~₹300 cr a quarter: a rough rule for how fast a rate move reaches profit.` },
  ],
};

const offshore = {
  id: 'offshore', nav: 'Offshore', kicker: 'Segment: offshore', title: 'Offshore (Greatship): best results since FY16, contracted cash flows, and tight supply',
  blocks: [
    { p: `Greatship (India) owns four jack-up rigs and 19 support vessels and serves ONGC and other producers in India and the Middle East. FY26 segment revenue rose ${yoy(S26.offRev, S25.offRev)} to ₹${n0(S26.offRev)} cr and profit before interest and tax ${yoy(S26.offPbit, S25.offPbit)} to ₹${n0(S26.offPbit)} cr; profit after tax ₹${n0(S26.offPat)} cr. Q1FY27 revenue ₹${n0(Q1.segment.offRev)} cr (₹${n0(Q1.segment.offRevQ1FY26)} cr a year earlier). Q2FY27 days were ${CV.psvRov}% fixed for supply and ROV vessels, ${CV.mpsv}% for MPSVs, ${CV.ahtsv}% for AHTSVs and ${CV.rigs}% for rigs. Three rigs were due for re-pricing in FY27; one has since won a three-year contract. Rigs that Saudi Aramco suspended during the hostilities are returning to work. Global offshore order books are 2-3% of the fleet, so day-rates should hold up better than tanker rates.` },
    { callout: `**So what:** offshore adds ~₹${n0(S26.offPat)} cr of steadier profit (~16% of FY26) and is one reason the group can carry a large fleet through a tanker downturn. It is also old (vessels ~17 years on average), and management will not commit capex to India's offshore push until tenders appear.` },
  ],
};

module.exports = { business, history, industry, tailwind, shipping, offshore };
