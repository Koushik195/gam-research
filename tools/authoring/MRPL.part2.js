// Mangalore Refinery & Petrochemicals report, part 2: what the company does, history and corporate actions, industry,
// tailwind test.
const X = require('./MRPL.ctx');
const { C, D, SG, n0, n1, EPT, FYH, A26 } = X;
const BU = C.business, PR = BU.productionFY26, EX = BU.exportsFY26;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A single 15 MMTPA coastal refinery with an aromatics complex, owned by ONGC and HPCL',
  blocks: [
    { p: `Mangalore Refinery and Petrochemicals (MRPL) runs one refinery of ${BU.refiningCapacity} MMTPA on the Karnataka coast, next to New Mangalore Port, together with a 440 KTPA polypropylene unit and the paraxylene-benzene aromatics complex of the former ONGC Mangalore Petrochemicals (OMPL), merged in May-2022. It is a subsidiary of ONGC (71.63%); HPCL, itself an ONGC subsidiary, holds 16.96%. In FY26 it processed ${BU.crudeProcessedFY26} MMT of crude (${BU.utilisationFY26}% of capacity, distillate yield ${BU.distillateYieldFY26}%) from 273 grades, and produced ${PR.total} MMT of products: diesel ${PR.hsd}, petrol ${PR.ms}, jet fuel ${PR.atf}, LPG ${PR.lpg}, pet coke ${PR.petcoke}, polypropylene ${PR.pp}, benzene ${PR.benzene} MMT. It reports one segment (downstream petroleum).` },
    { exhibit: { type: 'table', title: 'Where the product goes (FY26)', head: ['Channel', 'What', 'Size'], wide: [1], rows: [
      ['Exports', 'Surplus over the domestic market: petrol (95 and 92 RON), diesel, jet fuel, benzene, naphtha', `${EX.total} MMT (a third of output)`],
      ['Oil marketers and institutions', 'Bulk sales to the PSU marketers (incl. HPCL) and institutional buyers in Karnataka and nearby states; 4.07 MMT through the Petronet MHB pipeline to Bengaluru', 'Most of the domestic volume'],
      ['Own HiQ retail', '252 fuel stations (85 added in FY26) in Karnataka, Kerala, Tamil Nadu, Andhra Pradesh', `${BU.retail.msHsdSoldFY26ML} million litres of petrol and diesel (~2% of output)`],
      ['Polypropylene and aromatics', 'PP sold business-to-business through warehouses in Gujarat and Madhya Pradesh; paraxylene and benzene from the SEZ aromatics complex', `PP ${n0(PR.pp * 1000)} kt; benzene ${n0(PR.benzene * 1000)} kt`],
      ['Shell MRPL Aviation (50% JV)', 'Jet fuel at southern airports', '₹2,706 cr turnover; ₹15 cr dividend to MRPL'],
    ], source: 'AR FY26 (board\'s report, MD&A pp67-69)' } },
    { pair: [
      { type: 'donut', title: 'FY26 output: diesel 45%, petrol 22%, jet fuel 13%', unit: '% of 15.2 MMT of products', x: ['Diesel', 'Petrol', 'Jet fuel', 'LPG', 'Pet coke', 'Polypropylene', 'Others'], series: [{ name: 'Share', values: [PR.hsd, PR.ms, PR.atf, PR.lpg, PR.petcoke, PR.pp, PR.total - PR.hsd - PR.ms - PR.atf - PR.lpg - PR.petcoke - PR.pp].map(v => Math.round(v / PR.total * 1000) / 10), fmt: 'pct' }], source: 'AR FY26 MD&A, production table' },
      { type: 'column', title: 'Throughput 15-18 MMT: shutdowns, not demand, set the volume', unit: 'Crude throughput (MMT)', x: FYH, series: [{ name: 'Throughput', values: FYH.map(f => X.yr(f).throughput), fmt: 'n1' }], labels: 'all', source: 'Company results releases as charted by PL (16-Jul-2026); FY26 per the Q4 release' },
    ] },
    { p: 'What makes MRPL different from the three oil marketers is that it is almost a pure refiner. It does not hold retail prices down when crude spikes (it sells in bulk to the marketers and institutions, and exports a third of its output), so the Q1FY27 marketing losses that hit IOC, BPCL and HPCL did not reach it. But it also has nothing to cushion a bad refining year: no marketing margin, no upstream, no gas. Its profit is the gross refining margin (GRM) on ~17-18 MMT a year, less ~₹4,000 cr of operating costs (PL puts opex at US$3.4/bbl), less interest on ~₹15,000 cr of debt. MRPL stopped publishing its GRM in Q3FY26, so investors now have to infer it.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a troubled expansion to ONGC\'s refining arm: the events that shaped the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [2], rows: [
      ['Mar-2003', 'ONGC buys 51%, later ~72%', 'ONGC subsidiary; HPCL keeps 16.96%'],
      ['Mar-2012', 'Phase III: 11.82 → 15 MMTPA', 'Secondary units delayed for years by captive-power problems'],
      ['Q1FY16', 'Polypropylene unit commissioned', '440 KTPA of petrochemicals'],
      ['FY20-FY21', 'Covid and weak cracks; summer water shortages until the desalination plant (Q3FY21)', 'Losses: ₹4,043 cr (FY20), ₹765 cr (FY21); GRM −US$0.2 and 3.9/bbl'],
      ['Jan-2021', 'Buys ONGC\'s 49% of OMPL for cash', '₹6,858 cr of capex and long-term investment in FY21; debt peaks at ₹24,062 cr (Mar-21)'],
      ['1-May-2022', 'OMPL amalgamated (appointed date 1-Apr-2021)', 'No new shares: 175.26 cr shares throughout; aromatics inside MRPL'],
      ['FY23-FY24', 'Ukraine war cracks; GRM US$9.9 and 10.4/bbl', 'EBITDA ₹6,528 cr and ₹7,857 cr; debt down to ₹12,687 cr'],
      ['FY25', 'Cracks collapse; GRM US$4.5/bbl', 'EBITDA ₹2,306 cr, profit ₹56 cr: the trough year in our valuation'],
      ['May-Jun 2025', 'Phase-II shutdown and catalyst change', 'Throughput 17.0 MMT in FY26 (18.2 in FY25)'],
      ['Q3FY26', 'GRM disclosure discontinued; record quarter (EBITDA ₹2,785 cr)', 'Investors infer GRM from results'],
      ['Early 2026', 'West Asia war: cracks at decade highs, crude above US$100; Government imposes special export duty (SAED)', 'Q4FY26 EBITDA cut by a ₹610 cr forex loss; debt up ~₹5,000 cr in the quarter as inventories swelled'],
      ['Mar-2026', 'Independent directors\' terms end (27-Mar); ₹4 interim dividend (3-Mar)', 'Board acts as Audit Committee; ₹701 cr paid'],
      ['FY26 / FY27', 'Opts for the 25.17% tax regime', '~₹661 cr one-off tax charge in FY26; Q1FY27 tax rate 24.7%'],
      ['Q1FY27', 'Prior-period product price revisions', '~₹470 cr exceptional income inside Q1 other income (PL)'],
    ], source: 'AR FY26; HDFC Securities (8-Feb-2026); PL (25-Apr, 16-Jul, 10-Aug-2026); Q3FY26 call; Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Refining margins: a cyclical, global price that Delhi taxes when it gets too high',
  blocks: [
    { p: `${D.industry.cracks} ${D.industry.capacity}` },
    { pair: [
      { type: 'column', title: 'MRPL\'s GRM: −US$0.2 to 10.4/bbl in ten years', unit: 'Reported GRM (US$/bbl)', x: SG.grmLong.labels, series: [{ name: 'GRM', values: SG.grmLong.values, fmt: 'n1' }], labels: 'all', source: 'AR FY26, ten-year performance table' },
      { type: 'column', title: 'EBITDA per tonne follows the GRM', unit: 'EBITDA per tonne of crude throughput (₹)', x: FYH, series: [{ name: '₹ per tonne', values: FYH.map(f => Math.round(EPT[f])), fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA ÷ throughput (company releases via PL)' },
    ] },
    { p: `${D.industry.pricing} ${D.industry.demand} The ten-year average GRM is US$6.6/bbl (FY17-FY26) and the FY22-FY26 average US$8.5: the last five years were better than the decade, which is why we do not extrapolate the war-time cracks.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the 2026 crack spike reach MRPL? Partly: the export duty takes much of it',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach MRPL?', 'Evidence'], wide: [2], rows: [
      ['Decade-high diesel and petrol cracks (2026)', '**Partly**', 'Post-SAED cracks US$29.7 (diesel) and 32.4 (petrol) in Q1FY27, yet MRPL\'s implied GRM was only US$8.3/bbl vs a reported US$11.2 in Q4FY26 (PL): the duty and higher crude costs took most of it.'],
      ['Indian fuel demand growth', '**Little**', 'A third of output is exported; domestic sales are bulk to the marketers. Volume is capped by the 15 MMTPA refinery, already run at 105-120%.'],
      ['Own retail (HiQ)', '**Small, slowly**', '252 outlets sold 344 million litres in FY26, ~2% of output; 500 in three years and 1,000 in five years planned. Elara values it at ~₹33/share by FY29E.'],
      ['Petrochemicals (crude to chemicals)', '**Not yet**', 'Phase IV (₹30,000-40,000 cr) is not sanctioned; PL gives ₹23/share of option value 3-4 years out. IBB demo plant (200 TPA) is tiny.'],
      ['Lower tax rate', '**Yes, from FY27**', 'Tax 25.2% vs 35% before: ~₹390 cr a year more profit at FY26 PBT.'],
      ['Sustainable aviation fuel (CORSIA from 2027)', '**Option only**', '20 KLPD demo bio-ATF (₹364 cr, Jan-2027); ISCC CORSIA certificate for co-processing used cooking oil.'],
    ], source: 'PL (16-Jul, 10-Aug-2026); AR FY26; Elara (19-Jan-2026); GAM Research' } },
    { callout: `**Verdict:** the one tailwind that matters, refining margins, reaches MRPL only through a filter the Government controls. We assume ₹3,300-3,400 of EBITDA per tonne (FY22-26 average ₹${n0(X.eptAvg)}), not the war-time cracks.` },
  ],
};

module.exports = { business, history, industry, tailwind };
