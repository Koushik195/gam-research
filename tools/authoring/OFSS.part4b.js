// OFSS report, part 4b: risks and honest summary, glossary, statement notes (explain every big change).
const X = require('./OFSS.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, pc1, price, eps, epsSep28, peMult, F5A, F5, SENS, POSTB, rating, buyBelow, sellAbove, peFY27, peFY27Adj, EPS27ADJ, FY26, mv, divYield } = X;
const own = SENS[3], post = SENS[2], streetCase = SENS[5];
const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb business at a growth-stock price; ${rating} at ${n1(price / eps[1])}x FY28E`,
  blocks: [
    { callout: `**What you are buying:** a banking-software franchise with a 45% EBITDA margin, ~₹5,500 cr of net cash, no debt, a ~100% payout (${n1(divYield)}% yield) and products used by banks in 150+ countries; controlled (72.4%) and largely sold by Oracle. Growth: ~9% a year in rupees over FY21-26, ~5% in constant currency.` },
    { callout: `**What you are paying:** ${n1(peFY27)}x our FY27E EPS (${n1(peFY27Adj)}x before the one-off deal), ${n1(price / eps[1])}x FY28E and ${n1(price / epsSep28)}x Sep-28E, for underlying EPS growth of ~8% a year. The nine IT-services names trade a median ${Math.abs(F5.pe).toFixed(1)}% below their five-year P/E and the two Indian product names ${Math.abs(F5.prodPe).toFixed(1)}% below; OFSS ${Math.abs(F5.own.move).toFixed(1)}% ${F5.own.move >= 0 ? 'above' : 'below'} its own. The rule gives ${peMult}x and {{dcf.tp|inr}}; EV/EBITDA (₹${n0(mv('ev').value)}) and DCF (₹${n0(mv('dcf').value)}) are also well below the price.` },
    { callout: `**What the market is assuming:** that OFSS keeps the ~${Math.round(POSTB.med)}x it has commanded since February 2024, double its earlier ~15x, while the sector around it de-rates. Grant OFSS its own move instead of the sector's and the value is ₹${n0(own.v)} (${pc1(own.up)}); use only the post-2024 window and it is ₹${n0(post.v)} (${pc1(post.up)}). Only the street's 28x (₹${n0(streetCase.v)} on our FY28E) reaches today's price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Licence and cloud growth stays at 15%+ ex one-offs, and maintenance keeps growing after the US bank leaves', 'Low-medium', 'Quarterly licence and maintenance lines; RPO'],
      ['AI-led productivity holds the margin near 50% while revenue grows', 'Medium', 'Headcount vs revenue; operating margin'],
      ['Oracle signals a buy-out of minorities or a change that benefits them', 'Low', 'Exchange filings; Oracle commentary'],
      ['The IT sector re-rates', 'Low-medium', 'Peer multiples; our factor would shrink'],
      ['Price falls below ~₹' + n0(buyBelow), '–', 'Our buy level on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['More large banks buy out licences or move to in-house or cloud-native cores', 'Medium', 'Maintenance (34% of products revenue) shrinks; bear case {{scen.bear.tp|inr}}'],
      ['Oracle changes the reseller terms, cloud charges or its own banking strategy', 'Low', `${FY26.customers.largestPct}% of revenue flows through Oracle entities`],
      ['Tax disputes go against OFSS', 'Low-medium', '₹3,268 cr disputed, ₹44 cr provided; ₹1,081 cr already paid sits as a receivable'],
      ['Rupee strengthens', 'Low-medium', '~1.5% of operating profit for each 1% move'],
      ['Leadership transition under a new CEO', 'Low-medium', 'Strategy, client relationships and talent retention'],
      ['IT de-rating continues', 'Medium', `At ${V.blend.methods[0].multiple.bear}x Sep-28E on our EPS the stock is worth ~₹${n0(Math.round(V.blend.methods[0].multiple.bear * epsSep28 / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}**; between ~₹${n0(buyBelow)} and ~₹${n0(sellAbove)} the stock would be a HOLD on our numbers, and above ~₹${n0(sellAbove)} it stays a SELL.`,
      `**Biggest swing factor: the multiple.** Each 1x on Sep-28E EPS is ~₹${n0(epsSep28)} a share; each 1 point of EBITDA margin is ~₹${n0(F.sales[1] * 0.01 * 0.725)} cr of FY28E profit, ~₹${n1(F.sales[1] * 0.01 * 0.725 / F.shares)} of EPS.`,
      '**Dividends are outside the rating.** Our rule is price-only; a holder also collects ~₹370-420 a share a year at a ~100% payout.',
      '**What would change our mind on the multiple:** several quarters of maintenance growth after the US bank\'s exit, and licence growth that does not depend on one-off buy-outs.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EBITDA margin, FY26', v: `${n1(X.P.OFSS.ebitdaMargin)}%`, d: 'services peers 17-27%' },
      { k: 'Q1FY27 revenue growth', v: '+69%', d: `+${n1(X.PG.OFSS.q1yoyAdj)}% ex the deal` },
      { k: 'Oracle share of revenue', v: `${FY26.customers.largestPct}%`, d: 'owner, reseller, supplier' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(price / epsSep28)}x`, d: `rule ${peMult}x; median ${n1(F5A.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};
const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Core banking', 'The system of record for a bank\'s accounts, deposits, loans and payments; OFSS\'s FLEXCUBE is one.'],
      ['Perpetual licence', 'A one-time fee for the right to use software indefinitely; recognised as revenue upfront.'],
      ['Maintenance (support)', 'An annual fee, usually a percentage of the licence, for updates and support.'],
      ['Product consulting / implementation', 'Work to install, configure and change OFSS products at a bank; fixed price or time and material.'],
      ['Cloud service / SaaS', 'Software run by the vendor and rented as a subscription instead of licensed and run by the bank.'],
      ['Remaining performance obligations (RPO)', 'Contracted revenue not yet recognised: an order book.'],
      ['Related party', 'An entity under common control, here Oracle Corporation and its subsidiaries.'],
      ['Constant currency', 'Growth with exchange rates held at last year\'s levels.'],
      ['Labour Codes', 'Four Indian labour laws notified in Nov-2025 that changed gratuity and leave calculations; a one-time charge.'],
      ['P/E, EV/EBITDA, Sep-28E', 'Share price ÷ EPS; enterprise value ÷ EBITDA; Sep-28E = half FY28E plus half FY29E, the 12-month-forward earnings in September 2027.'],
      ['Sector factor', 'The median move of the IT peers\' trailing P/E from their own five-year median to the as-of date; applied to OFSS\'s own median (PLAYBOOK 7c).'],
      ['EPS before one-offs', `EPS excluding tax-refund interest, the Labour Codes charge and the Q1FY27 deal net of severance (FY27E ₹${n1(EPS27ADJ)}).`],
      ['DCF / cost of equity', `Discounted cash-flow valuation; the cost of equity (${n1(V.ke)}% here) is the return investors require.`],
    ], source: 'GAM Research' } },
  ],
};
const statementNotes = {
  'sales@FY22': '+4.8%: slowest year of the window.',
  'ebitdaMargin@FY23': '43.4%: travel and hiring back after the pandemic years.',
  'otherIncome@FY24': 'Rs342 cr incl. Rs76 cr interest on income-tax refunds.',
  'sales@FY24': '+11.8%.',
  'otherIncome@FY25': 'Rs304 cr incl. Rs45 cr tax-refund interest; FX and hedges -Rs20 cr.',
  'sales@FY26': '+12.1%: licence +7.5%, maintenance +13%; weaker rupee.',
  'ebitdaMargin@FY26': '45.3% after the Rs77 cr Labour Codes charge (46.3% before).',
  'otherIncome@FY26': 'Rs271 cr: interest Rs232 cr, FX net +Rs13 cr, tax-refund interest Rs16 cr, misc Rs9 cr.',
  'opm@Q3FY26': 'Includes the Rs77 cr Labour Codes charge.',
  'sales@Q1FY27': '+69% YoY: Rs935 cr perpetual licence to a US bank; +18% ex the deal.',
  'opm@Q1FY27': '60%; ~51% ex the deal and the Rs178 cr severance.',
  'pat@Q1FY27': '+121% YoY; ~Rs835 cr ex the deal.',
  'sales@FY27E': 'GAM: includes the Rs935 cr licence; +8.4% ex the deal.',
  'ebitdaMargin@FY27E': 'GAM: Q1 actual plus 48.5% on Q2-Q4; ~49% ex the deal and severance.',
  'otherIncome@FY27E': 'GAM: interest Rs200 cr + deal-linked Rs19 cr + misc Rs9 cr.',
  'sales@FY28E': 'GAM: -4.6% as the deal drops out; +6.1% underlying, less the US bank\'s recurring fees.',
  'pat@FY28E': 'GAM: below FY27E\'s one-off-inflated profit; +4.7% on FY27E before one-offs.',
};
module.exports = { risks, glossary, statementNotes };
