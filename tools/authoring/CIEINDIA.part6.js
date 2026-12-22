// CIE Automotive India report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CIEINDIA.ctx');
const { F, n0, n1, price, OWN, MULT, rating, sepNow, buyBelow, sellAbove, epsSep } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a dependable business at a fair-to-cheap price; ${rating}, but only just`,
  blocks: [
    { callout: '**What you are buying:** a multi-process Indian auto-component maker with a strong Mahindra link, a European forging arm that has been restructured back to ~15% margins, net cash, steady free cash flow and a conservative Spanish parent. What you are not buying: fast growth (India has lagged its market and peers), pricing power, or full control of the cash (part of it is lent to the parent).' },
    { callout: `**What you are paying:** ${n1(price / F.eps[1])}x our CY27E and ${n1(sepNow)}x our Sep-28E EPS of ₹${n1(epsSep.base)}. The stock's own forward P/E median since 2021, on EPS before one-offs, is ${n1(OWN.med)}x; after the auto-component sector's de-rating we pay ${MULT.base}x, which gives {{dcf.tp|inr}} ({{dcf.upside|chg}}). That clears our +15% BUY line by a small margin: BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)}. The case does not need a re-rating, only that EPS grows ~12% a year as we model.` },
    { exhibit: { type: 'table', title: 'Risks', head: ['Risk', 'Likelihood', 'What it would do', 'What we watch'], wide: [2], rows: [
      ['India growth stays below the market (exits, exports, customer mix)', 'Medium', 'Each 3pp less India growth a year cuts CY28E EPS by ~7%', 'India sales growth vs CIE\'s weighted market each quarter'],
      ['Europe needs more restructuring (EV shift, Chinese competition)', 'Medium', 'A repeat of CY25 (−1.5pp Europe margin) costs ~₹1/share', 'Europe margin, euro sales, one-off costs'],
      ['Mahindra slows or dual-sources', 'Low-Medium', '~32% of India sales; UV and tractor cycles hit both', 'Mahindra volumes and CIE\'s share of new models'],
      ['Cash pool: parent credit or larger lending', 'Low', '₹865 cr at Jun-26 (~6% of market value) at risk if CIE S.A. weakens', 'Loans to related parties each half; CIE S.A. results and rating'],
      ['Euro falls back', 'Medium', 'A 5% weaker euro cuts EPS ~1.5%', '₹/€ (₹108 assumed)'],
      ['Commodity and energy costs', 'Medium', 'Pass-through with a one- to two-quarter lag; Q2CY26 lost ~80bp in India', 'Steel, aluminium, gas and power prices'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would change our view', head: ['Trigger', 'Direction', 'What we watch'], wide: [2], rows: [
      ['India growth back above the market with the new capacity (iron castings export line, presses)', 'More positive', 'Q3-Q4 CY26 India growth vs ~16% market'],
      ['A higher payout, a buyback or the cash pool wound down', 'More positive', 'The CY26 dividend (declared with the CY26 results), related-party loans'],
      [`Price above ~₹${n0(sellAbove)}`, 'Downgrade to HOLD, then SELL', 'Our rating rule on the target'],
      ['Another round of European restructuring or a weaker euro', 'More negative', 'Europe margin below 14%'],
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CY26, CY27E', 'Calendar years (January-December), CIE\'s financial year since 2016. E = GAM estimate. Q2CY26 = April-June 2026.'],
      ['Sep-28E EPS', 'Our EPS for the twelve months to September 2028: ¼ of CY27E plus ¾ of CY28E. The year the market will be pricing in a year\'s time.'],
      ['EPS before one-offs', 'The company\'s recurring PAT (continuing operations, before exceptional items) per share; leaves out the German forgings write-down (CY22) and sale gain (CY23).'],
      ['Forging', 'Shaping hot steel by pressing or hammering it in dies: crankshafts, steering and gearbox parts.'],
      ['Stamping', 'Pressing steel sheet into body and chassis parts.'],
      ['Casting', 'Pouring molten aluminium or iron into moulds: engine, gearbox and tractor housings.'],
      ['Composites (SMC/BMC)', 'Glass-fibre reinforced plastics moulded into body panels and electrical parts.'],
      ['Cash pool', 'An arrangement where group companies sweep surplus cash into the parent\'s treasury and borrow from it; here between CIE Galfor (Spain) and CIE Automotive S.A.'],
      ['Factoring', 'Selling receivables to a bank for cash before customers pay; "without recourse" means the bank takes the credit risk.'],
      ['PSI 2013', 'Maharashtra\'s Package Scheme of Incentives: state grants linked to investment in backward areas.'],
      ['Sector factor (de-rating)', 'The median change in auto-component peers\' P/E from their own five-year median to today; applied to CIE\'s own median.'],
      ['Screener-basis EBITDA', 'Revenue (incl. other operating income) less operating costs, before other income. The company\'s own EBITDA adds other income.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@CY17': '+21%: first full year of Bill Forge (acquired Sep-2016).',
  'sales@CY18': '+25%: strong demand in India and Europe (incl. the German truck forgings).',
  'sales@CY20': '−23%: Covid.',
  'pat@CY20': '₹106 cr: Covid trough.',
  'pat@CY21': 'After an exceptional deferred-tax charge and losses in the German forgings.',
  'sales@CY22': '+29%: restated to the continuing business (Germany held for sale); India recovery and steel pass-through.',
  'otherIncome@CY22': 'Includes the ₹847 cr loss of discontinued operations (₹923 cr fair-value write-down of the German forgings).',
  'pat@CY22': 'Loss: German write-down. Before one-offs ₹674 cr.',
  'otherIncome@CY23': 'Includes ₹327.5 cr profit of discontinued operations (German sale; ₹209 cr translation reserve recycled).',
  'pat@CY23': 'Before one-offs ₹798 cr.',
  'sales@CY24': '−3%: Europe volumes down; India +2% (segment revenue, old basis with Mexico).',
  'otherIncome@CY24': 'Includes ₹75 cr of state grants (₹66 cr PSI catch-up at CACIL).',
  'interest@CY25': 'Debt largely repaid; ₹426 cr of borrowings left at Dec-25.',
  'sales@CY26E': 'H1 CY26 actual ₹5,233 cr (+12.7%); H2 India +12%, Europe +1% in rupees.',
  'opm@Q2CY26': 'India margin hit (~80bp) by West Asia-linked energy and consumables costs.',
  'pat@Q1CY26': '+21% YoY: Europe restructuring base and a stronger euro.',
};

module.exports = { risks, glossary, statementNotes };
