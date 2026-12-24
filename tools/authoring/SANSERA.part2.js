// Sansera Engineering report, part 2: what the company does, history and corporate actions, industry and the tailwind test.
const X = require('./SANSERA.ctx');
const { C, D, n0, n1, yr } = X;
const I = D.industry, rup = s => String(s).replace(/Rs ?/g, '₹');
const y26 = yr('FY26'), y21 = yr('FY21');

const business = {
  id: 'business', nav: 'What Sansera does', kicker: 'The business', title: 'A precision forger and machinist: engine parts for vehicle makers, and now aircraft, defence and chip-tool parts',
  blocks: [
    { p: rup(`Sansera Engineering was founded in Bengaluru in 1981 by S Sekhar Vasan, who is still chairman and managing director. It turns steel and aluminium bars into finished, machined parts: it forges the rough shape, heat-treats it, machines it to micron tolerances and often assembles it, all in its own plants, on lines it partly builds itself. Its biggest products are connecting rods (35.5% of FY26 sales), rocker arms (15.1%) and crankshaft assemblies (14.1%) for motorcycles, scooters, cars and trucks. It reports one operating segment but discloses revenue by end use. **Auto-ICE** (${n1(y26.icePct)}% of FY26 revenue): engine and transmission parts that only a combustion engine needs. **Auto tech-agnostic & xEV** (${n1(y26.taxPct)}%): suspension, braking, steering and chassis parts that any vehicle needs, plus EV and hybrid drivetrain parts. **Non-auto** (${n1(y26.adsPct + y26.onaPct)}%): aerospace, defence and semiconductor-equipment parts (ADS, ${n1(y26.adsPct)}%) and off-road, agriculture and other engineering parts (${n1(y26.onaPct)}%).`) },
    { exhibit: { type: 'table', title: 'Revenue by end use (₹ crore)', head: ['End use', 'What it makes', 'FY21', 'FY26', 'Q1FY27', 'Share FY26', 'Growth FY21-26 (a year)'], wide: [1], rows: [
      ['**Auto-ICE**', 'Connecting rods, crankshafts, rocker arms, gear-shift forks, stem parts for 2W, PV and CV engines', n0(y21.iceRev), n0(y26.iceRev), n0(X.SQ.at(-1).iceRev), `${n1(y26.icePct)}%`, `${n1((Math.pow(y26.iceRev / y21.iceRev, 0.2) - 1) * 100)}%`],
      ['**Tech-agnostic & xEV**', 'Suspension, braking and steering parts; EV rotor shafts, motor housings, drivetrain gears', n0(y21.taxRev), n0(y26.taxRev), n0(X.SQ.at(-1).taxRev), `${n1(y26.taxPct)}%`, `${n1((Math.pow(y26.taxRev / y21.taxRev, 0.2) - 1) * 100)}%`],
      ['**ADS**', 'Aero-engine and aerostructure parts, defence parts, ultra-precision parts for semiconductor-equipment makers', n0(y21.adsRev), n0(y26.adsRev), n0(X.SQ.at(-1).adsRev), `${n1(y26.adsPct)}%`, `${n1((Math.pow(y26.adsRev / y21.adsRev, 0.2) - 1) * 100)}%`],
      ['**Other non-auto**', 'Off-road, agriculture, engineering and capital goods', n0(y21.onaRev), n0(y26.onaRev), n0(X.SQ.at(-1).onaRev), `${n1(y26.onaPct)}%`, `${n1((Math.pow(y26.onaRev / y21.onaRev, 0.2) - 1) * 100)}%`],
    ], source: 'Q1FY27 presentation slides 14-18 and 29 (sales mix x revenue)' } },
    { pair: [
      { type: 'hbar', title: 'Product mix FY26: connecting rods still a third of sales', unit: '% of FY26 sales', x: ['Connecting rods', 'Rocker arms', 'Crankshaft assemblies', 'Aerospace products', 'Gear-shifter forks', 'Stem parts', 'Integral crankshafts', 'Others'], series: [{ name: 'FY26', values: [35.5, 15.1, 14.1, 9.6, 4.7, 3.4, 2.1, 15.5], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation slide 30' },
      { type: 'column', title: 'Top-five customers: 59% of sales (FY21) to 44.5% (FY26)', unit: '% of sales', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Top five', values: [59.2, 53.9, 50.8, 47.3, 46.2, 44.5], fmt: 'pct' }, { name: 'Largest customer', values: [20.7, 16.6, 14.3, 14.5, 13.7, 13.0], fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation slide 30' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Plants', rup(C.business.plants)], ['Customers', rup(C.business.customers)], ['Exports', rup(C.business.exports)], ['People', rup(C.business.employees)],
    ], source: 'Q1FY27 presentation (12-Aug-2026); Q1FY27 call (13-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Bengaluru forge to a listed precision group: a Swedish buy, a QIP and a pivot to aerospace and chips',
  blocks: [
    { p: 'For most of its history Sansera was a two-wheeler and car engine-parts supplier, first to Maruti Udyog (its first order) and then to the big Indian and Japanese two-wheeler makers. It bought a Swedish maker of truck connecting rods (Mape, now Sansera Sweden) for a European foothold, opened a dedicated aerospace plant in Bengaluru, and listed in Sep-2021 through an offer for sale by its private-equity investors and founders (the company raised nothing). In Oct-2024 it raised ₹1,200 cr in a QIP, its first new equity as a listed company, to repay debt and buy land and machines. Since then it has invested in MMRFIC (radar sub-systems, an associate), set up a 60:40 JV with Japan\'s Nichidai for cold and warm forged parts, and hired a CEO for ADS.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What', 'Impact on the numbers'], wide: [1, 2], rows: [
      ...C.corporateActions.map(c => [c.date === '2017-01-01' ? '2017' : X.shortDate(c.date), rup(c.what), {
        '2017-01-01': 'Sweden 8.2% of FY26 revenue; HCV connecting rods for European truck makers.',
        '2021-09-24': 'No money to the company (offer for sale by the PE investors and founders); no change to the share count.',
        '2024-01-11': 'Equity-accounted: ₹0.4 cr profit share in FY26; ₹57 cr carrying value at Mar-26.',
        '2024-10-10': '+14% shares; FY25 EPS flat despite +16% profit; borrowings ₹891 cr → ₹407 cr; interest halved in FY26.',
        '2026-05-20': 'Part of FY27 capex; ADS capacity beyond the current campus.',
        '2026-07-01': 'Minority (40%) from FY27; JV capex ~₹50 cr for Sansera\'s share in FY27.',
        '2026-08-12': 'Management depth for ADS; adds to employee costs.',
      }[c.date] || '–']),
    ], source: 'Company presentations, annual report FY26, ICRA monitoring report, exchange filings as cited in company.json' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Strong vehicle demand and outsourcing today; aerospace and chip-tool booms tomorrow; electrification is the long shadow',
  blocks: [
    { p: rup(I.demand) },
    { bullets: [`**ADS.** ${rup(I.ads)}`, `**Electrification.** ${rup(I.electrification)}`, `**Costs.** ${rup(I.costs)}`] },
    { callout: '**Why it matters:** Sansera\'s growth comes from two very different engines. The auto business grows with vehicle volumes plus outsourcing (OEMs handing over crankshaft lines). ADS grows with global aerospace build rates and semiconductor-equipment capex, both far more cyclical than Indian two-wheelers and both decided by a handful of customers.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Sansera? Yes: ADS and exports are already in the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Four tailwinds, tested', head: ['Tailwind', 'Evidence it is real', 'Does it reach Sansera?', 'Catch'], wide: [1, 3], rows: [
      ['Semiconductor-equipment capex (AI chips)', 'Exports to "other countries" 3x in Q1FY27 on semiconductor work; new ~₹1,250 cr order (Q2FY27)', 'Yes: the main reason ADS tripled', 'Cyclical; one large customer; revenue from the new order only from CY27'],
      ['Aerospace outsourcing to India', 'Exports to the USA nearly doubled in Q1FY27 (aerospace and PVs); 80,000 sq ft hangar coming', 'Yes, from a small base', 'Qualification takes years; NADCAP approval still pending for the new treatment plant'],
      ['Indian 2W and PV demand, crankshaft outsourcing', 'ICE +20.8% in Q1FY27 (PV +38%); new Pantnagar and Manesar capacity', 'Yes', 'Electric two-wheelers need none of these parts'],
      ['Defence localisation and exports', 'Small batches to ISRO, HAL, Israel; new defence plant; sheet metal planned', 'Not yet in the numbers', 'Early; customers and order sizes not disclosed'],
    ], source: 'Q1FY27 presentation and call (Aug-2026); GAM Research' } },
    { callout: '**Verdict:** unlike many "theme" stocks, Sansera\'s tailwinds are already visible in its revenue and margin: ADS was 14% of Q1FY27 revenue and the margin rose 2pp. The catch is scale: even in our build ADS is ~22% of revenue by FY29E, so the company remains mostly an auto supplier through our forecast period.' },
  ],
};

module.exports = { business, history, industry, tailwind };
