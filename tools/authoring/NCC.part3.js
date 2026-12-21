// NCC report, part 3: order book, divisions in numbers, competitive position.
const X = require('./NCC.ctx');
const { C, D, n0, n1, pc, rup, SA, SQ, QL, A26, A25, Q1, FY26, F, A, b, BL, LINES, YRS } = X;
const OB = C.orderBook, SRC = 'NCC investor presentations (Q4FY26, 15-May-2026; Q1FY27, 6-Aug-2026) and calls';
const cover = Q1.orderBook / FY26.consolidated.revenue, BK = Q1.bookByDivision, mixC = FY26.consolidated.executionMix;
const NAME = { buildings: 'Buildings', transport: 'Transportation', water: 'Water & environment', electrical: 'Electrical (T&D)', irrigation: 'Irrigation', mining: 'Mining' };
const L5 = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], ya = l => SA.find(a => a.fy === l);
const g = (k, y, prev) => pc((BL[y][k] / BL[prev][k] - 1) * 100);
const ALLY = ['FY26', ...YRS];

const orders = {
  id: 'orders', nav: 'Order book', kicker: 'Orders', title: `Order book ₹${n0(Q1.orderBook)} cr: ${n1(cover)} years of revenue, and not the constraint`,
  blocks: [
    { p: `NCC's consolidated order book was ₹${n0(Q1.orderBook)} cr at June 2026 (₹${n0(Q1.orderBookStandalone)} cr in the standalone company and ₹${n0(Q1.orderBookSubsidiaries)} cr in subsidiaries), against FY26 consolidated revenue of ₹${n0(FY26.consolidated.revenue)} cr. It won ₹${n0(OB.intake[0][1])} cr of orders in FY25 and ₹${n0(OB.intake[1][1])} cr in FY26, and ₹${n0(Q1.orderInflowToJuly)} cr in FY27 to the end of July; the aim for the year is ₹22,000-25,000 cr. The book has doubled since March 2022 while standalone revenue fell in FY26. Orders have not been NCC's problem. The pace at which clients release sites, certify bills and pay is.` },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB.history[0][1])} cr to ₹${n0(Q1.orderBook)} cr`, unit: 'Consolidated order book (₹ crore)', x: OB.history.map(r => r[0]), series: [{ name: 'Order book', values: OB.history.map(r => r[1]), fmt: 'num' }], labels: 'all', source: SRC },
      { type: 'column', title: 'Orders won by quarter: lumpy, ₹3,889 cr in Q1FY27', unit: 'Consolidated order inflow (₹ crore)', x: QL, series: [{ name: 'Order inflow', values: SQ.map(q => q.orders), fmt: 'num' }], labels: 'all', source: SRC },
    ] },
    { exhibit: { type: 'table', title: 'Order book by division, Jun-2026 (consolidated)', head: ['Division', '₹ crore', 'Share of book', 'Share of FY26 work done', 'Comment'], wide: [4], rows: [
      ['Buildings', n0(BK.buildings), `${Math.round(BK.buildings / Q1.orderBook * 100)}%`, `${mixC.buildings}%`, 'Hospitals, offices and housing for central and state agencies; converts to revenue fastest'],
      ['Transportation', n0(BK.transport), `${Math.round(BK.transport / Q1.orderBook * 100)}%`, `${mixC.transport}%`, 'Roads, metros, a Mumbai tunnel; the tunnel-boring machine starts work in H2FY27'],
      ['Electrical (T&D)', n0(BK.electrical), `${Math.round(BK.electrical / Q1.orderBook * 100)}%`, `${mixC.electrical}%`, `Includes the BharatNet balance of ₹${n0(Q1.bharatNet.balanceOrder)} cr at a fixed price (₹${n0(Q1.bharatNet.executedToDate)} cr done so far) and smart meters`],
      ['Mining', n0(BK.mining), `${Math.round(BK.mining / Q1.orderBook * 100)}%`, `${mixC.mining}%`, 'Long mine-developer contracts; most of the work done so far is Pachhwara, a 51% subsidiary'],
      ['Water & environment', n0(BK.water), `${Math.round(BK.water / Q1.orderBook * 100)}%`, `${mixC.water}%`, `Jal Jeevan Mission balance ₹${n0(Q1.jjm.orderBook)} cr; work was slowed in FY26 until states paid`],
      ['Irrigation', n0(BK.irrigation), `${Math.round(BK.irrigation / Q1.orderBook * 100)}%`, `${mixC.irrigation}%`, 'State canal and lift-irrigation schemes'],
      { hl: true, cells: ['**Total**', `**${n0(Q1.orderBook)}**`, '**100%**', '**100%**', rup(C.profile.clients.replace('Order book by client at Jun-2026: ', 'By client: '))] },
    ], source: 'NCC Q1FY27 presentation (6-Aug-2026) and Q4FY26 presentation (FY26 execution mix of ₹20,447 cr)' } },
    { callout: `**How we use the book.** ₹${n0(Q1.orderBookStandalone)} cr of standalone orders is ${n1(Q1.orderBookStandalone / FY26.revenue)} years of FY26 standalone revenue. A book that large would support 15-20% growth if clients paid on time; management guides only 8-10% for FY27 and gives no number for FY28. We forecast {{F.salesGrowth.0|pct}} in FY27E (the top of guidance, after +12% in Q1) and {{F.salesGrowth.1|pct}} / {{F.salesGrowth.2|pct}} after, as water work restarts and mining and tunnel contracts begin.` },
  ],
};

const segments = {
  id: 'segments', nav: 'Divisions in numbers', kicker: 'Divisions', title: 'Buildings carry four-tenths of revenue; water work was slowed in FY26; no division reports its margin',
  blocks: [
    { p: `NCC reports one statutory segment (construction) in its standalone accounts and publishes the division mix only for consolidated work done. The standalone split below is our estimate: the FY26 consolidated mix of ₹20,447 cr, less the Pachhwara coal mine (₹2,711 cr, taken out of mining), scaled to standalone revenue. Treat it as a guide to proportions. Margins by division are not disclosed.` },
    { exhibit: { type: 'table', title: 'Standalone revenue by division (₹ crore; GAM estimate for FY26, forecast after)', head: ['Division', ...ALLY, 'FY27E growth', 'FY28E growth', 'FY29E growth'], rows: [
      ...LINES.map(k => [NAME[k], ...ALLY.map(y => n0(BL[y][k])), g(k, 'FY27E', 'FY26'), g(k, 'FY28E', 'FY27E'), g(k, 'FY29E', 'FY28E')]),
      { hl: true, cells: ['**Revenue**', `**${n0(A.sales[b])}**`, ...F.sales.map(v => `**${n0(v)}**`), ...F.salesGrowth.map(v => `**${pc(v)}**`)] },
    ], source: 'NCC Q4FY26 presentation (consolidated execution mix); GAM estimates. The division rows sum to model revenue' } },
    { pair: [
      { type: 'stacked', title: 'Our revenue build: every division grows', unit: 'Standalone revenue (₹ crore); FY26 split estimated', x: ALLY, series: [['Buildings', ['buildings']], ['Transportation', ['transport']], ['Electrical (T&D)', ['electrical']], ['Water, irrigation, mining', ['water', 'irrigation', 'mining']]].map(([name, ks]) => ({ name, values: ALLY.map(y => ks.reduce((t, k) => t + BL[y][k], 0)), fmt: 'num' })), labels: 'none', source: 'GAM estimates' },
      { type: 'line', title: 'Quarterly EBITDA margin: 7.4% at the low, 9.0% in Q1FY27', unit: 'Standalone EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 6, max: 10, source: 'Screener.in (standalone quarters)' },
    ] },
    { exhibit: { type: 'table', title: 'Five years, standalone and consolidated (₹ crore)', head: ['', ...L5], rows: [
      ['Standalone revenue', ...L5.map(l => n0(ya(l).rev))], ['Standalone EBITDA margin', ...L5.map(l => n1(ya(l).opm) + '%')], ['Standalone net profit', ...L5.map(l => n0(ya(l).pat))],
      ['Consolidated revenue', ...L5.map(l => n0(ya(l).consolRev))], ['Consolidated net profit', ...L5.map(l => n0(ya(l).consolPat))], ['Order book, year end (consolidated)', ...L5.map(l => n0(ya(l).orderBookEnd))],
    ], source: 'Screener.in (standalone); NCC Q1FY27 presentation (five-year consolidated trend)' } },
    { exhibit: { type: 'table', title: 'What each division is doing', head: ['Division', 'Now', 'Our forecast (FY27-29E)'], wide: [1, 2], rows: [
      ['Buildings', `About ₹${n0(BL.FY26.buildings)} cr; ${mixC.buildings}% of FY26 consolidated work; order book ₹${n0(BK.buildings)} cr`, `₹${YRS.map(y => n0(BL[y].buildings)).join(' / ')} cr: 7-12% a year, in line with the book`],
      ['Transportation', `About ₹${n0(BL.FY26.transport)} cr; book ₹${n0(BK.transport)} cr is nearly five years of it`, `₹${YRS.map(y => n0(BL[y].transport)).join(' / ')} cr: faster from FY28E as the tunnel work starts`],
      ['Water & environment', `About ₹${n0(BL.FY26.water)} cr after NCC slowed Jal Jeevan Mission work; collections of ₹${n0(Q1.jjm.collectedQ1)} cr in Q1FY27 and ₹${n0(Q1.jjm.collectedJuly)} cr in July`, `₹${YRS.map(y => n0(BL[y].water)).join(' / ')} cr: a rebound in FY27E if payments continue, then slower as the ₹${n0(Q1.jjm.orderBook)} cr balance runs off`],
      ['Electrical (T&D)', `About ₹${n0(BL.FY26.electrical)} cr; BharatNet did ₹${n0(Q1.bharatNet.executedQ1)} cr in Q1FY27, slowed by the price and supply of optical-fibre cable`, `₹${YRS.map(y => n0(BL[y].electrical)).join(' / ')} cr: slow growth until BharatNet pricing is settled`],
      ['Irrigation', `About ₹${n0(BL.FY26.irrigation)} cr; book ₹${n0(BK.irrigation)} cr`, `₹${YRS.map(y => n0(BL[y].irrigation)).join(' / ')} cr`],
      ['Mining', `About ₹${n0(BL.FY26.mining)} cr in the standalone books; new mine-developer orders were 36% of FY26 inflows`, `₹${YRS.map(y => n0(BL[y].mining)).join(' / ')} cr: new contracts ramp up, from a small base`],
    ], source: `${SRC}; GAM estimates` } },
  ],
};

const net8 = A.labels.slice(-8).map((_, i) => { const j = b - 7 + i; return Math.round(A.pat[j] / A.sales[j] * 1000) / 10; });
const RS = ['NCC', ...X.CONS];
const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: qualified for almost everything, with no power over price or payment',
  blocks: [
    { p: `A contractor's advantages are its pre-qualifications (few firms may bid for a ₹3,000 cr hospital or a tunnel), its bank limits for guarantees, and a record of finishing. NCC has all three, and so do its larger rivals. None of them stops a rival from bidding lower, and none makes a state government pay on time. The test of a moat is margin and return on capital through the cycle. NCC's EBITDA margin has fallen from about 12% in FY19-21 to ${n1(A.ebitdaMargin[b])}% in FY26, and its return on equity was ${n1(A.roe[b])}% in FY26 and has been below 11% in every year since FY20.` },
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Source of advantage', 'Strength', 'Evidence', 'So what'], title: 'Moat test', source: 'NCC AR FY26; presentations; CARE Ratings (27-Aug-2026); Screener.in; GAM Research' },
    { pair: [
      { type: 'hbar', title: 'Return on equity, FY26: NCC lowest of the group', unit: 'ROE, FY26 (%); NCC standalone, peers consolidated', x: RS.map(X.shortName), series: [{ name: 'ROE', values: RS.map(s => s === 'NCC' ? Math.round(A.roe[b] * 10) / 10 : X.P[s]?.roe ?? null), fmt: 'pct' }], labels: 'all', highlight: 'NCC', source: 'Screener.in (FY26)' },
      { type: 'column', title: 'NCC: profit per ₹100 of revenue', unit: 'Standalone net profit margin (%)', x: A.labels.slice(-8), series: [{ name: 'Net margin', values: net8, fmt: 'pct' }], labels: 'all', source: 'Screener.in (standalone); GAM Research' },
    ] },
  ],
};

module.exports = { orders, segments, moat };
