// Chennai Petroleum report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./CHENNPETRO.ctx');
const { C, D, A26, n0, n1, GRMH } = X;
const BU = C.business, PS = BU.productShareFY26, CF = BU.configuration, OP = C.operations.annual.find(a => a.fy === 'FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'One 10.5 MMTPA refinery in Chennai that sells ~90% of its output to its parent, Indian Oil',
  blocks: [
    { p: `Chennai Petroleum (CPCL, formerly Madras Refineries) runs one refinery at Manali, Chennai, with ${BU.capacityMmtpa} MMTPA of crude capacity (three crude units of ${CF['CDU-I']}, ${CF['CDU-II']} and ${CF['CDU-III']} MMT) and a Nelson complexity of ${BU.nelsonComplexity}: a hydrocracker (${CF.hydrocracker} MMT), a fluid catalytic cracker, a delayed coker (${CF['resid (DCU)']} MMT), diesel hydrotreaters, and lube and wax units that no other Indian refinery has in combination. In FY26 it processed a record ${OP.throughput} MMT (112% of capacity) with a distillate yield of ${OP.distillateYield}% and earned a GRM of US$${OP.grm}/bbl. Indian Oil owns 51.89% and Naftiran Intertrade, an affiliate of the National Iranian Oil Company, 15.40%. It has ${n0(BU.employees)} employees.` },
    { p: `CPCL is a refiner, not a marketer. About 90-92% of what it makes (mostly diesel and petrol) goes to IOC under a long-term agreement at the refinery transfer price (RTP), an import-parity price set at industry level; the other 7-8% is niche products (low-sulphur naphtha, pharma-grade hexane, mineral turpentine oil, wax, lube base stock, petrochemical feedstock for Manali's downstream plants) that management says earn ~15% of the margin. It buys its own crude: 55-60% on one-year term contracts from the Middle East at official selling prices, the rest spot (Russia 25-30% of intake, West Africa) and ~10% Indian. It can run up to 70% high-sulphur crude and switches between sweet and sour grades on price (52% sour in FY26).` },
    { pair: [
      { type: 'donut', title: `FY26 turnover: diesel ${Math.round(PS.HSD)}%, petrol ${Math.round(PS.MS)}%, naphtha ${Math.round(PS.Naphtha)}%`, unit: '% of turnover', x: ['Diesel (HSD)', 'Petrol (MS)', 'Naphtha', 'Jet fuel (ATF)', 'LPG', 'Bitumen', 'Other'], series: [{ name: 'Share', values: [PS.HSD, PS.MS, PS.Naphtha, PS.ATF, PS.LPG, PS.Bitumen, Math.round((100 - PS.HSD - PS.MS - PS.Naphtha - PS.ATF - PS.LPG - PS.Bitumen) * 100) / 100], fmt: 'pct' }], source: 'AR FY26 business responsibility report' },
      { type: 'column', title: 'GRM above the Singapore benchmark every year since FY23', unit: 'US$ per barrel', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'CPCL', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(f => GRMH[f]), fmt: 'n1' }, { name: 'Singapore', values: ['FY23', 'FY24', 'FY25', 'FY26'].map(f => X.yr(f).singapore), fmt: 'n1' }], labels: 'all', source: 'CPCL presentation (Sep-2025); AR FY26' },
    ] },
    { p: 'Two side businesses are starting: CPCL opened its first fuel station under the "SOOPER" brand in Chennai on 20-May-2026 (300 approved; ~₹400 cr) and is building a ₹1,620 cr Group II/III lube base-stock plant (~250 KTPA) to replace imports. Both are small against a ₹63,000 cr refining business. The big one is the Nagapattinam joint venture (CBRPL), a separate chapter below.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty years: from an Indo-US-Iranian JV to an IOC subsidiary, through two crises',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [2], rows: [
      ['Dec-1965', 'Madras Refineries formed by the Government, Amoco and NIOC (74:13:13)', 'Iran\'s stake (now Naftiran, 15.40%) dates from here'],
      ['1994 / FY2001', 'IPO; the Government sells its stake to IOC (now 51.89%)', 'Subsidiary of IOC, which buys most of the output'],
      ['FY20', 'Inventory losses and weak margins at the start of Covid', 'Net loss ₹2,056 cr; net worth fell to ₹1,192 cr (standalone); debt ₹8,698 cr'],
      ['1-Apr-2019', 'Cauvery Basin (Nagapattinam) 1 MMTPA refinery shut (could not meet BS-VI)', 'Impaired; the site is the base for the CBRPL project'],
      ['FY23', 'Ukraine war: diesel cracks spike; GRM US$11.91/bbl', 'EBITDA ₹5,698 cr, profit ₹3,532 cr; debt cut from ₹9,238 cr to ₹4,260 cr'],
      ['Jan-2023', 'CBRPL incorporated (9 MMTPA Nagapattinam JV)', '₹1,438 cr spent by Mar-26, held for transfer'],
      ['Dec-2023', 'Cyclone Michaung oil spill', '₹73.68 cr environmental compensation levied (stayed by NGT)'],
      ['FY25', 'Cracks collapse; GRM US$4.22/bbl', 'EBITDA ₹1,038 cr, profit ₹214 cr'],
      ['FY26', 'Record throughput 11.71 MMT; GRM US$9.28; last ₹500 cr of IOC preference shares redeemed', 'Profit ₹3,103 cr; DPS ₹62 (record); net debt ₹216 cr'],
      ['End-Feb 2026 onward', 'US-Iran war; export duties on diesel and ATF (27-Mar-2026)', 'Q1FY27 GRM US$8.78 vs ~US$25 Singapore'],
      ['Jun-2026', 'Elevated to Navratna (the 28th CPSE)', 'More autonomy on investment decisions (AR FY26)'],
    ], source: 'ICRA (14-Sep-2026); AR FY26; Q4FY26 call; Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Refining margins are global, set in Singapore and taxed in Delhi',
  blocks: [
    { p: `${D.industry.capacity} ${D.industry.margins}` },
    { p: D.industry.war2026 },
    { p: D.industry.pricing },
    { exhibit: { type: 'table', title: 'Who\'s who in Indian refining', head: ['Company', 'Owner', 'Role', 'Note'], wide: [3], rows: [
      ['Indian Oil', 'Government 51.5%', 'Refining, pipelines, marketing', 'CPCL\'s parent and main customer'],
      ['BPCL, HPCL', 'Government / ONGC', 'Refining and marketing', 'Retail prices held in crises'],
      ['MRPL', 'ONGC / HPCL', 'Standalone refiner (Mangalore)', 'The closest listed peer'],
      ['Chennai Petroleum', 'IOC 51.89%, Naftiran 15.40%', 'Standalone refiner (10.5 MMTPA)', 'Sells ~90% to IOC at RTP'],
      ['Reliance, Nayara', 'Private', 'Export-oriented refiners', 'Larger, more complex, own retail'],
    ], source: 'AR FY26; company filings; GAM' } },
    { callout: '**So what:** a standalone refiner keeps the whole refining margin and none of the marketing margin, so it is the cleanest way to own the crack cycle in India, and the most exposed when the Government taxes it. In 2022 a windfall tax, and in 2026 export duties, took a large part of the boom.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Do the tailwinds reach CPCL\'s shareholders? Cracks yes, but taxed; demand growth hardly matters',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches CPCL', 'Verdict'], wide: [1], rows: [
      ['High global cracks after the 2026 war', 'Singapore GRM ~US$25 in Q1FY27; CPCL US$8.78 after export duties and the RTP adjustment', 'Partly: most of the windfall went to the state'],
      ['Indian fuel demand growth (3-5% a year)', 'CPCL already runs at 107-112%; IOC buys everything it makes', 'Does not matter much: capacity is the limit'],
      ['Russian and other discounted crude', '25-30% of intake from Russia; landed-cost buying across 150+ grades', 'Reaches it, but discounts vary and sanctions are a risk'],
      ['Operational gains', 'Distillate yield 75.7% → 79.1%, fuel & loss 8.51% → 7.73% in FY26', 'Reaches it: part of the premium to Singapore'],
      ['Petrochemicals and specialties', 'Hexane capacity doubled, pentane and textile-grade MTO trials, LOBS II/III', 'Small: 7-8% of volume, ~15% of margin'],
      ['Energy transition', 'Net zero by 2046 target; EVs and ethanol cap petrol demand long term', 'A cost and a terminal-value risk'],
    ], source: 'AR FY26; Q4FY26 call; ICRA; GAM' } },
  ],
};

module.exports = { business, history, industry, tailwind };
