// Ashok Leyland (ASHOKLEY) report, part 2: what the company does, history & corporate actions, industry, tailwind test,
// competition.
const X = require('./ASHOKLEY.ctx');
const { C, D, n0, n1, rup, A26 } = X;
const F26 = C.profile.fy26;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'India\'s No. 2 truck maker and No. 1 bus maker, with spares, engines, defence and a finance arm',
  blocks: [
    { p: rup(C.profile.what) },
    { exhibit: { type: 'table', title: 'What it sells (FY26, standalone)', head: ['Line', 'What', 'FY26', 'Share / growth'], wide: [1], rows: [
      ['M&HCV trucks (domestic)', 'Haulage, tippers, multi-axle and tractor-trailers (AVTR, HIPPO, TAURUS); ICVs', `${n0(F26.mhcvDomTrucks)} units`, `${F26.mhcvTruckShare}% share`],
      ['M&HCV buses (domestic)', 'State transport, school and staff buses; the medium-bus segment is two-thirds of the market', `${n0(F26.mhcvDomBuses)} units`, `${F26.busShare}% share (No. 1)`],
      ['LCVs (domestic)', 'Dost, Bada Dost, Saathi (2-4.1 tonne), incl. Switch e-LCVs', `${n0(F26.lcvDom)} units`, `${F26.lcvVahanShare}% VAHAN share, a record`],
      ['Exports', 'GCC (UAE assembly), SAARC, Africa; Saudi plant planned', `${n0(F26.exports)} units, ~₹${n0(F26.exportsRevenue)} cr`, '+18.5%'],
      ['Spares and aftermarket', 'Parts and service for a decade-long vehicle life', `~₹${n0(F26.spares)} cr`, '+9.5% (domestic aftermarket)'],
      ['Power Solutions', 'Engines and gensets for OEMs and backup power', `~₹${n0(F26.powerSolutions)} cr`, '+16.4%'],
      ['Defence', 'Logistics and tactical vehicles (Stallion), incl. the ALDS associate', `~₹${n0(F26.defenceStandalone)} cr (₹${n0(F26.defenceInclAlds)} cr incl. ALDS)`, '+20%'],
      { hl: true, cells: ['**Total (incl. defence)**', '', `**${n0(F26.units)} vehicles; revenue ₹${n0(A26.revenue)} cr**`, `**₹${n1(A26.revPerUnitLakh)} lakh per vehicle**`] },
    ], source: 'Q4FY26 call (28-May-2026); Screener.in standalone. Spares, power solutions, defence and export revenues are management\'s approximate figures.' } },
    { p: 'Outside the standalone accounts sit Hinduja Leyland Finance (61.12%: vehicle, SME and housing loans, AUM ₹60.3K cr at Jun-26), Switch Mobility (e-buses and e-LCVs in India; its UK plant was shut), OHM Global Mobility (runs ~1,900 e-buses for state transport on contract), Hinduja Tech (engineering services), Albonair (emission systems) and a UAE assembly plant. The street, and we, value the standalone company and add the subsidiaries separately.' },
    { callout: '**So what:** heavy trucks are still the profit engine and the swing factor; buses, LCVs, spares, power solutions and defence make the earnings less cyclical than in FY19-FY21, but not immune. M&HCVs were 65% of FY26 units and a larger share of revenue, so every 10% swing in M&HCV volume moves revenue by more than 6%.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 78-year-old Hinduja flagship: a near-death cycle in FY21, a turnaround, a bonus and an HLF listing route',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact on the numbers', 'Source'], wide: [1, 2], rows: C.history.map(r => [r[0], rup(r[1]), rup(r[2]), r[3]]), source: 'AR FY26; Q4FY26 and Q1FY27 calls; NSE circulars; SAST disclosures' } },
    { callout: '**Why this matters for the model:** (1) The 1:1 bonus (July 2025) doubled the share count to 587.4 cr; Screener\'s EPS and prices are bonus-adjusted, so no share-count patch is needed. (2) FY21-FY22 were a loss and near-zero year, then EPS jumped from ₹0.92 to ₹2.35 (FY23) and ₹4.46 (FY24): the house turnaround rule starts our valuation window after the break (1-Apr-2023). (3) The standalone basis carries no minorities, so no profit-for-EPS patch either; HLF is valued separately. (4) Exceptional items (FY22 +₹527 cr, FY25 +₹167 cr, FY26 −₹212 cr pre-tax) are small relative to profit in the window.' },
  ],
};

const IN = D.industry;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A replacement-led upcycle, helped by the GST cut; the base gets hard from October',
  blocks: [
    { exhibit: { type: 'table', title: 'What drives Indian CV demand, and where it stood in mid-2026', head: ['Driver', 'Evidence'], wide: [1], rows: [
      ['Where the cycle is', rup(IN.cycle)], ['Why fleets are buying', rup(IN.drivers)], ['How deep past downturns were', rup(IN.pastCycles)], ['Rules and costs', rup(IN.regulation)],
    ], source: rup(IN.src) } },
    { p: 'Trucks are a capital good: fleet operators buy when freight rates, utilisation and finance are good, and stop when they are not. This upcycle began in FY23 and paused in FY24-FY25 (Ashok Leyland\'s volumes were flat at ~195k for three years) before the GST cut of September 2025 and cheaper money revived replacement buying; April-August 2026 volumes rose 20%. Three things work against growth from here: the high H2FY26 base, commodity-led price rises (~2-3.5% since April), and safety and emission rules that add cost to each truck.' },
    { callout: '**Our read:** the cycle stays positive but slows: volume +{{as.volume.growth.0|n1}}% in FY27E (H2 about +2%), +{{as.volume.growth.1|n1}}% in FY28E and +{{as.volume.growth.2|n1}}% in FY29E. That is not a downturn; the bear case is.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the freight tailwind reach Ashok Leyland? In trucks and LCVs yes; in STU buses it chose not to chase',
  blocks: [
    { verdicts: [
      ['Replacement and infrastructure (haulage, tippers)', 'Yes', 'Domestic M&HCV truck volume +15% in Q1FY27 vs industry +13%; truck sales +60% YoY in August 2026.', 'Share held at ~29-30%; no gains.'],
      ['Last-mile and e-commerce (LCVs)', 'Yes', `LCV volume +21% in Q1FY27, VAHAN share ${C.q1fy27.lcvVahanShare}% (+30bp); FY26 a record ${n0(F26.lcvDom)}.`, 'A challenger against Tata and Mahindra.'],
      ['Public transport (STU and PM e-Bus Sewa)', 'Partly', 'Bus volumes fell in Q1FY27 as AL skipped unprofitable STU tenders; Switch e-bus order book ~2,100.', 'Margin before volume: the right call.'],
      ['Defence', 'Yes', 'Revenue +64% in Q1FY27; order book and tender pipeline "ever strong".', 'Small but high-margin.'],
      ['Exports (GCC, SAARC, Africa)', 'Delayed', 'Q1FY27 −18% on the UAE plant disruption; SAARC and Africa +40-60%.', 'Recovery from Q2; Saudi plant later.'],
    ], head: ['Tailwind', 'Reaches AL?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Q1FY27 call (14-Aug-2026); August 2026 sales release; MOSL (14-Aug-2026)' },
  ],
};

const CP = D.competition;
const competition = {
  id: 'competition', nav: 'Competition', kicker: 'Competition', title: 'Competition: Tata sets the price in trucks; AL is the strong No. 2 and the bus leader',
  blocks: [
    { exhibit: { type: 'table', title: 'Where Ashok Leyland stands', head: ['', 'Evidence'], wide: [1], rows: [['Market shares', rup(CP.shares)], ['Main rivals', rup(CP.rivals)], ['Intensity', rup(CP.intensity)]], source: 'Q4FY26 and Q1FY27 calls; GAM Research reports on Tata Motors (CV), Eicher Motors and Force Motors' } },
    { callout: '**Verdict:** a stable No. 2. Share in M&HCV has stayed around 29-31% through the cycle; AL leads in buses and in South India, and has gained in LCVs. It does not set prices in trucks (Tata does) and multi-axle competition is intensifying; its edge is product breadth, the bus franchise and a network now ~2,100 touchpoints.' },
  ],
};

module.exports = { business, history, industry, tailwind, competition };
