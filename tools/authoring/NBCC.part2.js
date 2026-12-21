// NBCC report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./NBCC.ctx');
const { C, D, A, F, ROOT, n0, n1, rup, b, Q1, FY26, BL, LINES } = X;
const P = C.profile, B = FY26.balance, SEG = FY26.segments, PR = C.projects, OB = FY26.orderBook;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['NBCC', 'RITES', 'ENGINERSIN', 'LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'];
const SK = { pmc: 'pmc', realEstate: 'realEstate', epc: 'epc', other: 'unallocated' };
const WHAT = {
  pmc: 'NBCC plans, designs, tenders and supervises a building project for a government client; private contractors build it. Includes redevelopment of government colonies and the court-appointed completion of stalled housing projects',
  realEstate: 'Homes and offices NBCC develops on its own land and sells',
  epc: 'Fixed-price construction contracts taken on NBCC\'s or HSCL\'s own account',
  other: 'Rent and other unallocated income',
};
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
const segMargin = k => SEG.pbt[k] / SEG.revenue[k] * 100;

const business = {
  id: 'business', nav: 'What NBCC does', kicker: 'The business', title: 'A government project manager: clients pay for the building, NBCC keeps a fee',
  blocks: [
    { p: `NBCC (India) was incorporated in 1960 as National Buildings Construction Corporation, a Government of India company under the Ministry of Housing and Urban Affairs. It listed in 2012 and became a Navratna company in 2014. It ${rup(lc(P.what))} It had ${n0(P.employees)} employees on the parent's rolls at June 2026 for ₹${n0(A.sales[b])} cr of consolidated revenue: NBCC manages projects and other firms build them. Its two largest customers gave ${n1(SEG.topTwoCustomersPct)}% of FY26 revenue (${n1(SEG.topTwoCustomersPctPrev)}% in FY25).` },
    { p: `**How to read the revenue.** ${rup(P.accounting)} A 1 percentage point change in that margin moves profit before tax by about ₹${n0(A.sales[b] / 100)} cr, 13% of FY26's. Most work comes by **nomination**: a ministry, a public-sector company or a court gives NBCC the project without a price bid and agrees a fee, typically a percentage of project cost. On **redevelopment** projects NBCC is also paid a marketing fee on the offices and flats it sells to fund the work.` },
    { exhibit: { type: 'table', title: 'Revenue by segment (₹ crore, consolidated)', head: ['Segment', 'FY25', 'FY26', 'Share of FY26', 'FY26 segment profit ÷ revenue', 'What it is'], wide: [5], rows: [
      ...LINES.map(k => [BL._labels[k], n0(SEG.revenuePrev[SK[k]]), n0(SEG.revenue[SK[k]]), `${n1(SEG.revenue[SK[k]] / FY26.revenue * 100)}%`, k === 'other' ? '–' : `${n1(segMargin(SK[k]))}%`, WHAT[k]]),
      { hl: true, cells: ['**Total**', `**${n0(FY26.revenuePrev)}**`, `**${n0(FY26.revenue)}**`, '**100%**', '', `Segment profit is profit before tax after exceptional items and includes each segment's other income; real estate's ₹${n0(SEG.pbt.realEstate)} cr in FY26 includes the ₹${n0(FY26.exceptional)} cr reversal of the Kochi write-down`] },
    ], source: 'NBCC Annual Report 2025-26 (management discussion and analysis); GAM Research' } },
    { exhibit: { type: 'table', title: 'The three kinds of PMC work', head: ['Kind', 'Who pays', 'Examples', 'What NBCC earns'], wide: [2], rows: [
      ['Budget-funded PMC', 'The client, from its own budget', 'Offices, campuses, hospitals and housing for ministries and public-sector companies; health projects through HSCC', 'A fee on project cost; clients pay advances, so little of NBCC\'s money is tied up'],
      ['Self-financing redevelopment', 'Buyers of the commercial space or flats that NBCC auctions', rup(PR.gpra.split('. Plan')[0]) + '; projects for state governments', 'A PMC fee on construction plus a marketing fee on sales. Work proceeds only as fast as approvals and auctions allow'],
      ['Stalled private housing', 'Home buyers\' remaining instalments and sale of unsold or extra space', 'Amrapali (Supreme Court, 2019); 16 Supertech projects', 'On Amrapali, 8% PMC fee and 1% marketing fee (management, August 2026)'],
    ], source: 'NBCC Q4FY26 presentation; Q1FY27 call (12-Aug-2026); GAM Research' } },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(P.shares)], ['Group', rup(P.subsidiaries)], ['Status', `Navratna public-sector enterprise; performance rating ${rup(P.mouRating)}`],
      ['Order book', `₹${n0(Q1.orderBook)} cr at 30-Jun-2026, of which ₹${n0(Q1.running)} cr is running and ₹${n0(Q1.yetToStart)} cr is yet to be awarded or started`],
      ['Capital employed', `Net worth ₹${n0(B.equityOwners)} cr; total assets ₹${n0(B.totalAssets)} cr; no borrowings`],
    ], source: 'NBCC AR FY26; Q1FY27 presentation (11-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty-five years as the government\'s builder; two acquisitions, two bonus issues and a 2023-24 re-rating',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'Event', 'Source'], wide: [1], rows: [
      ...C.corporateActions.map(r => r.map(rup).map((c, i) => i === 2 ? c.replace('ar26', 'AR FY26').replace('q1ppt', 'Q1FY27 presentation').replace('q4ppt', 'Q4FY26 presentation').replace('q1call', 'Q1FY27 call') : c)),
      ['Jun-2025 to Sep-2026', `Stock falls from its highest weekly close of ₹127.7 to ₹${X.price}`, 'Screener.in weekly closes; NSE close on 30-Sep-2026'],
    ], source: 'NBCC AR FY26; company presentations; shareholding patterns; Screener.in' } },
    { callout: `**Corporate actions and per-share data.** NBCC has issued bonus shares twice in our data: 1:2 in FY17 (equity capital ₹120 cr to ₹180 cr) and 1:2 in October 2024 (₹180 cr to ₹270 cr; 270 crore shares of ₹1 now). Screener's EPS and price history is restated for both: FY15 net profit of ₹${n0(A.pat[0])} cr over 270 crore shares is the ₹${A.eps[0].toFixed(2)} it shows. No buyback, split or new issue for cash since the 2012 listing; the government's holding fell from 75% to 61.75% between 2017 and 2020 through sales of its own shares. We make two mechanical adjustments to Screener's data in our build: net profit is taken after minorities (HSCL is 51% owned), and the annual tax-rate and payout rows, which sit one column late for this company, are realigned.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Government building and redevelopment: plenty of work is on offer; approvals and property sales set the pace',
  blocks: [
    { p: `NBCC's market is construction paid for, or sponsored, by government. The central capital budget for 2026-27 is about ₹12.2 lakh cr (₹11.2 lakh cr the year before), and ordinary PMC work for ministries and public-sector companies is funded from such budgets. The larger part of NBCC's order book is different: governments with old colonies on valuable land ask NBCC to rebuild them and to pay for it by selling part of the land or the new space. That turns a fee business into one that depends on approvals, on seed money to start, and on demand at property auctions in Delhi and other cities.` },
    { exhibit: { type: 'table', title: 'Forces acting on NBCC\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for NBCC'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: NBCC, government consultants and contractors', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'NBCC', source: 'Screener.in (consolidated; NCC standalone)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: NBCC books the whole project cost as revenue', unit: 'EBITDA margin before other income, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'NBCC' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'NBCC', source: 'Screener.in (FY26). RITES and Engineers India book mainly their fee as revenue, so their margins are not comparable with NBCC\'s' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: NBCC wins the mandates; turning them into revenue is the slow part',
  blocks: [
    { verdicts: [
      ['Central capital spending (about ₹12.2 lakh cr in 2026-27)', 'Yes', `PMC revenue ₹${n0(SEG.revenuePrev.pmc)} cr in FY25 and ₹${n0(SEG.revenue.pmc)} cr in FY26 (+${n1((SEG.revenue.pmc / SEG.revenuePrev.pmc - 1) * 100)}%)`, 'The steady part of the business; paid from client budgets with advances'],
      ['Redevelopment of government colonies in Delhi', 'Yes', 'World Trade Centre, Nauroji Nagar sold for ₹13,884 cr; Bharat Business Park, Sarojini Nagar, about ₹10,000 cr by August 2026; about ₹10,000 cr of construction left', 'The source of the marketing fees that lifted the Q1FY27 margin; the commercial space is now largely sold, and the next sales are flats'],
      ['Redevelopment for state governments', 'Won, not started', rup(PR.stalledOrders.split(':')[0]), 'About ₹50,000 cr of the order book with no revenue yet; management blames approvals and seed money'],
      ['Stalled private housing', 'Yes', 'Amrapali: 24 projects and more than 32,550 homes completed; phase 2 of ₹12,500 cr under way; Supertech upheld by the Supreme Court', 'Work no competitor is given; it also needs NBCC\'s own seed money'],
      ['New business from clients', 'Slowed', `Business secured ₹${n0(OB.businessSecuredFY25)} cr in FY25, ₹${n0(OB.businessSecured)} cr in FY26 and ₹${n0(Q1.businessSecured)} cr in Q1FY27`, 'Management aims for ₹50,000-60,000 cr in FY27, of which about ₹30,000 cr awaits Cabinet approval'],
      ['Own real estate on its land bank', 'Not yet', `Real-estate revenue ₹${n0(SEG.revenuePrev.realEstate)} cr in FY25 and ₹${n0(SEG.revenue.realEstate)} cr in FY26; Ghitorni (management's estimate ₹8,500 cr) awaits a lease deed`, 'Higher margin than PMC but years away, and it uses NBCC\'s own money'],
      ['Overseas projects', 'Small', 'NBCC has worked abroad since 1977 and has two subsidiaries in Dubai; the annual report gives no overseas revenue figure that we could extract', 'Not material to revenue or to our forecasts'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'NBCC AR FY26; Q4FY26 presentation; Q1FY27 call; press reports of FY25 results; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
