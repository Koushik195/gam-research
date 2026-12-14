// TATAELXSI report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./TATAELXSI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc1, price, eps, epsSep28, peMult, HB, HBRK, F5, OWN, PRE, SENSV, rating, buyBelow, sellAbove, usdGrowth, EPS26ADJ, Q1, FY26, JLR, AS, medTp, MULT, streetMult, streetAtOurs, mv } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good business in a bad patch, priced for no recovery; ${rating} on the house rule, with the regime-break flag up front`,
  blocks: [
    { callout: `**What you are buying:** the most profitable listed Indian ER&D firm (EBITDA ${Q1.ebitdaPct}% in Q1FY27 even at a low), with no debt, ₹${n0(X.tre26)} cr of cash and deposits (~${Math.round(X.tre26 / X.mcap * 100)}% of market value), ~60-75% payouts and ~${n1(F.roe[1])}% ROE in our forecasts. Revenue has not grown for two years (FY26 −5.5% in constant currency), ${JLR.fy26SharePct}% of it comes from JLR, and the recovery so far is slow (+${Q1.ccYoyPct}% YoY CC in Q1FY27).` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E) for ~${n1(X.epsCagrFwd)}% a year EPS growth to FY29E. That is where the stock traded before the 2021 boom (${n1(PRE.med)}x forward median in FY17-21). Its trailing P/E is ${Math.abs(OWN.move).toFixed(1)}% below its own five-year median; the IT sector's is ${Math.abs(F5.pe).toFixed(1)}% below. The rule gives ${peMult}x, i.e. it assumes the extra de-rating is not permanent.` },
    { callout: `**Where we differ from the street:** not on earnings (ours are ~5-7% lower) but on the multiple. The street applies ${streetMult}x FY28E (₹${n0(streetAtOurs)} on our EPS; median target ₹${n0(medTp)}), roughly where the stock trades. Our rule uses its own five-year history, most of which is the 2021-25 boom; on the post-break window alone (since Apr-2025, ${n1(HBRK.med)}x × its own factor) the target would be ₹${n0(SENSV[2].v)}, still a ${X.ratingFor(SENSV[2].up)}. If you believe the 2021-24 multiples were a bubble that will not return, the street's ~₹3,000-3,350 is the better anchor and the stock is only a HOLD; that is the main risk to our call.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back above 23% EBITDA by Q4FY27 as the one-offs and onsite costs fade', 'Medium', 'Q2-Q3FY27 margins through the wage hike'],
      ['Healthcare stops shrinking (the delayed deals start)', 'Medium', 'Healthcare CC growth turning positive QoQ'],
      ['Transportation back to ~2% QoQ growth with JLR stable and US/Asian OEM deals ramping', 'Medium', 'Transportation CC growth; JLR spend vs the ₹1,200 cr approval'],
      ['Utilisation to ~80% without bulk hiring', 'Medium-high', 'Utilisation and headcount'],
      ['A buyback or higher payout from the ~₹2,200 cr deposits', 'Low', 'Board announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['JLR cuts engineering spend (tariffs, its own recovery, another incident)', 'Medium', `~22% of revenue; bear case {{scen.bear.tp|inr}} on the rule, ₹${n0(Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10)} at today's multiple`],
      ['AI shrinks the hours clients buy, or rivals price aggressively', 'Medium', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS`],
      ['The multiple never recovers: the market keeps the pre-2021 ~19-21x', 'Medium-high', `At the street's ${streetMult}x FY28E the stock is worth ~₹${n0(streetAtOurs)}; our target would be ${Math.round((1 - streetAtOurs / X.V.tp) * 100)}% too high`],
      ['Rupee strengthens', 'Low', '~82% of revenue billed abroad; revenue and margin fall'],
      ['Healthcare keeps shrinking; media clients cut again after their mergers', 'Medium', 'FY27E USD growth below our +' + n1(usdGrowth[0]) + '%'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${n0(price)} on 30-Sep-2026.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x comes from a ${n1(HB.med)}x five-year median that is mostly boom-era; the post-break row (${SENSV[2].m}x, ₹${n0(SENSV[2].v)}) is the number we would hold the call to if the regime break is judged permanent.`,
      '**What would change our mind:** another quarter of falling margins with flat revenue, or a JLR budget cut, would mean the earnings base itself is lower; we would revisit the forecasts before the multiple.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.ccYoyPct}% YoY CC`, d: `FY26 ${FY26.ccGrowthPct}% CC` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaPct}%`, d: '29.5% in FY24' },
      { k: 'JLR share of revenue', v: `${JLR.fy26SharePct}%`, d: `top 5 clients ${Q1.top5Pct}%` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; post-break ${SENSV[2].m}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ER&D (engineering research and development) services', 'Outsourced product engineering: design, embedded software, testing and validation, paid from clients\' R&D budgets.'],
      ['SDS / SIS', 'Tata Elxsi\'s two reported segments: Software Development & Services (almost all revenue) and System Integration & Support (resale and installation of systems).'],
      ['Embedded software', 'Software that runs inside a product (a car\'s controllers, a set-top box, a medical device) rather than on a general computer.'],
      ['Software-defined vehicle (SDV)', 'A vehicle whose features are mainly controlled and updated by software.'],
      ['OEM / Tier-1', 'Original equipment manufacturer (the carmaker) / a direct supplier of systems to carmakers.'],
      ['Consolidation deal', 'A client cuts its number of vendors and gives the remaining one more work; usually needs transition spending at the start.'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['Utilisation', 'The share of engineers\' available time that is billed to clients.'],
      ['Fixed price / time and material (T&M)', 'Contracts paid for an outcome at a set price / paid by the hour.'],
      ['EU MDR', 'The EU Medical Device Regulation; compliance programs for it were a large source of healthcare work until FY25.'],
      ['Exceptional item', 'A one-off charge shown separately: here, the ₹95.69 cr Labour Codes provision in Q3FY26.'],
      ['EBITDA / EBIT margin', 'Operating profit before / after depreciation, as % of revenue.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in the multiple the market pays, so that an older history may not describe the future; flagged here because the five-year window starts inside the 2021 re-rating.'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'dep@FY20': 'Depreciation +72%: leases came on the balance sheet (Ind AS 116 from FY20).',
  'ebitdaMargin@FY20': '21.4% (−4.6 pts): revenue flat (+0.8%) on a higher cost base.',
  'sales@FY22': '+35%: the boom year: carmakers\' EV and software programs, media streaming, healthcare compliance work.',
  'ebitdaMargin@FY22': '31.0%: high utilisation and a weaker rupee; the peak.',
  'pat@FY22': '+49%: revenue +35% at a 31% EBITDA margin.',
  'sales@FY23': '+27%: the boom continues; FY23 is also the peak of receivable days (113).',
  'sales@FY25': '+5.0% (CC +3.1%): JLR and other carmakers paused programs in Q4; media and healthcare shrank.',
  'ebitdaMargin@FY25': '26.1% (−3.4 pts): revenue fell in Q4 while staff were kept.',
  'sales@FY26': `+0.8% (CC −5.5%): JLR cyber attack (Sep-2025), media client cuts, healthcare run-off; rupee weaker.`,
  'ebitdaMargin@FY26': `22.6%: utilisation below 70% early in the year, two wage rounds; recovered to 24.6% in Q4.`,
  'pat@FY26': `Rs628 cr reported; Rs${n0(FY26.patPreExcCr)} cr before the Rs95.7 cr Labour Codes charge.`,
  'otherIncome@FY26': 'Rs88 cr = other income Rs184 cr less the Rs95.7 cr exceptional charge (Screener netting).',
  'otherIncome@Q3FY26': 'Includes the Rs95.7 cr Labour Codes charge (other income Rs46 cr before it).',
  'sales@Q4FY25': '−5.3% QoQ CC: pauses at the top client (JLR) and other carmakers.',
  'sales@Q1FY27': `+14.5% YoY in rupees (+${Q1.ccYoyPct}% CC): media consolidation deals ramp; rupee weaker.`,
  'sales@FY27E': `GAM: USD +${n1(usdGrowth[0])}% (Transportation +1.5%, Media +8%, Healthcare −8%), rupee +7.6% (95.35 vs 88.62).`,
  'ebitdaMargin@FY27E': 'GAM: Q1 21.2%; one-offs fade from Q2, offset by the wage hike; ~23% by Q4.',
  'pat@FY27E': `GAM: +${n1((F.pat[0] / FY26.patPreExcCr - 1) * 100)}% on FY26 before the one-off.`,
  'otherIncome@FY27E': 'GAM: 5.8% on opening net cash (Rs120 cr) + lease add-back Rs9 cr + FX Rs8 cr + incentives Rs20 cr + other Rs8 cr.',
};
module.exports = { risks, glossary, statementNotes };
