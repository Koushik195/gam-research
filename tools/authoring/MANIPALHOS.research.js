// Manipal Health Enterprises report, part B: cover, story in charts, and the merger of part2-6. Shared inputs in
// MANIPALHOS.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MANIPALHOS.ctx');
const { F, V, A, n0, n1, SA, SQ, Q1, b, price, mv, evMult, ebitdaSep28, evNow, rating, ST, stMed, stMin, stMax, setEv, ownMed, ownFwd, salesCagrFwd, ebitdaCagrFwd } = X;
const P2 = require('./MANIPALHOS.part2'), P3 = require('./MANIPALHOS.part3'), P4 = require('./MANIPALHOS.part4'), P5 = require('./MANIPALHOS.part5'), P6 = require('./MANIPALHOS.part6');

const cover = {
  headline: 'India\'s largest hospital network, fairly priced after the IPO: the upside depends on fixing Sahyadri',
  lead: `Manipal runs 49 hospitals with 13,140 licensed beds in 14 states (7,164 operational), the largest chain in India by beds and the leader in Bengaluru, Kolkata and Pune. It listed on 5-Aug-2026 at ₹590 after an ₹8,000 cr fresh issue that repays the debt taken to buy Sahyadri (Pune) in Oct-2025. Q1FY27 revenue rose 38% (23% excluding Sahyadri) and EBITDA 26%; Sahyadri earns 17.5% against 25% for the rest. **Thin own history:** with only ${X.ownFwd.length} trading days (56 calendar days) by ${X.ASOF_TXT}, there is no own multiple history, so we value Manipal on the settled hospital set's median forward EV/EBITDA at 30-Sep-2026 (${n1(setEv)}x → **${evMult}x**). On Sep-28E EBITDA of ₹${n0(ebitdaSep28)} cr that gives **{{dcf.tp|inr}} ({{dcf.upside|chg}})**: **we initiate with ${rating}.** The six brokers we found sit higher (₹${n0(stMin)}-${n0(stMax)}, median ₹${n0(stMed)}). Cross-checks: P/E ₹${n0(mv('pe').value)}, DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Scale, density and the fastest bed turns in the sector', p: `#1 private chain in Karnataka, Maharashtra-Goa and East India; 12 hospitals in Bengaluru alone. Average stay of ${Q1.alos} days against 3.2-4.2 days at listed peers lets each bed treat more patients; 65% of in-patient revenue comes from six high-acuity specialties (CONGO-R).` },
    { h: 'Growth is real, and partly bought', p: `Q1FY27: in-patients +39%, occupancy ${Q1.occupancyPct}% (+290 bps), ARPOB ₹${n0(Q1.arpobExSahyadri)} ex-Sahyadri (+8.7%). We model revenue +{{F.salesGrowth.0|pct}}, +{{F.salesGrowth.1|pct}}, +{{F.salesGrowth.2|pct}} (FY27-29E; ${Math.round(salesCagrFwd)}% a year, within the street's 15-20%) from a bed build: ~7,350 → 8,600 operational beds.` },
    { h: 'Margins: Sahyadri and greenfields must catch up', p: `Post-Ind AS margin 25.3% in FY26 and 23.8% in Q1FY27 (Screener basis, after ESOP). We model {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}: EBITDA +${Math.round(ebitdaCagrFwd)}% a year, close to Jefferies (19%) and UBS (20%). Returns stay low (ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}) because of ₹10,500 cr of acquisition goodwill and intangibles.` },
    { h: 'Valuation: in line with the sector, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(evNow)}x our FY28E EV/EBITDA (pro forma net debt incl. leases), above the hospital set's ${n1(setEv)}x median; its own median since listing is ${n1(ownMed)}x. At the set multiple the value is close to today's price; the street's higher targets need Manipal to keep a premium it has not yet earned in reported returns.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
    { k: 'Thin own history (listed Aug-2026)', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the first quarter without NCD interest, Electronic City\'s first quarter, Sahyadri margin progress.',
    'Completion of the Sahyadri minority buyout (₹574 cr earmarked in the IPO objects) and the Kinder Whitefield transfer (₹130 cr).',
    'Raipur greenfield (guided for Q4FY27); Ahilya Nagar (~80 beds, FY28); Wakad (Pune) and Juhu (Mumbai, ~2029) greenfields.',
    'Anchor lock-in ends: 50% after 30 days (early Sep-2026), the rest after 90 days (end-Oct-2026); later sell-downs by Temasek and TPG.',
    'Sahyadri rebranding to Manipal (14-16 months from integration) and the first full-year return on the Sahyadri purchase.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const AK = X.AK.slice(0, 3);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Licensed beds: 9,520 → 13,140 in two years, mostly acquired', unit: 'Licensed beds (year end; Q1FY27 = Jun-26)', x: [...AK.map(k => k.fy), 'Q1FY27'], series: [{ name: 'Licensed beds', values: [...AK.map(k => k.licensedBeds), X.C.network.jun26.licensedBeds], fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'RHP KPI table; Q1FY27 presentation' },
      { type: 'column', title: 'Operational beds: 4,055 → 7,164', unit: 'Operational beds (FY average as reported; quarters)', x: [...AK.map(k => k.fy), 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Operational beds', values: [...AK.map(k => k.operationalBeds), SQ[0].opBeds, SQ[3].opBeds, SQ[4].opBeds], fmt: 'num' }], labels: 'all', source: 'RHP; Q1FY27 presentation p.11' },
    ] },
    { pair: [
      { type: 'line', title: 'Occupancy steady at 64-67% while beds grew 77%', unit: 'Occupancy (%)', x: [...AK.map(k => k.fy), 'Q1FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Occupancy', values: [...AK.map(k => k.occupancyPct), SQ[0].occupancyPct, SQ[3].occupancyPct, SQ[4].occupancyPct], fmt: 'pct' }], labels: 'all', min: 50, max: 75, source: 'RHP; Q1FY27 presentation' },
      { type: 'column', title: 'ARPOB: ₹61,742 → ₹71,500 (₹77,200 ex-Sahyadri)', unit: 'Revenue per occupied bed-day (₹)', x: [...AK.map(k => k.fy), 'Q1FY27', 'Q1FY27 ex-Sahyadri'], series: [{ name: 'ARPOB', values: [...AK.map(k => k.arpob), Q1.arpob, Q1.arpobExSahyadri], fmt: 'num' }], labels: 'all', highlight: 'Q1FY27 ex-Sahyadri', source: 'RHP; Q1FY27 presentation' },
    ] },
    { pair: [
      { type: 'hbar', title: 'Sahyadri earns far less than the rest of the network', unit: 'Q1FY27', x: ['EBITDA margin: network ex-Sahyadri (%)', 'EBITDA margin: Sahyadri (%)', 'ARPOB ex-Sahyadri (₹ \'000)', 'ARPOB Sahyadri (₹ \'000)'], series: [{ name: 'Q1FY27', values: [Q1.marginExSahyadriPct, 17.5, 77.2, 44.8], fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation p.8, 17; call' },
      { type: 'line', title: 'Quarterly margin: 26-27% before Sahyadri, ~24% after', unit: 'EBITDA margin, Screener basis (%); Q3FY26 derived', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => q.consEbitdaMarginPct), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'Screener.in; GAM (Q3FY26 = FY26 less other quarters)' },
    ] },
    { pair: [
      { type: 'line', title: `Since listing: ${n1(ownMed)}x forward EV/EBITDA median vs ${evMult}x for the set`, unit: 'EV (pro forma net debt incl. leases) ÷ FY28E EBITDA (x)', x: ownFwd.map(x => x[0]), series: [{ name: 'Manipal forward EV/EBITDA', values: ownFwd.map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: evMult, text: `Target (set median): ${evMult}x`, color: '#cf8f1f' }], source: 'NSE closes via Screener.in; GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (initiations, Aug-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}; IPO ₹590`, x: [...ST.map(s => `${s.broker} (${X.shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...ST.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Business Today (31-Aug, 10-Sep-2026), stockgro.club, univest.in; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.network, P3.sahyadri, P3.expansion, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P5.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
