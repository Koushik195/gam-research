// Britannia report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, GST
// tailwind test, biscuits and pricing, adjacencies and dairy, channels and distribution, international, moat, Q1FY27, earnings
// quality, ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in
// BRITANNIA.ctx.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./BRITANNIA.ctx');
const { F, V, SC, n0, n1, pc1, SQ, QL, Q1, price, mv, MULT, HX, sAllWk, epsSep, rating, ST, postQ1, peFY28, peSep28, SET_FACTOR, ownDr, derate, USED, shortName, shortDate, medTp, streetEps, divYield } = X;
const P2 = require('./BRITANNIA.part2'), P3 = require('./BRITANNIA.part3'), P4 = require('./BRITANNIA.part4'), P5 = require('./BRITANNIA.part5'), P6 = require('./BRITANNIA.part6'), P5b = require('./BRITANNIA.part5b');
const PEAK = 6268.8, fromPeak = (price / PEAK - 1) * 100;

const cover = {
  headline: `Volumes are back, but costs and a de-rated FMCG sector cap the multiple: at ${MULT.base}x Sep-28E EPS Britannia is worth {{dcf.tp|inr}}, about today's price. ${rating}`,
  lead: `Britannia is India's largest biscuit maker (over a third of the market by value, Good Day, Marie Gold, Milk Bikis, Tiger, NutriChoice), with ₹19,152 cr of FY26 revenue, ~25% from cake, rusk, bread, wafers, croissant and dairy, and ~6% from abroad. It is controlled (50.55%) by the Wadia group and has had a new CEO, Rakshit Hargave, since Dec-2025. After a stretch of low single-digit volume growth (~2% in Q1FY26), Q1FY27 volumes rose ~9% as the GST cut's dual-pricing hangover ended; but palm oil, sugar, milk and fuel costs are rising and only half was recovered. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its Sep-2024 peak) the stock trades at ${n1(peSep28)}x Sep-28E EPS. The street values Britannia on **P/E (47-50x)**. We forecast EPS of ₹${n0(F.eps[0])} / ${n0(F.eps[1])} / ${n0(F.eps[2])} for FY27-29E; FY28E is ${Math.abs(Math.round((F.eps[1] / streetEps('FY28E') - 1) * 100))}% below the median of the broker estimates we could read (PL, Emkay, BOBCAPS) (₹${n1(streetEps('FY28E'))}). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (Britannia's ${n1(HX.med)}x forward median since 2021 × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume growth is back, for now', p: `Tonnage grew ~2% in Q1FY26, ~5.5% in Q4FY26 and ~9% in Q1FY27, with June exiting at mid-teens growth. The GST cut (18% → 5%, Sep-2025) was given to consumers as extra biscuits in ₹5/₹10 packs, and the dual-pricing mess that cost wholesale and rural share ended in June. We model revenue growth of +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}: ~8% volume plus 2-3% price.` },
    { h: 'Margins: the cost cycle has turned against it', p: `Gross margin rose to 41.5% in Q1FY27 on cheap covers, but spot palm oil (+20%), sugar, milk, laminates and LPG (~1.5x February) are higher and only half was priced in; advertising is growing faster than sales under the new CEO. We take the EBITDA margin down to {{F.ebitdaMargin.0|pct}} in FY27E (FY26 18.3%) and back to {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}, below the street's 18.5-19%.` },
    { h: 'A cash machine run for its owners', p: `ROCE ~56%, capex ~1-2% of revenue, negative working capital, ~85% payout (FY26 ₹90.50 a share). The flip side: ₹1,380 cr of bank debt left over from paying bonus debentures and big dividends in FY20-22, a ₹65 cr brand royalty to a Wadia company, a ₹260 cr deposit with the parent in FY25, and three CEOs in four years.` },
    { h: 'Valuation: fair, not cheap', p: `Britannia's trailing P/E is ${pc1(ownDr)} below its five-year median, but the FMCG sector is ${Math.abs(SET_FACTOR)}% below its own. Our house rule applies the sector move to Britannia's ${n1(HX.med)}x forward median: ${MULT.base}x, {{dcf.tp|inr}}. The brokers' 47-50x multiples (targets ₹5,851-6,700) assume the old valuation comes back; the DCF at an 11.3% cost of equity (₹${n0(mv('dcf').value)}) says the price already pays for a lot of growth. Dividend yield ~${n1(divYield)}%.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'GREEN' }, { k: 'Governance', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volume growth on the weak Sep-2025 base, the 1.5-2% price step-up, and gross margin as costlier sugar, palm oil and milk reach the P&L.',
    'Input costs: palm oil, sugar (festive season), milk, wheat (El Niño and the rabi crop) and LPG/PNG prices after the West Asia war.',
    'The new CEO\'s "future platforms": a health and wellness (protein) range, quick-commerce-only launches and any acquisition.',
    'International: return to growth from Q2FY27 as West Asia shipping normalises and North America is supplied from Mundra.',
    'FY27 dividend (May-2027) and any change in debt or treasury; related-party transactions in the FY27 annual report.',
  ],
};

const sortedPeers = [...USED].sort((a, c) => derate[c] - derate[a]);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Net sales: +9.5% in Q1FY27, this time led by volume (Q1FY26 +10% was mostly price)', unit: 'Consolidated net sales (₹ crore)', x: QL, series: [{ name: 'Net sales', values: SQ.map(q => q.netSales), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company presentations' },
      { type: 'column', title: 'Volume growth: 2% → 5.5% → 9%', unit: 'Tonnage growth YoY (%), as disclosed', x: ['Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Volume growth', values: [2, 5.5, 9], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Earnings calls (Aug-2025 per Emkay, May-2026, Aug-2026)' },
    ] },
    { pair: [
      { type: 'line', title: 'Gross margin 41.5%, EBITDA margin 16.8% in Q1FY27', unit: '% of revenue', x: QL, series: [{ name: 'Gross margin (company)', values: SQ.map(q => q.grossMarginPct ?? null), fmt: 'pct' }, { name: 'EBITDA margin (Screener)', values: SQ.map(q => q.ebitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 14, max: 45, source: 'Emkay (company data); Screener.in' },
      { type: 'column', title: 'EPS: ~6% a year FY21-26 (pre-exceptional), ~10% a year on our numbers', unit: 'EPS (₹); FY27-29E = GAM', x: 'fin.labels', from: 'FY20', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x now vs a ${n1(HX.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x)', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates FY27-28E' },
      { type: 'hbar', title: `FMCG de-rated ${Math.abs(SET_FACTOR)}%; Britannia ${pc1(ownDr)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Britannia'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => Math.round(derate[s] * 10) / 10), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Britannia', source: 'Screener.in P/E series; asof-peers.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.filter(s => s.tp).map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.filter(s => s.tp).map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (May-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'GAM target', 'CMP', 'EV/EBITDA', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, V.tp, price, Math.round(mv('ev').value), SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.biscuits, P3.adjacencies, P3.channels, P3.international, P3.moat, p.financials, p.margins, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5b.valuationMore] }, P5b.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
  _unused: { postQ1, medTp, streetEps },
};
