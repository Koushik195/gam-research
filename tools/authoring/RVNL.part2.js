// RVNL report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./RVNL.ctx');
const { C, D, A, F, ROOT, n0, n1, rup, b, Q1, FY26, BL, LINES, bidShare } = X;
const P = C.profile, B = FY26.balance, SEG = FY26.segments, G = Q1.guidance, PR = C.projects;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['RVNL', 'IRCON', 'RITES', 'LT', 'KPIL', 'HGINFRA', 'AHLUCONT'];
const WHAT = {
  nomination: 'New lines, doubling, gauge conversion, electrification and workshops assigned by the Ministry of Railways. RVNL plans the project, tenders the work to contractors and supervises it; the Ministry reimburses the cost and pays a fee on top. Includes project-management work for other PSUs (NMDC)',
  bid: 'Contracts RVNL wins as the lowest bidder, alone or with a partner: railway packages put to tender, metros, roads, the BharatNet fibre network, power distribution, signalling (Kavach), hydro tunnels and overseas projects',
  subs: 'Overseas subsidiaries (Dubai, Uzbekistan, Saudi Arabia, Oman) and project companies',
};
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);

const business = {
  id: 'business', nav: 'What RVNL does', kicker: 'The business', title: 'A project manager for the Ministry of Railways that is becoming an ordinary bidder',
  blocks: [
    { p: `Rail Vikas Nigam was ${rup(lc(P.founded).replace('incorporated', 'set up'))}. It ${rup(lc(P.what))}. It has ${rup(lc(P.employees.split('(')[0].trim()))} for ₹${n0(A.sales[b])} cr of revenue: RVNL manages projects and other firms build them. Since 2003 it has completed 17,171 km of rail projects and electrified 7,743 km. One customer, the Ministry of Railways, which also owns 72.84% of the shares, gave ${n1(P.singleCustomerPct.FY26)}% of FY26 revenue (${n1(P.singleCustomerPct.FY25)}% in FY25).` },
    { p: `**Two ways of getting work, two margins.** Until about FY23 nearly everything came by **nomination**: the Ministry assigned a project and paid RVNL its cost plus a management fee. RVNL carried no price risk and little working capital, and earned about 6% of revenue before other income. The Ministry now puts more of its work to open tender, and RVNL has gone out to **bid** for railway and non-railway contracts against private contractors. In a bid the price is fixed, the lowest bidder wins and RVNL, which sub-contracts the building, keeps what is left. Revenue from bid work was ₹${n0(BL.FY25.bid)} cr in FY25 and ₹${n0(BL.FY26.bid)} cr in FY26 (${Math.round(bidShare('FY26'))}% of standalone revenue). Company EBITDA margin over the same two years went from ${n1(A.ebitdaMargin[b - 1])}% to ${n1(A.ebitdaMargin[b])}%.` },
    { exhibit: { type: 'table', title: 'Revenue by how the work is won (₹ crore)', head: ['Type of work', 'FY25', 'FY26', 'Share of FY26', 'What it is'], wide: [4], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), `${Math.round(BL.FY26[k] / A.sales[b] * 100)}%`, WHAT[k]]),
      { hl: true, cells: ['**Total (consolidated)**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.sales[b])}**`, '**100%**', 'RVNL does not publish this split in its accounts; bid revenue is as stated by management, the first line is standalone revenue less bid revenue'] },
    ], source: 'RVNL Q4FY26 call (26-May-2026) for bid revenue; AR FY26; Screener.in; GAM Research' } },
    { exhibit: { type: 'table', title: 'The two segments RVNL reports (₹ crore, consolidated)', head: ['Segment', 'FY25 revenue', 'FY26 revenue', 'FY26 segment result', 'Result ÷ revenue'], rows: [
      ['Railways', n0(SEG.railways.revPrev), n0(SEG.railways.rev), n0(SEG.railways.result), `${n1(SEG.railways.result / SEG.railways.rev * 100)}%`],
      ['Others (metros, roads, fibre, power, overseas)', n0(SEG.others.revPrev), n0(SEG.others.rev), n0(SEG.others.result), `${n1(SEG.others.result / SEG.others.rev * 100)}%`],
    ], source: 'RVNL AR FY26, segment note (results before unallocated expenses of ₹470 cr and unallocated income of ₹369 cr)' } },
    { callout: `**How to read the accounts: the IRFC loan.** RVNL borrowed from Indian Railway Finance Corporation to fund railway projects on the Ministry's behalf. The Ministry repays the principal (about ₹490 cr a year) and the interest. RVNL shows the interest as a finance cost (₹${n0(FY26.otherIncomeBreakup.morRecovery)} cr of FY26's ₹${n0(FY26.financeCosts)} cr) and the Ministry's reimbursement as other income. Neither is RVNL's own: strip both out and FY26 finance costs were about ₹13 cr and other income about ₹${n0(A.otherIncome[b] - FY26.otherIncomeBreakup.morRecovery)} cr, including ₹${n0(FY26.jvShare)} cr of joint-venture profit.` },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(P.shares)], ['Offices', rup(P.units)], ['Status', `Navratna public-sector enterprise since April 2023; performance rating ${P.mouRating}`],
      ['Largest projects', `${rup(PR.rishikesh)}`], ['Capital employed', `Net worth ₹${n0(B.netWorth)} cr; total assets ₹${n0(B.totalAssets)} cr; ₹${n0(B.jvInvestments)} cr invested in railway joint ventures`],
    ], source: 'RVNL AR FY26; Q1FY27 call (13-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Twenty years on a management fee, a 2023-24 re-rating, and a business model that changed underneath it',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['Jul-2024 to Sep-2026', 'Stock falls from its highest weekly close of ₹627', `₹${X.price} on 30-Sep-2026: 68% below the peak and 40% lower over twelve months, while EPS fell from ₹7.44 (FY24) to ₹4.20 (FY26)`],
    ], source: 'RVNL AR FY26; press reports of the July 2023 offer for sale and Navratna status; shareholding patterns; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** the share count has been 208.50 crore since before the 2019 listing: no bonus, split, buyback or new issue. The government\'s sales were offers for sale of existing shares, so EPS and P/E history need no adjustment. The one adjustment we make to Screener\'s data is mechanical: its annual tax-rate and dividend-payout rows sit one column late for this company and are realigned in our build.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Railway spending is high; what has changed is who gets the work and how',
  blocks: [
    { p: `Indian Railways' capital budget for 2026-27 is ₹2,93,030 cr, 10.5% above the revised estimate for the year before, with ₹36,722 cr for new lines. The money is there. What changed for RVNL is the route by which it arrives. Work that the Ministry used to assign to its own company on a fee is now more often put to open tender, where RVNL bids against Larsen & Toubro, Kalpataru Projects, KEC, Afcons, NCC and its sister company Ircon. RVNL's answer has been to bid widely: metros, highways, rural broadband (BharatNet), train sets (Vande Bharat sleepers), signalling and work abroad. That has kept the order book near ₹95,000 cr. It has not kept the margin.` },
    { exhibit: { type: 'table', title: 'Forces acting on RVNL\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for RVNL'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: RVNL and other contractors', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'RVNL', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: RVNL is the lowest of the group', unit: 'EBITDA margin, FY26 (%); RITES is a consultant, not a contractor', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'RVNL' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'RVNL', source: 'Screener.in (FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: RVNL is winning new kinds of work, at margins below the work it is losing',
  blocks: [
    { verdicts: [
      ['Railway capital spending (₹2.9 lakh cr in 2026-27)', 'Less than before', `Railways revenue fell from ₹${n0(SEG.railways.revPrev)} cr to ₹${n0(SEG.railways.rev)} cr in FY26; about ₹43,000 cr of nomination work in the book at Mar-2026`, 'The assigned work is being run down; new railway work has to be won in tenders'],
      ['Metros and urban transport', 'Partly', `Metro orders of ₹${n0(Q1.bookBySector.metros)} cr at Jun-2026 (management's count)`, 'Won in bids against the largest private contractors'],
      ['Rural broadband (BharatNet)', 'Won, not yet proven', rup(PR.bharatNet.split(';')[0]) + '; 15% physical progress at May-2026', 'The largest single bid contract; BSNL payment terms were still under discussion in August 2026'],
      ['Train sets (Vande Bharat sleepers)', 'Won, delayed', 'RVNL\'s share ₹8,640 cr through an associate; a 10-month design delay; first prototype targeted for December 2026', 'Revenue is years away and comes through an associate, not through RVNL\'s revenue line'],
      ['Signalling (Kavach) and electrification', 'Yes', `Signalling orders of ₹${n0(Q1.bookBySector.signalling)} cr at Jun-2026`, 'Railway work, but tendered'],
      ['Project management for other PSUs', 'Starting', 'NMDC mandate of about ₹6,500 cr on a fee of about 7%', 'The nearest thing to the old model; small against the ₹93,492 cr book'],
      ['Overseas projects', 'Not yet', rup(PR.overseas.split(';')[0]), `Management targets 15-20% margins abroad; subsidiaries earned ₹${n0(FY26.subsidiariesRevenue)} cr of revenue in FY26`],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'RVNL AR FY26; Q4FY26 and Q1FY27 calls; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
