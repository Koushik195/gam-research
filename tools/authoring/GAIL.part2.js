// GAIL report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./GAIL.ctx');
const { C, D, SA, n0, n1, A26, STK, listedMv } = X;
const B = C.business;

const business = {
  id: 'business', nav: 'What GAIL does', kicker: 'The business', title: 'India\'s gas grid owner and largest gas seller, with a petrochemical plant and LPG units attached',
  blocks: [
    { p: B.summary },
    { exhibit: { type: 'table', title: 'Six businesses, FY26 (standalone)', head: ['Segment', 'What it does', 'Revenue (₹ cr)', 'EBITDA (₹ cr)', 'Share of segment EBITDA'], wide: [1], rows: [
      ['Gas transmission', 'Carries gas for GAIL and other shippers on ~18,000 km of pipelines at a PNGRB-regulated tariff; 122 mmscmd in FY26', n0(A26.ngtRev), n0(A26.ngtEbitda), `${Math.round(A26.ngtEbitda / A26.segEbitda * 100)}%`],
      ['Gas marketing', 'Buys LNG (16.5 mmtpa long-term) and domestic gas and resells it to fertiliser, power, city-gas and industrial buyers; ~104 mmscmd', n0(A26.mktRev), n0(A26.mktEbitda), `${Math.round(A26.mktEbitda / A26.segEbitda * 100)}%`],
      ['LPG & liquid hydrocarbons', 'Extracts LPG, propane, pentane and naphtha from rich gas at four plants', n0(A26.lhcRev), n0(A26.lhcEbitda), `${Math.round(A26.lhcEbitda / A26.segEbitda * 100)}%`],
      ['Petrochemicals', 'Pata gas cracker: 810 KTA polyethylene + 60 KTA polypropylene', n0(A26.pcRev), n0(A26.pcEbitda), `${Math.round(A26.pcEbitda / A26.segEbitda * 100)}%`],
      ['LPG transmission', 'Jamnagar-Loni and Vizag-Secunderabad LPG pipelines (4.58 mmtpa)', n0(A26.lpgtRev), n0(A26.lpgtEbitda), `${Math.round(A26.lpgtEbitda / A26.segEbitda * 100)}%`],
      ['Other', 'Own city gas (6 areas), E&P stakes, compressed biogas, wind and solar', n0(A26.othRev), n0(A26.othEbitda), `${Math.round(A26.othEbitda / A26.segEbitda * 100)}%`],
    ], source: 'GAIL AR FY26 note 45; Q4FY26 presentation' } },
    { p: `GAIL also owns stakes worth ₹${n0(listedMv)} cr at the 30-Sep-2026 closes: ${STK.filter(s => s.mv > 100).map(s => `${s.name} ${s.pct}% (₹${n0(s.mv)} cr)`).join(', ')}; plus ₹${n0(X.unlistedBook)} cr (at cost) in unlisted companies: GAIL Gas (city gas, 100%), Konkan LNG (Dabhol terminal, 100% from Jul-2026), GAIL Mangalore Petrochemicals (PTA), Brahmaputra Cracker (associate), OPaL (Dahej cracker, associate), Talcher Fertilizers, Ramagundam Fertilizers and city-gas JVs.` },
    { callout: '**So what:** two-thirds of segment EBITDA in a normal year comes from regulated pipelines and the gas-trading book; the rest is commodity chemicals and LPG. The stakes are a fifth of the market value.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the HBJ pipeline to a gas conglomerate; the last four years were dominated by LNG shocks',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1984', 'Incorporated to build the Hazira-Bijaipur-Jagdishpur (HBJ) pipeline', 'The start of India\'s gas grid'],
      ['FY23', 'An LNG supplier stopped cargoes after the Ukraine war; LNG spot prices spiked', 'Transmission EBITDA fell to ₹3,119 cr (system-use gas cost); petchem loss; EPS ₹8.06'],
      ['Sep-2022', '1:2 bonus issue (plus a buyback in FY23)', 'Share count 657.5 cr; prices and EPS adjusted'],
      ['Apr-2023', 'PNGRB unified tariff revision', 'Transmission EBITDA ₹6,162 cr in FY24 (+98%)'],
      ['15-Jan-2025', 'Supplier settlement: US$285 mn for LNG cargoes not delivered in FY23', '₹2,440 cr exceptional income in FY25'],
      ['1-Jan-2026', 'Interim tariff ₹58.61 → ₹65.69/mmBtu; review for +₹15 filed', '~₹1,200 cr a year of extra revenue'],
      ['Mar-2026', 'Pipeline and petchem useful lives reassessed (30 → 40 years)', 'Depreciation −₹664 cr in Q4FY26; ~₹3,200-3,300 cr a year from FY27'],
      ['Mar-2026', 'West Asia crisis: Qatar force majeure (4-Mar), gas diverted to priority users', 'Q4FY26 marketing EBIT −₹151 cr; volumes −21/−30 mmscmd in March; Pata shut'],
      ['31-May-2026', 'Mumbai-Nagpur-Jharsuguda pipeline (1,707 km) fully operational', 'New corridor; offtake only ~0.5 mmscmd so far'],
      ['6-Jul-2026', 'Konkan LNG (Dabhol) became a wholly owned subsidiary', 'Tax efficiency; terminal heating by Jun-2027'],
    ], source: 'GAIL ARs, Q3FY26 and Q1FY27 calls, Q4FY26 presentation' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian gas: a policy goal of 15% of energy, a market stuck near 200 mmscmd and an LNG supply shock',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.supply}` },
    { p: `${D.industry.regulation} ${D.industry.prices}` },
    { exhibit: { type: 'table', title: 'Where PNGRB expects demand growth by 2030 (as quoted by GAIL, Jul-2026)', head: ['Sector', 'Now (mmscmd)', '2030 (mmscmd)', 'Comment'], wide: [3], rows: [
      ['City gas distribution', '45-46', '80-85', '10-12% a year; LPG users switching after the crisis'],
      ['Fertiliser', '–', '+10-12', 'New urea plants (incl. two GAIL is evaluating)'],
      ['Power', '25-26', '30-35', 'Peak-hour and summer demand; price sensitive'],
      ['Industry, LNG trucks, steel, cement', '–', 'rest', 'Depends on LNG prices'],
      ['Total', '~200', '297', 'GAIL has not revised the path after the crisis'],
    ], source: 'GAIL Q1FY27 call (31-Jul-2026) citing PNGRB' } },
    { callout: '**So what:** the long-run direction helps GAIL (more gas through its pipes), but the last five years show volumes follow LNG prices, not policy targets: transmission volume was 111 mmscmd in FY22 and 122 in FY26.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the gas push reach GAIL\'s profit? Partly: through the tariff, not much through volume',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches GAIL?', 'Evidence'], wide: [2], rows: [
      ['City gas growth (10-12% a year)', 'Partly', 'CGD buys from many suppliers and some bypass GAIL\'s marketing; GAIL carries much of it, and owns 22.5% of IGL, 32.5% of MGL and GAIL Gas'],
      ['National gas grid (MNJPL, JHBDPL, KKMBPL)', 'Slowly', 'Pipes are built; flows are not: Jharsuguda takes ~0.5 mmscmd; anchor loads (fertiliser plants) are 3-4 years away'],
      ['Regulated tariff on a growing asset base', 'Yes', 'Tariff resets on capital employed: +12.1% from Jan-2026; +₹15 review pending'],
      ['LPG-to-gas switch after the crisis', 'Yes, for marketing and city gas', 'Industrial and commercial PNG connections rising (management)'],
      ['US LNG cheaper than oil-linked LNG', 'Yes, but volatile', '~21 mmscmd of Henry Hub gas; 25-30% sold cross-index; margins swing with Brent'],
      ['Petrochemical demand', 'No', 'Chinese capacity keeps polymer margins thin; Pata lost money in FY26'],
    ], source: 'GAIL Q1FY27 call; GAM Research' } },
    { callout: '**Verdict:** the tailwind reaches GAIL mainly through the regulated tariff and the gas-trading book. Volume growth has been weak for five years and is the key thing to believe in, or not.' },
  ],
};

module.exports = { business, history, industry, tailwind };
