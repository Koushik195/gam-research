// Havells India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HAVELLS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, HA, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, EPS_ADJ26, sector } = X;
const tax = 1 - 0.255;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple, with a wide range`,
  blocks: [
    { callout: '**What you are buying:** a leading Indian switchgear and wiring-devices brand, a cables and wires business that has grown ~22% a year since FY21, a fan and water-heater franchise, a fast-growing solar business, and Lloyd, a loss-making AC and appliance brand. No debt, ₹2,364 cr of cash and an ₹883 cr solar stake. A family that has run the company for decades and pays out ~40% of profit.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, the lowest forward multiple in our five-year history (median ${n1(HA.med)}x). The market has stopped paying for Havells' past: earnings before one-offs were flat in FY26 (₹${n2(EPS_ADJ26)}) and fell in Q1FY27. Our target needs EPS to grow ~20% a year to FY29E and the multiple to recover to ${MULT.base}x; at the street's 40-45x the value is ₹${tpAt(40)}-${tpAt(45)}, still above today's price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Advertising normalises and margins recover', 'Medium-high', 'Q2FY27 results (due by mid-November 2026): EBITDA margin back above 9%; A&P near 2.7% of revenue'],
      ['Lloyd narrows its loss', 'Medium', 'Contribution margin back to double digits in Q4FY27-Q1FY28; refrigerators and front-load washers ramp up'],
      ['Switchgear exports return', 'Medium-high', 'Segment growth back above 8% and margin above 22%'],
      ['Cable volumes, not just prices', 'Medium', 'Volume growth disclosed on calls; new capacity filled'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Lloyd keeps losing money', 'Medium-high', `Each point of Lloyd margin in FY28E is ~₹${n0(F.seg.lloyd.revenue[1] / 100)} cr pre-tax; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Copper and aluminium fall', 'Medium', 'Reverses the FY26 cable inventory gains and cuts cable revenue'],
      ['New entrants in wires', 'Medium', 'A large cement company is entering house wires; price competition would hit the highest-volume segment'],
      ['Cool summer in 2027', 'Medium', 'FY26 showed the cost: Lloyd -23%, ECD -3%'],
      ['The market does not re-rate', 'Medium-high', `At the 12-month-window multiple (${ALT.post12}x) the value is ₹${tpAt(ALT.post12)}; at today's ${n1(X.sepNow)}x it is the price`],
      ['Goldi Solar fair value', 'Low-medium', 'Valued at ₹883 cr through profit and loss; a fall would hit other income'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Havells' own forward median since 2021 (${n1(HA.med)}x) moved by the peers' ${X.pc1(sector)}. The stock trades at ${n1(X.sepNow)}x. On the street's own multiples the upside is ~${Math.round((Math.round(40 * epsSep.base) / price - 1) * 100)}-${Math.round((Math.round(45 * epsSep.base) / price - 1) * 100)}%, which is also a BUY; the DCF is the exception.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives HOLD above ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      '**What we would do:** accumulate on the de-rating, sized for the risk that Lloyd and advertising keep earnings flat for another year; review after the Q2 and Q3 results.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: 'EBITDA -9%' },
      { k: 'EBITDA margin', v: `${n1(Q1.ebitdaMargin)}%`, d: 'Q1FY27; 9.9% in FY26, 15.2% in FY21' },
      { k: 'Lloyd segment result', v: '−₹214 cr', d: 'FY26; loss in four of five years' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(HA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['ECD', 'Electrical Consumer Durables: fans, water heaters, coolers, kitchen and personal-care appliances, water purifiers'],
      ['Switchgear', 'Circuit breakers (MCBs, RCCBs), distribution boards and switches that protect and control electrical circuits'],
      ['Segment result', 'Segment profit as Havells reports it: after depreciation and the segment\'s own advertising, before corporate costs, interest and tax (an EBIT)'],
      ['Contribution margin', 'Havells\' measure: revenue less materials, manufacturing variables, direct selling variables and depreciation, before advertising and overheads'],
      ['A&P', 'Advertising and sales promotion'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Realignment', 'From Q1FY27 Havells moved water purifiers and grooming into ECD and created a Renewables segment; only FY26 was restated'],
      ['Fair-value gain', 'An accounting gain from revaluing an investment (here the Goldi Solar stake); no cash comes in'],
      ['One-offs', 'Gains or charges that will not recur (FY26: Goldi gain, labour-code provision)'],
      ['BEE rating', 'The Bureau of Energy Efficiency\'s star label for appliances and fans'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '15.2%: cheap inputs and low spending in the Covid year.',
  'sales@FY22': '+33%: post-Covid rebound; cables +46%, Lloyd +35%.',
  'ebitdaMargin@FY23': '9.6%: commodity inflation and a ₹225 cr Lloyd loss.',
  'pat@FY23': '−10%: margin squeeze.',
  'sales@FY25': '+17%: heatwave summer; Lloyd +35%.',
  'otherIncome@FY26': '₹479 cr on Screener\'s basis: includes the ₹283 cr Goldi Solar fair-value gain and is net of the ₹45 cr labour-code charge.',
  'pat@FY26': 'Reported +15%; before one-offs ₹1,483 cr, +1%.',
  'capex@FY26': 'Doubled: cables ₹574 cr, Lloyd ₹458 cr (Ghiloth refrigerator plant).',
  'eps@FY27E': 'Down vs reported FY26 (Goldi gain); +4% vs FY26 before one-offs.',
  'otherIncome@Q4FY26': 'Includes the ₹283 cr Goldi Solar fair-value gain.',
  'pat@Q4FY26': 'Includes the Goldi gain; ~₹470 cr before it.',
  'otherIncome@Q3FY26': 'Net of the ₹45 cr labour-code charge (exceptional).',
  'opm@Q1FY27': '7.2%: advertising doubled to 4.4% of revenue; contribution margin 18.3% vs 19.7%.',
  'sales@Q1FY27': '+19%: cables +27%, Renewables 3.4x, Lloyd +16%; switchgear -3.5%.',
};

module.exports = { risks, glossary, statementNotes };
