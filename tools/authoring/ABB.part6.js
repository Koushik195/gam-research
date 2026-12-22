// ABB India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ABB.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, OWN, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, eps26core, shares } = X;
const peMult = MULT.base;
const ptEps = Math.round(F.sales[2] / 100 * (1 - 0.252) / shares / F.eps[2] * 100); // one point of CY28E EBITDA margin as % of EPS

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong franchise with full order books, at a price that already assumes the margins come back',
  blocks: [
    { callout: `**What you are buying:** ABB group's Indian electrification, motion and automation business: a ₹11,900 cr order backlog, exposure to data centres, rail, metals and buildings, ~₹5,800 cr of net cash, a 50% payout and the parent's technology. Revenue should grow 15-18% a year to CY28E.` },
    { callout: `**What you are paying:** ${n1(price / eps26core)}x our CY26E EPS before the Robotics gain, ${n1(price / F.eps[1])}x CY27E and ${n1(price / F.eps[2])}x CY28E, for ~${Math.round(epsCagr)}% EPS growth a year from CY25. Before 2024 the market paid ~45x forward earnings for this company; it has paid 74-95x since. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is ${n0(medTp - X.V.tp)} below the street median of ₹${n0(medTp)}, because our margins and the house multiple are both lower.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['EBITDA margin back above 15% by mid-2027 as price increases stick and metal costs ease', 'Medium', 'Quarterly material cost (% of revenue) and segment margins'],
      ['Data-centre and rail orders keep the backlog growing 20%+ with better pricing', 'Medium-high', 'Quarterly orders, book-to-bill, large-order mix'],
      ['Less value leaking to the group (fees, sourcing, offshore booking of Indian orders)', 'Low', 'Related-party notes; the gap between group and ABB India order growth'],
      ['GAM Research adopts the post-break window for re-rated stocks', 'n.a.', `Post-Jan-2024 window gives ${ALT.postBreak}x and ₹${n0(altTp.postBreak)}: a BUY, not a SELL`],
      ['A de-rating that brings the price near our base', 'n.a.', `We would turn positive below ₹${n0(buyBelow)} (BUY threshold on our target)`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Metal prices and the rupee stay adverse; large fixed-price orders lose money', 'Medium', `Each point of CY28E EBITDA margin ≈ ${ptEps}% of CY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Data-centre and private capex ordering slows after the 2025-26 burst', 'Medium', 'Revenue growth falls toward 10%'],
      ['Parent takes more value (royalty, services, sourcing, group booking of Indian orders)', 'Medium', 'Margin dilution not visible in segment data'],
      ['Competition from Indian makers and global peers in switchgear, motors and drives', 'Medium', 'Price increases do not stick'],
      ['Leadership transition (new MD from 1-Jan-2027, CFO seat open)', 'Low', 'Execution and pricing discipline'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with a clear flag. ABB India is a good company with full order books. But the rule's ${n1(OWN.med)}x median (on EPS before one-offs) and our below-street margins give {{dcf.tp|inr}}. ${ruleText} We would turn positive below ₹${n0(buyBelow)}; the rating becomes HOLD between ₹${n0(sellAbove)} and ₹${n0(buyBelow)}. If the market keeps paying the post-2024 multiple and margins recover as the street expects, the stock can do well; that is the bet a buyer at ₹${n0(price)} is making.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LV / MV', 'Low voltage (up to 1 kV) / medium voltage (1-36 kV) electrical equipment.'],
      ['Switchgear', 'Breakers, panels and switches that control and protect electrical circuits.'],
      ['Drives', 'Electronics that control the speed of electric motors (variable-speed drives).'],
      ['Traction / propulsion', 'Electrical equipment that powers trains: converters, traction motors, controls.'],
      ['Flow business', 'Standard products sold through channel partners at list prices, as opposed to bid projects.'],
      ['Base / large orders', 'ABB\'s split of orders below / above USD 15 million.'],
      ['Backlog / book-to-bill', 'Orders received but not yet billed / orders divided by revenue.'],
      ['QCO', 'Quality control order: an Indian rule requiring BIS certification for certain products; ABB imported material to bridge gaps.'],
      ['Royalty / trade-mark fee', 'Fees ABB India pays ABB group for technology and for using the ABB name.'],
      ['Slump sale', 'Sale of a whole business for a lump sum, without valuing assets one by one.'],
      ['Discontinued operations', 'A business sold or held for sale; its profit and the sale gain are reported separately.'],
      ['Forward P/E', 'Share price ÷ the next full calendar year\'s EPS (December year-end).'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: a quarter of CY27E plus three quarters of CY28E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the 2024 re-rating), which makes a long historical median less representative.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@CY20': '-20%: COVID lockdowns; also the first year without the Power Grids business (demerged 2019).',
  'pat@CY21': 'Includes ₹121 cr of exceptional gains (Dodge business sale ₹47 cr, property ₹75 cr).',
  'pat@CY22': 'Includes ₹339 cr of exceptional gains (turbocharger business sale ₹293 cr; TISIPL shares ₹40 cr).',
  'ebitdaMargin@CY24': '19.0%: peak, on volumes, pricing and low metal costs.',
  'sales@CY25': 'Continuing operations (sum of the restated quarters, ex-Robotics); first reported ₹13,203 cr incl. Robotics ₹701 cr. Growth vs CY24 incl. Robotics; +6.5% like for like.',
  'otherIncome@CY25': 'Interest on bank deposits ₹313 cr, on tax refunds ₹35 cr, plus Robotics profit for the year (~₹50 cr, shown here as discontinued).',
  'pat@CY25': '-11%: margins fell (material cost, labour-code charge of ₹65 cr).',
  'sales@Q2CY26': '+21%: Electrification +30.9%, Motion +16.6%, Automation +6.5%.',
  'opm@Q2CY26': '12.6% incl. a forex gain worth ~1.7% of revenue; material cost 63% of revenue.',
  'otherIncome@Q1CY26': 'Shown before the Robotics sale: Screener adds ₹1,442 cr of discontinued profit (other income ₹1,541 cr; net profit ₹1,784 cr).',
  'otherIncome@CY26E': 'Includes the Robotics gain, ₹1,658 cr before tax.',
  'pat@CY26E': `Includes ~₹1,442 cr Robotics gain after tax; EPS before the gain ₹${eps26core.toFixed(1)}.`,
};

module.exports = { risks, glossary, statementNotes };
