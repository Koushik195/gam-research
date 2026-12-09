// Thermax report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./THERMAX.ctx');
const { C, D, A, n0, n1, b, A26 } = X;
const segTot = A26.ipRev + A26.infraRev + A26.greenRev + A26.chemRev;
const sh = k => Math.round(A26[k] / segTot * 100);
const HSRC = C.src;
const rup = t => String(t).replace(/Rs ?(?=\d)/g, '₹');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `Four businesses: industrial products (${sh('ipRev')}% of segment revenue), large boilers and projects (${sh('infraRev')}%), green utilities (${sh('greenRev')}%) and chemicals (${sh('chemRev')}%)`,
  blocks: [
    { p: `**Industrial Products** (₹${n0(A26.ipRev)} cr in FY26, ${n1(A26.ipMargin)}% segment PBIT) is the profit engine: small and mid-size boilers and thermal-oil heaters, absorption chillers and heat pumps, air-pollution control (electrostatic precipitators, bag filters), water and waste-water treatment including zero-liquid-discharge plants, and the service on a large installed base. It also includes overseas boiler makers such as Danstoker (Denmark). Customers are factories in chemicals, pharma, food, steel, cement and textiles, and now US data centres.` },
    { p: `**Industrial Infra** (₹${n0(A26.infraRev)} cr, ${n1(A26.infraMargin)}%) is the project business: large and utility boilers made by Thermax Babcock & Wilcox Energy Solutions (TBWES, including a 1x800 MW ultra-supercritical boiler order), captive and waste-heat power plants, process heaters, flue-gas desulphurisation (FGD) and, until FY26, Bio-CNG plants. Gross margins are ~15% with ~5% overheads (Q1FY27 call), so a single bad project wipes out a quarter. **Green Solutions** (₹${n0(A26.greenRev)} cr, PBT ${n0(A26.greenRes)} cr) owns and operates assets: TOESL sells steam, heat and treated water from biomass plants on customers' sites under ~10-year contracts; FEPL builds group-captive wind and solar parks (~250 MW on ground, Q4FY26 call); green hydrogen is at the demo stage. From Q1FY27 the Bio-CNG business sits here too. **Chemicals** (₹${n0(A26.chemRev)} cr, ${n1(A26.chemMargin)}%) makes ion-exchange resins (Jhagadia, exported) and water-treatment, construction and oilfield chemicals.` },
    { exhibit: { type: 'table', title: 'The four segments in FY26 (consolidated, ₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result', 'Margin', 'Segment assets', 'Order book (Jun-26)'], rows: [
      ['Industrial Products', n0(A26.ipRev), sh('ipRev') + '%', n0(A26.ipRes), n1(A26.ipMargin) + '%', '2,681', n0(C.q1fy27.segBook.ip[1])],
      ['Industrial Infra', n0(A26.infraRev), sh('infraRev') + '%', n0(A26.infraRes), n1(A26.infraMargin) + '%', '2,490', n0(C.q1fy27.segBook.infra[1])],
      ['Green Solutions (after its interest)', n0(A26.greenRev), sh('greenRev') + '%', n0(A26.greenRes), n1(A26.greenMargin) + '%', '3,398', n0(C.q1fy27.segBook.green[1])],
      ['Chemicals', n0(A26.chemRev), sh('chemRev') + '%', n0(A26.chemRes), n1(A26.chemMargin) + '%', '968', n0(C.q1fy27.segBook.chem[1])],
      { hl: true, cells: ['**Group (after ₹240 cr inter-segment)**', `**${n0(C.fy26.revenue)}**`, '100%', '**811**', '**7.6%**', '**9,537**', `**${n0(C.q1fy27.orderBook)}**`] },
    ], source: 'AR FY26 note 33 (segment results are PBIT before exceptional items and unallocated overheads; Green Solutions after ₹103 cr of allocated interest); Q1FY27 presentation (order book, new basis)' } },
    { callout: `**So what:** two-thirds of segment profit comes from Industrial Products, a steady franchise earning 10-12% PBIT (13-15% in a strong fourth quarter) when commodities behave. Industrial Infra is bigger but earns 2-5%. Green Solutions holds ${Math.round(3398 / 9537 * 100)}% of segment assets and earns nothing yet. Exports were ₹${n0(C.fy26.exportRevenue)} cr, ${Math.round(C.fy26.exportRevenue / C.fy26.revenue * 100)}% of FY26 revenue (AR FY26 note 33).` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'Sixty years of boilers; the last five spent learning which projects not to take',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(([w, t, s]) => [w, rup(t), `${HSRC[s]?.what || s} (${HSRC[s]?.published || ''})`]), source: 'Company filings and press reports as cited' } },
    { p: `**Impact on the numbers.** No equity has been issued for at least five years (AR FY26 note 15), so EPS growth equals profit growth. Exceptional items are small but not nil: a net ₹75 cr gain in FY24 (land sale ₹126 cr less an arbitration provision ₹51 cr) and a net ₹61 cr gain in FY26 (that provision reversed with ₹32 cr of interest, less ₹21 cr for the new labour codes). Screener puts them inside other income. On the house grid the forward-P/E median is the same with or without them (${n1(X.OWN.med)}x vs ${n1(X.OWNC.med)}x), so we use reported EPS. The Bio-CNG reclassification in FY27 changes segment history but not group numbers.` },
    { callout: '**Why it matters for valuation:** between FY23 and FY25 the market re-rated Thermax from ~40x to ~75x forward earnings on the energy-transition story (green hydrogen, Bio-CNG, renewables), just as those businesses started losing money. The de-rating since then is partly that story being re-priced. Our multiple uses the whole post-Apr-2021 history; the post-Apr-2024 window is a sensitivity.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industrial capex is steady, thermal power is back, the green markets depend on policy',
  blocks: [
    { p: rup(D.industry.demand) },
    { p: rup(D.industry.dataCentres) },
    { p: rup(D.industry.cost) },
    { p: rup(D.industry.green) },
    { callout: '**Our read:** the core markets (process heat, cooling, clean air and water for Indian factories) grow with industrial capex, roughly 10-15% a year in good years. The new thermal and data-centre orders add a cyclical upswing in large boilers. The green markets (Bio-CNG, hydrogen, green methanol) are real options but have so far cost Thermax money; we give them little value.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Thermax?', title: 'Yes for industrial capex and thermal power; partly for data centres; not yet for the green transition',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches Thermax', 'Verdict'], wide: [1], rows: [
      ['Indian industrial capex', 'Industrial Products revenue +12% (FY26), +11% (Q1FY27); backlog ₹5,370 cr (+16%)', '**Strong**'],
      ['Thermal power revival', '~₹1,600 cr 1x800 MW ultra-supercritical boiler (Mar-2026); "one of our biggest pipelines is from thermal" (Q1FY27 call); TBWES adding capacity', '**Strong, from FY28**'],
      ['US data centres', '₹400 cr+ boiler-parts order (Q1FY27); cooling win in FY26 and two more guided for Q3-Q4FY27; first US shipment recognised in Q3FY27', '**Emerging**'],
      ['Middle East and Africa projects', 'Dangote (₹584 cr), ~₹450 cr Middle East order; Q1 shipments to the Gulf delayed by the conflict', '**Mixed**'],
      ['Energy transition (Bio-CNG, hydrogen, renewables)', 'Bio-CNG overruns and no new orders for two years; FEPL losses; hydrogen at demo stage', '**Cost now**'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; AR FY26' } },
  ],
};

module.exports = { business, history, industry, tailwind };
