// INDGN report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and AI, latest quarter and
// guidance, earnings quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs
// in INDGN.ctx.js / INDGN.mult.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
// As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { F, A, MX, SG, C, n0, n1, n2, price, epsSep28, peMult, rating, ST, medTp, Q1, Y26, BUILD, fwdNow, peSepNow, Q, mosl, axis, sellAbove } = X;
const P2 = require('./INDGN.part2'), P2b = require('./INDGN.part2b'), P3 = require('./INDGN.part3'), P3b = require('./INDGN.part3b'), P4 = require('./INDGN.part4');
const SQ = SG.quarterly;

const cover = {
  headline: `A life-sciences specialist growing again, priced above where the IT sector's de-rating puts it: ${peMult}x Sep-28E EPS gives {{dcf.tp|inr}}; we start at ${rating}`,
  lead: `Indegene runs marketing-content, omnichannel, medical-writing and drug-safety work for the world's large drug makers from Bengaluru (FY26 revenue ₹${n0(Y26.revenueCr)} cr, US$${Y26.usdRevenueM} m; ${n0(C.profile.employees.jun26)} people; EBITDA margin ~18%). It listed in May-2024 at ₹452 and has no promoter. Growth is back (+${n1(Q1.usdYoYPct)}% in US$ in Q1FY27, ~half of it acquired) and management promises a 19-20% margin by Q4FY27. All ${X.nPos} brokers we found say Buy (median ₹${n0(medTp)}, mostly 25x FY28E). We use the same P/E method at the multiple the IT sector now commands against its own history, and start at ${rating} with a {{dcf.tp|inr}} target ({{dcf.upside|chg}}). The call is close: above ~₹${sellAbove} it is a SELL, below it a HOLD.`,
  arguments: [
    { h: 'The business: a niche leader, less concentrated every quarter', p: `Indegene works for all of the top-20 global drug makers (AR FY26); ${SQ.clientsAbove1m.at(-1)} clients pay over US$1 m a year (40 a year earlier). The top-5 clients fell from ${SQ.top5Pct[0]}% to ${SQ.top5Pct.at(-1)}% of revenue in a year, as the largest cut scope and acquisitions added new names. About 60% of revenue is priced on output or outcomes, not headcount.` },
    { h: 'AI: a real tailwind, and a real price cut', p: 'Content, medical writing and safety case processing are among the tasks GenAI does best. Management\'s answer is to sell the AI (Tectonic, Agentic AOR, Cortex) on output and outcome contracts, so savings return as volume. Its revenue per employee is already above the large and mid-cap Indian IT companies Axis compared it with. We think it is better placed than generic IT, but clients will still bargain the gains away over time.' },
    { h: `Earnings: +${n0(X.epsCagrFwd)}% a year to FY29E, back-end loaded`, p: `EPS ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} for FY27-29E. FY26 EPS fell (₹${n2(A.eps[X.b])}) on investments, acquisition costs and a class-action provision; we need the margin back at 19% in FY28E. Our FY28E net profit is ${n0((F.pat[1] / X.D.street.estimates['Motilal Oswal'].patCr.FY28E - 1) * 100)}% above Motilal Oswal's and ${n0((F.pat[1] / X.D.street.estimates['Axis Securities'].patCr.FY28E - 1) * 100)}% above Axis's: the street's earnings are not the issue.` },
    { h: 'Valuation: the sector\'s multiple, not the IPO\'s', p: `At ₹${n2(price)} the stock trades at ${n1(fwdNow)}x our FY28E and ${n1(peSepNow)}x Sep-28E EPS. Its own forward P/E since six months after listing has a median of ${n1(MX.HB.med)}x; the nine IT peers de-rated ${Math.abs(MX.FW.pe).toFixed(1)}% against their own medians over the same window, giving ${peMult}x. The street's 25x is the stock's own pre-sell-off multiple. Every other peer set or window we tried gives 16.5-18x: ₹${Math.min(...MX.SENS.slice(0, -1).map(r => r.tp))}-${Math.max(...MX.SENS.slice(0, -1).map(r => r.tp))}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Governance', v: 'GREEN' },
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (Oct-2026): the wage-hike quarter; management says margins hold.',
    'Q3FY27: revenue from the >US$10 m-a-year outcome-based omnichannel deal starts; the test of the 19-20% Q4 margin promise.',
    'Renewals for calendar 2027 (Jan-Dec cycles): scope at the largest clients, now 9% of revenue for the top one.',
    'Supply: Nadathur (21.9%) and three individuals (Manish Gupta, Rajesh Nair, Dr Sanjay Parikh; 21% together) are the remaining large holders after Carlyle and Brighton Park sold out.',
    'More acquisitions: ~₹1,460 cr of cash and liquid funds (Jun-26) and ~₹600 cr of free cash a year.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const yrsU = ['FY25', 'FY26', ...BUILD.map(r => r.y)], usd = [Y26.fy25UsdM, Y26.usdRevenueM, ...BUILD.map(r => +r.usd.toFixed(1))];
const yrsE = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...F.years], epsE = [...A.eps.slice(A.labels.indexOf('FY21')), ...F.eps];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹${n0(Q.sales[0])} cr to ₹${n0(Q.sales.at(-1))} cr in twelve quarters`, unit: 'Revenue (₹ crore)', x: Q.labels, series: [{ name: 'Revenue', values: Q.sales, fmt: 'num' }], labels: 'ends', source: 'Screener.in (consolidated). BioPharm from Oct-2025 (Q3FY26), Cake from Feb-2026.' },
      { type: 'line', title: 'EBITDA margin: from ~20% to 16-17% while the deals were absorbed', unit: 'EBITDA margin (%), Screener basis', x: Q.labels, series: [{ name: 'EBITDA margin', values: Q.opm, fmt: 'pct0' }], labels: 'all', min: 10, max: 25, source: 'Screener.in. Company EBITDA margin 16.9% in Q1FY27 (incl. ₹5 cr of other income).' },
    ] },
    { pair: [
      { type: 'column', title: `Dollar revenue: US$${n0(usd[0])} m (FY25) to US$${n0(usd.at(-1))} m (FY29E)`, unit: 'US$ m', x: yrsU, series: [{ name: 'US$ revenue', values: usd, fmt: 'num' }], labels: 'all', source: 'Indegene (FY25-26); GAM estimates (FY27-29E, no further acquisitions)' },
      { type: 'line', title: `Top-5 clients: ${SQ.top5Pct[0]}% → ${SQ.top5Pct.at(-1)}% of revenue in a year`, unit: '% of revenue', x: SQ.q, series: [{ name: 'Top 5', values: SQ.top5Pct, fmt: 'pct' }, { name: 'Top 20', values: SQ.top20Pct, fmt: 'pct' }, { name: 'Largest client', values: SQ.top1Pct, fmt: 'pct' }], labels: 'all', min: 0, max: 90, source: 'Indegene quarterly fact sheets' },
    ] },
    { pair: [
      { type: 'stacked', title: 'Mix: commercial work (ECS) ~71%, medical (EMS) ~26%', unit: '% of revenue', x: SQ.q, series: [{ name: 'ECS', values: SQ.ecsPct, fmt: 'pct' }, { name: 'EMS', values: SQ.emsPct, fmt: 'pct' }, { name: 'Others', values: SQ.othersPct, fmt: 'pct' }], labels: 'all', source: 'Indegene quarterly fact sheets (BioPharm sits in ECS)' },
      { type: 'column', title: `EPS: ₹${n2(epsE[0])} (FY21) to ₹${n2(F.eps[2])} (FY29E)`, unit: '₹ per share (reported)', x: yrsE, series: [{ name: 'EPS', values: epsE, fmt: 'n2' }], labels: 'all', source: 'Screener.in (FY21-26); GAM (FY27-29E)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Nov-2024: median ${n1(MX.HB.med)}x, now ${n1(MX.chart.at(-1)[1])}x; our ${peMult}x`, unit: 'Price ÷ next fiscal year\'s EPS (x)', x: MX.chart.map(r => r[0]), series: [{ name: 'Forward P/E', values: MX.chart.map(r => r[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: MX.HB.med, text: `Median ${n1(MX.HB.med)}x` }, { v: peMult, text: `Our ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM reported EPS' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...ST.map(s => s.broker), `Street median (${ST.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), medTp, X.V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', source: 'Broker notes to 30-Sep-2026; GAM' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2b.industry, P2b.aiq, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3b.ownership(p.ownershipBase), P3b.governance, P3b.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
