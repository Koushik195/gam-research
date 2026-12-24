// ECLERX report, part 2b: industry and tailwind test, the AI question (seats vs productivity), competitive-advantage scorecard.
// As of 30-Sep-2026. Shared inputs in ECLERX.ctx.js.
const X = require('./ECLERX.ctx');
const { SG, n0, n1, pc1, PG, Q1, Y26, shortName, PR } = X;
const SQ = SG.quarterly, SA = SG.annual;
const it = X.SET.map(s => PG[s].yoy).sort((a, b) => a - b), itMed = X.MX.medI(it);

const industry = {
  id: 'industry', nav: 'Industry & tailwind test', kicker: 'Industry', title: `The tailwind test: eClerx grew ${n0(PG.ECLERX.yoy)}% in rupees last quarter against a median ${n0(itMed)}% for the large IT names; the question is how long`,
  blocks: [
    { p: `eClerx sits between IT services and business-process outsourcing (BPM). Its clients buy it from their operations budgets, not their technology budgets, and want lower cost and fewer errors in processes they must run anyway. Management sized its focus markets at the Investor Day (as reported by Prabhudas Lilladher, 3-Sep-2026): capital-markets BPM ~US$4 bn growing at a stable single-digit rate, marketing operations (the "CMO" market) ~US$56 bn growing ~10% a year to 2030, finance-and-accounting BPO ~US$70 bn, and customer experience ~US$120 bn. These are the company's numbers and we have not checked them; what matters is that eClerx, at US$${Y26.usdRevenueM} m, is small in each, so its growth depends on winning share and wallet with existing clients more than on market growth.` },
    { exhibit: { type: 'table', title: 'Tailwind test: does the sector\'s growth reach eClerx?', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is it growing faster than the IT sector?', `Revenue +${n1(PG.ECLERX.yoy)}% YoY in the Jun-26 quarter (rupees) vs ${X.SET.map(s => `${shortName(s)} ${pc1(PG[s].yoy)}`).join(', ')}. In US$ +${Q1.usdYoYPct}% (constant currency +${Q1.ccYoYPct}%).`, 'Yes, faster than the large caps; slower than Persistent and Coforge'],
      ['Is the growth broad?', `Emerging industries +${Q1.verticalQoQPct.Emerging}% QoQ and CMT, Hi-Tech up; BFSI (37.6%) flat for two quarters; Fashion & Luxury flat.`, 'Partly: the largest vertical is stalling'],
      ['Is new business keeping pace?', `ACV of new deals US$${Q1.acvTtmUsdM} m over the last 12 months (+${Q1.acvTtmYoYPct}% YoY); FY26 US$${Y26.acvNewDealsUsdM} m vs FY25 US$137.4 m.`, 'Yes'],
      ['Is concentration falling?', `Top-10 share ${SQ[0].top10Pct}% (Q1FY25) → ${SQ.at(-1).top10Pct}% (Q1FY27); clients above US$3 m: ${SQ[0].clients3m} → ${SQ.at(-1).clients3m}.`, 'Yes, slowly'],
      ['Does the rupee help?', `Realised ₹/US$ ${SQ[0].inrPerUsd} (Q1FY25) → ${SQ.at(-1).inrPerUsd} (Q1FY27), and old hedges at ₹85-92 are running off: we expect ~₹93 in FY27E and ~₹97 in FY28E.`, 'Yes, for two years; it is not growth'],
    ], source: 'Q1FY27 presentation; Emkay (7-Aug-2026); Screener.in quarterly revenue of the IT set; GAM' } },
    { pair: [
      { type: 'column', title: `US$ revenue: ${SQ[0].usdM} m (Q1FY25) to ${SQ.at(-1).usdM} m (Q1FY27), up every quarter`, unit: 'US$ m', x: SQ.map(r => r.q), series: [{ name: 'US$ revenue', values: SQ.map(r => r.usdM), fmt: 'n1' }], labels: 'all', source: 'Investor Day presentation (1-Sep-2026)' },
      { type: 'column', title: `New-deal ACV: US$${SA.find(a => a.fy === 'FY24').acvUsdM} m (FY24) to US$${Y26.acvNewDealsUsdM} m (FY26)`, unit: 'US$ m, new deals ex-CLX', x: SA.map(a => a.fy), series: [{ name: 'ACV', values: SA.map(a => a.acvUsdM), fmt: 'n1' }, { name: 'Automation & analytics revenue', values: SA.map(a => a.aaUsdM), fmt: 'n1' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
  ],
};

const aiq = {
  id: 'aiq', nav: 'AI and the seat', kicker: 'The AI question', title: 'AI and the seat: the work eClerx bills for is exactly what AI automates; so far revenue per employee is rising, not falling',
  blocks: [
    { p: `**The fear.** Reconciliations, reference-data checks, catalogue tagging, content production and order processing are structured and repetitive. Generative and agentic AI can do much of this work, and most of eClerx's contracts are priced on effort. If a client's own tools (or a rival's) do the work of three people with one, eClerx loses two seats unless it sells the tool itself. This is why the stock fell from ₹2,322 to ₹1,463 between early February and late March 2026, with the IT and outsourcing sector.` },
    { p: `**Management's answer.** It says domain knowledge, data and process ownership are what make AI work in a bank's or a brand's operations, and that it is moving contracts "from people-led to operational- or outcome-led models"; its ProcessX workflow is said to give 40-60% productivity gains; 70% of staff have been trained in generative AI and ~3,000 of ~22,000 are AI specialists (Investor Day, per Prabhudas Lilladher). It won its first large agentic-AI deal in Q4FY26, deployed from Q1FY27 (Q4FY26 call), and expects technology, analytics and AI-led work to reach 30-40% of revenue over time (Q1 call, per Emkay). It also said AI deal sizes are still small and that clients see a lag between AI spending and returns (Emkay).` },
    { pair: [
      { type: 'line', title: `Revenue per employee (annualised): rising, not falling`, unit: 'US$ thousand per employee, quarter × 4 ÷ headcount', x: SQ.map(r => r.q), series: [{ name: 'Revenue per employee', values: SQ.map(r => +(r.usdM * 4 / r.headcount * 1000).toFixed(1)), fmt: 'n1' }], labels: 'all', source: 'Investor Day (US$ revenue); Q1FY27 presentation (headcount); GAM arithmetic' },
      { type: 'line', title: `Headcount fell in Q1FY27 (${n0(SQ.at(-1).headcount)}) while revenue grew; utilisation ${SQ.at(-1).utilisationPct}%`, unit: 'Employees', x: SQ.map(r => r.q), series: [{ name: 'Headcount', values: SQ.map(r => r.headcount), fmt: 'num' }], labels: 'ends', source: 'Q1FY27 presentation' },
    ] },
    { callout: `**Our read.** The evidence to Jun-2026 favours management: revenue per employee rose from US$${n1(SQ[0].usdM * 4 / SQ[0].headcount * 1000)}k to US$${n1(SQ.at(-1).usdM * 4 / SQ.at(-1).headcount * 1000)}k a year in two years, ACV is up a quarter and growth beats the large IT names. But the risk is not in the numbers yet: AI deflation would show up first as clients asking for lower prices at renewal and as smaller new deals, and BFSI, the most automatable vertical, has already gone flat. We assume US$ growth of 11-12% a year, below Emkay's 12-14%, and a margin a point below FY26.` },
  ],
};

const SCORE = [
  ['Domain knowledge and process ownership', 'Strong: 25 years in capital-markets operations, 15-year-plus bank relationships; 85% of revenue is repeat business', 'GREEN'],
  ['Switching costs', 'Medium: processes are embedded in clients\' controls, but contracts are effort-based and clients can insource or re-tender at renewal', 'AMBER'],
  ['Scale', 'Weak: US$469 m against Indian IT majors 20-60x larger; strength is focus, not size', 'AMBER'],
  ['Technology / IP', 'Developing: Roboworx, ProcessX, a financial workbench and agentic-AI tools; automation & analytics ~20% of revenue', 'AMBER'],
  ['Client concentration', `Top 10 = ${PR.concentrationQ1Fy27.top10}% of revenue; top 5 = ${PR.concentrationQ1Fy27.top5}%`, 'RED'],
  ['Pricing power', 'Limited: AI productivity is largely shared with clients; margin has fallen from 31% (FY22) to ~25%', 'AMBER'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real but narrow; domain knowledge in a few processes, not a moat against automation',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: SCORE, source: 'Q1FY27 presentation; Investor Day; Emkay and Prabhudas Lilladher notes; GAM judgement' } },
    { callout: '**Verdict: AMBER (as on the cover).** eClerx has a defensible niche: few rivals know a bank\'s trade-support processes or a luxury brand\'s catalogue as well, and clients stay for years. It is not a moat in the sense of protected pricing: the work is billed on effort, its listed peers range from IT majors to BPM firms that can bid for the same processes, and the technology that most threatens it is available to everyone. Its edge has to be re-earned with each AI cycle.' },
  ],
};

module.exports = { industry, aiq, moat };
