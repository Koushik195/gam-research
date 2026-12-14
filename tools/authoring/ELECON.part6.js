// Elecon Engineering report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./ELECON.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, OWNB, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares, Q1 } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.25) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a better business than five years ago, fairly priced on the rule; the margin decides the next move',
  blocks: [
    { callout: `**What you are buying:** India's leading industrial-gear maker with a record ₹${n0(Q1.ob)} cr order book (+37%), a material-handling arm that went from losses to a ~25% EBIT margin, net cash of ~₹700 cr and a ₹400 cr capex programme; but also a gear margin that fell from ~25% to ~18% in a year, overseas units that have disappointed, and guidance that management itself calls conservative.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year. That is close to the stock's median since Apr-2021 (${n1(OWN.med)}x, which includes the 3-15x years before the re-rating), below its ${n1(OWNB.med)}x median since Apr-2023, and above what the cash flows alone justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Gross margin recovers as Q1 price increases flow through; gear EBIT back above 20%', 'Medium', 'Quarterly gross margin and gear EBIT'],
      ['The order book converts: FY27 guidance raised above "low double-digit"', 'Medium', 'Q2-Q3FY27 revenue; management\'s promised guidance review'],
      ['Naval gearbox orders (aircraft carrier, P-17 Alpha) won at good margins', 'Medium-low', 'Order announcements; Q4FY27'],
      ['Exports keep growing (overseas order book +73%)', 'Medium', 'Overseas revenue and the Benzlers-Radicon margin'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margin stays at Q1FY27\'s ~21% or falls further on input costs and competition', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Customers keep deferring dispatches (tariffs, West Asia, budget delays at state-owned power, steel and cement buyers)', 'Medium', 'FY26 gear revenue fell 3.6% for this reason'],
      ['MHE execution slips again on EPC contractors\' clearances', 'Medium', 'Lumpy quarters; receivables up'],
      ['The ₹400 cr capex earns little while utilisation is ~60%', 'Medium', 'Depreciation up from ₹61 cr (FY25) to ₹104 cr (FY26); ROCE already down to 21%'],
      [`The market pays the post-FY23 multiple (the upside risk to our ${rating})`, 'Medium', `₹${n0(altTp.postApr23)} at ${ALT.postApr23}x (since Apr-2023)`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating}. The business is far better than it was before FY22, and the order book says demand is there; but the last four quarters show a 21% margin, not the 24-25% of FY24-25, and our EPS sits below the brokers' we have seen. On the house multiple the price is about fair. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target. A sustained margin recovery would move us towards the post-FY23 multiple (₹${n0(altTp.postApr23)}); the street's median target is ₹${n0(medTp)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Gearbox', 'A set of gears in a housing that changes the speed and torque between a motor and the machine it drives.'],
      ['Catalogue vs engineered products', 'Standard gearboxes sold from a price list through dealers vs gearboxes designed for a specific plant or application.'],
      ['COGAG gearbox', 'Combined gas and gas: a propulsion gearbox that combines two gas turbines to drive a ship\'s propeller; Elecon built one for the Indian Navy.'],
      ['MHE', 'Material handling equipment: machines that move bulk material (coal, ore, limestone) such as stackers, reclaimers, wagon tipplers and conveyors.'],
      ['Stacker / reclaimer', 'Machines that pile bulk material in a stockyard and pick it back up for a conveyor.'],
      ['Wagon tippler', 'A machine that tips a whole railway wagon to unload coal or ore.'],
      ['EPC', 'Engineering, procurement and construction: turnkey project work, which Elecon\'s MHE division stopped bidding for.'],
      ['Segment EBIT', 'Segment profit before tax and interest, as reported in the segment note; includes depreciation.'],
      ['Open order book', 'Orders received but not yet billed.'],
      ['Benzlers-Radicon', 'The European and US gear businesses Elecon bought in 2010-11 (Sweden, Netherlands, UK, US).'],
      ['Eimco Elecon', 'A listed mining-equipment company in which Elecon holds 16.62%; an associate until Apr-2025, now a financial investment.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['Turnaround rule', 'GAM Research house rule: when EPS breaks upward from a loss or near-zero level inside the window, start the own-multiple window at the break. It does not apply here: forward EPS in the window never fell below ₹10.6.'],
      ['Regime-break rule', 'GAM Research house rule: when a stock re-rates inside its window, value it on the rule as written and show the post-break window as a flagged sensitivity.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own median over the same window.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': '₹37 cr from ₹17 cr on flat EBITDA: ~₹11 cr of exceptional gains after tax and lower depreciation.',
  'pat@FY17': '₹11 cr: other income fell from ₹29 cr to ₹12 cr, interest was ₹90 cr and the tax rate was 75%.',
  'ebitdaMargin@FY18': '10.7%, the low of the period: EBITDA fell from ₹175 cr to ₹126 cr on 2% lower revenue, in the turnkey-project years.',
  'pat@FY18': '₹7 cr: EBITDA of ₹126 cr barely covered ₹75 cr of interest and ₹53 cr of depreciation.',
  'pat@FY19': 'Includes ~₹31 cr of exceptional gains (after tax).',
  'pat@FY20': 'Tax credit (effective rate negative); EPS ₹4.0.',
  'ebitdaMargin@FY21': '17.8%: MHE pulls back from turnkey EPC.',
  'pat@FY21': 'PBT quadrupled (₹20 cr to ₹81 cr) but profit fell: FY20 had a large tax credit.',
  'ebitdaMargin@FY22': '20.8%: the MHE segment loss fell from ₹50 cr to ₹1 cr.',
  'pat@FY22': 'Interest down from ₹60 cr to ₹38 cr; MHE breaks even.',
  'sales@FY23': 'Gear revenue +23%, MHE +60%.',
  'pat@FY23': 'Gear revenue +23%, debt nearly gone.',
  'sales@FY24': 'Gear revenue +25%, MHE +35%.',
  'pat@FY24': 'Gear EBIT ₹420 cr from ₹288 cr; MHE EBIT doubled to ₹68 cr.',
  'ebitdaMargin@FY24': '24.5%: gear EBIT margin peaks at 25.6%.',
  'pat@FY25': 'Record ₹415 cr; MHE +58%.',
  'dep@FY26': '₹104 cr from ₹61 cr: new machinery and leases (capex programme).',
  'ebitdaMargin@FY26': '22.1% incl. a ₹25 cr arbitration award (21.3% without); gear EBIT margin 18.8%.',
  'otherIncome@FY26': 'Screener nets the exceptional items: +₹80 cr Eimco gain, -₹102 cr goodwill impairment; company other income ₹81 cr.',
  'pat@FY26': 'After the goodwill impairment and the Eimco gain; ₹337 cr before one-offs.',
  'sales@Q4FY25': 'Seasonal peak: gear ₹597 cr, MHE ₹200 cr.',
  'sales@Q1FY26': 'MHE ₹133 cr (incl. the ₹25 cr arbitration award) from ₹56 cr; gear +6%.',
  'pat@Q1FY26': 'Includes the ₹80 cr Eimco gain and ₹35 cr arbitration income.',
  'pat@Q4FY26': 'After the ₹102 cr goodwill impairment.',
  'sales@Q1FY27': '+6% reported, +12% ex-arbitration; gear +16%, MHE -3%.',
};

module.exports = { risks, glossary, statementNotes };
