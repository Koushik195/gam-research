// Hitachi Energy India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./POWERINDIA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, MULT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: an excellent business in a boom, priced for the boom to run well past FY29',
  blocks: [
    { callout: `**What you are buying:** India's leading HVDC and high-voltage grid supplier, with world-class technology from its parent, a ₹${n0(Q1.orderBook)} cr backlog (~4x FY26 revenue), revenue +28% in FY26 and +69% in Q1FY27, a margin that has tripled in three years, ₹4,689 cr of cash and no debt, and capacity doubling by end-2028. ROE ${n1(A.roe[b])}% in FY26 and ~25% on our forecasts.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. EPS growth of ~${Math.round(epsCagr)}% a year to FY29E is strong, but the price also assumes margins keep rising, an HVDC award every year and growth well beyond FY29: our ${peMult}x Sep-28E (₹${n1(epsSep.base)}), the stock's own post-break norm after the peers' de-rating, gives {{dcf.tp|inr}}, and the DCF about half the price. A royalty-paying subsidiary with ~29% free float and lumpy orders does not, in our view, deserve more than its own post-break history.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium (₹24,685 at Mar-2026)', 'Share price'],
      ['Margin above 18% for two quarters with gross margin stable', 'Medium', 'Quarterly operational EBITDA and material cost'],
      ['A third large HVDC award (greenfield project under bidding)', 'Medium-High', 'Award within ~6 months of Aug-2026 (management)'],
      ['Lower royalty or group fees as a share of revenue', 'Low-Medium', 'Related-party note in the FY27 annual report'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['HVDC awards slip and transmission ordering stays slow', 'Medium', `Order intake falls; at the bear multiple (${MULT.bear}x) on bear EPS the stock is worth {{scen.bear.tp|inr}}`],
      ['Price competition from Chinese, Korean and new Indian capacity in GIS and transformers', 'Medium', 'Margins revert toward 10-12%'],
      ['Execution of two 6 GW HVDC links at once; consortium dependence on BHEL', 'Medium', 'Delays, cost overruns, liquidated damages'],
      ['Parent decisions: royalty terms, export allocation, related-party pricing', 'Ongoing', 'Margin and growth set partly outside India'],
      ['Valuation de-rating as the cycle matures', 'Medium-High', 'At the street\'s multiples the downside is large if EPS disappoints'],
      ['FX and commodity swings (40% of orders without pass-through)', 'Low-Medium', 'Quarterly noise (₹60 cr FX loss in Q1FY27)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n0(medTp)}; the gap is about half multiple (60-75x vs our ${peMult}x) and half EPS (our FY28E ~9% below the street).`,
      `**Biggest swing factors:** margin and the window. Each 1pp of FY28-29E EBITDA margin is ~₹${n0(F.sales[1] * 0.01 * 0.748 / F.shares)}-${n0(F.sales[2] * 0.01 * 0.748 / F.shares)} of EPS, ~₹${n0(Math.round(peMult * (F.sales[1] + F.sales[2]) / 2 * 0.01 * 0.748 / F.shares / 5) * 5)} a share at ${peMult}x. The house since-2021 window would give ₹${n0(altTp.since21)} (HOLD); no sector move ₹${n0(altTp.noMove)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order backlog, 30-Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: '~4x FY26 revenue' },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: '5.6% in FY23' },
      { k: 'Royalty + group fees, FY26', v: '₹602 cr', d: '~7% of revenue' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since the break: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['HVDC (LCC / VSC)', 'High-voltage direct current: long-distance links with converter stations at each end. LCC (line-commutated) suits bulk power; VSC (voltage-source) suits cities, offshore wind and weak grids.'],
      ['GIS / AIS / GIB', 'Gas-insulated and air-insulated switchgear (the switching and protection equipment in a substation); gas-insulated busbar.'],
      ['ICT', 'Inter-connecting transformer between two transmission voltages (e.g. 765/400 kV).'],
      ['BESS / PCS', 'Battery energy storage system; power conversion system (the inverter linking batteries to the grid).'],
      ['SCADA / CRP-SAS', 'Grid control software; control-and-relay panels and substation automation systems.'],
      ['TBCB', 'Tariff-based competitive bidding: transmission projects awarded to the developer bidding the lowest tariff.'],
      ['Order backlog (OBL) / inflow', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Operational EBITDA', 'The company\'s profit measure: EBITDA excluding unrealised FX and commodity timing differences, restructuring and some non-operating items.'],
      ['Royalty / technology fee', 'Payment to the parent for using its designs and know-how (₹241.85 cr in FY26).'],
      ['Related-party transaction (RPT)', 'A deal with a group company; material RPTs need shareholder approval.'],
      ['QIP', 'Qualified institutions placement: a share sale to institutions (Mar-2025, ₹2,520.82 cr).'],
      ['15-month FY22', 'The 2021-22 financial period ran Jan-2021 to Mar-2022 when the year-end moved from December to March.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Turnaround rule', 'House rule: when EPS breaks structurally upward, the stock\'s own multiple is measured from the break, with the peers\' move over the same window.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value ÷ EBITDA; discounted cash flow at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Dec20': '+6%: Covid year; calendar 2020.',
  'pat@Dec20': '−39%: Covid, old low-margin orders.',
  'sales@FY22': '15 months (Jan-2021 to Mar-2022); 12-month comparative ₹3,927 cr.',
  'pat@FY22': '15 months; 12-month comparative ₹163.9 cr.',
  'pat@FY23': '₹94 cr: commodity inflation on fixed-price orders; margin 5.6%.',
  'sales@FY25': '+22%; Khavda-Nagpur HVDC booked (Q3).',
  'pat@FY25': '2.3x: margin recovery; QIP in March (₹2,521 cr).',
  'cfo@FY25': '₹1,494 cr: customer advances and payables.',
  'sales@FY26': '+28%; HVDC ~₹1,100 cr; Bhadla-Fatehpur booked (Q1).',
  'pat@FY26': '2.6x: margin 15.6%; ₹238 cr interest on QIP and other cash; ₹54 cr labour-code charge.',
  'capex@FY26': '₹510 cr: start of the ₹4,000 cr programme.',
  'opm@Q1FY25': '3.6%: legacy orders, weak Q1.',
  'opm@Q2FY26': '16%: repriced orders, operating leverage.',
  'sales@Q1FY27': '+69% on a weak Q1FY26; HVDC still small.',
  'opm@Q1FY27': '14.6% incl. a ₹36 cr unrealised FX loss (16.0% operational).',
  'sales@FY27E': 'GAM: +39% (base +28%, HVDC ₹2,300 cr).',
  'ebitdaMargin@FY27E': 'GAM: 16.5% Screener basis.',
};

module.exports = { risks, glossary, statementNotes };
