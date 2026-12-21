// Engineers India report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./ENGINERSIN.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, Q1, FY26, P: PX, shortName, price } = X;
const PR = C.profile, SEG = FY26.segments, OR = FY26.orders, PJ = C.projects, GEO = SEG.geography;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['ENGINERSIN', 'RITES', 'NBCC', 'LT', 'THERMAX', 'KPIL', 'CGPOWER'];
const lc = s => s.charAt(0).toLowerCase() + s.slice(1);
const m = (p, r) => `${n1(p / r * 100)}%`;

const business = {
  id: 'business', nav: 'What EIL does', kicker: 'The business', title: 'A government-owned engineering firm: fees for designing process plants, plus some turnkey building',
  blocks: [
    { p: `Engineers India was set up in 1965 by the Government of India with Bechtel; the government bought Bechtel out in 1967. It listed in 1997 and became a Navratna company in 2014; its ministry is Petroleum and Natural Gas. It ${rup(lc(PR.what))} It had ${n0(PR.employees)} employees at March 2026, ${n0(PR.employeesQualified)} of them engineers and other professionals, for ₹${n0(A.sales[b])} cr of consolidated revenue.` },
    { p: `**Two segments, very different economics.** In **consultancy and engineering** EIL is paid for engineers' time: feasibility studies, process design, detailed engineering, and project management or EPCM (engineering, procurement and construction management) on a client's project; the client buys the equipment and hires the builders. In **turnkey (LSTK, lump-sum turnkey)** EIL contracts to deliver a working unit at a fixed price, buys the equipment, hires subcontractors and carries the cost and delay risk. Turnkey revenue includes all that cost, so it is large and thin.` },
    { exhibit: { type: 'table', title: 'Revenue and profit by segment (₹ crore, consolidated)', head: ['Segment', 'FY25 revenue', 'FY26 revenue', 'FY25 segment profit', 'FY26 segment profit', 'FY26 margin', 'What it is'], wide: [6], rows: [
      ['Consultancy and engineering', n0(SEG.consultancyRevPrev), n0(SEG.consultancyRev), n0(SEG.consultancyProfitPrev), n0(SEG.consultancyProfit), m(SEG.consultancyProfit, SEG.consultancyRev), 'Fees for studies, design, engineering and project management; FY25 profit includes ₹112 cr of change-order claims'],
      ['Turnkey projects', n0(SEG.turnkeyRevPrev), n0(SEG.turnkeyRev), n0(SEG.turnkeyProfitPrev), n0(SEG.turnkeyProfit), m(SEG.turnkeyProfit, SEG.turnkeyRev), `Fixed-price plants; FY26 includes the ₹${n0(FY26.lumpy.turnkeyPriceAdjProfit)} cr price adjustment (${m(SEG.turnkeyProfit - FY26.lumpy.turnkeyPriceAdjProfit, SEG.turnkeyRev - FY26.lumpy.turnkeyPriceAdjRevenue)} without it)`],
      { hl: true, cells: ['**Total**', `**${n0(FY26.revenuePrev)}**`, `**${n0(FY26.revenue)}**`, `**${n0(SEG.consultancyProfitPrev + SEG.turnkeyProfitPrev)}**`, `**${n0(SEG.consultancyProfit + SEG.turnkeyProfit)}**`, '', `Less unallocated costs of ₹${n0(SEG.unallocable)} cr; plus other income and the joint-venture share`] },
    ], source: 'AR FY26 note 47 (consolidated segment information); GAM Research' } },
    { exhibit: { type: 'table', title: 'Where the consultancy fees came from in FY26 (parent company, ₹ crore)', head: ['Country', 'FY26', 'Share'], rows: [
      ...['India', 'UAE', 'Nigeria', 'Mongolia', 'Guyana', 'Kuwait', 'Algeria', 'Bahrain'].map(k => [k, n0(GEO[k]), `${n1(GEO[k] / GEO.total * 100)}%`]),
      { hl: true, cells: ['**Total**', `**${n0(GEO.total)}**`, '**100%**'] },
    ], source: 'AR FY26 (standalone segment note, revenue by geography)' } },
    { exhibit: { type: 'table', title: 'Company facts', head: ['', 'Detail'], wide: [1], rows: [
      ['Shares', rup(PR.shares)], ['Group', rup(PR.subsidiaries)], ['Status', `${rup(PR.status)}; performance rating ${rup(PR.mouRating)}`], ['Credit rating', rup(PR.credit)],
      ['Customers', `Three consultancy customers each above 10% of revenue: ₹${n0(SEG.topThreeConsultancyCustomers)} cr together; two turnkey customers: ₹${n0(SEG.topTwoTurnkeyCustomers)} cr`],
    ], source: 'AR FY26; CARE Ratings (4-Sep-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty years of refinery work; two buybacks, two stakes and a re-rating',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'Event', 'Source'], wide: [1], rows: [
      ...C.corporateActions.map(r => r.map(rup).map((c, i) => i === 2 ? c.replace('ar26', 'AR FY26').replace('ar22', 'AR FY22').replace('q1ppt', 'Q1FY27 presentation').replace('q4call', 'Q4FY26 call') : c)),
      ['Jul-2023 to Sep-2026', `Stock re-rates with other public-sector companies: ₹115 (end-June 2023) to ₹288 (July 2024), ₹150 (February 2025) and ₹${price} (30-Sep-2026)`, 'Screener.in weekly closes; NSE close'],
    ], source: 'AR FY22, FY26; company presentations and calls; Screener.in' } },
    { callout: `**Corporate actions and per-share data.** Equity capital was ${rup(C.history.equityCapital)}. Screener's EPS history is restated for the 2017 bonus and, correctly, not for the buybacks; the February 2021 buyback (${rup(C.history.buyback2021)}) is why the share count is 56.2 crore. No issue of new shares since. Our only adjustment to Screener's data is to realign its annual tax-rate and payout rows, which sit one column late for this company. Two past charges distort the history: ${rup(C.history.pfTrust)}, and ${rup(C.history.rfclLoss)}.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Hydrocarbon capex: India keeps building refineries; the Middle East has paused; Africa is new',
  blocks: [
    { p: `EIL's market is the engineering of process plants, overwhelmingly for oil, gas and fertiliser companies that are themselves government-owned. Demand comes in waves: a refinery expansion is studied for years, approved, engineered over two to four years and built over three to five. India's last wave (Panipat, Barauni, Numaligarh, HPCL's Rajasthan refinery, Visakh) is finishing; the next (BPCL Andhra, IOCL Paradip phase 2, ONGC petrochemicals) is at feasibility or awaiting investment decisions. Overseas, EIL has built a base in Abu Dhabi and won its largest order ever in Nigeria.` },
    { exhibit: { type: 'table', title: 'Forces acting on EIL\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for EIL'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: EIL and peers', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Engineers India', source: 'Screener.in (consolidated)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: EIL sits between fee and build businesses', unit: 'EBITDA margin before other income, FY26 (%)', x: PG.map(shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'ENGINERSIN' ? Math.round(A.ebitdaMargin[b] * 10) / 10 : PX[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Engineers India', source: 'Screener.in (FY26). EIL\'s FY26 includes the turnkey one-off; NBCC books project cost as revenue' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: EIL wins the studies; the large awards depend on clients\' investment decisions',
  blocks: [
    { verdicts: [
      ['Indian refinery and petrochemical expansion', 'Partly', `Domestic consultancy order book ₹${n0(Q1.orderBookConsultancyDomestic)} cr at June 2026 (₹${n0(OR.securedConsultancyDomestic)} cr secured in FY26)`, 'The big next projects are still studies; execution tenders from late FY27 at the earliest'],
      ['Middle East hydrocarbon capex', 'Paused', '10-15% of the order book; new megaprojects on hold (Q1FY27 call); Aramco agreement signed, no large enquiry yet', 'A risk to FY27-28 inflow; existing work continues'],
      ['Africa (Dangote refinery and fertiliser, Nigeria)', 'Yes', rup(PJ.dangote), 'Drives the overseas consultancy book to ₹6,452 cr; revenue builds over four years'],
      ['Government infrastructure spending', 'Yes, small', 'Data centres, campuses and convention centres as PMC; management puts infrastructure at about 45% of current business', 'Lower-margin, diversifying work'],
      ['Turnkey refinery units in India', 'Slowing', `Turnkey order book ₹${n0(Q1.orderBookTurnkey)} cr (₹${n0(X.yr("FY25").obTurn)} cr at March 2025); Q1FY27 turnkey revenue −33%; ~₹1,500 cr of new turnkey wins since June`, 'Revenue gap in FY27; less risk if consultancy fills it'],
      ['Energy transition (coal gasification, biofuels, green hydrogen, nuclear)', 'Early', 'Studies and small orders; a 5-tonne-a-day biogas plant of its own (₹68 cr)', 'Optionality, not yet in our numbers'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; Q4FY26 and Q1FY27 calls and presentations; ICICI Direct (18-Aug-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
