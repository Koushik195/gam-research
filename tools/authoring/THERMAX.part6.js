// Thermax report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./THERMAX.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, price, MULT, ALT, altTp, rating, buyBelow, sellAbove, b, epsCagr, medTp, mv } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good industrial franchise at a fair price, if this time the margin comes through',
  blocks: [
    { callout: '**What you are buying:** India\'s leading maker of industrial boilers, heaters and absorption chillers with a growing water, air-pollution and data-centre business, a large-boiler arm entering supercritical power, a resins business, a profitable on-site utility business (TOESL), a renewables platform it wants to sell down (FEPL), a ₹14,045 cr order book and a family promoter with no pledges.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26 to FY29E, with ROE of 11-15%. That needs the legacy losses to stop in FY27 and the EBITDA margin to pass 10%, which it has not done in the twelve years of our data (FY15-26). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Two clean quarters (no legacy charges) with Industrial Infra EBIT above 6%', 'Medium', 'Q2-Q3FY27 segment results'],
      ['FEPL sold down at or above book, cutting debt and capex', 'Medium', 'Partner announcement; deconsolidation terms'],
      ['US data-centre cooling and boiler orders become a repeat business', 'Medium', 'Order announcements; export share of the book'],
      ['Bio-CNG price revision revives ordering at better terms', 'Low-medium', 'Government notification; first new order'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another legacy or Bio-CNG overrun in H2FY27', 'Medium', 'FY27E EPS; credibility; multiple'],
      ['Steel, freight and styrene stay high; Products and Chemicals margins do not recover', 'Medium', 'Each point of group EBITDA margin ≈ 12% of FY28E EPS'],
      ['Private capex or Middle East ordering slows', 'Low-medium', 'Revenue growth halves: the bear case ({{scen.bear.tp|inr}})'],
      ['FEPL finds no partner; Green Solutions keeps borrowing', 'Medium', 'Interest and depreciation drag; ROE stays near 12%'],
      ['Large fixed-price boilers (supercritical) overrun', 'Low-medium', 'Industrial Infra margin'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** BUY, but a cautious one. The stock has fallen from ₹4,306 (31-Jul) to ₹${n0(price)} and now trades below its own five-year forward-P/E median, below the street's median target (₹${n0(medTp)}) and on our numbers at ${n1(price / F.eps[1])}x FY28E. The upside to {{dcf.tp|inr}} is only one point above our BUY line, the all-weekly-close variant of the same rule gives HOLD (₹${n0(altTp.allWeekly)}), and the DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}) says the cash flows do not justify the price. We would add below ₹${n0(buyBelow)} and sell above ₹${n0(sellAbove)}; one more legacy surprise would make us cut the margin path and the rating.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Absorption chiller / heat pump', 'Cooling or heating machines driven by heat (steam, hot water, exhaust) rather than electricity.'],
      ['Supercritical boiler', 'A large power-plant boiler running above water\'s critical pressure, more efficient than older (subcritical) designs.'],
      ['TBWES', 'Thermax Babcock & Wilcox Energy Solutions, Thermax\'s large-boiler subsidiary.'],
      ['TOESL', 'Thermax Onsite Energy Solutions: builds, owns and runs utility plants on customers\' sites and sells the steam, heat or water.'],
      ['FEPL', 'First Energy Pvt Ltd: Thermax\'s wind and solar platform selling power to industrial users (group captive).'],
      ['BOO', 'Build-own-operate: the supplier keeps the asset and sells its output under a long contract.'],
      ['Bio-CNG', 'Compressed biogas made from farm and other waste, sold as a substitute for natural gas.'],
      ['FGD', 'Flue-gas desulphurisation: equipment that removes sulphur dioxide from power-plant exhaust.'],
      ['EPC', 'Engineering, procurement and construction: delivering a whole plant for a fixed price.'],
      ['Cost to complete / loss contract', 'When a fixed-price contract is expected to lose money, the whole expected loss is booked at once.'],
      ['PGTR', 'Performance guarantee test run: the test a plant must pass before the customer accepts it.'],
      ['ZLD, ETP', 'Zero-liquid-discharge and effluent-treatment plants for industrial waste water.'],
      ['Segment PBIT', 'Segment profit before interest, tax, exceptional items and unallocated head-office costs.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-16%: COVID lockdowns; projects and product shipments stalled.',
  'sales@FY22': '+28%: industrial capex recovery.',
  'sales@FY23': '+32%: large Industrial Infra orders taken in FY22 in execution, including the NRL project that later overran.',
  'otherIncome@FY24': 'Includes the ₹75 cr net exceptional gain (land sale ₹126 cr less RCF provision ₹51 cr).',
  'pat@FY24': '+43%: higher margin plus the exceptional gain.',
  'pat@FY25': '-2%: Industrial Infra PBIT halved (Bio-CNG technology costs, legacy projects); no exceptional item.',
  'sales@FY26': '+4%: Industrial Infra -7% on weak Power and Energy Solutions ordering; Products +12%.',
  'otherIncome@FY26': 'Includes most of the ₹61 cr net exceptional gain (RCF provision reversed plus interest, less labour codes).',
  'capex@FY26': '~₹950 cr, mostly Green Solutions BOO assets; CWIP ₹1,442 cr at year end.',
  'cfo@FY25': '₹1,080 cr, 1.7x profit: working capital released.',
  'opm@Q1FY27': '3%: ₹91 cr NRL cost-to-complete charge, ₹300 cr unshipped goods, FEPL loss.',
  'pat@Q1FY27': '₹25 cr owners (₹22 cr group): tax rate 48% on subsidiary losses.',
  'sales@Q4FY26': '₹3,428 cr: the seasonal fourth-quarter peak.',
};

module.exports = { risks, glossary, statementNotes };
