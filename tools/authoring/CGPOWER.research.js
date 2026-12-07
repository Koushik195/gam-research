// CG Power report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// segments, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in CGPOWER.ctx.js / ctx2.js. Forecast and valuation figures are live tokens ({{...}}).
const X = require('./CGPOWER.ctx');
const { C, F, V, A, n0, n1, pc, SA, SQ, QL, b, price, OWN, OWNF, OWNP, MULT, ALT, altTp, epsSep, sector, rating, latest, medTp, fwdNow, trailPe, fwd, mv, coreFY26 } = X;
const P2 = require('./CGPOWER.part2'), P3 = require('./CGPOWER.part3'), P4 = require('./CGPOWER.part4'), P5 = require('./CGPOWER.part5'), P6 = require('./CGPOWER.part6');
const peMult = MULT.base, fy26 = SA.at(-1);

const cover = {
  headline: 'CG Power: a turnaround finished and a transformer boom well captured; the price already pays for both',
  lead: `Six years after the Murugappa group (through Tube Investments) rescued it from its former promoters, CG Power is a debt-free ₹${n0(A.sales[b])} cr maker of transformers, switchgear and motors with ₹${n0(C.q1fy27.orderBook)} cr of orders (Jun-2026). Power Systems revenue rose 46% in FY26 at a 22% EBIT margin and transformer capacity has gone from ~18 to 120 GVA; Industrial Systems' margin halved since FY23 and the new semiconductor business lost ₹${n0(-fy26.smResult)} cr. The street values the stock on **P/E (55-58x FY28E or Jun-28E)**, median target ₹${n0(medTp)}. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, 8-25% below the street, because we assume Power margins ease as the whole industry adds capacity and OSAT losses close slowly. Applying **${peMult}x** (CG Power's ${n1(OWN.med)}x forward-P/E median since the turnaround, on EPS before one-offs, cut ${Math.abs(Math.round(sector))}% for the peer set's move over the same window) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: on the since-2021 window the same method gives ₹${n0(altTp.since21core)} (SELL); on the post-2024 window ₹${n0(altTp.postRerating)}. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(Math.round(mv('dcf').value / 10) * 10)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'Power Systems: the right business at the right time', p: `Revenue ₹${n0(SA[3].pwRev)} cr (FY24) to ₹${n0(fy26.pwRev)} cr (FY26) and +31% in Q1FY27; segment EBIT ${n1(SA[3].pwEbitMargin)}% to ${n1(fy26.pwEbitMargin)}% (23.2% in Q1). Backlog ₹14,434 cr (2.8x revenue); a ₹900 cr US data-centre order; Sehore adds 45 GVA. We model +30% / +30% / +22% revenue in FY27-29E.` },
    { h: 'The rest of the group is a drag', p: `Industrial Systems (54% of FY26 revenue) grew 6% with EBIT down from 16% (FY23) to ${n1(fy26.inEbitMargin)}% and 7.6% in Q1FY27 (railways, G.G. Tronics waiting for Kavach approval). Semiconductors lost ₹${n0(-fy26.smResult)} cr in FY26 and ₹50 cr in Q1FY27 alone as the OSAT plant starts up.` },
    { h: 'Turnaround done; margins are the debate', p: `EPS before one-offs rose from ₹3.4 (FY22) to ₹${n1(coreFY26)} (FY26); the ~₹2,100 cr of FY21-24 exceptional gains flatter reported history. Consolidated EBITDA margin has sat at 13-14% since FY23. Every global and Indian rival is adding transformer capacity; we assume Power EBIT eases to ~20.5% by FY29E (MOSL: 21%).` },
    { h: 'Valuation: rich on every yardstick', p: `At ₹${n0(price)} CG Power trades at ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Its forward P/E was 23x in FY22, 45x in FY23 and 74-88x since FY25; the median since the turnaround is ${n1(OWN.med)}x. The rule gives ${peMult}x and {{dcf.tp|inr}}. Our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) covers well under half the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the ₹150 cr transformer shipment that slipped from Q1, Sehore\'s first revenue, Industrial margin after the railway provision.',
    'OSAT: G1 utilisation and customer qualifications; G2 commissioning (targeted end-CY26); Renesas\' offtake.',
    'G.G. Tronics Kavach: RDSO approval (management: "4 to 6 weeks" in late July) and the start of execution of the ~₹1,000 cr order book.',
    'Export orders: US data-centre and utility qualifications; management says export bookings roughly doubled in FY26 and are growing ~84%.',
    'Industry capacity: competitors\' transformer additions and Chinese participation in Indian T&D tenders (pricing).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const SAY = SA.filter(a => a.fy >= 'FY22');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue rebuilt from the FY21 trough; FY27-29E +18-23% a year', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: 'fin.labels', from: 'FY19', to: 'FY29E', series: [{ name: 'Revenue', ref: 'fin.sales', fmt: 'num' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Power Systems drove the growth since FY24', unit: 'Segment revenue (₹ crore)', x: SAY.map(a => a.fy), series: [{ name: 'Power Systems', values: SAY.map(a => Math.round(a.pwRev)), fmt: 'num' }, { name: 'Industrial Systems', values: SAY.map(a => Math.round(a.inRev)), fmt: 'num' }, { name: 'Semiconductors', values: SAY.map(a => Math.round(a.smRev)), fmt: 'num', color: '#8a6bb8' }], labels: 'none', source: 'Annual reports FY22-FY26, segment notes' },
    ] },
    { pair: [
      { type: 'line', title: 'Segment EBIT: Power up, Industrial down', unit: 'Segment result / revenue (%)', x: SAY.map(a => a.fy), series: [{ name: 'Power Systems', values: SAY.map(a => a.pwEbitMargin), fmt: 'pct' }, { name: 'Industrial Systems', values: SAY.map(a => a.inEbitMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 25, source: 'Annual reports, segment notes' },
      { type: 'column', title: 'Semiconductor losses are growing', unit: 'Semiconductor segment result by quarter (₹ crore)', x: QL, series: [{ name: 'Result', values: SQ.map(q => q.smResult), fmt: 'num' }], labels: 'all', source: 'Quarterly results (consolidated segments)' },
    ] },
    { pair: [
      { type: 'column', title: 'Order book up 45% in a year', unit: 'Consolidated order backlog (₹ crore)', x: ['Mar-25', 'Dec-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Backlog', values: [Math.round(17107 / 1.61), 15753, 17107, 18965], fmt: 'num' }], labels: 'all', source: 'Q3FY26, Q4FY26, Q1FY27 calls (Mar-25 implied by the +61% growth quoted)' },
      { type: 'column', title: 'EPS before one-offs vs reported: FY21-24 flattered', unit: 'EPS (₹)', x: C.coreEps.rows.map(r => r[0]), series: [{ name: 'Reported (Screener)', values: C.coreEps.rows.map(r => r[1]), fmt: 'n1' }, { name: 'Before exceptional items', values: C.coreEps.rows.map(r => r[6]), fmt: 'n1' }], labels: 'all', source: 'Annual reports FY22-FY26; GAM Research' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${Math.round(fwdNow)}x now; ${n1(OWN.med)}x median since Apr-2022`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2022: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices plus the 30-Sep-2026 close; EPS before exceptional items, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (May-Sep 2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (May-Sep 2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.power, P3.industrial, P3.semis, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
