// APL Apollo report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./APLAPOLLO.ctx');
const { C, SA, n0 } = X;
const CN = C.categoriesNew, kt = t => n0(t / 1000);

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'A steel-tube converter with a brand: it buys coil, sells hollow sections, and earns ~₹5,000 a tonne in between',
  blocks: [
    { p: 'APL Apollo buys hot-rolled (HR) steel coil from India\'s integrated mills and turns it into structural steel tubes: square, rectangular and round hollow sections from 10 x 10 mm to 1,000 x 1,000 mm and up to 40 mm thick. Builders use them in place of angles, channels, wood or reinforced concrete for building frames, roofs, sheds, warehouses, railway stations, airports, solar-panel mounts, gates and railings. It sells through 800+ distributors, 50,000+ retailers and 200,000+ fabricators. Raw material (steel) was 92% of FY26 operating costs and is passed on, so the company earns a conversion spread per tonne: ₹5,161 of EBITDA per tonne in FY26 on revenue of ₹66,110 per tonne. Housing is 64% of FY26 revenue, commercial buildings 19% and infrastructure 13%.' },
    { p: 'It is the market leader by a distance. Management puts its share of India\'s structural-tube market at ~65% in FY26 (~55% in FY25). It has 11 plants with 5 Mn t of capacity (three at Sikandrabad, UP; Bangalore; Hosur; Malur; two at Raipur; Murbad; Hyderabad; and Umm Al Quwain in the UAE), and plans 8 Mn t by FY28. Its innovations (direct-forming technology that makes any size without changing rolls, pre-galvanised "rust-proof" tubes, coloured and tri-coated tubes, super-heavy sections, doors and planks made of steel) let it charge more than local mills.' },
    { exhibit: { type: 'table', title: 'What it sells (FY26, new reporting basis from Q1FY27)', head: ['Brand family', 'FY26 volume (kt)', 'Q1FY27 (kt)', 'What it is', 'EBITDA per tonne (management)'], wide: [3], rows: [
      ['APL Apollo brand (Apollo Structural heavy, light and general; Apollo Z rust-proof and coated; Apollo Galv)', kt(CN.apollo[2]), kt(CN.qApollo[4]), 'The core range, sold at the highest price point in the market', 'Targeted ₹6,000-7,000'],
      ['SG Premium brand (launched FY26)', kt(CN.sg[2]), kt(CN.qSg[4]), 'A cheaper brand (~₹58,000/t, 6-7% below Apollo) to take volume from secondary-steel ("patra") tube makers', '₹0-1,000 (~₹500)'],
      ['UAE operations (Umm Al Quwain, from Dec-2023)', kt(CN.uae[2]), kt(CN.qUae[4]), 'Gulf and export markets; hit by the regional conflict in Q4FY26-Q1FY27', '₹5,000-6,000 if it ramps up'],
      ['Roofing products (Raipur)', kt(CN.roofing[2]), kt(CN.qRoofing[4]), 'Galvanised, coated and alu-zinc roofing sheets', '₹6,000-7,000 (current)'],
      { hl: true, cells: ['**Total**', '**3,491**', '**745**', '', '**₹5,161 (FY26); ₹5,522 (Q1FY27)**'] },
    ], source: 'Q1FY27 presentation (1-Aug-2026) and call (3-Aug-2026). Segment EBITDA per tonne is no longer reported; the figures are management\'s targets and ranges on the call.' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a Delhi pipe maker to a national brand, with capacity built rather than bought',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['24-Feb-1986', 'Incorporated in Delhi (CIN L74899DL1986PLC023443); Sanjay Gupta\'s family builds a steel-pipe business', 'The founder still runs it as Chairman and MD'],
      ['FY20-FY21', 'Apollo Tricoat Tubes (formerly Best Steel Logistics) run as a listed subsidiary with minority holders', 'Minorities ₹18 cr (FY20) and ₹48 cr (FY21)'],
      ['Appointed date 1-Apr-2021', 'Apollo Tricoat merged into APL Apollo (NCLT-approved scheme); shares issued to Tricoat\'s minorities', 'Shares ~25.0 cr to ~27.7 cr (EPS FY22 ₹24.7 to FY23 ₹23.1 despite higher profit); no minorities since'],
      ['Dec-2022', 'Raipur complex commissioned: the all-India hub for value-added products and roofing', 'Capex ₹862 cr in FY23; heavy and coated volumes grew'],
      ['Dec-2023', 'Umm Al Quwain (UAE) plant commissioned', 'UAE volume 42 kt (FY24), 143 kt (FY25), 214 kt (FY26)'],
      ['Jan-2025', 'Price increase of ~₹1,500/t on the general range and ~₹500/t across the Apollo brand', 'General-range EBITDA ₹1,705/t (FY25) to ₹3,206/t (FY26); company ₹3,797/t to ₹5,161/t'],
      ['FY26', 'SG Premium brand launched against secondary-steel tubes; capacity 4.5 to 5 Mn t', 'SG Premium 231 kt at ~₹500/t'],
      ['Mar-Jun 2026', 'Gulf conflict and India\'s gas shortage; dealers destock as steel prices jump', 'Q1FY27 volume −6% YoY; EBITDA/t held at ₹5,522'],
      ['Q1FY27', 'New volume reporting (four brand families); segment EBITDA per tonne no longer disclosed', 'Less transparency on mix'],
    ], source: 'AR FY26 (incorporation; Tricoat merger in the title-deed schedule); Screener (minorities, share count); Q4FY25-Q1FY27 presentations and calls' } },
    { callout: '**Pattern:** APL Apollo grows by building plants next to markets and by inventing products that let it charge more than small local mills. It has not done a large acquisition since folding in Apollo Tricoat. Its recent profit jump came from pricing (January 2025), not from a new market.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: structural tubes are ~6% of India\'s steel use, taking share from older steel shapes, wood and concrete',
  blocks: [
    { p: 'India used ~168 Mn t of steel in FY26, of which ~10 Mn t (~6%) was structural steel tubes, by the company\'s estimate (Q1FY27 presentation). Half of the tube market is made from HR coil by organised players like APL Apollo; the other half (~5 Mn t) is made from "patra", strips of secondary steel from small induction-furnace and sponge-iron mills. The company expects the tube market to reach ~18 Mn t by FY31 (8% of a ~225 Mn t steel market), with all of the growth in HR-coil tubes as new blast-furnace capacity adds coil and pollution rules squeeze secondary mills. Those are management\'s numbers; we use them as direction, not forecasts. The swing factor in any quarter is the price gap between primary and secondary steel: ₹3-5 a kg in Q4FY26, ₹10-12 a kg in August 2026 (CMD), when patra tubes win on price.' },
    { exhibit: { type: 'table', title: 'Demand pools and what they mean for APL Apollo', head: ['Demand pool', 'Driver', 'State at Sep-2026', 'APL Apollo exposure'], wide: [1, 2], rows: [
      ['Housing (64% of FY26 revenue)', 'Rural and urban homes, gates, railings, roofs, stairs', 'Soft in Q1FY27: high building-material prices delayed purchases (3-Aug-2026)', 'Light and general tubes, rust-proof, roofing, SG Premium'],
      ['Commercial buildings (19%)', 'Warehouses, factories, hospitals, data centres, pre-engineered buildings', 'Growing; ~220 kt of heavy-tube project visibility (Q1FY27 deck)', 'Heavy and super-heavy sections (~₹8,700/t)'],
      ['Infrastructure (13%)', 'Airports, railway stations, metro, solar structures', 'Steady; solar a new pool (~830 kt by 2030, company)', 'Heavy tubes; solar tubes 4-5% of volume in 2-3 years (target)'],
      ['Exports and Gulf', 'Middle East construction and reconstruction', 'Disrupted Mar-Jul 2026; container costs high', 'UAE plant; Mumbai plant to shift to exports'],
    ], source: 'Q1FY27 presentation (1-Aug-2026) and call (3-Aug-2026); Q4FY26 call (4-May-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach APL Apollo?', title: 'Tailwind test: construction and steel-capacity growth reach it; the cheap-secondary-steel problem does not go away soon',
  blocks: [
    { verdicts: [
      ['Construction and infrastructure spending', 'Reaches APL Apollo', 'Volume +16% a year FY21-FY26; 64% housing, 32% commercial and infrastructure', 'The core driver; quarterly swings come from dealer stocking.'],
      ['New HR-coil capacity in India (JSW, Tata, AM/NS, Lloyds, JSPL)', 'Reaches it, with a lag', 'CMD: when primary steel is plentiful and cheaper, patra tubes lose; "I might have to bear pain for another one, two or three quarters" (3-Aug-2026)', 'Helps the general range and SG Premium (~35% of volume); timing uncertain.'],
      ['Substitution of wood, concrete and angles by tubes', 'Reaches it', 'Market ~6% to a targeted ~8% of steel by FY31 (company); doors, planks, roofing, PEB structures', 'APL Apollo creates most of these products.'],
      ['Solar build-out', 'Small so far', 'Tracker and mounting tubes launched; "contribution a bit low" (3-Aug-2026)', 'A 4-5% volume pool in two-three years, if it comes.'],
      ['Integrated mills moving downstream', 'A headwind, not a tailwind', 'Tata Steel adding pipe capacity (management heard of ~4 Mn t; mix unclear) (3-Aug-2026)', 'Could cap spreads in the categories closest to commodity.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Q4FY26 and Q1FY27 calls; Q1FY27 presentation' },
  ],
};

module.exports = { business, history, industry, tailwind, SA };
