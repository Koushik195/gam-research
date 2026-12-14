// CYIENT report, part B: cover, story in charts, and the merger of part2-4b (business, history, industry and ER&D peers,
// DET units, DLM and semiconductors, deals and acquisitions, people, margins, moat, guidance record, earnings quality,
// ownership, governance, forecasts, street, valuation, risks, glossary, statement notes). Shared inputs in CYIENT.ctx.js.
// Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./CYIENT.ctx');
const { V, n0, n1, pc1, SQ, Q1, FY26, DET, price, eps, epsSep28, peMult, HB, rating, medTp, chartLong, withTp, R, EMK, PLB, SC, mcap, EPS26ADJ, SENSV, streetSvc, streetAtOurs } = X;
const P2 = require('./CYIENT.part2'), P3 = require('./CYIENT.part3'), P4 = require('./CYIENT.part4');
const b = R.base, svcMkt = (price - b.dlm - b.semis) / b.svcEps, dlmShare = b.dlm / price * 100;

const cover = {
  headline: `The market pays ~${Math.round(svcMkt)}x for Cyient's engineering services after two years of missed guidance; the house multiple (${b.mult}x) plus the listed Cyient DLM stake gives {{dcf.tp|inr}}: ${rating}, with two regime-break flags`,
  lead: `Cyient designs and maintains aircraft parts, rail signalling, telecom networks, utility grids and mining and energy plants for ~300 clients (its DET services business, ${Math.round(FY26.segRevenue.DET / FY26.revenue * 100)}% of FY26 revenue), owns 52% of the listed electronics manufacturer Cyient DLM (${Math.round(FY26.segRevenue.DLM / FY26.revenue * 100)}%) and is building a chip business, Cyient Semiconductors. FY26 revenue was ₹${n0(FY26.revenue)} cr (−4.3% in constant currency) and profit ₹${n0(FY26.patAttributable)} cr, or EPS ₹${n1(FY26.epsNormalised)} before ₹106 cr of one-offs. In 2026 it changed shape: a ₹720 cr buyback, Kinetic Technologies (power chips, US$85 mn for 74%) and TAO Digital (software engineering, up to US$218 mn), mostly debt-funded. We forecast EPS ₹${n1(eps[0])} / ₹${n1(eps[1])} / ₹${n1(eps[2])} (FY27-29E) and value it as the street does, a sum of the parts: services at ${b.mult}x Sep-28E services EPS (₹${n0(b.svc)}), the DLM stake at market less 20% (₹${n0(b.dlm)}) and nothing for the chip business beyond its losses (−₹${n1(Math.abs(b.semis))}).`,
  arguments: [
    { h: 'The services business has stopped shrinking, but only just', p: `DET revenue was US$${DET.fy26.usdM} mn in FY26 (−0.7% cc) and US$${Q1.det.usdM} mn in Q1FY27 (−0.9% YoY cc): aerospace and rail grew ${DET.buYoyCcPct.Q1FY27['T&M']}% while energy and mining fell ${Math.abs(DET.buYoyCcPct.Q1FY27.SU)}%. Order intake (US$${Q1.det.orderIntakeUsdM} mn, five large deals) is better than revenue. We assume organic DET is flat in dollars in FY27 and grows 5-6% after; TAO adds US$45 mn in FY27 and ~US$100 mn a year after.` },
    { h: 'Management has missed every target since FY25', p: 'FY25 guidance went from high-single-digit growth to flat (Jul-2024) to −2.7% (Jan-2025), when the CEO resigned; FY26 had no guidance; the 15% DET EBIT exit target slipped from Q4FY27 to H1FY28 in Jul-2026. We model DET EBIT of ~14% by FY29E, below the Investor Day aim of 15%+.' },
    { h: `A quarter of the price is Cyient DLM`, p: `Cyient's 52.11% of Cyient DLM was worth ₹${n0(b.dlmCr / 0.8)} cr at the 30-Sep close (₹${n0(b.dlm / 0.8)} a Cyient share); less the 20% holding-company discount it is ₹${n0(b.dlm)}, ${Math.round(dlmShare)}% of the price. DLM trades at ~88x trailing earnings, so the stake is worth far more than the ~₹${n1(b.dlmEps[1])}/share of profit it adds.` },
    { h: `Valuation: ${b.mult}x for services against ~${Math.round(svcMkt)}x in the price`, p: `Our services multiple is Cyient's own five-year median forward P/E (${n1(HB.med)}x) less the IT sector's 31.3% de-rating. Brokers use 9-12x on DET earnings (median ${streetSvc}x, which on our numbers gives ₹${n0(streetAtOurs)}); the street's median target is ₹${n0(medTp)}. The BUY depends on the five-year history, which includes the 2023-24 peak; both regime-break windows give higher multiples, but the last six months alone give a HOLD (₹${n0(SENSV[4].v)}).` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'RED' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Valuation', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due in October 2026): the first month of TAO, the post-buyback share count, the wage-hike timing and whether DET revenue grows in dollars again.',
    'DET EBIT margin path toward the 15% exit target now set for H1FY28 (13.2% normalised in Q1FY27).',
    'Strategic Units (energy, mining): when the energy project roll-off ends (management: one to two quarters from Jul-2026).',
    'Cyient Semiconductors: SCL fab modernisation contract, Kinetic integration and the breakeven promised for FY28; any further outside funding.',
    'Cyient DLM order execution and its share price, which moves ~26% of Cyient\'s value.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const det = SQ.filter(q => q.detUsdM != null), long = chartLong.filter(x => x[0] >= '2016-04-01');
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: `Group revenue per quarter: ₹1,676-1,926 cr in FY25-26, ₹${n0(Q1.groupRevenue)} cr in Q1FY27 with Kinetic`, unit: 'Revenue per quarter (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenueCr), fmt: 'num' }], labels: 'all', source: 'Screener.in (consolidated)' },
      { type: 'column', title: `DET services in dollars: US$161-167 mn a quarter for six quarters`, unit: 'DET revenue per quarter (US$ mn)', x: det.map(q => q.q), series: [{ name: 'DET revenue', values: det.map(q => q.detUsdM), fmt: 'n1' }], labels: 'all', min: 0, source: 'Company presentations (Q2FY26 derived from FY26 less three quarters)' },
    ] },
    { pair: [
      { type: 'hbar', title: 'FY26 revenue by segment: services are four-fifths', unit: 'FY26 revenue (₹ crore)', x: ['DET (services)', 'Cyient DLM (52%)', 'Semiconductors', 'Others'], series: [{ name: 'FY26', values: ['DET', 'DLM', 'Semis', 'Others'].map(k => Math.round(FY26.segRevenue[k])), fmt: 'num' }], labels: 'all', source: 'AR FY26 segment note (before ₹75 cr of inter-segment eliminations)' },
      { type: 'column', title: 'Aerospace and rail grow; energy and mining shrink', unit: 'Constant-currency growth YoY (%)', x: ['Transportation & Mobility', 'Networks & Infrastructure', 'Strategic Units'], series: [{ name: 'FY26', values: [DET.buYoyCcPct.FY26['T&M'], DET.buYoyCcPct.FY26['N&I'], DET.buYoyCcPct.FY26.SU], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation; Q1FY27: T&M +14.8%, Strategic Units −26.2%' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before one-offs: ₹${n1(X.adj[2024])} (FY24), ₹${n1(EPS26ADJ)} (FY26), ₹${n1(eps[2])} (FY29E)`, unit: 'EPS (₹; FY23-26 before exceptional items)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], series: [{ name: 'EPS', values: [X.adj[2022], X.adj[2023], X.adj[2024], X.adj[2025], X.adj[2026], ...eps].map(v => Math.round(v * 10) / 10), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company normalised EPS (FY25-26); GAM estimates FY27-29E (per post-buyback share)' },
      { type: 'line', title: `Forward P/E since FY17: 8-21x before 2021, 29-37x in FY24-25, ${n1(long.at(-1)[1])}x now`, unit: 'Price ÷ next full-year EPS (x; before exceptional items)', x: long.map(x => x[0]), series: [{ name: 'Forward P/E', values: long.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 2, lines: [{ v: HB.med, text: `Median since Apr-2021: ${n1(HB.med)}x` }, { v: b.mult, text: `Our services multiple: ${b.mult}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; company EPS; GAM Research' },
    ] },
    { pair: [
      { type: 'hbar', title: 'What we pay for: services, the DLM stake, minus chip losses', unit: '₹ per Cyient share (base case)', x: [`Services (${b.mult}x × ₹${n1(b.svcEps)})`, 'Cyient DLM stake less 20%', 'Semiconductors (losses to breakeven)', 'Target'], series: [{ name: 'Value', values: [Math.round(b.svc), Math.round(b.dlm), Math.round(b.semis), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'Target', source: 'GAM Research (CYIENT.val.js)' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (to 30-Sep-2026)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...withTp.map(s => s.broker + (s.verified ? '' : ' *')), `Street median (${withTp.length})`, 'GAM (base)'], series: [{ name: 'Target', values: [...withTp.map(s => s.tp), medTp, V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'Broker notes and press (Jul-Aug 2026); * press round-up, not verified against the note; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.segments, P2.dlm, P2.semis, P2.deals, P2.people, P2.margins, P3.moat, p.financials, P3.guidance, p.capital, P3.quality, p.balance, P3.ownership(p.ownershipBase), P3.governance, P3.forecasts, P4.street, P4.valuation, P4.risks, p.statements, P4.glossary],
  statementNotes: P4.statementNotes,
};
