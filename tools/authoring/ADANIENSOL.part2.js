// Adani Energy Solutions report, part 2: what it does, history and corporate actions, the industry, the tailwind test.
const X = require('./ADANIENSOL.ctx');
const { C, D, SA, n0 } = X;
const B = C.business, yr = f => SA.find(a => a.fy === f), A26 = yr('FY26');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A grid company with four businesses: transmission lines, the Mumbai licence, smart meters and, since Q1FY27, power supply',
  blocks: [
    { p: `${B.what} In FY26 the segments earned (EBITDA before other income): transmission ₹${n0(A26.transEbitda)} cr, distribution ₹${n0(A26.distEbitda)} cr, smart metering ₹${n0(A26.smEbitda)} cr, trading ₹${n0(A26.espEbitda)} cr and others ₹${n0(A26.othEbitda)} cr. Transmission is ~64% of segment EBITDA and ~63% of segment assets.` },
    { exhibit: { type: 'table', title: 'The four businesses (status at Jun-2026)', head: ['Business', 'What it is', 'How it earns', 'FY26 EBITDA (₹ cr)'], wide: [1, 2], rows: [
      ['Transmission', B.transmission, 'TBCB: a fixed annual tariff for 35 years set by the winning bid, paid if the line is available; regulated assets: return on equity set by the regulator', n0(A26.transEbitda)],
      ['Distribution', B.distribution, 'Regulated: tariffs set by MERC to give 15.5% on regulated equity plus pass-through of power costs; efficiency gains kept', n0(A26.distEbitda)],
      ['Smart metering', B.smartMeters, 'A fixed fee per meter per month for 10 years from state discoms (RDSS-supported)', n0(A26.smEbitda)],
      ['Energy Solutions Platform', B.esp, 'Buys long-term supply, sells to customers or the market; keeps the spread', n0(A26.espEbitda)],
      ['Others', `EPC work. ${B.cooling}`, 'Construction margin; cooling-as-a-service fees', n0(A26.othEbitda)],
    ], source: 'Q1FY27 and Q4FY26 presentations; Q1FY27 call; AR FY26' } },
    { h: 'Why the accounts look bigger than the business' },
    { p: `${B.accounting} So FY26 revenue of ₹27,588 cr includes ₹7,636 cr of construction (transmission ₹4,610 cr, smart meters ₹3,026 cr) at a 5-8% margin and ₹1,091 cr of traded power; operating ("tariff") revenue was ₹18,296 cr. Under the same rules, the smart-meter business shows little operating revenue (₹549 cr in FY26) even with 11.4 mn meters installed, because most of each monthly fee repays a financial asset rather than counting as revenue; PL Capital's segment EBITDA on the non-Ind-AS basis is ~2.5x ours for FY28E.` },
    { pair: [
      { type: 'column', title: 'FY26 revenue: tariffs vs construction vs trading', unit: '₹ crore', x: ['Transmission', 'Distribution', 'Smart metering', 'Trading', 'Others'], series: [{ name: 'Operating revenue', values: [5214, 12450, 549, 0, 0], fmt: 'num' }, { name: 'SCA construction / EPC / traded power', values: [4610, 0, 3026, 1091, 648], fmt: 'num' }], labels: 'none', source: 'Q4FY26 presentation' },
      { type: 'column', title: 'FY26 segment assets (₹ crore)', unit: '₹ crore', x: ['Transmission', 'Distribution', 'Smart metering', 'Trading', 'Others'], series: [{ name: 'Segment assets', values: [49627, 21148, 5396, 2039, 654], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 53 (smart meters on the non-Ind-AS basis)' },
    ] },
    { callout: '**So what:** four-fifths of the profit comes from assets that earn contracted or regulated returns for decades, with almost no price or volume risk once built: the risks are construction, counterparties and funding. The ESP is different in kind: a trading business whose spread can swing from quarter to quarter.' },
  ],
};

const EV = D.events;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From Adani Transmission to Adani Energy Solutions: a decade of lines, one big acquisition and two group shocks',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2015', 'Listed as Adani Transmission after the demerger of the group\'s transmission assets', 'Started with regulated lines built for group power plants (ATIL, MEGPTCL), still in the base today'],
      ['Aug-2018', 'Reliance Infrastructure\'s Mumbai power business bought (now AEML)', 'Revenue ₹3,944 cr (FY18) → ₹11,416 cr (FY20); a regulated licence for 3 mn+ consumers'],
      ['FY20', 'QIA buys 25.1% of AEML', 'Minority in the Mumbai business; QIA sub-debt (₹1,405 cr left at Mar-26)'],
      ['FY23', 'Abu Dhabi\'s IHC invests ₹3,850 cr (preferential issue)', 'Shares 110 cr → 111.5 cr'],
      ['Jan-2023', 'Short-seller report on the Adani group', `${EV.hindenburg.replace('24-Jan-2023 short-seller report: the stock ', 'The stock ')}`],
      ['2023', 'Renamed Adani Energy Solutions', 'Smart metering and other energy services added to the strategy'],
      ['Jul/Aug-2024', 'QIP: ₹8,373 cr at ₹976', 'Shares 111.5 cr → 120.1 cr; the group\'s first public equity raise after the short-seller report'],
      ['Sep-2024', 'Dahanu thermal plant (500 MW) carved out to a related party for ₹815 cr, effective 26-Sep-2024', '₹1,506 cr exceptional loss in FY25 (AR note 62)'],
      ['Nov-2024', 'US indictment and SEC complaint name a non-executive director; the company is not named', EV.usdoj.replace(/^Nov-2024 US indictment of a non-executive director: /, '')],
      ['FY25-FY26', 'Smart-meter order book built to 24.6 mn meters; reported as a segment from FY26', 'Smart-meter EBITDA ₹143 cr (FY25) → ₹593 cr (FY26)'],
      ['Mar-2026', 'Mumbai HVDC link (1,000 MW) commissioned', '~₹1,300 cr a year of regulated tariff from FY27 once approved'],
      ['Q1FY27', 'Energy Solutions Platform scaled up; IntelliSmart agreement (9-Jun-2026)', 'ESP EBITDA ₹590 cr in the quarter; IntelliSmart pending CCI at 30-Sep'],
      ['Jul-2026', 'QIP: ₹3,500 cr at ₹1,615', 'Shares 120.1 cr → 122.3 cr'],
      ['Aug/Sep-2026', 'US criminal case dismissed (press, 10/11-Aug); MSCI inclusion; SEBI settlements (22 and 28-Sep)', 'Stock fell >10% on 31-Aug (index rebalancing); GQG cut to 3.46%'],
    ], source: 'AR FY26; company presentations; Screener.in; press as cited in company.json and deep.json' } },
    { callout: `**Read-across:** ${EV.funding} ${EV.rally2026}` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'India must move renewable power from deserts to cities: ₹80,000 cr-1 lakh cr of lines to be bid each year',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.economics}` },
    { exhibit: { type: 'table', title: 'What drives the economics (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for AESL'], wide: [1], rows: [
      ['Renewable build-out', 'Capacity to ~1,000 GW by FY32 (~11% a year); Khavda and Rajasthan parks need HVDC corridors', 'Positive: bidding pipeline ~₹1.1 lakh cr near term'],
      ['Competition in TBCB', 'AESL share 29% (FY26); target 25-30%', 'Neutral: returns set by the bid'],
      ['State (intra-state) networks', '₹20,000-25,000 cr a year of opportunity (q1call)', 'Positive: new market'],
      ['Smart metering', 'RDSS-backed state tenders; 100-120 mn meters still to be tendered (q1call)', 'Positive but lumpy: tender timing is set by the states'],
      ['Distribution reform', 'Parallel licences (Navi Mumbai etc.) stalled pending the tariff-policy amendment', 'Option, not in our numbers'],
      ['Power prices', 'Exchange prices volatile; Q1FY27 high on a late monsoon', 'Drives ESP spreads both ways'],
      ['Interest rates', 'Interest paid ~9% of average borrowings in FY26 (Screener cash flow); dollar bonds for the transmission group', 'Sensitive: net debt 4.5x EBITDA'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls and presentations' } },
    { p: D.competition },
    { callout: '**So what:** the volume of work is not the constraint; returns and execution are. TBCB lines are auctioned to the lowest tariff, so the spread between the tariff and the cost of capital is narrow and depends on building on time (right of way is the industry\'s chronic problem).' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the grid build-out reach shareholders? Volume yes; returns at contracted levels; the ESP is a separate bet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches AESL', 'Verdict'], wide: [1], rows: [
      ['Transmission capex boom', 'Under-construction order book ₹71,779 cr (Jun-26) carrying ₹9,510 cr a year of tariffs; TBCB share 29% in FY26', 'Reaches: growth secured to FY30'],
      ['Higher tariffs per line', 'Tariffs are bid: ~13% of project cost a year on the current order book', 'Partly: steady, not rising returns'],
      ['Mumbai demand', 'Units +11% in Q1FY27 (heatwave); RAB +10% a year', 'Reaches: regulated return on a bigger base'],
      ['Smart meters', '11.4 mn (Mar-26) → 13.4 mn (Jun-26) installed; 24.6 mn contracted', 'Reaches, but at single-digit Ind AS margins until installed'],
      ['Volatile power prices', 'ESP ₹590 cr in Q1FY27 vs ₹17 cr a year earlier', 'Reaches when prices are high, reverses when they fall'],
    ], source: 'Company presentations; Q1FY27 call' } },
    { callout: '**Verdict:** the grid build-out turns into a long, contracted growth runway at utility returns. The upside surprise in Q1FY27 came from trading, which is the least durable part of the business. Paying a grid multiple for trading profit would be the mistake to avoid.' },
  ],
};

module.exports = { business, history, industry, tailwind };
