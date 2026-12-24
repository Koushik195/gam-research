// AFCONS report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AFCONS.ctx');
const { C, D, A, F, n0, n1, pc, SA, b, Q1, FY26, ASOF_TXT } = X;
const OB = C.orderBook, MIX = Q1.obMix, G = FY26.geography;
const SRCP = 'Afcons investor presentations (Q3FY25 to Q1FY27); AR FY26';

const business = {
  id: 'business', nav: 'What Afcons does', kicker: 'Business', title: 'A contractor for the hard jobs: sea, tunnels, long bridges, dams',
  blocks: [
    { p: `Afcons Infrastructure is the construction arm of the Shapoorji Pallonji group. A client (a metro corporation, a port authority, a railway, a hydro developer, an oil company) awards it a contract to design, buy for and build an asset at an agreed price by an agreed date. Afcons takes the execution risk. It does not own the assets it builds and it has only one business segment in its accounts. What sets it apart from most Indian contractors is the kind of work: breakwaters and jetties in open sea, metro tunnels bored under cities, long-span bridges, dams and underground caverns. For such work the client first screens bidders on what they have built before and on the equipment they own, and only then opens prices.` },
    { p: `The record is long: ${C.profile.track} It owns the machines the work needs, including 20 tunnel boring machines and 13 marine barges. About ${Math.round(G.overseas / FY26.revenue * 100)}% of FY26 revenue (₹${n0(G.overseas)} cr) came from outside India, mainly Africa, the Maldives, Bangladesh and the Middle East.` },
    { pair: [
      { type: 'hbar', title: 'Order book at Jun-2026: metro, bridges and tunnels are over half', unit: '% of ₹43,290 cr', x: ['Surface transport (roads, railways)', 'Marine & industrial', 'Urban: metro', 'Urban: bridges & elevated corridors', 'Hydro & underground', 'Oil & gas'], series: [{ name: 'Share', values: [MIX.surface, MIX.marine, MIX.urbanMetro, MIX.urbanBridges, MIX.hydro, MIX.oilGas], fmt: 'pct0' }], labels: 'all', source: 'Afcons Q1FY27 presentation' },
      { type: 'column', title: 'Revenue by geography: overseas fell 13% in FY26', unit: '₹ crore', x: ['FY25', 'FY26'], series: [{ name: 'India', values: [G.indiaPrev, G.india].map(Math.round), fmt: 'num' }, { name: 'Outside India', values: [G.overseasPrev, G.overseas].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 (segment note)' },
    ] },
    { exhibit: { type: 'table', title: 'The five business verticals', head: ['Vertical', 'What it builds', 'Share of order book, Jun-2026', 'Comment'], wide: [1, 3], rows: [
      ['Urban infrastructure', 'Underground and elevated metro; bridges, flyovers, elevated corridors', `${MIX.urbanMetro + MIX.urbanBridges}% (51% at Mar-2026)`, 'The largest block. Includes the 21 km tunnel package of the Mumbai-Ahmedabad high-speed rail line, 7 km of it under the sea, and Delhi and Bhopal metro packages'],
      ['Surface transport', 'Roads, interchanges, railways, mining infrastructure', `${MIX.surface}% (about 9% at Mar-2026)`, 'Jumped in Q1FY27 with the Croatia railway order, the largest single order Afcons has won'],
      ['Marine & industrial', 'Ports, jetties, breakwaters, dry docks, LNG tanks', `${MIX.marine}% (15%)`, 'The heritage business and the base of its overseas name; the Vadhvan port breakwater was won in Q1FY27'],
      ['Hydro & underground', 'Dams, barrages, road and water tunnels, irrigation, water supply', `${MIX.hydro}% (23%)`, 'Holds the troubled Jal Jeevan Mission water jobs (about 3% of the book)'],
      ['Oil & gas', 'Offshore platforms, onshore works', `${MIX.oilGas}% (2%)`, 'Small today'],
    ], source: 'Afcons Q1FY27 presentation; AR FY26; management on the 10-Aug-2026 call' } },
    { callout: `**How a contractor makes money, and loses it.** Four things decide the result: how much work is in hand (order book ₹${n0(Q1.orderBook)} cr), how fast it turns into revenue (FY26: ₹${n0(FY26.revenue)} cr, about a third of the book a year), what is left after costs (operating margin ${n1(A.ebitdaMargin[b])}%), and how quickly clients pay (net working capital of 143 days at Mar-2026, against 38 days three years earlier). Afcons is strong on the first, average on the third, and has been weak on the second and fourth for two years. Clients by value of the order book: government ${MIX.government}%, private ${MIX.private}%, multilateral-funded ${MIX.multilateral}%.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty-five years a contractor, two years a listed company',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and their effect on the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1959-76', 'Founded as a partnership of Rodio Foundation Engineering (Switzerland) and Hazarat & Company; incorporated in 1976 as Asia Foundations and Constructions', 'Began as a foundations and marine specialist; marine work from 1963, overseas (Oman) from 1974'],
      ['2000', 'Acquired by a Shapoorji Pallonji group company', 'Promoter group since; total income crossed ₹1,000 cr in 2007 and ₹10,000 cr in 2020'],
      ['2005-16', 'Entered hydro and rail tunnels (2005), offshore oil and gas (2009), underground metro (2010), elevated metro, railways and irrigation (2016)', 'Built the reference list that now lets it bid for tunnel, metro and bridge work'],
      ['2023', 'Won the C2 tunnel package of the Mumbai-Ahmedabad high-speed rail line; Chenab railway bridge completed', 'Chenab claims are still in arbitration: ₹243.5 cr of a favourable award sits in receivables (AR FY26)'],
      ['FY24', 'Equity capital rose from ₹72 cr to ₹341 cr and ₹450 cr of preference capital left borrowings', 'We read this as the conversion of preference shares before the IPO (our inference); it lowers reported debt and raises the share count'],
      ['4-Nov-2024', 'IPO of ₹5,430 cr at ₹463 a share: fresh issue ₹1,250 cr, offer for sale ₹4,180 cr', 'Net ₹1,215 cr to the company; shares 36.78 cr; net worth ₹3,596 cr (Mar-2024) to ₹5,261 cr (Mar-2025). The money paid down debt for a year, then working capital absorbed it'],
      ['FY26', 'Order inflow ₹4,125 cr against guidance of ₹20,000 cr; Q4 loss of ₹89 cr; new ageing-based provisioning for receivables', 'Profit halved; ROE under 5%; net debt up ₹1,188 cr'],
      ['Q1FY27', 'Orders of ₹13,219 cr in one quarter (Croatia railway, Vadhvan breakwater and others)', `Order book ₹${n0(Q1.orderBook)} cr, a record; revenue still −21%`],
    ], source: 'Afcons presentations; AR FY26; Screener.in; ICICI Securities via Business Today (20-May-2026) for the FY26 order guidance' } },
    { callout: '**What the history says.** Afcons has added a new kind of work every few years and has not had a loss-making year in the period we have data for. But its share count and net worth changed sharply in FY24-25, so per-share figures before FY24 (EPS on 7.2 cr shares restated by Screener to today\'s base) are not a guide to returns on today\'s capital. Net worth has doubled since Mar-2023; profit has not grown.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Plenty planned, less awarded, and paid for slowly',
  blocks: [
    { p: `India's National Infrastructure Pipeline listed 14,563 projects and about ₹213 lakh cr of planned investment by March 2026, against 6,835 projects and ₹111 lakh cr at its launch in 2019 (AR FY26, citing government data). Metro rail, high-speed rail, ports (Vadhvan), pumped-storage hydro and river-linking all need the tunnelling, marine and bridge skills Afcons sells. Afcons counts a bid pipeline of ₹${n1(Q1.bidPipeline / 100000)} lakh cr for the last nine months of FY27 alone, 75% of it in India.` },
    { p: 'The plans are not the problem. Three things stand between a plan and a contractor\'s profit. **Awards:** Afcons\'s own annual report says the conversion of planned investment into awards is held back by land acquisition, environmental clearances and state-level budget changes; in FY26 tenders were evaluated for months and two Croatian road tenders in which it was the lowest bidder were cancelled for lack of budget. **Starts:** a won job earns nothing until land and clearances arrive; the high-speed rail tunnel waited months for a boring-machine shipment. **Payment:** government bodies are 69% of the order book, and in FY26 they paid late across the board (the CFO: "across the spectrum payments are being stretched"). Uttar Pradesh\'s Jal Jeevan Mission water projects are the worst case.' },
    { exhibit: { type: 'table', title: 'Who competes for this work', head: ['Group', 'Names', 'How they compare'], wide: [2], rows: [
      ['Diversified Indian leader', 'Larsen & Toubro', 'Bids for every large tunnel, metro, marine and hydro job; far larger balance sheet; the only Indian contractor with a broader reference list'],
      ['Indian specialists', 'Tata Projects, ITD Cementation (marine, metro), HCC (hydro, tunnels), J Kumar (metro), Kalpataru Projects (urban infra)', 'Each overlaps on one or two verticals; several are unlisted or have weaker balance sheets'],
      ['Road and building contractors', 'NCC, H.G. Infra, PNC Infratech, KNR, Ahluwalia Contracts', 'Mostly a different market: simpler work, more bidders, lower margins. They are valuation peers more than rivals'],
      ['Overseas', 'Chinese, Turkish, Korean and European contractors', 'The competition in Africa, the Middle East and now Croatia'],
    ], source: 'GAM Research (general industry knowledge of who bids for these categories; not a market-share table)' } },
    { callout: '**So what.** Demand for difficult infrastructure is real and Afcons is one of few who can build it. But an order book is a claim on future work, not on future cash. The industry\'s recent history, including Afcons\'s own FY25-26, is of revenue that arrives late and money that arrives later.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the infrastructure tailwind reach Afcons? In orders, yes. In revenue and cash, not yet',
  blocks: [
    { verdicts: [
      ['Orders', 'Yes, lumpy', `Inflow ₹${n0(OB.inflow.FY24)} cr (FY24), ₹${n0(OB.inflow.FY25)} cr (FY25), ₹${n0(OB.inflow.FY26)} cr (FY26), ₹${n0(OB.inflow.Q1FY27)} cr in Q1FY27 alone; order book ₹${n0(Q1.orderBook)} cr`, 'The pipeline does reach Afcons, but in bursts that guidance has not predicted'],
      ['Revenue', 'No', `₹${n0(A.sales[A.labels.indexOf('FY23')])} cr (FY23), ₹${n0(A.sales[A.labels.indexOf('FY24')])} cr, ₹${n0(A.sales[A.labels.indexOf('FY25')])} cr, ₹${n0(A.sales[b])} cr (FY26); Q1FY27 −21%`, 'Flat-to-falling revenue since FY23 while the order book rose 40% from Mar-2024'],
      ['Margin', 'Held', `Statutory operating margin 10.4-10.8% in FY23-26; company EBITDA margin 11.6-12.8%`, 'Selective bidding protects pricing; Q4FY26 showed what provisions can do'],
      ['Cash', 'No', `Operating cash −₹${n0(-A.cfo[b - 1])} cr and −₹${n0(-A.cfo[b])} cr in FY25-26; working capital 143 days`, 'The tailwind is being financed by Afcons\'s balance sheet'],
      ['Returns', 'No', `ROE ${FY26.ratios.roePrev}% in FY25, ${FY26.ratios.roe}% in FY26; ROCE ${FY26.ratios.rocePrev}% to ${FY26.ratios.roce}%`, 'Below any sensible cost of equity'],
    ], head: ['Test', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: `${SRCP}; Screener.in` },
    { callout: `**Verdict.** The tailwind reaches the order book and stops there. For the report's forecasts to hold, the Q1FY27 orders must become revenue in FY28 (we assume ${pc(F.salesGrowth[1])}) and clients must start paying. Management expects both; its record over the past year argues for a discount to what it says.` },
  ],
};

module.exports = { business, history, industry, tailwind };
