// HBL Engineering report, part 2: business, history, industry, tailwind test.
const X = require('./HBLENGINE.ctx');
const { C, A, n0, n1, rup, SA, b, KV, P, shortName } = X;
const PR = C.profile, S26 = SA.find(a => a.fy === 'FY26'), tot26 = S26.batteries + S26.defence + S26.electronics + S26.unallocated;
const sh = v => `${n1(v / tot26 * 100)}%`, mg = (r, v) => `${Math.round(r / v * 100)}%`;
const PG = ['HBLENGINE', 'KERNEX', 'BEL', 'DATAPATTNS', 'RAILTEL', 'EXIDEIND', 'ARE&M'];

const business = {
  id: 'business', nav: 'What HBL does', kicker: 'The business', title: 'A battery maker that became a railway-safety electronics company, with defence on the side',
  blocks: [
    { p: `HBL Engineering, founded in Hyderabad in 1977 by Dr A J Prasad (still Chairman and MD at 80), calls itself a company that "fills technology gaps": it develops in-house products that India imports, in niches "too small for big companies and too difficult for small companies" (AR FY26). It runs nine business units in three groups. **Industrial electronics**: Kavach, the Indian Railways' automatic train-protection system (on-board loco units and station/trackside equipment), train-management systems (TMS/CTC) and, from 2027, electric drive trains for 55-tonne trucks and boats. **Industrial batteries**: lead-acid (VRLA for railways, telecom and UPS; PLT for data centres and Cummins gensets), nickel-cadmium (HBL is the world's second-largest industrial Ni-Cd supplier, selling to oil & gas, utilities, metros and locomotive makers), and lithium-ion packs for Vande Bharat trains and Siemens. **Defence**: batteries for aircraft, missiles, torpedoes, submarines and tanks, electronic fuzes for ammunition, and armoured-vehicle communication systems. Exports were ₹${n0(S26.exportsTotal)} cr in FY26 (${Math.round(S26.exportsTotal / tot26 * 100)}% of revenue), mostly Ni-Cd and defence batteries.` },
    { exhibit: { type: 'table', title: 'Where the revenue and profit come from, FY26 (consolidated segments)', head: ['Segment', 'Revenue (₹ cr)', 'Share', 'Segment result (₹ cr)', 'Margin', 'What it is'], wide: [5], rows: [
      ['**Electronics**', `**${n0(S26.electronics)}**`, `**${sh(S26.electronics)}**`, n0(S26.resElectronics), mg(S26.resElectronics, S26.electronics), 'Kavach (loco and station), TMS/CTC, defence electronics. Kavach was "almost 50%" of FY26 sales'],
      ['Industrial batteries', n0(S26.batteries), sh(S26.batteries), n0(S26.resBatteries), mg(S26.resBatteries, S26.batteries), 'Ni-Cd, lead-acid VRLA and PLT, Li-ion packs; ₹402 cr exported'],
      ['Defence & aviation batteries', n0(S26.defence), sh(S26.defence), n0(S26.resDefence), mg(S26.resDefence, S26.defence), 'Aircraft, missile, torpedo, submarine and tank batteries; ₹101 cr exported'],
      ['Unallocated', n0(S26.unallocated), sh(S26.unallocated), n0(S26.resUnallocated), '–', 'Railway signalling contracts, e-drive, others, plus unallocated costs'],
      { hl: true, cells: ['**Total (before inter-segment)**', `**${n0(tot26)}**`, '**100%**', `**${n0(S26.resBatteries + S26.resDefence + S26.resElectronics + S26.resUnallocated)}**`, '', `Revenue from operations ₹${n0(A.sales[b])} cr after ₹8 cr inter-segment`] },
    ], source: 'AR FY26 note 44.9 (segment results after allocated costs and segment depreciation; before unallocable costs, interest and other income)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Plants', 'Five integrated plants around Hyderabad (Nandigaon, Shamirpet, Thumkunta, Yapral R&D) and in Andhra Pradesh (Visakhapatnam SEZ, Vizianagaram)'],
      ['People', `${n0(PR.employees)} employees at Mar-2026 (2,152 a year earlier)`],
      ['Subsidiaries and associates', 'HBL Germany, HBL America (100%); TTL Electric Fuel (60%); Naval Systems & Technologies (41%), Tonbo Imaging (14.25%), Xalten Systems (9.84%, Q1FY27); Green Maritime Propulsion JV with Cochin Shipyard (60%, Jun-2026)'],
      ['Customers', 'Indian Railways production units (CLW, BLW, PLW, ICF) and zones for Kavach; Indian defence forces and DRDO labs; refineries, utilities, metros, data-centre operators (STT, NTT, CtrlS and others), Cummins India, Siemens'],
    ], source: 'AR FY26; Q1FY27 results notes' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Forty years of niche batteries; Kavach R&D from 2005 paid off only in 2024-26',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1977-2000', 'Aircraft batteries for defence; mergers of Hyderabad Batteries, Pilazetta and Sab Nife (Ni-Cd) into one company', 'The battery franchise that is still ~49% of revenue'],
      ['2005-2006', 'Kavach (then TCAS) R&D begins with RDSO; electronic-fuze R&D begins; renamed HBL Power Systems', 'Twenty years of R&D spending before material Kavach revenue'],
      ['FY15-FY23', 'A ₹900-1,600 cr battery company: telecom VRLA demand fades as towers move to lithium', `EBITDA margin 7-11%, net profit ₹14-98 cr; EPS ₹0.5-3.6`],
      ['FY24', 'Kavach (TCAS) supply and installation revenue scales (electronics ₹541 cr vs ₹136 cr in FY23); the 2,200-unit CLW loco order follows in 2024', `Revenue +63%; EPS ₹${n1(A.eps[b - 2])} (₹3.6 in FY23); the stock re-rates`],
      ['13-Nov-2024', 'Renamed HBL Engineering Ltd', 'Reflects the shift to electronics'],
      ['FY25', 'Kavach 4.0 approval delayed; deliveries held up', `Revenue −12%; EPS ₹${n1(A.eps[b - 1])}`],
      ['FY26', 'Kavach 4.0 approved; HBL among the first two qualified vendors; 1,659 of 2,200 CLW units delivered by the 13-Dec-2025 deadline, the rest cancelled', `Revenue +68%; EPS ₹${n1(A.eps[b])}; ₹31 cr exceptional write-off (torpedo-battery project)`],
      ['Jan-May 2026', 'Lost the 6,300-unit CLW tender on price (Jan); won ICF ₹487 cr, BLW ₹678 cr and ₹152 cr, PLW ₹71 cr and CLW ₹1,714 cr (all ex-GST)', 'FY27 revenue visibility, at lower margins'],
      ['Jun-2026', 'Green Maritime Propulsion JV with Cochin Shipyard (HBL 60%)', 'Electric drives for ferries and tugs; sales limited until Sep-2027'],
    ], source: 'AR FY25, AR FY26; exchange disclosures (Dec-2025 to Aug-2026)' } },
    { callout: '**Corporate actions and per-share data:** no bonus, split, buyback or equity raise in the period we show (face value ₹1; 27.72 cr shares throughout), so per-share history needs no restatement. Promoters have held 59.1% in every quarter since 2023. The Aluru Family Private Trust (trustee Kavita Prasad Aluru) holds 51.30%.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Kavach: a large, funded, national rollout, but a tender market with many qualified vendors',
  blocks: [
    { p: rup(`Kavach is India's indigenous automatic train-protection system: equipment on locomotives and at stations talks by radio and applies the brakes if a driver passes a red signal or two trains are on a collision course. Version 4.0 was approved in 2025. By 31-Jul-2026 it was commissioned on 2,633 route km (Delhi-Mumbai and Delhi-Howrah), with trackside work under way on 21,794 route km and 6,290 locomotives fitted; Indian Railways had spent Rs3,875 cr on Kavach to Jun-2026 and allocated Rs2,066 cr for FY27 (Railway Ministry data, Aug-2026). Locomotives are bought by the production units (CLW, BLW, PLW, ICF) in large tenders; station and trackside work is tendered by zones.`) },
    { p: 'The structure matters more than the size. Five vendors received loco orders in the 2024 round; only two had qualified on version 4.0 by Sep-2025 (AGM 2025), but more qualify over time. Of the 10,000 loco units tendered in 2024 only ~3,000 were delivered by the deadline and ~7,000 were cancelled for re-tender (HBL, Dec-2025). Tenders are won on price: HBL lost the 6,300-unit CLW tender in Jan-2026 because other bidders quoted lower. The only other listed maker, Kernex Microsystems, was loss-making until FY25; the rest (Medha, G.G. Tronics, Kyosan and others) are unlisted.' },
    { p: 'HBL\'s battery markets move slowly: telecom VRLA is shrinking as towers switch to lithium (HBL does not chase low-margin Li-ion telecom packs), railway lead-acid is stable, UPS grows ~6% a year, data-centre PLT and Ni-Cd (refineries, power, metros, loco pantographs, exports) grow faster. Defence batteries are replacement items with a second source on every type.' },
    { pair: [
      { type: 'hbar', title: 'FY26 EBITDA margin: HBL near the top of its comparators', unit: 'EBITDA margin, FY26 (%)', x: PG.map(shortName), series: [{ name: 'Margin', values: PG.map(s => P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'HBL Engineering', source: 'Screener.in (FY26 annual)' },
      { type: 'hbar', title: 'Trailing P/E at 30-Sep-2026: HBL between defence and railway names', unit: 'P/E (x), 30-Sep-2026 close', x: PG.map(shortName), series: [{ name: 'P/E', values: PG.map(s => P[s]?.pe ?? null), fmt: 'x' }], labels: 'all', highlight: 'HBL Engineering', source: 'Screener.in; NSE close' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: HBL is riding the Kavach wave now; the defence tailwind has not reached it yet',
  blocks: [
    { verdicts: [
      ['Kavach national rollout', 'Yes', `Kavach ~50% of FY26 sales; ₹${n0(KV.fy27OrdersToSep)} cr of orders in Apr-Aug 2026; ~₹900 cr of station work to invoice in FY27.`, 'Captured now, at falling prices; management expects decline from FY29.'],
      ['Defence indigenisation', 'Partly', 'Defence & aviation batteries fell to ₹212 cr in FY26 (₹227 cr in FY25) and ₹38 cr in Q1FY27; fuzes await Army approval (2027).', 'Not yet a driver; fuzes are the option.'],
      ['Data centres and energy (Ni-Cd, PLT)', 'Yes', 'PLT data-centre sales doubled in FY26; Ni-Cd double-digit growth, ~15% export growth; capacity being expanded.', 'Steady 8-10% growth for the battery business.'],
      ['Telecom batteries', 'No', 'Towers moving to lithium; excess 2V VRLA capacity and price pressure (AR FY26).', 'A drag inside industrial batteries.'],
      ['Electric trucks and boats', 'Partly', 'Homologation by Mar-2027, pilot sales from Jul-2027; marine sales limited until Sep-2027.', 'Option value only in our forecast period.'],
      ['Railway TMS/CTC', 'Partly', 'Less than 2% of the network has TMS; four HBL installations.', 'A possible successor to Kavach, unproven at scale.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; exchange disclosures; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
