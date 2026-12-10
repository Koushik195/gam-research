// R R Kabel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./RRKABEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, PEW, ALT, rating, buyBelow, sellAbove, epsSep, Q1, sector, tpAt, pc1, AS } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.seg.wc.revenue[1] + F.seg.wc.revenue[2]) / 2 * pp / 100 * tax / F.shares;
const upAt = m => Math.round((Math.round(m * epsSep.base) / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a business on the up at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: '**What you are buying:** one of India\'s five largest wire and cable makers, strongest in branded house wires and in exports (~26% of revenue), now adding cable capacity and finally earning a decent margin (W&C 9.9% in Q1FY27). An FMEG business that has just reached breakeven. Little net debt, self-funded capex, a 20%+ payout, and a Kabra family that owns 61% and has handed over to the next generation.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, against a forward median of ${n1(PEW.med)}x since Jan-2024, and our EPS already sit at the top of the street's range. The price assumes the 10.5% W&C margin target is met and that house wires shrug off UltraTech. At the street's 35-40x the value is ₹${tpAt(35)}-${tpAt(40)} (${upAt(35)}% to ${upAt(40) >= 0 ? '+' : ''}${upAt(40)}%); on the house rule it is {{dcf.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['W&C margin holds 10%+ through Ultravolt\'s first year', 'Medium', 'W&C EBIT margin in Q2-Q4FY27; wire volume growth vs ~12% in Q1'],
      ['Domestic cables reach scale', 'Medium', 'Cable volume >20%; domestic cable margin moving from 6-7% toward 10%; 220kV approvals'],
      ['FMEG stays at or above breakeven', 'Medium', 'Q2FY27 (seasonally weak) and full-year FY27 FMEG EBIT'],
      ['A cheaper price', 'n.a.', `On today's target the rule gives BUY below ~₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Price war in house wires', 'Medium', `Wires are ~73% of W&C and earn the best domestic margin; each 1 point of W&C EBIT margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Copper falls sharply', 'Medium', 'Cuts reported growth and causes inventory losses on ₹1,771 cr of inventory (Mar-2026)'],
      ['Exports disrupted again', 'Medium', 'Middle East ~40% of exports (~12% of revenue); US tariffs; exchange gains reverse if the rupee strengthens'],
      ['FMEG slips back into loss', 'Medium', 'Breakeven was missed once already (Q4FY26); each ₹10 cr of FMEG loss is ~₹0.7 of EPS'],
      ['Group-related dealings', 'Low', '₹163 cr held in Ram Ratna Wires shares; the MD also runs that company'],
      ['The market keeps paying 30x+ forward', 'Medium', `Then our target is too low: at 35x our EPS the value is ₹${tpAt(35)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is R R Kabel's own forward median since Jan-2024 (${n1(PEW.med)}x) moved by the peers' ${pc1(sector)} over the same window. The stock trades at ${n1(X.sepNow)}x Sep-28E. The street's 35-40x gives ${upAt(35)}% to ${upAt(40)}%; the DCF and EV/EBITDA cross-checks are below the price.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the W&C margin (each point in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** the business case has improved a lot and our earnings are not bearish; the problem is the price after a 2.9x run from the Mar-2025 low. We would wait for evidence from the first two quarters of Ultravolt, or a lower price, before buying.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 W&C volume growth', v: `${Q1.volume}%`, d: 'cables >25%, wires ~12%' },
      { k: 'Q1FY27 W&C EBIT margin', v: `${Q1.wcMargin}%`, d: `${Q1.wcMarginPrev}% a year earlier; target 10.5% by FY28` },
      { k: 'Wires share of W&C sales', v: '~73%', d: 'where UltraTech and Adani are entering' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since Jan-2024: ${n1(PEW.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['W&C', 'Wires and cables: house, flexible and industrial wires; power, control, solar and special cables'],
      ['FMEG', 'Fast-moving electrical goods: fans, lighting, switches, switchgear, water heaters and small appliances'],
      ['LV / MV / HV / EHV', 'Low, medium, high and extra-high voltage cables (R R Kabel today makes up to 66kV)'],
      ['Segment EBIT', 'R R Kabel\'s segment result: profit before finance cost and tax, after depreciation and including exchange gains'],
      ['BLDC fan', 'An energy-efficient fan with a brushless DC motor; a premium product'],
      ['Pass-through', 'Copper and aluminium price changes passed on in selling prices, so revenue moves with metal prices'],
      ['Project RRise', 'Management\'s FY26-28 plan: 18% W&C volume CAGR, 25% FMEG growth, 10.5% W&C margin, ₹1,200 cr capex'],
      ['Ultravolt', 'UltraTech Cement\'s wires and cables brand; production started 1-Sep-2026'],
      ['FVOCI', 'Fair value through other comprehensive income: value changes go to equity, not the profit and loss account'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own medians (here since Jan-2024) on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+61%: post-Covid recovery and copper inflation.',
  'ebitdaMargin@FY23': '5.8%: FMEG lost ₹70 cr; copper inflated revenue.',
  'cfo@FY21': '−₹71 cr: inventory build in the Covid year.',
  'sales@FY26': '+28%: W&C volume ~16%, copper prices; FMEG +3%.',
  'pat@FY26': '+58%: W&C margin 8.9% (7.4%); FMEG loss halved to ₹33 cr.',
  'cfo@FY26': '₹295 cr: inventory up ₹760 cr with copper and exports in transit.',
  'sales@FY27E': 'Metal prices ~+30% plus ~17% volume.',
  'sales@Q1FY27': '+54%: W&C volume +17%, metal ~+40%; exports ~29% of revenue.',
  'otherIncome@Q1FY27': '₹49 cr on Screener: exchange gains plus the ₹13.8 cr labour-code reversal.',
  'opm@Q1FY27': '8.9%: W&C 9.9%, FMEG at breakeven.',
};

module.exports = { risks, glossary, statementNotes };
