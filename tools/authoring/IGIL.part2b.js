// IGIL report, part 2b: industry (certification pool, lab-grown vs natural, who competes) and the moat scorecard with the
// tailwind test (does lab-grown price deflation reach IGI's numbers?). As of 30-Sep-2026.
const X = require('./IGIL.ctx');
const { C, SA, SQ, n0, n1 } = X;
const lgdQ = SQ.map(r => r.lgd + r.lgdj);

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A ~US$600 m certification pool growing ~10% a year, with lab-grown diamonds the fastest part (~22% a year)',
  blocks: [
    { p: '**The pool.** The company\'s annual report puts the global market for certifying loose stones and studded jewellery at roughly US$520-640 m in CY2023, rising to US$900-1,100 m by CY2028E. Within it, lab-grown diamond certification grows fastest (US$80-90 m to US$200-240 m, ~22% a year), natural diamonds slower (US$360-430 m to US$550-650 m, ~8%) and studded jewellery and coloured stones ~8% (US$110-140 m to US$180-220 m). About 65-70% of diamonds are certified today; only ~50% of natural stones under 0.5 carat are, and the fee is typically below 2% of retail value for such stones, which is why the report sees penetration rising (Annual Report 2025-26, industry section, figures from industry research). We use these figures as orientation only: they are the company\'s presentation, not an independent survey.' },
    { p: '**Lab-grown vs natural.** Lab-grown diamonds are chemically the same as mined ones, made in reactors in China and India (India ~35% of output, per the same report) and sold at a fraction of the price; retailers earn 30-40% higher margins on them. Their price per carat has fallen steadily, which squeezes growers, but volume keeps rising as more bridal and fashion jewellery switches. Natural diamonds have had two weak years (US and China demand, tariffs) and their prices have been stable for ~18 months (AR 2025-26). India processes 60-70% of the world\'s diamonds, mostly in Surat, so certification capacity sits close to the cutters.' },
    { exhibit: { type: 'table', title: 'Who IGI competes with', head: ['Competitor type', 'Examples', 'Where they win', 'Where IGI wins'], wide: [2, 3], rows: [
      ['The other global laboratory of repute', 'GIA (US, non-profit); named by IGI\'s CEO as the only other lab of repute (27-Jan-2026 call)', 'Natural diamonds, especially large stones and the US retail market', 'Lab-grown: IGI grades lab-grown stones on the full 4Cs; management says its main competitor stopped doing so and that business is moving to IGI'],
      ['Regional and in-house laboratories', '"10,000 other laboratories" (CEO); growers\' and retailers\' own grading', 'Price, convenience for small stones', 'Trust: a report from a known laboratory is what the buyer pays for'],
      ['Coloured-stone specialists', 'Swiss and US gemstone laboratories', 'High-value coloured stones', 'AGL (bought Feb-2026) gives IGI a US coloured-stone brand'],
    ], source: 'Q3 CY2025 earnings call (27-Jan-2026); Annual Report 2025-26; GAM' } },
    { callout: '**Our view:** IGI sells into a slowly growing pool but takes a large and rising share of its fastest part. The volume driver (lab-grown pieces, jewellery reports, smaller stones being certified) is structural; the price driver is not in IGI\'s favour, because its customers are under price pressure themselves.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat and the tailwind test', kicker: 'Competitive position', title: 'The moat is trust and in-factory scale; the test is whether lab-grown deflation reaches the fee',
  blocks: [
    { exhibit: { type: 'table', title: 'Moat scorecard', head: ['Source', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Brand and trust', '50 years; reports accepted across retail markets worldwide; ~50% of India certification (AR 2025-26)', 'Strong'],
      ['In-factory grading at growers', 'IGI staff inside lab-grown growers\' plants since 2021-22; the top 8-10 growers are 40-50% of revenue', 'Strong, but cuts both ways (customer concentration)'],
      ['Scale and cost', `${SA[2].reports} m reports in FY26; group EBITDA margin ~60%, India standalone ~70%`, 'Strong'],
      ['Switching costs', 'A grower can move to another lab, but its buyers (retailers) must accept the report: switching is a market decision, not a supplier decision', 'Medium'],
      ['Pricing power', 'Lab-grown fees cut ~25% in Apr-May 2024; no list-price rise since; price per report up only through mix and AGL', 'Weak-medium'],
    ], source: 'Company presentations and calls; Annual Report 2025-26; GAM' } },
    { exhibit: { type: 'table', title: 'Tailwind test: does cheaper lab-grown reach IGI\'s numbers?', head: ['Claim', 'Reaches the numbers?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['Falling stone prices raise the number of stones certified', 'Yes', `Lab-grown revenue ₹${n0(lgdQ[0])} cr in Q1FY25 → ₹${n0(lgdQ.at(-1))} cr in Q1FY27; reports +${C.q1fy27.reportsYoY}% in Q1FY27`],
      ['Jewellery adds a second report per stone', 'Yes, early', `Lab-grown jewellery +${C.q1fy27.growth.LGDJewellery}% in Q1FY27, still ~${n0(SQ.at(-1).lgdj / SQ.at(-1).rev * 100)}% of revenue`],
      ['The fee holds even as stone prices fall', 'So far', `Price per report ₹${n0(SQ[2].arp)} (Q3FY25) → ₹${n0(SQ.at(-1).arp)} (Q1FY27), helped by mix and AGL; no cut since 2024`],
      ['Large growers cannot squeeze the fee', 'Untested', 'Top 8-10 growers are 40-50% of revenue; the 2024 cut shows what happens when they ask'],
    ], source: 'Company presentations; Q1FY27 call; GAM' } },
    { callout: `**Our view:** we model reports growing faster than revenue per report, and no list-price rise in FY27-29E. Loose lab-grown revenue grows ${X.RB.growth.lgd[2]}-${X.RB.growth.lgd[0]}% a year in our build (lab-grown jewellery ${X.RB.growth.lgdj[2]}-${X.RB.growth.lgdj[0]}%), slower than the last eight quarters. A second fee cut of the 2024 size is the main thing that would break the earnings path; our bear case assumes it.` },
  ],
};

module.exports = { industry, moat };
