// Jindal Saw report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JINDALSAW.ctx');
const { C, SA, n0 } = X;
const E = C.entities;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'A "total pipe" maker: welded, ductile-iron, seamless and stainless pipe for water, oil and gas, plus pellets',
  blocks: [
    { p: 'Jindal Saw (part of the P.R. Jindal group, not the O.P. Jindal companies) makes four families of pipe. **SAW pipe** (submerged-arc welded, longitudinal LSAW and helical HSAW, above 16 inches) carries oil, gas and water over long distances; it is rolled from bought steel plate and coil. **Ductile-iron (DI) pipe** carries drinking water and sewage; Jindal Saw makes it from its own iron (Bhilwara iron ore, pellets, coke ovens and blast furnaces at Samaghogha near Mundra). **Seamless** carbon and alloy pipe (Nashik) goes into oil wells (OCTG), boilers and process plants. **Stainless** seamless and welded tubes (Nagothane, Kosi Kalan) serve chemicals, power and nuclear. It also sells iron-ore pellets (1.65 MTPA plant at Bhilwara) and coats, lines and joints pipe. The board runs the whole as one segment and discloses only total pipe and pellet volumes (Q1FY27 call).' },
    { p: 'Pipe is sold by tender: a water utility, state scheme or oil company orders thousands of tonnes, Jindal Saw buys steel once the order is firm (so steel prices are mostly passed through, management, 28-Apr-2026) and books revenue as pipe ships over 9-18 months. About 30% of the standalone order book by value is exports, mostly to the Middle East; oil and gas is about a quarter of revenue and water most of the rest (Q4FY26 presentation).' },
    { exhibit: { type: 'table', title: 'The businesses and entities', head: ['Business', 'Entity', 'Capacity / size', 'What matters now'], wide: [3], rows: [
      ['SAW line pipe (LSAW, HSAW)', 'Jindal Saw (standalone): Mundra/Samaghogha, Kosi Kalan, Nashik, Indore', 'Not disclosed', 'Exports to MENA suspended since Mar-2026; 0.6 Mt Saudi job-work order on hold'],
      ['DI pipes, India', 'Jindal Saw (standalone): Samaghogha 580 kt; Andhra Pradesh 240 kt (ex-Sathavahana)', '820 kt', 'Jal Jeevan Mission delays; industry over-capacity'],
      ['DI pipes, Abu Dhabi', 'Jindal Saw Gulf LLC (100%)', '300 kt', `${E.jindalSawGulf.q1fy27Kt} kt in Q1FY27 (52 kt in Q3FY26); order book US$${E.jindalSawGulf.obUsdMn['Jun-26']} mn`],
      ['Seamless and OCTG', 'Jindal Saw (Nashik); Jindal Hunting (51% JV, premium threading)', 'Not disclosed', 'API monogram suspended Feb-Jun 2026; Hunting JV made its first loss in Q1FY27'],
      ['Stainless tubes and strips', 'Jindal Saw; Jindal Metals & Alloys (80.71%)', 'JMAL revenue ₹377 cr', 'Margin pressure from new capacity (management)'],
      ['Pellets and iron ore', 'Jindal Saw (Bhilwara mine and pellet plant)', '1.65 MTPA', '1,456 kt sold in FY26; 282 kt in Q1FY27'],
      ['New: seamless, Abu Dhabi', 'Jindal Seamless Pipe Manufacturing LLC (100%)', '300 ktpa; ~US$300 mn', 'Commercial operation targeted in FY29'],
      ['New: SAW, Saudi Arabia', 'Jindal Saw and Buhur Altavision (51% JV)', 'LSAW + HSAW, 300 ktpa each', '18-24 months; DI JV agreement signed'],
      ['Waterborne transport (legacy)', 'Jindal ITF (56.42%)', 'No operations', 'NTPC award ₹1,891 cr + interest set aside; appeal order reserved'],
    ], source: 'Annual Report FY26 (corporate overview, MD&A, note 50/51); Q4FY26 presentation; Q1FY27 call (15-Jul-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a line-pipe exporter that built India\'s biggest DI pipe business on the water boom, now going to the Gulf',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1980s-2000s', 'SAW line-pipe plants (Kosi Kalan, Mundra); seamless (Nashik); 41st AGM in 2026', 'Built the export line-pipe franchise'],
      ['2010s', 'Integrated DI pipe complex at Samaghogha (coke ovens, sinter, blast furnaces); Bhilwara mine and pellet plant; Abu Dhabi DI plant', 'DI became the largest business; iron-ore and pellet exposure'],
      ['Apr-2023', 'Bought Sathavahana Ispat\'s DI pipe plant (Andhra Pradesh) under the insolvency code', '240 kt more DI capacity just before Jal Jeevan Mission slowed'],
      ['FY24-25', 'Water boom plus Middle East exports (incl. NEOM)', 'Operating EBITDA ₹3,326-3,444 cr, ROCE ~20%'],
      ['9-Oct-2024', '2-for-1 share split (₹2 to ₹1 face value)', '63.95 cr shares; per-share history adjusted'],
      ['Mar-2025 / Jun-2025', 'Jindal ITF CCDs converted (stake 51% → 76.09%; ₹235 cr deferred-tax asset reversed in Q4FY25); then a related party converted ₹400 cr of loans to equity (stake → 56.42%)', 'FY25 profit cut by ~₹179 cr to owners; negative minorities since'],
      ['Q2FY26', '₹156 cr Jindal ITF write-off; 0.62 Mt Saudi job-work order', 'FY26 EBITDA ₹2,229 cr'],
      ['Aug/Nov-2025', 'Abu Dhabi seamless subsidiary and Saudi SAW JV (51%) incorporated', 'Capex and debt to rise from FY27'],
      ['Feb-Jun 2026', 'API monogram suspended at Nashik; reinstated mid-June', 'Seamless volumes lost in Q4FY26-Q1FY27'],
      ['Mar-2026', 'MENA conflict: all Gulf shipments suspended, force majeure', 'Q4FY26 EBITDA ₹478 cr, Q1FY27 ₹391 cr'],
      ['27-Apr-2026', 'Board approves sale or liquidation of Ralael Holdings (Cyprus; fully provided for); ₹2 dividend', 'No P&L impact expected'],
    ], source: 'Annual Report FY26; Q4FY24-Q4FY26 presentations; calls of 28-Apr and 15-Jul-2026; Business Standard (8-Oct-2024); Whalesbook (27-Apr-2026)' } },
    { callout: '**Pattern:** Jindal Saw expands into the cycle. It added DI capacity (Sathavahana) as Jal Jeevan Mission peaked, and is now building in the Gulf as the region rearms its pipelines. The legacy Jindal ITF dispute has absorbed write-offs and deferred-tax reversals for years and now has a related party among its outside shareholders (43.58% in all).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand: Indian water is weak and over-supplied; Gulf pipelines are needed but cannot be shipped',
  blocks: [
    { p: 'Indian DI pipe demand was built on the Jal Jeevan Mission (tap water to every rural home). Central funds slowed in FY26, states paid late and scrutinised projects, and capacity added for the boom is now in surplus: Jindal Saw\'s own management says "in ductile iron pipes, there may be some oversupply" and it "seems to be remaining as it is for quite some time" (28-Apr-2026). JJM 2.0 runs to December 2028, but fund flow, not approval, is the constraint. Oil and gas line pipe in India is steadier (national gas grid, product pipelines, a March-2026 order to fast-track pipeline approvals; ONGC deepwater plans). In the Gulf, the conflict that began in February 2026 stopped shipping through Hormuz; management argues it will raise long-run demand for overland pipelines that avoid choke points, but for now Indian mills cannot deliver.' },
    { exhibit: { type: 'table', title: 'Demand pools and what they mean for Jindal Saw', head: ['Market', 'Driver', 'State at Sep-2026', 'Jindal Saw exposure'], wide: [1, 2], rows: X.D.industry.demand.map(r => [r[0], r[1], r[2], { 'India water (DI pipes)': 'Largest: DI at Samaghogha, Andhra', 'India oil and gas line pipe': 'SAW and seamless', 'MENA (Saudi, UAE, Iraq, Oman, Qatar)': '~30% of order value; Abu Dhabi DI plant; new UAE/Saudi plants', 'Seamless / OCTG': 'Nashik, Hunting JV' }[r[0]] || '–']), source: X.D.industry.src } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Jindal Saw?', title: 'Tailwind test: none reaching the P&L today; the Gulf rebuild is a FY28+ option',
  blocks: [
    { verdicts: [
      ['Indian water infrastructure (JJM 2.0, AMRUT)', 'Not now', 'Indian revenue −20% in FY26; DI over-capacity; state-funded orders "a bit competitive"', 'The biggest business is in a down-cycle with excess supply.'],
      ['MENA pipelines after the conflict', 'Delayed', 'Order book intact (0.75 Mt of exports) but no shipments since 1-Mar-2026', 'Upside when shipping resumes; timing unknown.'],
      ['Local plants in the Gulf', 'FY29 onward', 'Abu Dhabi seamless COD in FY29; Saudi SAW 18-24 months; ~50% utilisation in year one', 'Shared with rivals building the same plants.'],
      ['India gas grid / energy security', 'Partly', 'New tenders expected; SAW capacity under-used', 'Helps utilisation, at domestic margins.'],
      ['Oil-well drilling (OCTG)', 'Partly', 'API licence back; ONGC deepwater programme', 'Seamless recovery from Q3FY27 if orders come.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Annual Report FY26; Q4FY26 and Q1FY27 calls' },
  ],
};

module.exports = { business, history, industry, tailwind, SA, n0 };
