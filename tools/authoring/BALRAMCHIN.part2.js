// Balrampur report, part 2: what the company does, history & corporate actions, the industry and its policy levers, tailwind test.
const X = require('./BALRAMCHIN.ctx2');
const { n0, n1, n2, C, D, KP, fy26, fy25, FY26, rup, SUG, DIS, PLA, BS } = X;
const PR = C.profile, PO = C.policy, K6 = KP.filter(r => r.fy >= 'FY20');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Balrampur does: crushes ~10 million tonnes of UP cane a year into ~1 million tonnes of sugar, turns the leftovers into ethanol and power, and is about to turn sugar into bioplastic',
  blocks: [
    { p: `Balrampur Chini Mills owns ${PR.plants.split(' (')[0]} (${n0(PR.crushTcd)} tonnes of cane a day) in eastern and central Uttar Pradesh. In FY26 it crushed ${n0(fy26.crush)} lakh quintals (~10.3 million tonnes) of cane bought from farmers at the state-set price, made ${n1(KP.at(-1).sugarProd)} lakh quintals of sugar at a net recovery of ${fy26.recNet}% (${fy26.recGross}% before cane was diverted to ethanol) and sold ${n1(fy26.sugarSales)} lakh quintals at ₹${fy26.sugarReal}/kg, mostly to bulk buyers and traders. What is left after the sugar comes out is used in-house: **molasses** (and, when allowed, cane juice and B-heavy molasses that carry some sugar with them) feeds five distilleries with ${n0(PR.distilleryKlpd)} kilolitres a day of capacity, which sold ${fy26.distSales} crore litres of ethanol and spirits in FY26 at ₹${fy26.distReal} a litre, mostly to the oil companies for blending into petrol; **bagasse** fires ten co-generation plants (${PR.cogenMwSaleable} MW saleable) that run the mills and export ~${KP.at(-1).powerExport} crore units a year to the UP grid at ~₹${KP.at(-1).powerReal} a unit. Since FY26 power is reported inside the Sugar segment. The fourth business is not yet running: an **80,000-tonne-a-year PLA (polylactic acid) plant** at Kumbhi, India's first, which will ferment the company's own sugar into lactic acid and polymerise it into a compostable plastic used for packaging, films, straws, cutlery and bottles. Lactic acid is due in October 2026 and PLA in December.` },
    { pair: [
      { type: 'hbar', title: 'FY26 segment revenue: sugar ₹5,507 cr (incl. ₹988 cr sold to its own distilleries), distillery ₹1,721 cr', unit: '₹ crore, FY26, incl. inter-segment sales (eliminated: ₹995 cr)', x: ['Sugar (incl. co-gen)', 'Distillery', 'PLA (traded)', 'Others'], series: [{ name: 'Revenue', values: [fy26.sugarRev, fy26.distRev, fy26.plaRev, fy26.otherRev].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38(12)' },
      { type: 'hbar', title: 'FY26 segment PBIT: sugar ₹515 cr, distillery ₹203 cr, PLA a ₹17 cr start-up loss', unit: '₹ crore, FY26', x: ['Sugar (incl. co-gen)', 'Distillery', 'PLA', 'Others'], series: [{ name: 'PBIT', values: [fy26.sugarPbit, fy26.distPbit, fy26.plaPbit, fy26.otherPbit].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 note 38(12)' },
    ] },
    { exhibit: { type: 'table', title: 'The integrated chain in FY26', head: ['Step', 'FY26', 'What drives it'], wide: [2], rows: [
      ['Cane crushed', `${n0(fy26.crush)} lakh qtl (season 2025-26: ~1,043)`, 'Cane area and yield in the mills\' reserved areas; state cane price ₹400/qtl'],
      ['Recovery (sugar per 100 kg cane)', `${fy26.recGross}% gross; ${fy26.recNet}% after diversion`, 'Weather, cane variety and disease (red rot and top borer hit the 2025-26 crop), diversion to ethanol'],
      ['Diverted to ethanol', `${C.kpis.rows.at(-1).caneToBheavy} lakh qtl of cane to B-heavy, ${C.kpis.rows.at(-1).caneToSyrup} to syrup; ${n1(C.kpis.rows.at(-1).sacrificeBheavy + C.kpis.rows.at(-1).sacrificeSyrup)} lakh qtl of sugar given up`, 'Government permission and the ethanol vs sugar price'],
      ['Sugar sold', `${fy26.sugarSales} lakh qtl at ₹${fy26.sugarReal}/kg (₹${n0(fy26.sugarProductRev)} cr)`, 'Monthly release quota, exports (0.9 lakh qtl), MSP floor ₹31/kg'],
      ['Alcohol sold', `${fy26.distSales} cr litres at ₹${fy26.distReal} (B-heavy 10.4, syrup 7.5, grain 4.7, C-heavy 1.2, spirits 2.7)`, 'OMC allocation and fixed ethanol prices by feedstock'],
      ['Power exported', `${KP.at(-1).powerExport} cr units at ₹${KP.at(-1).powerReal}`, 'UPERC tariff (raised from Apr-2024)'],
      ['Bagasse sold', `₹${n0(fy26.bagasseRev)} cr`, 'Fuel demand; PLA will use steam and power from Kumbhi'],
    ], source: 'AR FY26 note 38(12); Q4FY26 presentation pp.11-18' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years in UP sugar: built and bought ten mills, went heavily into distilleries after 2018, returned ₹1,660 cr to shareholders in a decade, and is now spending ₹3,080 cr on its first non-sugar product',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened'], wide: [1], rows: C.history.map(([w, t]) => [w, rup(t)]), source: C.historySrc } },
    { callout: `**Corporate actions that matter for the model.** (1) The **₹450 cr preferential issue** (93,16,771 shares at ₹483, allotted 3-Jun-2026 to 11 investors, promoters ₹193 cr) raised the share count 4.6% to 21.13 cr: FY27E EPS is on the new count. (2) **Auxilo Finserve** (30.47%, education loans) is an associate: its profit share (₹${n1(FY26.associateShare)} cr in FY26) sits in other income, and its funding rounds produced deemed-disposal gains (₹140 cr pre-tax in FY24, ₹56.7 cr in FY25) that we strip out of EPS history. (3) From FY26 **co-generation is reported inside Sugar**, and PLA is a new segment. (4) The six **buybacks** (last in FY23) cut shares by ~18%; none is planned while PLA is built.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry & policy', kicker: 'Industry', title: 'The industry: a regulated crop where the government sets the cane price, the sugar floor, exports, ethanol prices and now imports; in 2026 the cycle turned up sharply',
  blocks: [
    { p: rup(`India makes 300-340 LMT of sugar in a normal year and eats 280-290 LMT (PIB). The 2025-26 season disappointed: ~306 LMT against an initial 343 LMT, after red rot, top borer and waterlogging. Opening stocks of ~5 MMT fell towards ~3-3.5 MMT, and in July-August 2026 retail prices jumped 15.6% in a month to ₹55.70/kg; ex-mill prices reached ₹48-49/kg in mid-August from ₹38-41/kg in June. The Centre reacted within weeks: a 400-tonne stock limit on dealers (1-Aug to 30-Nov), a 15-day limit on bulk users (from 1-Sep), physical checks for hoarding, 10 LMT of raw sugar allowed in at nil duty until 31-Oct (the first such move in a decade) and an early start to crushing (15-Oct). The policy levers, and where they stood on 30-Sep-2026:`) },
    { exhibit: { type: 'table', title: 'Who sets what (status on 30-Sep-2026)', head: ['Lever', 'Who', 'Status', 'Effect on Balrampur'], wide: [2, 3], rows: [
      ['Cane price', 'UP government (SAP); Centre (FRP)', `SAP ₹400/qtl for SS26 (from ₹370); FRP ₹365/qtl for SS27 at 10.25% recovery; SS27 SAP not yet set`, 'Each ₹10/qtl ≈ ₹0.9/kg of sugar cost, ~₹100 cr of EBITDA'],
      ['Sugar floor (MSP)', 'Centre', 'Minimum selling price ₹31/kg since Feb-2019; industry asks for ₹40+', 'Irrelevant at ₹45; matters in a glut'],
      ['Release quota', 'Centre', 'Monthly sale quotas per mill', 'Sets the pace of sales and inventory'],
      ['Exports', 'Centre', 'SS26: ~1.58 MMT allowed, ~0.7-0.8 MMT shipped, then barred to 30-Sep-2026; none expected in SS27', 'Balrampur swapped most of its 5.21 lakh qtl quota for domestic sales'],
      ['Imports', 'Centre (DGFT)', '10 LMT duty-free raw sugar to 31-Oct-2026', 'Caps domestic prices near import parity (~₹50/kg per DAM Capital)'],
      ['Ethanol price', 'Centre (OMCs)', 'C-heavy ₹57.97, B-heavy ₹60.73, juice ₹65.61, maize ₹71.86 per litre; sugar routes unchanged for three years', 'Squeezed distillery margins'],
      ['Diversion to ethanol', 'Centre', 'ESY26: 289 cr litres allotted to sugar routes (syrup, B-heavy, C-heavy); company expects B-heavy and juice to be barred for 2026-27', 'More sugar, less sugar-route ethanol'],
      ['Molasses', 'UP government', '18% reserved for country liquor', 'Limits molasses for ethanol'],
    ], source: 'PIB 26-Aug-2026; Q4FY26 and Q1FY27 presentations; Q1FY27 call; Business Today 20-Aug and 1-Sep-2026' } },
    { pair: [
      { type: 'column', title: 'Balrampur\'s realisation: ₹30 to ₹41/kg in six years; the 2026 spike comes on top', unit: 'Average sugar realisation (₹/kg); FY27-29E = GAM', x: [...K6.map(r => r.fy), 'FY27E', 'FY28E', 'FY29E'], series: [{ name: '₹/kg', values: [...K6.map(r => r.sugarReal), ...BS.realisation], fmt: 'n1' }], labels: 'all', source: 'Company presentations; GAM' },
      { type: 'column', title: 'Ethanol prices by route: three years without a rise for sugar-based ethanol', unit: '₹ per litre (OMC procurement price by ethanol supply year)', x: ['C-heavy', 'B-heavy', 'Juice/syrup', 'FCI rice', 'Maize'], series: ['ESY24', 'ESY25', 'ESY26'].map(y => ({ name: y, values: [0, 1, 2, 4, 5].map(i => PO.ethanolPrices[y][i]), fmt: 'n1' })), labels: 'none', source: 'Q1FY27 presentation p.19' },
    ] },
    { callout: '**So what.** Sugar is a political commodity: when prices fall the government props them up (exports, ethanol diversion, MSP talk), when they rise it caps them (stock limits, imports, export bans). The 2026 spike therefore raises Balrampur\'s profit for a year or two, but the cane price follows (UP votes in early 2027) and the state will not let the consumer price run. Our base case keeps realisations near ₹45/kg, well below the August peak.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the sugar-price tailwind reaches Balrampur in full in FY27; the ethanol tailwind of 2019-24 has turned into a headwind; PLA rides a plastics-ban tailwind that is still on paper',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the tailwind reach the company?', head: ['Tailwind', 'Reaches Balrampur?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['Tight sugar balance, higher prices', 'Yes, with a lag', `Q1FY27 realisation ₹41.55/kg on stock costed at ₹37.19; ~45.7 lakh qtl in stock at Jun-26 sells at the new prices; FY27E EBITDA per kg ~₹${n1(SUG[0].perKg)} vs ₹6.2`, 'Strong in FY27-28, then cane catches up'],
      ['No B-heavy / juice diversion in 2026-27', 'Mixed', `More sugar (net recovery ~11.3% vs 9.3%), fewer litres (distillery ~${DIS[1].vol} vs ${fy26.distSales} cr litres)`, 'Positive at ₹45/kg sugar, negative if sugar falls'],
      ['E20 and beyond', 'Weakly', 'Blending reached ~20%; three-quarters of ethanol now comes from grain; sugar-route prices frozen', 'The growth went to grain distillers'],
      ['Plastic bans, compostable packaging mandates', 'Not yet', 'BIS standards for PLA straws and bags; pan-masala packaging rules under discussion; 100+ customers on imported PLA', 'A real option, unproven at 80,000 t'],
      ['UP bioplastic incentives', 'Yes, conditionally', '50% capital subsidy, SGST refund, 5% interest subvention; needs 40% then 75% utilisation', 'Upside not in our base'],
    ], source: 'Company presentations and Q1FY27 call; PIB; GAM Research' } },
    { callout: `**Verdict:** this is a cyclical upturn landing on a business whose structural growth engine (ethanol) has stalled, with a large new option (PLA) attached. We model sugar EBITDA of ₹${SUG.map(s => n0(s.e)).join(' / ')} cr for FY27-29E (₹${n0(fy26.sugarEbitdaM)} cr in FY26) and PLA reaching ₹${n0(PLA[2].e)} cr of EBITDA in FY29E at ${n1(PLA[2].util)}% utilisation.` },
  ],
};

module.exports = { business, history, industry, tailwind };
