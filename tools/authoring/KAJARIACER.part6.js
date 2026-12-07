// Kajaria Ceramics report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./KAJARIACER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, LINES, n0, n1, n2, price, MULT, HA, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, EPS_ADJ, sector } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const tpAt = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the tile leader at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple, with a wide range`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest tile maker and best-known tile brand, with 82.7 MSM of capacity in eight plants, 21 MSM more coming in 2027, ~1,800 dealers, net cash and a family that has run it since 1985 and is taking no salary. A small bathware business (now fully owned) and a fast-growing adhesives business. A business whose margin rises when Morbi\'s gas gets dearer than its own, as it did in 2026.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, against a forward median of ${n1(HA.med)}x since 2021. That median was set when the market expected more growth than Kajaria delivered (tile volume +3-6% a year since FY24). Our target needs EPS of ₹${n2(epsSep.base)} in the year to Sep-2028 (about ${n0((Math.pow(F.eps[2] / EPS_ADJ[2026], 1 / 3) - 1) * 100)}% a year from FY26 before one-offs) and a multiple of ${MULT.base}x; at the street's 30-35x the value is ₹${tpAt(30)}-${tpAt(35)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Double-digit volume growth', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27: volume above 10% while realisation holds above ₹380'],
      ['The price gap to Morbi stays narrow', 'Medium', 'Morbi gas prices; Morbi price cuts after restocking'],
      ['New lines start on time at better margins', 'Medium-high', 'Srikalahasti by Mar-2027, Gailpur by Apr-2027; bought-in volume falling'],
      ['Bathware earns a return', 'Low-medium', 'Others segment margin above 10%; Kerovit plant utilisation above 60%'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Gas eases and Morbi cuts prices', 'Medium-high', `Realisation back to ₹360 and margin to ~16%: our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Volume disappoints again', 'Medium', `Each 1% of FY28E tile volume is ~₹${n0(LINES.tiles[1] / 100)} cr of revenue; volumes grew 3-6% a year in FY24-FY26`],
      ['New capacity in a soft market', 'Medium', '21 MSM (+25% of own capacity) from FY28 could force price cuts to fill it'],
      ['The market does not re-rate', 'Medium-high', `At the post-de-rating multiple (${ALT.post12}x) the value is ₹${tpAt(ALT.post12)}, below today's price; at today's ${n1(X.sepNow)}x it is the price`],
      ['Another failed adjacency or control lapse', 'Low-medium', 'Plywood and the Kerovit fraud cost ~₹71 cr of profit in FY25-FY26; the UK venture was closed'],
      ['Housing slowdown', 'Low-medium', 'Tiles follow new homes and renovation with a lag'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Kajaria's own forward median since 2021 (${n1(HA.med)}x) moved by the building-materials peers' ${X.pc1(sector)}. The stock trades at ${n1(X.sepNow)}x. On the street's 30-35x the upside is ~${Math.round((Math.round(30 * epsSep.base) / price - 1) * 100)}-${Math.round((Math.round(35 * epsSep.base) / price - 1) * 100)}%; the DCF and the post-de-rating window are the exceptions.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives HOLD above ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      '**What we would do:** own it while Morbi\'s gas disadvantage lasts, sized for the risk that it ends; the first test is whether Q2-Q3FY27 volume reaches double digits without giving back price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: `volume +${n1(Q1.volumeYoY)}%, realisation +${n1(Q1.realisationYoY)}%` },
      { k: 'EBITDA margin', v: `${n1(Q1.ebitdaMargin)}%`, d: 'Q1FY27; 17.9% in FY26, 13.5% in FY23' },
      { k: 'Price gap to Morbi', v: '<20%', d: 'from ~40% before the 2026 gas shock' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(HA.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MSM', 'Million square metres, the unit tiles are counted in'],
      ['Realisation', 'Tile revenue divided by square metres sold: the average price received'],
      ['Ceramic / PVT / GVT', 'Ceramic wall and floor tiles; polished vitrified tiles (dense, polished); glazed vitrified tiles (vitrified body with a printed glaze, the fastest-growing type)'],
      ['Morbi', 'The tile-making cluster in Gujarat where most Indian tiles are made, largely by small unbranded firms'],
      ['scm', 'Standard cubic metre of natural gas'],
      ['Bought-in (outsourced) tiles', 'Tiles made by other makers to Kajaria\'s specification and sold under its brand'],
      ['Subsidiaries (tiles)', 'Morbi and Telangana plants in which Kajaria holds 59.5-100%'],
      ['Segment result', 'Segment profit after depreciation, before corporate items, other income, interest and tax'],
      ['Exceptional items / one-offs', 'Gains or charges that will not recur (FY26: labour code, fraud, JV loan; FY25: plywood exit)'],
      ['Discontinued operations', 'A business being closed, shown below the line (Kajaria Plywood)'],
      ['Buyback (tender offer)', 'The company buys its own shares from holders who tender them at a fixed price; here 21.5 lakh shares at ₹1,380'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+33%: post-Covid rebound.',
  'ebitdaMargin@FY23': '13.5%: gas price spike hit all plants.',
  'pat@FY23': '−9%: margin squeeze from gas.',
  'ebitdaMargin@FY25': '13.7%: soft demand, bathware and UK losses.',
  'pat@FY25': 'Reported ₹294 cr incl. the ₹48 cr plywood exit loss; continuing EPS ₹21.51.',
  'otherIncome@FY25': 'Screener nets the plywood (discontinued) loss into other income.',
  'ebitdaMargin@FY26': '18.0%: cheaper fuel, cost cuts, unified sales channels.',
  'pat@FY26': 'Includes ₹44 cr of exceptional items (labour code, Kerovit fraud, JV loan); before one-offs EPS ₹33.13.',
  'eps@FY26': 'Reported ₹30.48; shown at ₹30.86 on the 15.71 cr shares left after the July-2026 buyback.',
  'capex@FY26': '₹127 cr: lowest in years; growth came from bought-in tiles.',
  'capex@FY27E': '~₹400 cr guided: two GVT lines (21 MSM) plus maintenance.',
  'eps@FY27E': 'Post-buyback shares; price rises after Morbi\'s gas shock.',
  'otherIncome@Q4FY25': 'Net of plywood exit provisions shown by Screener in other income.',
  'otherIncome@Q3FY26': 'Net of the ₹40 cr exceptional charge (labour code, fraud).',
  'opm@Q4FY26': '19.2%: 11% volume growth and early-March price rises.',
  'sales@Q1FY27': '+20%: realisation +11%, volume +6%.',
  'opm@Q1FY27': '19.6%: prices rose more than gas costs.',
};

module.exports = { risks, glossary, statementNotes };
