// IRCON report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./IRCON.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, Q1, FY26, BL, LINES } = X;
const P = C.profile, B = FY26.balance, SEG = FY26.segments, SAL = FY26.standalone, OB = FY26.orderBook, RB = FY26.revenueBreakup;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['IRCON', 'RVNL', 'RITES', 'LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'NCC'];
const WHAT = {
  contract: 'Railway lines, doubling, electrification, tunnels, bridges, signalling (Kavach), metros, highways and buildings, in India (92% of the book) and abroad (Algeria, Bangladesh and others): on cost-plus terms for the Ministry of Railways (legacy nominated work) or at a fixed price won in tenders',
  toll: 'Two build-operate-transfer toll roads owned by subsidiaries (Shivpuri-Guna, Bikaner-Phalodi)',
  power: 'Ircon Renewable Power (76%; partner Ayana 24%): a 500 MW solar plant, 400 MW connected by August 2026',
  annuity: 'Interest on the financial asset of seven hybrid-annuity roads built for the National Highways Authority, which pays for them in instalments after completion',
  other: 'Project-management fees, leasing of station complexes, machinery hire and other operating revenue',
};
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);

const business = {
  id: 'business', nav: 'What Ircon does', kicker: 'The business', title: 'A railway contractor with fifty years of credentials, now bidding for its work, plus a book of road and solar concessions',
  blocks: [
    { p: `Ircon International was ${rup(lc(P.founded).replace('incorporated', 'set up'))}. It ${rup(lc(P.what))}. It has ${rup(P.employees.split('(')[0].trim())} for ₹${n0(A.sales[b])} cr of revenue, so most of the building is done by sub-contractors it manages (project expenses were ₹${n0(FY26.projectExpenses)} cr in FY26). Its record: ${rup(lc(P.record))}. One customer, the Ministry of Railways, which also owns 65.17% of the shares, gave ${n1(P.singleCustomerPct.FY26)}% of FY26 revenue (${n1(P.singleCustomerPct.FY25)}% in FY25); the second-largest gave ${n1(P.singleCustomerPct.second.FY26)}%.` },
    { p: `**Two businesses in one set of accounts.** The **parent** is a contractor: ₹${n0(SAL.revenue)} cr of revenue in FY26, a core EBITDA margin of ${n1(SAL.coreEbitda / SAL.revenue * 100)}% (₹${n0(SAL.coreEbitda)} cr), no debt and about ₹${n0(B.ownCashStandaloneMgmt)} cr of its own cash. Most of its profit (₹${n0(SAL.pat)} cr) came from other income (₹${n0(SAL.otherIncome)} cr), including interest and fees from its own subsidiaries. The **subsidiaries** own concessions: two toll roads, seven hybrid-annuity roads and a 500 MW solar plant. They earned ₹${n0(FY26.coreEbitdaExJv - SAL.coreEbitda)} cr of EBITDA after eliminations in FY26, carried ₹${n0(B.borrowings)} cr of loans and lost ₹${n0(-FY26.subsidiaries.sumPat)} cr after tax. Then there are seven **joint ventures**, mostly coal-carrying railway lines, carried at ₹${n0(C.jvs.total)} cr.` },
    { exhibit: { type: 'table', title: 'Consolidated revenue by type (₹ crore)', head: ['Type', 'FY25', 'FY26', 'Share of FY26', 'What it is'], wide: [4], rows: [
      ...LINES.map(k => [BL._labels[k], n0(BL.FY25[k]), n0(BL.FY26[k]), `${n1(BL.FY26[k] / A.sales[b] * 100)}%`, WHAT[k]]),
      { hl: true, cells: ['**Total (consolidated)**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.sales[b])}**`, '**100%**', `Other in FY26: PMC fees ₹${n1(RB.pmc)} cr, leasing ₹${n1(RB.mfcLeasing)} cr, hire ₹${n1(RB.hire)} cr, other operating ₹${n1(RB.otherOperating)} cr`] },
    ], source: 'Ircon AR FY26 (consolidated note 26); Screener.in; GAM Research' } },
    { exhibit: { type: 'table', title: 'The two segments Ircon reports (₹ crore, consolidated)', head: ['Segment', 'FY25 revenue', 'FY26 revenue', 'FY25 profit before tax', 'FY26 profit before tax'], rows: [
      ['Domestic', n0(SEG.domestic.revenuePrev), n0(SEG.domestic.revenue), n0(SEG.domestic.pbtPrev), n0(SEG.domestic.pbt)],
      ['International', n0(SEG.international.revenuePrev), n0(SEG.international.revenue), n0(SEG.international.pbtPrev), n0(SEG.international.pbt)],
    ], source: `Ircon AR FY26, segment note. ${rup(SEG.note)}` } },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(P.shares)], ['Status', `Schedule A public-sector enterprise; Navratna since 2023; performance rating ${P.mouRating}`],
      ['How work is awarded', rup(P.policy)], ['Capital employed', `Net worth ₹${n0(B.netWorth)} cr; total assets ₹${n0(B.totalAssets)} cr; ₹${n0(FY26.subsidiaries.sumEquity)} cr of equity in 11 subsidiaries; joint ventures ₹${n0(C.jvs.total)} cr`],
    ], source: 'Ircon AR FY26; Q1FY27 presentation (12-Aug-2026); Q4FY26 call (25-May-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty years as the railways\' construction arm, a 2018 listing, two government share sales and a re-rating that has unwound',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'Event'], wide: [1], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['Jul-2024 to Sep-2026', `Stock falls from its highest weekly close of ₹336.8 to ₹${X.price} on 30-Sep-2026 (65% lower; 33% lower over twelve months), while EPS fell from ₹9.88 (FY24) to ₹6.33 (FY26)`],
    ], source: 'Ircon AR FY26 and AR FY22; shareholding patterns; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** the Rs10 shares were split into five Rs2 shares in 2020 and a 1:1 bonus followed in May 2021, so there are 94.05 crore shares today. Screener\'s EPS and price history are adjusted for both, so per-share history is like for like. The government\'s sales (16% in March 2021, 8.01% in December 2023) were offers for sale of existing shares and did not change the count. The one adjustment we make to Screener\'s data is mechanical: its annual tax-rate and dividend-payout rows sit one column late for this company and are realigned in our build.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Railway and road budgets are large and steady; the way the work is handed out changed against Ircon',
  blocks: [
    { p: rup(D.industry.summary) },
    { exhibit: { type: 'table', title: 'Market facts (as of 30-Sep-2026)', head: ['Item', 'Value', 'Source'], wide: [0], rows: D.industry.facts.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: Ircon and other contractors', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Ircon International', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: Ircon\'s group figure flatters the parent\'s 4.2%', unit: 'EBITDA margin, FY26 (%); RITES is a consultant, not a contractor', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'IRCON' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Ircon International', source: 'Screener.in (FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the spending reaches Ircon only through tenders it wins 6-10% of',
  blocks: [
    { verdicts: [
      ['Railway capital spending (₹2.78 lakh cr in the FY27 budget)', 'Less than before', `Rail order book ₹${n0(OB.rail)} cr at Mar-26 and ₹${n0(Q1.bookBySector.rail)} cr at Jun-26; nominated work ₹${n0(Q1.bookByMode.nomination)} cr and not refilled`, 'New railway work is tendered; Ircon wins a small share at thin margins'],
      ['Road spending (₹3.10 lakh cr)', 'Partly', `Road book ₹${n0(Q1.bookBySector.road)} cr; seven hybrid-annuity roads built through subsidiaries`, 'Revenue for the parent, but the concessions need equity and debt'],
      ['Railway projects sanctioned in FY26 (about ₹1.5 lakh cr, +110%)', 'Not yet', `Orders won in FY26 about ₹${n0(OB.newOrders)} cr on ₹${n0(OB.bidsValue)} cr of bids`, 'Sanctions become tenders over years; Ircon competes with RVNL and private contractors for them'],
      ['Coal-carrying railways (joint ventures)', 'Not yet', `Share of profit FY26: −₹${n1(-C.jvs.exSoma)} cr without Ircon-Soma; Chhattisgarh East Railway −₹${n1(-C.jvs.rows[5][2])} cr`, 'Long-dated assets; losses while volumes build'],
      ['Renewable energy', 'Starting', `Solar revenue ₹${n0(BL.FY26.power)} cr in FY26 (₹${n0(BL.FY25.power)} cr in FY25); the plant lost ₹${n0(-FY26.subsidiaries.rows[6][2])} cr before tax`, 'A regulated-style return at best, funded with debt'],
      ['Overseas work', 'Partly', `International revenue ₹${n0(SEG.international.revenue)} cr (3% of revenue); international book ₹${n0(Q1.bookByGeography.international)} cr`, 'Profit in FY26 helped by exchange gains and the close of the Bangladesh project'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Ircon AR FY26; Q4FY26 call (25-May-2026); Q1FY27 presentation; PL Capital; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
