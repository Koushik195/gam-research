// TECHNOE report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TECHNOE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, AS, n0, n1, price, OWN, OWN24, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, medTp, Q1, FY26, stMult, tpAt, sepNow, trailPe, T0, TR, corePeNow, mv } = X;
const peMult = MULT.base, tx = 1 - AS.taxRate[1] / 100;
const eps1pp = y => F.sales[y] * 0.01 * tx / F.shares, eps1ppSep = (eps1pp(1) + eps1pp(2)) / 2;
const epsCash = 500 * 0.05 * tx / F.shares;
const dcfV = Math.round(mv('dcf').value / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a well-run contractor, fairly priced; the data-centre bet decides the next leg',
  blocks: [
    { callout: `**What you are buying:** India's leading builder of extra-high-voltage substations, in the strongest transmission cycle in a generation, with a ₹${n0(Q1.orderBook)} cr order book (about ₹11,000 cr by August), a 14% margin and no debt. Also: a company that is turning a ₹${n0(T0)} cr treasury, which earned a quarter of its pre-tax profit, into data centres and smart-meter receivables that will earn little for several years, with a thin record of meeting its own guidance.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x trailing-twelve-month earnings (to June 2026) and ${n1(sepNow)}x our Sep-28E EPS of ₹${n1(epsSep.base)}. Take out the treasury and the data centres at cost and the core business is on about ${Math.round(corePeNow)}x trailing earnings. The rule gives ${peMult}x and {{dcf.tp|inr}}; the brokers' ${stMult}x gives ₹${n0(tpAt(stMult))}; the DCF gives ₹${n0(dcfV)}. The price already assumes the EPC growth continues and the data centres start to pay.` },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Equipment costs (transformers, CRGO steel) keep the margin near 13%', 'Medium', `Each 1pp of margin is ~₹${n1(eps1ppSep)} of Sep-28E EPS (${Math.round(eps1ppSep / epsSep.base * 100)}%). Our bear case (margin −1.5pp, ${MULT.bear}x) gives {{scen.bear.tp|inr}}`],
      ['Data centres stay half-empty while capex and depreciation arrive', 'Medium-High', `Every ₹500 cr of treasury spent without rent costs ~₹${n1(epsCash)} of EPS in lost other income, before depreciation`],
      ['Transmission awards slow, or execution slips on right-of-way and equipment', 'Medium', 'Revenue growth falls below 15%; order intake below ₹4,000 cr'],
      ['The market goes back to its pre-2024 multiple', 'Medium', `At ${ALT.pre}x our target would be ₹${n0(altTp.pre)}`],
      ['Utilities pay late for smart meters; old receivables (Afghanistan, Bengal Energy) written off', 'Low-Medium', `₹${n0(FY26.balance.contractAssets)} cr of contract assets; ₹89.6 cr under an emphasis of matter`],
      ['Capital allocation: more cash into data centres than planned, or an acquisition', 'Medium', `We already model net treasury falling to ₹${n0(TR[3])} cr by Mar-2029`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more confident', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Signed data-centre contracts for Chennai and Noida (MW and rates)', 'Medium', 'Q2 and Q3FY27 results and calls (Q2 due by mid-November 2026)'],
      ['Sale of the Ishanagar and Dhule assets and the Madhya Pradesh meter company', 'Medium-High', 'Cash received and any gain (not in our numbers)'],
      ['Standalone margin back above 14%', 'Medium', 'Equipment costs; new orders priced after the cost increase'],
      ['Separate disclosure of data-centre revenue and EBITDA', 'Low-Medium', 'Presentations'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating would change** to BUY below ~₹${n0(buyBelow)} and to SELL above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n0(medTp)}; most of the gap is ICICI Direct's higher EPS, not the multiple.`,
      `**Read the target as the middle of a wide range.** On reported EPS the rule gives ₹${n0(altTp.rep)} (SELL); on the post-2024 window ₹${n0(altTp.w24)} (BUY). We think the base, which removes the one-off wind gain and blends both regimes, is the fair reading.`,
      `**Biggest swing factors:** margin (1pp = ~₹${n1(eps1ppSep)} of EPS = ₹${n0(Math.round(eps1ppSep * peMult / 5) * 5)} a share at ${peMult}x), the pace of treasury spending, and the multiple regime (${n1(OWN.med)}x vs ${n1(OWN24.med)}x).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Aug-2026', v: '~₹11,000 cr', d: `₹${n0(Q1.orderBook)} cr at Jun-2026` },
      { k: 'EBITDA margin, FY26 / Q1FY27', v: `${n1(FY26.ebitdaMargin)}% / ${n1(Q1.ebitdaMargin)}%`, d: 'standalone 13.8% / 13.9%' },
      { k: 'Net treasury, Mar-2026', v: `₹${n0(T0)} cr`, d: `₹${n0(TR[3])} cr by Mar-2029E` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `forward median ${n1(OWN.med)}x (before one-offs)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs, buys for and builds a project, usually at a fixed price.'],
      ['Substation (AIS / GIS / digital)', 'Yard that switches and transforms power between voltages; air-insulated, gas-insulated (compact), or controlled through fibre and software.'],
      ['765 kV / 400 kV', 'The highest transmission voltages in India\'s alternating-current grid.'],
      ['FGD', 'Flue-gas desulphurisation: equipment that removes sulphur dioxide from coal-plant exhaust.'],
      ['TBCB', 'Tariff-based competitive bidding: the developer that asks for the lowest tariff wins the right to build and own a transmission line.'],
      ['AMI / smart meters / DBFOOT', 'Advanced metering infrastructure; under design-build-finance-own-operate-transfer the installer funds the meters and is paid a monthly fee for years.'],
      ['L1', 'Lowest bidder in a tender: the order is likely but not yet awarded.'],
      ['Order book / order intake', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Contract assets', 'Work done and counted as revenue but not yet billed.'],
      ['Net treasury', 'Cash, bank balances and investments less borrowings.'],
      ['Late-payment surcharge (LPS)', 'Interest that power buyers pay on overdue bills; here on old wind-power receivables.'],
      ['Discontinued operations', 'A business sold or being sold; its profit is shown on a separate line (here the wind farms).'],
      ['QIP', 'Qualified institutional placement: new shares sold to institutions.'],
      ['MW (data centres)', 'IT load: the power the servers in a data centre can draw; rent is usually priced per MW or per rack.'],
      ['Sector move', 'How far the peer group\'s P/E today stands from each peer\'s own five-year median; we apply the median move to Techno\'s own multiple.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA, DCF, SOTP', `Price ÷ EPS; enterprise value (market value less net treasury) ÷ EBITDA; discounted cash flow (here at ${n1(V.ke)}%); sum of the parts.`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY19': '−23%: the first full year reported by the merged company; EPC revenue down.',
  'ebitdaMargin@FY22': '15.9% from 24.4%: the last full year of the wind farms (sold in FY23).',
  'sales@FY23': '−17%: wind revenue gone (sold); EPC order book thin before the new cycle.',
  'ebitdaMargin@FY23': '10.5%, the low.',
  'otherIncome@FY23': 'Includes the ₹67.9 cr gain on the sale of 105.3 MW of wind assets (exceptional, discontinued).',
  'pat@FY23': '−29%: lower EPC profit; the wind gain (₹54 cr after tax) props up the year.',
  'sales@FY24': '+81%: transmission, FGD and smart-meter orders start executing.',
  'cfo@FY24': 'Negative: working capital for the new orders.',
  'pat@FY25': '+58%: includes ₹44.8 cr of late-payment surcharge (discontinued) and income on QIP money.',
  'sales@FY26': '+43%: smart-meter installation and transmission EPC.',
  'cfo@FY26': 'Negative: smart-meter contract assets +₹770 cr and receivables +₹544 cr.',
  'dep@FY26': 'Doubles as ₹434 cr of data-centre assets are capitalised.',
  'sales@Q2FY26': '+91%: record quarter, meters and transmission.',
  'pat@Q1FY27': '−31% EPS: other income down, depreciation up, no discontinued income.',
  'otherIncome@FY27E': 'GAM: 5% on a falling net treasury.',
  'dep@FY28E': 'GAM: data-centre assets (Noida, Chennai) in service.',
};

module.exports = { risks, glossary, statementNotes };
