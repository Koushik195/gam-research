// Vodafone Idea report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./IDEA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, opsSep, fwdEvNow, shares, Q1, cashEb } = X;
const perK = v => n2(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a state-backed survivor priced for a recovery that still needs tariffs and lenders; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's third mobile network (${n1(Q1.subs)} mn customers, ~8,030 MHz of spectrum) at the start of its first proper investment cycle since the merger, with the AGR overhang settled, the government as a 49% holder and promoters putting in fresh money. ARPU is rising ~10% a year without price increases. But the company loses ~₹17,000-20,000 cr a year on our numbers, net worth is negative, and ~₹2 lakh cr of dues and leases sit ahead of the equity.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdEvNow)}x FY28E EBITDA including all government dues and leases, slightly below the stock's own forward median (${n1(OWN.med)}x). Our ${MULT.base}x Sep-28E EBITDA (₹${n0(opsSep)} cr) gives {{dcf.tp|inr1}} ({{dcf.upside|chg}}): ${rating}. The street median is ₹${n1(medTp)}. Because ~57% of EV is debt, small changes in EBITDA or the multiple move the equity a lot: bull {{scen.bull.tp|inr1}}, bear {{scen.bear.tp|inr1}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n1(buyBelow)} (BUY on our rule) or above ~₹${n1(sellAbove)} (SELL)`, 'Medium', 'The stock moved between ₹8 and ₹15 in the twelve months to 30-Sep-2026'],
      ['An industry tariff increase of 15% or more in FY28', 'Medium', `Each ₹1,000 cr of Sep-28E EBITDA ≈ ₹${perK(1000)} a share; our bull case assumes ~15%`],
      ['The ₹25,000 cr SBI-led loan closes on reasonable terms', 'Medium-High', 'Funds the capex plan; lowers the risk of another dilutive rescue'],
      ['Net additions sustained in prepaid, not just postpaid and M2M', 'Medium', 'Monthly TRAI data; churn below 3.5%'],
      ['DoT defers or converts the FY28-FY29 spectrum instalments', 'Low-Medium', 'Cash relief, but likely through more government equity'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['No tariff increase in FY28 (Jio\'s Prime offer runs to 5-Sep-2027)', 'Medium', 'FY28-29E EBITDA ~₹2,000-4,000 cr lower; see the sensitivity table'],
      ['Bank loan delayed again; capex cut', 'Medium', 'Coverage gap persists; subscriber losses resume (bear case {{scen.bear.tp|inr1}})'],
      ['Spectrum instalments of ~₹15,000 cr (FY28) and ~₹27,000 cr (FY29) without the cash to pay', 'Medium-High', 'More equity or another conversion: dilution for minorities'],
      ['Jio and Airtel compete harder in Vi\'s strong circles (5G priority plans, bundles)', 'Medium', 'Postpaid and enterprise customers at risk'],
      ['Spectrum renewals from 2030 and new auctions', 'High (by FY30)', 'Additional capital need flagged by HSBC (8-Sep-2026)'],
      ['Regulatory and tax disputes (₹12,743 cr contingent liabilities)', 'Low-Medium', 'Further demands from DoT or tax authorities'],
      ['CLAM shares and warrants', 'Medium', 'Sale of 328 cr earmarked shares adds supply; warrant exercise adds 430 cr shares (already in our count)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr1}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n1(buyBelow)}** on today's numbers; above ~₹${n1(sellAbove)} the rule would say SELL.`,
      `**This is a tariff-and-funding call.** Our FY28-29E numbers already include a ~10% industry tariff increase from mid-FY28. Each 0.5x on the multiple is ~₹${n2(0.5 * opsSep / shares)} a share; each ₹1,000 cr of Sep-28E EBITDA ~₹${perK(1000)}.`,
      '**What would change our mind:** a closed bank loan plus an announced tariff increase (positive), or a missed instalment, a capex cut or another dilutive rescue (negative).',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Customer ARPU', v: `₹${Q1.arpu}`, d: 'Q1FY27, +10% YoY' },
      { k: 'Net debt incl. dues and leases', v: '₹1.87 lakh cr', d: 'Mar-2026; bank debt only ₹726 cr' },
      { k: 'Spectrum instalments FY27-29', v: '~₹49,000 cr', d: '~₹7,000 / 15,000 / 27,000 cr' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr1}}', d: 'bull {{scen.bull.tp|inr1}} · bear {{scen.bear.tp|inr1}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ARPU', 'Average revenue per user per month. Vi\'s "customer ARPU" excludes M2M connections.'],
      ['AGR', 'Adjusted gross revenue: the revenue base on which licence fees and spectrum usage charges are levied; the Supreme Court\'s wide definition (2019) created large back-dues.'],
      ['Deferred payment obligations', 'Spectrum bought at auction and paid for in instalments, plus AGR dues payable over time; they carry interest and sit in borrowings.'],
      ['Moratorium', 'The four-year deferral (Oct-2021 to Sep-2025) of spectrum and AGR instalments under the 2021 reform package.'],
      ['Conversion into equity', 'The government taking shares at ₹10 instead of cash for dues (Feb-2023: ₹16,133 cr; Apr-2025: ₹36,950 cr).'],
      ['CLAM', 'Contingent Liability Adjustment Mechanism: Vodafone Group\'s promise from the 2018 merger to compensate Vi for pre-merger liabilities.'],
      ['Cash EBITDA', 'EBITDA less lease rentals (the pre-Ind AS 116 measure); closer to the cash the business generates.'],
      ['Ind AS 116', 'The lease accounting standard: lease rentals are shown as depreciation and interest, not operating costs.'],
      ['M2M', 'Machine-to-machine connections (smart meters, cars, payment terminals).'],
      ['Churn', 'The share of customers who leave each month.'],
      ['EV/EBITDA', 'Market value plus debt (here including government dues and leases), less cash, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Fully diluted shares', 'Shares outstanding plus shares that warrants can be converted into (430 cr ABG warrants).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (11.7% here).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'AGR provisions: ₹38,070 cr of exceptional charges.',
  'pat@FY21': '₹19,928 cr of exceptional charges.',
  'otherIncome@FY26': 'Includes ₹58,786 cr of exceptional items (AGR gain ₹55,622 cr).',
  'pat@FY26': '₹34,552 cr profit from the AGR remeasurement; −₹24,242 cr before exceptional items.',
  'eps@FY26': 'Reported ₹3.19; ₹3.07 on 11,264 cr fully diluted shares (our basis).',
  'interest@FY26': 'Lower after ₹36,950 cr of spectrum dues became equity (Apr-2025).',
  'pat@Q4FY26': '₹51,970 cr: AGR gain; loss before exceptional items.',
  'otherIncome@Q1FY27': 'Incl. ₹1,816 cr CLAM fair-value gain (exceptional).',
  'sales@FY27E': 'GAM: ARPU-led +7.4%; no tariff increase.',
  'sales@FY28E': 'GAM: +11% incl. half of a ~10% tariff increase.',
  'capex@FY27E': 'GAM: ₹11,000 cr; guidance ₹45,000 cr over FY27-29.',
};

module.exports = { risks, glossary, statementNotes };
