// Suzlon report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test, WTG &
// execution, O&M, tax, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in SUZLON.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./SUZLON.ctx');
const { S, F, V, A, n0, n1, n2, pc, SA, SQ, QL, b, price, OWN, MULT, altTp, epsSep, sectorB, rating, latest, medTp, fwdNow, trailPe, fwd, mv, Q1, BREAK, subsets, shield, epsPre } = X;
const P2 = require('./SUZLON.part2'), P3 = require('./SUZLON.part3'), P4 = require('./SUZLON.part4'), P5 = require('./SUZLON.part5'), P6 = require('./SUZLON.part6');
const peMult = MULT.base;
const dcfV = Math.round(mv('dcf').value);

const cover = {
  headline: 'Suzlon Energy: the turnaround is real and the stock has de-rated; the price now asks little of a business that still has to prove its margins',
  lead: `Suzlon, India's largest wind-turbine maker, went from a negative net worth of ₹10,983 cr (FY20) to ₹2,384 cr of net cash (FY26) through a 2020 restructuring, a 2022 refinancing, a rights issue and a QIP that together lifted the share count ~2.6x. FY26 deliveries were a record 2,456 MW, revenue ₹16,679 cr (+54%) and EBITDA 18.1%; but reported EPS of ₹2.33 includes ₹0.74 of deferred-tax credits, and Q1FY27 disappointed (margin 15.6%). The street values the stock on **P/E (28-30x FY28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n2(F.eps[0])} / ₹${n2(F.eps[1])} / ₹${n2(F.eps[2])} for FY27-29E with a full book tax charge. Applying **${peMult}x** (the stock's ${n1(OWN.med)}x forward-P/E median since its earnings broke out of losses, Apr-2024, on EPS before one-offs, cut ${Math.abs(sectorB).toFixed(1)}% for the capital-goods peers' move over the same window) to **Sep-28E EPS of ₹${n2(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the closest listed peers (Inox Wind, Waaree, Premier) have de-rated 34-55% against their own histories, and on that sub-set the rule gives ₹${n0(altTp.reSub)}; our DCF gives only ₹${dcfV} (₹${n0(dcfV + shield.recognised)}-${n0(dcfV + shield.recognised + shield.unrecHi)} with tax losses). Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Wind demand is back, and Suzlon leads it', p: `India installed 6+ GW of wind in FY26 (2.3 GW in FY23); management sees ~8 GW in FY27 and ~10 GW in FY28. Suzlon delivered 2,456 MW (+58%) and holds a 6.1 GW order book (Jul-2026), 84% from PSUs and C&I; ALMM local-content rules favour it.` },
    { h: 'But margins and cash are the weak spots', p: `Q1FY27 EBITDA margin 15.6% (19.2% a year earlier) on EPC mix and Suzlon 2.0 costs; FY26 receivables +₹2,620 cr; CFO only ${Math.round(A.cfo[b] / A.ebitda[b] * 100)}% of EBITDA; 1,257 MW erected but not commissioned. We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Reported earnings overstate the run-rate', p: `₹639 cr (FY25) and ₹749 cr (FY26) of net DTA credits; from FY27 a ~22-25% non-cash tax charge. FY26 EPS before one-offs was ₹${n2(epsPre[2026])}, not ₹2.33; FY27E EPS (₹${n2(F.eps[0])}) barely grows on that basis even as PBT rises ~19%.` },
    { h: 'Valuation: cheap against its own history', p: `At ₹${n2(price)}: ${n1(trailPe)}x trailing reported EPS, ${n1(fwdNow)}x our FY28E. Forward P/E was ~37x on FY26 EPS (FY25 dates) and 35x on FY27E; ${n1(X.byFY(2028).med)}x now. The rule gives ${peMult}x and {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${dcfV}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): H2 delivery ramp (management: 60-65% of the year in H2) and margin back toward 17-18%.',
    'Commissioning of the 1,257 MW erected at Jun-2026; receivable days vs 137 at Mar-2026.',
    'Order intake: DevCo-led EPC orders (602 MW in Apr-Jul 2026), the first repowering order (management: before FY27 ends), S175 follow-on orders.',
    'Policy: ALMM for C&I wind from Dec-2026; DSM tightening for wind (stayed); FDRE/RTC tenders.',
    'Any further DTA recognition (₹3,000-3,500 cr unrecognised) at year-end assessments: a one-off credit, not a change in earnings power.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const OBQ = SQ.filter(q => q.orderBookMw), DQ = SQ.filter(q => q.deliveriesMw);
const eqRow = S.tables['balance-sheet'].rows['Equity Capital'], eqLab = S.tables['balance-sheet'].periods.map(p => 'FY' + p.slice(-2)).slice(0, -1);
const preQ = SQ.map(q => q.patBeforeOneOffs), repQ = SQ.map(q => q.pat);
const FW = fwd.filter(x => x[0] >= '2023-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Turbine deliveries: 710 MW to 2,456 MW in two years', unit: 'MW delivered; FY27-29E = GAM', x: ['FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Deliveries', values: [710, 1550, 2456, ...X.YRS.map(y => X.BL[y].deliveriesMw)], fmt: 'num' }], labels: 'all', source: 'Investor meet (12-Jun-2026); GAM estimates' },
      { type: 'column', title: 'Order book flat at ~6 GW since Sep-2025', unit: 'Order book (MW, period end)', x: OBQ.map(q => q.q), series: [{ name: 'Order book', values: OBQ.map(q => q.orderBookMw), fmt: 'num' }], labels: 'all', source: 'Company calls and presentations (Q2-Q3FY26 rounded to 6.2 / 6.4 GW)' },
    ] },
    { pair: [
      { type: 'line', title: 'Quarterly EBITDA margin: 15.5% in Q1FY27, the lowest in two years', unit: 'EBITDA margin (%, Screener basis)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 10, max: 22, source: 'Screener.in' },
      { type: 'column', title: 'Reported profit vs profit before DTA credits and exceptional items', unit: 'Net profit (₹ crore)', x: QL, series: [{ name: 'Reported', values: repQ, fmt: 'num' }, { name: 'Before one-offs', values: preQ, fmt: 'num' }], labels: 'none', source: 'Screener.in; Q2 and Q4FY26 calls (DTA ₹718 cr, ₹281 cr); GAM' },
    ] },
    { pair: [
      { type: 'column', title: 'Share count ~2.6x since FY20: conversions, rights issue, QIP', unit: 'Equity capital ÷ ₹2 face value (crore shares, approx.)', x: eqLab.slice(-8), series: [{ name: 'Shares', values: eqRow.slice(0, -1).slice(-8).map(v => Math.round(v / 2)), fmt: 'num' }], labels: 'all', source: 'Screener.in balance sheet (FY23 includes partly paid rights shares at ₹1 paid)' },
      { type: 'column', title: 'EPS: reported vs before one-offs; FY27-29E with full book tax', unit: 'EPS (₹); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'Reported', values: [2.6, 0.49, 1.53, 2.33, ...F.eps.map(v => Math.round(v * 100) / 100)], fmt: 'n2' }, { name: 'Before one-offs', values: [2023, 2024, 2025, 2026, 2027, 2028, 2029].map(y => Math.round(epsPre[y] * 100) / 100), fmt: 'n2' }], labels: 'none', source: 'Screener.in; AR FY26; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E (EPS before one-offs): ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: FW.map(x => x[0]), series: [{ name: 'Forward P/E', values: FW.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2024: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); EPS before DTA credits and exceptional items; GAM estimates FY27-28E. FY24-forward dates (trough) not shown.' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (Jul-Aug 2026)', unit: `₹ per share; CMP ₹${n2(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jul-Aug 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.wtg, P3.oms, P3.tax, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
