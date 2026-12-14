// ZENSARTECH report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./ZENSARTECH.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc1, price, eps, epsSep28, peMult, HB, SENSV, rating, buyBelow, sellAbove, usdGrowth, fxGrowth, UB, Q1, FY26, FY25, EX, MD, AS, medTp, streetMult, streetAtOurs, OWN, OI_BUILD, mcap } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28;
const cashPs = FY26.treasuryCr / X.C.profile.sharesIssuedCr;
const bearAtMkt = Math.round(pmkt * X.SC.bear.blend.methods.find(m => m.key === 'pe').metric / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a slow-growing company priced as if it will shrink; a marginal ${rating} that rests on the cash and the multiple, not on growth`,
  blocks: [
    { callout: `**What you are buying:** a $${n0(FY26.usdRevM)}m IT-services firm with a steady ~15-16% EBITDA margin, no debt and ₹${n0(FY26.treasuryCr)} cr of cash and investments (~₹${n0(cashPs)} a share, ~${Math.round(FY26.treasuryCr / mcap * 100)}% of market value), run by a management that has kept its margin promises. Its growth record is among the weakest of the mid-cap peers (USD +2.1% a year FY23-26), and the $${MD.tcvUsdM}m deal of Feb-2026 is the only large win so far.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E); about ${n1((price - cashPs) / (epsSep28 - ((OI_BUILD[1].tre + OI_BUILD[2].tre) / 2) * t / F.shares))}x for the business once the cash and its income are taken out. Its multiple has fallen ${Math.abs(OWN.move).toFixed(0)}% against its own five-year median, more than the IT sector's ${Math.abs(X.F5.pe).toFixed(0)}%.` },
    { callout: `**Where we differ from the street:** not on earnings (ours are 1-9% below the three brokers we read and ~10% below the Bloomberg consensus for FY28E) but slightly on the multiple. The brokers that disclose one use ${streetMult}x FY28E as the median (₹${n0(streetAtOurs)} on our EPS; median target ₹${n0(medTp)}, mostly set when the stock was above ₹500). Our rule gives ${peMult}x. Both sit above today's ${n1(price / eps[1])}x FY28E.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The mega deal reaches full run-rate (~$9-10m a quarter) and margins return to ~15.5% by Q4FY27', 'Medium-high', 'BFS revenue and the EBITDA margin in Q2-Q4FY27'],
      ['Order book back above $180m a quarter without another one-off deal', 'Medium', 'Quarterly order book (Q1FY27: $149m)'],
      ['TMT stops shrinking (the top client\'s in-sourcing ends)', 'Low-medium', 'TMT CC growth turning positive QoQ'],
      ['A sensible use of the cash: an acquisition that adds growth at a fair price, or a buyback', 'Low-medium', 'Board announcements; management targets acquisitions of $150-200m+ revenue (2-3 under evaluation, Q1FY27 call)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['AI tools shrink application services (28% of Q1FY27 revenue) and testing work faster than new AI work replaces it', 'Medium-high', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS (~₹${n0(ptPat / F.shares * peMult)} a share); the target has only ~₹${n0(X.V.tp - price * 1.15)} of headroom over the BUY line`],
      ['Tier-1 firms keep winning Zensar-size deals; bookings stay near $150m a quarter', 'Medium', 'FY28E growth below our +' + n1(usdGrowth[1]) + '%'],
      ['The mega deal runs at a lower margin than we assume, or is cut back', 'Medium', `Bear case {{scen.bear.tp|inr}} on the rule; ₹${n0(bearAtMkt)} at today's multiple`],
      ['The multiple never recovers: the market keeps paying ~11x', 'Medium-high', `At ${streetMult}x the street's median, ~₹${n0(streetAtOurs)}; at today's ${n1(pmkt)}x the stock only earns its EPS growth plus dividends`],
      ['A large, expensive acquisition: management wants one of $150-200m+ revenue (2-3 assets under evaluation)', 'Medium', 'At 1.5-2x revenue that is ~₹2,100-3,800 cr: most or all of the cash that supports the valuation, plus integration risk'],
      ['Rupee strengthens', 'Low', 'Almost all revenue is billed abroad (US 66%, Europe 22%, South Africa 12%); we assume ₹95.4 → ₹98.3 per dollar'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}; it closed at ₹${price} on 30-Sep-2026, just inside the BUY band.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share. The rule's ${peMult}x comes from a ${n1(HB.med)}x five-year median; the post-reset row (${SENSV[2].m}x, ₹${n0(SENSV[2].v)}) agrees, but Zensar's own de-rating (${SENSV[5].m}x) would give a SELL.`,
      '**What would change our mind:** another quarter of falling bookings with the margin below 14.5%, or clear AI-led price cuts at renewal, would mean the earnings base itself is lower; we would cut forecasts first.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USD revenue growth, Q1FY27', v: `${Q1.usdYoyPct}% YoY`, d: `FY26 +${FY26.usdGrowthPct}%; CC ${Q1.ccYoyPct}% YoY` },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaPct}%`, d: `FY26 ${FY26.ebitdaPct}%` },
      { k: 'Cash and investments', v: `₹${n0(FY26.treasuryCr)} cr`, d: `~₹${n0(cashPs)} a share; no debt` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; own median ${n1(HB.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'Company; GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['BFS / MCS / TMT / HLS', 'Zensar\'s four verticals: Banking & Financial Services; Manufacturing & Consumer Services; Technology, Media & Telecom; Healthcare & Life Sciences.'],
      ['RPG group', 'The Goenka-family business group (CEAT, KEC International and others) that owns 49% of Zensar.'],
      ['Constant currency (CC) growth', 'Revenue growth with exchange rates held at last year\'s levels.'],
      ['TCV / order book', 'Total contract value of deals signed in a period; the order book is what the company reports as new bookings each quarter.'],
      ['Mega deal', `The $${MD.tcvUsdM}m, ${MD.years}-year AI-led deal with a large financial company announced on 12-Feb-2026.`],
      ['Utilisation', 'The share of staff time billed to clients.'],
      ['Subcontracting', 'Work done by outside contractors rather than employees; costlier, so cutting it lifts margins.'],
      ['Vendor consolidation', 'A client cuts its number of IT suppliers; the survivors gain, the rest lose work.'],
      ['AI deflation', 'Clients paying less for the same output because AI tools make the work faster.'],
      ['Treasury', 'Cash, bank deposits and investments (mainly debt funds), less lease liabilities in our forecasts.'],
      ['Labour Codes charge', `A one-off ₹${EX.labourCodesCr} cr (FY26) increase in gratuity and leave provisions under India's new labour codes.`],
      ['EBITDA / EBIT margin', 'Operating profit before / after depreciation, as % of revenue.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median (PLAYBOOK 7c).'],
      ['Regime break', 'A lasting change in a company\'s earnings or multiple, so that older history may not describe the future; flagged here for the FY24 earnings reset.'],
      ['DCF / cost of equity', 'Discounted cash-flow valuation; the cost of equity (12.5% here) is the return investors require.'],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY19': '+27.6%: a step up in scale, partly from acquisitions; the EBITDA margin stayed ~12%.',
  'dep@FY20': '+79%: leases came on the balance sheet (Ind AS 116 from FY20).',
  'pat@FY19': '+30%: revenue +27.6% at a steady margin; other income up.',
  'sales@FY21': '−9.6%: the COVID year.',
  'sales@FY22': '+12.2%: recovery after the COVID year.',
  'ebitdaMargin@FY22': '15.5% (−2.6 pts): wage inflation and high attrition as the industry competed for staff.',
  'sales@FY23': '+14.2% in rupees: USD revenue +6.1% ($569m → $604m); the rest was a weaker rupee.',
  'sales@Q3FY25': '+10% YoY: growth resumed in FY25 (USD +5.4% for the year) and the rupee weakened.',
  'sales@Q4FY25': '+10% YoY: FY25 growth (USD +5.4%) plus a weaker rupee.',
  'ebitdaMargin@FY21': '18.1%: costs fell faster than revenue; not sustained.',
  'pat@FY22': 'Restated to profit attributable to shareholders (Screener\'s Net Profit included minorities until FY22).',
  'ebitdaMargin@FY23': '11.4%: wage inflation, high attrition and costly subcontractors; the low point before the reset.',
  'pat@FY23': '−21%: margin fell to 11.4%.',
  'ebitdaMargin@FY24': '17.8%: the reset under the new CEO (from Jan-2023): subcontractors and low-margin work cut, utilisation up.',
  'pat@FY24': '+103%: margin back to 17.8% and D&A ₹49 cr lower; USD revenue −2.0%.',
  'otherIncome@FY25': 'Includes an FX loss of Rs36 cr (FY26: a gain of Rs27 cr).',
  'sales@FY26': `+7.7% in rupees: USD +${FY26.usdGrowthPct}% (CC +${FY26.ccGrowthPct}%), rupee weaker.`,
  'otherIncome@FY26': `Rs209 cr = other income Rs${FY26.otherIncomeParts.total} cr (incl. FX gain Rs${FY26.otherIncomeParts.fx} cr) less the Rs${EX.labourCodesCr} cr Labour Codes charge (Screener netting).`,
  'pat@FY26': `Rs${n0(FY26.patCr)} cr reported; ~Rs${n0(FY26.patCr + EX.afterTaxCr)} cr before the Labour Codes charge.`,
  'sales@Q1FY27': `+4.0% QoQ in rupees, +${Q1.ccQoqPct}% CC: about half a quarter of the mega deal; rupee weaker (₹${Q1.inrPerUsdAvg}).`,
  'pat@Q1FY27': '−13% QoQ: EBITDA margin down to 14.6% (deal start-up, travel and visa costs) and lower other income.',
  'sales@FY27E': `GAM: USD +${n1(usdGrowth[0])}% (BFS +16.2% on the mega deal, TMT −20.8%), rupee +${n1(fxGrowth[0])}% (₹${UB.inrPerUsd[0]} vs ₹${UB.inrPerUsdFy26}).`,
  'ebitdaMargin@FY27E': `GAM: ${AS.ebitdaMargin[0]}%: Q1 14.6%; deal start-up costs fade, recovering to ~15.4% by Q4.`,
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / FY26.patCr - 1) * 100)} on FY26 reported; D&A up as the deal software is amortised.`,
  'otherIncome@FY27E': `GAM: treasury income Rs${n0(OI_BUILD[0].tre)} cr (${AS.treasuryYield[0]}% on Rs${n0(OI_BUILD[0].open)} cr) + Rs${OI_BUILD[0].nonT} cr of other items (FX, write-backs, misc.).`,
};
module.exports = { risks, glossary, statementNotes };
