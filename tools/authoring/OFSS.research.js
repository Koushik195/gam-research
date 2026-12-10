// OFSS report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry, the AI and
// cloud question, tailwind test, the Oracle channel, revenue streams, moat, Q1FY27 and the deal, earnings quality,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in OFSS.ctx.js /
// ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./OFSS.ctx2');
const { V, F, n0, n1, pc1, SA, SQ, QL, Q1, FY26, price, eps, mv, epsSep28, peMult, F5A, F5, fwdAdj, rating, EPS26ADJ, EPS27ADJ, deal27PerSh, ebitM, SENS, POSTB, PG, CH, gapEps, divYield } = X;
const P2 = require('./OFSS.part2'), P3 = require('./OFSS.part3'), P4 = require('./OFSS.part4');
const own = SENS[3], prod = SENS[4], post = SENS[2], streetRow = SENS[5];

const cover = {
  headline: 'Oracle\'s banking-software arm: superb economics, a one-off year, and a price that ignores the sector\'s de-rating',
  lead: `Oracle Financial Services Software (OFSS) sells core-banking (Oracle FLEXCUBE), digital-banking, analytics and financial-crime software to banks in more than 150 countries, and the implementation work that goes with it (FY26 revenue ₹${n0(FY26.revenueRsM / 10)} cr, operating margin ${FY26.opMarginPct}%). Oracle Corporation owns 72.4% and is also its main sales channel: Oracle subsidiaries were the contracting party for ${FY26.customers.largestPct}% of FY26 revenue. Q1FY27 revenue jumped 69% because one US bank paid ~US$100 m for a perpetual licence that replaces its recurring contracts; underlying revenue grew ~18%, two-thirds of it from the weaker rupee. Our forecasts: revenue ₹${n0(F.sales[0])} / ${n0(F.sales[1])} / ${n0(F.sales[2])} cr and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} in FY27-29E (FY27E includes ~₹${n1(deal27PerSh)} of one-off deal profit), below the only broker we could read (Choice) by ${Math.abs(Math.round(gapEps('FY27E')))}-${Math.abs(Math.round(gapEps('FY29E')))}%. The street values OFSS on **P/E** (Choice: 28x FY28E). OFSS's own median one-year-forward P/E since Apr-2021 is ${n1(F5A.med)}x before one-offs; there is no listed Indian banking-software peer set, so the house rule applies the full IT-services set's ${Math.abs(F5.pe).toFixed(2)}% de-rating: **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth: high single digits, and FY27 is flattered', p: `Underlying (ex-deal) revenue rose ${n1(PG.OFSS.q1yoyAdj)}% YoY in Q1FY27, but the rupee was ~11% weaker; maintenance grew ~3% in constant currency and consulting fell slightly, while licence fees (₹431 cr ex-deal vs ₹264 cr) carried the quarter. Remaining performance obligations were ₹7,345 cr (+16% in rupees). Over FY21-26 revenue grew 9.0% a year in rupees, ~5% in constant currency. We model ~7-8% underlying rupee growth, with FY28E revenue ${pc1(F.salesGrowth[1])} reported as the deal drops out.` },
    { h: 'The deal: cash now, less recurring revenue later', p: `The US bank paid ~US$100 m (₹935 cr recognised in Q1, plus ₹19 cr of other income) for perpetual rights to FLEXCUBE; the agreement supersedes all its licence, services and support contracts, and OFSS booked ₹178 cr of severance in the same quarter. It is profitable cash, but it is a buy-out of a client relationship, not new demand. OFSS has not disclosed what the bank paid each year; we take out ~₹150 cr of annual maintenance and consulting from FY28E. If other large banks follow, maintenance (34% of products revenue) is the stream at risk.` },
    { h: 'Economics: the best in Indian software, paid out to Oracle', p: `EBITDA margin 45% in FY26 (twice the services firms'; ${n1(ebitM[1] + F.dep[1] / F.sales[1] * 100)}% in our FY28E), capex under 1% of revenue, ROE 33% despite ~₹5,500 cr of cash, and ~100% of profit paid out (₹400 a share for FY26; ${n1(divYield)}% yield on the 30-Sep price). The other side: ${FY26.customers.largestPct}% of revenue flows through the parent on undisclosed terms, ₹3,268 cr of tax is in dispute, and minorities have no say over strategy.` },
    { h: 'Valuation: OFSS re-rated while the sector de-rated', p: `OFSS's forward P/E jumped from ~15x to ~30x in early 2024 and has stayed there; at ₹${n0(price)} it trades at ${n1(price / epsSep28)}x our Sep-28E EPS. The nine IT-services peers sit a median ${Math.abs(F5.pe).toFixed(1)}% below their five-year P/E; Indian product peers Intellect and Newgen a median ${Math.abs(F5.prodPe).toFixed(1)}% below; OFSS ${F5.own.move >= 0 ? 'above' : 'below'} its own by ${Math.abs(F5.own.move).toFixed(1)}%. The rule gives ${peMult}x. OFSS's own move would give ${own.m}x (₹${n0(own.v)}, ${pc1(own.up)}) and the post-2024 window ${post.m}x (₹${n0(post.v)}); only the street's 28x reaches today's price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the first quarter without the US bank\'s support fees; maintenance run-rate, licence pipeline, and whether an interim dividend comes with them (FY26\'s ₹130 did).',
    'Strategy under the new MD & CEO Vinay Ketkar (from 24-Jul-2026; previously CFO) and CFO Manish Bhandari: cloud transition pace, AI products, headcount.',
    'Further licence buy-outs or cloud conversions by large banks: good for cash in the quarter, negative for recurring maintenance.',
    'Oracle\'s intentions for its 72.4% stake: it can buy up to 75% under the minimum public-shareholding rule; any delisting offer would be a re-rating event, but none has been signalled.',
    'The rupee: ~91% of revenue is earned abroad and most costs are Indian salaries; a 1% move in the rupee changes operating profit by ~1.5% (~0.3 points of margin).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const qx = SQ.map(q => q.q), fy = SA.map(a => a.fy);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by stream: consulting and maintenance are 77%', unit: 'Revenue (₹ crore)', x: fy, series: [{ name: 'Licence & cloud', values: SA.map(a => a.licence), fmt: 'num' }, { name: 'Maintenance', values: SA.map(a => a.maintenance), fmt: 'num' }, { name: 'Product consulting', values: SA.map(a => a.prodConsulting), fmt: 'num' }, { name: 'Services', values: SA.map(a => a.services), fmt: 'num' }], minLabel: 600, source: 'OFSS annual reports (revenue disaggregation notes)' },
      { type: 'column', title: 'Licence & cloud fees: lumpy, and Q1FY27 was one deal', unit: 'Licence & cloud fees per quarter (₹ crore)', x: qx, series: [{ name: 'Licence & cloud', values: SQ.map(q => q.licence), fmt: 'num' }], labels: 'all', source: 'OFSS press releases (supplemental metrics); Q1FY27 includes the ₹935 cr perpetual licence' },
    ] },
    { pair: [
      { type: 'line', title: 'Operating margin: 40-51% a quarter; 60% with the deal', unit: 'Operating income (after D&A) as % of revenue', x: qx, series: [{ name: 'Operating margin', values: SQ.map(q => q.opMarginPct), fmt: 'pct' }], labels: 'all', min: 30, max: 65, source: 'OFSS press releases' },
      { type: 'column', title: 'Maintenance: the steady stream, ~₹500-630 cr a quarter', unit: 'Maintenance fees per quarter (₹ crore)', x: qx, series: [{ name: 'Maintenance', values: SQ.map(q => q.maintenance), fmt: 'num' }], labels: 'ends', source: 'OFSS press releases; Q2FY25-Q3FY26 from rounded % of products revenue' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 growth: OFSS +18% ex-deal, ahead of services peers', unit: 'Revenue growth, Jun-2026 quarter, YoY (₹, %)', x: ['OFSS (ex-deal)', ...X.SET.map(X.shortName)], series: [{ name: 'Growth', values: [Math.round(PG.OFSS.q1yoyAdj * 10) / 10, ...X.SET.map(s => Math.round(PG[s].q1yoy * 10) / 10)], fmt: 'pct' }], labels: 'all', highlight: 'OFSS (ex-deal)', source: 'Screener.in (consolidated revenue); OFSS ex the ₹935 cr licence' },
      { type: 'column', title: `EPS: ₹${n1(EPS26ADJ)} in FY26 before one-offs; FY27E flattered by the deal`, unit: 'EPS (₹, reported; FY27E includes ~₹' + n1(deal27PerSh) + ' of deal profit)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: `Screener.in; GAM estimates FY27-29E (FY27E before one-offs ₹${n1(EPS27ADJ)})` },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: 11-17x in 2020-23, ~${Math.round(POSTB.med)}x since Feb-2024; ${n1(F5A.med)}x median since Apr-2021`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwdAdj.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdAdj.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before tax-refund interest, Labour Codes and the Q1FY27 deal; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n0(price)}`, x: [`Choice (${CH.rating}, Jul-26)`, 'S&P Global consensus (2 analysts, Jun-26)', 'GAM (base)'], series: [{ name: 'Target', values: [CH.tp, 10695, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Choice Institutional Equities (24-Jul-2026); S&P Global via stockanalysis.com; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.aiq, P2.tailwind, P2.oracle, P2.streams, P3.moat, p.financials, P3.q1, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
