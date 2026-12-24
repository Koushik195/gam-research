// Rubicon Research report, part B: cover, the story in charts, and the merger of part2-6 (business, history & IPO, industry,
// tailwind test, US portfolio and specialty, R&D engine, manufacturing & compliance, Arinna/India, moat, margins, earnings
// quality, capital, ownership, governance, Q1FY27, forecasts, street, valuation, verdict, glossary, statement notes).
// Shared inputs in RUBICON.ctx.js. Forecast and valuation figures are live tokens ({{...}}) that follow assumptions.json.
const X = require('./RUBICON.ctx');
const { D, V, A, n0, n1, pc, pc1, price, mv, MULT, HB, HALL, HB_brk, HB_pre, k, SECTOR, rating, epsU, epsSep28, fwdNow, trailPe, YRS, SA, SQ, FY26, Q1, F, drW, PEER_SET, shortName, shortDate, sPe, brk, gNeeded, buyBelow, sellAbove, ownMove } = X;
const P2 = require('./RUBICON.part2'), P3 = require('./RUBICON.part3'), P4 = require('./RUBICON.part4'), P5 = require('./RUBICON.part5'), P5b = require('./RUBICON.part5b'), P6 = require('./RUBICON.part6');

const cover = {
  headline: `A fast-growing US specialty-generics developer, priced for perfection: on Rubicon's own forward P/E since Jan-2026 and the sector's move the target is {{dcf.tp|inr}}, a ${rating}`,
  lead: `Rubicon Research develops hard-to-make generic medicines (modified-release tablets, liquids, nasal sprays) and sells them in the US, which brought 99% of FY26 revenue of ₹1,754 cr. Revenue has grown ~41% a year since FY21; Q1FY27 revenue rose 52% to ₹534 cr with an operating EBITDA margin of 24.2%, and management raised its FY27 margin floor to 23%. We forecast EPS of ₹${n1(epsU[0])} / ${n1(epsU[1])} / ${n1(epsU[2])} for FY27-29E (~${Math.round(X.epsCagr)}% a year). The only broker with a standing target (MOFSL) uses **P/E**, and so do we: Rubicon's median one-year-forward P/E since 1-Jan-2026 (${n1(HB.med)}x), lifted ${pc1(SECTOR)} for the pharma sector's move over the same window, gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**. The stock re-rated from ~${Math.round(HB_pre.med)}x to ~${Math.round(HB_brk.med)}x after June; on the post-break window alone the value is ₹${n0(brk.tp)} (${pc(brk.up)}), still short of a BUY. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A formulation specialist that converts its R&D', p: '86 approved US products, 88% of them on the market; prices of its portfolio rose 8% in FY22-25 while US generics fell 5% (company, Frost & Sullivan). Specialty products (one rival or none) rose from 13% of gross profit in FY23 to 36% in Q1FY27. On the company\'s own yardstick each rupee of R&D has brought ~3-6 rupees of extra revenue three years later.' },
    { h: 'Growth with capacity and filings behind it', p: '24 filings under US review, R&D of ₹500 cr+ over FY26-Q1FY28, and two new plants (Pithampur from Q1CY27, New Jersey in CY2027) after years of outsourcing part of its supply. Q1FY27 was the fourth quarter in a row ahead of MOFSL\'s estimates since the IPO, with a 24.2% operating EBITDA margin.' },
    { h: 'But one market, five buyers and slow cash', p: 'The US is 99% of revenue and five US wholesalers and buying groups take 72%. Chargebacks and rebates absorb half the list price. Operating cash flow was ₹205 cr against ₹247 cr of profit in FY26 and ₹29 cr in Q1FY27; inventory is ~550 days of material cost. General Atlantic, a promoter, still holds 27.45% after selling 8.4% in Aug-2026.' },
    { h: 'A price that already pays for the next leg', p: `₹${n0(price)} is ${n1(trailPe)}x trailing twelve-month EPS (to Jun-2026) and ${n1(fwdNow)}x our FY28E EPS. The stock's forward P/E nearly doubled after Jun-2026 while the pharma set's barely moved; the house rule reads the full window (median ${n1(HB.med)}x), so the target sits ${pc(V.upside)} below the price. The DCF (₹${n0(mv('dcf').value)}) needs ~${Math.round(gNeeded)}% growth for 15 years. SELL above ~₹${n0(sellAbove)}; BUY below ~₹${n0(buyBelow)}.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg'], ['ROE', 'roe', 'pct']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'GREEN' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Balance sheet', v: 'GREEN' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Valuation', v: 'RED' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): management said Q2 was "tracking well for sequential USD revenue growth"; our FY27E needs Q2-Q4 revenue ~12% above Q1\'s run-rate.',
    'Closure of the Jul-2026 USFDA Form 483 at Pithampur (two procedural observations) and the plant\'s commercial ramp-up from Q1CY27.',
    'US approvals from the 24 filings under review, and the new-launch cadence (12 approvals a year in FY25-26).',
    'Further selling by General Atlantic (27.45% left after the Aug-2026 blocks); the minimum promoter contribution is locked in until about Apr-2027 (our reading of the rules).',
    'US trade policy on imported medicines: management did not answer a direct question on tariffs on the Q1FY27 call.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const MO = D.street.targetPath;
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: ₹315 cr (FY21) to ~₹3,500 cr (FY29E)', unit: 'Revenue (₹ crore); FY27-29E = GAM', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [...['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => A.sales[X.ai(y)]), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', highlight: 'FY26', source: 'Screener.in (consolidated); GAM estimates' },
      { type: 'column', title: 'Quarterly revenue up 52% in a year, margin 22% to 24%', unit: 'Revenue (₹ crore), quarterly', x: SQ.map(q => q.q), series: [{ name: 'Revenue', values: SQ.map(q => q.revenue), fmt: 'num' }], labels: 'all', highlight: 'Q1FY27', source: 'Company investor presentations (Q2FY26 derived)' },
    ] },
    { pair: [
      { type: 'column', title: 'Specialty products: 13% of gross profit (FY23) to 36% (Q1FY27)', unit: 'Specialty share of gross profit (%)', x: ['FY23', 'FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Specialty', values: [FY26.specialty.fy23SharePct, FY26.specialty.sharePct, 32.8, Q1.specialtyGpSharePct], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'Q1FY27 and Q4FY26 decks (specialty = 0-1 competitor for a year, company definition)' },
      { type: 'hbar', title: 'Five US buyers took 72% of FY26 revenue', unit: 'Share of FY26 revenue (%)', x: ['Customer 1', 'Customer 2', 'Customer 3', 'Customer 4', 'Customer 5', 'All others'], series: [{ name: 'FY26', values: [FY26.customers.c1, FY26.customers.c2, FY26.customers.c3, FY26.customers.c4, FY26.customers.c5, 100 - FY26.customers.top5], fmt: 'pct' }], labels: 'all', highlight: 'Customer 1', source: 'AR FY26 consolidated note 32 (customers above 10% of revenue)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: −₹4.4 (FY22) to ₹33.8 (FY29E)', unit: 'EPS (₹); FY27-29E = GAM', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'EPS', values: [X.epsRep[2022], X.epsRep[2023], X.epsRep[2024], X.epsRep[2025], X.epsRep[2026], ...epsU.map(v => Math.round(v * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM Research' },
      { type: 'line', title: `Forward P/E since Jan-2026: median ${n1(HB.med)}x, ~${Math.round(HB_brk.med)}x since June`, unit: 'Price ÷ next full-year EPS (x)', x: sPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', min: 25, max: 75, lines: [{ v: MULT.base, text: `Target: ${MULT.base}x (median ${n1(HB.med)}x × ${k.toFixed(3)})`, color: '#cf8f1f' }], source: 'Screener.in daily prices; GAM estimates FY27-28E' },
    ] },
    { pair: [
      { type: 'hbar', title: `Pharma set ${pc1(SECTOR)} over Rubicon's window; Rubicon ${pc1(ownMove)}`, unit: 'Trailing P/E at the 30-Sep-2026 close vs median since 1-Jan-2026 (%)', x: [...[...PEER_SET].sort((a, c) => drW[c] - drW[a]).map(shortName), 'Rubicon (not in set)'], series: [{ name: 'vs median', values: [...[...PEER_SET].sort((a, c) => drW[c] - drW[a]).map(s => Math.round(drW[s] * 10) / 10), Math.round(ownMove * 10) / 10], fmt: 'pct' }], labels: 'all', highlight: 'Rubicon (not in set)', source: 'Screener.in P/E series; asof-peers.js; PLAYBOOK §7c peer set' },
      { type: 'column', title: 'MOFSL\'s target rose 2.6x in ten months, mostly on the multiple', unit: '₹ per share', x: MO.map(m => shortDate(m[0])), series: [{ name: 'MOFSL target', values: MO.map(m => m[1]), fmt: 'inr' }, { name: 'Share price on the day', values: MO.map(m => Math.round(m[2])), fmt: 'inr' }], labels: 'all', lines: [{ v: V.tp, text: `GAM target ₹${n0(V.tp)}`, color: '#cf8f1f' }], source: 'Trendlyne (MOFSL notes, Oct-2025 to Aug-2026); GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.portfolio, P3.rnd, P3.plants, P3.india, P4.moat, p.seasons, p.financials, P4.margins, P5.q1, P4.earnings, p.balance, P4.capital, P4.ownership(p.ownershipBase), P4.governance, P5.forecasts, P5.street, P5b.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
