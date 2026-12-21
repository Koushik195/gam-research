// NCC report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./NCC.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, Q1, FY26, BL, LINES } = X;
const P = C.profile, B = FY26.balance, CON = FY26.consolidated;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['NCC', 'LT', 'KPIL', 'HGINFRA', 'AHLUCONT', 'PNCINFRA', 'KNRCON'];
const NAME = { buildings: 'Buildings', transport: 'Transportation', water: 'Water & environment', electrical: 'Electrical (T&D)', irrigation: 'Irrigation', mining: 'Mining' };
const WHAT = {
  buildings: 'Hospitals (AIIMS, medical colleges), offices, housing, airports terminals and institutional campuses for government agencies',
  transport: 'Highways, elevated corridors, metro viaducts and stations, tunnels (a Mumbai tunnel with its own boring machine), railway works',
  water: 'Rural drinking-water schemes (Jal Jeevan Mission, mostly Uttar Pradesh), water supply, sewerage and treatment plants',
  electrical: 'Distribution works, transmission lines, the BharatNet rural optical-fibre network, and the Bihar smart-meter project',
  irrigation: 'Canals, lift-irrigation schemes and dams for state governments',
  mining: 'Overburden removal and coal extraction contracts in NCC\'s own books (the Pachhwara mine sits in a 51% subsidiary)',
};
const fin = FY26.financeBreakup, nonDebt = fin.mobilisationAdvance + fin.lcAndOthers + fin.bgCommission + fin.lcCommission + fin.bankCharges;

const business = {
  id: 'business', nav: 'What NCC does', kicker: 'The business', title: 'A government contractor in six lines of work; the client decides when it gets paid',
  blocks: [
    { p: `NCC, ${rup(P.founded.charAt(0).toLowerCase() + P.founded.slice(1).split(';')[0])}, is an engineering, procurement and construction (EPC) contractor. A government department or agency awards a contract to the lowest qualified bidder; NCC designs the work, buys steel, cement, pipes and cable, and builds it over two to four years, much of it through sub-contractors (sub-contract cost was ₹${n0(FY26.subContract)} cr and materials ₹${n0(FY26.materials)} cr of FY26 revenue of ₹${n0(FY26.revenue)} cr). Almost all its clients are public: ${rup(P.clients.replace('Order book by client at Jun-2026: ', ''))}. That gives NCC a long, safe list of work and very little say over when bills are certified and paid.` },
    { p: `**This report uses standalone accounts.** Management guides on them and the brokers we read forecast and value them. The standalone company is the contractor. The consolidated accounts add three things: a 51% coal-mining subsidiary (Pachhwara), an 80% real-estate company (NCC Urban) and two smart-meter project companies. In FY26 consolidated revenue was ₹${n0(CON.revenue)} cr and EPS ₹${CON.eps.toFixed(2)}, against ₹${n0(FY26.revenue)} cr and ₹${FY26.eps.toFixed(2)} standalone. Order inflow and the order book are published consolidated only; we say so wherever we use them.` },
    { exhibit: { type: 'table', title: 'Six divisions, FY26 standalone revenue (₹ crore; split is our estimate)', head: ['Division', 'FY26 revenue', 'Share', 'Order book, Jun-26', 'What it builds'], wide: [4], rows: [
      ...LINES.map(k => [NAME[k], n0(BL.FY26[k]), `${Math.round(BL.FY26[k] / A.sales[b] * 100)}%`, n0(Q1.bookByDivision[k]), WHAT[k]]),
      { hl: true, cells: ['**Total**', `**${n0(A.sales[b])}**`, '**100%**', `**${n0(Q1.orderBook)}**`, 'Order book is consolidated: mining includes the Pachhwara contract. NCC counts railways as a seventh division inside transportation' ] },
    ], source: 'NCC Q4FY26 and Q1FY27 presentations (consolidated execution mix and order book); GAM estimate of the standalone split (consolidated mix less Pachhwara)' } },
    { exhibit: { type: 'table', title: 'How a contractor makes (or loses) money', head: ['Step', 'What happens', 'Where NCC stands'], wide: [1, 2], rows: [
      ['Win the order', 'Lowest qualified bidder wins; the price is fixed, with escalation clauses for materials in most contracts', `Inflows ₹${n0(CON.orderInflow)} cr in FY26; book ₹${n0(Q1.orderBook)} cr; ${rup(P.escalation.charAt(0).toLowerCase() + P.escalation.slice(1))}`],
      ['Take an advance', 'Clients lend a mobilisation advance against a bank guarantee, often at interest', `Advances ₹${n0(Q1.mobilisationAdvance)} cr at Jun-2026; ${Q1.mobilisationInterestBearingPct}% bear interest at about ${Q1.mobilisationRate}%`],
      ['Build and bill', 'Work done is revenue at once; it becomes a bill only when the client certifies a milestone', `Unbilled revenue ₹${n0(Q1.unbilled)} cr, ${Q1.unbilledPctRevenue}% of annual revenue`],
      ['Get paid', 'Clients pay certified bills late and hold back retention money until completion', `Receivables ₹${n0(Q1.tradeReceivables)} cr (${Q1.recvDays} days); retention ₹${n0(Q1.retention)} cr`],
      ['Fund the gap', 'Suppliers, bank loans and guarantees bridge it, at a cost', `Trade payables ₹${n0(Q1.tradePayables)} cr; gross debt ₹${n0(Q1.grossDebt)} cr; finance costs ₹${n0(FY26.financeCosts)} cr in FY26 against net profit of ₹${n0(FY26.pat)} cr`],
    ], source: 'NCC AR FY26; Q1FY27 presentation (6-Aug-2026) and call (7-Aug-2026); GAM Research' } },
    { callout: `**Finance costs are mostly not interest on loans.** Of FY26's ₹${n0(FY26.financeCosts)} cr, only ₹${n0(fin.termLoans + fin.wcLoans)} cr was interest on term and working-capital loans. The other ₹${n0(nonDebt)} cr (${n1(nonDebt / FY26.revenue * 100)}% of revenue) was interest on client advances (₹${n0(fin.mobilisationAdvance)} cr), bank-guarantee and letter-of-credit commission (₹${n0(fin.bgCommission + fin.lcCommission)} cr), letter-of-credit and other interest (₹${n0(fin.lcAndOthers)} cr) and bank charges (₹${n0(fin.bankCharges)} cr). These move with the volume of work, not with debt, which is how we forecast them.` },
    { exhibit: { type: 'table', title: 'Group, shares and rating', head: ['', 'Detail'], wide: [1], rows: [
      ['Subsidiaries', rup(P.subsidiaries)], ['Shares', rup(P.shares)], ['Credit rating', rup(P.rating)],
      ['Capital employed', `Net worth ₹${n0(B.netWorth)} cr; total assets ₹${n0(B.totalAssets)} cr; investments in subsidiaries ₹${n0(B.investments)} cr and loans to them ₹${n0(B.loansGroup)} cr at Mar-2026`],
    ], source: 'NCC AR FY26 (27-Jul-2026); CARE Ratings (27-Aug-2026); Q1FY27 presentation' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Forty-eight years of building; one clean-up of side businesses, and now new ones',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.corporateActions.map(r => r.map(rup)),
      ['FY22-25', 'Order book and revenue double on government capital spending', 'Revenue ₹9,930 cr (FY22) to ₹19,206 cr (FY25); EPS ₹8.04 to ₹12.10; margin 10.0% to 9.1%'],
      ['Aug-2024 to Sep-2026', 'Stock falls from its all-time high of ₹344 as growth slows, then reverses', '₹128.88 on 30-Sep-2026: −63% from the high, −39% in a year'],
    ], source: 'NCC AR FY26; NCC presentations; Screener.in (standalone)' } },
    { callout: '**Corporate actions and per-share data:** the share count has been 62.78 crore since FY23, and there has been no bonus, split, buyback or share issue inside our valuation window after that year, so EPS and P/E history need no adjustment beyond Screener\'s. The lesson of the FY16-20 clean-up is relevant today: NCC then sold power and road assets that had tied up capital, and since FY24 it has again put equity into capital-heavy projects (smart meters, a tunnel-boring machine, mining equipment).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Plenty of public work to bid for; the price is set by the keenest bidder and the cash by the client',
  blocks: [
    { p: `India's central and state governments keep tendering: NCC counts a bid pipeline of about ₹2.5 lakh cr across its divisions. Winning the work is not the hard part for a contractor of NCC's size and credit rating. The two hard parts are price and payment. Tenders go to the lowest qualified bidder, and NCC competes with Larsen & Toubro, Afcons, Kalpataru Projects, KEC, Tata Projects and dozens of regional firms, so the margin is whatever the keenest bidder leaves. And the client is the state: when a programme runs short of funds, as the Jal Jeevan Mission did in 2025, contractors either stop work or finance the government. NCC did some of each.` },
    { exhibit: { type: 'table', title: 'Forces acting on NCC\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for NCC'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: NCC grew again, in the middle of the group', unit: 'Revenue growth, Jun-2026 quarter, year on year (%); NCC standalone, others consolidated', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'NCC', source: 'Screener.in' },
      { type: 'hbar', title: 'FY26 EBITDA margin: NCC at the low end', unit: 'EBITDA margin, FY26 (%); NCC standalone 8.3%; road builders include toll and annuity assets', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => s === 'NCC' ? A.ebitdaMargin[b] : X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'NCC', source: 'Screener.in (FY26)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: NCC wins the orders; turning them into paid revenue is the weak link',
  blocks: [
    { verdicts: [
      ['Government building programmes (hospitals, offices, housing)', 'Yes', `Buildings are the largest division: about ₹${n0(BL.FY26.buildings)} cr of FY26 revenue and ₹${n0(Q1.bookByDivision.buildings)} cr of orders`, 'The steadiest division; clients are central and state agencies that pay more regularly'],
      ['Roads, metros and tunnels', 'Partly', `Order book ₹${n0(Q1.bookByDivision.transport)} cr, including a Mumbai tunnel; the boring machine starts in H2FY27`, 'Large, slow projects that need NCC\'s own equipment (about ₹320 cr of work in progress for the machine)'],
      ['Rural drinking water (Jal Jeevan Mission)', 'Won, then stalled', `₹1,730 cr executed in Uttar Pradesh in FY26; ₹${n0(Q1.jjm.totalReceivableAndUnbilled)} cr still owed or unbilled at Jun-2026`, 'The single cause of FY26\'s fall in revenue; ₹' + n0(Q1.jjm.orderBook) + ' cr left to finish'],
      ['Power distribution and rural broadband', 'Yes, with a price risk', `Electrical order book ₹${n0(Q1.bookByDivision.electrical)} cr; BharatNet balance ₹${n0(Q1.bharatNet.balanceOrder)} cr at a fixed price`, 'Optical-fibre cable prices have risen; the margin on BharatNet is in doubt'],
      ['Coal-mine outsourcing', 'Yes, mostly outside standalone', `Mining order book ₹${n0(Q1.bookByDivision.mining)} cr; 36% of FY26 inflows`, 'Long contracts, more capex; Pachhwara\'s profit is in the subsidiary'],
      ['Smart meters', 'Yes, outside standalone', 'Two Maharashtra concessions; ₹460 cr of equity and ₹1,461 cr of project debt by Jun-2026', 'Annuity income from FY27/28; adds debt to the consolidated balance sheet first'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'NCC presentations and calls (Q4FY26, Q1FY27); AR FY26; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
