// KPITTECH report, part B: cover, story in charts, and the merger of part2-4b (business, the fall, industry and ER&D peers,
// segments, deals, people and AI, margins, moat, guidance record, earnings quality, ownership, governance, forecasts, street,
// valuation, risks, glossary, statement notes). Shared inputs in KPITTECH.ctx.js. Forecast and valuation figures are live
// tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./KPITTECH.ctx');
const { V, n0, n1, pc1, SQ, Q1, FY26, FY25, price, eps, epsSep28, peMult, HB, HBRK, F5, OWN, PRE, rating, medTp, usd, usdGrowth, chartLong, nSell, nHold, nBuy, ST, withTp, stEps, SENSV, streetMult } = X;
const P2 = require('./KPITTECH.part2'), P3 = require('./KPITTECH.part3'), P4 = require('./KPITTECH.part4');
const gap28 = (eps[1] / stEps('FY28E') - 1) * 100, pxSep28 = price / epsSep28;

const cover = {
  headline: `A specialist caught in the car industry's R&D cuts, priced as if the boom never happened: ${rating} at ${peMult}x Sep-28E earnings on the house rule, with a regime-break flag (post-break row ₹${n0(SENSV[3].v)}, still a ${X.ratingFor(SENSV[3].up)})`,
  lead: `KPIT Technologies writes the software inside cars and trucks for global OEMs (US$${n1(FY26.usdM)} m revenue in FY26; Europe ~50%, two clients ${FY26.twoClientsPct}%). The stock fell from ₹1,209 at end-2025 to ₹${n0(price)} on 30-Sep-2026 (−59%): growth had stalled (FY26 ~3% CC), Q3FY26 missed, the Feb-2026 AI sell-off hit all of Indian IT, then Honda cancelled its EV platforms, KPIT's two largest SDV programmes ended and a profit warning (1-Jul) showed Q1FY27 revenue −3.6% QoQ CC and EBITDA ${Q1.ebitdaCoPct}%. We model USD revenue ${usdGrowth.map(g => pc1(g)).join(' / ')} in FY27-29E and EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])}, ${n1(Math.abs(gap28))}% ${gap28 < 0 ? 'below' : 'above'} the street for FY28E. The street values KPIT on **P/E on FY28E** (20-22x; ${nBuy} Buy/Add, ${nHold} Hold, ${nSell} Reduce/Underweight). The house rule takes KPIT's own median one-year-forward P/E since Apr-2021 (${n1(HB.med)}x, on EPS before one-offs) and cuts it by the IT sector's ${n1(Math.abs(F5.pe))}% five-year de-rating: ${peMult}x Sep-28E EPS of ₹${n1(epsSep28)} = **{{dcf.tp|inr}}** ({{dcf.upside|chg}}). The five-year history was written during the SDV boom; since Feb-2026 the stock has traded at a median ${n1(HBRK.med)}x, which with its own factor gives ${SENSV[3].m}x and ₹${n0(SENSV[3].v)}.`,
  arguments: [
    { h: 'The fall was mostly the multiple', p: `From end-2025 to 30-Sep-2026 the trailing P/E fell from ~43x to ~23x while trailing EPS fell ~25%. The market has re-classed KPIT from a growth stock (40-65x forward in FY24-26) to an ordinary ER&D firm. At ₹${n0(price)} it trades at ${n1(price / eps[0])}x our depressed FY27E and ${n1(pxSep28)}x Sep-28E, close to its FY20-21 forward median (${n1(PRE.med)}x), but only if our recovery numbers hold.` },
    { h: 'The damage is real and concentrated', p: `Two programmes at the two largest clients ended or were cancelled; Japan-Korea-China revenue fell 30% YoY in Q1FY27; European OEMs demand 30-40% lower costs and management calls that pressure "structural". FY26 growth came from Caresoft (₹${n0(FY26.caresoftRevCr)} cr); organic revenue was flat. We assume no growth in FY27E (USD ${pc1(usdGrowth[0])}) and a margin recovery to only ~20% (company basis) by FY29E, below the 22-24% management aim.` },
    { h: 'There is a base to recover from', p: `Trucks and off-highway grew 29% YoY in Q1FY27; the US grew 10.5% QoQ; deal wins were US$${n0(FY26.tcvUsdM)} m in FY26; KPIT made ₹1,000-1,400 cr of operating cash a year in FY24-26 and pays a third of profit as dividends. Management promises growth back by Q4FY27; it warned early (1-Jul) rather than at the results.` },
    { h: `Valuation: the rule gives ${peMult}x; the market pays ~${Math.round(pxSep28)}x`, p: `KPIT's trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median while the nine IT peers are ${Math.abs(F5.pe).toFixed(1)}% below theirs; the rule credits back the KPIT-specific part. The street's ${streetMult}x FY28E on our EPS gives ~₹${n0(X.streetAtOurs)}; the street's median target is ₹${n0(medTp)}. ${SENSV.filter(r => X.ratingFor(r.up) === rating).length} of the ${SENSV.length} valuation rows give a ${rating}; the exceptions are KPIT's own five-year move (${SENSV[6].m}x, ${X.ratingFor(SENSV[6].up)}) and its pre-boom FY20-21 history (${SENSV[7].m}x, ${X.ratingFor(SENSV[7].up)}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'RED' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): management guided revenue "in the same range" as Q1; is this the bottom, and does the margin move up from 17.2%?',
    'H2FY27 delivery: return to sequential growth by Q4FY27 and conversion of the US$257 m Q1 deal wins.',
    'Top-two clients: BMW\'s and the Japanese client\'s R&D budgets for 2027; any new programme cut would hit FY28E.',
    'Qorix: production wins for its middleware, or continued losses (₹14 cr in Q1FY27).',
    'The wage hike (deferred and staged) and the Caresoft deferred payment (₹526 cr due within FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const L = SQ.labels, long = chartLong;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `US dollar revenue per quarter: US$185 m (Q4FY26) → US$${n1(Q1.usdM)} m`, unit: 'US$ m', x: L, series: [{ name: 'USD revenue', values: SQ.usdM, fmt: 'n1' }], labels: 'all', min: 150, source: 'Company; Choice, MOSL (FY25 quarters derived from YoY growth)' },
      { type: 'line', title: `EBIT margin: ~17% for two years, ${SQ.ebitPct.at(-1)}% in Q1FY27`, unit: 'EBIT margin (%, company)', x: L, series: [{ name: 'EBIT margin', values: SQ.ebitPct, fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Company; Choice' },
    ] },
    { pair: [
      { type: 'hbar', title: `Who pays: two clients ${FY26.twoClientsPct}% of FY26 revenue`, unit: 'FY26 revenue (₹ crore)', x: ['Two largest clients', 'All other clients'], series: [{ name: 'FY26', values: [Math.round(FY26.twoClientsCr), Math.round(FY26.revenueCr - FY26.twoClientsCr)], fmt: 'num' }], labels: 'all', source: 'AR FY26 note 44.3 (clients not named)' },
      { type: 'column', title: `US dollar revenue: US$${n0(FY25.usdM)} m (FY25), US$${n0(FY26.usdM)} m (FY26); FY27E lower`, unit: 'Revenue (US$ m)', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'USD revenue', values: [FY25.usdM, Math.round(FY26.usdM), ...usd.map(u => Math.round(u.tot))], fmt: 'num' }], labels: 'all', source: 'Company; GAM estimates FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: `EPS: FY28E (₹${n1(eps[1])}) only regains FY25's level before one-offs (₹${n1(FY25.epsPreExc)})`, unit: 'EPS (₹, reported; forecasts GAM)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates FY27-29E' },
      { type: 'line', title: 'Constant-currency growth QoQ (%): from +4.7% to −3.6%', unit: 'CC QoQ (%)', x: L, series: [{ name: 'CC QoQ', values: SQ.ccQoQ, fmt: 'pct' }], labels: 'all', source: 'Company; Choice' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since listing: ~15x (FY20-21), 41-65x (FY24-26), ${n1(long.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x; FY25-26 before one-offs)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: peMult, text: `Our multiple: ${peMult}x`, color: '#cf8f1f' }, { v: PRE.med, text: `FY20-21 median: ${n1(PRE.med)}x`, color: '#7a7a7a' }], source: 'Screener.in weekly prices (every fifth week); actual EPS, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (/PDF/.test(s.verified || '') ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (Jul-Aug 2026); * summary or press report, not verified against the note; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.deals, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
