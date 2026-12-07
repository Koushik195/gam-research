// Shree Cement report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, cement and power economics, UAE and treasury, moat, Q1FY27, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in SHREECEM.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./SHREECEM.ctx');
const { F, V, A, SA, QS, EPT, SAEPT, bld, n0, n1, price, mv, OWN, OWN_POST, MULT, MULT_POST, sectorMv, rating, medTp, fwdEvNow, fwdPe, evRows, ST, Q1, nc27, ebSep, pc1, atMult } = X;
const P2 = require('./SHREECEM.part2'), P3 = require('./SHREECEM.part3'), P4 = require('./SHREECEM.part4'), P5 = require('./SHREECEM.part5'), P6 = require('./SHREECEM.part6');
const yrs = SA.map(a => a.fy);

const cover = {
  headline: `The low-cost cement maker at a cyclical-low multiple, with 11% of its value in cash: ${rating}`,
  lead: `Shree Cement has 69.3 MTPA in India (third-largest group) and 4 MTPA in the UAE, 1,137.5 MW of power plants and ₹8,746 cr of net cash (Mar-26). It earned ₹${n0(EPT.FY26)} a tonne of EBITDA in FY26 and ₹${n0(Q1.ebitdaPerT)} in Q1FY27 (consolidated) through a fuel shock; we assume ₹${bld.map(r => n0(r.ept)).join(' / ')} for FY27-29E on volumes of ${bld.map(r => n1(r.vol)).join(' / ')} MT. The street values cement on EV/EBITDA; Shree's own forward median since Apr-2021 is ${n1(OWN.med)}x and cement peers trade ${Math.abs(sectorMv).toFixed(1)}% below their five-year medians, so we apply ${MULT.base}x to Sep-28E EBITDA of ₹${n0(ebSep)} cr and add net cash of ₹${n0(nc27)} cr: **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** The stock (₹${n0(price)}) trades at ${n1(fwdEvNow)}x FY28E EBITDA, its lowest since 2021. Flag: Shree's own median includes the 2021-22 boom (31x); since Apr-2022 the rule gives ${MULT_POST}x and ~₹${n0(atMult(MULT_POST))}, still a BUY. Street median ₹${n0(medTp)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Volume is back on', p: `After two years of choosing price over volume (FY25 sales +1.5%), Shree sold 17% more in India in Q1FY27 on 12.9 MTPA commissioned in FY26 (Jaitaran, Kodla, Etah) and guides ~40 MT for FY27 (~10%). Utilisation is only 62%, so volume can grow for two years with little capex; the UAE doubles its grinding capacity from Q3FY27. We model ${bld.map(r => n1(r.vol)).join(' / ')} MT consolidated.` },
    { h: 'The cost leader had a bad quarter', p: `Petcoke fell from 54% to 9% of the fuel mix when West Asia supply stopped; fuel cost rose to ₹1.95/kcal and the clinker factor fell, so EBITDA per tonne dropped from ₹1,339 to ₹${n0(Q1.ebitdaPerT)} (consolidated). Management says costs peaked in Q1. We assume ₹${n0(bld[0].ept)} for FY27E and ₹${n0(bld[1].ept)} for FY28E, below FY21's standalone ₹1,483.` },
    { h: 'Cash and power are real but dilute returns', p: `Net cash of ₹8,746 cr (~₹${n0(8746 / X.SH)} a share) earns ~6%; the power business sold ₹955 cr of electricity in FY26. Both cushion earnings but keep ROE at ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E on our numbers, below the ~11.6% cost of equity throughout.` },
    { h: 'Valuation: near its lowest forward multiple since 2021', p: `Shree trades at ${n1(fwdEvNow)}x FY28E EBITDA against a ${n1(OWN.med)}x own median. On trailing numbers it is ${pc1(X.evMove.SHREECEM)} against its five-year median, in line with the cement set (${pc1(sectorMv)}); the forward multiple is lower because we expect EBITDA to recover. ${MULT.base}x Sep-28E plus net cash gives {{dcf.tp|inr}}; P/E cross-check ₹${n0(mv('pe').value)}; DCF ₹${n0(mv('dcf').value)}. The street pays 15-17x but on standalone EBITDA without the UAE.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (WDV depreciation, small one-offs)', v: 'GREEN' },
    { k: 'Governance (family control; UAE numbers withheld)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation (own history includes the 2021-22 boom)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): whether costs fell as management said and the trade share recovered.',
    'Fuel: petcoke supply and prices as the West Asia conflict evolves.',
    'UAE: the new 2.5 MTPA mill (due Sep-2026) and post-war demand in the Gulf.',
    'Capex plan for FY28 and beyond (promised at the next call); the route to 80 MTPA by 2029.',
    'Use of cash: dividend (₹150 a share for FY26) or a buyback; management rules out acquisitions.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'India volume: 26.8 MT (FY21) → 37.8 MT (FY26), standalone', unit: 'Cement + clinker sales, standalone (MT)', x: yrs, series: [{ name: 'MT', values: SA.map(a => a.saVolume), fmt: 'n1' }], labels: 'all', source: 'AR FY22, FY24, FY26 (five-year highlights)' },
      { type: 'column', title: 'EBITDA per tonne (India, standalone): ₹925-1,483 over six years', unit: '₹ per tonne (company EBITDA less other income)', x: yrs, series: [{ name: '₹/t', values: yrs.map(f => SAEPT[f]), fmt: 'num' }], labels: 'all', source: 'AR five-year highlights; GAM arithmetic' },
    ] },
    { pair: [
      { type: 'column', title: 'Consolidated EBITDA per tonne: ₹1,111 in Q1FY27; we use ₹1,060-1,175', unit: '₹ per tonne (Screener basis, incl. UAE and power)', x: ['FY25', 'FY26', 'Q1FY27', ...F.years], series: [{ name: '₹/t', values: [EPT.FY25, EPT.FY26, Q1.ebitdaPerT, ...bld.map(r => r.ept)].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in operating profit ÷ consolidated volumes (Q4FY26 and Q1FY27 calls); GAM estimates' },
      { type: 'column', title: 'Net cash: ~₹6,000-8,700 cr, growing again', unit: 'Net cash (₹ crore)', x: ['Mar-22', 'Mar-23', 'Mar-24', 'Mar-25', 'Mar-26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net cash', values: [...A.netDebt.slice(-5).map(v => -v), ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates (incl. deposits in other financial assets)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA: ${n1(OWN.med)}x median since Apr-2021, ${n1(fwdEvNow)}x now; our ${MULT.base}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (since Apr-2022: ${n1(OWN_POST)}x)` }], source: 'Screener.in prices and accounts; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: `Cement peers' EV/EBITDA vs their five-year medians: median ${pc1(sectorMv)}`, unit: '% vs own five-year median (trailing EV/EBITDA, 30-Sep-2026)', x: X.USED.map(X.shortName), series: [{ name: 'Move', values: X.USED.map(s => Math.round(X.evMove[s] * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Screener.in; GAM (excluding Shree itself, Ambuja, ACC, Orient, India Cements)' },
    ] },
    { pair: [
      { type: 'hbar', title: `What makes up our ₹${n0(V.tp)} target (₹ per share)`, unit: '₹ per share', x: [`EBITDA × ${MULT.base}x`, 'Net cash (Sep-27E)', 'Minorities (book)'], series: [{ name: '₹/share', values: X.SP.map(p => Math.round(p.perShare)), fmt: 'inr', color: '#3b6ea8' }], labels: 'all', source: 'GAM Research' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street and the price`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes as cited in the street table; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cement, P3.other, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
