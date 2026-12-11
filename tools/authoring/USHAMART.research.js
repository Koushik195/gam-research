// Usha Martin report, part B: cover, story in charts, and the merger of part2-6 (business, history, industry, tailwind test,
// products, geography, moat, Q1FY27, earnings quality, ownership, governance, forecasts, street, valuation, verdict, glossary,
// statement notes). Shared inputs in USHAMART.ctx.js / ctx2.js. Forecast and valuation figures are live tokens.
const X = require('./USHAMART.ctx');
const { F, V, A, n0, n1, SA, SQ, QL, b, price, OWN, OWNP, MULT, ALT, altTp, epsSep, sector5, rating, latest, medTp, fwdNow, fwd27, trailPe, fwdCore, mv, epsCoreB } = X;
const P2 = require('./USHAMART.part2'), P3 = require('./USHAMART.part3'), P4 = require('./USHAMART.part4'), P5 = require('./USHAMART.part5'), P6 = require('./USHAMART.part6');
const peMult = MULT.base;
const yrs = SA.map(a => a.fy);
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const cover = {
  headline: 'Usha Martin: the steel debt is gone and the rope business earns 20% margins; at 22x Sep-28E earnings the market already pays for it. Initiate at HOLD',
  lead: `Usha Martin is India's largest maker of steel wire ropes (65-70% of the Indian market) and sells 57% of its output abroad from plants in India, Dubai, Thailand and the UK. Since selling its steel business to Tata Steel in 2019 it has repaid ~₹3,300 cr of debt, lifted its EBITDA margin from 11% (FY20) to ${A.ebitdaMargin[b].toFixed(1)}% (FY26) and 20.1% in Q1FY27, and turned to net cash (₹465 cr at Jun-2026). The weak spot is volume: rope tonnes were flat in Q1FY27 (Middle East -28%), and FY24-26 growth came from price and mix. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E. The street values it on **P/E** (PL: 25x Sep-28E EPS, Buy ₹594; Anand Rathi Buy ₹620). Applying **${peMult}x** (its ${n1(OWN.med)}x forward-P/E median since Apr-2021 on EPS before one-offs, adjusted ${sector5 >= 0 ? '+' : '−'}${Math.abs(sector5).toFixed(1)}% for the peers' move) to **Sep-28E EPS of ₹${n1(epsSep.base)}** gives **{{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}.** Flags: the stock re-rated from ~4x to ~22x forward EPS inside our window (sensitivity: ₹${n0(altTp.postBreak)} on the post-Apr-2023 median); the DCF (₹${n0(dcfR)}) is well below the price. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A real franchise in a niche', p: 'Safety-critical ropes need approvals that take quarters to years; ~85% of demand is mandated replacement. Usha Martin holds 60-65% of Indian elevator ropes and over 95% of port ropes (Q1FY27 call), and is building share in US and European elevator, crane, mining and offshore ropes (sub-5% and ~10-12% shares).' },
    { h: 'The balance sheet is fixed', p: `Borrowings fell from ₹3,565 cr (FY19) to ₹${n0(A.borrowings[b])} cr (FY26, incl. leases); interest from ₹564 cr (FY17) to ₹20 cr. ROCE ~20%; rating upgraded to AA- (Jul-2026). Capex of ₹250-300 cr a year is funded from cash.` },
    { h: 'But growth is mostly price and mix', p: 'Revenue grew 4% a year in FY23-26; rope volume was 26 kt in each of Q1FY26, Q4FY26 and Q1FY27. The 10-12% volume guidance needs H2FY27 tonnes up ~15-20%, with the Middle East (9% of revenue) still disrupted. We model +12% revenue in FY27E.' },
    { h: 'Valuation: fair, not cheap', p: `At ₹${n0(price)} the stock trades at ${n1(fwd27)}x FY27E and ${n1(fwdNow)}x FY28E EPS (${n1(trailPe)}x trailing) against ~4x in Apr-2021. Our ${peMult}x on Sep-28E gives {{dcf.tp|inr}}; the street's 25x gives ₹${n0(altTp.street)} on our EPS. HOLD.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n2'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'GREEN' },
    { k: 'Valuation', v: 'AMBER' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): volume against the 10-12% guide; margin after the end-June fall in LRPC prices.',
    'Elevator-rope capacity (6,000 t) commissioning in phases from Oct-2026, complete by Q1FY28.',
    'Middle East: ceasefire and rebuilding (crane, port, offshore and bridge demand) or a longer disruption.',
    'Plasticated LRPC approvals (one global customer verbally approved) and OceanFibre scale-up (GBP2-3 mn to GBP10 mn).',
    'Legacy cases: ED/CBI proceedings on old iron-ore sales (trial court, Ranchi); further promoter selling.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue by product: rope is 73%; LRPC shrinking', unit: '₹ crore (consolidated)', x: yrs, series: [{ name: 'Wire rope', values: SA.map(a => a.rope), fmt: 'num' }, { name: 'Wire & strand', values: SA.map(a => a.wire), fmt: 'num' }, { name: 'LRPC', values: SA.map(a => a.lrpc), fmt: 'num' }, { name: 'Other', values: SA.map(a => a.other), fmt: 'num', color: '#8a8f98' }], labels: 'none', source: 'Q4FY23, Q4FY25, Q3FY26 and Q4FY26 presentations; GAM Research (other = residual)' },
      { type: 'line', title: 'Quarterly EBITDA margin: 15.6% (Q4FY25) to 20-22%', unit: 'Operating EBITDA margin (%)', x: QL, series: [{ name: 'Margin', values: SQ.map(q => q.opm), fmt: 'pct' }], labels: 'all', min: 10, max: 24, source: 'Company presentations' },
    ] },
    { pair: [
      { type: 'column', title: 'EBITDA per tonne: ₹26,500 (FY23) to ₹40,600 (Q1FY27)', unit: '₹ per tonne (excl. UM Cables)', x: [...SA.filter(a => a.ebitdaPerT).map(a => a.fy), 'Q1FY27'], series: [{ name: 'EBITDA/t', values: [...SA.filter(a => a.ebitdaPerT).map(a => a.ebitdaPerT), SQ.at(-1).ebitdaPerT], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation (27-Jul-2026)' },
      { type: 'column', title: 'Rope tonnes flat for a year', unit: '\'000 tonnes sold', x: SQ.filter(q => q.vol).map(q => q.q), series: [{ name: 'Wire rope', values: SQ.filter(q => q.vol).map(q => q.volRope), fmt: 'num' }, { name: 'Wire', values: SQ.filter(q => q.vol).map(q => q.volWire), fmt: 'num' }, { name: 'LRPC', values: SQ.filter(q => q.vol).map(q => q.volLrpc), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation; PL (30-Jul-2026)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: reported vs before one-offs', unit: '₹ per share', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Reported', values: [2021, 2022, 2023, 2024, 2025, 2026].map(y => X.epsRep[y]), fmt: 'n1' }, { name: 'Before one-offs', values: [2021, 2022, 2023, 2024, 2025, 2026].map(y => Math.round(X.epsCore[y] * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26; GAM Research' },
      { type: 'column', title: `Our EPS: ₹${n1(epsCoreB)} (FY26, core) to ₹${n1(F.eps[2])} (FY29E)`, unit: 'EPS (₹)', x: ['FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [A.eps[b], ...F.eps], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ~4x in 2021, ${Math.round(fwdNow)}x on FY28E now; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS before one-offs (x)', x: fwdCore.map(x => x[0]), series: [{ name: 'Forward P/E', values: fwdCore.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Since Apr-2021: ${n1(OWN.med)}x` }, { v: peMult, text: `Our target: ${peMult}x`, color: '#cf8f1f' }], source: 'Screener.in prices (every fifth week); EPS before one-offs, GAM estimates FY27-29E' },
      { type: 'hbar', title: `Our ₹${n0(V.tp)} vs the street (Jul-Sep 2026)`, unit: `₹ per share; CMP ₹${n0(price)}`, x: [...latest.map(s => s.broker), 'GAM (base)'], series: [{ name: 'Target', values: [...latest.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'PL Q1FY27 note (30-Jul-2026); Anand Rathi initiation (14-Sep-2026, Trendlyne)' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.ropes, P3.wireLrpc, P3.geography, P3.moat, p.financials, P4.q1, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
