// Force Motors report, part B: cover, the story in charts, and the merger of part2-6 (business, history,
// industry, tailwind test, vehicles, contract manufacturing, moat, Q1FY27, earnings quality, ownership,
// governance, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in
// FORCEMOT.ctx.js; forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./FORCEMOT.ctx');
const { F, V, A, SQ, QL, EX, n0, n1, price, mv, OWN, MULT, SENS, sectorDr, rating, medTp, epsSep, fwdNow, trailPe, POSTMED } = X;
const P2 = require('./FORCEMOT.part2'), P3 = require('./FORCEMOT.part3'), P4 = require('./FORCEMOT.part4'), P5 = require('./FORCEMOT.part5'), P6 = require('./FORCEMOT.part6');

const cover = {
  headline: 'A great turnaround, now fairly priced: the re-rating has happened',
  lead: `Force Motors makes India's dominant passenger van (the Traveller, 70%+ of its segment), the premium Urbania, the Trax and the Gurkha, and builds engines and axles for Mercedes-Benz and BMW in India. From losses in FY21-22 it reached a 16.4% EBITDA margin and ₹1,212 cr of net profit in FY26, with no debt and ~₹1,800 cr of cash. But ~₹244 cr of that profit was one-off (Madhya Pradesh incentives for earlier years and a tax-regime credit): recurring EPS was ~₹${Math.round(EX.FY26.exEps)}, not ₹920. We forecast EPS of ₹${n0(F.eps[0])} / ₹${n0(F.eps[1])} / ₹${n0(F.eps[2])} for FY27-29E. At ₹${n0(price)} the stock trades at ${n1(fwdNow)}x FY28E. Earnings broke structurally upward after FY23, so we measure the stock's own forward P/E from Apr-2024: median ${n1(OWN.med)}x (EPS before one-offs); auto peers trade ${Math.abs(X.sectorDr).toFixed(1)}% below their own medians over the same window. That gives **${MULT.base}x Sep-28E EPS of ₹${n0(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)} (below the price). The since-2021 median (${n1(X.OWN21.med)}x, dragged down by the loss years) would give ~₹${n0(Math.round(SENS.since2021 * epsSep.base / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The business is good and getting better', p: 'Vehicle volumes rose 17% to 37,619 in FY26 and 17% again in Apr-Aug 2026 (July +37%, August +58%). Urbania volumes doubled in FY26, the Gurkha entered the Army, and vehicle revenue per unit rose ~10%. Margin has moved from 13.6% (FY25) to 16.4% (FY26). We model {{F.volume.0|num}} vehicles in FY27E (+{{as.volume.growth.0|n1}}%) and EBITDA margins of {{F.ebitdaMargin.0|pct}}-{{F.ebitdaMargin.2|pct}}.' },
    { h: 'Reported profit overstates the run-rate', p: `FY25 and FY26 include ₹395 cr and ₹211 cr of exceptional items (MP investment incentives for FY23-FY25, less a Labour Code charge) and FY26 an ₹85 cr tax credit. Before them, EPS was ₹${Math.round(EX.FY25.exEps)} (FY25) and ₹${Math.round(EX.FY26.exEps)} (FY26). Our FY27E EPS of ₹${n0(F.eps[0])} is ${Math.round((F.eps[0] / EX.FY26.exEps - 1) * 100)}% above recurring FY26, but below reported FY26.` },
    { h: 'Engines for Mercedes and BMW: a quarter of revenue, and shrinking', p: 'Contract-manufactured engines were 24.8% of FY26 turnover (~₹2,250 cr), down from 32.4% (~₹2,610 cr) in FY25 on the annual report\'s own percentages. The business is steady and capital-light, but it depends on two customers\' India volumes; we hold it flat in FY27E.' },
    { h: 'Valuation: the market already pays for the new Force', p: `${n1(fwdNow)}x FY28E and ${n1(trailPe)}x trailing reported EPS, against an own forward median of ${n1(OWN.med)}x since Apr-2024 (after the turnaround became visible; 25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Peers' move over the same window is ${X.sectorDr >= 0 ? '+' : '−'}${Math.abs(X.sectorDr).toFixed(1)}%, so ${MULT.base}x. The stock is priced in line with its post-turnaround history: no discount for the one-offs in reported profit, no premium for growth. The two listed broker targets (median ₹${n0(medTp)}) disclose no method.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting (one-offs in reported profit)', v: 'AMBER' },
    { k: 'Governance (related parties, disclosure)', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): margin recovery after Q1\'s 13.4%, the effect of July-August volumes (+47%).',
    'Monthly volumes against the GST-lifted base from Oct-2025 onward (Oct-Mar FY26 averaged ~3,430 a month).',
    'A sanction of the FY2025-26 Madhya Pradesh incentive (FY25 entitlement ₹289 cr was booked in Q3FY26): a one-off that would lift reported, not recurring, profit.',
    'Use of cash: the ₹2,000 cr capex plan, the purpose of Veera Tanneries, any payout change.',
    'Defence (Gurkha) and export orders; Mercedes-Benz and BMW India volumes for the engine business.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Vehicles: 32k in FY24-25, 37.6k in FY26, ~52k by FY29E', unit: 'Vehicles sold (domestic + exports)', x: 'fin.labels', from: 'FY24', to: 'FY29E', series: [{ name: 'Vehicles', ref: 'kpi.units', fmt: 'num' }], labels: 'all', source: 'AR FY25-26 MD&A; GAM estimates FY27-29E' },
      { type: 'stacked', title: 'Revenue mix: vehicles up, engines down', unit: 'Revenue (₹ crore), BRSR shares of turnover', x: ['FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Vehicles', values: [X.A25.vehicleRev, X.A26.vehicleRev, ...X.bld.map(r => r.veh)].map(Math.round), fmt: 'num' }, { name: 'Engines (Mercedes, BMW)', values: [X.A25.engineRev, X.A26.engineRev, ...X.bld.map(r => r.eng)].map(Math.round), fmt: 'num' }, { name: 'Parts and other', values: [X.A25.otherRev, X.A26.otherRev, ...X.bld.map(r => r.oth)].map(Math.round), fmt: 'num' }], minLabel: 600, source: 'AR FY25-26 BRSR; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 13-14% to 17-18%, then 13.4% in Q1FY27', unit: 'EBITDA margin (%)', x: QL, series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 10, max: 20, source: 'Screener.in (consolidated)' },
      { type: 'column', title: 'Quarterly vehicles: the GST step-up from Q3FY26', unit: 'Vehicles sold', x: QL, series: [{ name: 'Vehicles', values: SQ.map(q => q.units), fmt: 'num' }], labels: 'all', source: 'Monthly business updates' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${Math.round(EX.FY25.exEps)} (FY25), ₹${Math.round(EX.FY26.exEps)} (FY26), ₹${n0(F.eps[2])} (FY29E)`, unit: 'EPS (₹)', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [294.5, 607.7, 919.6, ...F.eps].map(Math.round), fmt: 'num' }, { name: 'Before one-offs', values: [294.5, EX.FY25.exEps, EX.FY26.exEps, ...F.eps].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY25-26 (exceptional items, tax note); GAM estimates' },
      { type: 'column', title: 'Net cash builds: ~₹1,650 cr pro-forma to ~₹4,000 cr', unit: 'Net treasury (₹ crore)', x: ['Mar-26 (pro-forma)', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Net treasury', values: [X.treas26, ...F.treasury].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates (after the ₹162 cr Veera Tanneries payment)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${n1(fwdNow)}x now vs ${n1(OWN.med)}x median since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.exSeries.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.exSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptional items and one-off tax; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the price', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...X.ST.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...X.ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Univest listing (19-Jun-2026), Trendlyne (IDBI technical pick, 17-Feb-2026), GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.vehicles, P3.engines, P3.moat, p.financials, P4.quarter, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
