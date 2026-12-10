// Jyoti CNC report, part B: cover, the story in charts, and the merger of part2-6. Shared inputs in JYOTICNC.ctx.js;
// forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./JYOTICNC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, b, SQ, n0, n1, n2, pc1, price, mv, PEW, PEB, sector, MULT, ALT, epsSep, rating, latest, medTp, tpAt, Q1 } = X;
const P2 = require('./JYOTICNC.part2'), P3 = require('./JYOTICNC.part3'), P4 = require('./JYOTICNC.part4'), P5 = require('./JYOTICNC.part5'), P6 = require('./JYOTICNC.part6');
const sd = d => { const [, m, dd] = d.split('-'); return `${+dd}-${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][+m - 1]}`; };

const cover = {
  headline: 'A strong Indian machine-tool franchise at the start of a capacity leap; a French investigation and slow cash keep it a high-risk call',
  lead: `Jyoti CNC makes CNC machine tools in Rajkot (93% of revenue) and, through Huron in France, high-end 5-axis machines. Since its Jan-2024 IPO revenue has risen to ₹${n0(A.sales[b])} cr (FY26) at a ~25% EBITDA margin, and a plant adding 10,000 machines a year (to 16,000) was due by end-September 2026 against a ₹${n0(Q1.orderBook)} cr order book. But Huron is under a French judicial investigation for suspected dual-use exports (since 11-Apr-2026), ₹67 cr of its revenue was reversed, and free cash flow has been −₹847 cr in three years. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E, ~20% below the street. The street values Jyoti on **P/E on FY28E** (Bajaj 39x, Nirmal Bang 34x). Jyoti listed in Jan-2024, so the house rule uses its own forward P/E since May-2024 (${n1(PEW.med)}x, every weekly close) moved by the capital-goods peers' ${pc1(sector)} over the same window: **${MULT.base}x** Sep-28E EPS of ₹${n2(epsSep.base)}, a 12-month target of **{{dcf.tp|inr}}** ({{dcf.upside|chg}} from ₹${n0(price)}). Rating: **${rating}**. ${ruleText} **Caveat:** since the investigation the stock has traded at ${n1(PEB.med)}x forward, which would give ₹${tpAt(ALT.brk)}; the street's 39x on our EPS gives ₹${tpAt(39)}.`,
  arguments: [
    { h: 'Demand is not the problem; capacity was', p: `Rajkot ran at 89.5% of 6,000 machines in FY26 and above 100% in Q4; imports met ~60% of Indian demand. The order book (₹${n0(Q1.orderBook)} cr, 18-20 months) and the new 10,000-machine plant should lift revenue; we model +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}, below the 25-30% guided.` },
    { h: 'Huron is a real and unpriceable risk', p: 'A French judicial investigation into suspected dual-use exports (French press: to Russia via India since 2022); Huron\'s chief barred from duty, €3.02 mn seized, an emphasis of matter from the auditor, revenue now booked only after export licences. Jyoti denies wrongdoing. Huron is ~7% of revenue, but the reputational and licence risk reaches the whole group.' },
    { h: 'Profit has not turned into cash', p: 'Operating cash flow −₹48 / −₹105 / +₹54 cr in FY24-26; inventory 453 days, unbilled revenue ₹613 cr, net debt ~₹700 cr. Management promises cash flow of ~50% of EBITDA in FY27; we model working capital at FY26\'s ratio, which keeps the DCF far below the price.' },
    { h: `Valuation: ${rating} on the house rule, but only on the full post-listing window`, p: `${MULT.base}x Sep-28E gives {{dcf.tp|inr}}; the market pays ${n1(X.sepNow)}x. EV/EBITDA gives ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Current targets ₹${n0(Math.min(...latest.map(s => s.tp)))}-${n0(Math.max(...latest.map(s => s.tp)))} (median ₹${n0(medTp)}). Our earnings are lower than the street's; our multiple is much higher.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting (unbilled revenue, Huron reversal)', v: 'AMBER' },
    { k: 'Governance (Huron investigation, pledge)', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Start-up of the 10,000-machine Rajkot plant (due end-September 2026; foundry about a month later) and machines shipped per quarter.',
    'Q2FY27 results (due by mid-November 2026): Huron billing of licence-held machines; operating cash flow for H1FY27.',
    'Any step in the French investigation of Huron (charges, release of seized funds, licence decisions).',
    'Order intake toward the ₹2,500-3,000 cr guided for FY27; EMS and European defence orders.',
    'The MeitY-approved ₹1,021 cr electronics-component investment (17-Aug-2026) and the in-house CNC controller.',
  ],
};

const STL = latest.slice().sort((a, c) => a.tp - c.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹532 cr in FY21, ₹{{F.sales.2|num}} cr in FY29E', unit: 'Revenue (₹ crore)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'EBITDA margin: single digits before FY24, ~24-25% since', unit: 'EBITDA margin (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Screener.in; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `Order book: ₹4,346 cr (Mar-25) to ₹${n0(Q1.orderBook)} cr (Jun-26)`, unit: 'Order book (₹ crore)', x: SQ.filter(q => q.orderBook).map(q => q.q), series: [{ name: 'Order book', values: SQ.filter(q => q.orderBook).map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Operating cash flow lagged EBITDA badly in FY24-26', unit: '₹ crore', x: 'A.labels', from: 'FY22', series: [{ name: 'EBITDA', ref: 'A.ebitda', fmt: 'num' }, { name: 'Cash from operations', ref: 'A.cfo', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: losses to FY23, ₹14.78 in FY26, ₹${n2(F.eps[2])} in FY29E`, unit: 'EPS (₹)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'column', title: 'Net debt back to ~₹700 cr after the IPO cut it', unit: 'Net debt (₹ crore; negative = net cash)', x: 'A.labels', from: 'FY20', series: [{ name: 'Net debt', ref: 'A.netDebt', fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(PEW.med)}x median since May-2024, ${n1(PEB.med)}x since the investigation`, unit: 'Price ÷ next full-year EPS (x)', x: X.house.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.house.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; reported EPS to FY26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (latest note per broker)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STL.map(s => `${s.broker} (${sd(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STL.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes, 24-Jun to 13-Aug-2026; median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.huron, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
