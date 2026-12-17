// Vedant Fashions report, part B: cover, the story in charts, and the merger of part2-6 (business, history, industry, tailwind
// test, network and brands, the franchise model and its accounting, moat, Q1FY27, earnings quality, ownership, governance,
// forecasts, street, valuation, verdict, glossary, statement notes). Shared inputs in MANYAVAR.ctx.js; forecast and valuation
// figures are live tokens ({{...}}) that follow assumptions.json. As of 30-Sep-2026.
const X = require('./MANYAVAR.ctx');
const { F, V, SA, SQ, n0, n1, price, mv, OWN, POST, OWN12, sector, MULT, ALT, epsSep, rating, medTp, Q1, build, BL, sa, C, mo } = X;
const P2 = require('./MANYAVAR.part2'), P3 = require('./MANYAVAR.part3'), P4 = require('./MANYAVAR.part4'), P5 = require('./MANYAVAR.part5'), P6 = require('./MANYAVAR.part6');
const g = (a, c) => Math.round((a / c - 1) * 1000) / 10;
const SH = C.business.storeHistory, CS = C.business.customerSales;

const cover = {
  headline: `India's wedding-wear leader, three years without growth, now at a third of its old multiple: the house rule says BUY; the only standing broker says Neutral`,
  lead: `Vedant Fashions owns Manyavar, the leading men's wedding and celebration-wear brand, plus Mohey (women), Twamev (premium), Manthan and Mebaz, sold mostly through ~500 franchisee-run stores. It is one of India's most profitable consumer businesses (FY26 EBITDA margin ${n1(sa('FY26').marginPct)}%, no debt, ₹1,225 cr of cash and investments) but revenue has grown ${n1(X.CAGR.MANYAVAR)}% a year since FY23 and profit has fallen each year. Q1FY27 was better: revenue +${g(Q1.revenue, Q1.revenueQ1FY26)}%, same-store sales +${Q1.sssgPct}%, profit +${g(Q1.pat, Q1.patQ1FY26)}%. We forecast EPS of ₹${n1(F.eps[0])} / ₹${n1(F.eps[1])} / ₹${n1(F.eps[2])} for FY27-29E, helped by a much fuller wedding calendar in 2027. The street values Vedant on one-year-forward P/E (MOSL 25x Sep-28E). The house rule (Vedant's own forward P/E median since listing, ${n1(OWN.med)}x, cut by the ${Math.abs(sector).toFixed(1)}% de-rating of listed retailers over the same window) gives **${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = {{dcf.tp|inr}} ({{dcf.upside|chg}}): we initiate with ${rating}**, and flag that the rule reads the stock's collapse from 60-90x to ~27x as temporary. Since Apr-2025 the same method gives ~₹${n0(X.tpAt(ALT.post))}; the last 12 months ~₹${n0(X.tpAt(ALT.last12))}; MOSL ₹${n0(mo.tp)}; DCF ₹${n0(mv('dcf').value)}. Bull {{scen.bull.tp|inr}}; bear {{scen.bear.tp|inr}}.`,
  arguments: [
    { h: 'A great model that stopped growing', p: `Customer sales grew from ₹${n0(CS.cr[1])} cr (FY23) to ₹${n0(CS.cr[4])} cr (FY26), ${n1((Math.pow(CS.cr[4] / CS.cr[1], 1 / 3) - 1) * 100)}% a year, while the store area grew from ${SH.areaMnSqft[1]} to ${SH.areaMnSqft[4]} mn sq ft: revenue per sq ft fell from ₹${n0(SH.revPerSqft[1])} to ₹${n0(SH.revPerSqft[4])}. Wedding dates, weak mid-premium demand and a wave of new ethnic-wear brands all played a part; management closed 18 stores in Q1FY27.` },
    { h: 'Early signs of a turn, and a better 2027 calendar', p: `SSSG improved from 1.8% (9MFY26) to 4.6% (Q4FY26) and ${Q1.sssgPct}% (Q1FY27); management targets a 'very good' FY27 and says rivals are closing stores. MOSL counts 96 wedding dates in CY2027 vs 60 in CY2026, most of them in Jan-Jun 2027. We model customer sales +${BL.customerSalesGrowth.join('% / +')}% for FY27-29E.` },
    { h: 'Margins have room to stabilise, not to return to 50%', p: `The GST rise to 18% on ~90% of the range (Sep-2025) cut the share of customer sales Vedant keeps (73.2% to 71.5%) and gross margin (67.2% to 65.7%). We hold the EBITDA margin at ${n1(F.ebitdaMargin[0])}-${n1(F.ebitdaMargin[2])}% (FY23: ${n1(sa('FY23').marginPct)}%), with advertising kept at ~6% of revenue.` },
    { h: 'Valuation: cheap against its past, fair against its growth', p: `At ₹${n0(price)} the stock trades at ${n1(X.sepNow)}x Sep-28E EPS vs a ${n1(OWN.med)}x median since listing; it rose ~30% between the Q1 results and ${X.ASOF_TXT} with no announcement. The rule restores most of the old premium (${MULT.base}x) and lands far above MOSL's ₹${n0(mo.tp)} and the DCF (₹${n0(mv('dcf').value)}). The post-break window (${n1(POST.med)}x since Apr-2025 × the peers' ${X.pc1(X.subsets.post)} move) gives HOLD; the last 12 months (${n1(OWN12.med)}x) SELL.` },
  ],
  keyRows: [['Revenue (₹ cr)', 'sales', 'num'], ['growth', 'salesGrowth', 'chg'], ['EBITDA margin', 'ebitdaMargin', 'pct'], ['Net profit (₹ cr)', 'pat', 'num'], ['EPS (₹)', 'eps', 'n1'], ['EPS growth', 'epsGrowth', 'chg']],
  flags: [
    { k: 'Accounting', v: 'AMBER' },
    { k: 'Governance', v: 'AMBER' },
    { k: 'Predictability', v: 'AMBER' },
    { k: 'Earnings momentum', v: 'AMBER' },
    { k: 'Competitive position', v: 'AMBER' },
    { k: 'Valuation (house rule)', v: 'GREEN' },
  ],
  catalysts: [
    'Q2FY27 results (due by mid-November 2026): the off-season quarter with a late Navratri; whether SSSG holds above 3% and gross openings start.',
    'The Nov-2026 to Mar-2027 wedding season (Q3-Q4FY27), with wedding dates in January 2027 (none in January 2026): the test of the high-single-digit SSSG ambition.',
    'Net area growth turning positive in FY27 (1.77 mn sq ft at Jun-2026) and faster openings in FY28.',
    'Mohey and Twamev growth, and the Diwas value brand in multi-brand outlets and quick commerce.',
    'Capital allocation: any rise in payout or a buyback from ~₹1,225 cr of cash and investments.',
  ],
};

// ---------------------------------------------------------------- Story in charts
const FYS = ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], QS = SQ.filter(q => q.customerSales);
const narrative = {
  id: 'narrative', nav: 'The story in charts', kicker: 'The story in 8 exhibits', title: 'The story in charts',
  blocks: [
    { pair: [
      { type: 'column', title: 'Revenue: flat since FY23; we see ~5-8% growth from FY27', unit: 'Revenue (₹ crore)', x: [...FYS, ...F.years], series: [{ name: 'Revenue', values: [...FYS.map(y => sa(y).revenue), ...F.sales.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Screener.in (standalone); GAM estimates FY27-29E' },
      { type: 'column', title: 'Store area +38% since FY22; revenue per sq ft down 18% since FY23', unit: 'Retail area (mn sq ft) / revenue per sq ft (₹ thousand)', x: SH.fy, series: [{ name: 'Area (mn sq ft)', values: SH.areaMnSqft, fmt: 'n1' }, { name: 'Revenue per sq ft (₹ thousand)', values: SH.revPerSqft.map(v => Math.round(v / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'MOSL 1QFY27 update (27-Jul-2026), Exhibit 3, from company data' },
    ] },
    { pair: [
      { type: 'column', title: 'Customer sales by quarter: Q1FY27 +3.4% on fewer wedding dates', unit: 'Customer sales (₹ crore, incl. GST)', x: QS.map(q => q.q), series: [{ name: 'Customer sales', values: QS.map(q => q.customerSales), fmt: 'num' }], labels: 'all', source: 'Company presentations and calls; Q2FY26 derived from 9MFY26' },
      { type: 'line', title: 'EBITDA margin by quarter: 42-47%, lower since the GST change', unit: 'EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'EBITDA margin', values: SQ.map(q => Math.round(q.ebitda / q.revenue * 1000) / 10), fmt: 'pct' }], labels: 'all', min: 35, max: 50, source: 'Screener.in (standalone quarterly results)' },
    ] },
    { pair: [
      { type: 'column', title: 'EPS: down three years running, back above FY23 in FY28E', unit: 'EPS (₹)', x: ['FY23', 'FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'EPS', values: [...['FY23', 'FY24', 'FY25', 'FY26'].map(y => sa(y).eps), ...F.eps.map(e => Math.round(e * 10) / 10)], fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
      { type: 'column', title: 'Wedding dates by fiscal quarter: Q1FY28 has 44 vs 24', unit: 'Wedding dates (MOSL count)', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27', 'Q2FY27', 'Q3FY27', 'Q4FY27', 'Q1FY28'], series: [{ name: 'Wedding dates', values: [29, 0, 17, 20, 24, 5, 11, 29, 44], fmt: 'num' }], labels: 'all', source: 'MOSL 1QFY27 update (27-Jul-2026), Exhibits 4-5 (Q1FY28 = Apr-Jun 2027 from the CY2027 calendar)' },
    ] },
    { pair: [
      { type: 'line', title: `Forward P/E: ${n1(X.fwdNow)}x FY28E now (${n1(X.sepNow)}x Sep-28E) vs ${n1(OWN.med)}x median since Jun-2022`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes; reported EPS FY23-26, GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Our {{dcf.tp|inr}} vs the street and the cross-checks', unit: `₹ per share; CMP ₹${n0(price)}`, x: ['MOSL (27-Jul-26)', 'Post-break window', 'Last 12 months', 'DCF', 'GAM (base)'], series: [{ name: 'Value', values: [mo.tp, X.tpAt(ALT.post), X.tpAt(ALT.last12), Math.round(mv('dcf').value), V.tp], fmt: 'inr' }], labels: 'all', highlight: 'GAM (base)', lines: [{ v: 'P.last', axis: 'x', text: 'CMP', color: '#b4232a' }], source: 'MOSL 1QFY27 update; GAM Research' },
    ] },
  ],
};

module.exports = {
  rating, cover,
  sections: p => [narrative, P2.business, P2.history, P2.industry, P2.tailwind, P3.network, P3.model, P3.moat, p.financials, P4.guidance, p.capital, P4.quality, p.balance, P4.ownership(p.ownershipBase), P4.governance, P4.forecasts, P5.street, P5.valuation, P6.risks, p.statements, P6.glossary],
  statementNotes: P6.statementNotes,
};
