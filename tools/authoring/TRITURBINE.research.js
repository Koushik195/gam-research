// Triveni Turbine report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, product and aftermarket chapters, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in TRITURBINE.ctx.js / ctx2.js. Live tokens ({{...}}).
const X = require('./TRITURBINE.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, medTpPost, fwdNow, trailPe, fwd, mv, Q1 } = X;
const P2 = require('./TRITURBINE.part2'), P3 = require('./TRITURBINE.part3'), P4 = require('./TRITURBINE.part4'), P5 = require('./TRITURBINE.part5'), P6 = require('./TRITURBINE.part6');
const peMult = MULT.base;

const cover = {
  headline: 'Triveni Turbine: a high-return niche leader whose growth has paused; a BUY by a whisker',
  lead: `Triveni Turbine makes industrial steam turbines up to 100 MW (one of the top two in the world in that range), API drive turbines for refineries, and earns a growing share from spares, service and refurbishment of other makers' machines. FY26 revenue was ₹${n0(A.sales[b])} cr (+${Math.round(A.salesGrowth[b])}%) at a ${n1(A.ebitdaMargin[b])}% EBITDA margin, ROE ${Math.round(A.roe[b])}%, no debt and ~₹970 cr of treasury. But orders were flat in FY26 and Q1FY27 profit fell 21% on a weak mix and a near-zero-margin NTPC order; the stock fell from ₹687 (Jun) to ₹${n0(price)} on 30-Sep. The street values it on **P/E on FY28E or Sep-28E EPS** (MOSL 40x, PL 38x); median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below both. Applying **${peMult}x** (Triveni's ${n1(OWN.med)}x forward-P/E median since Apr-2021, lifted ${sector5.toFixed(1)}% for the capital-goods peers' re-rating) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the upside is one point above the 15% BUY line; the stock re-rated in 2023-24 (forward P/E ~28x before, ${n1(OWNP.med)}x median since Apr-2023), so the window matters: post-break ₹${n0(altTp.postBreak)}, pre-break ₹${n0(altTp.preBreak)}. DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}; EV/EBITDA ₹${n0(mv('ev').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A niche leader that makes money', p: `Sub-100 MW industrial steam turbines for sugar, steel, cement, biomass, waste-to-energy and process plants; 6,000+ installations in 80+ countries. EBITDA margin has stayed at 19-22% for five years while revenue tripled, ROE 26-33% and no debt.` },
    { h: 'Growth has paused', p: `Order booking fell 1.6% in FY26 to ₹${n0(C.fy26.orderBooking)} cr; Q1FY27 intake +6% with domestic orders −35%. The order book (₹${n0(Q1.orderBook)} cr) is only +5% and covers one year of revenue. FY27 will be back-ended (management).` },
    { h: 'The mix is improving underneath', p: `Exports rose to 58% of FY26 revenue and 68% of Q1FY27 orders; the aftermarket order book doubled to ₹${n0(Q1.aftermarketBook)} cr (geothermal and utility refurbishment, gas-turbine overhaul). Both carry higher margins, and the low-margin NTPC CO2-storage order ends in Q3FY27.` },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS, against ~72x on FY26 earnings at the Oct-2024 peak (58x median through FY25) and ~28x in FY22-23. The rule gives ${peMult}x and {{dcf.tp|inr}}; it needs EPS to grow ~${Math.round(X.epsCagr)}% a year to FY29E. The DCF covers only ${Math.round(mv('dcf').value / price * 100)}% of the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): deferred export shipments, the gross margin after NTPC, the US subsidiary loss.',
    'H1FY27 enquiry-book update (management reports enquiries half-yearly): is the domestic pipeline recovering?',
    'First US product orders (combined-cycle and data-centre power), guided as possible within FY27.',
    'Commissioning of the NTPC CO2-based energy-storage project (end-Q2 or early-Q3FY27) and any follow-on orders.',
    'Freight rates and West Asia: the timing of deferred export dispatches.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.product);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: a pause in FY26-27, then +15-17% on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Products drove FY26; aftermarket fell 7%', unit: 'Revenue (₹ crore)', x: SAY.map(a => a.fy), series: [{ name: 'Product', values: SAY.map(a => Math.round(a.product)), fmt: 'num' }, { name: 'Aftermarket', values: SAY.map(a => Math.round(a.aftermarket)), fmt: 'num' }], labels: 'all', source: 'Annual reports FY23-FY26 (MD&A)' },
    ] },
    { pair: [
      { type: 'column', title: 'Orders: four years of growth, then flat in FY26', unit: '₹ crore', x: SAY.map(a => a.fy), series: [{ name: 'Order booking', values: SAY.map(a => Math.round(a.orders)), fmt: 'num' }, { name: 'Closing order book', values: SAY.map(a => Math.round(a.orderBookEnd)), fmt: 'num' }], labels: 'all', source: 'Q1FY27 and Q4FY26 presentations; annual reports' },
      { type: 'line', title: 'Exports: from 30% to 58% of revenue in four years', unit: 'Export share of revenue (%)', x: SAY.map(a => a.fy), series: [{ name: 'Exports', values: SAY.map(a => Math.round(a.exports / a.rev * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 0, max: 70, source: 'Annual reports FY23-FY26' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin by quarter: 12% in Q1FY27', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct0' }], labels: 'all', min: 0, max: 30, source: 'Screener.in' },
      { type: 'column', title: 'Aftermarket order book doubled in a year', unit: 'Aftermarket order book (₹ crore)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Aftermarket order book', values: [290, 539, 624], fmt: 'num' }], labels: 'all', source: 'PL Q1FY27 result update; Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street (Apr-Aug 2026)`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Apr-Aug 2026); median target ₹${n0(medTp)} (₹${n0(medTpPost)} for the two post-Q1 notes)` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.product, P3.aftermarket, P3.exports, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
