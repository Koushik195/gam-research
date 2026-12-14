// CYIENT report, part 4b: honest summary and risks, glossary, statement notes.
const X = require('./CYIENT.ctx');
const { F, n0, n1, pc1, price, eps, epsSep28, HB, rating, buyBelow, sellAbove, SENSV, SEMIS_ROWS, Q1, FY26, DET, R, SEG, AS, streetSvc, streetAtOurs, medTp, mcap, SH } = X;
const b = R.base, svcMkt = (price - b.dlm - b.semis) / b.svcEps, pt = SEG[1].det.rev * 0.01 * (1 - AS.taxRate[1] / 100) / SH;
const ruleText = 'House rule: BUY at +15% or more to the 12-month target, HOLD between −5% and +15%, SELL below −5%.';

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an engineering-services business that has disappointed for two years, priced as if it will not recover; ${rating} on the house rule, with two flags`,
  blocks: [
    { callout: `**What you are buying:** ~US$700 mn of engineering services (aerospace, rail, networks, energy, mining) with sticky client relationships and good cash conversion, a 52% stake in a listed electronics maker worth ~₹${n0(b.dlmCr / 0.8)} cr at market, and an early-stage chip business. Net cash has turned to net debt (~₹${n0(-F.treasury[0])} cr at Mar-27E, after all borrowings and leases) after the buyback and the Kinetic and TAO deals.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / eps[1])}x our FY28E EPS and ${n1(price / epsSep28)}x Sep-28E. Take out the DLM stake (less 20%) and the market pays ~${n1(svcMkt)}x for services, near the bottom of Cyient's own range (FY23 median ${n1(X.byFy.find(r => r[0] === 'FY23')[1])}x, FY21 ${n1(X.byFy.find(r => r[0] === 'FY21')[1])}x). Our ${b.mult}x is the rule's answer; the street's ${streetSvc}x gives ₹${n0(streetAtOurs)}.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['DET revenue grows in dollars again (Strategic Units stop shrinking)', 'Medium', 'Quarterly DET US$ revenue above US$165 mn organic'],
      ['DET EBIT reaches 14-15% (the H1FY28 target)', 'Medium', 'Q2-Q4FY27 DET EBIT through the wage hike'],
      ['TAO integrates and earns its earn-outs', 'Medium', 'TAO revenue (management US$40-50 mn in FY27) and margin'],
      ['Semiconductors reach EBITDA breakeven with Kinetic', 'Low-medium', 'Quarterly semiconductor EBITDA (−₹17.6 cr in Q1FY27)'],
      ['Debt paid down from cash flow', 'Medium-high', 'Gross debt vs ~₹2,100 cr after TAO; DET FCF ~₹700 cr a year'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another guidance miss: DET stays flat, margins stall near FY26 levels', 'Medium-high', `Bear case {{scen.bear.tp|inr}}; each 1 pt of DET EBITDA margin is ~₹${n1(pt)} of FY28E EPS`],
      ['Cyient DLM\'s share price falls (it trades at ~88x trailing earnings)', 'Medium', `The stake is ₹${n0(b.dlm)} of our ₹${n0(b.total)} SOTP; a 50% fall in DLM costs ~₹${n0(b.dlm / 2)} a share`],
      ['Acquisition risk: TAO or Kinetic underperform, goodwill impairments, more deals', 'Medium', 'Goodwill was ₹2,455 cr in Jun-2026 (~43% of Mar-26 net worth), before TAO'],
      ['The largest client (15% of revenue) or aerospace slows (West Asia war, flying hours)', 'Medium', 'Transportation & Mobility is the only growing unit'],
      ['AI automates drafting, design and documentation work', 'Medium', 'Price pressure on renewals; fewer billable hours'],
      ['Chip losses persist beyond FY28', 'Medium', 'Our base gives the unit only −₹' + n1(Math.abs(b.semis)) + '/share; losses would hit EPS, not the stake value'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: the services multiple.** Each 1x is ~₹${n0(b.svcEps)} a share. The rule's ${b.mult}x comes from a ${n1(HB.med)}x five-year median that includes the FY24-25 peak; the last six months alone would give ${SENSV[4].m}x (₹${n0(SENSV[4].v)}, HOLD); the street's median target is ₹${n0(medTp)}.`,
      `**What would change our mind:** a weak Q2-Q3FY27 (DET falling in dollars again, EBIT below 13%) would cut the earnings base; we would revisit forecasts before the multiple.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'DET growth, Q1FY27', v: `${pc1(Q1.det.ccYoyPct)} YoY cc`, d: `FY26 ${pc1(DET.fy26.ccGrowthPct)} cc` },
      { k: 'DET EBIT margin, Q1FY27', v: `${Q1.det.ebitPct}%`, d: 'target 15% exit, H1FY28' },
      { k: 'Cyient DLM stake (less 20%)', v: `₹${n0(b.dlm)}/share`, d: `${Math.round(b.dlm / price * 100)}% of the price` },
      { k: 'Services multiple', v: `${b.mult}x`, d: `market ~${n1(svcMkt)}x; street ${streetSvc}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['DET', 'Digital, Engineering & Technology: Cyient\'s engineering-services segment.'],
      ['DLM', 'Design-led manufacturing: electronics manufacturing (circuit boards, cables, box builds) by Cyient DLM, 52%-owned and listed.'],
      ['ER&D', 'Engineering research and development services: outsourced product and plant engineering paid from clients\' R&D and capex budgets.'],
      ['ASIC', 'Application-specific integrated circuit: a chip designed for one client\'s product.'],
      ['SOTP', 'Sum of the parts: valuing each business separately and adding them up.'],
      ['Constant currency (cc)', 'Growth with exchange rates held at the previous period\'s levels.'],
      ['Sep-28E EPS', 'Half of FY28E plus half of FY29E: the earnings the market will look at in September 2027.'],
      ['Holding-company discount', 'The 20% we take off a listed stake\'s market value because Cyient\'s shareholders cannot sell it directly and may pay tax if it is sold.'],
      ['Earn-out', 'Part of an acquisition price paid later only if the business hits agreed targets (TAO: up to US$88 mn over two years).'],
      ['Normalised', 'Before one-off items (deal costs, Labour Codes true-up, impairments), as the company reports it.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY20': '−4%: demand slowdown, then Covid in March 2020.',
  'sales@FY23': '+33%: Citec, Celfinet and Grit acquisitions plus DLM growth.',
  'ebitdaMargin@FY24': '18.2%: the peak; DET demand and DLM volumes both high.',
  'pat@FY25': 'Lower: DET revenue fell ~3% cc and margins slipped after three guidance cuts.',
  'pat@FY26': '₹428 cr after ₹106 cr of one-offs (failed deal ₹71 cr, Labour Codes ₹42 cr, tooling impairment ₹28 cr, less a ₹21 cr insurance gain).',
  'eps@FY26': 'Pro forma on 10.47 cr post-buyback shares (₹40.87); reported ₹38.51 (₹38.78 basic in the AR); ₹48.41 before one-offs.',
  'otherIncome@FY26': 'After ₹93 cr of net exceptional charges (Screener shows them here); ₹177 cr before them, incl. ₹60 cr of net FX gains.',
  'capex@FY27E': 'Includes ₹1,620 cr of acquisitions (Kinetic, TAO upfront, net of EAAA\'s investment).',
  'capex@FY28E': 'Includes the first TAO earn-out (~₹425 cr).',
  'dps@FY27E': 'Includes the ₹720 cr buyback (₹69 a share) plus ~₹20 of dividends.',
};

module.exports = { risks, glossary, statementNotes };
