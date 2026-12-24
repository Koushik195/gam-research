// Siemens Energy India report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, transmission, generation, orders, exports and the parents, moat, Q3FY26, earnings quality, ownership, governance, forecasts,
// street, valuation, verdict, glossary, statement notes). Shared inputs in ENRIN.ctx.js / ctx2.js. Forecast and valuation figures
// are live tokens ({{...}}) where the engine has them.
const X = require('./ENRIN.ctx');
const { F, V, A, n0, n1, pc, SQ, QL, b, price, OWN, MULT, ALT, altTp, epsT, sector, rating, latest, medTp, medTpRecent, fwdNow, fy28Now, trailPe, trailEps, fwd, mv, BL, Q3, FROM } = X;
const P2 = require('./ENRIN.part2'), P3 = require('./ENRIN.part3'), P4 = require('./ENRIN.part4'), P5 = require('./ENRIN.part5'), P6 = require('./ENRIN.part6');
const peMult = MULT.base, dcfV = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Siemens Energy India: a well-placed grid and turbine franchise; the price is rich, but its own short history says there is room',
  lead: `Siemens Energy India, demerged from Siemens Ltd and listed in Jun-2025, makes transformers, switchgear, grid-stability systems and industrial steam turbines under Siemens Energy technology. FY25 (Oct-24 to Sep-25) revenue was ₹${n0(A.sales[b])} cr at a ${n1(A.ebitdaMargin[b])}% EBITDA margin; in the nine months to Jun-2026 revenue grew 31% and the backlog reached ₹${n0(Q3.backlog)} cr (1.9x our FY26E revenue), but order intake has flattened since FY25's peak. The street values it on **P/E (53-70x FY27E-Sep-28E EPS)**; median target ₹${n0(medTp)} across twelve standing views, ₹${n0(medTpRecent)} for notes since May-2026. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY26-28E (September years). Our 12-month target values **FY28E (Oct-27 to Sep-28, i.e. the street's Sep-28E) EPS of ₹${n1(epsT.base)} at ${peMult}x**: the stock's ${n1(OWN.med)}x median one-year-forward P/E since 1-Jul-2025 (listing month skipped), cut ${Math.abs(sector).toFixed(1)}% for the peer set's move over the same window. That gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the own history is only 15 months; on the transmission peers' move (Hitachi Energy, GE Vernova T&D, CG Power) the same method gives ₹${n0(altTp.td)} (HOLD), and our DCF gives only ₹${n0(dcfV)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The grid build-out reaches this company', p: `Transmission revenue +34% in 9M FY26; transmission backlog ₹13,490 cr at Jun-2026 (+28%). Kalwa transformers double to 30,000 MVA and switchgear expands by ~mid-2027; a second 30,000 MVA factory (₹2,060 cr) follows in 2030-32. India's first VSC HVDC and ~half of FY25's STATCOM awards.` },
    { h: 'But orders have flattened', p: `FY25 orders ₹13,114 cr (+49%) were a peak by management's own account; H1FY26 orders −11%; Q3 orders not disclosed. The generation backlog fell 3% to ₹5,840 cr. Most HVDC demand is LCC, which the company does not offer. We model revenue growth of 29% / 20% / 19%.` },
    { h: 'Margins are high by the business\'s own history', p: `Operating margin ~10-13% inside Siemens Ltd in FY20-23 and 14% in FY24, 18% in FY25, 21.2% in 9M FY26, of which ~1.6 points were FX/commodity gains and one-offs (management's underlying 19.6%). We model EBITDA margins of {{F.ebitdaMargin.0|pct}} / {{F.ebitdaMargin.1|pct}} / {{F.ebitdaMargin.2|pct}}.` },
    { h: 'Valuation: rich, but below its own short history', p: `At ₹${n0(price)}: ${n1(trailPe)}x trailing (₹${n1(trailEps)} EPS to Jun-2026), ${n1(fwdNow)}x FY27E and ${n1(fy28Now)}x FY28E. Since Jul-2025 the forward P/E has been ${n1(OWN.p25)}-${n1(OWN.p75)}x (middle half). ${peMult}x FY28E gives {{dcf.tp|inr}}; EV/EBITDA ₹${n0(mv('ev').value)}; the DCF ₹${n0(dcfV)} says cash flows alone do not support the price.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q4FY26 and FY26 results (due by end-November 2026; a September year-end allows 60 days): FY26 order intake and Q4 margin.',
    'Order disclosure: Q3FY26 orders were not given; a return to growth in transmission orders (765 kV, STATCOM, VSC HVDC) would answer the main bear point.',
    'Kalwa transformer doubling and Aurangabad switchgear expansion: commissioning ~mid-2027 (FY27).',
    'Site and timetable for the ₹2,060 cr greenfield transformer factory; FY26 dividend policy.',
    'Parent structure: Siemens AG (69%) vs Siemens Energy (6%, the technology owner); the CFO declined to comment on any transfer (May-2026).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const fwdF = fwd.filter(x => x[0] >= FROM);
const segX = ['FY25', ...F.years], segPt = [BL.FY25.pt, ...F.years.map(y => BL[y].pt)], segPg = [BL.FY25.pg, ...F.years.map(y => BL[y].pg)];
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Quarterly revenue: +31% in 9M FY26', unit: 'Revenue (₹ crore); September years (Q1 = Oct-Dec)', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.rev), fmt: 'num' }], labels: 'all', source: 'Company results; Screener.in' },
      { type: 'column', title: 'Order backlog: ₹12,790 cr to ₹19,331 cr in six quarters', unit: 'Order backlog at quarter end (₹ crore)', x: QL, series: [{ name: 'Backlog', values: SQ.map(q => q.orderBook), fmt: 'num' }], labels: 'all', source: 'Company press releases and presentations (Dec-2024 derived from the Q1FY26 growth rate)' },
    ] },
    { pair: [
      { type: 'column', title: 'Orders: flat at ~₹3,300 cr a quarter after FY25\'s peak', unit: 'New orders (₹ crore; Q2 figures derived from half-year totals; Q3FY26 not disclosed)', x: QL.slice(0, 6), series: [{ name: 'Orders', values: SQ.slice(0, 6).map(q => q.orders), fmt: 'num' }, { name: 'Revenue', values: SQ.slice(0, 6).map(q => q.rev), fmt: 'num' }], labels: 'none', source: 'Company press releases; H1FY26 presentation' },
      { type: 'line', title: 'Segment margins: transmission 17-24%, generation 15-22%', unit: 'Segment result / revenue (%)', x: QL, series: [{ name: 'Power Transmission', values: SQ.map(q => Math.round(q.ptResult / q.ptRev * 1000) / 10), fmt: 'pct' }, { name: 'Power Generation', values: SQ.map(q => Math.round(q.pgResult / q.pgRev * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 10, max: 30, source: 'Company segment results' },
    ] },
    { pair: [
      { type: 'column', title: 'Transmission drives growth; generation slows as its backlog shrinks', unit: 'Revenue by segment (₹ crore); FY26-28E = GAM', x: segX, series: [{ name: 'Power Transmission', values: segPt, fmt: 'num' }, { name: 'Power Generation', values: segPg, fmt: 'num' }], labels: 'none', source: 'AR FY25 segment note; GAM estimates' },
      { type: 'column', title: 'EPS: ₹30.9 (FY25) to ₹68 (FY28E)', unit: 'EPS (₹); FY26-28E = GAM', x: 'fin.labels', from: 'FY25', to: 'FY28E', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E since Jul-2025: median ${n1(OWN.med)}x, ${n1(fwdNow)}x now`, unit: 'Price ÷ next full September-year EPS (x)', x: fwdF.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdF.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes and the 30-Sep-2026 NSE close; FY26E-FY27E EPS = GAM estimates' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (standing on 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: `Broker notes and press reports (Jun-2025 to Sep-2026); median target ₹${n0(medTp)}` },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.transmission, P3.generation, P3.orders, P3.exports, P3.moat, p.financials, P4.q3, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
