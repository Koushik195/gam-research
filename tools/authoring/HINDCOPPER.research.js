// Hindustan Copper report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, volumes and expansion, price and realisation, costs, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in HINDCOPPER.ctx.js; forecast and
// valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./HINDCOPPER.ctx');
const { C, F, A, V, BL, SA, SQ, n0, n1, pc, price, mv, MULT, OWN, evMove, ebitdaSep, ncSep, rating, medTp, evSeries, evNowFy28, peNowFy28, ST, bld, AR } = X;
const P2 = require('./HINDCOPPER.part2'), P3 = require('./HINDCOPPER.part3'), P4 = require('./HINDCOPPER.part4'), P5 = require('./HINDCOPPER.part5'), P6 = require('./HINDCOPPER.part6');
const nc = `plus ₹${n0(ncSep)} cr of net cash`;

const cover = {
  headline: 'India\'s only copper miner, priced for a record copper price and an expansion it has yet to deliver',
  lead: `Hindustan Copper owns every operating copper mine in India and sells the concentrate at the LME price. Its profit doubled in FY26 and rose again in Q1FY27 because copper went from ~$9,400 (FY25) to a record ~$14,400 (Sep-2026) and smelters short of concentrate paid miners above LME. Volume did little: 27,369 t of copper sold in FY26, about what it sold in FY24. Management plans to triple ore output to 12.2 Mtpa by FY31, but it has missed its targets most years and has never spent more than ~₹500 cr of capex in a year. We forecast EPS of ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}} for FY27-29E at LME $${BL.lmeUsd.map(n0).join(' / ')}. We value HCL like its non-ferrous peers, on **EV/EBITDA**: the stock's own one-year-forward median since Apr-2021 (${n1(OWN.med)}x), moved by the peers' ${pc(evMove)} against their five-year medians, gives **${MULT.base}x Sep-28E EBITDA of ₹${n0(ebitdaSep)} cr ${nc} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: P/E ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A scarce asset, but a price-taker', p: 'HCL holds all of India\'s operating copper leases and ~45% of its copper ore resources (767 Mt at 0.94%). That is a resource position, not a cost advantage: its mines are small and underground (grades 0.65-0.85%), its cost is ~$5,000-6,000 a tonne of copper, and it sells at LME less treatment charges to three smelters that can import the same concentrate.' },
    { h: 'FY26-27 profit is mostly price', p: `EBITDA rose from ₹738 cr (FY25) to ₹1,463 cr (FY26) and ₹508 cr in Q1FY27 alone, while copper sold rose 12%. Realisation went from ₹8.3 lakh to ₹11.1 lakh a tonne. We assume LME eases from ~$14,400 today to $${n0(BL.lmeUsd[1])} in FY28E (Cochilco and the World Bank expect ~$11,000-11,250 for 2027) and the miner's bonus from negative TC/RCs fades: EBITDA ₹{{F.ebitda.0|num}} cr in FY27E, then ~₹2,000 cr.` },
    { h: 'The expansion is real but slow', p: `The 12.2 Mtpa plan (₹7,189 cr over five years) rests on equipping the Malanjkhand shafts (winders still being tendered in Sep-2025; ~30 months after award), restarting Jharkhand mines and an MDO at Rakha. We model ${BL.micT.map(n0).join(' / ')} t of copper sold in FY27-29E (management ~32,000 t in FY27; Anand Rathi ${n0(AR.micT.FY28E)} t in FY28E). Supply of shares is rising too: a ~6% Government OFS in Aug-2026 and a proposed ~10% QIP.` },
    { h: 'Valuation: the price already assumes the plan', p: `At ₹${n1(price)} HCL trades at ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS on our numbers, above its ${n1(OWN.med)}x median since 2021, against ~5-9x for Indian non-ferrous peers. The street (median target ₹${n0(medTp)}) is more bullish on copper (Anand Rathi: $12,800 for FY28E) and volume. Our DCF (₹${n0(mv('dcf').value)}) shows how much long-term growth the price embeds.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): LME averaged ~$14,000 in Jul-Sep, so the quarter should be strong.',
    'Monthly MIC and ore output vs the ~32,000 t FY27 guidance; the Kolihan apron feeder (mid-FY27).',
    'Award of the Malanjkhand winder contract (the gate for the 5 Mtpa ramp) and the capex run-rate against ₹1,422 cr for FY27.',
    'LME copper, spot TC/RCs and the 2027 benchmark terms; US tariff decisions that moved metal into US warehouses.',
    'Any QIP under the AGM enabling resolution (up to 9.70 cr shares) and the final OFS allotment.',
    'Rakha MDO first production; Gujarat cathode tolling with Lohum (targeted Q4FY27).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fyH = SA.map(a => a.fy), fyAll = [...fyH, ...F.years];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Copper sold: flat at ~25-27 kt for three years; we model 39 kt by FY29E', unit: 'Metal in concentrate sold (tonnes)', x: fyAll, series: [{ name: 'MIC sold', values: [...SA.map(a => a.micSalesT), ...BL.micT], fmt: 'num' }], labels: 'all', source: 'AR FY25-26; GAM estimates' },
      { type: 'line', title: `The LME did the work: $8,365 (FY24) → $10,817 (FY26); we assume $${n0(BL.lmeUsd[0])} → $${n0(BL.lmeUsd[2])}`, unit: 'LME copper, fiscal-year average (US$/t)', x: fyAll, series: [{ name: 'LME copper', values: [...SA.map(a => a.lmeUsd), ...BL.lmeUsd], fmt: 'num' }], labels: 'all', source: 'World Bank Pink Sheet; GAM assumptions FY27-29E' },
    ] },
    { pair: [
      { type: 'column', title: 'Realisation per tonne: ₹6.6 lakh (FY24) to ₹11.1 lakh (FY26)', unit: 'Revenue per tonne of MIC sold (₹ thousand)', x: fyAll, series: [{ name: 'Realisation', values: [...SA.map(a => Math.round(a.realisationRsT / 1000)), ...bld.map(r => Math.round(r.rsT / 1000))], fmt: 'num' }], labels: 'all', source: 'AR FY25-26; GAM build' },
      { type: 'column', title: 'EBITDA per tonne: ₹2.1 lakh (FY24) to ₹5.3 lakh (FY26), then lower as LME eases', unit: 'EBITDA per tonne of MIC sold (₹ thousand)', x: fyAll, series: [{ name: 'EBITDA/t', values: [...SA.map(a => Math.round(a.ebitdaPerT / 1000)), ...bld.map(r => Math.round(r.ebitdaPerT / 1000))], fmt: 'num' }], labels: 'all', source: 'Screener.in EBITDA; AR volumes; GAM build' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly EBITDA: ₹108 cr (Q3FY25) to ₹628 cr (Q4FY26)', unit: 'EBITDA (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA', values: SQ.map(q => q.ebitda), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'line', title: 'LME by quarter: $9,175 to $13,349 in six quarters', unit: 'LME copper, quarterly average (US$/t)', x: SQ.map(q => q.q), series: [{ name: 'LME copper', values: SQ.map(q => q.lmeUsd), fmt: 'num' }], labels: 'all', source: 'World Bank Pink Sheet' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since 2021: ${n1(evNowFy28)}x FY28E now vs a ${n1(OWN.med)}x median`, unit: 'EV ÷ next full-year EBITDA (x)', x: evSeries.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: evSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and balance sheets; realised EBITDA, GAM estimates for FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street', unit: `₹ per share; CMP ₹${n1(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker targets standing on 30-Sep-2026 (Apr-Aug 2026); median ₹${n0(medTp)}; GAM Research` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.volumes, P3.pricing, P3.costs, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
