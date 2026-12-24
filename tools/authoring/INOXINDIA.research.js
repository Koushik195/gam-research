// INOX India report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in INOXINDIA.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./INOXINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, n0, n1, n2, pc1, price, mv, PEW, PEB, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, Q1, mncl } = X;
const P2 = require('./INOXINDIA.part2'), P3 = require('./INOXINDIA.part3'), P4 = require('./INOXINDIA.part4'), P5 = require('./INOXINDIA.part5'), P6 = require('./INOXINDIA.part6');
const sd = d => { const [y, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}-${y.slice(2)}`; };

const cover = {
  headline: 'A first-rate cryogenic franchise with a ₹1,000 cr+ space order; at ~50x forward earnings the price is ahead of the house multiple',
  lead: `INOX India makes vacuum-insulated tanks, trailers and cylinders for industrial gases, LNG, science projects (ITER, CERN) and now space launch sites, ~60% of it exported. Revenue has grown from ₹${n0(A.sales[2])} cr (FY21) to ₹${n0(A.sales[b])} cr (FY26) at a steady 21-23% EBITDA margin, with net cash of ~₹${n0(-A.netDebt[b])} cr. A US private space company has ordered more than ₹1,000 cr of tanks since May-2026, lifting the order book to a record ₹${n0(Q1.orderBook)} cr. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, below MNCL's ₹${n1(mncl.eps.FY27E)} / ₹${n1(mncl.eps.FY28E)} / ₹${n1(mncl.eps.FY29E)}. The street values INOX on **P/E** (MNCL 50x Jun-28E; others 46-48x FY27E). INOX listed in Dec-2023, so the house rule uses its own forward P/E since Apr-2024 (${n1(PEW.med)}x, every weekly close) moved by the capital-goods peers' ${pc1(sector)} over the same window: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} **Caveat:** since the first space order the stock has traded at ${n1(PEB.med)}x forward, which would give ₹${tpAt(ALT.brk)}; MNCL's 50x on our EPS gives ₹${tpAt(50)}.`,
  arguments: [
    { h: 'A real franchise in demanding niches', p: `Five decades in cryogenics, qualification with gas majors, ITER and CERN, AS9100D aerospace certification, and the only rival named for 1,500 m³ space tanks is Chart Industries. Margins have held at 21-23% for six years and return on capital above 30%.` },
    { h: 'The space order is large, but one customer and one project', p: `More than ₹1,000 cr from a single US space company (~₹400 cr in the Jun-2026 book), to be delivered by end-FY28. Management says the launch pads will not need more of the same equipment. We model +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}} revenue growth, with FY29E not repeating FY28E's space revenue.` },
    { h: 'Profit is running ahead of cash', p: 'Operating cash flow was ₹117 cr in FY26 against ₹343 cr of EBITDA, as contract assets (revenue booked but not billed) rose from ₹174 cr to ₹386 cr. ~9% of revenue goes to INOX Air Products, a family company. Both are disclosed and audited; we mark accounting and governance amber.' },
    { h: `Valuation: ${rating} on the house rule`, p: `${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x. EV/EBITDA gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Current targets ₹${n0(Math.min(...latest.map(s => s.tp)))}-${n0(Math.max(...latest.map(s => s.tp)))} (median ₹${n0(medTp)}), all Buy; only MNCL's (Aug-2026) is above the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting (contract assets, cash conversion)', v: 'AMBER' },
    { k: 'Governance (related-party sales to INOX Air Products)', v: 'AMBER' },
    { k: 'Predictability (lumpy project and space orders)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Start of the Kandla plant for ultra-large tanks (guided for end-December 2026 to mid-January 2027).',
    'Q2FY27 results (due by mid-November 2026): recovery of the dispatches that slipped in Q1, H1 growth against the 18-20% guided, operating cash flow.',
    'Execution of the US space orders: percentage-of-completion revenue in H2FY27 and dispatches in FY28.',
    'LNG and launch-infrastructure tenders (island LNG terminals, marine LNG, ISRO\'s third launch pad).',
    'End of the US non-compete in November 2028, after which INOX may sell into the US directly.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const OB = SQ.filter(q => q.orderBook);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Revenue: ₹${n0(A.sales[2])} cr in FY21, ₹{{F.sales.2|num}} cr in FY29E`, unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: 21-23% for six years', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Order book: ₹${n0(OB[0].orderBook)} cr (${OB[0].q}) to ₹${n0(Q1.orderBook)} cr (Q1FY27)`, unit: 'Order book (₹ crore)', x: OB.map(q => q.q), series: [{ name: 'Order book', values: OB.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls' },
      { type: 'column', title: 'Operating cash flow fell behind EBITDA in FY24-26', unit: '₹ crore', x: 'A.labels', from: 'FY20', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: ₹${n2(A.eps[2])} in FY21, ₹${n2(A.eps[b])} in FY26, ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net cash since FY21', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since Apr-2024, ${n1(PEB.med)}x since the first space order`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, ${sd(STL.map(s => s.date).sort()[0])} to ${sd(STL.map(s => s.date).sort().at(-1))}; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ig, P3.lng, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
