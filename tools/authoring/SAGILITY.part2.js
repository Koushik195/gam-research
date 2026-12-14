// SAGILITY report, part 2: the business (what it does for payers and providers, clients, delivery) and its history (HGS
// carve-out, acquisitions, IPO and selldowns). As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { C, SG, n0, n1, sd, Q1, Y26 } = X;
const PF = C.profile, CN = PF.concentration, AN = SG.annual, QS = SG.quarterly;

const business = {
  id: 'business', nav: 'The business', kicker: 'The business', title: 'The back office of large US health insurers, run mainly from Bengaluru, Hyderabad and Manila',
  blocks: [
    { p: `**What it does.** US health insurers ("payers") process billions of claims, answer member and doctor calls, approve or deny treatments, check bills against contracts and report quality scores to regulators. Sagility runs large parts of that work for them, under multi-year contracts priced per person (FTE), per transaction or, increasingly, per outcome. Payers were 89.7% of FY26 revenue; the rest is hospitals and doctor groups ("providers"), for whom it does coding, billing and collections (revenue-cycle management). All revenue comes from US clients and is billed in dollars; almost all costs are in rupees and pesos.` },
    { exhibit: { type: 'table', title: 'What Sagility sells (no revenue split is disclosed)', head: ['Service line', 'What it means in practice', 'Who buys it', 'Exposure to AI (our view)'], wide: [1, 2, 3], rows: [
      ['Member and provider services', 'Call centres and back office for members (benefits, enrolment, ID cards) and doctors (eligibility, claim status, provider data)', 'Payers, incl. mid-market plans (BroadPath)', 'High: chatbots and voice agents can take the simplest calls; complex and regulated calls stay human for now'],
      ['Claims operations', 'Keying, adjudication support, adjustments and appeals on medical and pharmacy claims', 'Payers, pharmacy benefit managers', 'High: rules engines and AI already auto-adjudicate most clean claims; the work left is the messy remainder'],
      ['Clinical services', 'Nurses and doctors reviewing prior-authorisation and utilisation requests; care management', 'Payers', 'Medium: AI drafts reviews, but a licensed clinician must sign off; regulators are tightening rules on automated denials'],
      ['Payment integrity', 'Checking claims against contracts and policies before or after payment; recovering overpayments (Devlin Consulting\'s "Contract Central")', 'Payers', 'Low-medium: AI helps find errors; paid on savings found'],
      ['Quality and analytics', 'HEDIS quality-score reporting and chart review (CareSeed, Jun-2026)', 'Payers (Medicare Advantage star ratings)', 'Medium'],
      ['Provider revenue cycle', 'Coding, billing, denials and collections for hospitals and doctor groups', 'Providers (~10% of revenue)', 'High: autonomous coding is advancing fastest here'],
    ], source: 'AR FY26 (company overview), Q1FY27 call and presentation; GAM assessment of AI exposure' } },
    { exhibit: { type: 'tiles', title: 'Sagility in five numbers (Jun-2026)', tiles: [
      { k: 'Revenue, last 12 months', v: `US$${n1(AN.usdRevenueM[4])} m`, d: `₹${n0(AN.revenueM[4] / 10)} cr; +${n1(Q1.ccYoYPct)}% CC in Q1FY27` },
      { k: 'Active clients', v: `${AN.activeClients[4]}`, d: `${AN.activeClients[0]} in FY23; 7 of the top-10 US insurers` },
      { k: 'Top-3 clients', v: `${n1(CN.top3[4])}%`, d: `of revenue; ${n1(CN.top3[0])}% in FY23` },
      { k: 'People', v: n0(PF.employees.jun26), d: `voluntary attrition ${n1(PF.employees.voluntaryAttritionJun26Pct)}% (annualised)` },
      { k: 'Delivery centres', v: `${SG.deliveryCentres.n[2]}`, d: 'US, Jamaica, Colombia, India, Philippines' },
    ], source: 'Q1FY27 presentation; AR FY26' } },
    { pair: [
      { type: 'line', title: `Concentration easing: top-3 clients ${n1(CN.top3[0])}% → ${n1(CN.top3[4])}% of revenue`, unit: '% of revenue', x: CN.dates, series: [{ name: 'Top 3', values: CN.top3, fmt: 'pct' }, { name: 'Top 5', values: CN.top5, fmt: 'pct' }, { name: 'Top 10', values: CN.top10, fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: 'Sagility Q1FY27 presentation (TTM to Jun-2026); AR FY26' },
      { type: 'column', title: `Active clients: ${AN.activeClients[0]} → ${AN.activeClients[4]}; only ${AN.clientsAbove20m[4]} pay over US$20 m a year`, unit: 'Active clients', x: AN.y, series: [{ name: 'Active clients', values: AN.activeClients, fmt: 'num' }, { name: 'Clients above US$20 m a year', values: AN.clientsAbove20m, fmt: 'num' }], labels: 'all', source: 'Sagility Q1FY27 presentation' },
    ] },
    { p: `**Where the work is done.** ${PF.delivery} Onshore and nearshore sites (US, Jamaica, Colombia) handle work that clients want close to members or in Spanish; India and the Philippines carry the volume. Headcount was ${n0(PF.employees.jun26)} at Jun-26 (${n0(PF.employees.jun25)} a year earlier); the minimum-wage increases in Karnataka (from 22/23-May-2026) and Telangana (1-Jun-2026) hit ~65-70% of the workforce and cost ~120 bp of margin a year.` },
    { p: `**Seasonality.** Every October-December US insurers run open enrolment and Medicare sales; BroadPath (bought Jan-2025) does much of this work. Seasonal revenue was ~US$20 m in FY25 and ~US$50 m (~6% of revenue) in FY26, all in Q3-Q4; management expects the same share in FY27, with the exact volumes known only by Sep-Oct. Q1 is therefore always lower than Q4 (Q1FY27 ₹${n0(Q1.revenueM / 10)} cr vs ₹${n0(Q1.q4Fy26.revenueM / 10)} cr), while steady-state revenue grew ${n1(Q1.ssQoQPct)}% QoQ.` },
    { pair: [
      { type: 'stacked', title: 'Steady-state and seasonal revenue (US$ m)', unit: 'US$ m a quarter', x: QS.q, series: [{ name: 'Steady state', values: QS.usdSteadyM, fmt: 'n1' }, { name: 'Seasonal (open enrolment)', values: QS.usdSeasonalM, fmt: 'n1' }], labels: 'none', source: 'Sagility Q1FY27 presentation' },
      { type: 'column', title: 'Payer share: ~90% of revenue', unit: 'Payer % of revenue', x: QS.q.filter((_, i) => QS.payerPct[i] != null), series: [{ name: 'Payer', values: QS.payerPct.filter(v => v != null), fmt: 'pct' }], labels: 'all', min: 80, max: 95, source: 'Sagility presentations' },
    ] },
    { callout: `**Our view:** this is a scale player in a niche the big Indian IT firms mostly do not chase: regulated, labour-heavy US payer operations with clinical content, sticky because switching a claims or prior-authorisation operation is risky for the client. Its weaknesses are the flip side: three clients pay ~60% of revenue, much of the work (calls, claims, coding) is exactly what AI targets first, and pricing is still largely per person, so efficiency gains flow back to clients unless contracts move to outcomes. Management's answer — managed services with committed cost take-outs and its "Synchrony" AI layer — is the right one, but it is early: most Q1FY27 wins (US$${Q1.acvWinsUsdM} m of annual contract value) were still process-level work for existing clients.` },
  ],
};

const tl = [
  ['Aug-2021', 'Baring Private Equity Asia (BPEA, now part of EQT) agrees to buy Hinduja Global Solutions\' healthcare business through Betaine B.V. for an enterprise value of US$1.2 bn (signed 9-Aug-2021).'],
  ['Jan-2022', 'Deal completes. The carve-out\'s ₹81.4 bn price is booked as ₹51.7 bn of goodwill, ₹21.4 bn of intangibles (net of deferred tax) and ₹8.2 bn of net tangible assets; Betaine (later Sagility B.V.) also lends the Indian company ₹1,300 cr through 8% bonds.'],
  ['Apr-2023', 'Buys Devlin Consulting (DCI), a payment-integrity firm (~US$40 m).'],
  ['2024', 'Buys BirchAI, a healthcare generative-AI start-up (~US$13 m).'],
  ['24-Jun-2024', 'Board rebuilt for listing: Martin Cole (chair) and five independent directors join.'],
  ['5-12 Nov 2024', 'IPO: 70.2 cr shares (15%) sold by Sagility B.V. at ₹30 (₹2,107 cr, ~3.2x subscribed); lists on 12-Nov-2024 at ₹31.06.'],
  ['29-Jan-2025', 'Buys BroadPath (US mid-market member services and Medicare enrolment) for ₹483 cr; adds ~30 clients and seasonal work.'],
  ['27-28 May 2025', 'Promoter OFS of up to 15.02% at a ₹38 floor, after the six-month lock-in; holding 82.39% → 67.38%.'],
  ['13-14 Nov 2025', 'Promoter block of up to 16.4% at a ₹46.4 floor; holding → 50.95%. CFO S. D. Srinivasan resigns (15-Nov).'],
  ['21-Nov-2025', 'India\'s New Labour Codes take effect: a ₹33 cr one-time gratuity and leave charge in FY26.'],
  ['14-Feb-2026', 'Srinivas Mattapalli joins as Group CFO.'],
  ['25-Mar-2026', 'First Investor and Analyst Day; Nomura initiates (Buy).'],
  ['May-Jun 2026', 'Karnataka and Telangana raise minimum wages (~120 bp a year of margin). ESOS 2026 (~3% pool) approved by shareholders (e-vote to 28-Jun-2026).'],
  ['11-Jun-2026', 'Buys CareSeed (HEDIS analytics, Kansas City; ~US$30 m per Emkay).'],
  ['4-Jul-2026', '₹150 cr of promoter bonds redeemed; the last ₹417 cr fall due on 4-Jan-2027.'],
];
const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From an HGS division to a listed company in three years, owned and steadily sold down by private equity',
  blocks: [
    { p: `Sagility is the old healthcare arm of Hinduja Global Solutions (HGS), whose US healthcare operations date back to the late 1990s. BPEA bought it in 2021-22 at a valuation that put most of the price into goodwill and customer intangibles, financed partly with bonds lent by its own Dutch holding company. Since then the owner has done what private equity does: bolt-on deals (DCI, BirchAI, BroadPath, CareSeed — all small, ~US$140 m in total), a listing through a pure offer for sale, and two large selldowns. EQT's vehicle still held ${C.promoter.pctMar26}% at Jun-2026; Emkay notes the stake is indirectly encumbered under a facilities agreement at the Dutch holding company.` },
    { exhibit: { type: 'table', title: 'Timeline', head: ['When', 'What happened'], wide: [1], rows: tl, source: 'HGS press releases (Aug-2021, Jan-2022); AR FY26; IPO documents via chittorgarh.com and Business Standard; exchange filings; Emkay (20-Sep-2026) for deal sizes' } },
    { callout: '**Two corrections to common shorthand.** The owner is EQT (through BPEA EQT and Sagility B.V.), not Bain Capital: the AR FY26 names EQT AB as ultimate holding company. And the 2023 payment-integrity deal is Devlin Consulting Inc (DCI); we found no acquisition called "Devington".' },
  ],
};

module.exports = { business, history };
