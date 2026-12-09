// Thermax report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in THERMAX.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./THERMAX.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNW, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, medTpPost, fwdNow, trailPe, fwd, mv, A26, Q1, GREEN } = X;
const P2 = require('./THERMAX.part2'), P3 = require('./THERMAX.part3'), P4 = require('./THERMAX.part4'), P5 = require('./THERMAX.part5'), P6 = require('./THERMAX.part6');
const peMult = MULT.base;

const cover = {
  headline: 'Thermax: the legacy mess is nearly cleared and the re-rating has unwound; a narrow BUY',
  lead: `Thermax makes industrial boilers, heaters, absorption chillers, pollution-control and water systems, builds large boilers and captive power plants (TBWES), sells resins and water chemicals, and runs green utilities on customers' sites (TOESL, FEPL). Revenue was ₹${n0(A.sales[b])} cr in FY26 at a 9.6% EBITDA margin, its best in a decade, and the order book reached ₹${n0(Q1.orderBook)} cr in Jun-2026 (+23%). Then Q1FY27 profit fell 86% to ₹${n0(Q1.pat)} cr on a ₹91 cr overrun on a legacy government project, and the stock fell from ₹4,306 to ₹${n0(price)} by 30-Sep. The street values Thermax on **P/E on FY28E or Sep-28E EPS** (ICICI Securities 55x; MOSL and PL 40x on the core); median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, below MOSL and ICICI Securities. Applying **${peMult}x** (Thermax's ${n1(OWN.med)}x forward-P/E median since Apr-2021, cut ${Math.abs(sector5).toFixed(1)}% for the capital-goods peers' de-rating) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the upside is barely above the 15% BUY line (on every weekly close instead of the house grid the median is ${n1(OWNW.med)}x and the target ₹${n0(altTp.allWeekly)}, a HOLD); our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) covers only half the price. EV/EBITDA cross-check ₹${n0(mv('ev').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The legacy losses end in FY27', p: `Government EPC (NRL, FGD) and Bio-CNG performance guarantees cost Thermax money in FY25-Q1FY27; the remaining government book is ₹300-400 cr (<5% of orders), NRL is 74% invoiced and the last FGD plant is handed over in Q4FY27 (Q1FY27 call). New orders since FY24 were taken with engineering done before bidding.` },
    { h: 'Orders are good and getting better', p: `Order book ₹${n0(Q1.orderBook)} cr (Jun-2026, +23%), including a ~₹1,600 cr ultra-supercritical boiler (Mar-2026), a ₹400 cr+ US data-centre boiler-parts order and US data-centre cooling wins. Industrial Products grew 12% in FY26 and 11% in Q1FY27; Chemicals +33% in Q1.` },
    { h: 'Green Solutions is the capital sink', p: `₹${n0(C.green.segAssets)} cr of segment assets, ₹1,643 cr of project term loans, and a segment that broke even in FY26 and lost ₹17 cr in Q1FY27. TOESL (₹575 cr revenue, profitable) is good; FEPL is not, and management wants a partner to take a majority in FY27.` },
    { h: 'Valuation: back to its pre-boom multiple', p: `At ₹${n0(price)} Thermax trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS, against a forward P/E of 74x in FY25 and 38-40x in FY22-23. The rule gives ${peMult}x and {{dcf.tp|inr}}: upside of {{dcf.upside|chg}}, but only if the EBITDA margin climbs above FY26's 9.6%, already its best in a decade.` },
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
    'Q2FY27 results (due by mid-November 2026): the ₹300 cr of Q1 shipments, Industrial Products margin after the steel spike, any further legacy charge.',
    'Bio-CNG performance tests (two projects in Aug-Sep 2026) and the expected Bio-CNG price revision.',
    'FEPL partner: stake, valuation and whether FEPL and its debt leave the consolidated accounts.',
    'Order wins: a second supercritical boiler, Africa and Middle East projects, two US data-centre cooling orders guided for Q3-Q4FY27, a first green-hydrogen order.',
    'Steel, freight and styrene prices; the US tariff on chemicals exports.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.ipRev);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: slow FY26, +13-16% a year FY27-29E on our numbers', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Products grew every year; Infra fell in FY26', unit: 'Segment revenue (₹ crore)', x: SAY.map(a => a.fy), series: [{ name: 'Industrial Products', values: SAY.map(a => Math.round(a.ipRev)), fmt: 'num' }, { name: 'Industrial Infra', values: SAY.map(a => Math.round(a.infraRev)), fmt: 'num' }, { name: 'Green Solutions', values: SAY.map(a => Math.round(a.greenRev)), fmt: 'num' }, { name: 'Chemicals', values: SAY.map(a => Math.round(a.chemRev)), fmt: 'num' }], labels: 'none', source: 'Annual reports FY24-FY26, segment notes' },
    ] },
    { pair: [
      { type: 'line', title: 'Segment margins: Products steady, Infra volatile, Green near zero', unit: 'Segment result / revenue (%)', x: SAY.map(a => a.fy), series: [{ name: 'Industrial Products', values: SAY.map(a => a.ipMargin), fmt: 'pct' }, { name: 'Industrial Infra', values: SAY.map(a => a.infraMargin), fmt: 'pct' }, { name: 'Green Solutions (PBT)', values: SAY.map(a => a.greenMargin), fmt: 'pct' }, { name: 'Chemicals', values: SAY.map(a => a.chemMargin), fmt: 'pct', color: '#8a6bb8' }], labels: 'none', min: -5, max: 20, source: 'Annual reports, segment notes' },
      { type: 'column', title: 'Industrial Infra result by quarter: three losses in nine quarters', unit: 'Segment PBIT (₹ crore)', x: QL, series: [{ name: 'Industrial Infra', values: SQ.map(q => q.infraRes), fmt: 'num' }], labels: 'all', source: 'Quarterly presentations (Q1FY27 on the new basis)' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book up 31% in fifteen months', unit: 'Order book (₹ crore)', x: ['Mar-25', 'Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Order book', values: [10693, 11376, 13604, 14045], fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 presentations' },
      { type: 'line', title: 'EBITDA margin by quarter: 3% in Q1FY27', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); reported EPS, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street (May-Aug 2026)`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Aug 2026); median target ₹${n0(medTp)} (₹${n0(medTpPost)} post-Q1)` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.products, P3.infra, P3.green, P3.chem, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
