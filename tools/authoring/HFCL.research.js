// HFCL report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, order book and defence, moat, Q1FY27 and guidance, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in HFCL.ctx.js; forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HFCL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SA, SQ, QL, n0, n1, n2, pc1, price, mv, OWN, OWNB, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, DCFALT } = X;
const P2 = require('./HFCL.part2'), P3 = require('./HFCL.part3'), P4 = require('./HFCL.part4'), P5 = require('./HFCL.part5'), P6 = require('./HFCL.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'An optical-fibre boom company priced for the boom; the house rule still finds upside',
  lead: `HFCL makes optical fibre, fibre cable, data-centre connectivity, telecom equipment and defence electronics, and runs telecom EPC projects. After eight flat years (₹4,000-5,000 cr of revenue) it caught the AI data-centre fibre up-cycle: exports went from 12% of revenue in FY25 to 55% in Q1FY27, a US$1.1 bn hyperscaler contract lifted the order book to ₹26,665 cr, and Q1FY27 revenue more than doubled (₹1,915 cr) at a 21.6% operating margin. Management now targets 40%+ growth in FY27. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E on 160.56 cr fully diluted shares (incl. 7.5 cr promoter warrants), fading the telecom-products margin from ~33% to 28%. The house rule (own forward P/E median since April 2021, ${n1(OWN.med)}x, moved by the ${pc1(sector)} five-year move of the widened telecom-equipment and cables peers) gives **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}: a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). Rating: **${rating}**. ${ruleText} Two flags: the stock re-rated and its earnings broke upward in 2026 (since April the same method gives ~₹${n0(tpAt(ALT.postBreak))}), and our DCF says the cash flows do not support today's price, let alone the target.`,
  arguments: [
    { h: 'A real export franchise, at the right moment', p: 'HFCL can make 6,912-fibre and ribbon (IBR) cable that US hyperscalers buy, outside China (US duty on Chinese fibre ~35%). Exports were ₹497 cr in FY25, ₹2,047 cr in FY26 and ₹1,063 cr in Q1FY27 alone; the order book is ₹26,665 cr (5.4x FY26 revenue), ~₹16,000 cr of it optical fibre cable on contracts of up to five years. Fibre capacity rises 21% and cable 25% by Dec-2026; data-centre connectivity capacity rises 5x.' },
    { h: 'Peak-cycle margins in a cyclical commodity', p: `The telecom-products segment earned 31% (FY26) and ~33% (Q1FY27) against 10-18% in FY23-25. Fibre prices have collapsed twice in eight years; Prysmian, Corning and Chinese makers are adding capacity and HFCL buys its preform until its own plant arrives in 2029. We model segment margins of 32% / 30% / 28% and group operating margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}; the bear case (a price reset) cuts Sep-28E EPS to ₹${n2(epsSep.bear)}.` },
    { h: 'Cash, minorities and governance dilute the story', p: 'Operating cash flow was −₹378 cr in FY26 on record profit (receivables ₹2,212 cr, vendor advances ₹791 cr, unbilled revenue ₹604 cr). Promoters sold shares in 2025, took 7.5 cr warrants at ₹74 in March-2026 just before the stock tripled, and the defence business is moving into a 51%-owned subsidiary in which the MD\'s son takes 6.5%. Minorities (HTL 26%, HASPL 49%) take a rising share of profit.' },
    { h: `Valuation: the rule says ${rating}, with two flags`, p: `At ₹${n0(price)} the stock trades at ${n1(X.fwd27)}x our FY27E and ${n1(X.fwdNow)}x FY28E EPS. Its forward P/E was ~31-33x in FY22-23, ~56x in FY24-25 (on depressed EPS) and ~12x in FY26 (on the jump that followed); the median is ${n1(OWN.med)}x. ${MULT.base}x gives {{dcf.tp|inr}}, close to the two brokers standing on 30-Sep (₹289 and ₹362, median ₹${n0(medTp)}). EV/EBITDA gives ₹${n0(mv('ev').value)}; the DCF only ₹${n0(mv('dcf').value)} (₹${n0(DCFALT.owc40)} with product-style working capital). Since the April-2026 break the rule gives ~₹${n0(tpAt(ALT.postBreak))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether the ~₹1,900 cr quarterly run-rate and ~22% operating margin hold as the hyperscaler contract ramps.',
    'Fibre (33.9 mn fkm) and cable (42.4 mn fkm) capacity on stream by December 2026; data-centre connectivity capacity 5x.',
    'Signing of the Army NFS AMC (~₹170 cr a year; management: mid-Q2FY27) and the turnkey segment moving towards breakeven.',
    'Closing of the HASPL aerospace/defence deal (management: within calendar 2026) and BMP-2 modernisation trials.',
    'Preform cost resets from January 2027 and annual price resets on export contracts; any new multi-year hyperscaler orders.',
    'Outcome of the board\'s EY-advised restructuring review (a demerger or listing of businesses would change the valuation basis).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const fwdX = X.fwd.map(x => x[0]), fwdV = X.fwd.map(x => x[1]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Telecom products overtook turnkey projects; turnkey shrank from ₹3,218 cr to ₹1,875 cr', unit: 'Revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Telecom products', values: SA.map(a => Math.round(a.tpRev)), fmt: 'num' }, { name: 'Turnkey contracts & services', values: SA.map(a => Math.round(a.tkRev)), fmt: 'num' }, { name: 'Defence & others', values: SA.map(a => Math.round(a.defRev + a.othRev)), fmt: 'num' }], minLabel: 300, source: 'AR FY22, FY24, FY26 consolidated segment notes' },
      { type: 'column', title: 'Exports: 5% of revenue in FY21, 41% in FY26, 55% in Q1FY27', unit: 'Exports, % of revenue', x: [...SA.map(a => a.fy), 'Q1FY27'], series: [{ name: 'Exports', values: [...SA.map(a => a.exportsPct), Math.round(Q1x() * 10) / 10], fmt: 'pct0' }], labels: 'all', source: 'Annual reports (geographical notes); Q4FY26 and Q1FY27 calls' },
    ] },
    { pair: [
      { type: 'column', title: 'Revenue by quarter: ₹801 cr in Q4FY25, ₹1,915 cr in Q1FY27', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Screener.in' },
      { type: 'line', title: 'Operating margin by quarter: −4.6% to 21.6% in five quarters', unit: 'EBITDA margin excl. other income (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', source: 'Screener.in' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book: ₹9,955 cr (Mar-25) to ₹26,665 cr (Jun-26)', unit: '₹ crore', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls (Mar-25 back-calculated from the +113% to Mar-26)' },
      { type: 'column', title: `EPS (to owners): ₹1.2-2.3 for five years, ₹{{F.eps.2|n1}} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (FY26 pro forma on 160.56 cr diluted shares); GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~32x, then ~56x on weak EPS, then ~12x; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: fwdX, series: [{ name: 'Forward P/E', values: fwdV, fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every fifth point, as the house forwardMedian); GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (brokers standing on 30-Sep)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes 23/24-Jul-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};
function Q1x() { return X.Q1.exports / X.Q1.revenue * 100; }

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.segments, P3.orders, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
