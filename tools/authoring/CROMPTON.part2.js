// Crompton Greaves Consumer Electricals report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CROMPTON.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const fy26 = SA.at(-1);
const m = (r, k) => r[k + 'Res'] / r[k + 'Rev'] * 100;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A fans-and-pumps franchise with a kitchen business attached',
  blocks: [
    { p: `Crompton sells the electrical goods an Indian household buys for comfort and water: ceiling, table and BLDC fans, residential and farm pumps (including solar pumps), water heaters, air coolers, mixer grinders and other kitchen appliances, and LED lights. It reports three segments. In FY26 (consolidated) Electric Consumer Durables (ECD) was ₹${n0(fy26.ecdRev)} cr of the ₹${n0(fy26.rev)} cr revenue (75%) and earned a ${n1(m(fy26, 'ecd'))}% segment EBIT margin; Lighting ₹${n0(fy26.litRev)} cr (${n1(m(fy26, 'lit'))}%); and Butterfly, its 75%-owned listed kitchen-appliance subsidiary, ₹${n0(fy26.bflyRev)} cr of external sales (${n1(m(fy26, 'bfly'))}%). ECD also holds the new businesses: solar rooftops (an order book of ~₹500 cr), wires ('Crompton Armor', launched March 2026 in Tamil Nadu and Karnataka) and the super-premium 'Rhion' range. It has no promoter: Indian mutual funds own over half the company.` },
    { pair: [
      { type: 'hbar', title: 'ECD is three-quarters of revenue', unit: 'FY26 revenue (₹ crore, consolidated, external)', x: ['ECD', 'Lighting', 'Butterfly'], series: [{ name: 'Revenue', values: [fy26.ecdRev, fy26.litRev, fy26.bflyRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
      { type: 'hbar', title: 'ECD earns 80% of segment profit; Butterfly 6%', unit: 'FY26 segment result (EBIT, ₹ crore)', x: ['ECD', 'Lighting', 'Butterfly'], series: [{ name: 'Segment EBIT', values: [fy26.ecdRes, fy26.litRes, fy26.bflyRes].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38' },
    ] },
    { exhibit: { type: 'table', title: 'Segments at a glance (FY26, consolidated)', head: ['Segment', 'Products', 'Revenue (₹ cr)', 'EBIT margin', 'What drives it'], wide: [1, 4], rows: [
      ['Electric Consumer Durables', 'Fans (incl. BLDC), pumps (residential, agri, solar), water heaters, coolers, small and large kitchen appliances, solar rooftops, wires', n0(fy26.ecdRev), n1(m(fy26, 'ecd')) + '%', 'Summer heat, energy norms, BLDC shift, copper and steel prices, government solar programmes'],
      ['Lighting Products', 'LED lamps, battens, ceiling lights (B2C); street, flood, industrial and commercial (B2B)', n0(fy26.litRev), n1(m(fy26, 'lit')) + '%', 'LED price erosion, infrastructure and data-centre projects'],
      ['Butterfly (75%)', 'Mixer grinders, pressure cookers, gas stoves, cooktops', n0(fy26.bflyRev), n1(m(fy26, 'bfly')) + '%', 'South India demand, channel terms, competition from white labels and global brands'],
    ], source: 'AR FY26 note 38; Q1FY27 presentation and call' } },
    { callout: '**So what:** this is an ECD story. Fans and pumps, with water heaters and small appliances, produce four-fifths of the profit. Lighting has turned from shrinking to growing, and Butterfly is a small, low-margin business that has cost far more than it earns.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a demerged PE-owned company to a professionally run one; the big bet was Butterfly',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.year, h.event,
      h.year === 'FY16-FY17' ? 'Listed as a pure consumer-electricals company' :
      h.year === 'FY20-FY23' ? 'Institutions replaced the PE owners; FIIs then sold down after 2024' :
      h.year === 'FY22' ? 'Revenue +~₹1,000 cr a year, amortisation up (D&A ₹42 cr to ₹116 cr in FY23), borrowings up to ₹1,686 cr' :
      h.year === 'FY24' ? 'Butterfly stays a listed 75% subsidiary; minorities take ~₹8-11 cr of profit a year' :
      h.year === 'FY24-FY26' ? 'Higher brand and R&D spend (A&P ₹303-306 cr a year); new revenue lines from FY26' :
      h.year === 'FY26' ? 'FY26 EPS −₹3.76 reported; ₹7.70 before exceptional items. No cash impact; goodwill ₹1,285 cr to ₹779 cr' :
      'Sets the yardstick for FY27-FY29 delivery']), source: 'AR FY22, FY24, FY26; Q4FY26 and Q1FY27 presentations and calls; Investor Day; Business Today (1-Nov-2023)' } },
    { callout: '**Corporate actions:** no bonus, split, buyback or share issue other than small ESOP allotments; 64.39 cr shares of ₹2 at Mar-2026 (AR note 13). Dividend ₹3 a share for FY25 and FY26. The Butterfly merger remains an open item: management says it is "on the cards" at the right time; a share-swap merger would add a small number of Crompton shares for the 25% public holders (the 2023 scheme offered 22 Crompton shares for every 5 Butterfly shares, ~3% of the enlarged company, 5paisa summary of the scheme).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a seasonal, price-led market moving to BLDC and solar',
  blocks: [
    { p: D.industry.demand + ' ' + D.industry.regulation },
    { p: D.industry.fans + ' ' + D.industry.costs + ' ' + D.industry.solar },
    { pair: [
      { type: 'stacked', title: 'Quarterly revenue: Q4 and Q1 (summer) are the big quarters', unit: 'Revenue (₹ crore, consolidated; Butterfly gross)', x: QL, series: [{ name: 'ECD', values: SQ.map(q => q.ecdRev), fmt: 'num' }, { name: 'Lighting', values: SQ.map(q => q.litRev), fmt: 'num' }, { name: 'Butterfly', values: SQ.map(q => q.bflyRev), fmt: 'num' }], minLabel: 200, source: 'Company investor presentations' },
      { type: 'line', title: 'ECD revenue growth: −8% in Q1FY26, +11% in Q1FY27', unit: 'ECD revenue growth, YoY (%)', x: QL.slice(4), series: [{ name: 'ECD', values: SQ.slice(4).map((q, i) => Math.round((q.ecdRev / SQ[i].ecdRev - 1) * 1000) / 10), fmt: 'pct' }], labels: 'all', source: 'Company investor presentations' },
    ] },
    { p: `Competition: ${D.industry.competition}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Crompton? Into revenue yes; into profit only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['BLDC and premium fans', 'Yes', 'Partly', 'BLDC +44-45% in Q1FY27, a record quarter; ECD margin 13.5% vs 19-20% in FY21-FY22 because premium competition is intense'],
      ['Stricter energy norms (BEE 2.0 fans, water-heater rating)', 'Yes', 'Possibly', 'Transition from 1-Jan-2026 without disruption; management expects small entry-level makers to exit'],
      ['Government solar (rooftops, pumps)', 'Yes (from Q2FY27)', 'Thinly', '~₹500 cr rooftop order book; EBITDA margin "similar" to the company\'s, below ECD\'s; working capital tied to government payments'],
      ['Housing and electrification (wires)', 'Barely yet', 'No', 'Wires launched in two states in March 2026; outsourced manufacturing; "still very small"'],
      ['Kitchen appliances (LPG shortage, premiumisation)', 'Yes', 'Little', 'Butterfly +17% in Q4FY26, +14% in Q1FY27; EBIT margin 4-6%'],
      ['Commodity inflation passed on', 'Yes (prices +high single to low double digits)', 'Mostly', '~80% of inflation recovered in Q1FY27; ~₹200 cr of sales lost to supply gaps'],
    ], source: 'Company presentations and calls; Investor Day; GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach revenue, and management\'s new categories (solar, wires, premium kitchen) widen the market. They reach profit slowly: the growth pockets are either lower-margin (solar), sub-scale (wires) or very competitive (BLDC, kitchen). Profit growth depends mostly on the core fan and pump margin recovering.' },
  ],
};

module.exports = { business, history, industry, tailwind };
