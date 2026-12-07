// Amber Enterprises report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./AMBER.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, OWN, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, AS } = X;
const own = 1 - AS.taxRate[1] / 100; // share of PBT kept by owners
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * own / F.shares;
const at = m => n0(Math.round(m * epsSep.base / 5) * 5);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a capable manufacturer with thin returns; ${rating} on the house rule, with a flag`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest contract maker of room ACs and AC components, an electronics group being built around PCB assembly, bare PCBs and industrial products, a railway-parts niche with a ₹2,750 cr order book, and from FY28 an Oppo phone line. You are also buying a seasonal, weather-driven core with no pricing power, a heavy PCB capex programme, minority partners who own ~40% of the electronics hub, and a record of one-off losses.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS; ${n1(X.trailAdj)}x FY26 EPS before one-offs. Against its own five-year history (median ${n1(OWN.med)}x forward) that is below normal, because our forecast has EPS more than doubling by FY28E. The house rule (${n1(OWN.med)}x × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, above the street median of ₹${n0(medTp)}. EV/EBITDA (₹${n0(X.mv('ev').value)}) and DCF (₹${n0(X.mv('dcf').value)}) are lower, close to the street. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A hot FY28 summer and RAC growth above 15%', 'Medium', `Each 0.1pp of group EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(0.1))} a share at ${MULT.base}x`],
      ['Bare-PCB margins back to 15-16% and Hosur ramping', 'Medium-high', 'Q3FY27 electronics margin; Hosur trial from Sep/Oct-2026'],
      ['Oppo on time, exports and a mobile incentive', 'Medium', 'Q4FY27 trial production; revenue basis; PLI/ECMS draft guidelines'],
      ['An IL JIN fund-raise that cuts group debt', 'Medium', 'Size, price and dilution of the up-to-₹5,000 cr raise'],
      ['A lower price', '–', `Above ~₹${n0(buyBelow)} the rule no longer gives BUY; above ~₹${n0(sellAbove)} it gives SELL`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The market keeps paying the street\'s 40-46x', 'Medium-high', `~₹${at(40)}-${at(46)} on our Sep-28E EPS: HOLD territory, not BUY`],
      ['Another cool summer or brands insourcing', 'Medium', 'Consumer Durables growth and margin below plan; operating leverage cuts EPS hard (bear case {{scen.bear.tp|inr}})'],
      ['Minorities larger than we assume', 'Medium', 'Each +5pp of minority share of PAT cuts EPS ~6%; the IL JIN raise could add more'],
      ['Capex overruns or slow PCB ramp', 'Medium', 'Depreciation and interest arrive before profit; net debt already ₹1,225 cr (Jun-2026)'],
      ['Copper and laminate inflation', 'Medium', 'Fixed-price railway tenders and the two-quarter PCB lag squeeze margins'],
      ['More one-offs or audit issues', 'Low-medium', 'FY26 qualified consolidated opinion; Ascent put; IL JIN fire'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target, because that is what the house rule gives: Amber's own five-year forward multiple (${n1(OWN.med)}x) cut for the sector's de-rating. We hold that view loosely. The target sits above every broker and both cross-checks, and it needs two things at once: the FY28 plan delivered (EPS ₹{{F.eps.1|num}}) and the market returning to its five-year habit. If minorities, interest or a weak summer push FY28E EPS down, or the market keeps the 40-46x the street uses, fair value is closer to ₹${at(40)}-${at(46)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['RAC', 'Room air-conditioner (split or window), as opposed to commercial ACs (cassette, tower, ductable)'],
      ['OEM / ODM', 'OEM: the brand designs, the manufacturer builds. ODM: the manufacturer designs the product and sells it to the brand (higher margin)'],
      ['EMS / PCB / PCBA', 'Electronics manufacturing services; printed circuit board (the bare board); PCB assembly (the board with components mounted)'],
      ['HDI PCB / CCL', 'High-density interconnect PCB (used in phones); copper-clad laminate, the main raw material of a bare PCB'],
      ['ECMS / PLI', 'Electronics Component Manufacturing Scheme (capex and output support for components); Production Linked Incentive'],
      ['RDSO', 'Research Designs and Standards Organisation: approves products for Indian Railways'],
      ['QIP', 'Qualified institutions placement: a share sale to institutional investors'],
      ['CCPS', 'Compulsorily convertible preference shares: became equity in IL JIN for its private-equity investors'],
      ['Put liability', 'An obligation to buy a minority holder\'s shares at an agreed price; settling it can create a gain or loss'],
      ['PPA', 'Purchase price allocation: re-valuing an acquired company\'s assets (inventory, intangibles) at fair value'],
      ['Non-controlling interest (NCI) / minorities', 'The share of a subsidiary\'s profit or equity that belongs to its other shareholders, not to Amber\'s'],
      ['Operating EBITDA (company)', 'Amber\'s divisional EBITDA, before ESOP cost, share of JV results and non-operating items'],
      ['EPS before one-offs', 'Profit to owners per share after adding back the Shivaliks JV losses and loan write-off (FY25-26); our basis for history'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; the 12 months to September 2028 (half FY28E, half FY29E)'],
      ['DCF / FCFF / Ke', 'Discounted cash flow; free cash flow to the firm; cost of equity'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '−24%: Covid lockdowns in the AC season.',
  'sales@FY23': '+65%: post-Covid AC demand; Electronics ₹1,125 cr.',
  'sales@FY24': '−3%: weak summer; Consumer Durables −7%.',
  'sales@FY25': '+48%: hot summer (Consumer Durables +46%); Electronics +77%.',
  'pat@FY25': '₹244 cr to owners; ₹269 cr before the ₹26 cr Shivaliks JV loss.',
  'sales@FY26': '+22% while the RAC industry was flat: Electronics +49% (Power-One, Unitronics, Shogini), Consumer Durables +14%.',
  'pat@FY26': '₹178 cr to owners after ₹112 cr of Shivaliks losses and write-off and ₹49 cr minorities; ₹289 cr before one-offs.',
  'capex@FY26': '₹1,295 cr (Screener): PCB plants, Sidwal Faridabad, Sri City; acquisitions extra.',
  'otherIncome@FY26': 'Net of a ₹39 cr exceptional loss; normal other income ₹120 cr (₹82 cr deposit interest).',
  'sales@FY28E': 'Includes ~₹8,800 cr of Oppo phones (8 mn units) from Q1FY28.',
  'ebitdaMargin@FY28E': 'Mix: phones at ~1.8% EBITDA dilute the group margin.',
  'pat@FY27E': 'No exceptional items forecast; tax plus minorities 38.5% of PBT.',
  'otherIncome@Q3FY26': 'Net of a ₹103 cr exceptional loss linked to the Shivaliks JV and the labour code; FY26 exceptional items net to ₹39 cr after a ₹64 cr credit in Q4.',
  'otherIncome@Q4FY26': 'Includes a ₹64 cr exceptional credit, offset by a ₹67 cr share of JV loss (Shivaliks).',
  'otherIncome@Q1FY27': 'Net of the ₹123 cr exceptional loss on the Ascent put; normal other income ₹47.5 cr.',
  'pat@Q1FY27': '₹22 cr to owners; adjusted PAT ₹126 cr before minorities (+19%).',
  'pat@Q2FY26': 'Loss: off-season quarter plus Shivaliks share of loss.',
};

module.exports = { risks, glossary, statementNotes };
