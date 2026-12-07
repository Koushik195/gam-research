// Welspun Corp report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./WELCORP.ctx');
const { C, SA, n0 } = X;
const E = C.business.entitiesFy26;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'The business', title: 'A large-diameter line-pipe maker with plants inside the two biggest protected markets, plus four small diversifications',
  blocks: [
    { p: 'Welspun Corp rolls steel plate and coil into large welded pipes (up to 56 inches across, and up to DN 2600 mm) that carry oil, gas and water over long distances: LSAW (a plate bent and welded along one straight seam, for high-pressure lines), spiral/HSAW (a coil wound into a helix, for large water and gas lines) and ERW/HFIW (smaller-diameter, electric-welded). It sells by project: an oil major or pipeline operator tenders thousands of tonnes, Welspun bids a conversion spread on top of steel it buys and largely passes through, and revenue arrives as the pipe is shipped. The order book is therefore the best guide to the next two years.' },
    { p: `It makes pipe in three countries. India (Anjar and Bhopal) supplies domestic gas and water lines and exports 150-200 kt a year of LSAW pipe to the Middle East, South-East Asia and the Caspian. Little Rock, Arkansas (Welspun Pipes Inc) supplies US pipelines from inside the Section 232 tariff wall: revenue ₹${n0(E.welspunPipesIncUS.rev)} cr and pre-tax profit ₹${n0(E.welspunPipesIncUS.pbt)} cr in FY26. Saudi Arabia hosts a new 100%-owned LSAW plant (350 ktpa) and DI plant (250 ktpa), commissioning in FY27, alongside the 22% stake in EPIC, a Tadawul-listed Saudi pipe maker (0.375 MTPA) that Welspun co-founded. Group line-pipe capacity is ~2.02 MTPA, DI pipes 0.6 MTPA and TMT bars 0.35 MTPA (CARE).` },
    { exhibit: { type: 'table', title: 'The businesses in FY26', head: ['Business', 'Entity', 'FY26 volume', 'FY26 revenue (₹ cr)', 'What it is'], wide: [4], rows: [
      ['Line pipes, USA', 'Welspun Pipes Inc / Welspun Tubular LLC (100%)', '954 kt (India + US)', n0(E.welspunPipesIncUS.rev), 'Spiral and new HFIW mills; LSAW mill (6-56") due by end-FY27'],
      ['Line pipes, India and exports', 'Welspun Corp (standalone)', 'incl. above', n0(E.standaloneWCL.rev), 'LSAW, spiral, ERW at Anjar and Bhopal; coating'],
      ['Ductile-iron pipes', 'Welspun DI Pipes (100%)', '343 kt', n0(E.welspunDIPipes.rev), 'Water distribution pipes; pig iron exports from FY27'],
      ['Stainless bars, seamless pipes', 'Welspun Specialty Solutions (55.17%, listed)', '32 kt', n0(E.wssl.rev), 'Integrated melt-to-pipe stainless producer; nuclear, defence grades'],
      ['TMT rebars', 'Anjar TMT Steel (100%)', '185 kt', n0(E.anjarTmt.rev), 'Uses the Anjar steel complex'],
      ['Water tanks, plastic pipes', 'Sintex-BAPL (100%)', '–', n0(E.sintexBapl.rev), 'Sintex brand; OPVC pipes; loss-making'],
      ['Saudi line pipe (associate)', 'EPIC (22% from Jun-2026)', '–', 'not consolidated', 'Share of profit in other income: ₹342 cr in FY26 at 26.5%'],
    ], source: 'Annual Report FY26 (directors\' report, Form AOC-1); CARE (12-Aug-2026); Q1FY27 presentation. Entity revenue is before inter-company eliminations (₹2,344 cr).' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a pipe exporter that built plants abroad, tried to diversify at home, and keeps selling stakes',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1995-2010', 'Incorporated in Gujarat in 1995 (CIN L27100GJ1995PLC025609); US subsidiary Welspun Pipes Inc acquired/set up in Aug-2006 and Welspun Mauritius Holdings in 2010 (Form AOC-1); Anjar line-pipe complex', 'Built the global line-pipe franchise'],
      ['2020-2022', 'Greenfield DI pipe plant, blast furnace, TMT and stainless (via WSSL) at Anjar', 'Capex ₹979 cr (FY22) and ₹1,194 cr (FY23); FY23 profit fell to ₹207 cr'],
      ['FY22 / Nov-2024', 'EPIC IPO on Tadawul (Welspun sold down); 5% more sold in Nov-2024', 'FY25 gain ₹378 cr (pre-tax) in exceptional items'],
      ['2023', 'Acquired Sintex-BAPL (water tanks, plastic pipes) under the insolvency code', 'Loss ₹81 cr in FY26'],
      ['FY25', 'Sold the Nauyaan Shipyard stake (ex-ABG Shipyard assets)', 'Gain ₹477 cr (Q4FY25)'],
      ['FY25-FY27', '₹5,482 cr capex: US HFIW (running Q1FY27) and LSAW (end-FY27) mills; Saudi LSAW and DI plants (by Q3FY27)', 'Capex ₹2,532 cr in FY26; full benefit from FY28'],
      ['9-Jun-2026', 'Sold 4.5% of EPIC for SAR 283.46 mn; 22% retained', 'Gain ₹548 cr in Q1FY27 other income (taxed at ~zero)'],
      ['20-Aug-2026', 'Largest-ever order: ~US$1.8 bn for the US plant, FY28-FY29', 'Order book US$4.4 bn (~₹42,100 cr)'],
      ['26-Aug-2026', 'Block deal: 63 lakh shares (2.4%) at ₹2,275; promoter-group entity and CEO named as sellers', '₹1,433 cr; free float up'],
    ], source: 'Annual Report FY26; company presentations; exchange filings as reported (Outlook Business 21-Aug, Business Today 26-Aug-2026); CARE' } },
    { callout: '**Pattern:** Welspun\'s best decisions were in pipe (Little Rock in 2009, EPIC, the US LSAW mill); its diversifications (shipyard assets, DI, TMT, Sintex) have earned little. It has also turned the EPIC stake into cash three times. That keeps the balance sheet clean, but it means part of reported profit (FY25, Q1FY27) came from selling assets rather than making pipe.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Line-pipe demand: a US gas-pipeline cycle, a Saudi build-out and a weak Indian water market',
  blocks: [
    { p: 'Large-diameter pipe demand is set by pipeline capex. In the US, three drivers are running together (Q1FY27 call): LNG export terminals on the Gulf Coast (~75% of Welspun\'s US book), gas supply for power plants built for AI data centres (~25%, rising), and NGL and new oil lines. Management points to more than 300 gas turbines on order in the US and says demand is "structural" for 5-7 years, with FY28 booked and FY29 under discussion. In Saudi Arabia, Aramco\'s gas-grid expansion, the East-West corridor and desalinated-water transport are moving from internal planning to supplier engagement. India is the weak leg: the Jal Jeevan Mission is short of funds and DI pipe is over capacity, so Welspun has turned its Indian capacity to exports.' },
    { exhibit: { type: 'table', title: 'Demand pools and what they mean for Welspun', head: ['Market', 'Driver', 'State at Sep-2026', 'Welspun exposure'], wide: [1, 2], rows: [
      ['USA', 'LNG exports, data-centre gas power, NGL/oil', 'Strong; Section 232 (50%) keeps imports out', 'Little Rock; ~two-thirds of the order book before the US$1.8 bn order'],
      ['Saudi Arabia', 'Aramco gas grid, East-West lines, water transport, regional rebuilding', 'Strong; competitors (other Indian groups) adding capacity', 'New LSAW and DI plants (FY27); 22% of EPIC'],
      ['India, oil and gas', 'National gas grid, city gas, refinery expansion', 'Steady', 'LSAW and spiral'],
      ['India, water', 'Jal Jeevan Mission, AMRUT 2.0, river-linking', 'Weak: funding constraints, over-capacity in DI', 'DI pipes, spiral pipes, Sintex'],
      ['Exports from India', 'Middle East, South-East Asia, Australia, Latin America, Caspian', 'Steady: 150-200 kt a year', 'Anjar LSAW'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls (21/22-May and 24/27-Jul-2026); CARE (12-Aug-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach Welspun?', title: 'Tailwind test: yes in the US, probably in Saudi Arabia, no in India',
  blocks: [
    { verdicts: [
      ['US gas pipelines (LNG, data centres)', 'Reaches Welspun', 'US revenue ₹3,732 cr (FY25) to ₹6,365 cr (FY26); US$1.8 bn single order in Aug-2026; US EBITDA per tonne "much higher" than the US$300 guide', 'This is the earnings engine today, and it is cyclical.'],
      ['Section 232 and trade remedies', 'Reaches Welspun', 'Local US plant; imports face 50% duty plus AD/CVD', 'Protection can change with policy; management calls 232 permanent.'],
      ['Saudi Arabia', 'Partly', 'New plants commission by Q3FY27; EPIC stake cut to 22%; rivals building capacity', 'Benefit arrives from FY28 and is shared.'],
      ['India water (Jal Jeevan, DI pipes)', 'Does not reach Welspun now', 'DI revenue ₹2,034 cr with ₹54 cr PBT; management expects weakness for "a significant longer period"', 'The diversification bet is not paying.'],
      ['India gas grid', 'Small', 'Domestic line-pipe volume "low" in FY26 (directors\' report)', 'Exports matter more than domestic orders.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind scorecard', source: 'Annual Report FY26; Q1FY27 call; Outlook Business (21-Aug-2026)' },
  ],
};

module.exports = { business, history, industry, tailwind, SA };
