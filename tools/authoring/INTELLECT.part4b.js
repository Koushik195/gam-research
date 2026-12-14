// INTELLECT report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./INTELLECT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc1, price, eps, epsSep28, peMult, HB, F5, OWN, SENSV, rating, buyBelow, sellAbove, EPS26ADJ, Q1, FY26, AS, medTp, streetMult, streetAtOurs, mv, ruDays, OI_BUILD } = X;
const t = 1 - AS.taxRate[1] / 100, ptPat = F.sales[1] * 0.01 * t, pmkt = price / epsSep28;
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: good products, slow profits; ${rating} on the house rule because the price already assumes little, but the cash-flow check says it is no bargain`,
  blocks: [
    { callout: `**What you are buying:** India's largest listed banking-software product company after Oracle Financial Services (₹${n0(FY26.revenueCo)} cr revenue in FY26), with modern modular products, sticky bank clients, ₹${n0(FY26.cashCo)} cr of cash and no debt, and a founder who owns ~30% and takes no salary. What has gone wrong is profit: EPS was ₹25.94 in FY22 and ₹${n1(EPS26ADJ)} in FY26 before the exceptional, because the company keeps reinvesting (sales, AI, delivery) and its customers pay slowly.` },
    { callout: `**What you are paying:** ${n1(price / eps[0])}x our FY27E and ${n1(price / eps[1])}x FY28E EPS (${n1(pmkt)}x Sep-28E), against a forward median of ${n1(HB.med)}x since Apr-2021. The stock is down ~48% from its Jun-2025 high and its trailing earnings are higher than they were then.` },
    { callout: `**Where we differ from the street:** our earnings are well below the street's (FY28E ₹${n1(eps[1])} vs a median ₹${n1(X.stEps('FY28E'))}) because we do not assume a jump in margins; our multiple (${peMult}x) is a little below theirs (22-25x). On the street's ${streetMult}x our EPS gives ₹${n0(streetAtOurs)}; their median target is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin above 21% for two quarters in a row without a licence spike', 'Medium', 'Quarterly margin on revenue (Screener basis); SG&A as % of revenue'],
      ['Receivables plus unbilled revenue fall below 180 days of revenue', 'Low-medium', `Half-year balance sheet (${n0(ruDays(FY26))} days at Mar-26)`],
      ['Purple Fabric reports revenue or names paying customers at scale', 'Low-medium', 'Disclosure in results; value-discovery partners converting'],
      ['Canadian credit unions move onto eMACH.ai (cross-sell within 18 months, per management)', 'Medium', 'Platform revenue growth; Americas revenue'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another investment cycle: margin dips again as management adds capacity ahead of revenue', 'Medium-high', `Each 1 pt of EBITDA margin is ~₹${n1(ptPat / F.shares)} of FY28E EPS (~₹${n0(ptPat / F.shares * peMult)} a share at ${peMult}x)`],
      ['Licence deals slip (banks delay decisions) and a weak licence quarter hits margins', 'Medium', 'Licence was 12.7%-24.0% of quarterly revenue in the last eight quarters'],
      ['Collections: a large customer pays late or disputes a fixed-price project', 'Low-medium', `₹${n0(FY26.receivables + FY26.contractAssets)} cr of receivables and unbilled revenue; ₹${n1(FY26.badDebtsWrittenOff)} cr written off in FY26`],
      ['AI tools let banks or big IT firms build what Intellect sells', 'Medium', 'The Feb-2026 software sell-off priced this; no sign yet in Intellect\'s deal count'],
      ['The rupee strengthens (FY26 had a 4-5% currency tailwind and a ₹41 cr FX gain)', 'Low-medium', 'Revenue growth and other income'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Levels:** on our target the stock is a BUY below ~₹${n0(buyBelow)}, a HOLD between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)}, and a SELL above ~₹${n0(sellAbove)}.`,
      `**Biggest swing factor: the margin.** Our FY28E needs ${AS.ebitdaMargin[1]}% on revenue; at FY26's 19.2% FY28E EPS would be ~₹${n1(eps[1] - (AS.ebitdaMargin[1] - 19.2) * ptPat / F.shares)}. The multiple (each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share) matters less: every multiple row gives a ${rating}.`,
      `**What would change our mind:** two more quarters at or below 20% margin with rising receivables. The DCF (₹${n0(mv('dcf').value)}) is the reminder that, on cash flows, there is little margin of safety.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: '+20.6% YoY', d: 'FY26 +21.9% (16-17% CC)' },
      { k: 'EBITDA margin on revenue', v: '19.8%', d: 'Q1FY27; 25.3% in FY22' },
      { k: 'Receivables + unbilled', v: `${n0(ruDays(FY26))} days`, d: 'of FY26 revenue' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(pmkt)}x`, d: `rule ${peMult}x; DCF ₹${n0(mv('dcf').value)}` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Licence / platform / AMC / implementation', 'The four ways customers pay: a one-time software licence; a subscription or per-transaction fee (SaaS); annual maintenance; and fees for installing the software.'],
      ['Licence-linked revenue', 'Licence + platform + AMC: the product part of revenue (54% in Q1FY27).'],
      ['Destiny deal', 'Intellect\'s name for its large deals (roughly ₹20 cr and above, by its pipeline split).'],
      ['ARR', 'Annual recurring revenue: the yearly value of subscription, platform and maintenance contracts running at a point in time.'],
      ['eMACH.ai / iGTB / iGCB / Purple Fabric', 'Intellect\'s composable banking stack / transaction-banking products / consumer-banking products / enterprise AI platform.'],
      ['Capitalised development', 'Product development cost booked as an asset (intangible) instead of an expense, then amortised over the product\'s life once it goes live.'],
      ['Unbilled revenue (contract assets)', 'Revenue earned on work done but not yet invoiced.'],
      ['DSO', 'Days sales outstanding: receivables ÷ revenue × 365. Intellect\'s own DSO leaves out amounts "contractually not due".'],
      ['Company EBITDA vs Screener basis', 'Intellect\'s EBITDA includes other income; Screener\'s operating profit (used in our model) does not.'],
      ['Exceptional item', 'The ₹30.8 cr Labour Codes gratuity charge in Q3FY26; stripped from EPS for the valuation history.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward year at the target date.'],
      ['Sector factor', 'The median move of the nine IT peers\' trailing P/E from their own five-year median to the as-of date; applied to the company\'s own median.'],
      ['Regime break', 'A lasting change in the multiple the market pays, so that an older history may not describe the future; flagged here as a sensitivity.'],
      ['DCF / cost of equity', `Discounted cash-flow valuation; the cost of equity (${n1(X.V.ke)}% here) is the return investors require.`],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'pat@FY20': 'Rs18 cr (FY19 Rs131 cr): margin fell to 5.6% on a 7% revenue decline; the low point before the FY21 recovery.',
  'ebitdaMargin@FY21': '24.0% from 5.6%: employee cost fell from 60% to 54% of revenue (Screener basis).',
  'pat@FY21': 'Rs265 cr from Rs18 cr: the turnaround year (before our valuation window).',
  'sales@FY22': '+25%: the strongest growth year until FY26.',
  'ebitdaMargin@FY23': '−5.6 pts to 19.7%: costs grew faster than revenue (+19%); EPS −24%.',
  'cfo@FY23': 'Rs174 cr only: receivables rose (Screener debtor days 50 → 68).',
  'sales@FY25': 'Flat: a weak first half (Q2FY25 margin 15%); Central 1 only from 1-Mar-2025.',
  'sales@FY26': '+21.5% (company +21.9%; 16-17% in constant currency): about half the Rs442 cr Americas jump is Central 1.',
  'ebitdaMargin@FY26': '19.2%: Central 1 at near-zero margin and the Q3 investment dip (Purple Fabric, sales, delivery).',
  'otherIncome@FY26': 'Rs95 cr = company other income Rs122.6 cr (incl. a Rs40.9 cr FX gain) less the Rs30.8 cr Labour Codes charge, plus Rs3.1 cr share of associates.',
  'dep@FY26': '+34%: amortisation of own products Rs149.7 cr (Rs108.7 cr in FY25) as capitalised development went live.',
  'pat@FY26': 'Rs345.4 cr to shareholders (Screener Rs343 cr before minorities); Rs368.5 cr before the exceptional.',
  'opm@Q2FY25': '15%: licence revenue only ~Rs85 cr in the quarter.',
  'opm@Q4FY25': '28%: licence revenue ~Rs174 cr, the largest of the eight quarters.',
  'sales@Q1FY26': '+16% YoY: first full quarter with Central 1.',
  'sales@Q2FY26': '+36% YoY on a weak Q2FY25 base, with Central 1.',
  'opm@Q3FY26': '14%: Rs10-15 cr a quarter of extra spending on Purple Fabric, sales and delivery capacity.',
  'otherIncome@Q3FY26': 'Negative: includes the Rs30.8 cr Labour Codes charge (exceptional).',
  'pat@Q3FY26': 'Rs27 cr after the exceptional; Rs51.5 cr before.',
  'sales@Q1FY27': '+20.6% YoY; licence Rs166 cr (+28%), platform Rs141 cr (+12%), AMC Rs150 cr (+19%).',
  'pat@Q1FY27': 'Rs102 cr (+8%): costs up Rs14 cr QoQ (Rs7 cr ESOP, Rs7 cr marketing and travel).',
  'sales@FY27E': `GAM: +${n1(F.salesGrowth[0])}%: licence +12%, platform +5%, AMC +12%, implementation +23%.`,
  'ebitdaMargin@FY27E': `GAM: ${AS.ebitdaMargin[0]}% (Q1 19.6% Screener basis; wage rise to come; no repeat of the full Q3FY26 dip).`,
  'otherIncome@FY27E': `GAM: treasury Rs${n0(OI_BUILD[0].tre)} cr (4.4% on Rs${n0(OI_BUILD[0].open)} cr) + lease add-back Rs7 cr + receivable interest Rs22 cr + FX Rs5 cr + misc Rs9 cr.`,
  'pat@FY27E': `GAM: ${pc1((F.pat[0] / FY26.patPreExc - 1) * 100)} on FY26 before the exceptional.`,
  'pat@FY28E': `GAM: ${pc1((F.pat[1] / F.pat[0] - 1) * 100)}: revenue +${n1(F.salesGrowth[1])}%, margin +0.8 pt.`,
};
module.exports = { risks, glossary, statementNotes };
