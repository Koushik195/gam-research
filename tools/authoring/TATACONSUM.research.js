// Tata Consumer report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, India segment and lines, international, non-branded, Starbucks JV, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in TATACONSUM.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./TATACONSUM.ctx2');
const { F, V, SC, n0, n1, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, derate, SET, shortName, shortDate, SEGF, YRS, fy26, Q1, CONS, medTp, TR, C, SA, epsBase, ownDrScr } = X;
const P2 = require('./TATACONSUM.part2'), P3 = require('./TATACONSUM.part3'), P3B = require('./TATACONSUM.part3b'), P4 = require('./TATACONSUM.part4'), P4B = require('./TATACONSUM.part4b'), P5 = require('./TATACONSUM.part5'), P5B = require('./TATACONSUM.part5b'), P6 = require('./TATACONSUM.part6');
const PEAK = Math.max(...X.S.charts.price.Price.filter(([d]) => d >= '2025-10-01' && d <= X.ASOF).map(x => x[1])), fromPeak = (price / PEAK - 1) * 100;
const BL = C.businessLinesFy26;

const cover = {
  headline: 'A tea company turning into a food company, growing faster than staples peers; after the FMCG de-rating the street\'s P/E method leaves {{dcf.upside|chg}} upside: fair, not cheap',
  lead: `Tata Consumer Products (Tata group 33.8%) owns India's #1 salt and #2 tea brands, Tetley and Eight O'Clock abroad, half of Tata Starbucks, and a fast-growing set of "growth businesses" (Sampann staples, water and RTD, Capital Foods' Ching's Secret, Organic India) that rose from 8% of India sales in FY21 to ${Q1.growthBizShareOfIndiaPct}% in Q1FY27 (+${Q1.growthBizGrowthPct}% YoY). FY26 revenue was ₹${n0(fy26.totRev)} cr; Q1FY27 brought 13% India volume growth and +70bp of margin, and management guides double-digit growth and +50-70bp of margin for FY27. The price of that growth: ~₹7,200 cr paid for Capital Foods and Organic India (~5.5x sales), ₹19,000 cr of goodwill and brands and a ~7% return on equity. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${n1(X.epsCagrFwd)}% a year on FY26's ₹${n1(epsBase[2026])} before exceptional items), in line with BOBCAPS on the same reported basis. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its 12-month high) the stock trades at ${n1(peSep28)}x Sep-28E EPS against a ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. Most brokers that disclose a method use **P/E** (55-56x). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(4)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The growth businesses are real and now a third of India', p: `Sampann (+${Q1.sampannGrowthPct}%), RTD and water (+${Q1.rtdGrowthPct}%), Capital Foods (+${Q1.cfGrowthPct}%) and Organic India (+${Q1.oiGrowthPct}%) took the growth portfolio to ₹${n0(Q1.growthBizRev)} cr in Q1FY27, +${Q1.growthBizGrowthPct}%. Management guides ~30% a year; we model 30% / 24% / 20%, which lifts India revenue by ${X.AS.segments[0].growth[0]}% in FY27E and makes these lines ~${Math.round(X.growthShare(2))}% of India by FY29E.` },
    { h: 'Margins: a commodity cycle with a mix tailwind', p: 'Tea costs cut the India margin from 16.2% to 12.8% in FY25 and fell back in FY26 (15.2%); coffee did the opposite to the US business. Tea is 7-10% inflationary again, but prices went up in June, salt MRP rose ~7% and Capital Foods/Organic India earn ~49% gross margins. We model {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}, inside the +50-70bp FY27 guidance and below the 17-20% "good food business" ambition.' },
    { h: 'Growth was bought, and returns show it', p: `~₹7,200 cr for 100% of Capital Foods and Organic India (₹${n0(TR.mar26.purchaseCommitment)} cr still to pay for the last 25% of Capital Foods), ~₹250 cr a year of brand amortisation and a ~7% ROE. The deals are now growing 25-40%, but Capital Foods earned ₹104 cr in FY26 on a ₹3,881 cr price for 75%. Net cash is back to ₹${n0(TR.mar26.netCashCompany)} cr after a ₹3,000 cr rights issue.` },
    { h: 'Valuation: fair once the sector de-rating is applied', p: `Tata Consumer trades at ${n1(peFY28)}x FY28E, ${Math.abs(Math.round(X.fwdNowVsMed))}% below its ${n1(HB.med)}x forward median, slightly more than the FMCG set's ${X.pc2(SET_FACTOR)} move. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, below the ₹${n0(medTp)} median of dated street targets because the street has not applied the de-rating. A DCF at an 11.3% cost of equity gives only ₹${n0(mv('dcf').value)}: the multiple carries the valuation.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether tea price increases stick, growth businesses hold ~30% and the India margin recovers from Q1\'s sequential dip.',
    'Tea auction prices through the 2026 season and the next round of tea pricing; coffee prices for the US business and the plantations/solubles segment.',
    'Buy-out of the remaining 25% of Capital Foods (due within three years of 1-Feb-2024; ₹1,331 cr booked at Mar-26).',
    'Scale-up of the new go-to-market (separate salt, core and growth distributors) and water/RTD capacity for the next summer.',
    'Tata Starbucks: same-store sales and the path to breakeven.',
    'FMCG sector flows: the set trades ~29% below its five-year P/E medians.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const growthQ = [...Object.entries(BL.growthBizSharePct), ['Q1FY27', Q1.growthBizShareOfIndiaPct]];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Growth businesses: 8% of India sales (FY21) to ${Q1.growthBizShareOfIndiaPct}% (Q1FY27)`, unit: '% of India business revenue (company; incl. Capital Foods/Organic India exports)', x: growthQ.map(x => x[0]), series: [{ name: 'Share', values: growthQ.map(x => x[1]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 deck slide 15; Q1FY27 deck slide 11' },
      { type: 'stacked', title: 'Revenue by segment: India carries the growth in our build', unit: 'Revenue (₹ crore); FY23-26 actual (segment note), FY27-29E GAM; eliminations not shown', x: [...SA.map(a => a.fy), ...YRS], series: [['in', 'India'], ['intl', 'International'], ['nb', 'Non-branded']].map(([k, nm]) => ({ name: nm, values: [...SA.map(a => a[`${k}Rev`]), ...SEGF[k].revenue.map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `AR FY24 and FY26 note 38; GAM. FY29E: India ₹${n0(SEGF.in.revenue[2])} cr, International ₹${n0(SEGF.intl.revenue[2])} cr, Non-branded ₹${n0(SEGF.nb.revenue[2])} cr` },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 15.0% peak (FY24), 13.8% (FY26); we model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis', x: 'fin.labels', from: 'FY19', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 18, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `EPS before exceptional items: ₹10.3 (FY22) to ₹15.5 (FY26); ~${Math.round(X.epsCagrFwd)}% a year next`, unit: 'EPS before exceptional items (₹), as reported; FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [...C.eps.rows.filter(r => r.profitForPe).map(r => Math.round(r.epsReported * r.profitForPe / r.profitForEps * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in (Profit for PE / Profit for EPS); GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x), weekly; post-rights basis', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'Tata Consumer (Screener)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), ownDrScr], fmt: 'pct' }], labels: 'all', highlight: 'Tata Consumer (Screener)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (dated notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and summaries (Jul-Aug 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'CMP', 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, price, Math.round(mv('ev').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.india, P3.teaCoffee, P3.foods, P3B.international, P3B.nonBranded, P3B.starbucks, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
