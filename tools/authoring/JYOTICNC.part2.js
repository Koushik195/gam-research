// Jyoti CNC report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JYOTICNC.ctx');
const { C, D, SA, SQ, QL, n0, n1, Q1, FY26 } = X;
const PR = C.profile;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'An Indian CNC machine-tool maker selling mostly entry-level machines, with a French 5-axis arm',
  blocks: [
    { p: `A CNC machine tool cuts metal under computer control: turning centres spin the part, machining centres move the cutter along three or more axes, and 5-axis machines can cut complex shapes such as turbine blades or aircraft brackets in one set-up. Jyoti makes all of these in Rajkot (Gujarat): ${PR.business.split(':')[0].toLowerCase()} It sold ${n0(FY26.machines)} machines in FY26 at an average ₹${FY26.realisationLakh} lakh each (Q4FY26 call). Most are entry-level machines (up to ₹50 lakh): in Q1FY27, ${n0(Q1.entry)} of ${n0(Q1.machines)} machines sold were entry level, ${Q1.mid} mid-range and ${Q1.high} high end. The high end comes mainly from Huron Graffenstaden in Strasbourg, bought in 2007, which builds large 5-axis machines (often over €1 mn each) and sells under its own brand in Europe, China, the US and Canada; about 70% of a Huron machine's parts are made in India (Q4FY26 call). In FY26 the standalone (India) company had revenue of ₹${n0(FY26.standaloneRevenue)} cr and Huron ₹${n0(FY26.huronRevenue)} cr, of which ₹${n0(FY26.huronToJyoti)} cr was sold to Jyoti India.` },
    { pair: [
      { type: 'hbar', title: 'Aerospace and defence: 39% of FY26 revenue', unit: 'FY26 revenue by end-user industry (%)', x: ['Aerospace & defence', 'Auto & components', 'General engineering', 'Others (EMS, dies & moulds, etc.)'], series: [{ name: 'Share', values: [39, 26, 23, 12], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 call (29-May-2026)' },
      { type: 'stacked', title: 'Revenue outside India fell from ₹623 cr to ₹244 cr in FY26', unit: 'Revenue by geography (₹ crore)', x: SA.map(r => r.fy), series: [{ name: 'India', values: SA.map(r => Math.round(r.india)), fmt: 'num' }, { name: 'Outside India', values: SA.map(r => Math.round(r.exports)), fmt: 'num' }], minLabel: 150, source: 'AR FY26 note 24 (revenue by geography)' },
    ] },
    { exhibit: { type: 'table', title: 'Jyoti at a glance (FY26 unless stated)', head: ['Item', 'Detail'], wide: [1], rows: [
      ['Products', '200+ variants in 44 verticals: CNC turning / turn-mill centres, vertical and horizontal machining centres, 5-axis machining centres, multi-tasking machines; new double-column NX machine for railways and heavy engineering (Q1FY27)'],
      ['Price tiers', PR.tiers],
      ['Capacity', `Rajkot 6,000 machines a year (89.5% used in FY26; 86% in Q1FY27); +10,000 a year due by end-Sep-2026; Huron ~₹750 cr of revenue a year at full use`],
      ['Customers', '15,000+ in India, mostly small and mid-sized engineering firms (Rajkot alone bought 1,000+ machines in a year); defence and aerospace makers and their suppliers (e.g. MBDA orders, ~₹200 cr expected), auto component makers, EMS firms building Apple-ecosystem capacity'],
      ['Selling', '29 sales and service centres in 12 states; 2 domestic and 11 overseas dealers; direct sales'],
      ['Order book', `₹${n0(Q1.orderBook)} cr at Jun-2026 (2.3x FY26 revenue): aerospace & defence 38%, general engineering 20%, auto 19%, EMS 13%`],
      ['People', PR.employees],
    ], source: 'Q1FY27 presentation and call (7-Aug-2026); Q4FY26 call (29-May-2026); AR FY26' } },
    { callout: '**So what:** Jyoti is two businesses under one name. The Indian company makes many fairly standard machines for India\'s small engineering firms, plus higher-value multi-axis machines for defence and aerospace suppliers, and earns a 27-29% EBITDA margin. Huron is a small, high-tech, loss-making European maker whose value lies in technology and brand, and which is now the subject of a French export-control investigation. Investors are mostly paying for the first.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From near-insolvency to a ₹1,000 cr IPO, and now a capacity bet and an investigation',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Impact'], wide: [1, 2], rows: [
      ['1989-1991', 'Founded by Parakramsinh Jadeja in Rajkot; incorporated as AMB Engineering Company Pvt Ltd (1991)', 'Domestic CNC maker for local engineering firms'],
      ['Nov-2007', 'Bought Huron Graffenstaden SAS (Strasbourg, France), a 5-axis machine maker', 'Technology and a European brand; Jyoti\'s revenue was ~₹50 cr then (Q4FY26 call). No capacity investment at Huron until FY26'],
      ['FY19-FY23', 'Revenue fell from ₹965 cr to ₹532 cr (FY21), then recovered to ₹929 cr; four loss years (₹180 cr in all)', 'Borrowings rose to ₹835 cr against net worth of ₹41-82 cr (FY22-FY23); interest cover below 1x (Screener)'],
      ['Feb-2023', 'Turkish marketing subsidiary set up', 'Sales reach for Huron and Jyoti'],
      ['Jan-2024', '₹1,000 cr IPO, all new shares, at ₹331 (allotment 12-Jan-2024)', 'Borrowings cut to ₹304 cr; net worth ₹1,364 cr; shares rose to 22.74 cr'],
      ['FY25', 'Rajkot capacity raised from 4,400 to 6,000 machines a year', 'Revenue +36%, EBITDA margin 27%'],
      ['FY26', 'Work on a 10,000-machine plant (~₹450 cr); Huron capacity expanded (Nov-Dec 2025)', 'Borrowings back to ₹853 cr; capex ₹323 cr'],
      ['2026', 'French judicial investigation into Huron for suspected dual-use exports in breach of EU rules; Huron\'s Director General barred from duty; €3.02 mn of funds seized', '₹67 cr of Huron revenue reversed in Q4FY26; revenue now booked only after export licences; auditor\'s emphasis of matter'],
      ['Sep-2026', 'New Rajkot plant due to start (foundry about a month late)', 'Capacity to 16,000 machines a year'],
    ], source: 'Q1FY27 presentation (journey); AR FY26 (notes 15, 42 and auditor\'s report); Q4FY26 and Q1FY27 calls; Screener.in' } },
    { callout: `**Corporate actions:** one equity issue, the Jan-2024 IPO (₹1,000 cr, 3.02 cr new shares at ₹331; employees ₹316). Shares outstanding 22.74 cr (face value ₹2, after a split approved in Aug-2023). No bonus, buyback, QIP or dividend since listing; promoters' stake unchanged at 62.55%. The Indian company's investment in Jyoti SAS (France) is ₹341.6 cr plus ₹160.1 cr of loans (AR FY26 note 42).` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a ~US$4 bn Indian market, ~60% imported, and a capacity race at home',
  blocks: [
    { p: D.industry.demand },
    { pair: [
      { type: 'column', title: `Order book: ₹4,346 cr (Mar-25) to ₹${n0(Q1.orderBook)} cr (Jun-26)`, unit: 'Order book at period end (₹ crore)', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Machines sold a quarter: 1,117 (Q1FY26), 1,760 (Q4FY26), 1,406 (Q1FY27)', unit: 'Machines sold (standalone)', x: SQ.filter(q => q.machines).map(q => q.q), series: [{ name: 'Machines', values: SQ.filter(q => q.machines).map(q => q.machines), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
    ] },
    { exhibit: { type: 'table', title: 'Who Jyoti competes with', head: ['Who', 'What'], wide: [1], rows: D.competition.map(c => [c.who, c.what]), source: 'Jyoti calls (29-May and 7-Aug-2026); AR FY26 MD&A; sources in the research file' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Jyoti? Into orders, yes; into cash, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Defence and aerospace spending (India and Europe)', 'Yes', 'Yes', 'A&D 39% of FY26 revenue, 38% of the order book; ~₹800 cr of A&D machines executed in FY26, ~75% from India (Q4FY26 call); MBDA orders (~₹200 cr expected)'],
      ['Import substitution (~60% of Indian demand imported)', 'Yes', 'Yes', 'Imports reached 62% of consumption as Indian makers ran out of capacity (Q1FY27 call); Jyoti\'s new plant targets that gap'],
      ['MSME capex and replacement', 'Yes', 'Partly', 'Record order booking in July 2026; 250+ machines in Rajkot alone in July; but entry-level machines pull realisation down (₹35.6 lakh FY26 → ~₹30 lakh guided at full use)'],
      ['Electronics (EMS) PLI', 'Not yet', 'Not yet', 'EMS order book ~₹700 cr, static for ~1.5 years; customers delaying capacity (Q4FY26 and Q1FY27 calls)'],
      ['Railways, EV, semiconductors', 'Small', 'Small', 'New NX machine for bogie makers; first railway orders in Q1FY27'],
      ['Europe re-arming (Huron)', 'Delayed', 'No', 'Export licences now slow; ₹67 cr reversed in Q4FY26; Huron lost ₹56 cr before tax in FY26 (AR FY26 note 32)'],
    ], source: 'Company calls (29-May and 7-Aug-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict:** the tailwinds reach Jyoti\'s order book and the Indian company\'s profit, which is why the standalone margin is 27-29%. They have not yet reached cash: working capital has absorbed everything the business earned since the IPO. At Huron, the European defence tailwind is blocked by the licence process and the investigation.' },
  ],
};

module.exports = { business, history, industry, tailwind };
