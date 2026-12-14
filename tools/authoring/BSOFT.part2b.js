// BSOFT report, part 2b: verticals in depth, clients and deals (concentration, Invacare, dated wins), AI, people, and the
// margin bridge. Re-exported by BSOFT.part2.js.
const X = require('./BSOFT.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, FY23, SQ, qq } = X;
const d = v => (v == null ? '–' : `${n1(v)}%`), dc = v => (v == null ? '–' : pc1(v));
const q1 = qq('Q1FY27'), q4 = qq('Q4FY26'), q125 = qq('Q1FY25'), qoq = (k, a, b) => (qq(a)[k + 'UsdM'] / qq(b)[k + 'UsdM'] - 1) * 100;

const segments = {
  id: 'segments', nav: 'Verticals', kicker: 'Verticals', title: 'Verticals: BFSI is the only one bigger than two years ago; Manufacturing and Life Sciences fell most',
  blocks: [
    { exhibit: { type: 'table', title: 'Quarterly revenue by vertical (US$ m, derived) and constant-currency growth', head: ['Quarter', 'Revenue (US$ m)', 'CC QoQ', 'Manufacturing', 'BFSI', 'E&U', 'LSS', 'EBITDA margin'], rows: SQ.map(q => [q.q, n1(q.usdRevM), dc(q.ccQoqPct), n1(q.mfgUsdM), n1(q.bfsiUsdM), n1(q.euUsdM), n1(q.lssUsdM), d(q.ebitdaPct)]), source: 'Company investor updates; vertical US$ = reported share x US$ revenue. – = not compiled.' } },
    { p: `**Manufacturing** (${q1.mfgPct}% of Q1FY27) fell from US$${n1(q125.mfgUsdM)} m a quarter to US$${n1(q1.mfgUsdM)} m in two years (${pc1(qoq('mfg', 'Q1FY27', 'Q1FY25'))}), and ${pc1(qoq('mfg', 'Q1FY27', 'Q4FY26'))} QoQ in Q1FY27. Management says the weakness is partly "cyclic" and partly "structural" (client-specific issues, lumpy demand) and expects it for "a couple of quarters". **BFSI** (${q1.bfsiPct}%) is the bright spot: payments, asset management and property & casualty insurance, +${n1(qoq('bfsi', 'Q1FY27', 'Q4FY26'))}% QoQ in Q1FY27, with the US financial-services strategic AI-partner win. **Energy & Utilities** (${q1.euPct}%) was the only vertical to grow in FY26 but slipped in Q1FY27; management expects recovery from Q3FY27. **Life Sciences & Services** (${q1.lssPct}%) fell sharply in Q4FY26 on an operational issue at a MedTech client and recovered ${pc1(qoq('lss', 'Q1FY27', 'Q4FY26'))} in Q1FY27.` },
    { callout: '**Our read:** two of four verticals (55% of revenue) are still shrinking or flat, and the one growing (BFSI) is a quarter of the business. We model Manufacturing −4.5% and LSS −4.5% in US$ for FY27E, BFSI +3.7%, E&U −0.9%; then a slow recovery in FY28-29E.' },
  ],
};

const deals = {
  id: 'deals', nav: 'Clients & deals', kicker: 'Clients and deals', title: `Clients and deals: ${Q1.activeClients} active clients, the top five ${q1.top5Pct}% of revenue; bookings are up but convert to less revenue`,
  blocks: [
    { p: `Birlasoft has cut its client list hard: ${qq('Q1FY25').activeClients} active clients in Q1FY25, ${Q1.activeClients} now (296 in Q4FY22), as small, low-margin accounts were dropped; management says the clean-up is done. The top five clients rose from ${q125.top5Pct}% to ${q1.top5Pct}% of LTM revenue, the top 20 from ${q125.top20Pct}% to ${q1.top20Pct}%, and 36 accounts make up ~80%. US$1 m+ clients fell from ${q125.clients1m} to ${q1.clients1m}; US$10 m+ from ${q125.clients10m} to ${q1.clients10m}. **Concentration risk is real:** in FY23 the bankruptcy of Invacare, a US medical-equipment client, cost ₹${n0(FY23.invacareProvisionCr)} cr of receivables and contract assets, plus its revenue; in Q4FY26 an operational issue at a MedTech client cut LSS revenue ~13% QoQ.` },
    { exhibit: { type: 'table', title: 'Deal wins and clients by quarter', head: ['Quarter', 'TCV (US$ m)', 'of which new', 'Book-to-bill (x)', 'Active clients', 'US$1 m+', 'US$5 m+', 'Top 5 (LTM)', 'Top 20 (LTM)'], rows: SQ.map(q => [q.q, n0(q.tcvUsdM), n0(q.tcvNewUsdM), n1(q.tcvUsdM / q.usdRevM), n0(q.activeClients), n0(q.clients1m), n0(q.clients5m), d(q.top5Pct), d(q.top20Pct)]), source: 'Company investor updates; book-to-bill = TCV / quarterly revenue (GAM)' } },
    { h: 'Recent wins (company disclosures)' },
    { bullets: [
      'Q1FY27: strategic AI partner for a leading US financial-services firm (plus a renewed and expanded run contract and an AI automation hub); a multi-year AI-led core modernisation for a European banking group; GenAI pharmacovigilance for a global pharma/med-tech company; GenAI claims and broker-submission work for a large P&C insurer.',
      'Q4FY26: payments-ecosystem modernisation on AWS for a payments & cards firm; ERP managed services for a North American injectable-medication maker; integration work for an S&P 500 insurer; a catastrophic-risk platform for a P&C insurer.',
      'Q3FY26: a multi-million-dollar deal with one of the largest US P&C insurers; FY26 total TCV US$658 m (FY25 US$758 m), ~38% new or net-new.',
      'Q2FY26: AI supply-chain work for an agriculture & construction equipment maker; core-banking configuration management for a payments firm, replacing a global tier-1 vendor.',
    ].map(rup) },
    { callout: `**Bookings vs revenue:** TCV averaged US$${n0((qq('Q3FY26').tcvUsdM + q4.tcvUsdM + q1.tcvUsdM) / 3)} m a quarter over Q3FY26-Q1FY27 (book-to-bill ~1.3x) yet revenue fell. Management blames up-front AI productivity give-backs in new and renewal deals, 18-24-month deal tenures and Q4 billing delays; it expects the gap to close over 3-4 quarters. We give it partial credit: US$ revenue −1.9% in FY27E, +3.6% in FY28E.` },
  ],
};

const ai = {
  id: 'ai', nav: 'AI', kicker: 'Technology', title: 'AI: Birlasoft is building platforms and winning AI-led deals, but AI is also cutting the price of its core work',
  blocks: [
    { p: 'Birlasoft set up a Generative AI centre of excellence with Microsoft in FY24 and now sells three in-house platforms: **Cogito** (an agentic-AI platform; an MVP has been shown to 15+ clients), **LynX** (test engineering) and **Sigma** (AIOps for application support). More than 25% of its own code is now written with agentic tools (Q1FY27 call). Most recent wins carry an AI element (above), and management is moving deals to output- and outcome-based pricing. The other side: clients ask for the productivity gain up front. That cuts revenue per contract on renewals of run and ERP support work, which is the bulk of Birlasoft\'s book. Management calls the effect "temporary" (3-4 quarters); we think part of it is permanent, which is why we keep revenue growth below peers.' },
    { bullets: [
      'Where AI helps: data and AI modernisation for BFSI clients, pharmacovigilance and regulatory work in life sciences, AI-led supply chain for manufacturers.',
      'Where AI hurts: application maintenance, testing and ERP support (most of the 31.7% ERP book), where AI tools lower the hours clients pay for.',
      'What to watch: revenue per US$ of TCV; the share of fixed-price/outcome contracts (time-and-material is 49.5% of revenue after a Q2FY26 reclassification).',
    ] },
  ],
};

const people = {
  id: 'people', nav: 'People & utilisation', kicker: 'People', title: `People: ${n0(q125.headcount)} employees in Jun-2024, ${n0(Q1.headcount)} now; attrition ${Q1.attritionPct}%, utilisation ~82%`,
  blocks: [
    { pair: [
      { type: 'column', title: `Headcount down 14% in two years as revenue fell`, unit: 'Employees (period end)', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'ends', source: 'Company investor updates' },
      { type: 'line', title: 'Attrition 11.7%; utilisation 81-82% (86% in FY24)', unit: '%', x: SQ.map(q => q.q), series: [{ name: 'Attrition (LTM)', values: SQ.map(q => q.attritionPct), fmt: 'pct' }, { name: 'Utilisation', values: SQ.map(q => q.utilPct), fmt: 'pct' }], labels: 'last', min: 0, max: 100, source: 'Company investor updates' },
    ] },
    { p: `Birlasoft shed ${n0(q125.headcount - Q1.headcount)} people in two years (${pc1((Q1.headcount / q125.headcount - 1) * 100)}), slightly faster than revenue, so annualised revenue per head rose from US$${n1(q125.revPerHeadK)}k to US$${n1(q1.revPerHeadK)}k. Attrition is low (${Q1.attritionPct}%) and utilisation is ~82%, below FY24's 86%, which leaves room to grow without hiring. The exception is sales: management has promised 30-40% more sellers by mid-FY27 (sales & support staff were 1,014 in Q1FY27). A wage hike for all staff took effect on 1-Jul-2026 (170-200bp of margin before productivity offsets).` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margin bridge', kicker: 'Margins', title: 'Margin bridge: FY26\'s +3.3 pts came from dropping low-margin resale and cutting costs; Q1FY27 lost 2.4 pts as one-offs fell away',
  blocks: [
    { exhibit: { type: 'table', title: 'What moved the EBITDA margin, FY25 to FY26 (% of revenue)', head: ['Item', 'FY25', 'FY26', 'Change (pts)'], rows: [
      ['Employee cost', '59.5%', '59.7%', '−0.2'],
      ['Purchases of equipment and software licences (resale)', '2.6%', '0.6%', '+2.0'],
      ['Other expenses (subcontracting, travel, facilities, etc.)', '24.9%', '23.4%', '+1.5'],
      { hl: true, cells: ['**EBITDA margin**', '**13.0%**', '**16.3%**', '**+3.3**'] },
    ], source: 'AR FY26 consolidated P&L (₹ m): revenue 53,752 / 53,100; employee 32,008 / 31,708; equipment and licences net of inventory 1,390 / 307; other expenses 13,380 / 12,425. GAM arithmetic.' } },
    { p: `The FY26 gain had three sources: Birlasoft largely stopped reselling low-margin equipment and software licences (₹139 cr in FY25, ₹31 cr in FY26; the CFO had blamed FY25's margin partly on "growth in the Infra business"), cut subcontracting and overheads, and benefited from a 5% weaker rupee (88.9 vs 84.6 per US$). Q4FY26 (18.5%) also carried ~170bp of one-offs (performance-pay and leave reversals, lower ESOP cost after three senior exits) and ~170bp of FX. With those gone Q1FY27 came in at ${Q1.ebitdaPct}%, even after sales investments. Ahead: the wage hike costs ~half of 170-200bp in Q2FY27, sales hiring continues, and AI give-backs pressure pricing; the rupee (95 vs 88.9 in FY26) and productivity help. We model {{F.ebitdaMargin.0|pct}} in FY27E, {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E.` },
  ],
};

module.exports = { segments, deals, ai, people, margins };
