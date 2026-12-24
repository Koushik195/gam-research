// VEDL report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./VEDL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, shares, mcap, HZV, HZ_TP, LT, DISC, DS, now, rating, buyBelow, sellAbove, medTp, SENS, hzShare, tpAtDisc } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a discounted way to own HZL, with reasons for the discount; ${rating} at {{dcf.tp|inr}}`,
  blocks: [
    { callout: `**What you are buying:** 60.71% of Hindustan Zinc (₹${n0(HZV)} cr at market, ${n1(hzShare * 100)}% of our look-through value), Gamsberg's Phase 2 ramp-up, a copper business that earns almost nothing, and a land bank about to be demerged; with ₹${n0(X.NDX)} cr of net debt outside HZL.` },
    { callout: `**What you are paying:** ₹${n1(price)}, a market value of ₹${n0(mcap)} cr: ${n1(now.disc)}% below our look-through value, against a ${n1(DS.med)}% median since the demerger. That is ${n1(price / F.eps[1])}x our FY28E EPS. Our target assumes the discount narrows back to ${DISC.base}%; with HZL at our own HZL target (₹${HZ_TP}) instead of its price, the value would be ₹${n0(SENS.hzAtTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The ED matter closes without a finding', 'Unknown', 'Company disclosures (results note 8(b))'],
      ['Cash visibly reaches minorities: a regular dividend at a 4-5% yield', 'Medium', 'Board declarations; HZL payout'],
      ['Gamsberg reaches 400 kt at US$1,200/t', 'Medium', 'Quarterly ZI volumes and cost'],
      ['HZL re-rates (silver and zinc stay high)', 'Medium', 'LBMA silver, LME zinc; HZL\'s 650 ktpa smelter approval'],
      ['A lower price', '–', `At ~₹${n0(buyBelow)} or less the rule would make it a BUY on our target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['HZL falls (silver back below US$50, zinc below US$3,000)', 'Medium', `Each 10% on HZL is ~₹${n0(SENS.hzPer10)} a share`],
      ['The discount stays at the 30-Sep level or widens', 'Medium', `Bear case {{scen.bear.tp|inr}} at ${DISC.bear}%; at 40% ₹${n0(tpAtDisc(40))}`],
      ['Regulatory outcome adverse (ED, SEBI)', 'Unknown', 'Penalties or restrictions; a wider discount'],
      ['Vedanta Resources sells more shares or raises brand fees after Mar-2029', 'Medium', 'Supply overhang; cash leaves before minorities see it'],
      ['Gamsberg ramp-up slips', 'Medium', 'ZI at our bear: ~₹' + n0((X.OPS.base.zi - X.OPS.bear.zi) / shares) + ' a share less before the discount'],
      ['Rupee strengthens', 'Low', '₹1 on the dollar ≈ ₹350-375 cr of EBITDA'],
    ], source: 'GAM Research; company sensitivities (30-Jul-2026)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule would move us to BUY below ~₹${n0(buyBelow)}** and to SELL above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a discount call, not an earnings call.** Each 5 points of discount is ~₹${n0(LT.base * 0.05 / shares)} a share. The street median target (₹${n0(medTp)}) implies a discount of ~${Math.round((1 - medTp * shares / LT.base) * 100)}% on our look-through value.`,
      '**What would change our discount:** a longer post-demerger history (the median will be recomputed as it grows), the ED outcome, and whether the land demerger and dividends show value reaching Vedanta\'s own shareholders.',
    ] },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [{ exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
    ['HZL', 'Hindustan Zinc Ltd, listed; 60.71% owned by Vedanta, 27.92% by the Government of India'],
    ['Zinc International (ZI)', 'Vedanta\'s zinc mines in South Africa (Gamsberg, Black Mountain; 74%) and Namibia (Skorpion; 100%)'],
    ['LME', 'London Metal Exchange price, the global benchmark for zinc and copper (US$ per tonne)'],
    ['Cost of production (CoP)', 'Cash cost of producing a tonne of zinc, after by-product credits'],
    ['Look-through value', 'The sum of what a holding company owns: listed stakes at market, other businesses at a multiple, less its own debt'],
    ['Holding-company discount', 'How far below its look-through value the holding company\'s market value trades'],
    ['Minorities (NCI)', 'The share of a subsidiary\'s profit and equity owned by others (39.29% of HZL)'],
    ['Brand fee', 'A royalty paid to the promoter group for using the Vedanta name: 3% of revenue (copper 0.75%)'],
    ['Demerger', 'Splitting a company into separately listed companies; shareholders get shares in each'],
    ['Held for distribution', 'Assets and liabilities that will leave the group in a demerger, shown separately until they go'],
    ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation'],
    ['EV/EBITDA', 'Enterprise value (market value plus net debt) divided by EBITDA'],
    ['Sep-28E', 'The 12 months the market will look at in September 2027: half of FY28E plus half of FY29E'],
    ['ED / FEMA', 'Enforcement Directorate, which enforces the Foreign Exchange Management Act, 1999'],
  ], source: 'GAM Research' } }],
};

const statementNotes = {
  'sales@FY26': 'Continuing operations (zinc, copper, others); the demerged businesses are excluded.',
  'ebitda@FY26': '₹23,183 cr (Screener); segments ₹23,419 cr, of which Zinc India ₹22,056 cr.',
  'otherIncome@FY26': '₹1,570 cr after removing ₹12,616 cr of the demerged businesses\' profit that Screener books here.',
  'pat@FY26': '₹7,057 cr to owners from continuing operations (EPS ₹18.09) after ₹5,423 cr of minorities.',
  'ebitda@FY27E': 'HZL ₹32,999 cr (our HINDZINC model) at zinc US$3,725 and silver US$64.',
  'ebitda@FY28E': 'Zinc US$3,300 and silver US$60; Gamsberg adds ~₹1,200 cr.',
  'pat@Q1FY27': '₹3,104 cr to owners from continuing operations (EPS ₹7.95); reported total ₹5,473 cr incl. April\'s demerged profit.',
  'otherIncome@Q1FY27': 'Excludes ₹2,624 cr of discontinued profit (April 2026).',
  'pat@Q2FY26': 'Owners\' continuing profit allocated (not reported for the quarter).',
  'pat@Q3FY26': 'Owners\' continuing profit allocated (not reported for the quarter).',
};

module.exports = { risks, glossary, statementNotes };
