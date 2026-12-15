// Travel Food Services report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./TRAVELFOOD.ctx');
const { C, n0, n1, FY26, Q1, SA } = X;
const mix = FY26.mix, tot = mix.qsr + mix.lounge + mix.mgmt, sh = v => Math.round(v / tot * 100);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `India's largest airport food and lounge operator: ${FY26.outlets} outlets, ${FY26.lounges} lounges, ${FY26.airports} airports`,
  blocks: [
    { p: `Travel Food Services (TFS) sells food and drink to air travellers and runs airport lounges. It does not own airports: it wins **concessions** in tenders run by airport operators (Adani, GMR, the Airports Authority of India and others). Under a concession TFS fits out the space and pays the operator the higher of a **minimum guarantee** and a **share of revenue**; most run 5-20 years (average ${FY26.avgConcessionYears} years at Mar-2026). At Mar-2026 the network (incl. joint ventures) had ${FY26.outlets} Travel QSR outlets, ${FY26.lounges} lounges and ${FY26.brands} brands at ${FY26.airports} airports, 14 of India's 15 busiest. CRISIL puts its share at 26% of airport QSR and 45% of airport lounges.` },
    { p: `**Two businesses, very different economics.** *Travel QSR* (₹${n0(mix.qsr)} cr, ${sh(mix.qsr)}% of FY26 revenue): food courts, cafés and bars under own brands (e.g. Curry Kitchen, Dilli Streat) and licensed ones (e.g. KFC, Krispy Kreme). Passengers have little choice and time, so prices are high. *Lounges* (₹${n0(mix.lounge)} cr, ${sh(mix.lounge)}%): most visits are paid by banks and card networks for their card holders, plus airlines and walk-ins. TFS also earns *management and other fees* (₹${n0(mix.mgmt)} cr, ${sh(mix.mgmt)}%), largely from its joint ventures and from SSP Malaysia. **The joint ventures matter as much as the reported numbers:** system-wide sales were ₹${n0(FY26.systemSales)} cr in FY26, almost twice consolidated revenue, because Mumbai and the Adani airports (Semolina Kitchens, 24.99%) and Hyderabad and Goa (GMR Hospitality, 30%) are outside it.` },
    { pair: [
      { type: 'donut', title: 'FY26 revenue: QSR 55%, lounges 41%', unit: '₹ crore', x: ['Travel QSR', 'Lounges', 'Management and other fees'], series: [{ name: 'FY26', values: [mix.qsr, mix.lounge, mix.mgmt].map(Math.round), fmt: 'num' }], source: 'AR FY26 p.254' },
      { type: 'stacked', title: 'Half of system-wide sales sit in joint ventures', unit: 'System-wide sales (₹ crore)', x: ['FY26'], series: [{ name: 'Consolidated revenue', values: [Math.round(FY26.revenue)], fmt: 'num' }, { name: 'Joint ventures and associates (100%)', values: [Math.round(FY26.jvSystemSales)], fmt: 'num' }], labels: 'all', source: 'Q4FY26 deck p.12; AR FY26' },
    ] },
    { callout: `**Who runs it.** TFS was built by the Kapur family (K Hospitality group, Mumbai); Varun Kapur is MD & CEO. **SSP Group plc**, a London-listed global travel food operator, invested in 2016 (share purchase and subscription agreement, 19-Oct-2016; RHP) and became the 50.01% holding company on 3-Jul-2025, just before the IPO. Both are promoters; together they own ${C.shareholding.mar26.promoters}%.` },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From one Mumbai counter in 2009 to the IPO in 2025; the big airports keep changing hands',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'What happened', 'Source'], wide: [1], rows: C.history.map(h => [h.date, h.what, h.src]), source: 'RHP (Jul-2025), AR FY26, company decks, GMR Airports filing (via Angel One, 24-Sep-2026)' } },
    { p: '**The pattern to notice:** when private operators take over an airport they often want a share of the food business. Mumbai went into a joint venture with Adani (TFS keeps 24.99%), the Mumbai lounge company MALS lost its contract in 2024, and Delhi T3 now moves from a 60% subsidiary to a 30% stake in a GMR venture. Each time TFS stays in the airport but owns less of the profit, and reported revenue steps down. This is the main reason reported revenue (FY26 ₹1,648 cr) has lagged system-wide sales (₹3,214 cr).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian airports: traffic flat in FY26, capacity still being added',
  blocks: [
    { p: `Airport food and lounge spending grows with three things: passengers, spend per passenger, and the space operators open. **Passengers were flat:** traffic at TFS airports grew ${FY26.paxPct}% in FY26 and was flat in Q1FY27 (aircraft groundings and maintenance, the West Asia conflict hitting international routes, runway work at some airports). **Spend kept growing:** system-wide like-for-like sales rose ${FY26.lflPct}% in FY26, but only ${Q1.lflPct}% in Q1FY27. **Space is growing fast:** new terminals at Navi Mumbai (Dec-2025), Noida (Jun-2026), Bhogapuram (Aug-2026) and others; India plans many more airports. Management's rule of thumb: LFL = traffic growth + 5-7 points, about 14-15% in a normal year with 8-9% traffic growth.` },
    { pair: [
      { type: 'column', title: 'Growth came from new contracts, not traffic', unit: 'System-wide, % year on year', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Like-for-like', values: X.SQ.slice(-5).map(q => q.lfl), fmt: 'pct' }, { name: 'Net contract gains', values: X.SQ.slice(-5).map(q => q.ncg), fmt: 'pct' }], labels: 'all', source: 'Quarterly decks' },
      { type: 'column', title: 'Passenger traffic at TFS airports stalled', unit: '% year on year', x: ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Traffic', values: X.SQ.slice(-5).map(q => q.pax), fmt: 'pct' }], labels: 'all', source: 'Quarterly decks and calls (Q2FY26: about -1%)' },
    ] },
    { callout: '**Competition.** The CRISIL report in the RHP names HMSHost Services India and Encalm among competitors; ICICI Securities adds Lite Bite Foods and Saptagiri; airport operators also form their own ventures. TFS has renewed 93.9% of the concessions that expired since 2009 (RHP), but private operators increasingly prefer joint ventures where they hold the majority.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the aviation boom reach TFS? Yes for system sales, only partly for its own profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches TFS?', 'Evidence'], wide: [2], rows: [
      ['More airports and terminals', 'Yes', `Net contract gains of ${FY26.netContractGainsPct}% in FY26 and ${Q1.netContractGainsPct}% in Q1FY27 (system-wide); Noida, Cochin, Delhi T1/T2 own; Navi Mumbai via Semolina`],
      ['More passengers', 'Not lately', `Traffic +${FY26.paxPct}% in FY26, flat in Q1FY27; management expects a rebound in H2FY27`],
      ['Higher spend per passenger', 'Yes, slowing', `System LFL ${FY26.lflPct}% in FY26, ${Q1.lflPct}% in Q1FY27 (~${Q1.lflExDisruptedPct}% excluding disrupted airports)`],
      ['Card-funded lounge demand', 'Yes, with risk', 'Banks and card networks pay for most lounge visits, so lounge volumes depend on their card programmes as well as on traffic (our view)'],
      ['Privatised airports', 'Mixed', 'Operators want joint ventures: TFS keeps the work and the fees but a smaller share of profit (Mumbai 24.99%, Delhi T3 now 30%)'],
    ], source: 'Company decks and calls; RHP; GAM Research' } },
    { callout: '**Verdict:** the tailwind reaches the system (system-wide sales +25% in FY26) more than the consolidated P&L (adjusted revenue +14%). For shareholders the test is the owners\' profit: +21% in FY26, and +{{F.epsGrowth.0|pct}} / +{{F.epsGrowth.1|pct}} / +{{F.epsGrowth.2|pct}} in FY27-29E on our numbers.' },
  ],
};

module.exports = { business, history, industry, tailwind };
