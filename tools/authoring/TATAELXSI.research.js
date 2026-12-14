// TATAELXSI report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and ER&D peers,
// verticals, clients and deals, SDV and AI, people, moat, guidance record, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in TATAELXSI.ctx.js. Forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./TATAELXSI.ctx');
const { V, n0, n1, pc1, SQ, Q1, FY26, FY25, A26, A25, price, eps, mv, epsSep28, peMult, HB, HBRK, F5, FBRK, OWN, PRE, rating, medTp, usd, usdGrowth, EPS26ADJ, JLR, chartLong, nSell, nHold, ST, withTp, stEps, SENSV, streetMult } = X;
const P2 = require('./TATAELXSI.part2'), P3 = require('./TATAELXSI.part3'), P4 = require('./TATAELXSI.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28;

const cover = {
  headline: `The market now prices Tata Elxsi as it did before the 2021 boom; the house rule says the de-rating has gone further than the sector's: ${rating} at ${peMult}x Sep-28E earnings, with a regime-break flag`,
  lead: `Tata Elxsi designs products and writes the embedded software inside them for carmakers (Transportation, ${FY26.verticalSharePct.transport}% of FY26 services revenue), broadcasters and telecom operators (Media & Communications, ${FY26.verticalSharePct.mc}%) and medical-device makers (Healthcare & Life Sciences, ${FY26.verticalSharePct.hls}%), with ~11,300 employees, mostly in India. After a boom (revenue +35% in FY22, EBITDA margin 31%) it stopped growing: FY26 revenue ₹${n0(FY26.revenueCr)} cr (−5.5% in constant currency), EBITDA margin ${FY26.ebitdaPct}% (29.5% in FY24), profit ₹${n0(FY26.patPreExcCr)} cr before a one-off charge. Q1FY27 grew +${Q1.ccYoyPct}% YoY in constant currency but the margin fell to ${Q1.ebitdaPct}%. We model USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E, EBITDA margin {{F.ebitdaMargin.0|pct}} rising to {{F.ebitdaMargin.2|pct}}, and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the street for FY28E. The street values it on **P/E** (21-23x FY28E; ${nSell} of ${ST.length} brokers rate it Sell or Reduce). The house rule takes its own median one-year-forward P/E since Apr-2021, **${n1(HB.med)}x**, and cuts it by the IT sector's ${Math.abs(F5.pe).toFixed(1)}% de-rating: **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}**. **Flag:** the five years start inside the 2021-25 re-rating; on the post-break window (since Apr-2025) the rule gives ${SENSV[2].m}x (₹${n0(SENSV[2].v)}), still a ${X.ratingFor(SENSV[2].up)}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth stopped for identifiable reasons, and some are reversing', p: `Three things went wrong at once in FY25-26: the largest client, JLR (₹${n0(JLR.fy26RevenueCr)} cr, ${JLR.fy26SharePct}% of FY26 revenue), paused programs in early 2025 and was shut by a cyber attack in Sep-2025; media and telecom clients merged and cut budgets; and large healthcare regulatory programs ended. Transportation recovered from Q3FY26 and Media & Communications grew +${Q1.verticalCcYoy.mc}% YoY CC in Q1FY27 on consolidation deals, but healthcare is still shrinking (${Q1.verticalCcYoy.hls}% YoY) and management cut its FY27 hope from double-digit to "high single digit" growth in April.` },
    { h: 'Margins are the bigger question', p: `EBITDA margin fell from 29.5% (FY24) to ${FY26.ebitdaPct}% (FY26) because the company kept its people while revenue shrank (utilisation fell below 70%). Q1FY27 lost another 3.3 pts of EBIT margin QoQ: ~1.5 pts of one-offs and ~2.25 pts of investments (onsite subcontractors on US ramps, AI tools, sales). Management aims for a ~27% PBT margin in Q4FY27; we model EBITDA ${X.AS.ebitdaMargin.join('% / ')}% for FY27-29E, below the street's.` },
    { h: 'One client, one group', p: `JLR alone is ${JLR.fy26SharePct}% of revenue and shareholders approved up to ₹${n0(JLR.fy27ApprovalCr)} cr of JLR business for FY27; the top five clients are ${Q1.top5Pct}%. Tata group companies paid ₹${n0(FY26.tataGroupRevenueCr)} cr (${(FY26.tataGroupRevenueCr / FY26.revenueCr * 100).toFixed(1)}%). That concentration is why the stock fell harder than peers when JLR stumbled.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${Math.round(pxSep28)}x`, p: `At ₹${n0(price)} the stock is ${n1(pxSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E, close to its pre-2021 forward median (${n1(PRE.med)}x) and the street's ${streetMult}x. Its trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median while the nine IT peers are ${Math.abs(F5.pe).toFixed(1)}% below theirs: the rule credits back the part of the de-rating that is Tata Elxsi-specific. That is the bet. The street's median target is ₹${n0(medTp)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the company-wide wage hike against the ~1.5 pts of Q1 one-offs going away; does the margin start to climb toward the ~27% PBT exit aim?',
    'Healthcare: conversion of the two large deals pushed out of Q4FY26 and the GenAI regulatory wins; the vertical has shrunk for two years.',
    'JLR\'s FY27 engineering spend against the ₹1,200 cr approval, after the 2025 cyber attack and US tariffs.',
    'Ramp-up of the Media & Communications consolidation deals (incl. the >US$100 m deal won in Apr-2025) and any new large deal.',
    'Evidence on AI: price pressure on renewals (none seen yet, per management) versus clients moving R&D budgets to AI.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const vl = ['Transportation', 'Media & Communications', 'Healthcare & Life Sciences'], vk = ['transport', 'mc', 'hls'];
const sq5 = SQ.filter(q => q.top5Pct != null), long = chartLong.filter(x => x[0] >= '2016-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Quarterly revenue: ₹908-955 cr in FY25, ₹892 cr at the Q1FY26 low, ₹${n0(Q1.revenueCr)} cr now`, unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenueCr), fmt: 'num' }], labels: 'all', source: 'Company presentations; Screener.in' },
      { type: 'line', title: `EBITDA margin: 27-28% in H1FY25, ${Q1.ebitdaPct}% in Q1FY27`, unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.ebitdaPct), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'All three verticals shrank in FY26 in constant currency', unit: 'Constant-currency growth (%)', x: vl, series: [{ name: 'FY25', values: vk.map(k => FY25.verticalCcGrowth[k]), fmt: 'pct' }, { name: 'FY26', values: vk.map(k => FY26.verticalCcGrowth[k]), fmt: 'pct' }, { name: 'Q1FY27 YoY', values: vk.map(k => Q1.verticalCcYoy[k]), fmt: 'pct' }], labels: 'all', source: 'Q4FY25, Q4FY26 and Q1FY27 presentations' },
      { type: 'line', title: `Top-5 clients: ~45% of revenue in FY25, ${Q1.top5Pct}% now`, unit: 'Share of revenue (%)', x: sq5.map(q => q.q), series: [{ name: 'Top 5', values: sq5.map(q => q.top5Pct), fmt: 'pct' }, { name: 'Top 10', values: sq5.map(q => q.top10Pct), fmt: 'pct' }], labels: 'all', min: 40, max: 65, source: 'Company presentations (Q2FY26 not compiled)' },
    ] },
    { pair: [
      { type: 'hbar', title: `Who pays: JLR ${JLR.fy26SharePct}% of FY26 revenue, other Tata companies ~4.6%`, unit: 'FY26 revenue (₹ crore)', x: ['JLR', 'Other Tata group companies', 'All other clients'], series: [{ name: 'FY26', values: [JLR.fy26RevenueCr, FY26.tataGroupRevenueCr - JLR.fy26RevenueCr, FY26.revenueCr - FY26.tataGroupRevenueCr].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 related-party note' },
      { type: 'column', title: 'US dollar revenue: US$441 m (FY25), US$424 m (FY26); back above FY25 only in FY28E', unit: 'Revenue (US$ m)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'USD revenue', values: [FY25.usdRevM, FY26.usdRevM, ...usd.map(u => Math.round(u.tot))], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since FY17: yearly medians 14-26x before 2021, 48-66x in FY22-25, ${n1(long.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x; FY26 before the one-off)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }, { v: PRE.med, text: `FY17-21 median: ${n1(PRE.med)}x`, color: '#7a7a7a' }], source: 'Screener.in weekly prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (Jul-Aug 2026); * press round-up, not verified against the note; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.ai, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
