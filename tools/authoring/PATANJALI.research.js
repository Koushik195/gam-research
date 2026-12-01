// Patanjali Foods report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, edible oils & plantations, foods, HPC, related parties, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in PATANJALI.ctx.js / ctx2.js.
// Forecast and valuation figures are live tokens ({{...}}) or computed from the model. As of 30-Sep-2026.
const X = require('./PATANJALI.ctx2');
const { F, V, SC, n0, n1, price, mv, MULT, HB, sBaseWk, epsSep, rating, withTp, peFY28, peSep28, SET_FACTOR, derate, SET, shortName, shortDate, SEGF, YRS, SA, Q1, TR, BL, epsBase, ownDrScr, k, C } = X;
const P2 = require('./PATANJALI.part2'), P3 = require('./PATANJALI.part3'), P3B = require('./PATANJALI.part3b'), P4 = require('./PATANJALI.part4'), P4B = require('./PATANJALI.part4b'), P5 = require('./PATANJALI.part5'), P5B = require('./PATANJALI.part5b'), P6 = require('./PATANJALI.part6');
const PEAK = Math.max(...X.S.charts.price.Price.filter(([d]) => d >= '2025-10-01' && d <= X.ASOF).map(x => x[1])), fromPeak = (price / PEAK - 1) * 100;

const cover = {
  headline: 'An edible-oil refiner with good FMCG pieces, de-rated hard; the street\'s P/E method and the sector factor give {{dcf.upside|chg}} upside, but governance and cash flows argue for a small position',
  lead: `Patanjali Foods (Patanjali group 68.25%) sells ~₹29,000 cr of edible oil a year (Ruchi Gold, Mahakosh, Nutrela), is building what it says is the industry's largest oil palm programme (${n0(Q1.plantationAreaHa)} ha planted of 6.63 lakh allocated) and owns an FMCG arm bought from its promoter: foods, biscuits, Nutrela soya and home & personal care (₹${n0(BL.hpc)} cr). Oils are 72% of revenue at a 2-4% margin; FMCG earns 6-19%. FY26 reported EPS of ₹16.68 included a ₹788 cr tax credit; before one-offs it was ₹${n1(epsBase[2026])}, down 11%. Q1FY27 brought record edible-oil margins (5.2%) but a loss in staples and an FMCG margin of 6.5%, and the 24-Sep duty cut now threatens oil inventories. We forecast EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} for FY27-29E (~${n1(X.epsCagrFwd)}% a year), well below the street. At ₹${n0(price)} (${Math.abs(Math.round(fromPeak))}% below its 12-month high) the stock trades at ${n1(peSep28)}x Sep-28E EPS against a ${n1(HB.med)}x forward median since 2021; the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. The dated note that discloses a method uses **P/E**. Applying **${MULT.base}x to Sep-28E EPS of ₹${n1(epsSep.base)}** (the ${n1(HB.med)}x median × the sector factor of ${k.toFixed(3)}) gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks are lower: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Mostly a commodity business, priced by duties', p: `Edible oils are ~72% of revenue and earned 0.5% to 5.9% EBITDA margins over FY22-26, set by global prices and three duty changes in two years. Q1FY27's 5.2% came from inventory gains; the 24-Sep-2026 duty cut works the other way. We model ${X.AS.segments[0].marginPct.join('% / ')}%.` },
    { h: 'The FMCG pieces are good, the food portfolio is not', p: `HPC (~19% margin in Q1FY27), biscuits (15%) and Nutrela (18%) are real businesses; the food portfolio fell from ₹937 cr of EBITDA (FY24) to ₹459 cr (FY26) and staples lost ₹${-Q1.staplesEbitda} cr in Q1FY27. FMCG reaches ${n1(X.segShare('fmcg', 2))}% of revenue and ~${Math.round(X.segEbitdaShare('fmcg', 2))}% of segment EBITDA by FY29E in our model.` },
    { h: 'The promoter link cuts both ways', p: `Patanjali Ayurved has sold or contracted to sell the company ₹2,600 cr of businesses and plants since 2021, licenses it the brand (₹123 cr of royalties in FY26) and received a ₹600 cr advance in FY26; a ₹20 cr subsidiary advance skipped audit-committee approval. ${C.governance.pledgeJun26.encumberedPctOfPromoter}% of promoter shares are under non-disposal undertakings.` },
    { h: 'Valuation: cheap on history, not on cash flows', p: `FY28E P/E is ${n1(peFY28)}x, ${Math.abs(Math.round(X.fwdNowVsMed))}% below the ${n1(HB.med)}x median, more than the sector's de-rating; the rule gives ${MULT.base}x and {{dcf.tp|inr}}, below the street's ₹${n0(Math.min(...withTp.map(s => s.tp)))}-${n0(Math.max(...withTp.map(s => s.tp)))}. EV/EBITDA (₹${n0(mv('ev').value)}), a peer SOTP (~₹${n0(X.sotpVal)}) and the DCF (₹${n0(mv('dcf').value)}) are all lower.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' }, { k: 'Balance sheet', v: 'GREEN' }, { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' }, { k: 'Competitive position', v: 'AMBER' }, { k: 'Governance', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): edible-oil inventory effect of the 24-Sep duty cut; whether staples return to profit and FMCG margins recover from 6.5%.',
    'Vegetable-oil prices and any further duty changes; the kharif oilseed crop and the monsoon\'s effect on food inflation.',
    'The YEIDA biscuit-plant deal with Patanjali Ayurved (₹750 cr; approval due within six months of the advance) and the pending SEBI settlement.',
    'Oil palm: area moving into prime yield; fresh fruit bunch volumes and prices after the duty cut.',
    'Ashav Advisory award (Delhi High Court) and any promoter share sales.',
    'FMCG sector flows: the set trades ~28% below its five-year P/E medians.',
  ],
};

const sortedPeers = [...SET].sort((a, c) => derate[c] - derate[a]);
const SEGH = SA.map(a => a.fy), segEb = key => [...SA.map(a => Math.round(a[`${key}Ebitda`])), ...SEGF[key].adjEbitda.map(Math.round)];
const EPSX = ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Revenue by segment: oils dominate; FMCG grew from ₹1.7k cr to ₹11.2k cr through promoter deals', unit: 'Segment revenue (₹ crore); FY22-26 actual, FY27-29E GAM; edible oils gross of inter-segment sales', x: [...SEGH, ...YRS], series: [['eo', 'Edible oils'], ['fmcg', 'FMCG']].map(([kk, nm]) => ({ name: nm, values: [...SA.map(a => Math.round(a[`${kk}Rev`])), ...SEGF[kk].revenue.map(Math.round)], fmt: 'num' })), minLabel: 1e9, source: `AR segment notes; GAM. FY29E: edible oils ₹${n0(SEGF.eo.revenue[2])} cr, FMCG ₹${n0(SEGF.fmcg.revenue[2])} cr` },
      { type: 'column', title: 'Segment EBITDA: FMCG larger than oils in three of the last four years; oils swing with prices and duties', unit: 'Segment EBITDA (₹ crore); FY27-29E GAM', x: [...SEGH, ...YRS], series: [{ name: 'Edible oils', values: segEb('eo'), fmt: 'num' }, { name: 'FMCG', values: segEb('fmcg'), fmt: 'num' }], labels: 'none', source: 'AR segment notes; GAM' },
    ] },
    { pair: [
      { type: 'line', title: 'EBITDA margin: 4-6%, tied to oil prices; we model {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}', unit: 'EBITDA margin on revenue (%), Screener basis', x: 'fin.labels', from: 'FY21', series: [{ name: 'EBITDA margin', ref: 'fin.ebitdaMargin', fmt: 'pct' }], labels: 'all', min: 0, max: 8, source: 'Screener.in; GAM estimates' },
      { type: 'column', title: `EPS before one-offs: ₹9.1 (FY22) to ₹${n1(epsBase[2026])} (FY26); ~${Math.round(X.epsCagrFwd)}% a year next`, unit: 'EPS before one-offs (₹, post-bonus); FY27-29E = GAM', x: [...EPSX, ...YRS], series: [{ name: 'EPS', values: [...EPSX.map(fy => Math.round(epsBase[2000 + +fy.slice(2)] * 10) / 10), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26; GAM' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(peFY28)}x on FY28E vs a ${n1(HB.med)}x median since 2021`, unit: 'Price ÷ next full-year EPS before one-offs (x), weekly; post-bonus basis', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs; GAM estimates FY27-28E' },
      { type: 'hbar', title: `The FMCG set trades ${Math.abs(SET_FACTOR)}% below its five-year P/E (median)`, unit: 'Trailing P/E at the 30-Sep-2026 close vs five-year median (%)', x: [...sortedPeers.map(shortName), 'AWL (edible oils)', 'Patanjali (Screener)'], series: [{ name: 'vs median', values: [...sortedPeers.map(s => derate[s]), derate.AWL, ownDrScr], fmt: 'pct' }], labels: 'all', highlight: 'Patanjali (Screener)', source: 'Screener.in P/E series; asof-peers.js; sector-factor.js' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (dated notes standing on 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => `${s.broker} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker summaries (Mar-Jun 2026); GAM Research' },
      { type: 'hbar', title: 'Target, cross-checks and scenarios', unit: '₹ per share', x: ['DCF', 'Bear case', 'Peer SOTP', 'CMP', 'EV/EBITDA', 'GAM target', 'Bull case'], series: [{ name: 'Value', values: [Math.round(mv('dcf').value), SC.bear.tp, X.sotpVal, price, Math.round(mv('ev').value), V.tp, SC.bull.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM target', source: 'GAM Research' },
    ] },
  ],
};

const valuation = { ...P5.valuation, blocks: [...P5.valuation.blocks, ...P5B.valuationTail] };
module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.edibleOils, P3.foods, P3.hpc, P3B.related, P3B.moat, p.financials, p.margins, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4B.governance, P4B.forecasts, P5.street, valuation, P5B.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
