// Persistent report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./PERSISTENT.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, F5A, F5, SENS, NAG, rating, buyBelow, sellAbove, peFY27, usdGrowth, ebitM, EPS26ADJ, Q1, FY26, mv } = X;
const own = SENS[3], streetCase = SENS[4];
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb business at a full price; ${rating} at ${n1(price / eps[1])}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** the fastest-growing sizeable IT firm in India (USD +${FY26.usdGrowthPct}% in FY26, 25 straight quarters of growth, record bookings), with a ~16% EBIT margin, ~27% ROE, net cash and a founder-chairman with ~30%. Plus, from late 2026 or early 2027, a EUR1.27 bn German acquisition funded with debt and possibly new equity.` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(price / epsSep28)}x Sep-28E), for EPS growth of ~${n1(X.epsCagrFwd)}% a year to FY29E. The eight IT peers trade a median ${Math.abs(F5.pe).toFixed(1)}% below their five-year multiples; Persistent only ${Math.abs(F5.own.move).toFixed(1)}% below its own. The rule gives ${peMult}x and {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}) and DCF (₹${n0(mv('dcf').value)}) agree.` },
    { callout: `**What the market's smaller de-rating implies:** investors see Persistent as more AI-resilient than the sector. Grant that fully and apply its own move (${pc1(F5.own.move)}) to its own median: ${own.m}x and ₹${n0(own.v)} (${pc1(own.up)}), roughly today's price. Only the street's 32-37x (₹${n0(streetCase.v)} at 34.5x our FY28E) gives meaningful upside, and that needs the pre-AI premium back while the company takes on Nagarro.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth stays at 17-19% in USD into FY28 with more US$100 m+ deals', 'Medium', 'Quarterly TCV ex the June deal; ACV growth'],
      ['EBIT moves to the top of the 16-17% band despite the wage hike', 'Low-medium', 'Q2-Q3FY27 margins; utilisation back to 88%'],
      ['Nagarro closes cheaply (low equity issuance) and integrates with early cross-selling wins', 'Medium', 'Final take-up, financing mix, synergy plan'],
      ['The sector re-rates as AI fears fade', 'Low-medium', 'Peer multiples; our factor would shrink'],
      ['Price falls below ~₹' + n0(buyBelow), '–', 'Our buy level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['AI deflation reaches Hi-Tech engineering budgets; the top client (9.3%) slows after the ramp', 'Medium', 'USD growth ~10-11%; bear case {{scen.bear.tp|inr}}'],
      ['Nagarro: overpayment, integration problems, larger equity issue', 'Medium', `EPS ${pc1(NAG[0].accretion)} to ${pc1(NAG[1].accretion)} on our inputs; group EBIT ~${n1(NAG[1].ebitG)}%; ~${n1(NAG[1].lev)}x net debt / EBITDA`],
      ['Client concentration: top 5 at 33% and rising', 'Low-medium', 'A 20% cut at the top client costs ~2% of revenue'],
      ['Cash conversion stays weak (OCF/PAT 76% TTM)', 'Medium', 'Working capital absorbs cash needed for Nagarro debt service'],
      ['Rupee strengthens', 'Low-medium', 'Revenue and margin down; Q1FY27 showed FX losses hit fast'],
      ['IT de-rating continues', 'Medium', `At ${V.blend.methods[0].multiple.bear}x Sep-28E on our EPS the stock is worth ~₹${n0(Math.round(V.blend.methods[0].multiple.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}**; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} the stock would be a HOLD on our numbers, and above ~₹${n0(sellAbove)} it stays a SELL.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share; each 1 pt of EBIT margin is ~₹${n0(F.sales[1] * 0.01 * 0.77)} cr of FY28E profit, ~₹${n1(F.sales[1] * 0.01 * 0.77 / F.shares)} of EPS (~${n1(F.sales[1] * 0.01 * 0.77 / F.pat[1] * 100)}%).`,
      '**What would change our mind on the multiple:** evidence that AI is net-positive for engineering revenue (rising revenue per employee with stable pricing on renewals) across several quarters, not one large deal.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD growth, FY26', v: `+${FY26.usdGrowthPct}%`, d: `Q1FY27 +${Q1.usdYoY}% YoY` },
      { k: 'EBIT margin, Q1FY27', v: `${Q1.ebitPct.toFixed(1)}%`, d: 'aspiration 16-17%' },
      { k: 'TCV, Q1FY27', v: 'US$1.15 bn', d: 'record; incl. US$650 m+ deal' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `rule ${peMult}x; median ${n1(F5A.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels: growth in volume and price, before currency moves.'],
      ['TCV / ACV', 'Total contract value (all years of a contract signed in the period) and annual contract value (the first-year value).'],
      ['Book-to-bill', 'TCV divided by revenue in the same period.'],
      ['Outsourced product development / digital engineering', 'Building and maintaining software products and platforms for software companies and other enterprises.'],
      ['AI deflation / productivity pass-through', 'Giving clients part of the efficiency gain from AI or automation as lower prices, usually at renewal.'],
      ['Utilisation', 'Share of available staff time that is billed to clients; Persistent reports it including trainees.'],
      ['EBIT margin', 'Operating profit after depreciation and amortisation, before other income and FX, as % of revenue. EBITDA (Screener basis) adds back D&A.'],
      ['Earn-out', 'Part of an acquisition price paid later if the business hits targets; reversing it books a gain when targets are missed.'],
      ['Cash-flow hedge / hedge reserve', 'Forward contracts that fix the rupee value of future dollar revenue. Gains or losses wait in an equity reserve and, for Persistent, move into revenue when billed.'],
      ['Labour Codes', 'Four Indian labour laws notified in Nov-2025 that changed gratuity and leave calculations; a one-time charge for most IT firms.'],
      ['Nagarro offer', 'Persistent\'s voluntary public takeover offer (Jun-2026) for Nagarro SE at EUR81 a share; minimum acceptance 50% + 1 share.'],
      ['Pro-forma / cash EPS', 'Earnings as if an acquisition had happened; cash EPS adds back amortisation of acquired intangibles.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the IT peers\' trailing P/E from their own five-year median to the as-of date; applied to Persistent\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY21': '+17%: USD +13%; first full year under CEO Sandeep Kalra.',
  'sales@FY22': '+36%: USD +35%; large deals plus acquisitions (Capiot, SCI, Data Glove).',
  'sales@FY23': '+46%: USD +35%; MediaAgility, Starfish, Arrka; rupee 80.6 vs 74.6.',
  'eps@FY23': 'Post-split basis (Rs5 face value; 2-for-1 split in Mar-2024).',
  'otherIncome@FY23': 'Rs41 cr: cash had been spent on acquisitions; Rs10 cr exceptional loss netted in.',
  'sales@FY24': '+18%: USD +14.5%.',
  'sales@FY25': '+22%: USD +18.8%; HLS +54% on large deals.',
  'sales@FY26': '+23.5%: USD +17.4%, CC +17.5%; rupee 89.2 vs 84.7.',
  'ebitdaMargin@FY26': '+180bp to 19.0% (Screener, before the Labour Codes charge): utilisation ~88% and operating leverage.',
  'otherIncome@FY26': 'Rs91 cr = Rs180 cr of other income (incl. Rs39 cr FX gain, Rs14 cr earn-out reversal) less the Rs89 cr Labour Codes charge (exceptional, netted in by Screener).',
  'pat@FY26': '+33% reported; Rs1,928 cr before the Labour Codes charge (EPS Rs122.2 vs Rs118.2).',
  'otherIncome@Q3FY26': 'Negative: Rs89 cr Labour Codes charge netted in.',
  'ebitda@Q1FY27': 'Rs697 cr after a Rs105 cr FX loss that Screener puts in expenses; company EBITDA Rs802 cr (18.6%).',
  'opm@Q1FY27': 'Company EBIT 16.0%: utilisation −60bp, AI tools −20bp, currency +30bp, provisions +20bp.',
  'pat@Q1FY27': '−8.7% QoQ on the FX loss; +13.7% YoY.',
  'sales@FY27E': 'GAM: USD +16.6% organic (Nagarro excluded) and rupee +7.1% (95.5 vs 89.2).',
  'ebitdaMargin@FY27E': 'GAM: EBIT 16.0% plus D&A 2.65% of revenue; wage hike in Q2.',
  'otherIncome@FY27E': 'GAM: includes the Q1 FX loss (−Rs105 cr) and Q1 one-off credits (+Rs29 cr).',
  'pat@FY27E': 'GAM: +18% on FY26 before the one-off.',
  'sales@FY28E': 'GAM: USD +15.1%; rupee +1.5%.',
  'otherIncome@FY28E': 'GAM: treasury income on a growing (organic) cash pile; no FX assumed.',
};
module.exports = { risks, glossary, statementNotes };
