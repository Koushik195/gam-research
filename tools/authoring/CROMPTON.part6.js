// Crompton Greaves Consumer Electricals report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CROMPTON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, HA, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, EPS_ADJ26, sector } = X;
const tax = 1 - 0.269;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a leading franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple, and on the street's`,
  blocks: [
    { callout: '**What you are buying:** India\'s leading ceiling-fan and residential-pump brand, with water heaters, coolers and small appliances; a lighting business that has started growing again; new lines in solar and wires; and 75% of Butterfly, a kitchen-appliance maker that has earned little since it was bought. No debt, ~₹956 cr of net cash, negative working capital, ~35% payout. Professional management, no promoter.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, the lowest forward multiple in five years (median ${n1(HA.med)}x on EPS before exceptional items). The market has stopped paying for a growth story that has not shown up in earnings: EPS before exceptional items was ₹9.34 in FY22 and ₹${n2(EPS_ADJ26)} in FY26. Our target needs EPS to grow ~19% a year to FY29E and the multiple to recover to ${MULT.base}x; at the street's 28-32x the value is ₹${tpAt(28)}-${tpAt(32)}, still well above today's price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Q2 delivers on "started very well"', 'Medium-high', 'Q2FY27 results (due by mid-November 2026): ECD growth in double digits with rooftop revenue recognised; EBITDA margin above Q2FY26\'s 8.2%'],
      ['ECD margin recovers', 'Medium', 'Segment EBIT margin back to 15% in a full year; BLDC and premium fans growing without price cuts'],
      ['Butterfly keeps growing', 'Medium', 'Double-digit growth at a 7%+ margin; progress on a merger that simplifies the structure'],
      ['Cash returned', 'Medium', 'A buyback within the ~35% payout goal; no new large acquisition'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A cool or short summer in 2027', 'Medium', 'FY26 showed the cost: ECD +1.4%, margin 13.3%; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n2}}'],
      ['Copper and steel stay high, rivals do not follow price rises', 'Medium', 'Q1FY27: ~₹200 cr of sales lost and material margin −100bp; each point of EBITDA margin in FY28-29E is ~₹' + n0(tpPerPp(1)) + ' a share at our multiple'],
      ['Solar execution and payments', 'Medium', 'Rooftop revenue recognised only on installation; government receivables lengthen working capital (receivables +55% in FY26)'],
      ['Another acquisition or new-category losses', 'Low-medium', 'Butterfly cost ~₹1,914 cr for ~₹57 cr of EBIT; wires and Rhion are early-stage'],
      ['The market does not re-rate', 'Medium-high', `At the 12-month-window multiple (${ALT.post12}x) the value is ₹${tpAt(ALT.post12)}; at today's ${n1(X.sepNow)}x it is the price`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Crompton's own forward median since 2021 on EPS before exceptional items (${n1(HA.med)}x) moved by the peers' ${X.pc1(sector)}. The stock trades at ${n1(X.sepNow)}x. On the street's own multiples (28-32x) the upside is ~${Math.round((Math.round(28 * epsSep.base) / price - 1) * 100)}-${Math.round((Math.round(32 * epsSep.base) / price - 1) * 100)}%, and the DCF (₹${n0(X.mv('dcf').value)}) is also above the price: the BUY does not depend on our multiple, the size of the upside does.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives HOLD above ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      `**What we would do:** buy, sized for the risk that the multiple stays near today's level; the street median target (₹${n0(medTp)}) is a more modest first milestone. Review after the Q2FY27 results and the 2027 summer.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: 'profit +15%' },
      { k: 'ECD EBIT margin', v: '13.5%', d: 'Q1FY27; 19.7% in FY21' },
      { k: 'Butterfly impairment', v: '₹716 cr', d: 'Q4FY26; FY26 EPS −₹3.76 reported, ₹7.70 before' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(HA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ECD', 'Electric Consumer Durables: Crompton\'s main segment (fans, pumps, water heaters, coolers, kitchen appliances, solar rooftops, wires)'],
      ['BLDC fan', 'A fan with a brushless DC motor: uses about half the electricity of a regular fan and costs more'],
      ['BEE 2.0', 'The Bureau of Energy Efficiency\'s tighter star-label rules for fans, in force from 1-Jan-2026'],
      ['Segment result', 'Segment profit as Crompton reports it: after the segment\'s own depreciation, before corporate costs, interest and tax (an EBIT)'],
      ['Impairment', 'Writing down an asset (here the goodwill and brands from the Butterfly purchase) to what it is now judged to be worth; no cash leaves the company'],
      ['Goodwill', 'The part of an acquisition price above the fair value of the assets bought'],
      ['Exceptional items', 'Large charges or gains the company reports separately because they will not recur (FY26: impairment, restructuring, labour codes)'],
      ['Minority interest', 'The share of a subsidiary\'s profit that belongs to its other shareholders (25% of Butterfly)'],
      ['A&P', 'Advertising and sales promotion'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Negative working capital', 'Suppliers fund more than the stock and receivables: the business releases cash as it grows'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '15.0%: cheap inputs and low spending in the Covid year.',
  'pat@FY21': 'Includes a ₹77 cr write-back of earlier years\' tax (AR FY22).',
  'sales@FY23': '+27%: first full year of Butterfly (₹1,056 cr).',
  'dep@FY23': '₹116 cr from ₹42 cr: amortisation of Butterfly brands and other acquired intangibles.',
  'ebitdaMargin@FY24': '9.8%: BLDC competition, brand spend and a Butterfly reset (segment margin 0.9%).',
  'ebitdaMargin@FY25': '11.5%: hot summer; ECD margin 15.4%.',
  'otherIncome@FY26': '−₹691 cr on Screener\'s basis: ₹66 cr of other income less ₹756 cr of exceptional items (Butterfly impairment ₹716 cr).',
  'pat@FY26': 'Loss of ₹242 cr to shareholders; ₹496 cr before exceptional items (EPS ₹7.70).',
  'eps@FY26': '−₹3.76 reported; ₹7.70 before exceptional items.',
  'eps@FY27E': '+21% vs FY26 before exceptional items.',
  'otherIncome@Q2FY26': 'Net of ₹20 cr Vadodara restructuring (exceptional).',
  'otherIncome@Q3FY26': 'Net of ₹20 cr labour-code charge (exceptional).',
  'otherIncome@Q4FY26': 'Net of the ₹716 cr Butterfly impairment (exceptional).',
  'pat@Q4FY26': 'Loss of ₹534 cr to shareholders after the impairment; ₹172 cr before exceptional items (company).',
  'sales@Q1FY27': '+12%: ECD +10.6% (~₹200 cr lost to supply gaps), Lighting +15%, Butterfly +14%.',
};

module.exports = { risks, glossary, statementNotes };
