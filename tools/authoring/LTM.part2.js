// LTM report, part 2: business, history, industry, the AI question (the central question) and tailwind test.
const X = require('./LTM.ctx2');
const { C, D, n0, n1, rup, SRC, SQ, A26, Q1, FY26, EX, SEGS, SN, PG, price, eps, epsSep28, impliedG, usdGrowth, FA, fwdAdj } = X;
const PEERG = ['LTM', 'TCS', 'INFY', 'HCLTECH', 'WIPRO', 'TECHM', 'PERSISTENT', 'COFORGE', 'MPHASIS', 'LTTS'];
const last = SQ.at(-1);

const business = {
  id: 'business', nav: 'What LTM does', kicker: 'The business', title: 'A US$4.8 bn mid-tier IT firm: L&T\'s engineering roots, Mindtree\'s consumer and hi-tech clients',
  blocks: [
    { p: `LTM builds, runs and modernises the technology of large companies: application development and maintenance, enterprise platforms (it is one of the larger SAP, Oracle and Salesforce partners among Indian firms), cloud and infrastructure, data and AI, and engineering for products and plants. The merger joined LTI (strong in banks, insurers, manufacturing and energy, with L&T's industrial know-how) with Mindtree (strong in consumer, travel and hi-tech clients). From Q1FY27 it reports four segments: **Financial Services ${n1(A26.fs)}% of FY26 revenue**, Consumer ${n1(A26.cons)}%, Technology & Services ${n1(A26.tech)}% and Production (manufacturing, energy, utilities, public sector) ${n1(A26.prod)}%. **North America is ${A26.na}% of revenue**, Europe ${A26.eu}% and the rest of the world ${A26.row}%; 78.6% of revenue is billed in US dollars (Q1FY27). One client group, in the old Technology, Media & Communications vertical, was at least 10% of revenue in FY25 and FY26 (AR FY26); the top five were ${A26.top5}% in FY26 (28.2% in FY25).` },
    { pair: [
      { type: 'hbar', title: 'Financial Services is a third of revenue', unit: 'Share of FY26 revenue, new segments (%)', x: SEGS.map(k => SN[k]), series: [{ name: 'Share', values: SEGS.map(k => Math.round(A26[k] * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'Financial Services', source: 'Q1FY27 fact sheet (restated FY26 quarters); GAM revenue-weighted average' },
      { type: 'hbar', title: 'Three-quarters of revenue from North America', unit: 'Share of FY26 revenue (%)', x: ['North America', 'Europe', 'Rest of World'], series: [{ name: 'Share', values: [A26.na, A26.eu, A26.row], fmt: 'pct' }], labels: 'all', highlight: 'North America', source: 'Q4FY26 fact sheet' },
    ] },
    { exhibit: { type: 'table', title: 'Scale, clients and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Revenue', `₹${n0(FY26.revenueCr)} cr / US$${n0(FY26.usdRevenueM)} m in FY26 (+${FY26.usdGrowthPct.toFixed(1)}% USD, +${FY26.ccGrowthPct}% CC); Q1FY27 ₹${n0(Q1.revenueCr)} cr / US$${n0(Q1.usdRevenueM)} m`],
      ['Clients', `${C.profile.scale.activeClients} active clients; ${C.profile.scale.clients100mPlus} over US$100 m a year, ${C.profile.scale.clients50mPlus} over US$50 m, ${C.profile.scale.clients10mPlus} over US$10 m and ${C.profile.scale.clients1mPlus} over US$1 m (Q1FY27)`],
      ['People', `${n0(Q1.headcount)} employees; attrition ${Q1.attritionPct}% (trailing twelve months); utilisation ${Q1.utilisationPct}% excluding trainees`],
      ['Orders', `Order inflow US$${FY26.orderInflowBn} bn in FY26 (US$5.99 bn FY25, US$5.64 bn FY24); US$${Q1.orderInflowBn} bn in Q1FY27; large deals doubled in FY26`],
      ['AI', `Business, Creative and Industrial AI revenue ~US$${Q1.aiQuarterlyRevenueM} m a quarter (~12% of revenue); stakes in Uniphore and Voicing.AI (small language models); 'AI 1000' forward-deployed engineers`],
      ['Parent', 'Larsen & Toubro 68.5%: L&T group work (within a Rs1,500 cr related-party limit) and public-sector and industrial access; LIC 9.8%'],
      ['Pending deal', 'Randstad 360 (agreed Jul-2026, not closed at 30-Sep-2026): US$500 m+ revenue for an EV of up to EUR160 m, plus a five-year IT-services contract'],
    ].map(r => r.map(rup)), source: 'Q1FY27 and Q4FY26 fact sheets; Q1FY27 call; AR FY26' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From an L&T subsidiary to a hostile takeover and a merger: what changed in the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: C.history.map(h => [h.when, rup(h.event), rup(h.impact) || '–']), source: 'AR FY26; company announcements; press (People Matters, The Week) for the CEO change' } },
    { exhibit: { type: 'table', title: 'One-off items in reported profit (₹ crore)', head: ['Period', 'Item', 'Amount', 'EPS effect'], wide: [1], rows: [
      ['Q3-Q4FY26', 'New Labour Codes (gratuity and leave on the wider wage base)', `${EX.fy26.preTaxCr} pre-tax / ${EX.fy26.afterTaxCr} after tax`, `FY26 EPS ₹${FY26.epsReported} reported vs ₹${FY26.epsExExceptional} before it`],
      ['Q1FY27', 'Fair-value gain on Voicing.AI (conversion to equity; not flagged as exceptional by LTM)', `+${EX.q1fy27.preTaxCr} pre-tax`, '~₹5 a share; excluded from our forecasts, as the street does'],
    ], source: 'Screener schedules; Q4FY26 and Q1FY27 fact sheets; Q1FY27 call' } },
    { callout: '**Per-share data and the merger:** Mindtree shareholders received 73 LTI shares for every 100 Mindtree shares (effective 14-Nov-2022), taking the count from ~17.5 cr to ~29.6 cr. Screener restated FY22 to the combined company but kept LTI\'s old share count for FY22 EPS (₹225), so FY22 per-share figures are not comparable; FY21 and earlier are LTI alone. Screener\'s consolidated "Net Profit" is before minorities (the Saudi JV); we use attributable profit so the share count is the real 29.65 cr (LTM.patch.js). FX hedge results and exceptional items sit in Screener\'s "other income".' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A low-growth market in the middle of a technology shift; mid-tier firms have been winning share',
  blocks: [
    { p: 'IT services is a ~US$1.5 trillion global market (Gartner, ex-cloud infrastructure) growing ~4-5% a year in dollars. Indian firms win share because they deliver from India at a fraction of onshore cost. Since FY24 the mid-tier (LTM, Persistent, Coforge, Mphasis, HCLTech at the top end) has grown faster than TCS, Infosys and Wipro: they are hungrier for consolidation deals, and their smaller base makes each large win count. Generative and agentic AI is now repricing the work: it writes code, tests software and runs operations with fewer people, which is good for clients and bad for revenue billed by the hour or the head.' },
    { exhibit: { type: 'table', title: 'Forces acting on IT services (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for LTM'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: D.industry.src } },
    { pair: [
      { type: 'hbar', title: 'Q1FY27: rupee growth mostly currency; LTM mid-pack', unit: 'Revenue growth, Jun-2026 quarter, YoY (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'Growth', values: PEERG.map(s => Math.round(PG[s].q1yoy * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'LTM (LTIMindtree)', source: 'Screener.in (consolidated revenue)' },
      { type: 'hbar', title: 'FY23-26: LTM grew faster than the big four, slower than the mid-cap stars', unit: 'Revenue growth, FY23-26, a year (₹, %)', x: PEERG.map(X.shortName), series: [{ name: 'CAGR', values: PEERG.map(s => Math.round(PG[s].cagr3 * 10) / 10), fmt: 'pct' }], labels: 'all', highlight: 'LTM (LTIMindtree)', source: 'Screener.in (consolidated)' },
    ] },
  ],
};

const aiq = {
  id: 'aiquestion', nav: 'The AI question', kicker: 'The central question', title: 'Share-gainer or a smaller, thinner-margin TCS? Both, and the price assumes the worst',
  blocks: [
    { p: `LTM fell from ₹6,071 at the start of February 2026 to ₹${n0(price)} on 30-Sep-2026, and its one-year-forward P/E from ~${Math.round(fwdAdj.filter(x => x[0] <= '2026-02-01').at(-1)[1])}x to ~${Math.round(price / eps[1])}x. Two readings explain it. **The bull reading:** LTM is a share-gainer. It grew ${FY26.usdGrowthPct.toFixed(1)}% in dollars in FY26 while TCS shrank, its order inflow is 1.4x revenue, it wins vendor consolidations (Consumer +18% YoY in Q1FY27) and it is investing in AI (~12% of revenue already). **The bear reading:** its largest clients, in Financial Services and hi-tech, have already taken AI savings (top-five share from 28.2% in FY25 to 22.5% in Q4FY26), new deals are priced ~15% lower for the same scope, and with a ~15.5% EBIT margin LTM has less room than TCS (25%) to give price and keep profit.` },
    { exhibit: { type: 'table', title: 'The evidence, both ways', head: ['Evidence', 'Points to', 'Source'], wide: [0], rows: D.industry.aiEvidence.map(r => r.map(rup)), source: 'As listed; all published by 30-Sep-2026' } },
    { pair: [
      { type: 'column', title: 'Top-5 client share: 27.7% to 22.5% in four quarters', unit: 'Top 5 clients, % of revenue', x: SQ.map(q => q.q), series: [{ name: 'Top 5', values: SQ.map(q => q.top5), fmt: 'pct' }], labels: 'all', min: 15, max: 30, source: 'LTM fact sheets' },
      { type: 'column', title: 'Order inflow steady at US$1.6-1.7 bn a quarter', unit: 'Order inflow (US$ m)', x: SQ.map(q => q.q), series: [{ name: 'Order inflow', values: SQ.map(q => q.orderInflowM), fmt: 'num' }], labels: 'all', source: 'LTM fact sheets' },
    ] },
    { bullets: [
      '**How big is the deflation?** LTM says the same scope is now priced ~15% lower in new deals and that the pass-through at its top BFSI and hi-tech clients is "behind us". If half its revenue is run-type work renewing every 3-5 years, that is a ~1.5-2.5% a year drag, close to HCLTech\'s 2-3% estimate for its own book. It shows up in Financial Services (−2.5% YoY CC in Q1FY27) and in the top-client share.',
      '**What offsets it?** Consolidation wins (Consumer, Technology & Services), AI work (~US$150 m a quarter), large-deal TCV that doubled in FY26, and modernisation that AI makes cheaper. Subcontracting rising 320 bp YoY in Q1 is the cost: LTM is taking over other vendors\' work faster than it can staff it.',
      '**What is cyclical?** Discretionary spending, the CBDT ramp delay (hardware and memory-chip shortages) and Middle East disruption (<3% of revenue).',
    ] },
    { callout: `**Our verdict:** LTM is still a share-gainer, but a slower one than its Lakshya 2031 plan (~13% organic) assumes: we model ${usdGrowth.map(g => n1(g)).join('% / ')}% USD growth. At ₹${n0(price)} the stock trades at ${n1(price / epsSep28)}x our Sep-28E EPS, which at our ${n1(X.roeFwd)}% ROE and ${n1(X.V.ke)}% cost of equity implies only ~${n1(impliedG)}% a year rupee earnings growth forever, below the ~${n1(X.epsCagrFwd)}% we forecast for FY26-29E and a long way below the ${n1(FA.med)}x the market paid on average since the merger.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: consolidation and the rupee help; the rupee\'s gift is partly hedged away',
  blocks: [
    { verdicts: [
      ['Vendor consolidation and large deals', 'Yes', `Large deals doubled in FY26; Consumer +${last.consCcYoY}% YoY in Q1FY27; Randstad 360 adds a five-year services deal.`, 'The main growth engine, at lower prices and higher subcontracting.'],
      ['Enterprise AI adoption', 'Partly', 'AI revenue ~US$150 m a quarter; but it cannibalises legacy work (~15% lower prices for the same scope).', 'Net accretive only from FY28 in our view.'],
      ['BFSI technology spending', 'Not yet', `Financial Services ${last.fsCcYoY}% YoY CC in Q1FY27 (+${last.fsCcQoQ}% QoQ), after the top clients' pass-through.`, 'Recovery is the swing factor for FY28.'],
      ['Rupee depreciation', 'Partly', 'INR/USD 85.3 (Q1FY26) to 94.9 (Q1FY27) lifts EBIT, but cash-flow hedge losses (₹266 cr in Q1FY27) come back through other income.', 'Net benefit is smaller than for unhedged peers, and arrives later.'],
      ['India public-sector digitisation', 'Delayed', 'CBDT deal ramp slipped on hardware and memory-chip supply.', 'Upside in Production when it ramps.'],
      ['GCCs (captive centres) in India', 'No (headwind)', 'Clients in-source work to their own centres.', 'Some work moves out of reach.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

module.exports = { business, history, industry, aiq, tailwind, ...require('./LTM.part2b') };
