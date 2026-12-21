// NCC report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, orders,
// divisions, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary, notes).
// Shared inputs in NCC.ctx.js / ctx1.js / ctx2.js. Forecast and valuation figures are live tokens that follow assumptions.json.
const X = require('./NCC.ctx');
const { C, F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, MULT, ALT, altTp, epsSep, sector5, subsets, rating, latest, medTp, fwdNow, fwd, mv, Q1, FY26, nBuy, nHold, pc1, stMult, stEps28, tpAt, DCFALT, trailPe, ratingAt } = X;
const P2 = require('./NCC.part2'), P3 = require('./NCC.part3'), P4 = require('./NCC.part4'), P5 = require('./NCC.part5'), P6 = require('./NCC.part6');
const peMult = MULT.base, OB = C.orderBook.history, B = FY26.balance;
const byTp = [...latest].sort((a, c) => c.tp - a.tp);
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Four years of orders in hand, paid late by governments; a fair price for a low-return contractor',
  lead: `NCC is a Hyderabad contractor that builds hospitals and offices, roads and tunnels, water networks, power lines and, lately, runs coal mines for state utilities. Its order book is ₹${n0(Q1.orderBook)} cr, four times revenue, yet FY26 standalone revenue fell 9% and EPS fell from ₹12.10 to ₹${A.eps[b].toFixed(2)}: states stopped paying for rural water projects and NCC slowed the work. Payments resumed in early 2026, Q1FY27 revenue grew 12% and management again guides (8-10% growth, 8.5-9% margin). The stock is at its 52-week low, 39% down in a year. Brokers value the standalone company on **P/E (12-15x FY28E)**, median target ₹${n1(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, about ${Math.round((1 - F.eps[1] / stEps28) * 100)}% below the street for FY28E because our engine lets debt rise with revenue. Our house rule applies **${peMult}x** (NCC's ${n1(OWN.med)}x median one-year-forward P/E since Apr-2021, adjusted ${pc1(sector5)} for how construction peers trade against their own history) to **Sep-28E EPS of ₹${n1(epsSep.base)}** and gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** We flag one choice plainly: with the capital-goods peer set used in our KEC report (${pc1(subsets.cg)}) the multiple is ${ALT.cg}x and the target ₹${n0(altTp.cg)} (${ratingAt(altTp.cg)}); we use construction contractors because that is what NCC is. The DCF is ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Orders are not the problem', p: `Order book ₹${n0(Q1.orderBook)} cr across six divisions after inflows of ₹32,888 cr and ₹31,884 cr in FY25 and FY26; management says all of it is executable. Buildings are 28%, transportation 20%, electrical and mining 16% each.` },
    { h: 'Getting paid is', p: `At June 2026 clients owed ₹${n0(Q1.unbilled)} cr of unbilled revenue, ₹${n0(Q1.retention)} cr of retention and ₹${n0(Q1.tradeReceivables)} cr of receivables: ${n1((Q1.unbilled + Q1.retention + Q1.tradeReceivables) / B.netWorth)} times net worth. Net debt rose from ₹706 cr (Mar-2025) to ₹${n0(Q1.netDebt)} cr. Water dues are now being collected (₹610 cr in Q1FY27, ₹413 cr in July).` },
    { h: 'Returns are thin', p: `EBITDA margin was ${n1(A.ebitdaMargin[b])}% in FY26 (about 12% in FY19-21); finance costs take 45% of EBITDA; return on equity ${n1(A.roe[b])}%. Each 1pp of margin is ~₹${n1(F.sales[1] * 0.01 * (1 - X.AS.taxRate[1] / 100) / F.shares)} of FY28E EPS. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Valuation: near fair value on the rule', p: `At ₹${n0(price)} NCC trades at ${n1(fwdNow)}x our FY28E EPS and ${n1(trailPe)}x trailing, against a ${n1(OWN.med)}x forward median since 2021; construction peers trade ${Math.abs(sector5).toFixed(1)}% below their own medians. Targets from the windows and peer sets we test run from ₹${n0(Math.min(...Object.values(altTp)))} to ₹${n0(Math.max(...Object.values(altTp)))}; the street's ${stMult}x on our EPS gives ₹${n0(tpAt(stMult))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the base is weak (Q2FY26 revenue −16%); watch revenue growth against the 8-10% guidance, the margin, unbilled revenue and net debt.',
    'Jal Jeevan Mission collections: ₹2,771 cr of receivables and unbilled revenue at June 2026; management expects to substantially finish the ₹5,881 cr of work in FY27 if payments continue.',
    'BharatNet: a decision on optical-fibre cable prices and supply for the ₹6,500 cr fixed-price balance.',
    'Order inflow against the ₹22,000-25,000 cr aim (₹4,542 cr to July), and the mix between plain EPC and capital-heavy projects.',
    'Smart-meter installation complete by March 2027; first annuity income; start of the Mumbai tunnel-boring machine in H2FY27.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: fell 9% in FY26; we assume 9-13% growth to FY29E', unit: 'Standalone revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates' },
      { type: 'column', title: 'Order book: doubled in four years to ₹81,214 cr', unit: "Consolidated order book (₹ '000 crore)", x: OB.map(o => o[0]), series: [{ name: 'Order book', values: OB.map(o => Math.round(o[1] / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'NCC Q1FY27 investor presentation (6-Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: about 12% in FY19-21, 8.3% in FY26; we model 8.7-8.9%', unit: 'Standalone EBITDA margin (%)', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 14, source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'Quarterly revenue: four falls, then +12% in Q1FY27', unit: 'Standalone revenue growth, year on year (%)', x: QL.slice(4), series: [{ name: 'Growth', values: SQ.slice(4).map((q, i) => Math.round((q.rev / SQ[i].rev - 1) * 100)), fmt: 'pct0' }], labels: 'all', source: 'Screener.in (standalone quarters)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: ₹12.1 in FY25, ₹9.2 in FY26; FY25 regained only by FY29E', unit: 'Standalone EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY15', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates' },
      { type: 'column', title: 'Net debt: ₹706 cr to ₹2,008 cr in 15 months', unit: 'Standalone net debt (₹ crore; company definition)', x: SQ.filter(q => q.netDebt != null).map(q => q.q), series: [{ name: 'Net debt', values: SQ.filter(q => q.netDebt != null).map(q => q.netDebt), fmt: 'num' }], labels: 'all', source: 'NCC investor presentations and calls' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since 2021; ${n1(fwdNow)}x today`, unit: 'Price ÷ next full-year standalone EPS (x)', x: [...fwd.map(x => x[0]), X.ASOF], series: [{ name: 'Forward P/E', values: [...fwd.map(x => x[1]), Math.round(fwdNow * 10) / 10], fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (5-weekly samples plus the 30-Sep-2026 close); realised standalone EPS, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jan-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...byTp.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...byTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and Trendlyne list (Jan-Aug 2026); median target ₹${n1(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.orders, P3.segments, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
