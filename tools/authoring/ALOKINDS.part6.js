// Alok Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ALOKINDS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, rs, price, mcap, OWN, MULT, PEERMULT, rating, buyBelow, sellAbove, salesSep, ebSep, shares, Q1, claims, need, mv, evNow, PROMO, THIRD, D0, PRE, FLOOR, RULE } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating}; the shares have no value from the business, and our ₹${FLOOR} target is only a token`,
  blocks: [
    { callout: `**What you are buying:** 496.5 cr shares that rank behind ₹${n0(claims)} cr of claims on a textile business earning ₹28 cr of EBITDA in FY26 and, on our forecast, ₹${n0(ebSep)} cr by Sep-28E. The plant is large and integrated, Reliance guarantees the bank loans and buys 31% of the output, and Q1FY27 was the best quarter in four years. But the company has lost money every year since the rescue, net worth is −₹21,528 cr, there is no CEO, and the co-promoter began selling its shares in the market in August 2026.` },
    { callout: `**What you are paying:** ₹${n2(price)} a share, ₹${n0(mcap)} cr in all. Including every claim that is ${n2(evNow.m)}x forward revenue, against the stock's own median of ${n2(OWN.med)}x since 2021. At the ${PEERMULT}x EBITDA that profitable textile companies trade on, the business is worth ~₹${n0(need.fundEv)} cr, less than what is owed to banks and outside lenders (₹${n0(THIRD)} cr), before the ₹${n0(PROMO)} cr owed to Reliance and JM Financial ARC: ${rs(PRE.base)} a share. Our target is a token floor of {{dcf.tp|inr1}} ({{dcf.upside|chg}}): ${rating}. Bull and bear are the same floor ({{scen.bull.tp|inr1}}, {{scen.bear.tp|inr1}}): even with every promoter claim waived and the best margin since the rescue the value is ${rs(PRE.bull)}. The house rule on the stock's own EV/Sales history would give ₹${n1(RULE.tp)} (${RULE.rating}); we show it only as a flagged sensitivity.` },
    { exhibit: { type: 'table', title: 'What would make the shares worth something on fundamentals', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Reliance and JM Financial ARC waive or convert the assigned debt and the preference shares on terms that leave value for minorities', 'Low; nothing announced', `Even a full waiver of the ₹${n0(D0.assignedTotal)} cr assigned debt leaves the shares below zero at the peers' multiple (see the valuation chapter)`],
      ['EBITDA margin sustained above 6% for several quarters', 'Medium', 'Q2-Q4 FY27 results; Q1FY27 was 5.8%'],
      ['Reliance books more polyester capacity or raises the conversion fee', 'Unknown', 'Sales of services to Reliance (₹941 cr in FY26), disclosed once a year'],
      ['US home-textile orders return after the tariff cut', 'Medium', 'US exports fell from ₹391 cr to ₹271 cr in FY26'],
      ['A merger into Reliance or an open offer', 'Low; no filing suggests it', 'Any scheme would have to price shares against −₹43 of book value'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['JM Financial ARC keeps selling (it held 31.92%, about 158 cr shares, after 3-Sep-2026)', 'Unknown', 'Supply equal to 1.3 times the June 2026 public float'],
      ['Interest is charged on the assigned debt after 14-Sep-2028', 'Medium', 'At 8%, ₹1,391 cr a year: about ₹2.80 a share of extra loss each year'],
      ['Q1FY27 margin proves a one-off', 'Medium', `Bear case ${rs(PRE.bear)} before the floor`],
      ['Reliance lowers its holding or its support', 'Low', 'CARE\'s stated negative trigger; bank loans of ₹3,487 cr depend on the guarantee'],
      ['More preference shares or loans from Reliance to fund losses', 'High', 'Each ₹100 cr of new claims is ₹0.20 a share off any residual value'],
      ['US tariff changes again; cotton and polyester spreads', 'Medium', 'Home textiles (19% of sales) and spinning (17%) are exposed'],
      ['Trading risk in a low-priced, retail-held stock', 'High', 'The price fell 39% in six weeks to 30-Sep-2026; exchanges queried volumes on 28-Aug-2026'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr1}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Method (GAM Research decision).** The target is the peers' ${PEERMULT}x EV/EBITDA on Sep-28E EBITDA less all claims (${rs(PRE.base)} a share; DCF ${rs(mv('dcf').value)}), floored at a token ₹${FLOOR} a share (face value) for the option value of the shares. **The floor is not a fundamental value**: on the business the shares are worth nothing, and even in our bull case (all promoter claims waived, 7.7% margin) ${rs(PRE.bull)}.`,
      `**The house rule would say BUY ₹${n1(RULE.tp)}.** The stock's own EV/Sales median since 2021 (${n2(OWN.med)}x) × the textile set's move gives ${RULE.mult}x Sep-28E revenue. We do not use it because ${Math.round(evNow.debtShare * 100)}% of that enterprise value is debt held at book by the controlling shareholders; the multiple records a past share price, not the value of the mills. Each 0.1x of it is ₹${n2(0.1 * salesSep / shares)} a share, ${Math.round(0.1 * salesSep / shares / price * 100)}% of the price.`,
      '**What would change our mind:** an announced restructuring of the promoter claims with its terms (either way), four quarters of margins above 6%, or evidence of how much more JM Financial ARC intends to sell.',
      '**In plain words:** anyone who buys this share is buying an option on a decision by Reliance, not a textile business. Size it as money you can lose in full.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Claims ahead of the shares', v: `₹${n0(claims)} cr`, d: `Sep-27E; market value ₹${n0(mcap)} cr` },
      { k: 'EBITDA', v: `₹${Q1.ebitda} cr`, d: 'Q1FY27; ₹28 cr in all of FY26' },
      { k: 'Sales to Reliance', v: '30.6%', d: 'of FY26 revenue' },
      { k: 'EV ÷ forward sales', v: `${n2(evNow.m)}x`, d: `own median ${n2(OWN.med)}x` },
      { k: 'Target (token floor)', v: '{{dcf.tp|inr1}}', d: `before the floor ${rs(PRE.base)}; house rule ₹${n1(RULE.tp)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Resolution plan', 'The plan approved under the Insolvency and Bankruptcy Code (NCLT order of 8-Mar-2019) by which Reliance and JM Financial ARC took control of Alok.'],
      ['Assigned debt', 'The ₹17,384 cr of old bank loans that the plan transferred to the two resolution applicants. It is still owed by Alok, carries no interest until 14-Sep-2028, and is carried at cost.'],
      ['ARC', 'Asset reconstruction company: a firm that buys bad loans from banks. JM Financial ARC holds its Alok shares and loans as trustee of a trust.'],
      ['OCPS / NCRPS', 'Optionally convertible / non-convertible redeemable preference shares. Both pay a 9% cumulative dividend to Reliance and count as borrowings in the accounts.'],
      ['Cumulative dividend', 'A dividend that, if not paid, adds up and must be paid before ordinary shareholders get anything.'],
      ['Job work', 'Making goods from a customer\'s raw material for a fee. Alok converts Reliance\'s PTA and MEG into polyester yarn and books only the fee as revenue.'],
      ['POY, FDY, DTY, PSF', 'Kinds of polyester yarn and fibre: partially oriented, fully drawn and textured yarn, and staple fibre.'],
      ['PTA and MEG', 'Purified terephthalic acid and mono-ethylene glycol: the two raw materials of polyester, both made by Reliance.'],
      ['Emphasis of Matter', 'A paragraph in which an auditor points readers to a note it considers fundamental, without qualifying its opinion.'],
      ['Going concern', 'The assumption that a company can keep operating and meet its obligations for at least a year.'],
      ['EV/Sales', 'Enterprise value (market value of the shares plus all debt and preference shares, less cash) divided by revenue.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward figure the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Claims ladder', 'The order in which a company\'s value is shared out: lenders first, preference shareholders next, ordinary shareholders last.'],
      ['DCF', 'Discounted cash flow valuation: the present value of the cash a business is expected to generate.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'Revenue +90%; polyester was then sold on a gross basis.',
  'sales@FY24': 'Revenue −21%; polyester moved to job work in March 2024.',
  'sales@FY25': 'First full year of polyester job work: only the conversion fee is revenue.',
  'ebitdaMargin@FY22': 'Best year since the rescue: 7.7%.',
  'ebitdaMargin@FY23': 'Operating loss of ₹79 cr.',
  'ebitdaMargin@FY25': 'Power failures and a tornado at Silvassa cut output (CARE).',
  'pat@FY21': 'Includes −₹3,891 cr of exceptional items (Screener).',
  'otherIncome@FY25': 'Includes ₹93 cr of exceptional gains (insurance, property sales).',
  'otherIncome@FY26': 'Includes ₹65 cr of exceptional gains.',
  'interest@FY24': 'Preference dividend on ₹3,300 cr from 2-Jan-2024 is booked here.',
  'cfo@FY24': 'Trade payables fell from ₹1,625 cr to ₹489 cr.',
  'cfo@FY26': 'Mostly a ₹362 cr release of working capital (standalone).',
  'sales@FY27E': 'GAM: divisions +7.5%, half a year of Mileta.',
  'sales@FY28E': 'GAM: divisions +6.7%; Mileta sold.',
  'ebitdaMargin@FY27E': 'GAM: Q1FY27 5.8%; rest of year ~4.1%.',
  'ebitda@Q1FY27': 'Best quarter since FY22; no company commentary.',
  'otherIncome@Q4FY25': 'Includes exceptional gains (FY25: ₹94 cr on property sales; insurance receipts).',
};

module.exports = { risks, glossary, statementNotes };
