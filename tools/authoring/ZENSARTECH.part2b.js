// ZENSARTECH report, part 2b: verticals in depth, clients and deals (concentration, the $210m mega deal, bookings, dated
// wins), AI, people, and the margin bridge. Re-exported by ZENSARTECH.part2.js.
const X = require('./ZENSARTECH.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, SQ, MD, C } = X;
const d = v => (v == null ? '–' : `${v}%`), dc = v => (v == null ? '–' : pc1(v));
const ob = SQ.filter(q => q.orderBookUsdM != null);

const segments = {
  id: 'segments', nav: 'Verticals', kicker: 'Verticals', title: 'Verticals: BFS is growing on the mega deal; MCS, TMT and HLS all shrank in Q1FY27',
  blocks: [
    { exhibit: { type: 'table', title: 'Quarterly revenue and vertical growth (constant currency, QoQ)', head: ['Quarter', 'Revenue (US$ m)', 'Company CC QoQ', 'BFS', 'MCS', 'TMT', 'HLS', 'EBITDA margin'], rows: SQ.map(q => [q.q, n1(q.usdRevM), dc(q.ccQoqPct), dc(q.bfsCcQoq), dc(q.mcsCcQoq), dc(q.tmtCcQoq), dc(q.hlsCcQoq), d(q.ebitdaPct)]), source: 'Company presentations (Q3FY25 to Q1FY27)' } },
    { p: `**BFS** (${Q1.verticalSharePct.bfs}% of Q1FY27 revenue) is the only growth engine: +${FY26.verticalUsdGrowthPct.bfs}% in dollars in FY26 and +${Q1.verticalCcQoq.bfs}% QoQ in Q1FY27 as the $${MD.tcvUsdM}m deal ramped; management says BFS grew even without it. **MCS** (${Q1.verticalSharePct.mcs}%) has gone sideways for two years (${pc1(FY26.verticalUsdGrowthPct.mcs)} in FY26, ${pc1(Q1.verticalCcYoy.mcs)} YoY in Q1FY27) on weak consumer spending in Europe; management is "less bullish" on it. **TMT** (${Q1.verticalSharePct.tmt}%) fell ${Math.abs(FY26.verticalUsdGrowthPct.tmt)}% in FY26 and ${Math.abs(Q1.verticalCcYoy.tmt)}% YoY in Q1FY27, its fourth straight quarterly fall, because the largest client is taking work in-house; outside that client TMT is "performing well". **HLS** (${Q1.verticalSharePct.hls}%) grew ${FY26.verticalUsdGrowthPct.hls}% in FY26, then lost work at one or two clients to vendor consolidation and FDA-related delays (${pc1(Q1.verticalCcYoy.hls)} YoY); about 75% of that loss has been won back elsewhere.` },
    { exhibit: { type: 'stacked', title: 'Mix: BFS up from 40% (FY25) to 49% (Q1FY27); TMT down from 22% to 16%', unit: 'Share of revenue (%)', x: ['FY25', 'FY26', 'Q4FY26', 'Q1FY27'], series: [['BFS', 'bfs'], ['MCS', 'mcs'], ['TMT', 'tmt'], ['HLS', 'hls']].map(([name, k]) => ({ name, values: [FY25.verticalSharePct[k], FY26.verticalSharePct[k], X.qq('Q4FY26')[k + 'Pct'], Q1.verticalSharePct[k]], fmt: 'pct' })), labels: 'all', source: 'Company presentations; FY25 derived' } },
    { exhibit: { type: 'line', title: 'Revenue by geography: US ~66%, Europe ~21-22%, Africa up to ~12%', unit: 'Share of revenue (%)', x: SQ.map(q => q.q), series: [['United States', 'usPct'], ['Europe', 'europePct'], ['Africa', 'africaPct']].map(([name, k]) => ({ name, values: SQ.map(q => q[k]), fmt: 'pct' })), labels: 'last', min: 0, max: 75, source: 'Company presentations' } },
    { callout: '**Our read:** take out the mega deal and Zensar shrank in Q1FY27. Our FY27E build has BFS +16% in dollars (the deal at full run-rate from Q3), MCS −4%, TMT −21% and HLS −7%: +1.2% in all. Growth beyond FY27 needs the other three verticals to stop falling.' },
  ],
};

const deals = {
  id: 'deals', nav: 'Clients & deals', kicker: 'Clients and deals', title: 'Clients and deals: one $210m deal filled FY26\'s order book; bookings outside it are falling',
  blocks: [
    { exhibit: { type: 'table', title: 'Client concentration', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Top 5 clients (% of revenue)', d(FY25.top5Pct), d(FY26.top5Pct), d(Q1.top5Pct)], ['Top 10 clients', d(FY25.top10Pct), d(FY26.top10Pct), d(Q1.top10Pct)], ['Top 20 clients', d(FY25.top20Pct), d(FY26.top20Pct), d(Q1.top20Pct)],
      ['Clients above $10m a year (no.)', '14', '15', String(Q1.clients10m)], ['Active clients (no.)', String(FY25.activeClients), String(FY26.activeClients), String(X.C.profile.activeClients)],
    ], source: 'Company presentations; MOFSL 30-Jul-2026 (client buckets)' } },
    { p: `The **mega deal** (press release ${X.shortDate(MD.announced)}) is a ${MD.years}-year AI-led automation framework deal with "a large financial company", expected to bring $${MD.tcvUsdM}m of revenue (~$${MD.netInBookUsdM}m net in the order book): about $${MD.avgUsdMPerYear}m a year, ${MD.shareOfFy26RevPct}% of FY26 revenue. Work started in mid-Feb-2026; Q1FY27 carried about half a quarter, mostly transition, with full volume from Q3FY27. It lifted Q4FY26 bookings to $${FY26.q4OrderBookUsdM}m and FY26 to $${FY26.orderBookUsdM}m (+${FY26.orderBookGrowthPct}%). Without it, Q4FY26 bookings were ~$190-205m, and Q1FY27 bookings were $${Q1.orderBookUsdM}m, the lowest in three years (−13% YoY); management points to a record share of new business and a 0.9-1.1x book-to-bill aim. At full volume (~$9-10m a quarter) the client should be among Zensar's largest (our inference; not disclosed), yet top-5 concentration fell to ${Q1.top5Pct}% because the old largest client (TMT) keeps shrinking.` },
    { pair: [
      { type: 'column', title: 'Bookings (TCV signed in the quarter): one big quarter', unit: 'US$ m', x: ob.map(q => q.q), series: [{ name: 'Order book', values: ob.map(q => q.orderBookUsdM), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Top-5 and top-10 client share falling', unit: 'Share of revenue (%)', x: SQ.map(q => q.q), series: [{ name: 'Top 5', values: SQ.map(q => q.top5Pct), fmt: 'pct' }, { name: 'Top 10', values: SQ.map(q => q.top10Pct), fmt: 'pct' }], labels: 'all', min: 20, max: 45, source: 'Company presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Dated wins (values where disclosed)', head: ['When (source)', 'Vertical', 'Deal'], wide: [2], rows: [
      ['Feb-2026 (press release)', 'BFS', '$210m, 5.5-year AI-led automation framework deal with a large financial company'],
      ['Q1FY26 call (Jul-2025)', 'Europe', 'A large deal signed in Europe earlier in the year (value not given)'],
      ['Jul-2026 (Q1FY27 deck)', 'BFS', 'Grants-management platform for a US property insurer; Guidewire work for a US P&C insurer'],
      ['Jul-2026 (Q1FY27 deck)', 'MCS / TMT', 'A global energy company; a US department-store holding company; an African fashion retailer; a book distributor'],
      ['Jul-2024 (AR FY26)', 'HLS', 'Acquisition of BridgeView Life Sciences ($21.5m incl. earn-out; earn-out fair value cut by $1.8m in FY26)'],
    ].map(r => r.map(rup)), source: 'Company press release (12-Feb-2026), presentations and calls (Jul-2025 to Jul-2026); AR FY26' } },
    { callout: '**Our read:** the mega deal is a genuine win against larger rivals, but it is one client, it carries transition costs and it does not repeat. Bookings outside it fell, and the wins listed each quarter are small. We need two or three more $25m+ deals before we model growth above 4-5%.' },
  ],
};

const ai = {
  id: 'ai', nav: 'AI', kicker: 'Technology', title: 'AI: Zensar is rebuilding itself as "AI-native", but AI shrinks the services it sells most',
  blocks: [
    { p: `Management's top priority is to make Zensar an "AI-native organisation" (Q1FY27 call). The pieces: the **ZenseAI** platform and **ZenseAI.AgentMesh** (40+ ready-made agents for banking fraud, KYC, onboarding, insurance claims), **ZenseAI.Guidewire** and **ZenseAI.QI** (quality engineering for AI/ML), a partnership with Anthropic and deeper Databricks and Snowflake ties (May-2026 deck), and an 85%+ AI-certified workforce. In delivery it claims 25%+ productivity and 44% of code AI-generated (Q1FY27). The mega deal itself is AI-led automation. About 20% of bookings were "AI-influenced" a year ago (Q1FY26 call). None of this is reported as a revenue line.` },
    { exhibit: { type: 'table', title: 'AI: what helps and what hurts', head: ['Helps Zensar', 'Hurts Zensar'], wide: [0, 1], rows: [
      ['AI-led automation won the largest deal in its history', 'Application services (28% of Q1FY27 revenue) and testing are what AI shrinks first'],
      ['Agents and accelerators for banking and insurance fit its biggest vertical', 'CFO (Apr-2026): clients move app-development and testing budgets to AI, pressuring renewals and prices'],
      ['Productivity gains on fixed-price work can lift margins', 'Clients ask for productivity gains back; Tier-1s and AI firms compete for the same AI budgets'],
      ['Few long annuity contracts, so little legacy revenue to cannibalise (CEO)', 'Also little contracted revenue to protect it if discretionary spending falls'],
    ].map(r => r.map(rup)), source: 'Company calls and presentations (Jul-2025 to Jul-2026); GAM Research' } },
    { callout: '**Honest verdict:** the AI story won one large deal and is credible as a sales pitch, but for a $640m firm built on application and testing work, AI is a bigger threat to revenue than an opportunity, at least until AI work is shown as a growing revenue line.' },
  ],
};

const people = {
  id: 'people', nav: 'People & utilisation', kicker: 'People', title: `People: ${n0(Q1.headcount)} employees, utilisation at a record ${Q1.utilisationPct}%, attrition below 10%`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Headcount: flat for two years, +563 in Q1FY27 for the mega deal', unit: 'Employees (period end)', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Utilisation 83-85%; attrition ~10%', unit: '%', x: SQ.map(q => q.q), series: [{ name: 'Utilisation', values: SQ.map(q => q.utilisationPct), fmt: 'pct' }, { name: 'Attrition (LTM)', values: SQ.map(q => q.attritionPct), fmt: 'pct' }], labels: 'last', min: 0, max: 95, source: 'Company presentations' },
    ] },
    { p: `Zensar ran with almost no growth in staff from Q3FY25 (${n0(SQ[0].headcount)}) to Q4FY26 (${n0(X.qq('Q4FY26').headcount)}), then added ${n0(Q1.grossAdds)} gross in Q1FY27, mostly for the mega deal. Utilisation is already ${Q1.utilisationPct}%, near the top of the industry, so there is little margin left to gain from it. Attrition is low (${Q1.attritionPct}%). Offshore share rose from ${100 - SQ[0].onsitePct}% to ${100 - Q1.onsitePct}% of revenue (cheaper delivery). Subcontracting cost rose to ₹${n0(FY26.subconCr)} cr (${FY26.subconPct}% of revenue) from ₹${n0(FY25.subconCr)} cr (${FY25.subconPct}%), and employee cost to ₹${n0(FY26.employeeCostCr)} cr, including ₹${n0(FY26.esopCostCr)} cr of stock options (₹${n0(FY25.esopCostCr)} cr in FY25) under the scheme approved in Sep-2025. Wages rose from 1-Jul-2025 (~2 pts of margin in Q2FY26).` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margin bridge', kicker: 'Margins', title: 'Margin bridge: 17.5% in Q3FY26, 14.6% in Q1FY27, and that included a 1.3-point bonus reversal',
  blocks: [
    { exhibit: { type: 'table', title: 'What moved the EBITDA margin, quarter by quarter (management\'s walk, basis points)', head: ['Quarter', 'EBITDA margin', 'Change', 'Currency', 'Delivery / efficiency', 'People costs', 'Other'], wide: [6], rows: [
      ['Q2FY26', '15.5%', '+30', 'n.d.', 'offsets not itemised', 'Wage hike from 1-Jul-2025: ~−200', '–'],
      ['Q3FY26', '17.5%', '+200', '+70', 'Offshore mix +140; other efficiencies +70', 'Leave use +100; furloughs −100; full-quarter ESOP −90', '–'],
      ['Q4FY26', '16.2%', '−130', '+120', '–', 'Reversal of Q3 leave benefit −110', 'Fewer working days −30; first deal costs and SG&A −110'],
      ['Q1FY27', `${Q1.ebitdaPct}%`, '−160 (walk items sum to −140)', `+${Q1.marginWalkBp.forex}`, `Mega-deal pre-staffing and transition ${Q1.marginWalkBp.megaDealPreStaffing}`, `Reversal of management bonuses +${Q1.marginWalkBp.bonusReversal}`, `Travel, visa and training ${Q1.marginWalkBp.travelVisaTraining}`],
      ['Q2-Q3FY27 (guided)', '"similar to Q1"', '–', 'n.g.', 'Deal ramps to full volume', 'No bonus reversal to repeat', 'Sales-force and capability investments continue; improvement from Q3-Q4'],
    ], source: 'Q2FY26 (31-Oct-2025), Q3FY26 (23-Jan-2026), Q4FY26 (24-Apr-2026) and Q1FY27 (30-Jul-2026) calls and presentations. n.d. = not disclosed; n.g. = not guided.' } },
    { p: `The annual story: EBITDA margin was 11.4% in FY23, ${X.A.ebitdaMargin[X.A.labels.indexOf('FY24')].toFixed(1)}% in FY24, ${FY25.ebitdaPct}% in FY25 and ${FY26.ebitdaPct}% in FY26, inside the "mid-teens" band management has guided to for three years. Gross margin fell to ${Q1.grossMarginPct}% in Q1FY27 from 32.7% in Q4FY26. Strip out the bonus reversal and Q1FY27 ran at ~13.3%; the guidance that Q2-Q3 stay "similar" therefore needs real savings to offset what was one-off.` },
    { callout: `**Our read:** EBITDA {{F.ebitdaMargin.0|pct}} in FY27E, {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E (EBIT ${n1(X.ebitM[0])}% / ${n1(X.ebitM[1])}% / ${n1(X.ebitM[2])}%). Utilisation is maxed out, the deal\'s transition costs fade from Q4FY27, and wage inflation and AI price pressure take part of the gain. We are at or below the street's margins (BOB EBIT 12.8% / 13.4%; MOSL 13.4% / 14.6%).` },
  ],
};

module.exports = { segments, deals, ai, people, margins };
