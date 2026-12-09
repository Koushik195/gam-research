// Persistent report, part 2a: the AI question (the central question) and the tailwind test.
const X = require('./PERSISTENT.ctx2');
const { n0, n1, rup, SRC, SQ, QL, Q1, FY26, price, eps, epsSep28, impliedG, usdGrowth, F5A, fwdAdj } = X;
const last = SQ.at(-1);
const peFeb = fwdAdj.filter(x => x[0] <= '2025-12-31').at(-1)[1];

const aiq = {
  id: 'aiquestion', nav: 'The AI question', kicker: 'The central question', title: 'Does AI make Persistent\'s engineering work bigger or smaller? So far bigger, but the price already assumes it stays that way',
  blocks: [
    { p: `Persistent's shares fell from ₹6,599 (52-week high) to ₹${n0(price)} on 30-Sep-2026 and its one-year-forward P/E from ~${Math.round(peFeb)}x at end-2025 to ~${Math.round(price / eps[1])}x on our FY28E, as AI fears hit the sector. Two readings. **The bull reading:** Persistent sells engineering to the companies building AI. Its Hi-Tech unit grew ${last.swQoQ}% QoQ in Q1FY27, it signed a US$650 m+ deal with an existing US technology client, bookings hit a record US$1.15 bn, and its AI platforms (SASVA for engineering, GenAI Hub, iAURA) are part of how it wins. **The bear reading:** software engineering is the first job AI automates. The same Hi-Tech clients that buy AI build-outs need fewer engineers to maintain their products; Persistent's own IP revenue fell while third-party licence pass-through rose in Q1FY27; and growth is concentrating in the largest accounts (top five ${last.top5}% of revenue, from ${SQ[4].top5}% a year earlier).` },
    { exhibit: { type: 'table', title: 'The evidence, both ways', head: ['Evidence', 'Points to', 'Source'], wide: [0], rows: [
      ['US$650 m+ net-new deal over 6.5 years with a US technology leader; "accretive revenue and margin"', 'Bigger', 'Q1FY27 call; fact sheet'],
      ['TCV US$1,146 m in Q1FY27 (new US$952 m); ACV US$1,932 m TTM, +16.8%', 'Bigger', 'Q1FY27 fact sheet'],
      ['All three units grew ~16% YoY in Q1FY27; 214 clients over US$1 m (201 a year earlier)', 'Bigger', 'Q1FY27 fact sheet'],
      ['Product/IP revenue −~US$6 m QoQ while software-licence purchase costs +~US$8 m in Q1FY27', 'Smaller own-IP share; more pass-through', 'Q1FY27 call (analyst Q&A)'],
      ['AI tools and purchase costs −20 bp of EBIT in Q1FY27; "GenAI deflation" raised by analysts on every call', 'Smaller margin per dollar', 'Q1FY27 and Q4FY26 calls'],
      ['Top-5 client share 31.8% (Q1FY26) to 33.2%; top client 9.3% of FY26 revenue', 'Concentration, not breadth', 'Fact sheets; AR FY26'],
      ['Utilisation 88.0% to 86.5% as 1,138 people were hired ahead of the deal ramp', 'Bigger (hiring), at a cost', 'Q1FY27 fact sheet'],
    ].map(r => r.map(rup)), source: 'As listed; all published by 30-Sep-2026' } },
    { pair: [
      { type: 'line', title: 'Client concentration is rising again', unit: 'Share of revenue (%)', x: SQ.filter(q => q.top5).map(q => q.q), series: [{ name: 'Top 5', values: SQ.filter(q => q.top5).map(q => q.top5), fmt: 'pct' }, { name: 'Top 10', values: SQ.filter(q => q.top10).map(q => q.top10), fmt: 'pct' }], labels: 'last', min: 25, max: 50, source: 'Persistent fact sheets' },
      { type: 'column', title: 'Book-to-bill: 1.3-1.6x, then 2.5x in Q1FY27', unit: 'TCV ÷ revenue in the quarter (x)', x: SQ.filter(q => q.tcvM).map(q => q.q), series: [{ name: 'Book-to-bill', values: SQ.filter(q => q.tcvM).map(q => Math.round(q.tcvM / q.usdRevM * 10) / 10), fmt: 'x' }], labels: 'all', source: 'Persistent fact sheets; GAM calculation' },
    ] },
    { bullets: [
      '**How big is the deflation?** Persistent does not quantify it. Product-engineering and maintenance work for software companies is where AI coding tools bite first; if a third of revenue is run-type work repriced 10-15% lower at renewal every 3-4 years, that is a ~1-1.5% a year drag, which large deals and new AI work have so far more than offset.',
      '**What offsets it?** AI build-outs at technology clients, data-platform modernisation in BFSI and healthcare, vendor consolidation (four US$75 m+ clients) and the US$650 m+ deal. Persistent says AI is "embedded" in large deals rather than sold separately, so AI revenue is not disclosed.',
      '**What is cyclical?** US discretionary spending and healthcare budgets (HLS was flat QoQ in Q1FY27 after a client-specific slowdown); India revenue swings with GCC set-ups and pass-through.',
    ] },
    { callout: `**Our verdict:** so far AI has made Persistent's work bigger, and we model ${usdGrowth.map(g => n1(g)).join('% / ')}% USD growth, among the best in the sector. But at ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E EPS, which at our ${n1(X.roeFwd)}% ROE and ${n1(X.V.ke)}% cost of equity implies ~${n1(impliedG)}% a year rupee earnings growth forever: in effect, the market assumes Persistent keeps out-growing the sector for well over a decade. That is possible; it is not a margin of safety. And the multiple the market paid for this growth before AI (median ${n1(F5A.med)}x since Apr-2021) has fallen for every peer.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Persistent captures the big ones; the rupee helps less than it seems',
  blocks: [
    { verdicts: [
      ['Vendor consolidation and large deals', 'Yes', `TCV US$${n0(last.tcvM)} m in Q1FY27 incl. the US$650 m+ deal; TTM new bookings US$2.1 bn.`, 'The main growth engine; ramps by Q3FY27.'],
      ['Enterprise AI and data platforms', 'Yes, so far', 'Data/AI work across BFSI and HLS; partnerships with Databricks, Snowflake, NVIDIA, Anthropic, OpenAI.', 'Growth now; deflation risk later in engineering.'],
      ['BFSI technology spending', 'Yes', `BFSI +28.4% in USD in FY26 and +${last.bfsiYoY}% YoY in Q1FY27.`, 'Slowing from FY26\'s pace; still a leader.'],
      ['Healthcare and life sciences', 'Partly', `HLS +10% in FY26; ${last.hlsQoQ}% QoQ in Q1FY27.`, 'Management expects HLS to lead FY27; we are more cautious (+12%).'],
      ['Rupee depreciation', 'Partly', `Effective rate ₹89.2 (FY26) to ₹${Q1.inrPerUsd} (Q1FY27), but hedges at ₹93.3 lag spot and Q1 carried a ₹105 cr FX loss.`, 'EBIT gain smaller than the spot move.'],
      ['Europe expansion', 'Via Nagarro', `Europe only ${last.eu}% of revenue; target 15%+.`, 'Nagarro would take Europe to ~22% of the combined group.'],
    ].map(r => r.map(rup)), head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

module.exports = { aiq, tailwind, ...require('./PERSISTENT.part2b') };
