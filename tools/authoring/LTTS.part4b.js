// LTTS report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./LTTS.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, F5A, F5, SENS, rating, buyBelow, sellAbove, peFY27, usdGrowth, ebitM, EPS26ADJ, Q1, FY26, mv, AS, OI_PARTS } = X;
const own = SENS[4], streetCase = SENS[5], t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better business than two years ago, bought at a fair-to-cheap price; ${rating} at ${n1(price / eps[1])}x FY28E, by a whisker`,
  blocks: [
    { callout: `**What you are buying:** India's largest listed ER&D firm (US$${n0(FY26.usdRevM)} m continuing revenue), with a broad client list (no client above 10%), net cash, ~20% ROE and a ~48% payout, 73.5% owned by L&T. Margins have risen four quarters in a row to ${Q1.ebitPct}%. Growth has not come back yet: Q1FY27 USD revenue was +${Q1.usdYoyPct}% YoY, and the last annual guidance (FY26) was cut.` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(price / epsSep28)}x Sep-28E), for EPS growth of ~${n1(X.epsCagrFwd)}% a year to FY29E. The eight IT peers trade a median ${Math.abs(F5.pe).toFixed(1)}% below their five-year multiples; LTTS ${Math.abs(F5.own.move).toFixed(1)}% below its own. The rule gives ${peMult}x and {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}) agrees; the DCF (₹${n0(mv('dcf').value)}) says the price is about fair.` },
    { callout: `**Why we are a little more positive than the street:** brokers apply 20-21x to FY28E (₹${n0(streetCase.v)} at ${streetCase.m}x on our FY28E). We apply ${peMult}x to Sep-28E, six months further out, and start from LTTS's own history (${n1(F5A.med)}x), de-rated as much as the sector. The difference is mostly the year, not a bolder multiple: ${peMult}x Sep-28E is ~${n1(peMult * epsSep28 / eps[1])}x FY28E.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Tech returns to growth from Q2 (telecom deal, delayed programs) while Sustainability keeps growing double digit', 'Medium', 'Q2FY27 segment growth; QoQ CC growth above 2%'],
      ['Large-deal TCV back to US$150-200 m+ a quarter, with more US$50 m+ clients', 'Medium', 'Quarterly TCV; client buckets'],
      ['EBIT reaches mid-16% by Q4FY27 as promised', 'Medium-high', 'Quarterly EBIT; wage-hike timing'],
      ['Hedge losses fade faster (rupee stable, new hedges at higher rates)', 'Medium', 'FX line in other income'],
      ['A higher payout or buyback from ₹3,800 cr+ of cash', 'Low-medium', 'Board decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['European auto and Tier-1 R&D budgets cut further; US MedTech stays weak', 'Medium', 'USD growth ~4-5%; bear case {{scen.bear.tp|inr}}'],
      ['Deal slippage continues (as in Q1FY27) and programs end faster than new ones ramp', 'Medium', 'Revenue flat in USD; margin gains stall'],
      ['AI productivity pass-backs at renewals', 'Medium', 'Lower revenue per program; EBIT below 16%'],
      ['Another related-party or margin-dilutive acquisition', 'Low-medium', 'EPS and multiple; the SWC precedent'],
      ['Rupee strengthens sharply', 'Low', 'Revenue and margin down; hedge gains in other income would partly offset'],
      ['IT and ER&D de-rating continues', 'Medium', `At ${V.blend.methods[0].multiple.bear}x Sep-28E on our EPS the stock is worth ~₹${n0(Math.round(V.blend.methods[0].multiple.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The call is marginal:** the stock is a BUY on our numbers below ~₹${n0(buyBelow)} and a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026, right at the line.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share; each 1 pt of EBIT margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS (~${n1(ptPat / F.pat[1] * 100)}%).`,
      '**What would change our mind:** two or three quarters of 2%+ QoQ CC growth with Tech and Mobility both growing would support the BUY with conviction; another guidance-style miss, or a new related-party deal, would take us to HOLD whatever the arithmetic says.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD growth, Q1FY27 YoY', v: `+${Q1.usdYoyPct}%`, d: `CC +${Q1.ccYoyPct}%; FY26 +${FY26.usdGrowthPct}%` },
      { k: 'EBIT margin, Q1FY27', v: `${Q1.ebitPct.toFixed(1)}%`, d: 'aim: mid-16% by Q4FY27' },
      { k: 'Top five clients', v: `${Q1.top5Pct}%`, d: `top twenty ${Q1.top20Pct}%` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `rule ${peMult}x; median ${n1(F5A.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ER&D (engineering research and development) services', 'Outsourced product and plant engineering: design, embedded software, testing and validation, paid from clients\' R&D budgets.'],
      ['Software-defined vehicle (SDV)', 'A vehicle whose features are mainly controlled and updated by software rather than fixed hardware.'],
      ['Mobility / Sustainability / Tech', 'LTTS\'s three segments: transport (auto, trucks, aerospace, rail); plant engineering and industrial products; hi-tech, telecom, MedTech and software.'],
      ['SWC', 'Smart World & Communication: smart cities, telecom infrastructure and cyber security, bought from L&T in FY24 and sold in Sep-2026; shown as discontinued operations.'],
      ['Continuing vs reported EPS', 'Continuing EPS excludes SWC\'s profit; reported EPS includes it (and FY26 exceptional items).'],
      ['Lakshya 31', 'LTTS\'s five-year plan to FY31: 13-15% revenue CAGR and 16-17% EBIT margin (an aspiration, not guidance).'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['TCV / large deals', 'Total contract value of deals signed; LTTS reports large deals (US$10 m+) separately.'],
      ['Forward-deployed engineers', 'Engineers placed with a client to build and deploy AI applications on site.'],
      ['Cash-flow hedge reserve', 'Unrealised gains or losses on forward contracts that will reach the P&L when the hedged revenue is billed.'],
      ['Exceptional items', 'One-off charges shown separately: in FY26, the Labour Codes and restructuring.'],
      ['EBIT margin', 'Operating profit after depreciation and amortisation, before other income, as % of revenue. EBITDA (Screener basis) adds back D&A.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the IT peers\' trailing P/E from their own five-year median to the as-of date; applied to LTTS\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY21': 'COVID year: client R&D programs paused; revenue fell.',
  'sales@FY23': '+22%: ER&D boom across auto, plant engineering and hi-tech.',
  'sales@FY24': '+20%: includes SWC (bought from L&T, effective FY24) for the first time.',
  'sales@FY25': 'Restated without SWC (Rs1,028 cr of FY25 revenue): flat on Screener, ~+10% as reported at the time. Intelliswift from Jan-2025.',
  'sales@FY26': `+14.0%: USD +${FY26.usdGrowthPct}% (CC +${FY26.ccGrowthPct}%), Intelliswift for a full year, rupee weaker (89.2 vs ~84.7).`,
  'ebitdaMargin@FY26': 'EBIT 14.5% (15.4% FY25): Intelliswift integration and price support for select strategic clients.',
  'otherIncome@FY26': 'Rs200 cr = gross Rs221 cr less Rs72 cr exceptional items plus SWC\'s Rs51 cr discontinued profit (Screener netting).',
  'pat@FY26': 'Rs1,279 cr reported incl. SWC; Rs1,333 cr before exceptional items; Rs1,282 cr continuing before exceptional items.',
  'eps@FY25': 'Rs119.6: the low point of the window, 3% below FY24 (not a trough).',
  'otherIncome@Q1FY27': 'FX and hedge losses -Rs45.8 cr against treasury income Rs38.9 cr; company-basis net other income Rs14.7 cr.',
  'opm@Q1FY27': 'Company EBIT 15.7% (+50bp QoQ, +200bp YoY): fourth straight quarterly rise.',
  'sales@FY27E': `GAM: USD +${n1(usdGrowth[0])}% (Sustainability +11%, Mobility +4%, Tech -4.5%), rupee +7.0% (95.45 vs 89.21).`,
  'ebitdaMargin@FY27E': `GAM: EBIT ${n1(ebitM[0])}% plus D&A ~2.9% of revenue.`,
  'otherIncome@FY27E': `GAM: treasury yield on net cash incl. SWC proceeds, lease add-back, hedge losses -Rs${-OI_PARTS.fxHedge[0]} cr and other items Rs${OI_PARTS.misc[0]} cr.`,
  'pat@FY27E': `GAM: +${n1((F.pat[0] / 1332.9 - 1) * 100)}% on FY26 before exceptional items (continuing operations only).`,
  'otherIncome@FY28E': `GAM: hedge losses fall to Rs${-OI_PARTS.fxHedge[1]} cr; treasury income grows with cash.`,
};
module.exports = { risks, glossary, statementNotes };
