// NALCO report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// alumina, aluminium, costs and expansion, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street,
// valuation, verdict, glossary, statement notes). Shared inputs in NATIONALUM.ctx.js; forecast and valuation figures are
// live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./NATIONALUM.ctx');
const { C, F, A, V, BL, SA, SQ, n0, n1, pc, price, mv, MULT, OWN, evMove, ebitdaSep, ncSep, rating, medTp, evSeries, evNowFy28, peNowFy28, ST } = X;
const P2 = require('./NATIONALUM.part2'), P3 = require('./NATIONALUM.part3'), P4 = require('./NATIONALUM.part4'), P5 = require('./NATIONALUM.part5'), P6 = require('./NATIONALUM.part6');
const nc = `plus ₹${n0(ncSep)} cr of net cash`;

const cover = {
  headline: 'World-class costs, peak-cycle prices: we value NALCO on what it earns at ~$3,100 aluminium, and the street pays more',
  lead: `NALCO mines bauxite, refines alumina and smelts aluminium in Odisha at some of the lowest costs in the world, with no debt. But its two prices, the LME and spot alumina, set its profit: EBITDA went from ₹2,340 cr (FY23) to ₹7,928 cr (FY26), and Q1FY27 was a record (₹2,708 cr) at an LME of ~$3,577 inflated by the Gulf war. Since then LME has fallen to ~$3,200, caustic soda, coke and fuel oil cost more, and wages rise from January. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E. The street values NALCO on **EV/EBITDA on FY28E** (5-6.5x plus net cash). Our multiple is derived, not picked: the stock's own one-year-forward EV/EBITDA median since Apr-2021 (${n1(OWN.med)}x), moved by the non-ferrous peers' ${pc(evMove)} against their five-year medians, gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${nc} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: DCF ₹${n0(mv('dcf').value)}, P/E ₹${n0(mv('pe').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A low-cost producer that cannot set its price', p: `NALCO's bauxite and alumina sit at the bottom of the global cost curve (alumina cash cost ~₹19,000-21,000 a tonne), so it earns money even at $330 alumina. But metal is priced off the LME every few days and alumina is sold in spot tenders: NALCO is a price-taker on ~99% of revenue. Volume is capped at ~0.47 Mt of metal until the new smelter (end-2030).` },
    { h: 'Q1FY27 was a peak, not a new base', p: `Q1FY27 EBITDA margin was 51% at an LME of ~$3,577 and a domestic premium of ~$110 (vs ~$60), both war-driven. LME was ~$3,200 by September, metal cost rose to ~₹1,70,000 a tonne (from ₹1,57,000) and the pay revision lands in Jan-2027. Our FY27E EBITDA of ₹{{F.ebitda.0|num}} cr already assumes ~$3,100 in H2; FY28E ₹{{F.ebitda.1|num}} cr at $3,100 flat.` },
    { h: 'Growth is alumina into a surplus market; the smelter is 2030', p: `The 5th stream (1 Mtpa, ₹5,600 cr) lifts alumina sales from 1.45 Mt to ${n1(BL.aluminaKt[2] / 1000)} Mt by FY29E in our model, but CRU sees the alumina market in surplus and management expects alumina at 11-12% of LME (~$350). The 0.5 Mtpa smelter and 1,080 MW power JV (~₹24,000 cr NALCO share) will absorb most of the cash pile by FY31 before earning anything.` },
    { h: 'Valuation: cheap on the street\'s multiples, full on its own history', p: `At ₹${n1(price)} NALCO trades at ${n1(evNowFy28)}x FY28E EV/EBITDA (net cash at Mar-26) and ${n1(peNowFy28)}x FY28E EPS, well above its ${n1(OWN.med)}x median since 2021: the market already pays a high multiple for high-cycle earnings. The street (median target ₹${n0(medTp)}) applies 5-6.5x; our derived ${MULT.base}x matches the India multiple in our Hindalco initiation.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): alumina at ~$370 vs LME down ~10% from Q1.',
    '5th alumina stream: mechanical completion (targeted end-Sep 2026) and first production (Nov-Dec 2026).',
    'Board approval of the 0.5 Mtpa smelter DPR (targeted Oct-Nov 2026) and the cost figure attached to it.',
    'LME and the domestic premium as Gulf smelters restart (management: by Q4FY27); alumina spot tenders.',
    'Pottangi bauxite mine access road (local protests); captive coal EC for 4.8 Mt; pay revision from Jan-2027.',
    'Any Government offer for sale (holding 51.28%, close to the 51% floor).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = SA.map(a => a.fy), fyAll = [...fyH, ...F.years];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'EBITDA follows prices, not volumes', unit: 'EBITDA (₹ crore)', x: fyAll, series: [{ name: 'EBITDA', values: [...SA.map(a => a.ebitda), ...F.ebitda.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated); GAM estimates FY27-29E' },
      { type: 'line', title: 'The LME: $2,202 in FY24, $2,767 in FY26; we assume $3,100-3,250', unit: 'LME aluminium, fiscal-year average (US$/t)', x: fyAll, series: [{ name: 'LME aluminium', values: [...SA.map(a => a.lmeUsd), ...BL.lmeUsd], fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26 (LME averages); GAM assumptions FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Alumina realisation: $390 to $670 and back to $330 in nine quarters', unit: 'NALCO alumina realisation (US$/t)', x: SQ.map(q => q.q), series: [{ name: 'Alumina', values: SQ.map(q => q.aluminaUsd), fmt: 'num' }], labels: 'all', source: 'PL Capital (3-Aug-2026, from company data)' },
      { type: 'column', title: 'Aluminium segment profit nearly tripled in two years', unit: 'Aluminium segment EBIT (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Aluminium EBIT', values: SQ.map(q => q.aluEbit), fmt: 'num' }], labels: 'all', source: 'MOSL and PL result notes (3-Aug-2026), company segment data' },
    ] },
    { pair: [
      { type: 'column', title: `Alumina sold: 1.45 Mt in FY26, ${n1(BL.aluminaKt[2] / 1000)} Mt in FY29E as the 5th stream ramps`, unit: 'Alumina sold outside (thousand tonnes)', x: fyAll, series: [{ name: 'Alumina', values: [...SA.map(a => Math.round(a.aluminaKt)), ...BL.aluminaKt], fmt: 'num' }], labels: 'all', source: 'AR FY22-FY26; GAM estimates' },
      { type: 'column', title: 'Capex: ₹2,000 cr a year now, ₹5,000 cr by FY29E for the smelter', unit: 'Capex (₹ crore)', x: fyAll, series: [{ name: 'Capex', values: [...fyH.map(f => Math.round(A.capex[A.labels.indexOf(f)])), ...F.capex], fmt: 'num' }], labels: 'all', source: 'Screener.in cash flow; GAM estimates (guided FY27 ₹1,500-1,800 cr, FY28 ~₹2,500 cr, then ₹4,000-7,000 cr)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now vs a ${n1(OWN.med)}x median`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; realised EBITDA, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes May-Sep 2026 (standing on 30-Sep-2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.alumina, P3.aluminium, P3.expansion, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
