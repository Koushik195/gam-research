// Polycab India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./POLYCAB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector, tpAt, pc1 } = X;
const tax = 1 - 0.26;
const tpPerPp = pp => MULT.base * (F.seg.wc.revenue[1] + F.seg.wc.revenue[2]) / 2 * pp / 100 * tax / F.shares;
const upAt = m => Math.round((Math.round(m * epsSep.base) / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best cable franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest wires and cables maker (30-31% of the organised market on its own estimate), with the widest dealer network, 26 plants, net cash of ~₹4,000 cr and 20-24% ROE; a fans, lights, switches and solar-inverter business that has just turned profitable; and a government-projects arm with a ₹10,900 cr order book. Run by the founding family, which still owns 61.5%.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, above Polycab's own forward median since 2021 (${n1(FM.median)}x) and close to its post-2023 median (~35x). EPS growth of ~16% a year in FY27-29E, with W&C margins drifting towards guidance, does not need a 30x+ multiple on the house rule. At the street's 40-45x the value is ₹${tpAt(40)}-${tpAt(45)} (+${upAt(40)}% to +${upAt(45)}%).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume growth back in double digits', 'Medium', 'Q2-Q3FY27 W&C volume after the July price cut; management\'s 1.5x-market claim'],
      ['Ultravolt fails to move prices', 'Medium', 'Dealer margins and Polycab\'s house-wire pricing through FY27; Polycab\'s share update after FY27'],
      ['EHV and exports deliver', 'Medium', 'EHV plant on time (end-2026) and first orders; exports back above 5% of revenue'],
      ['FMEG holds 6%+ EBIT outside summer', 'Medium', 'Q2 and Q3FY27 FMEG margins'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Copper and aluminium fall', 'Medium', 'Cuts reported revenue growth and causes inventory losses; Q1FY27 showed the start (price cut 3-4%)'],
      ['Price war in house wires', 'Medium', `Each 1 point of W&C EBIT margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Working capital normalises', 'High', 'Acceptances unwind; ₹2,500-3,000 cr of cash goes back into inventory and receivables; interest rises'],
      ['Tax appeals', 'Low', 'A higher-court reversal of the search additions; AY2024-25 ₹57.6 cr demand'],
      ['Government capex slows', 'Low-medium', 'T&D, railways and BharatNet/RDSS drive cables and EPC'],
      ['The market keeps paying 35-40x', 'Medium-high', `Then the target is too low: at the post-2023 rule the value is ₹${tpAt(ALT.post)}, at 40x ₹${tpAt(40)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Polycab's own forward median since 2021 (${n1(FM.median)}x) moved by the peers' ${pc1(sector)}. The stock trades at ${n1(X.sepNow)}x Sep-28E. The street's 40-45x gives upside of ~${upAt(40)}-${upAt(45)}%, a BUY on its numbers; the post-2023 window and both cross-checks agree with us that the price is full.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the W&C margin (each point in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** a quality business we would own on a de-rating; at today\'s price we would reduce, watching Ultravolt\'s pricing and Q2FY27 volumes before adding.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: 'W&C volume only low-mid single digit' },
      { k: 'W&C share (organised)', v: '30-31%', d: 'FY26; 18% at listing (company estimate)' },
      { k: 'FMEG EBIT margin', v: `${n1(Q1.fmEbitMargin)}%`, d: 'Q1FY27; -2.3% in FY25' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['W&C', 'Wires and cables: house wires (inside buildings) and cables (power, control, instrumentation, solar, fibre)'],
      ['FMEG', 'Fast-moving electrical goods: fans, lights, switches, switchgear, conduits, solar inverters, pumps'],
      ['EPC', 'Engineering, procurement and construction: turnkey projects (here power distribution and rural fibre)'],
      ['EHV', 'Extra-high-voltage cables (above 220kV) used in power transmission; about half of Indian demand is imported'],
      ['RDSS / BharatNet', 'Government schemes to upgrade power distribution and to connect villages with optical fibre'],
      ['Segment EBIT', 'Polycab\'s segment result: after depreciation, including non-finance other income, before finance costs and tax'],
      ['Acceptances', 'Supplier invoices paid through bank letters of credit; Polycab pays interest on them; they sit with trade payables'],
      ['Pass-through', 'Copper and aluminium price changes are passed on in selling prices within weeks, so revenue moves with metal prices'],
      ['Channel vs institutional', 'Sales through distributors and dealers vs direct sales to project owners won in tenders'],
      ['Project Spring', 'Polycab\'s FY26-30 plan: growth targets, margin ranges, capex and payout'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock inside the history we use'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+39%: post-Covid rebound and metal-price inflation.',
  'ebitdaMargin@FY22': '10.4%: copper and aluminium spiked faster than prices; FMEG margin fell to 1.6%.',
  'ebitdaMargin@FY24': '13.8%: price discipline and mix; FMEG lost ₹94 cr (JV impairment, inventory provisions).',
  'sales@FY26': '+29%: W&C volume +18%, the rest metal prices and 18-19% price rises in Jan-Mar 2026.',
  'cfo@FY26': '₹3,811 cr: acceptances rose from ₹1,306 cr to ₹4,266 cr (supplier credit).',
  'capex@FY26': '₹1,481 cr: W&C capacity incl. the EHV plant; ~96% in W&C.',
  'pat@FY26': 'After ₹36 cr of minorities (Dowells, Tirupati Reels).',
  'sales@FY27E': 'H1 carries high metal prices; growth slows from Q3 on a +53% base.',
  'ebitdaMargin@FY29E': 'W&C EBIT margin faded to 12.6% as Ultravolt adds capacity.',
  'sales@Q3FY26': '+46%: W&C volume ~+40% (management).',
  'opm@Q1FY27': '13.8%: gross margin -300bp on metal costs; FMEG EBIT 8%.',
  'sales@Q1FY27': '+39%: W&C +39% (volume low-mid single digit), FMEG +71%, EPC -11%.',
  'otherIncome@Q1FY27': '₹105 cr: ₹74 cr of gains on redeeming funds.',
};

module.exports = { risks, glossary, statementNotes };
