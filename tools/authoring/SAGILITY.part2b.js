// SAGILITY report, part 2b: the market and US policy (payer economics, Medicaid/ACA/Medicare Advantage), and AI as both risk and
// opportunity. As of 30-Sep-2026.
const X = require('./SAGILITY.ctx');
const { n0, n1, Q1, BUILD, UB } = X;

const industry = {
  id: 'industry', nav: 'Market & US policy', kicker: 'The market', title: 'US insurers are squeezed: good for outsourcing volumes, bad for vendor prices',
  blocks: [
    { p: `**The pool.** US healthcare spending is roughly US$5 trillion a year and a large share of it — commonly estimated at 15-25% — is administration: enrolment, claims, prior authorisation, payment checks, provider data, appeals. Insurers do most of this in-house; the share outsourced to firms like Sagility, Firstsource, Cognizant, Conduent, Genpact, Teleperformance and Concentrix (and to India-based captives) is still small, which is why Sagility could grow ~15% a year in constant currency with only ~80-110 clients. It works with 7 of the 10 largest US insurers.` },
    { p: `**Why insurers are under pressure.** Three things hit payer margins in 2024-26: (1) Medicare Advantage — higher medical use by seniors, tighter federal payment rates and risk-adjustment changes cut profits at the largest plans; (2) Medicaid — after the pandemic-era enrolment freeze ended, states removed millions of people, and the July-2025 federal budget law (the "One Big Beautiful Bill Act", OBBBA) cuts federal Medicaid funding over the next decade, adds work requirements and six-monthly eligibility checks for expansion adults from around Jan-2027 (states can seek delays); (3) the individual (ACA exchange) market, where enhanced premium subsidies were due to lapse after 2025. Insurers have responded with administrative cost cuts and a push to automate.` },
    { exhibit: { type: 'table', title: 'What US policy means for Sagility (our reading)', head: ['Change', 'Effect on Sagility\'s clients', 'Net effect for Sagility'], wide: [1, 2], rows: [
      ['Medicaid cuts and work requirements (OBBBA)', 'Fewer Medicaid members at managed-care plans; much more eligibility checking, appeals and member outreach', 'Mixed: more work per member (eligibility, appeals, call volumes) but clients with less money; Medicaid-heavy plans will negotiate harder'],
      ['Medicare Advantage margin squeeze', 'Plans cut benefits and marketing, exit counties, scrutinise admin spend', 'Mixed: cost pressure favours offshoring; lower sales spend can shrink seasonal enrolment work (BroadPath)'],
      ['Prior-authorisation reform (CMS rule; insurer pledges in 2025)', 'Faster, electronic decisions; fewer services needing approval', 'Negative for volume over time, positive for those who can automate the remainder'],
      ['ACA subsidy changes', 'Exchange enrolment likely to fall from its 2025 record', 'Small: exchange membership is a minor part of the large clients\' books'],
      ['Price transparency and No Surprises Act disputes', 'More payment-integrity and dispute work', 'Positive for DCI-type work'],
    ], source: 'GAM reading of public US policy (OBBBA, signed 4-Jul-2025; CMS interoperability and prior-authorization rule); Sagility Q1FY27 call; Emkay' } },
    { callout: `**Our view:** the cycle helps volumes. Insurers that need to take out administrative cost send more work offshore, and management says demand for end-to-end "managed service" deals with committed savings is rising (Q1FY27 call; management cited an Everest Group survey of 50 payer executives in which 70% use AI but only ~10% report measurable gains). But the same squeeze means harder price negotiations, and in a business where three clients are 60% of revenue, one tough renewal matters more than the industry tailwind. We model US$ growth of +${n1(BUILD[0].usdGrowth)}% / +${UB.growthPct[1]}% / +${UB.growthPct[2]}% (FY27-29E), below the ~15% organic constant-currency pace of FY26 and Q1FY27.` },
  ],
};

const aiq = {
  id: 'ai', nav: 'AI: threat and tool', kicker: 'AI', title: 'AI: the biggest long-term risk to the volume model, and the main reason clients will want a partner that can redesign the work',
  blocks: [
    { p: `**The threat.** Most of Sagility's revenue is priced per person or per transaction for work that generative and "agentic" AI is getting good at: answering routine calls, reading documents, keying and adjusting claims, coding medical records. If a client can do a task with software, it will either insource it or pay less for it. Management already concedes 100-150 bp a year of price deflation from offshoring, automation and AI combined, and says it "could increase to 200 bps over the near future and maybe even go higher". On Q1FY27 revenue of ₹${n0(Q1.revenueM / 10)} cr, every 100 bp is roughly ₹${n0(Q1.revenueM / 10 * 4 * 0.01)} cr of annual revenue that has to be replaced by new work just to stand still.` },
    { p: `**The opportunity.** Payers are struggling to get value from AI on their own (the Everest survey above). Sagility's pitch is to take over a whole workflow — say, claims adjustments or prior authorisation intake — redesign it with its own AI layer ("Synchrony"; BirchAI, bought in 2024, brought generative AI for healthcare call centres) and commit to a cost take-out. If it works, revenue per contract falls but margin per contract rises and the client becomes harder to dislodge. It also opens work that did not exist before: AI model oversight, appeals of automated denials, quality reporting.` },
    { exhibit: { type: 'table', title: 'Where AI cuts, and where it helps (our assessment)', head: ['Area', 'Risk to Sagility\'s revenue', 'Why'], wide: [1, 2], rows: [
      ['Inbound member and provider calls', 'High', 'Voice and chat agents can handle balance, ID card, claim-status and eligibility questions'],
      ['Claims data entry and adjustment', 'High', 'Already heavily automated; what remains is exceptions, which AI is starting to handle'],
      ['Medical coding (provider RCM, ~10% of revenue)', 'High', 'Autonomous coding tools are in production at US health systems'],
      ['Clinical review (prior authorisation, utilisation management)', 'Medium', 'AI can triage and draft, but licensed clinicians must decide; regulators restrict automated denials'],
      ['Payment integrity and quality analytics', 'Low', 'AI increases the findings; pricing is often a share of savings'],
      ['Seasonal enrolment and Medicare sales support', 'Medium', 'Licensed agents and compliance rules slow automation'],
    ], source: 'GAM assessment; Sagility Q1FY27 call' } },
    { callout: `**Our view:** we do not think AI breaks Sagility in our forecast period — contracts are multi-year, regulated work changes slowly and clients want someone accountable — but it caps what the business is worth. We build in AI and offshoring deflation inside our ${UB.growthPct[1]}% and ${UB.growthPct[2]}% US$ growth for FY28-29E, fade the margin to 22% in the DCF and, in the bear case, take growth down to ~7-8% with a 1.5-pt lower margin. The market agrees with the caution: the whole Indian IT sector's P/E fell ~26% against its own median since mid-2025, largely on AI fears, and we apply that same move to Sagility's own multiple.` },
  ],
};

module.exports = { industry, aiq };
