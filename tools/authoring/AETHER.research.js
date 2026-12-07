// Aether Industries report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry,
// tailwind test, CEM, LSM, CRAMS & new platforms, capacity & capex, moat, margins, earnings quality, capital & returns,
// ownership, governance, Q1FY27, forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in
// AETHER.ctx.js / AETHER.val.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./AETHER.val');
const { V, n0, n1, pc1, price, mv, MULT, HB, k, sector, rating, epsU, epsSep28, fwdNow, trailPe, YRS, SA, SQ, LINES, ST, MW, PEER_SET, shortName, shortDate, sPe, implPeAtPrice, medTp, ownMv, ccShare, hsie, gapE, epsEx } = X;
const P2 = require('./AETHER.part2'), P3 = require('./AETHER.part3'), P4 = require('./AETHER.part4'), P5 = require('./AETHER.part5'), P5b = require('./AETHER.part5b'), P6 = require('./AETHER.part6');

const cover = {
  headline: `A real shift to contract manufacturing, priced at ~${Math.round(implPeAtPrice)}x Sep-28E EPS; our rule gives ${MULT.base}x: target {{dcf.tp|inr}}, ${rating}`,
  lead: `Aether Industries (Surat) makes complex specialty intermediates under three models: contract/exclusive manufacturing (CEM, 45% of FY26 revenue of ₹1,160 cr), large-scale products (LSM, 42%) and contract research (CRAMS, 9%). CEM for Baker Hughes, Milliken, Saudi Aramco and others grew from ₹154 cr in FY24 to ₹524 cr in FY26 and ₹166 cr in Q1FY27 (+75%), and a ₹2,200-2,300 cr site (Magnum) is starting up. But returns are thin (ROE ~9%), working capital is ~180 days, and net debt is rising. We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E, ${Math.round(-gapE[0])}-${Math.round(-gapE[1])}% below HSIE. The street values Aether on **P/E**, and so do we: Aether's median one-year-forward P/E since Oct-2022 (${n1(HB.med)}x), cut ${Math.abs(Math.round(sector))}% for the specialty-chemicals sector's de-rating over the same window, gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. Cross-checks: EV/EBITDA ₹${n0(mv('ev').value)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'The business model is changing for the better', p: 'CEM + CRAMS rose from 30% of revenue (FY23) to 60% (Q1FY27) on long-term take-or-pay contracts; management targets 70%. Baker Hughes alone is ~₹70 cr a quarter; Dow picked Aether for an exclusive silicones research programme.' },
    { h: 'But the returns are not there yet', p: 'ROE 9.4% and ROCE ~10% in FY26 after ₹1,377 cr of IPO and QIP money; inventory 345 days; free cash flow negative every year since FY20 (−₹481 cr in FY26). Net debt went from ₹373 cr of net cash (Mar-24) to ₹516 cr of debt (Jun-26).' },
    { h: 'Concentration and one-offs', p: 'The largest customer is 19% of revenue (10% in FY24); oil & gas (mostly Baker Hughes) is 31% of Q1FY27. FY26 profit included a ₹25.8 cr fire-insurance claim and ₹16 cr of forex gains; LSM prices are up ~22% on the Middle East shock, which may not last.' },
    { h: 'The price has run far ahead', p: `₹${n0(price)} is ${n1(trailPe)}x trailing and ${n1(fwdNow)}x our FY28E EPS. Aether's own trailing P/E sits ${pc1(ownMv)} vs its median since Oct-2022 while the specialty-chemicals peers sit ${pc1(sector)} below theirs. HSIE's ₹${n0(medTp)} (ADD, 14-Jul) is the only standing target we could confirm.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): first revenue from the three Magnum LSM products; CEM momentum; working-capital days.',
    'Two more Magnum blocks (semiconductor monomers and a European major\'s CEM programme) targeted for Q3FY27.',
    'New CEM contracts: management says four to five partners stand behind every one it can name; Baker Hughes has ten more molecules in development (HSIE).',
    'Dow silicones programme: pilot results and any commercial framework (no date given).',
    'Debt refinancing into term loans and the Mar-27 working-capital target (~160 days).',
  ],
};

// ---------------------------------------------------------------- Story in charts
const H = SA;
const STREET_TP = ST.filter(s => s.tp).slice().sort((a, c) => c.tp - a.tp);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Contract manufacturing is taking over the revenue mix', unit: 'Revenue (₹ crore)', x: [...H.map(h => h.fy), ...YRS], series: [{ name: 'CEM', values: [...H.map(h => Math.round(h.cem)), ...LINES.cem.map(Math.round)], fmt: 'num' }, { name: 'LSM', values: [...H.map(h => Math.round(h.lsm)), ...LINES.lsm.map(Math.round)], fmt: 'num' }, { name: 'CRAMS', values: [...H.map(h => Math.round(h.crams)), ...LINES.crams.map(Math.round)], fmt: 'num' }], minLabel: 90, source: 'Results notes and decks (FY23 from deck percentages); GAM estimates FY27-29E' },
      { type: 'line', title: `CEM + CRAMS: 30% of revenue (FY23) → ${Math.round(ccShare[2])}% (FY29E)`, unit: '% of revenue', x: [...H.map(h => h.fy), ...YRS], series: [{ name: 'CEM + CRAMS', values: [...H.map(h => h.cemCramsPct), ...ccShare.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 80, source: 'Company; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: 'Quarterly CEM revenue: ₹33 cr → ₹166 cr', unit: 'CEM revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'CEM', values: SQ.map(q => q.cem), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company decks and results notes' },
      { type: 'line', title: 'Return on equity stuck below 10% since the IPO', unit: 'ROE (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'ROE', values: [...X.A.roe.slice(X.ai('FY22')).map(v => Math.round(v * 10) / 10), ...X.F.roe.map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 45, source: 'Screener.in; GAM estimates' },
    ] },
    { pair: [
      { type: 'column', title: `EPS before fire items: ₹${n1(epsEx(2024))} (FY24) to ₹${n1(epsU[2])} (FY29E)`, unit: 'EPS (₹); FY27-29E = GAM', x: ['FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [X.epsRep[2023], ...[2024, 2025, 2026].map(y => Math.round(epsEx(y) * 10) / 10), ...epsU.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; AR FY26; GAM Research' },
      { type: 'line', title: `Forward P/E since Oct-2022: median ${n1(HB.med)}x, target ${MULT.base}x, today ~${Math.round(fwdNow)}x`, unit: 'Price ÷ next full-year EPS (x)', x: sPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, max: 130, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x (× ${k.toFixed(3)})`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; EPS before fire-related items; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: `Chemical stocks de-rated ${pc1(sector)} over Aether's window; Aether ${pc1(ownMv)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs median since 1-Oct-2022 (%)', x: [...[...PEER_SET].sort((a, c) => MW[c].mv - MW[a].mv).map(shortName), 'Aether (not in set)'], series: [{ name: 'vs median', values: [...[...PEER_SET].sort((a, c) => MW[c].mv - MW[a].mv).map(s => Math.round(MW[s].mv * 10) / 10), Math.round(ownMv * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Aether (not in set)', source: 'Screener.in P/E series; asof-peers.js' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street (notes on or before 30-Sep-26)', unit: `₹ per share; CMP ₹${n0(price)}`, x: [...STREET_TP.map(s => `${s.broker.replace(/ \(.*$/, '').replace(/, prior note/, '')} (${shortDate(s.date)})`), 'GAM (base)'], series: [{ name: 'Target', values: [...STREET_TP.map(s => s.tp), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'HSIE (1-Jul and 14-Jul-2026); Kotak (Jun-2025, stale); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.cem, P3.lsm, P3.crams, P3.capacity, P4.moat, p.seasons, p.financials, P4.margins, P5.q1, P4.earnings, p.balance, P4.capital, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, P5b.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
