// Happy Forgings report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./HAPPYFORGE.ctx');
const { C, D, SA, n0 } = X;
const B = C.business, MX = B.sectorMix, GX = B.geoMix, CP = B.capacity, IPO = C.ipo;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Happy Forgings does: heavy crankshafts and axle parts, forged and machined in Ludhiana',
  blocks: [
    { p: `Happy Forgings (HFL), founded in 1979 by Paritosh Kumar Garg in Ludhiana and now run with his son Ashish Garg, heats steel bars and presses them into shape (forging), then machines most of the parts in-house to tolerances as tight as 5 microns. Its main products are crankshafts (it is India's second-largest maker of crankshafts for trucks and high-horsepower engines), front-axle beams and carriers, steering knuckles, differential cases, transmission parts and valve bodies. ${B.machinedShare.FY26}% of FY26 revenue was fully machined parts (73% in FY21). Customers are Indian and global makers of trucks, tractors, construction equipment, cars and industrial engines; the company does not name them. Three plants in Ludhiana have ${n0(CP.forgingMT.Q1FY27)} tonnes of forging and ${n0(CP.machiningMT.Q1FY27)} tonnes of machining capacity (Jun-2026).` },
    { exhibit: { type: 'table', title: 'Where the revenue comes from (% of revenue)', head: ['', ...MX.years], rows: [
      ['Commercial vehicles (trucks, buses)', ...MX.cv.map(v => v + '%')],
      ['Farm equipment (tractors)', ...MX.farm.map(v => v + '%')],
      ['Industrials (gensets, wind, rail, oil & gas, data centres)', ...MX.industrial.map(v => v + '%')],
      ['Off-highway (construction, mining)', ...MX.offHighway.map(v => v + '%')],
      ['Passenger vehicles', ...MX.pv.map(v => v + '%')],
      { hl: true, cells: ['**Domestic**', ...GX.domestic.map(v => `**${v}%**`)] },
      ['Deemed / indirect exports (via Indian customers)', ...GX.deemedExports.map(v => v + '%')],
      ['Direct exports (~60% to Europe)', ...GX.directExports.map(v => v + '%')],
    ], source: 'Q4FY26 call (FY26 mix); Q1FY27 investor presentation (4-Aug-2026). Percentages rounded by the company.' } },
    { pair: [
      { type: 'column', title: 'Volumes 1.8x in five years', unit: 'Finished-goods volume (tonnes)', x: SA.map(a => a.fy), series: [{ name: 'Volume', values: SA.map(a => a.volumeMT), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation' },
      { type: 'column', title: 'Realisation per kg 1.5x as machining rose', unit: 'Revenue per kg (₹)', x: SA.map(a => a.fy), series: [{ name: '₹ per kg', values: SA.map(a => a.realisationKg), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (FY23 excludes prior-period income; FY24 adjusted for an air-freight recovery)' },
    ] },
    { callout: `**So what:** this is a CV and tractor parts maker that is becoming an industrial one. CV plus farm were ${MX.cv[0] + MX.farm[0]}% of FY26 revenue and ${MX.cv[2] + MX.farm[2]}% in Q1FY27; industrials and PV went from ${MX.industrial[0] + MX.pv[0]}% to ${MX.industrial[2] + MX.pv[2]}%. Management wants them at 45-50% within three to four years. The margin edge comes from doing the hard part (heavy, fully machined crankshafts) in-house.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a family forger that grew with bigger presses, a private-equity partner and a 2023 IPO',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1979-2008', 'Founded with one unit making crank arms; heavy hammers; Kanganwal II plant; first 8,000T press', 'Crossed ₹100 cr revenue in 2007'],
      ['2017-2018', 'India Business Excellence Fund III (private equity) invests; second 8,000T press', 'Crossed ₹500 cr revenue in FY18'],
      ['FY21-23', 'Dugri plant (2021); third 8,000T press line; eight dedicated crankshaft lines', 'Revenue ₹585 cr (FY21) to ₹1,197 cr (FY23); EBITDA margin 27-28.5%'],
      ['Dec-2023', `IPO at ₹${IPO.price}: ₹${n0(IPO.sizeCr)} cr (₹${n0(IPO.freshCr)} cr fresh, ₹${n0(IPO.ofsCr)} cr sold by the promoter and the PE fund); listed 27-Dec-2023 at ~₹${n0(IPO.listingOpen)}`, 'Debt/equity 0.22x to 0.09x; liquid assets ~₹400 cr; shares 8.96 cr to 9.43 cr'],
      ['FY24-25', '6,300T press; first 14,000T press line; SUV crankshafts', 'Revenue +13% then +4% as export CV and farm markets fell'],
      ['FY26', '10,000T press (Q4); machining to 68,000 t; land for a 35 MW solar plant', 'Revenue +10%; EBITDA margin 30.4%; capex ₹461 cr'],
      ['Q1FY27', 'Second 4,000T press (PV); machining +7,200 t; price increases agreed with Indian OEMs', 'Revenue +27%, EBITDA margin 31.3%, PAT +39%'],
    ], source: 'Q1FY27 investor presentation; Q4FY26 and Q1FY27 calls; IPO documents as reported (Chittorgarh, Autocar Pro)' } },
    { callout: '**Pattern:** steady organic growth with no acquisitions, funded mainly from cash flow; each step up in press tonnage opened a new heavier product range. The family has never diluted below 78%, which now runs into the 25% public-float rule.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: strong Indian trucks and tractors, weak exports, and a scramble for heavy industrial forgings',
  blocks: [
    { bullets: [
      `**Commercial vehicles:** ${D.industry.cv}`,
      `**Tractors:** ${D.industry.farm}`,
      `**Industrials:** ${D.industry.industrial}`,
      `**Off-highway:** ${D.industry.offHighway}`,
      `**Costs:** ${D.industry.costs}`,
      '**Competition:** Bharat Forge is several times larger across the same parts; Ramkrishna Forgings, CIE Automotive (MFE/Bill Forge), Craftsman, Sansera and many unlisted forgers compete in parts of the range. In heavy CV and genset crankshafts the field is small; OEMs keep two or more qualified suppliers.',
    ] },
    { callout: '**So what:** HFL\'s Indian business rides strong truck and tractor cycles that have run for two years; its export business is weak; and its biggest new opportunity, heavy crankshafts for gensets and data-centre engines, depends on a plant that is not finished yet.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Happy Forgings? Indian trucks and tractors yes, data centres from FY28',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches HFL?', 'Evidence'], wide: [2], rows: [
      ['Indian truck cycle', 'Yes', 'Domestic CV +18% in Q1FY27 vs industry production +~10%; crankshaft share 32% targeted to 42% (MHCV)'],
      ['Indian tractor cycle', 'Yes', 'Farm +mid-20s in Q1FY27; share 41% targeted to 45%'],
      ['Data centres, gensets, energy', 'From FY28', 'Industrials +~50% in Q1FY27; heavy line (parts to 3 t) commercial from FY28; ~35-40% of the ₹950 cr order book'],
      ['PV localisation and exports', 'Yes', 'PV +70%+ in Q1FY27; one customer\'s share 32% to 47%; export PV orders being executed'],
      ['China+1 / Europe sourcing from India', 'Slowly', 'Europe ~60% of exports; strong enquiries but long qualification; export CV −12% in Q1FY27'],
      ['US/Europe truck and tractor recovery', 'Not yet', 'FY26 export CV down; US/EU tractor demand subdued (low farm incomes, high rates)'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations' } },
  ],
};

module.exports = { business, history, industry, tailwind };
