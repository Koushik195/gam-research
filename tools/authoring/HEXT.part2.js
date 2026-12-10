// HEXT report, part 2: business, history (two listings and Carlyle), industry and the AI question, tailwind test.
// Verticals, deals, people and moat in part2b. As of 30-Sep-2026.
const X = require('./HEXT.ctx');
const { C, SG, F, A, b, n0, n1, n2, price, usdGrowth, Q2, Y25, H1 } = X;
const SRC = 'Hexaware presentations, earnings calls and Annual Report 2025; GAM Research';

const business = {
  id: 'business', nav: 'What Hexaware does', kicker: 'The business', title: 'A mid-sized IT-services firm: US clients, financial services and healthcare, sold on automation',
  blocks: [
    { p: `Hexaware builds and runs software for large companies, mostly in the US (Americas ${Q2.geo.americas[0]}% of Q2CY26 revenue, Europe ${Q2.geo.europe[0]}%, Asia-Pacific ${Q2.geo.apac[0]}%). IT services are ${Q2.itPct}% of revenue, business-process services (BPS: claims, finance and accounting, customer support) ${Q2.bpsPct}% and software licences and other ${Q2.othersPct}%. It sells by industry: Financial Services (asset managers, insurers' investment arms, US mortgage agencies) is the largest at 28.7%, then Healthcare & Insurance 23.1%, Manufacturing & Consumer 16.0%, Professional Services 13.8%, Banking 9.0%, Travel & Transportation 7.2% and Technology, Products & Platforms 2.1%. About half of IT-services revenue is earned onshore (${Q2.onshoreItPct}%), more than at most Indian peers, because of consolidation deals where Hexaware takes over a client's existing staff. Its pitch since ~2015 has been "automate everything": platforms (Tensai for IT operations, Amaze for cloud and data, RapidX for software engineering, now Agentverse) that do the work with fewer people and let it bid low on large outsourcing deals.` },
    { exhibit: { type: 'table', title: 'Scale, clients and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Revenue', `CY25 US$${n0(Y25.usdRevenueM)} m / ₹${n0(Y25.revenueCr)} cr; H1CY26 US$${n1(H1.usdRevenueM)} m / ₹${n0(H1.revenueCr)} cr`],
      ['People', `${n0(Q2.headcount)} at Jun-26 (IT ${n0(C.profile.itEmployees)}, BPS ${n0(C.profile.bpsEmployees)}); IT voluntary attrition ${Q2.itAttritionPct}%, utilisation ${Q2.utilisationPct}%`],
      ['Clients', `${Q2.clients['1m']} clients above US$1 m a year, ${Q2.clients['10m']} above US$10 m, ${Q2.clients['50m']} above US$50 m; top 5 = ${Q2.top5Pct}% of revenue, top 10 = ${Q2.top10Pct}%, top 20 = ${Q2.top20Pct}% (TTM); none above 10%`],
      ['Delivery', `${C.profile.deliveryCentres} delivery centres (32 in Asia-Pacific incl. India, 13 in the Americas, 4 in Europe) and ${C.profile.offices} sales offices; new centres in GIFT City and Bogotá in 2026`],
      ['Platforms', Object.entries(C.ai.platforms).map(([k, v]) => `${k}: ${v}`).join('; ')],
      ['Owner', `CA Magnum Holdings (Carlyle) ${C.promoter.stakePct['Dec-25 to Jun-26 (shareholding pattern)']}%, all of it pledged; free float ~26%`],
    ], source: SRC } },
    { callout: '**How it makes money:** like its peers, Hexaware sells people-time (time-and-materials) and fixed-price managed services. Its edge has been winning share in vendor consolidations, where a client cuts from many suppliers to a few and the winner takes over the work (and often the staff) at a lower price, then automates it. That model has served it well; in an AI world it is both the opportunity (clients consolidating faster) and the risk (the automation dividend goes to the client).' },
  ],
};

const history = {
  id: 'history', nav: 'History & ownership', kicker: 'History', title: 'Two listings, two private-equity owners: Baring took it private, Carlyle brought it back in 2025',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the stock', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['2013', 'Baring Private Equity Asia takes control (~71%)', 'Under Baring, revenue grew ~15% a year and margins held ~16-17% EBITDA'],
      ['2014', 'R Srikrishna becomes CEO', 'The automation-first strategy and the "shrink the core" pitch'],
      ['Nov-2020', 'Baring delists Hexaware (offer at ₹475 per ₹2 share; last listed price ~₹465)', 'Old listing ends; ~4 years private'],
      ['2021', 'Carlyle buys Baring\'s ~95% (~US$3 bn), funded partly by a US$1 bn bond at CA Magnum', 'Hexaware becomes a leveraged-buyout asset'],
      ['2023-25', 'Acquisitions: Mobiquity (2023), Softcrylic (2024), SMC Squared and CyberSolve (2025)', 'US$ revenue +13.8% in CY24 (incl. Softcrylic), +7.6% in CY25'],
      ['May-2024', 'Share split ₹2 → ₹1', 'All per-share figures in this report are on ₹1 shares'],
      ['19-Feb-2025', `IPO: Carlyle sells ₹${n0(C.ipo.sizeCr)} cr at ₹${C.ipo.issuePrice} (an offer for sale; no new money for the company); listed at ₹${C.ipo.listingPriceNse} on NSE`, 'Promoter stake 95.07% → 74.71%; peak ~₹870 in Jun-Jul 2025'],
      ['Jul / Nov-2025', 'SMC Squared (GCCs) and CyberSolve (identity security) bought: ₹1,334 cr incl. earn-outs', 'Earn-outs ₹635 cr outstanding at Dec-25'],
      ['Nov-2025', 'CA Magnum pledges its entire stake for a ~US$1.26 bn HSBC-led facility', 'Refinances the 2021 buyout bond; an overhang on the stock'],
      ['Feb-Mar 2026', 'Weak Q4CY25 (−1.5% QoQ, one-offs) and the AI sell-off in IT stocks', 'Stock ₹706 → ₹411 (13-Mar-2026)'],
      ['30-Jul-2026', 'CY26 guidance cut to 6-7% CC; four ramps delayed', 'Jefferies downgrades to Underperform'],
      ['2-Sep-2026', 'CEO Srikrishna to step down on 28-Oct-2026; Vivek Jetley (EXL) named CEO-designate', 'Stock −4% to ₹523 on 3-Sep'],
    ], source: 'AR CY25 (notes 8, 16.7), IPO documents, BSE/NSE filings, press reports (Business Standard, Business Today) to 30-Sep-2026. Baring-era and delisting details from press coverage; not re-verified against 2013-2020 filings.' } },
    { callout: `**Why it matters:** this is a private-equity asset in a public wrapper. Carlyle has owned it for five years, sold a fifth of it at ₹708 and has borrowed against the rest. Its exit (block sales over the next 2-3 years) will add free float and index weight, but also supply. The ₹${C.ipo.issuePrice} IPO price is a reference point that the stock (₹${n0(price)}) is now 30% below.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'IT services in 2026: consolidation, AI deflation and a sector de-rated by ~17%',
  blocks: [
    { p: 'The large Indian IT firms grew only ~2-3% in US dollars in the Jun-2026 quarter (rupee revenue +14% for TCS, Infosys and HCLTech, mostly the weaker rupee: ₹85.3 → ₹94.9 per US$), with mid-sized firms (Coforge, Persistent, Mphasis, LTM, Hexaware) faster. Three forces dominate 2026. (1) **Vendor consolidation**: clients are cutting suppliers to fund AI budgets; mid-sized firms that win take share quickly (Hexaware says 13 of its top-20 clients consolidated in five quarters, 4-5x the normal pace). (2) **AI deflation**: generative and agentic AI let the same work be done with fewer people; clients expect the gains to be shared (Hexaware\'s example: a client given 40% more productivity expects ~25% in lower cost), which shrinks revenue for the same scope. (3) **Sentiment**: each new AI model release (notably early Feb-2026) knocked IT stocks; by 30-Sep-2026 the nine large and mid-sized peers traded a median 16.6% below their own P/E since Aug-2025 and 31% below their five-year medians.' },
    { exhibit: { type: 'table', title: 'Forces acting on IT services (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Hexaware'], wide: [2], rows: [
      ['Vendor consolidation', 'Helps share-gainers', '13 of the top-20 clients consolidated; Hexaware "largely held or gained" (Kotak, Sep-2026), but lost share at one large GSE client'],
      ['AI productivity pass-through', 'Hurts revenue per deal', 'Renewals at higher volume but lower price (one ITO renewal: +50% volume for +10% revenue)'],
      ['SaaS replacement ("zero licence")', 'New demand', 'Hexaware claims to be the first IT firm with a focused offer to replace SaaS with AI-built software'],
      ['Global capability centres (GCCs)', 'Mixed', 'Clients in-source to their own centres; SMC Squared lets Hexaware build and run them'],
      ['Rupee', 'Helps EBIT, hurts below it', 'INR/US$ 85.3 (Q2CY25) → 94.9 (Q2CY26); hedge losses of ~US$8 m in Q2 and ~US$8 m guided for H2'],
      ['US macro and fuel prices', 'Hurts Travel', 'Travel & Transportation −14.5% YoY in Q2CY26 (airline client spend cut on fuel costs)'],
    ], source: 'Company calls (May and Jul-2026), Kotak (3-Sep-2026), Screener.in peer multiples; GAM Research' } },
  ],
};

const aiq = {
  id: 'aiq', nav: 'The AI question', kicker: 'The AI question', title: 'The AI question: Hexaware is better prepared than most, but AI still shrinks the work it sells',
  blocks: [
    { p: `Hexaware's management has been more outspoken on AI than most Indian IT firms. It reorganised its offer into "AI for IT" (Tensai operations, RapidX engineering), "AI for business" (agentic workflows built on clients' data, e.g. clinical data management for a pharma client, multimodal repair guidance for an airline) and a common foundation layer (models from partners including Anthropic, data platforms). At the AI Day (21-Aug-2026) it said 900+ agents are in production, 70%+ of delivery is AI-assisted and 50%+ of engagements are "AI-infused". It is testing 8-10 pricing models that charge per outcome or per token rather than per person. The honest counterpoint: every one of these tools does a client's work with fewer people. The Q1CY26 example (+50% volume for +10% revenue on a renewed ITO contract) is the arithmetic of AI deflation in one line, and the two "strategic AI partner" RFPs won so far are worth only US$0.3-2 m each.` },
    { exhibit: { type: 'table', title: 'The evidence, both ways', head: ['Evidence', 'Points to', 'Source'], wide: [0], rows: [
      ['13 of top-20 clients consolidated vendors in five quarters; Hexaware largely held or gained', 'Share gains', 'Q2CY26 call; Kotak 3-Sep-2026'],
      ['A large bank\'s phase-two consolidation and a European bank\'s down-select to two vendors won in Q1CY26', 'Share gains', 'Q1CY26 call'],
      ['ITO renewal: 50% more volume for ~10% more revenue', 'Deflation', 'Q1CY26 call'],
      ['A US mortgage-agency client cut its vendors to three; Hexaware\'s work there fell ~40-45% over four quarters', 'Share loss at the top', 'Q1CY26 call'],
      ['CY26 guidance from "better than 7.6%" to 6-7% CC; four ramps delayed', 'Execution', 'Feb, May, Jul-2026 calls'],
      ['900+ agents in production; 8-10 outcome-pricing pilots', 'Capability', 'AI Day, 21-Aug-2026'],
    ], source: 'As listed; all published by 30-Sep-2026' } },
    { callout: `**Our verdict:** AI is a net share-gainer for Hexaware but a net deflator for the industry, and the two roughly cancel in our numbers: US$ growth of ${usdGrowth.map(n1).join(' / ')}% (CY26-28E), close to its CY25 pace and well short of the "low-teens" ambition. We would need to see the outcome-priced deals reach US$10 m+ each before modelling more.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: consolidation and healthcare help; the rupee\'s gift is partly hedged away',
  blocks: [
    { verdicts: [
      ['Vendor consolidation', 'Yes', 'Large-bank phase two, European bank down-select, a speaker maker\'s ITO + BPO deal (Q1CY26); 13 of top-20 consolidated.', 'The main growth engine, at lower prices per unit of work.'],
      ['Healthcare and insurance technology spend', 'Yes', 'Healthcare & Insurance +18.9% YoY in Q2CY26; now 23% of revenue (21% in CY25).', 'The best-growing large vertical; the new CEO comes from EXL\'s healthcare and insurance business.'],
      ['Enterprise AI adoption', 'Partly', '900+ agents in production; small strategic-AI wins; deflation on renewals.', 'Net accretive only if outcome pricing scales.'],
      ['BFSI technology spending', 'Partly', 'Banking +10.8% YoY; Financial Services +1.4% after the GSE cut.', 'Financial Services is the swing factor for CY27.'],
      ['Rupee depreciation', 'Partly', 'INR/US$ 85.3 → 94.9 in a year lifts EBIT, but hedge losses (~US$8 m in Q2CY26) come back through other income.', 'A smaller net gain than for unhedged peers.'],
      ['GCCs in India', 'Partly', 'SMC Squared builds GCCs for clients (build-operate-transfer).', 'Turns a headwind into a fee stream, but a small one.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: SRC },
  ],
};

module.exports = { business, history, industry, aiq, tailwind, ...require('./HEXT.part2b') };
