// RITES report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./RITES.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, Q1, FY26 } = X;
const P = C.profile, B = FY26.balance, SEG = FY26.segments, G = Q1.guidance;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['RITES', 'ENGINERSIN', 'IRCON', 'RVNL', 'RAILTEL', 'CONCOR', 'NBCC'];
const cons = { rev: SEG.consultancyDomestic.rev + SEG.consultancyAbroad.rev, revPrev: SEG.consultancyDomestic.revPrev + SEG.consultancyAbroad.revPrev, profit: SEG.consultancyDomestic.profit + SEG.consultancyAbroad.profit };
const segRows = [
  ['Consultancy (domestic and abroad)', cons, 'Feasibility studies, design, project management, quality assurance and inspection for railways, metros, roads, ports, airports and buildings; includes REMC (power buying for Indian Railways)'],
  ['Leasing', SEG.leasing, 'About 100 locomotives on wet lease (with crew and maintenance) to power plants, steel plants and ports'],
  ['Export sale', SEG.exports, 'Coaches and locomotives built by Indian Railways\' factories, sold abroad by RITES (recently Mozambique, Bangladesh, Sri Lanka; an order from South Africa in July 2026), with spares and training'],
  ['Turnkey construction', SEG.turnkey, 'Building projects end to end for clients that want a single window (for example a building on the NIMHANS campus in Bengaluru); RITES books the whole project cost as revenue'],
  ['Power generation', SEG.power, 'Windmill plants (owned through REMC)'],
];
const pct = (p, r) => `${n1(p / r * 100)}%`;

const business = {
  id: 'business', nav: 'What RITES does', kicker: 'The business', title: 'A government transport consultant with three side businesses that now make up half its revenue',
  blocks: [
    { p: `RITES was set up in 1974 as Rail India Technical and Economic Service, the consultancy arm of Indian Railways. It is a Navratna public-sector company under the Ministry of Railways, which holds 72.20% of the shares. Its core is a fee business: engineers who plan, design, supervise and inspect transport projects. It had ${n0(P.employees.jun26)} employees at June 2026 (${n0(P.employees.contractJun26)} of them on contract) and earned ₹${n0(A.sales[b])} cr of revenue in FY26. Around that core it runs three businesses with very different economics: it **exports** coaches and locomotives built by Indian Railways' factories, it **leases** about 100 locomotives to industry, and it **builds projects on a turnkey basis**, where it books the full project cost as revenue and keeps a thin margin.` },
    { p: `**Why the mix matters.** In FY26 consultancy earned ${pct(cons.profit, cons.rev)} of its revenue as segment profit, leasing ${pct(SEG.leasing.profit, SEG.leasing.rev)}, exports ${pct(SEG.exports.profit, SEG.exports.rev)} and turnkey ${pct(SEG.turnkey.profit, SEG.turnkey.rev)}. So ₹100 cr of consultancy revenue earns about as much as ₹2,500 cr of turnkey revenue. Consultancy was ${Math.round(cons.rev / A.sales[b] * 100)}% of FY26 revenue and ${Math.round(cons.profit / SEG.totalProfit * 100)}% of segment profit.` },
    { exhibit: { type: 'table', title: 'The five reported segments (₹ crore, consolidated)', head: ['Segment', 'FY25 revenue', 'FY26 revenue', 'FY26 segment profit', 'Margin', 'What it is'], wide: [5], rows: [
      ...segRows.map(([n, s, w]) => [n, n0(s.revPrev), n0(s.rev), n1(s.profit), pct(s.profit, s.rev), w]),
      { hl: true, cells: ['**Total segment profit**', '', '', `**${n0(SEG.totalProfit)}**`, '', `Before un-allocable expenses of ₹${n0(SEG.unallocable)} cr, other income and finance costs`] },
    ], source: 'RITES AR FY26, consolidated segment note (p.305-306). Segment revenue in this note differs slightly from the decade table we use for the build' } },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(P.shares)], ['Status', rup(P.status)], ['Employees', `${n0(P.employees.jun26)} at June 2026 (${n0(P.employees.regularJun26)} regular, ${n0(P.employees.contractJun26)} on contract), from ${n0(P.employees.jun25)} a year earlier`],
      ['Leasing fleet', rup(P.fleet)], ['Subsidiary', rup(`REMC Ltd, 51% (Ministry of Railways 49%): FY26 revenue Rs${FY26.remc.revenue} cr, profit Rs${FY26.remc.pat} cr`)],
      ['Capital employed', `Net worth ₹${n0(B.netWorthOwners)} cr (plus ₹${n0(B.nci)} cr minority); owned cash ₹${n0(B.ownCash)} cr; no borrowings`], ['Bank facilities', rup(P.creditRating)],
    ], source: 'RITES AR FY26; Q1FY27 presentation (4-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years as the railways\' consultant, a 2018 listing, two bonus issues, and the loss of nominated inspection work',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['Mar-2024 to Sep-2026', 'Stock falls from its highest weekly close of ₹396 (2-Mar-2024, bonus-adjusted)', `₹${X.price} on 30-Sep-2026: 47% below the peak and 18% lower than a year earlier, while EPS went from ₹9.48 (FY24) to ₹8.54 (FY26)`],
    ], source: 'RITES annual reports FY23-FY26; shareholding patterns; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** RITES has issued bonus shares twice (in FY20, taking share capital from ₹200 cr to ₹250 cr, and 1:1 in FY25, from ₹240 cr to ₹481 cr) and bought back shares once (FY21, ₹250 cr to ₹240 cr). Screener restates EPS and prices for the bonus issues, and our P/E history uses its restated series (FY23 profit of ₹542 cr ÷ 48.06 crore shares = ₹11.28). The share count has been 48.06 crore since the FY25 bonus. The government\'s sales were of existing shares and needed no adjustment. Our one data adjustment is in profit: Screener\'s "Net Profit" is before REMC\'s minority share, so we use its profit attributable to owners, which ties to reported EPS.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Transport spending is high; the change is in how the work is awarded and priced',
  blocks: [
    { p: `Indian Railways' capital budget for 2026-27 is ₹2,93,030 cr, 10.5% above the revised estimate for the year before, and metros, ports, highways and airports are also spending. A consultant is paid a share of project cost, so the pool of fees is large and growing. What has changed for RITES is how it gets that work. Indian Railways put inspection of the materials and equipment it buys, which RITES did by nomination, out to competition from 2023-24, and other clients now tender consultancy too. RITES wins plenty of orders (${n0(Q1.ordersWon)} in Q1FY27, "one order a day"), but 62% of its book was won in competition at June 2026, and management says such orders come "at a much tougher margin". Rivals are private engineering consultancies, global firms and, in turnkey, contractors.` },
    { exhibit: { type: 'table', title: 'Forces acting on RITES\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for RITES'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: RITES and other railway and government PSUs', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'RITES', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: a consultant earns more than contractors', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'RITES' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'RITES', source: 'Screener.in (FY26; RITES after our patch)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: RITES wins the volume, but more of it in work that earns little',
  blocks: [
    { verdicts: [
      ['Railway capital spending (₹2.9 lakh cr in 2026-27)', 'Partly', `Inspection fees ₹${n0(FY26.inspectionFee.FY23)} cr (FY23), ₹${n0(FY26.inspectionFee.FY25)} cr (FY25), ₹${n0(FY26.inspectionFee.FY26)} cr (FY26)`, 'Spending is high, but the inspection work it creates is now tendered; fees recovered in FY26 at lower margins'],
      ['Metros, ports, highways, airports', 'Yes', `Consultancy order book ₹${n0(Q1.bookBySegment.consultancy)} cr at June 2026; 700+ live projects`, 'Mostly won in competition; the consultancy book fell from ₹2,754 cr in March'],
      ['Clients wanting single-point delivery', 'Yes, at low margin', `Turnkey book ₹${n0(Q1.bookBySegment.turnkey)} cr (half the total); FY26 turnkey margin ${n1(SEG.turnkey.profit / SEG.turnkey.rev * 100)}%`, 'Adds revenue and working capital, little profit'],
      ['Exports of Indian rolling stock', 'Yes, lumpy', `Export book ₹${n0(Q1.bookBySegment.exports)} cr; 200 coaches for Bangladesh (about ₹900 cr) to finish in FY28; a US$35 mn South Africa order not yet booked`, 'Won in global tenders at "tough" margins; timing depends on foreign buyers and Indian factories'],
      ['Industry needing locomotives (power, steel, ports)', 'Yes', `Leasing revenue ₹${n0(SEG.leasing.revPrev)} cr to ₹${n0(SEG.leasing.rev)} cr in FY26; +14% in Q1FY27`, 'A steady, high-margin line; needs capex for each new locomotive'],
      ['Railway electricity buying (REMC)', 'Yes', `REMC profit ₹${FY26.remc.patPrev} cr to ₹${FY26.remc.pat} cr in FY26; flat in Q1FY27`, '49% of it belongs to the Ministry of Railways'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'RITES AR FY26; quarterly presentations; Q4FY26 and Q1FY27 calls; GAM Research' },
    { callout: `**Our reading:** RITES's order book doubled from ₹5,690 cr (Mar-24) to ₹${n0(Q1.orderBook)} cr, so the tailwind is real. But ₹${n0(Q1.bookBySegment.turnkey + Q1.bookBySegment.exports)} cr of the book is turnkey and exports, which earned ${n1((SEG.turnkey.profit + SEG.exports.profit) / (SEG.turnkey.rev + SEG.exports.rev) * 100)}% together in FY26, and the consultancy book, where the margin is, is smaller than a year ago (₹${n0(C.bookMix.consultancy['Jun-25'])} cr at June 2025). Management's guidance is for profit to grow in FY27 but not to pass FY23's record.` },
  ],
};

module.exports = { business, history, industry, tailwind };
