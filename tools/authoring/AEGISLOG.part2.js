// Aegis Logistics report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./AEGISLOG.ctx');
const { C, D, SA, SQ, yr, n0, n1, pc, AV, avStake, avPerSh, shares } = X;
const B = C.business, A26 = yr('FY26'), A25 = yr('FY25'), A24 = yr('FY24');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Aegis does: stores liquids and LPG at seven ports, and sells LPG it brings in',
  blocks: [
    { p: `Aegis Logistics is India's largest private operator of third-party port terminals for liquids (chemicals, petroleum products, edible oils) and LPG. It owns tanks at Kandla, Pipavav, Mumbai, JNPA, Mangalore, Kochi and Haldia: about 2.0 mn KL of liquid storage and 247,000 tonnes of static LPG storage (FY26), with cryogenic terminals large enough to unload a whole very large gas carrier (VLGC). On top of the terminals it runs an LPG distribution business (bulk industrial and commercial supply, packed cylinders, autogas stations, largely through franchisees) and sources LPG through a Singapore JV with Itochu. It reports two segments. In FY26 the **liquid division** earned ₹${n0(A26.liqEbitda)} cr of EBITDA on ₹${n0(A26.liqRev)} cr of revenue; the **gas division** earned ₹${n0(A26.gasEbitda)} cr on ₹${n0(A26.gasRev)} cr, from ${n0(A26.logistics)}k tonnes of terminal throughput, ${A26.distribution}k tonnes of distribution and ${A26.sourcing}k tonnes of sourcing.` },
    { exhibit: { type: 'table', title: 'The business in one table (FY26 unless stated)', head: ['Line', 'Scale', 'How it earns', 'FY26 EBITDA'], wide: [1, 2], rows: [
      ['Liquid terminals', '~2.0 mn KL at 7 ports; Mumbai at ~95% utilisation', 'Tank rental and throughput fees on contracts; take-or-pay for some', `₹${A26.liqEbitda} cr (margin ${A26.liqMargin}%)`],
      ['LPG terminals (logistics)', `${n0(A26.logistics)}k t throughput; 19.6 mn t capacity`, '~₹1,000 per tonne handled (management)', `~₹${n0(A26.logistics / 10)} cr`],
      ['LPG distribution', `${A26.distribution}k t (+45%); Q1FY27 ${SQ[8].distribution}k t`, 'Margin per tonne over the import cost: ~₹4,000 pre-war, ~₹17,000-18,000 in the war quarters', `~₹${n0(A26.gasEbitda - A26.logistics / 10)} cr (incl. sourcing)`],
      ['LPG sourcing', `${A26.sourcing}k t via Aegis Group International (60%, Itochu 40%)`, 'Trading margin; management: "a very low contributor"', 'Inside distribution figure'],
      ['Ammonia (new)', '36,000 t terminal at Pipavav (Q1FY27)', 'Take-or-pay storage (Hindustan Zinc) plus industrial distribution', 'Not yet earning'],
    ], source: 'AR FY26 note 39; Q4FY26 and Q1FY27 presentations and calls; GAM split using management\'s ₹1,000/t for logistics' } },
    { callout: '**The model in one line:** gas EBITDA ≈ tonnes through the terminals × ~₹1,000 + tonnes distributed × the distribution margin. The first part is infrastructure and grows with capacity and evacuation links. The second is a commodity margin: it was ~₹4,000 a tonne for years and jumped to ~₹17,000-18,000 when the Middle East war made LPG scarce. How much of that jump stays is the single biggest question for the stock.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a chemicals firm (1956) to a terminal network now held mostly through a listed subsidiary',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and their impact on the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1956 / 1997', 'Incorporated as Aegis Chemical Industries; India\'s first cryogenic LPG terminal at Mumbai (1997)', 'The LPG franchise starts'],
      ['FY23 (May-2022)', 'CRL Terminals acquired (Kandla liquids)', 'Liquid revenue up ~50%; borrowings and leases up'],
      ['FY24 (Jun-2024)', 'Aegis Vopak Terminals (AVTL) set up as the JV with Royal Vopak for terminals; 3.27% of AVTL sold to Vopak for ₹180 cr', 'Terminals move into a 50.10%-owned company; minorities start to grow'],
      ['Jun-2025', `AVTL IPO: ₹2,800 cr fresh issue at ₹235, listed 2-Jun-2025; Aegis diluted to 44.71% (keeps de facto control)`, 'NCI ₹1,091 cr → ₹2,729 cr; group cash up'],
      ['Jun-2025', 'Mangalore 82,000 t cryogenic and Pipavav 48,000 t LPG terminals commissioned', 'Ullage for the distribution surge in FY26-27'],
      ['Nov-2025 / Jan-2026', 'Aegis Terminal Pipavav (96%, at par) and the Pipavav LPG business moved to AVTL; AVTL buys 75% of Hindustan Aegis LPG for ₹1,031.77 cr', 'Effective stakes fall to 38.45% and 33.53%: more profit to minorities'],
      ['Late Feb-2026', 'Middle East war; Hormuz disruption', 'Q4FY26 and Q1FY27 distribution margins ~₹17,000-18,000/t'],
      ['Q1FY27', 'Ammonia terminal at Pipavav commissioned; Itochu takes 10% of ATPL (aims for 25%)', 'New product line; minorities again'],
      ['18-Aug-2026', 'Press reports of talks to buy UAE-based Tristar (~US$1.5 bn valuation); nothing announced by 30-Sep-2026', 'Not in our numbers; a funding and execution question if it happens'],
    ], source: 'AR FY26 (notes 35, 52, 53 and subsidiaries list); Q4FY26 and Q1FY27 calls; Kotak Neo 18-Aug-2026' } },
    { p: `The result of these steps is that Aegis now consolidates a terminal business it owns less than half of. AVTL had a market value of ₹${n0(AV.sharesCr * X.avPx)} cr on 30-Sep-2026; Aegis's ${AV.aegisPct}% was worth ₹${n0(avStake)} cr, or ₹${n0(avPerSh)} per Aegis share. The 100%-owned parts are mainly the LPG distribution and sourcing businesses (Aegis Gas (LPG), 60% of AGI) and the parent's own terminals not yet transferred.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: India imports half its LPG through a few port terminals; a war showed who could deliver',
  blocks: [
    { p: `${D.industry.lpg} ${D.industry.war}` },
    { p: `${D.industry.liquids} ${D.industry.policy}` },
    { pair: [
      { type: 'column', title: 'LPG throughput: stalled for three quarters by the war', unit: 'Terminal throughput (000 t)', x: SQ.map(q => q.q), series: [{ name: 'Throughput', values: SQ.map(q => q.logistics), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Distribution volume nearly doubled in a year', unit: 'LPG distribution (000 t)', x: SQ.map(q => q.q), series: [{ name: 'Distribution', values: SQ.map(q => q.distribution), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Aegis? Yes, but the war helped the trading arm and hurt the terminals',
  blocks: [
    { verdicts: [
      ['India\'s LPG imports', 'Reaches it', 'Imports grow with demand and VLGC cargoes from the US favour big terminals; throughput +14% in FY26', 'The core terminal driver is intact.'],
      ['The 2026 war', 'Mixed', `Throughput flat or down (Q1FY27 ${SQ[8].logistics}k t, ${pc((SQ[8].logistics / SQ[4].logistics - 1) * 100)}); distribution margin ~4x`, 'A windfall in the least durable part of the business.'],
      ['Pipelines (Jamnagar-Loni done; Kandla-Gorakhpur H1FY27)', 'Reaches it', 'Faster evacuation from Kandla and Pipavav', 'Throughput recovery should come from FY28.'],
      ['PNG push (piped gas)', 'Headwind', 'Government initiatives to promote piped gas could moderate long-term LPG demand (MOSL)', 'Caps industrial and commercial LPG over time.'],
      ['Chemicals and fuel storage demand', 'Reaches it', 'Liquids revenue +24% in Q1FY27; Mumbai ~95% utilised; JNPA the busiest major port', 'Steady, capex-driven growth.'],
      ['Ammonia and energy transition', 'Too early', 'Terminal commissioned; Hindustan Zinc take-or-pay; L&T MoU at Kandla', 'An option, not yet earnings.'],
    ], head: ['Tailwind', 'Verdict', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company presentations and calls; MOSL 15-Aug-2026; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
