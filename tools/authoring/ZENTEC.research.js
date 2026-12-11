// Zen Technologies report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, orders, products & options, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation,
// verdict, glossary, statement notes). Shared inputs in ZENTEC.ctx.js / ctx2.js. Forecast and valuation figures are live tokens.
const X = require('./ZENTEC.ctx');
const { C, F, V, A, n0, n1, pc, pc1, SA, SQ, QL, b, price, OWN, OWN21, MULT, altTp, epsSep, sectorB, rating, latest, medTp, fwdNow, fwd, mv, stMult, stEps28, trailPe, BREAK, Q1, FY26, G, sd } = X;
const P2 = require('./ZENTEC.part2'), P3 = require('./ZENTEC.part3'), P4 = require('./ZENTEC.part4'), P5 = require('./ZENTEC.part5'), P6 = require('./ZENTEC.part6');
const peMult = MULT.base;
const ob = SA.filter(a => a.orderBookEnd);

const cover = {
  headline: 'India\'s training-simulator and counter-drone leader: earnings have rebuilt from near zero, and the order book is refilling',
  lead: `Zen Technologies (Hyderabad) makes combat-training simulators and counter-drone systems for the Indian forces and police, and is adding drones, propulsion, robotics and naval simulation through acquisitions. Earnings broke out from near zero (EPS ₹0.25 in FY22) to ₹31 in FY25, then fell 31% in FY26 when a year of almost no orders (₹221 cr in FY25) emptied the pipeline. Orders came back: ₹1,175 cr in FY26 and ₹177.5 cr more in July 2026, for a book of ~₹1,400 cr. Q1FY27 was weak (revenue ₹${n0(Q1.revenue)} cr, margin 27%) but management expects Q2-Q3 deliveries. The street values it on **P/E (30-40x FY28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, ~${Math.round((1 - F.eps[1] / stEps28) * 100)}% below the street's implied FY28E, because we do not model management's ₹4,000 cr two-year revenue target. Applying **${peMult}x** (its ${n1(OWN.med)}x forward-P/E median since the Apr-2023 earnings break, ${pc1(sectorB)} for the defence sector's move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(Math.round(mv('ev').value / 5) * 5)}; DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)} (far lower: cash conversion is the weak spot). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in two growing niches', p: `About 30 years of Indian-designed simulators (tank, infantry, artillery, naval via ARI, air from FY27) and a counter-drone system used in Operation Sindoor, with ~73% gross margins and ${Math.round(Math.min(A.ebitdaMargin[ix('FY24')], A.ebitdaMargin[ix('FY25')]))}-${Math.round(Math.max(A.ebitdaMargin[ix('FY24')], A.ebitdaMargin[ix('FY25')]))}% EBITDA margins in FY24-25. Debt-free with ~₹${n0(FY26.cashAndBank)} cr of cash and deposits.` },
    { h: 'The order drought is over; the book is ~2x FY26 revenue', p: `Orders fell to ₹221 cr in FY25 and revenue fell 29% in FY26. FY26 inflows recovered to ₹${n0(FY26.ordersWon)} cr (₹${n0(FY26.ordersWonQ4)} cr in Q4 alone); the book was ₹${n0(Q1.orderBookEnd)} cr at Jun-26 plus a ₹${Q1.julyOrder} cr July order. Management targets ~₹2,500 cr at Mar-27 and cites ₹700-800 cr of simulator and "a couple of thousand crores" of counter-drone opportunities.` },
    { h: 'But guidance has run far ahead of delivery', p: 'Management\'s ₹4,000 cr of FY27-28 revenue would need ~₹3,000 cr in FY28, 4.4x FY26. We model ₹{{F.sales.0|num}} cr and ₹{{F.sales.1|num}} cr. Revenue is concentrated (three customers 57% of FY26) and quarters swing; Q1FY27 missed brokers\' estimates by ~20-45%; operating cash lagged profit badly in FY24-25.' },
    { h: `Valuation: ${n1(price / epsSep.base)}x Sep-28E on our below-street EPS`, p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing (depressed) and ${n1(fwdNow)}x our FY28E EPS. Since the 2023 break its forward P/E has had a ${n1(OWN.med)}x median; the defence sector trades ${pc1(sectorB)} vs its own median over that window, so the house rule gives ${peMult}x. The since-2021 window gives a similar ${X.ALT.since21}x. Our target needs our EPS, not management's: the street's ${stMult}x on its higher EPS gives ~₹${n0(Math.round(stMult * stEps28 / 5) * 5)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the Q2-Q3 delivery ramp management promised, and whether the margin returns toward the mid-30s.',
    `Simulator orders of ₹700-800 cr "incoming" (one "very soon", one "a couple of months") after the ₹${Q1.julyOrder} cr tank-gunnery order of July 2026.`,
    'Counter-drone tenders under fast-track procurement (management: "at least a couple of thousand crores"); first hard-kill and interceptor-drone (HyperStrike) orders.',
    'Acquisitions funded from ~₹1,200 cr of cash (management "looking to acquire more companies"); first export or US sub-contract orders.',
    'Air Force simulators (C295 simulator R&D done) and OEM partnerships.',
  ],
};
function ix(l) { return A.labels.indexOf(l); }

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Boom, bust and (we expect) recovery in revenue', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Orders: ₹221 cr in FY25, ₹1,175 cr in FY26', unit: 'New orders by quarter (₹ crore)', x: SQ.filter(q => q.orders != null).map(q => q.q), series: [{ name: 'New orders', values: SQ.filter(q => q.orders != null).map(q => Math.round(q.orders)), fmt: 'num' }], labels: 'all', source: 'Zen quarterly investor presentations' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: high at volume, 27-28% in a thin quarter', unit: 'EBITDA margin by quarter (%, Screener)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 50, source: 'Screener.in' },
      { type: 'column', title: 'Order book: refilled to ~₹1,240-1,340 cr', unit: 'Order book at period end (₹ crore)', x: SQ.filter(q => q.orderBookEnd).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBookEnd).map(q => Math.round(q.orderBookEnd)), fmt: 'num' }], labels: 'all', source: 'Zen quarterly investor presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'Cash from operations lagged profit until FY26', unit: '₹ crore', x: A.labels.slice(-5), series: [{ name: 'Net profit', values: A.pat.slice(-5), fmt: 'num' }, { name: 'Cash from operations', values: A.cfo.slice(-5), fmt: 'num' }], labels: 'none', source: 'Screener.in' },
      { type: 'column', title: 'EPS: near zero to ₹31 and back to ₹21; GAM ₹{{F.eps.2|n1}} by FY29E', unit: 'EPS (₹)', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since the Apr-2023 break: median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.filter(x => x[0] >= BREAK).map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.filter(x => x[0] >= BREAK).map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2023: ${n1(OWN.med)}x` }], source: 'Screener.in prices (house grid, every 5th week); actual EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Jul 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker.replace(/ \(.*\)/, '').replace(' Institutional Equities', '').replace(' Stock Broking', '')), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Jul 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.products, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
