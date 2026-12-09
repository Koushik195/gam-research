// Persistent report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry, the AI
// question, tailwind test, units, deals, people, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation incl. the Nagarro pro-forma, risks, glossary, statement notes). Shared inputs in PERSISTENT.ctx.js /
// ctx2.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./PERSISTENT.ctx2');
const { V, n0, n1, SA, SQ, QL, SG, Q1, FY26, price, eps, mv, epsSep28, peMult, F5A, F5, fwdAdj, rating, medTp, usd, usdGrowth, EPS26ADJ, avgEps, ebitM, NAG, SENS } = X;
const P2 = require('./PERSISTENT.part2'), P3 = require('./PERSISTENT.part3'), P4 = require('./PERSISTENT.part4');
const gapFy28 = (eps[1] / avgEps('FY28E', X.organic) - 1) * 100, own = SENS[3];

const cover = {
  headline: 'The best growth record in Indian IT, priced for more of it, with a Nagarro-sized bet on top',
  lead: `Persistent Systems is a Pune-based digital-engineering firm (FY26 revenue ₹${n0(FY26.revenueRsM / 10)} cr / US$${n0(FY26.usdRevM)} m; EBIT ${FY26.ebitPctExLc}% before the Labour Codes charge), founded and still chaired by Dr Anand Deshpande, whose group owns ~30%. It grew ${FY26.usdGrowthPct}% in dollars in FY26, has grown every quarter for 25 quarters, and booked a record US$1.15 bn of orders in Q1FY27 including a US$650 m+ deal. On 26-Jun-2026 it bid EUR81 a share for Germany's Nagarro (enterprise value ~EUR1.27 bn), a company almost its own size; the offer cleared its minimum acceptance on 17-Sep-2026 but had not closed by 30-Sep. Our organic view is close to the street: USD revenue +${usdGrowth.map(g => n1(g)).join('% / +')}% in FY27-29E, EBIT ${ebitM.map(m => n1(m)).join('% / ')}%, EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}. Where we differ is the multiple. The street values Persistent on **P/E** at 32-37x FY28E. Its own median one-year-forward P/E since Apr-2021 is ${n1(F5A.med)}x; cut by the IT sector's ${Math.abs(F5.pe).toFixed(2)}% de-rating over five years, that gives **${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Growth: still the best in the sector, slowing gently', p: `USD revenue +${FY26.usdGrowthPct}% in FY26 and +${Q1.usdYoY}% YoY in Q1FY27 (CC +${Q1.ccYoY}%), with trailing-twelve-month order bookings of US$3.0 bn (1.8x revenue). The US$650 m+ Hi-Tech deal ramps to full run-rate by Q3FY27, so FY27 is well covered. We model ${usdGrowth.map(g => n1(g)).join(' / ')}% USD growth, in line with MOSL and ICICI Direct and below PL; our FY28E EPS is ${n1(Math.abs(gapFy28))}% ${gapFy28 < 0 ? 'below' : 'above'} the organic broker average.` },
    { h: 'Margins: good, but stuck in a 16-17% band', p: `EBIT was ${FY26.ebitPctExLc}% in FY26 before the one-off and ${Q1.ebitPct.toFixed(1)}% in Q1FY27 (utilisation −60 bp as it hired for the big deal; AI tool costs −20 bp). The 1-Jul wage hike costs 180-200 bp in Q2. Management calls 16-17% an "aspiration, not guidance" and puts growth first. We model ${ebitM.map(m => n1(m)).join(' / ')}%; there is no margin lever big enough to change the valuation.` },
    { h: 'Nagarro: a bet the size of the company', p: `EUR81 a share is ~140% over the undisturbed price and 9.2x Nagarro's CY25 adjusted EBITDA, for a business growing 2.8% (CY25) at a 13.8% margin. On our illustrative inputs FY28E EPS changes by +${n1(NAG[0].accretion)}% to +${n1(NAG[1].accretion)}% after interest and acquired-intangible amortisation, group EBIT margin falls to ~${n1(NAG[1].ebitG)}% and net debt is ~${n1(NAG[1].lev)}x EBITDA. In June the CEO said "We don't intend doing any QIP"; by September an equity raise of up to US$450 m was on the EGM agenda. Excluded from the base; shown as a sensitivity.` },
    { h: 'Valuation: the sector de-rated, Persistent barely did', p: `At ₹${n0(price)} Persistent trades at ${n1(price / epsSep28)}x our Sep-28E EPS and ${n1(price / eps[1])}x FY28E. Its trailing P/E is ${Math.abs(F5.own.move).toFixed(1)}% below its five-year median while the eight IT peers sit a median ${Math.abs(F5.pe).toFixed(1)}% below theirs. The house rule applies the sector's move: ${peMult}x. Even Persistent's own, smaller de-rating would give only ${own.m}x (₹${n0(own.v)}, ${X.pc1(own.up)}): at today's price the growth premium is already paid for.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBIT margin', 'ebitMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the wage-hike quarter and the large deal at 75-80% of run-rate; whether EBIT holds near 15-15.5%.',
    'Nagarro: final take-up after the additional acceptance period (to 6-Oct-2026), the last regulatory approvals and closing (expected Q4CY26/Q1CY27), and the synergy plan management promised after approvals.',
    'The October 2026 EGM on an equity raise of up to US$450 m: size, price and dilution.',
    'Cash conversion: operating cash flow back towards ~100% of profit on a trailing basis, as management expects in FY27.',
    'AI model launches and the sector multiple: each agentic-AI release in 2026 has moved IT stocks; Persistent\'s Hi-Tech clients are the earliest adopters.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const QN = ['Q1', 'Q2', 'Q3', 'Q4'], uq = SG.usdQuarterly.map((x, i) => [`${QN[i % 4]}FY${21 + Math.floor(i / 4)}`, x]);
const usdLabels = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], usdVals = [...usdLabels.slice(0, 7).map(l => SG.usdHistory[l]), ...usd.map(u => Math.round(u.tot))];
const since19 = fwdAdj;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: '25 quarters of sequential growth: US$131 m to US$452 m a quarter', unit: 'Revenue per quarter (US$ m)', x: uq.map(x => x[0]), series: [{ name: 'USD revenue', values: uq.map(x => x[1]), fmt: 'num' }], labels: 'ends', source: 'Persistent fact sheets' },
      { type: 'column', title: 'US dollar revenue: US$502 m (FY20) to US$1.65 bn; ~14-17% a year in our forecasts', unit: 'Revenue (US$ m)', x: usdLabels, series: [{ name: 'USD revenue', values: usdVals, fmt: 'num' }], labels: 'ends', source: 'Persistent fact sheets; GAM estimates FY27-29E (organic, Nagarro excluded)' },
    ] },
    { pair: [
      { type: 'line', title: 'EBIT margin: 14% to ~16%, then a band', unit: 'EBIT margin (%), company basis; Q3FY26 before the Labour Codes charge', x: QL, series: [{ name: 'EBIT margin', values: SQ.map(q => q.ebitPctExLc || q.ebitPct), fmt: 'pct' }], labels: 'all', min: 12, max: 18, source: 'Persistent fact sheets' },
      { type: 'column', title: 'Order bookings: a record US$1.15 bn in Q1FY27', unit: 'Total contract value booked (US$ m)', x: SQ.filter(q => q.tcvM).map(q => q.q), series: [{ name: 'TCV', values: SQ.filter(q => q.tcvM).map(q => q.tcvM), fmt: 'num' }], labels: 'all', source: 'Persistent fact sheets' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Q1FY27 by unit: all three up ~16% YoY; HLS flat QoQ', unit: 'USD revenue growth, Q1FY27 YoY (%)', x: X.SEGS.map(k => X.SN[k]), series: [{ name: 'YoY', values: X.SEGS.map(k => SQ.at(-1)[k + 'YoY']), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 fact sheet' },
      { type: 'column', title: `EPS: ₹${n1(EPS26ADJ)} in FY26 before one-offs; ~20% a year to FY29E`, unit: 'EPS (₹; FY22-26 reported, post-split basis)', x: 'fin.labels', from: 'FY22', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E (organic)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~10x before 2020, ${n1(F5A.med)}x median since Apr-2021, ~${Math.round(price / eps[1])}x now`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: since19.map(x => x[0]), series: [{ name: 'Forward P/E', values: since19.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, lines: [{ v: F5A.med, text: `Median since Apr-2021: ${n1(F5A.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before the FY26 one-off; GAM estimates FY27-29E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Aug 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.withTp.map(s => s.broker), `Street median (${X.tps.length} targets)`, 'GAM (base)'], series: [{ name: 'Target', values: [...X.withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (1-Jul to 4-Aug 2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.aiq, P2.tailwind, P2.verticals, P2.deals, P2.people, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
