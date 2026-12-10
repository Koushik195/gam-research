// Mphasis report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./MPHASIS.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, F5A, F5, SENS, rating, buyBelow, sellAbove, peFY27, usdGrowth, ebitM, EPS26ADJ, Q1, FY26, mv, D, AS } = X;
const own = SENS[4], streetCase = SENS[5], t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a steady business at a fair price; ${rating} at ${n1(price / eps[1])}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** a US$1.8 bn IT-services firm that grew USD revenue ${FY26.usdGrowthPct}% in FY26 (Direct +${FY26.directCcPct}% CC) with record orders, a 15% EBIT margin held for years, ~18-20% ROE, net cash and a ~63% payout. Two-thirds of it is US banking and insurance, the top client is ${Q1.topClientPct}% of revenue, and its private-equity owner is selling down.` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(price / epsSep28)}x Sep-28E), for EPS growth of ~${n1(X.epsCagrFwd)}% a year to FY29E. The eight IT peers trade a median ${Math.abs(F5.pe).toFixed(1)}% below their five-year multiples; Mphasis ${Math.abs(F5.own.move).toFixed(1)}% below its own. The rule gives ${peMult}x and {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}) and DCF (₹${n0(mv('dcf').value)}) agree within 5%.` },
    { callout: `**Why we are less positive than the street:** brokers apply 20-25x FY28E (₹${n0(streetCase.v)} at 22x on our FY28E), close to Mphasis's pre-AI multiple. Applying its own, smaller de-rating (${pc1(F5.own.move)}) instead of the sector's gives ${own.m}x and ₹${n0(own.v)} (${pc1(own.up)}). We do not think a concentrated, high-single-digit grower whose owner is exiting deserves to be de-rated less than the sector; the price already pays for the growth we forecast.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['FY27 CC growth at the top of guidance (low double digit) with BFS and insurance both growing', 'Medium', 'Q2FY27 sequential growth (guided as the best in three years); insurance after the pause'],
      ['TCV back above US$500 m a quarter with more US$100 m+ deals', 'Medium', 'Quarterly TCV and the AI-led share; book-to-bill above 1.1x'],
      ['EBIT moves to the top of the 14.75-15.75% band as the rupee gain arrives after hedges roll off', 'Low-medium', 'Hedge losses in revenue; utilisation (no longer disclosed)'],
      ['Blackstone exits through a block absorbed calmly, or a buyer for the whole stake at a premium', 'Medium', 'Block terms; any open offer'],
      ['Price falls below ~₹' + n0(buyBelow), '–', 'Our buy level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      [`A top client (${Q1.topClientPct}%) cuts or consolidates vendors, as a large logistics client did in FY26`, 'Low-medium', 'A 20% cut at the top client is ~2.6% of revenue; bear case {{scen.bear.tp|inr}}'],
      ['AI deflation in maintenance, testing and process work runs ahead of new modernisation deals', 'Medium', 'USD growth ~5-6%; margin at the bottom of the band'],
      ['Working capital keeps stretching (DSO 95 days; year-one savings funded by Mphasis)', 'Medium', 'Cash conversion below 80%; payout or contract purchases squeezed'],
      ['Blackstone sells the last 30.5% into a weak market', 'Medium', 'Short-term price pressure; no effect on earnings'],
      ['Rupee strengthens sharply', 'Low', 'Revenue and margin down; hedge gains would offset for ~4 quarters'],
      ['IT de-rating continues', 'Medium', `At ${V.blend.methods[0].multiple.bear}x Sep-28E on our EPS the stock is worth ~₹${n0(Math.round(V.blend.methods[0].multiple.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}**; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} the stock is a HOLD on our numbers, and above ~₹${n0(sellAbove)} it would be a SELL.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share; each 1 pt of EBIT margin is ~₹${n0(ptPat)} cr of FY28E profit, ~₹${n1(ptPat / F.shares)} of EPS (~${n1(ptPat / F.pat[1] * 100)}%).`,
      '**What would change our mind on the multiple:** evidence that AI is net-positive for Mphasis (rising revenue per employee with stable pricing on renewals, and a rising share of fixed-price, platform-led revenue) across several quarters, together with lower client concentration.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD growth, FY26', v: `+${FY26.usdGrowthPct}%`, d: `Q1FY27 +${Q1.usdYoY}% YoY` },
      { k: 'EBIT margin, Q1FY27', v: `${Q1.ebitPct.toFixed(1)}%`, d: 'band 14.75-15.75%' },
      { k: 'Top ten clients', v: `${X.qq('Q1FY27').top10Pct}%`, d: `top client ${Q1.topClientPct}%` },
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
      ['Direct / DXC channel', 'Direct: clients Mphasis serves itself (98% of revenue). DXC: work that came through HP/DXC Technology, Mphasis\'s former owner\'s channel (now ~2%).'],
      ['TCV / book-to-bill', 'Total contract value of new deals signed in the period; book-to-bill is TCV divided by revenue in the same period.'],
      ['Pipeline', 'Deals under discussion that have not been signed; Mphasis reports its growth, not its size.'],
      ['Customer-contract purchase', 'Buying a client\'s contract from another vendor, with that vendor\'s staff; the price is booked as an intangible asset and amortised.'],
      ['Earn-out / contingent consideration', 'Part of a price paid later if targets are met; if tied to the sellers staying employed, it is booked as an expense (TAP).'],
      ['AI deflation / productivity pass-through', 'Giving clients part of the efficiency gain from AI or automation as lower prices, usually at renewal.'],
      ['Hedge results in revenue', 'Gains or losses on forward contracts that fix the rupee value of dollar revenue; Mphasis books them inside revenue when the hedged revenue is billed.'],
      ['DSO', 'Days sales outstanding: receivables (incl. unbilled) divided by daily revenue.'],
      ['EBIT margin', 'Operating profit after depreciation and amortisation, before other income, as % of revenue. EBITDA (Screener basis) adds back D&A.'],
      ['Labour Codes', 'Four Indian labour laws notified in Nov-2025 that changed gratuity and leave calculations; a one-time charge for most IT firms.'],
      ['Block sale / lock-up', 'A large sale of shares to institutions in one trade; a lock-up bars the seller from selling more for a set period.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the IT peers\' trailing P/E from their own five-year median to the as-of date; applied to Mphasis\'s own median (PLAYBOOK 7c).'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY22': '+23%: strong Direct growth; Blink UX acquired during the year.',
  'pat@FY22': '+17.6%; dividend payout 100% for the year on Screener, incl. a Rs27 special dividend.',
  'sales@FY24': '−3.8%: the only revenue decline in the window (USD revenue US$1,609 m).',
  'eps@FY24': 'Rs82.3 vs Rs86.9: the only EPS fall in the five-year valuation window (−5%), not a trough.',
  'sales@FY25': '+7.2%: USD +4.5% to US$1,681 m.',
  'sales@FY26': `+11.6%: USD +${FY26.usdGrowthPct}% to US$1,796 m (CC +${FY26.ccGrowthPct}%); rupee weaker; hedge losses Rs130.5 cr inside revenue.`,
  'otherIncome@FY26': 'Rs290 cr = Rs326 cr of other income (incl. Rs39 cr interest on tax refunds and Rs26 cr FX gains) less the Rs35.5 cr Labour Codes charge (exceptional, netted in by Screener).',
  'pat@FY26': '+9.5% reported; Rs1,889 cr before the Labour Codes charge (EPS Rs99.0 vs Rs97.6 on issued shares).',
  'cfo@FY26': 'Rs1,253 cr, 67% of profit: receivables up and year-one savings for large-deal clients funded by Mphasis.',
  'otherIncome@Q3FY26': 'Rs27 cr after the Rs35.5 cr Labour Codes charge netted in.',
  'sales@Q1FY27': `+17.5% YoY: USD +${Q1.usdYoY}% and a much weaker rupee (gross 94.8); hedge loss Rs83 cr inside revenue.`,
  'opm@Q1FY27': 'Company EBIT 14.8% (−60bp QoQ): TAP earn-out ~−35bp, lower utilisation and ramp-up costs.',
  'pat@Q1FY27': '−4% QoQ on the margin dip; +10.8% YoY.',
  'sales@FY27E': `GAM: USD +${n1(usdGrowth[0])}%, gross rupee +7.1% (95.45 vs 89.12), hedge losses Rs253 cr in revenue.`,
  'ebitdaMargin@FY27E': `GAM: EBIT ${n1(ebitM[0])}% plus D&A ~3.3% of revenue (incl. amortisation of bought contracts).`,
  'otherIncome@FY27E': 'GAM: treasury yield on net cash, an add-back for the yield on borrowed cash, small recurring items and the Q1 credit (~Rs19 cr).',
  'pat@FY27E': `GAM: +${n1((F.pat[0] / 1889.2 - 1) * 100)}% on FY26 before the one-off.`,
  'sales@FY28E': `GAM: USD +${n1(usdGrowth[1])}%; rupee +1.5%; hedge losses Rs60 cr.`,
};
module.exports = { risks, glossary, statementNotes };
