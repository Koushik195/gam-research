// TATAELXSI report, part 2b: verticals in depth, clients and deals (JLR, top-client concentration, dated wins), SDV and AI,
// people, and the margin bridge. Re-exported by TATAELXSI.part2.js.
const X = require('./TATAELXSI.ctx');
const { n0, n1, pc1, rup, Q1, FY26, FY25, SQ, JLR } = X;
const d = v => (v == null ? '–' : `${v}%`), dc = v => (v == null ? '–' : pc1(v));
const sq = SQ.filter(q => q.transportPct != null);

const segments = {
  id: 'segments', nav: 'Verticals', kicker: 'Verticals', title: 'Verticals: Transportation recovered from the JLR shock, Media & Communications is growing again on consolidation deals, Healthcare is still shrinking',
  blocks: [
    { exhibit: { type: 'table', title: 'Quarterly revenue and vertical growth (constant currency, QoQ)', head: ['Quarter', 'Revenue (₹ cr)', 'Company CC QoQ', 'Transportation', 'Media & Comms', 'Healthcare', 'EBITDA margin'], rows: SQ.map(q => [q.q, n0(q.revenueCr), dc(q.ccQoqPct), dc(q.transportCcQoq), dc(q.mcCcQoq), dc(q.hlsCcQoq), d(q.ebitdaPct)]), source: 'Company presentations and calls (Q2FY26 transportation ~−0.5% CC per the call; Q1FY26 transportation flat). – = not disclosed or not compiled.' } },
    { p: `**Transportation** (${Q1.verticalSharePct.transport}% of Q1FY27 services revenue) grew ${pc1(FY25.verticalCcGrowth.transport)} in FY25 on software-defined-vehicle deals, then fell ${Math.abs(X.qq('Q4FY25').transportCcQoq)}% QoQ in Q4FY25 when JLR ("our top customer") and other carmakers paused program starts. FY26 was ${pc1(FY26.verticalCcGrowth.transport)}: the Sep-2025 JLR cyber attack pushed out projects in Q2, then programs restarted (+7.3% QoQ in Q3FY26). Since then growth has stalled (+0.2%, −0.4%) as German clients cut and Tier-1 suppliers keep shrinking; carmakers are now ${Q1.oemShareOfAutoPct}% of automotive revenue. **Media & Communications** fell in both FY25 (${pc1(FY25.verticalCcGrowth.mc)}) and FY26 (${pc1(FY26.verticalCcGrowth.mc)}): clients merged and restructured, and the first quarter of the big consolidation deals cost transition money. It grew +${Q1.verticalCcYoy.mc}% YoY in Q1FY27 as those deals ramped. **Healthcare & Life Sciences** shrank ${pc1(FY25.verticalCcGrowth.hls)} and ${pc1(FY26.verticalCcGrowth.hls)}: EU regulatory programs ended, US tariffs hit two key clients and new awards slipped (Q4FY26 −13.1% QoQ); its share fell from ${FY25.verticalSharePct.hls}% to ${Q1.verticalSharePct.hls}%.` },
    { exhibit: { type: 'stacked', title: 'Mix: Transportation ~55%, Media ~33%, Healthcare down to ~9%', unit: 'Share of services revenue (%)', x: ['FY25', 'FY26', ...sq.slice(-2).map(q => q.q)], series: [['Transportation', 'transport'], ['Media & Communications', 'mc'], ['Healthcare', 'hls'], ['Others', 'others']].map(([name, k]) => ({ name, values: [FY25.verticalSharePct[k], FY26.verticalSharePct[k], ...sq.slice(-2).map(q => q[k + 'Pct'])], fmt: 'pct' })), labels: 'all', minLabel: 5, source: 'Company presentations' } },
    { exhibit: { type: 'line', title: 'Revenue by geography: Europe up to ~42%, India down to ~16%', unit: 'Share of revenue (%)', x: SQ.filter(q => q.europePct != null).map(q => q.q), series: [['Europe', 'europePct'], ['Americas', 'americasPct'], ['India', 'indiaPct']].map(([name, k]) => ({ name, values: SQ.filter(q => q.europePct != null).map(q => q[k]), fmt: 'pct' })), labels: 'last', min: 10, max: 50, source: 'Company presentations (Q2FY26 not compiled)' } },
    { callout: '**Our read:** two of the three verticals have turned (Transportation in Q3FY26, Media in Q4FY26), but neither is growing fast and Healthcare is still falling. Our FY27E build has Transportation +1.5%, Media +8% and Healthcare −8% in dollars: low growth until the healthcare deals and European auto turn.' },
  ],
};

const deals = {
  id: 'deals', nav: 'Clients & deals', kicker: 'Clients and deals', title: `Clients and deals: JLR is ${JLR.fy26SharePct}% of revenue and the top five ~49%; the large deals are consolidations at existing clients`,
  blocks: [
    { exhibit: { type: 'table', title: 'Client concentration', head: ['', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Top 5 clients (% of revenue)', d(FY25.top5Pct), d(FY26.top5Pct), d(Q1.top5Pct)], ['Top 10 clients', d(FY25.top10Pct), d(FY26.top10Pct), d(Q1.top10Pct)],
      ['JLR (₹ cr; % of revenue)', 'n.d.', `${n0(JLR.fy26RevenueCr)} (${JLR.fy26SharePct}%)`, 'FY27 approval up to ₹1,200 cr'],
      ['All Tata group companies (₹ cr; %)', `${n0(FY25.tataGroupRevenueCr)} (${(FY25.tataGroupRevenueCr / FY25.revenueCr * 100).toFixed(1)}%)`, `${n0(FY26.tataGroupRevenueCr)} (${(FY26.tataGroupRevenueCr / FY26.revenueCr * 100).toFixed(1)}%)`, '–'],
    ], source: 'Company presentations; AR FY26 related-party note and AGM notice (item 4: JLR transactions up to Rs1,200 cr in FY27, 31.94% of FY26 turnover; Rs1,000 cr was approved for FY25-26)' } },
    { p: `**JLR** has been the largest client for years. In Apr-2025 management described pauses "especially with our top customer"; in Sep-2025 a cyber attack stopped JLR's systems, and programs due to start were pushed out (Q2FY26 call); they restarted in Q3FY26. JLR paid ₹${n0(JLR.fy26RevenueCr)} cr in FY26 and shareholders approved up to ₹${n0(JLR.fy27ApprovalCr)} cr for FY27, an upper limit, not a forecast. **Concentration is rising** (top 5 from ${FY25.top5Pct}% to ${Q1.top5Pct}%) because the big wins are consolidation deals at clients Tata Elxsi already serves: the vendor list shrinks and the remaining vendor gets more. That adds revenue but also more pricing power for the client; management notes that 10-15% of revenue runs off every quarter and must be replaced (Q4FY26 call).` },
    { exhibit: { type: 'table', title: 'Dated wins (values where disclosed)', head: ['When (source)', 'Vertical', 'Deal'], wide: [2], rows: [
      ['Apr-2025 (Q4FY25 call)', 'Media & Comms', '>US$100 m multi-year (three-year) product-engineering consolidation deal with a marquee operator, the largest in company history (~25-30% net new); a US$10 m consolidation deal with a global broadcaster'],
      ['Apr-2025 (Q4FY25 call)', 'Transportation', '€50 m multi-year software-defined-vehicle deal with a European carmaker, ramping from Q1FY26'],
      ['FY26 (Q4FY26 deck)', 'Transportation', 'Mercedes-Benz R&D India strategic partner (vehicle software); Suzuki cloud hardware-in-the-loop centre (Thiruvananthapuram); multi-year system design for a Japanese carmaker; US off-highway maker (multi-million US$); US aerospace supplier'],
      ['FY26 (Q4FY26 deck)', 'Media & Comms', 'European telco three-year NEURON network transformation; multi-year large deal with a video and broadband device maker; takeover of all legacy-product engineering for one client (Q4)'],
      ['FY26 (Q4FY26 deck)', 'Healthcare', 'Bayer radiology technology centre; Terumo offshore development centre (Q4); multi-year GenAI regulatory deal with a European med-tech (multi-million US$)'],
      ['Jul-2026 (Q1FY27 deck)', 'All', 'GenAI transformation and managed services for a global media and ad-tech group; connected-mobility roadmap for a Japanese carmaker; edge-AI system for a US construction-equipment maker; safety-critical platform certification for a US aerospace supplier; JSW Motors technology-centre partnership (Pune)'],
    ].map(r => r.map(rup)), source: 'Company presentations and calls (Q4FY25: 17-Apr-2025; Q4FY26: 21-Apr-2026; Q1FY27: 14-Jul-2026)' } },
    { callout: '**Our read:** the deal flow is real but the disclosed values are few and the big ones are consolidations, which protect revenue more than they add it. Concentration is the price of that strategy. A JLR cut would hit ~22% of revenue at once; that is the main reason the stock should trade at a discount to its own boom-era history.' },
  ],
};

const ai = {
  id: 'ai', nav: 'SDV & AI', kicker: 'Technology', title: 'Software-defined vehicles and AI: Tata Elxsi is investing, but AI is also the main threat to its kind of work',
  blocks: [
    { p: 'Tata Elxsi\'s pitch is design plus software. In cars it writes software for controllers, infotainment and connected services and tests it on virtual hardware (Suzuki cloud test centre; the Synopsys virtual-controller tie-up). In media it sells TEPlay (streaming apps) and NEURON (network automation; at Sky, ~30% efficiency in operations and 60-70% automation of cyber and regulatory work, per the Q1FY27 deck). In healthcare it launched AnaTel (AI-native software development for medical devices) and ViTel (material intelligence) in 2026, and in autos DevStudio.ai (multi-agent automotive software development). Spending on AI tools, infrastructure and partnerships is part of the ~2.25 pts of Q1FY27 margin investment. Management says over 70% of its people were "AI ready" in Apr-2025.' },
    { exhibit: { type: 'table', title: 'Technology shifts: what helps and what hurts', head: ['Helps Tata Elxsi', 'Hurts Tata Elxsi'], wide: [0, 1], rows: [
      ['Software-defined vehicles raise the software content of car R&D; carmakers (78% of auto revenue) are consolidating vendors', 'Tier-1 suppliers, once a large client group, keep cutting; German carmakers are restructuring'],
      ['AI-led platforms (NEURON, DevStudio.ai, AnaTel) can turn hours into outcomes on fixed-price work', 'AI lets clients do more of the routine coding and testing themselves; ICICI Securities sees "high risk of automation"'],
      ['Clients shift budgets to AI projects, where design-led firms can win', 'The same shift is "curtailing R&D spend" (Q1FY27 call): less money for classic engineering'],
      ['Fixed-price work (58% of revenue) captures productivity gains', 'Fixed price also carries delivery risk; a few rivals priced "very, very aggressively" (Q4FY26 call)'],
    ].map(r => r.map(rup)), source: 'Company calls and presentations (Apr-2025 to Jul-2026); ICICI Securities (15-Jul-2026); GAM Research' } },
    { callout: '**Honest verdict:** the platforms are credible and the wins show it, but none is disclosed as a revenue line. The risk that AI shrinks the hours clients buy is larger for a mid-sized engineering-services firm than the upside from selling AI tools. Management promises to disclose new-area revenue by the end of FY27.' },
  ],
};

const people = {
  id: 'people', nav: 'People & utilisation', kicker: 'People', title: `People: 13,142 employees in Jun-2024, ${n0(Q1.headcount)} now; utilisation back to ~75%, attrition up to 16%`,
  blocks: [
    { pair: [
      { type: 'column', title: 'Headcount: down 14% in two years', unit: 'Employees (period end)', x: SQ.map(q => q.q), series: [{ name: 'Headcount', values: SQ.map(q => q.headcount), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'line', title: 'Attrition (last twelve months): 12.3% to 16.0%', unit: 'Attrition (%)', x: SQ.map(q => q.q), series: [{ name: 'Attrition', values: SQ.map(q => q.attritionPct), fmt: 'pct' }], labels: 'all', min: 8, max: 20, source: 'Company presentations' },
    ] },
    { p: `Tata Elxsi did not cut staff when revenue fell in early 2025, so utilisation (billed time) dropped to "slightly lower than 70%" (Q4FY25 call) and ~66% in Q1FY26. It then let attrition and slower hiring shrink the team: ${n0(Q1.headcount)} at Jun-2026, ${n0(SQ[0].headcount - Q1.headcount)} fewer than in Jun-2024. Utilisation rose to above 70% (Q2FY26), ~73% (Q4FY26) and ${Q1.utilisationPct}% (Q1FY27); management targets ~80% and says it can reach 80-82% before hiring in bulk. Each point of utilisation is worth ~25-30 bp of margin, so 80% would add ~1.3-1.6 pts. Annualised revenue per employee rose from ₹${n1(SQ[0].revenueCr * 4 / SQ[0].headcount * 100)} lakh (Q1FY25) to ₹${n1(Q1.revenueCr * 4 / Q1.headcount * 100)} lakh (Q1FY27), helped by the weaker rupee. Attrition at ${Q1.attritionPct}% is above FY25's 13% and a company-wide wage revision is due in Q2FY27.` },
  ],
};

const margins = {
  id: 'margins', nav: 'Margin bridge', kicker: 'Margins', title: `Margin bridge: utilisation and the rupee helped in FY26; Q1FY27 lost 3.3 pts to one-offs and investments`,
  blocks: [
    { exhibit: { type: 'table', title: 'What moved the margin, quarter by quarter (management\'s walk, basis points)', head: ['Quarter', 'Margin', 'Change', 'Currency', 'Utilisation / efficiency', 'Wage hikes', 'Other'], wide: [6], rows: [
      ['Q2FY26', 'EBITDA 21.1%', '+20', '+90', '–', '–', 'Campus joiners −40; AI infrastructure and partnerships −30'],
      ['Q3FY26', 'EBITDA 23.3%', '+220', '+35', '~+200', '−110 (junior staff)', 'Other-expense discipline +80-85'],
      ['Q4FY26', 'EBITDA 24.6%', '+130', '+150-155', '+65', '−90 (rest of staff, 1-Jan-2026)', '–'],
      ['Q1FY27', `EBIT ${Q1.ebitPct}%`, `−${Math.abs(Q1.ebitBridgeBp.total)}`, `+${Q1.ebitBridgeBp.crossCurrency}`, '–', '–', `One-offs −${Math.abs(Q1.ebitBridgeBp.oneOffs)} (deal transition, retention, a client in US Chapter 11); investments −${Math.abs(Q1.ebitBridgeBp.investments)} (US onsite subcontractors, talent, AI, sales)`],
      ['Q2FY27 (guided, not yet reported)', '–', 'up', 'n.g.', 'higher utilisation', 'company-wide revision', 'One-offs mostly gone; investments ease over two to three quarters (n.g. = not guided)'],
    ], source: 'Q2FY26 (9-Oct-2025), Q3FY26 (13-Jan-2026), Q4FY26 (21-Apr-2026) and Q1FY27 (14-Jul-2026) calls; Q1FY27 presentation' } },
    { p: `The annual story is simpler: EBITDA margin was 29.5% in FY24, ${FY25.ebitdaPct}% in FY25 and ${FY26.ebitdaPct}% in FY26 because revenue fell while the cost base stayed. FY26's recovery (20.9% in Q1 to 24.6% in Q4) came from utilisation and a weaker rupee, net of two wage rounds. Q1FY27 shows how fragile that is: ~1.5 pts of one-offs and ~2.25 pts of growth investments took EBITDA back to ${Q1.ebitdaPct}%. Management's aim is a ~27% PBT margin in Q4FY27 (PBT includes ~4 pts of other income), against ${n1(Q1.pbtCr / Q1.revenueCr * 100)}% in Q1FY27.` },
    { callout: `**Our read:** we take the direction but not the full size: EBITDA {{F.ebitdaMargin.0|pct}} in FY27E, {{F.ebitdaMargin.1|pct}} in FY28E and {{F.ebitdaMargin.2|pct}} in FY29E. Utilisation can give ~1.5 pts and the rupee helps, but wage hikes, onsite costs on US deals and pricing pressure from AI and rivals take some of it back.` },
  ],
};

module.exports = { segments, deals, ai, people, margins };
