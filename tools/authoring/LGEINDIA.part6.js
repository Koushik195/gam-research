// LG Electronics India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./LGEINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, b, n0, n1, n2, price, MULT, PEW, rating, buyBelow, sellAbove, medTp, epsSep, Q1, RP, sectorW, pc1 } = X;
const tax = 1 - 0.256;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a very good business at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on price, not on quality`,
  blocks: [
    { callout: `**What you are buying:** India's No. 1 appliance and television brand, with a third of the washing-machine and refrigerator market, ~60% of OLED TVs, its own compressors, 36,847 outlets, no debt and ₹4,476 cr of cash. Growth drivers are real: an entry range, room ACs from a new plant, exports and service contracts. You are also buying 15% of a company whose royalty, dividend and export markets are decided by an 85% parent that still has to sell at least 10% more.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Since January the market has paid a median ${n1(PEW.med)}x forward (range ${n1(PEW.min)}-${n1(PEW.max)}x); today it pays ${n1(X.fwdNow)}x, near the top, after a 10% jump on Q1 results, while listed peers have de-rated ${pc1(sectorW)} over the same months. The street's median target (₹${n0(medTp)}) needs both 45x+ and FY28E EPS of ₹38-44, which in turn needs margins LG has reached only in a heatwave year.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['H&A margin above 12% without a heatwave', 'Medium', 'Q2 and Q3FY27 against 8.2% and 4.0%; then Q4 against 11.9%. Each point of H&A margin is ~₹2.5 of FY28E EPS'],
      ['Exports and B2B disclosed and growing as claimed', 'Medium', 'Rupee figures; exports toward 10% of revenue; the countries the parent opens to India'],
      ['Sri City on time and on budget', 'Medium-high', 'Compressors in Q3FY27, room ACs in Q4FY27; AC share above 17%'],
      ['Dividends resume', 'Medium', 'A stated payout policy for FY27 onwards'],
      ['A lower price', '–', `Below ~₹${n0(sellAbove)} the rule gives HOLD; below ~₹${n0(buyBelow)}, BUY`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A cool or wet summer in 2027', 'Medium', 'FY26 showed the cost: revenue +1%, margin −3 points, profit −24%. Our bear case has EPS of ₹{{scen.bear.eps.1|n1}} for FY28E'],
      ['Rupee and commodity costs', 'Medium-high', 'About 45% of sourcing is imported; a 5.6% fall in the rupee cost ~1 point of margin in Q4FY26'],
      ['Share sales by the parent', 'High over time', 'At least 10% of the company (about ₹11,700 cr at today\'s price) must be sold to reach 25% public shareholding'],
      ['Royalty increase', 'Low-medium', `Each 0.5 point of revenue is ~₹${n0(F.sales[1] * 0.005)} cr, ~${n1(F.sales[1] * 0.005 * tax / F.pat[1] * 100)}% of FY28E profit. Above 5% of revenue it needs a shareholder vote; below that, only the board`],
      ['Competition in ACs and entry models', 'Medium', 'Voltas, Blue Star, Daikin, Haier and Lloyd in ACs; Samsung and Haier across appliances; entry ranges carry less brand premium'],
      ['Sri City start-up', 'Medium', 'Depreciation and fixed costs arrive in FY28 before full volumes; capital commitments ₹1,964 cr at Mar-2026'],
      ['Tax demands', 'Low', '₹2,110 cr of income-tax claims not provided for'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating is about price.** The same method gives HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)}; the stock was under ₹${n0(sellAbove)} as recently as early August 2026, before the Q1 results.`,
      `**This is an earnings-and-multiple call against a bullish street.** Our FY27E EPS matches the street; our FY28E EPS is 7-20% lower and our ${MULT.base}x is below its 45-50x. If the street's margins arrive, the bull case ({{scen.bull.tp|inr}}) is the right number; we give that less than even odds on a six-year record.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      '**Owners of the stock** hold a business we would be glad to own at a lower price. We would not add at 46x after a 10% jump on one quarter, and we would use strength before the parent\'s next sale to trim.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: 'FY26: +1.0%' },
      { k: 'EBITDA margin', v: `${n1(Q1.ebitdaMargin)}%`, d: 'Q1FY27; 9.8% in FY26, 12.8% in FY25' },
      { k: 'Royalty to the parent', v: `${n2(RP.royaltyPctRevenueFy26)}%`, d: `of FY26 revenue; ₹${n0(RP.royaltyFy26)} cr` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since January: ${n1(PEW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['H&A / HE', 'Home Appliances & Air Solution (refrigerators, washing machines, air conditioners and so on) / Home Entertainment (TVs, monitors, displays): the two reported segments'],
      ['Segment result', 'Segment profit as the company reports it. It calls this "EBIT", but depreciation is not allocated to segments, so it is before depreciation'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Offer for sale (OFS)', 'An IPO in which an existing shareholder sells its shares; the company itself receives no money'],
      ['Royalty', 'Fee paid to LG Electronics Inc. for technology and the LG brand'],
      ['Advance Pricing Agreement (APA)', 'An agreement with the tax department on the prices of transactions with group companies, which ends disputes for the years covered'],
      ['Localisation', 'Share of parts and materials sourced in India rather than imported'],
      ['BEE rating', 'The Bureau of Energy Efficiency\'s star label; standards were tightened from January 2026'],
      ['OLED / QNED', 'Premium television display technologies'],
      ['AMC', 'Annual maintenance contract: a paid service plan after the warranty ends'],
      ['B2B', 'Sales to businesses and institutions: commercial air conditioning, signage and displays'],
      ['Minimum public shareholding', 'The rule that at least 25% of a listed company must be held by the public'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own medians on 30-Sep-2026, measured over the same window as LG\'s history'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': 'Held near FY20\'s level in the Covid year on lower costs.',
  'ebitdaMargin@FY22': '10.2% from 15.6%: costs rose faster than prices.',
  'otherIncome@FY21': 'Low in FY21 (₹33 cr on Screener\'s basis); not explained in our sources.',
  'sales@FY23': '+18%: post-Covid recovery; appliances ₹15,031 cr, entertainment ₹4,834 cr.',
  'sales@FY25': '+14%: heatwave summer; appliances +16.5%.',
  'ebitdaMargin@FY25': '12.8%, the best since FY21: H&A margin 12.8%, HE 15.3%.',
  'pat@FY25': '+46%: margin up 2.4 points on 14% growth.',
  'sales@FY26': '+1%: cool summer, early monsoon and GST-cut deferrals; appliances −0.6%, entertainment +5.7%.',
  'ebitdaMargin@FY26': '9.8% from 12.8%: weak cooling season, rupee and commodity costs, trade promotions, e-waste costs.',
  'pat@FY26': '−24%; includes a one-time tax under the Advance Pricing Agreement and a ₹12.5 cr labour-code charge.',
  'capex@FY26': 'Tripled: Sri City construction (₹657 cr deployed by Mar-2026).',
  'sales@FY27E': 'Guidance: mid-teen growth; Q1 +15.5%.',
  'dep@FY28E': 'First Sri City lines (compressors, room ACs) depreciated for a full year.',
  'pat@Q3FY26': 'Smallest quarter; margin 4.8%; tax rate 41% on the one-time APA tax.',
  'sales@Q3FY26': '−6%: weak ACs and refrigerators after the festive season.',
  'sales@Q4FY26': '+8%: over 1 mn ACs sold; Home Entertainment +20% on the cricket World Cup.',
  'sales@Q1FY27': '+15.5%: every major category in double digits; exports +30%.',
  'opm@Q1FY27': '12.5% vs 11.4%: Home Entertainment margin 19.0% vs 15.7%; appliances flat at 11.5%.',
};

module.exports = { risks, glossary, statementNotes };
