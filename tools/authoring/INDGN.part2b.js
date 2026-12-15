// INDGN report, part 2b: industry (drug launches, patent cliff, US policy, competition) and the AI question (tailwind test).
// As of 30-Sep-2026.
const X = require('./INDGN.ctx');
const { C, SG, Y26, n0, n1 } = X;
const SQ = SG.quarterly;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Drug makers must launch more products into a patent cliff with flat budgets: a steady reason to outsource commercial and medical work',
  blocks: [
    { p: '**The client base.** The life-sciences industry generated about US$1.94 trn of revenue in CY25 (IQVIA, quoted by Axis). Indegene\'s market is the slice drug makers spend on getting products approved, launched and promoted: content, campaigns, medical writing, safety reporting and the data behind them. That spending is driven less by drug prices than by the number of products in launch or growth phase.' },
    { p: '**Why demand should hold up.** More than US$230 bn of biopharma revenue is exposed to patent expiry by 2030 (IQVIA, via Axis), including Keytruda, Eliquis and Opdivo. Companies are replacing it with launches: 79 novel active substances were launched globally in 2025 and IQVIA expects 70-80 a year over the next five. Each launch needs new content in many markets, medical and regulatory documents, and safety monitoring, while budgets per brand are under pressure; that combination is what pushes clients to centralise work with one global partner. Indegene\'s CFO said in July 2026 that US drug-pricing and most-favoured-nation decisions are "largely behind" the industry and the launch pipeline is "very healthy and robust" (Q1FY27 call).' },
    { exhibit: { type: 'table', title: 'Who Indegene competes with', head: ['Competitor type', 'Examples', 'Where they win', 'Where Indegene wins'], wide: [2, 3], rows: [
      ['Healthcare marketing agencies', 'Network agencies\' health units (Indegene bought BioPharm from Omnicom Health in 2025)', 'Creative, brand strategy, media buying', 'Volume content production and review offshore, at lower cost; one global model instead of brand-by-brand agencies'],
      ['Contract research organisations (CROs)', 'Large CROs with commercial and safety arms', 'Clinical trials, real-world data, large safety contracts', 'Medical writing and safety as part of a commercial-plus-medical relationship'],
      ['IT and BPM services companies', 'Indian and global IT firms\' life-sciences practices', 'Technology platforms (CRM, data), scale, price', 'Domain depth: regulated, judgment-heavy work bought by commercial and medical, not IT, budgets'],
      ['Clients\' own teams and captives', 'In-house content and safety teams', 'Control and confidentiality', 'Cost and AI tools; outcome-based pricing'],
    ], source: 'Q1FY27 call (management names agencies and CROs as the incumbents it takes share from); AR FY26; GAM' } },
    { callout: '**Our view:** demand is steady rather than booming. Pharma commercial budgets do not grow fast, but the launch cycle and the shift from local agencies to centralised, offshore and AI-assisted production give a specialist like Indegene room to grow faster than the pool. The risk is on price, not volume: see the next chapter.' },
  ],
};

const aiq = {
  id: 'ai', nav: 'AI: threat or tailwind', kicker: 'The AI question', title: 'GenAI cuts the price of every asset Indegene makes; it wins only if volumes and new outcome deals grow faster',
  blocks: [
    { p: '**Management\'s case** (Q1FY27 call, 31-Jul-2026): Indegene is not an IT vendor sitting "on the cost side of the budget"; it is paid from commercial budgets tied to brands clients want to grow, so savings from AI "are redeployed as more volume, more personalized content and more channels, which return to us as more work". GenAI "is driving price deflation", which hurts large incumbents (agencies, CROs) that lack growth headroom; Indegene, priced on outputs, keeps the efficiency gain. Its own tools: **Cortex** (GenAI platform), **Tectonic** (content and launch operations; rolled out in Germany, now Spain) and **Agentic AOR** (an AI-run "agency of record").' },
    { p: `**Our test.** If AI were already eroding the business we would expect falling revenue per client, rising concentration and shrinking margins in the units most exposed. The evidence so far is mixed: revenue per employee is high (US$77k in Q1FY27), clients above US$1 m went from ${SQ.clientsAbove1m[0]} to ${SQ.clientsAbove1m.at(-1)} in a year and net revenue retention was ${Y26.nrrPct}% in FY26 (positive); but organic constant-currency growth was only ~${Y26.organicCcPct}% in FY26, the largest client cut scope (from ${SQ.top1Pct[0]}% to ${SQ.top1Pct.at(-1)}% of revenue), and the group margin fell ~2 pts. Management explains the margin by investment, not price.` },
    { exhibit: { type: 'table', title: 'Tailwind test: does the AI story reach Indegene\'s numbers yet?', head: ['Claim', 'Reaches the numbers?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['Savings come back as volume', 'Partly', `US$ revenue +${n1(Y26.usdGrowthPct)}% in FY26 (organic cc ~${Y26.organicCcPct}%); Q1FY27 +26.5% with acquisitions`],
      ['Outcome pricing keeps the productivity gain', 'Not yet', 'The flagship outcome deal\'s revenue starts only in Q3FY27; margin 16.4% (Screener) in Q1FY27 vs 20% a year earlier'],
      ['Share gains from agencies and CROs', 'Yes, early', `Active clients ${SQ.activeClients[1]} → ${SQ.activeClients.at(-1)} in three quarters (incl. acquired); a >US$10 m-ACV outcome deal with a top-10 drug maker`],
      ['AI products as new revenue', 'Small', 'Tectonic and Agentic AOR described as gaining traction; revenue not disclosed'],
      ['Price deflation contained', 'Unknown', 'No disclosure of like-for-like pricing; management concedes GenAI deflation across the industry'],
    ], source: 'Q1FY27 call and presentation; Q4FY26 fact sheet; GAM' } },
    { callout: '**Our view:** Indegene is better placed than generic IT services because its buyers are commercial and medical heads, its work is regulated and judgment-heavy, and most of its contracts are priced on output. That does not make it immune: output prices will fall as clients learn what AI costs. We model organic US$ growth of 12-13% a year from FY28E and a margin of 19%, the top of the recent band, not above it. The market has already applied an AI discount to every Indian services stock; we apply the same one here rather than an exemption.' },
  ],
};

module.exports = { industry, aiq };
