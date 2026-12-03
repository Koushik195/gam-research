// Zydus Wellness report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, summer brands, food brands, Everyuth and RiteBite, Comfort Click, moat, Q1FY27, earnings quality,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in
// ZYDUSWELL.ctx.js / ctx2.js / ctx3.js. Forecast and valuation figures are live tokens ({{...}}) or computed from the model.
const X = require('./ZYDUSWELL.ctx3');
const { C, F, V, SC, n0, n1, pc1, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, dated, peFY27, peFY28, peSep28, SET_FACTOR, derate, SET, shortName, shortDate, YRS, FY26, Q1, BS, medTp, epsBase, epsAdj, ownDr, netDebt, netDebt26, ndToEbitda, BL, build, SENS, fromPeak, epsCagrFwd, r10, ACQ, AMORT } = X;
const P2 = require('./ZYDUSWELL.part2'), P3 = require('./ZYDUSWELL.part3'), P3B = require('./ZYDUSWELL.part3b'), P4 = require('./ZYDUSWELL.part4'), P4B = require('./ZYDUSWELL.part4b'), P5 = require('./ZYDUSWELL.part5'), P5B = require('./ZYDUSWELL.part5b'), P6 = require('./ZYDUSWELL.part6');
const GD = C.growthDisclosures, EY = [2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029], lab = y => `FY${String(y).slice(2)}${y > 2026 ? 'E' : ''}`;

const cover = {
  headline: 'Leaders in small wellness niches, now half an online supplements business bought with debt; the EPS recovery is in the price and the sector has de-rated around it: {{dcf.upside|chg}} to our target',
  lead: `Zydus Wellness (Zydus Lifesciences 57.6%) owns Sugar Free, Glucon-D, Nycil, Complan, Everyuth, Nutralite and RiteBite Max Protein, and since 29-Aug-2025 Comfort Click, a UK online seller of supplements bought for ₹${n0(ACQ.comfortClick.cost)} cr, all of it borrowed. FY26 revenue was ₹${n0(FY26.revenue)} cr (+46%; +2.4% without Comfort Click) and EPS before one-offs ₹${n1(epsBase[2026])}, down from ₹${n1(epsBase[2025])}: two wet summers cut the high-margin summer brands by 18.8%, and the deal brought ₹${n0(FY26.financeCost)} cr of interest and ₹${n0(FY26.brandAmortisation)} cr of brand amortisation. Q1FY27: revenue +67%, EBITDA +55%, net profit −7%. Net debt is ₹${n0(netDebt26)} cr, ${n1(ndToEbitda[0])}x FY26 EBITDA. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (₹${n1(epsAdj[2027])} / ${n1(epsAdj[2028])} / ${n1(epsAdj[2029])} before brand amortisation), in line with Motilal Oswal on the same basis. At ₹${n0(price)} the stock trades at ${n1(peFY28)}x FY28E, right on its ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its medians. The street talks in **P/E** (Anand Rathi 30x; Motilal Oswal's sum of the parts "implies 30x"). Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median × the FMCG sector factor of ${(1 + SET_FACTOR / 100).toFixed(3)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}. The answer is sensitive to the EPS basis: ₹${n0(SENS.adj.value)} on the company's adjusted EPS and ₹${n0(SENS.norm.value)} if the history is also restated at a normal tax rate.`,
  arguments: [
    { h: 'The core is not growing; the weather decides the year', p: `Domestic sales grew ${GD.fy26.domestic}% in FY26 and ${GD.q1fy27.domestic}% in Q1FY27. Glucon-D and Nycil, about a quarter of the core and its best margins, fell ${Math.abs(GD.fy26.seasonal)}% and ${Math.abs(GD.q1fy27.seasonal)}%; Complan has 4% of a category that shrank 7.7%. Skin and hair care (+35%) and RiteBite (+50% or more) are growing fast but are still a fifth of the core. Our core margin of ${BL.marginPct.core.join('% / ')}% needs a normal 2027 summer.` },
    { h: 'Comfort Click is the growth, and it was bought with debt', p: `${Math.round(build.comfortClick[0] / F.sales[0] * 100)}% of FY27E revenue, growing ~25% like-for-like at a 14-15% margin, with 75-80% of sales through Amazon. It cost ~11.5x EBITDA and earns ~5% after tax on the price; it adds to EPS only because the euro loan costs ~3%. Net debt falls from ${n1(ndToEbitda[0])}x to ${n1(ndToEbitda[3])}x EBITDA by FY29E in our model, and ~₹2,100 cr still has to be refinanced by FY29.` },
    { h: 'Which EPS? Amortisation and tax now cost ~₹9 a share', p: `Reported EPS carries ~₹${n0(AMORT)} cr a year of brand amortisation (₹6.2 a share before tax) and, from FY27, a ~26% tax rate after five years near zero. The company and Motilal Oswal add the amortisation back; Anand Rathi and Sharekhan do not. We use reported EPS before one-offs in the history and the forecasts alike and show the other bases as sensitivities.` },
    { h: 'Valuation: its own multiple, minus the sector\'s de-rating', p: `The stock is at ${n1(peFY28)}x FY28E against a ${n1(HB.med)}x five-year forward median (${pc1(ownDr)}); the FMCG set is ${pc1(SET_FACTOR)} against its medians. The house rule gives ${MULT.base}x and {{dcf.tp|inr}}, against a street median of ₹${n0(medTp)}. EV/EBITDA (₹${n0(mv('ev').value)}) says fairly priced; the DCF (₹${n0(mv('dcf').value)}) says dear. No basis we tested gives enough upside for a BUY.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'AMBER' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): a seasonally weak quarter; watch non-summer domestic growth on the GST-hit base, Comfort Click\'s growth and margin, and net debt at September.',
    'The 2027 summer (March-June 2027): Glucon-D and Nycil after two wet seasons; the single largest swing in FY28E profit.',
    'Comfort Click disclosure, promised "by the end of the year": country, channel and margin data would let the market judge the deal.',
    'Debt: repayment from cash flow, the euro-rupee rate and EURIBOR; any equity issue or refinancing of the three-year euro loan.',
    'RiteBite Max Protein\'s scale-up towards the ₹500 cr the CEO calls possible, and Complan\'s new formats.',
    'FMCG sector flows: the set trades ~28% below its five-year P/E medians.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const NDL = [['Mar-24', 11], ['Mar-25', 78], ['Mar-26', Math.round(netDebt26)], ...YRS.map((y, i) => [`Mar-${y.slice(2, 4)}E`, Math.round(netDebt[i + 1])])];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'hbar', title: 'At home, the summer brands fell and the rest grew', unit: 'Revenue growth YoY (%), company disclosure', x: ['Summer brands', 'Food and nutrition', 'Skin and hair care', 'Total domestic', 'International (like-for-like)'], series: [{ name: 'FY26', values: [GD.fy26.seasonal, GD.fy26.foodNutrition, GD.fy26.skinHair, GD.fy26.domestic, GD.fy26.internationalLfl], fmt: 'pct' }, { name: 'Q1FY27', values: [GD.q1fy27.seasonal, GD.q1fy27.foodNutrition, GD.q1fy27.skinHair, GD.q1fy27.domestic, GD.q1fy27.internationalLfl], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation slide 43; Q1FY27 presentation slide 42' },
      { type: 'stacked', title: `Comfort Click: ${Math.round(build.comfortClick[0] / F.sales[0] * 100)}% of FY27E revenue`, unit: 'Revenue (₹ crore); FY26 has Comfort Click for seven months; FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Core business', values: [2709, BL.base.core, ...build.core].map(Math.round), fmt: 'num' }, { name: 'Comfort Click', values: [0, BL.base.comfortClick, ...build.comfortClick].map(Math.round), fmt: 'num' }], source: 'AR FY26 note 45B; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 23% before Heinz, 12.9% in FY26; we model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis', x: 'fin.labels', from: 'FY16', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 8, max: 26, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `EPS: ₹${n1(epsBase[2025])} in FY25, ₹${n1(epsBase[2026])} in FY26, ₹${n1(F.eps[1])} in FY28E; ₹${n1(epsAdj[2028])} before brand amortisation`, unit: '₹ per share before exceptional items; FY27-29E = GAM', x: EY.map(lab), series: [{ name: 'Reported basis', values: EY.map(y => +n1(epsBase[y])), fmt: 'n1' }, { name: 'Before brand amortisation', values: EY.map(y => +n1(epsAdj[y])), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company presentations; GAM' },
    ] },
    { pair: [
      { type: 'column', title: `Net debt: ₹78 cr to ₹${n0(netDebt26)} cr in a year`, unit: '₹ crore; borrowings incl. leases less cash and liquid funds (Mar-26 on incl. deferred consideration); FY27-29E GAM', x: NDL.map(x => x[0]), series: [{ name: 'Net debt', values: NDL.map(x => x[1]), fmt: 'num' }], labels: 'all', source: 'Screener.in; AR FY26; GAM estimates' },
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E, on its ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before exceptional items (x), weekly; post-split basis', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E; Zydus Wellness has not de-rated`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%); Zydus Wellness on its forward P/E (trailing EPS is depressed)', x: [...sortedPeers.map(shortName), 'Zydus Wellness (forward)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), Math.round(ownDr * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Zydus Wellness (forward)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js; GAM' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street, cross-checks and scenarios', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...dated.map(s => `${s.broker} (${shortDate(s.date)})`), 'DCF', 'EV/EBITDA', 'Bear case', 'Bull case', 'GAM (base)'], series: [{ name: 'Value', values: [...dated.map(s => s.tp), Math.round(mv('dcf').value), Math.round(mv('ev').value), SC.bear.tp, SC.bull.tp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes (Nov-2025 to Aug-2026); GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.seasonal, P3.food, P3.engines, P3B.comfortClick, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
