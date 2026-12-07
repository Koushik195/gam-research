// Dixon Technologies report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./DIXON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, OWN, OWN12, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1 } = X;
const own = 1 - 0.415; // share of PBT kept by owners (FY28-29E tax plus minorities 41.5%)
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * own / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real growth machine on borrowed margins; ${rating} on the house rule, with a flag`,
  blocks: [
    { callout: `**What you are buying:** India's largest electronics contract manufacturer, with the scale, plants, customer list and government approvals to keep growing: ~32-33 mn phones, the Vivo JV, telecom and IT lines, and component plants (cameras, displays) that could lift value per phone. You are also buying a 3-4% margin business whose profit depends on incentive schemes, where partners take a growing share and where ₹1,110 cr of incentive income is still a claim on the government.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, ${n1(X.trailAdj)}x trailing adjusted EPS. Against its own five-year history (median ${n1(OWN.med)}x forward) that is cheap; against the last 12 months (${n1(OWN12.med)}x) it is about normal. The house rule (${n1(OWN.med)}x × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, above the street median of ₹${n0(medTp)}. The DCF (₹${n0(X.mv('dcf').value)}) is far lower. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['PLI 2.0 guidelines that leave more with the manufacturer', 'Medium', `Rates, base year and pass-through. Each 0.1pp of group EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.1))} a share at ${MULT.base}x`],
      ['Vivo JV closes and ramps to 20 mn+ phones', 'Medium-high', 'Closing filing; Q3FY27 revenue; Vivo India volumes'],
      ['Components scale on time', 'Medium', 'Display mass production by Q4FY27; Q-Tech capacity and margin'],
      ['The PLI over-performance claim is paid', 'Medium', 'Disbursement news; the receivable in the FY27 accounts'],
      ['A lower price', '–', `Above ~₹${n0(buyBelow)} the rule no longer gives BUY; above ~₹${n0(sellAbove)} it gives SELL`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The market stays at its post-PLI multiple', 'Medium-high', `The last-12-month window gives ${ALT.last12}x and ~₹${n0(Math.round(ALT.last12 * epsSep.base / 5) * 5)}: HOLD territory, not BUY`],
      ['Memory prices keep phone demand down', 'Medium', 'Domestic volumes −10-12% in FY27; customers cut builds; revenue inflates but profit does not'],
      ['PLI 2.0 smaller or passed to brands', 'Medium', 'Mobile margin stays near 2.6-3.0%; FY28E EPS 15-20% lower'],
      ['Customer loss or concentration', 'Medium', 'Three customers 62% of revenue; Vivo cut its CY26 global shipment target ~15%'],
      ['Incentive claim rejected', 'Low-medium', '~₹384 cr net write-off (8% of net worth)'],
      ['Promoter selling continues', 'Medium', 'Stake 28.55%; overhang and signal'],
      ['Execution of many JVs at once', 'Medium', 'Display, camera, Vivo, Inventec, Longcheer, Gemtek within 18 months'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives. We hold that view loosely: it rests on the market paying a multiple close to its five-year habit for a business whose incentive-driven margin has just reset. If PLI 2.0 terms disappoint or the Vivo JV slips, we would expect the post-break multiple (${ALT.last12}x) to be the right anchor.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['EMS', 'Electronics manufacturing services: making products to another company\'s brand and design for a fee'],
      ['OEM / ODM', 'OEM: the brand designs, the manufacturer builds. ODM: the manufacturer designs and owns the product, then sells it to the brand (higher margin)'],
      ['PLI', 'Production Linked Incentive: a government payment of a percentage of incremental sales of eligible products made in India'],
      ['ECMS', 'Electronics Component Manufacturing Scheme: incentives for making components (displays, camera modules, optics) in India'],
      ['Press Note 3 (PN3)', 'The 2020 rule that requires government approval for investment from countries sharing a land border with India (here, China)'],
      ['Pass-through', 'Component costs the manufacturer bills on to the customer at cost; they raise revenue but not profit'],
      ['Non-controlling interest (NCI) / minorities', 'The share of a subsidiary\'s profit that belongs to the partner, not to Dixon\'s shareholders'],
      ['Fair-value gain', 'An accounting gain when an investment (here Aditya Infotech shares) rises in market value; no cash unless sold'],
      ['Adjusted EPS', 'Earnings per share to owners after removing one-off gains; the company publishes it each quarter'],
      ['Forward P/E', 'Share price ÷ next full fiscal year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half FY28E plus half FY29E'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation; here operating profit excluding other income'],
      ['DCF / FCFF', 'Discounted cash flow; free cash flow to the firm'],
      ['ROCE / ROE', 'Return on capital employed / on shareholders\' equity'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '+47%: TVs, lighting and appliances; mobile assembly starting.',
  'sales@FY22': '+66%: mobile phones under PLI 1.0 (Padget Electronics).',
  'sales@FY24': '+45%: Mobile & EMS ₹10,919 cr (Motorola ramp).',
  'sales@FY25': '+120%: Ismartu (Transsion) from Aug-2024, Motorola, Xiaomi; Mobile & EMS ₹33,043 cr.',
  'otherIncome@FY25': '₹497 cr: includes ₹460 cr fair-value gain on the Aditya Infotech shares received for the AIL Dixon JV stake.',
  'pat@FY25': '₹1,096 cr reported; ₹706 cr adjusted (excluding the Aditya gain).',
  'sales@FY26': '+26%: Mobile & EMS +34%; TVs −19%; lighting moved to the Signify JV from Aug-2025.',
  'otherIncome@FY26': '₹731 cr: ₹665 cr Aditya Infotech fair-value gains and ₹28 cr gain on the lighting transfer.',
  'pat@FY26': '₹1,439 cr reported; ₹845 cr adjusted (+20%). Minorities ₹205 cr.',
  'capex@FY26': '₹1,058 cr: Noida, Chennai IT campus, camera and display plants.',
  'ebitdaMargin@FY27E': 'Mobile PLI 1.0 ended Mar-2026; memory prices inflate revenue; Q1FY27 3.0%.',
  'sales@FY27E': 'Vivo JV from Q3FY27 (guided); telecom ₹6,700-7,000 cr guided.',
  'pat@FY27E': 'Adjusted: excludes the ₹519 cr Q1FY27 Aditya gain; tax plus minorities 39.5% of PBT.',
  'ebitdaMargin@FY28E': 'PLI 2.0, display and camera modules, exports.',
  'otherIncome@Q2FY26': 'Includes Aditya Infotech fair-value gains and the ₹28 cr lighting transfer gain.',
  'otherIncome@Q1FY27': 'Includes ₹519 cr Aditya Infotech fair-value gain.',
  'pat@Q1FY27': '₹663 cr reported; ₹218 cr adjusted (−3% YoY).',
};

module.exports = { risks, glossary, statementNotes };
