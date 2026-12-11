// Usha Martin report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./USHAMART.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv } = X;
const peMult = MULT.base;
const dcfR = Math.round(mv('dcf').value / 10) * 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a much better company than in 2019, priced as one',
  blocks: [
    { callout: '**What you are buying:** India\'s dominant wire-rope maker with a growing share of high-specification ropes sold and serviced abroad, a 20% EBITDA margin, ~20% ROCE and net cash; plus commodity wire and LRPC, a loss-making Thai plant, exposure to a war-hit Middle East, and legal cases from the old mining business.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26 (before one-offs) to FY29E. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Rope volume growth of 10%+ for two quarters', 'Medium', 'Q2-Q3FY27 volumes; elevator-rope ramp-up'],
      ['Middle East ceasefire and rebuilding', 'Low-medium', 'Dubai and Saudi volumes; crane, port and offshore orders'],
      ['Margin steps up to 22%+ on mix', 'Medium', 'Value-added share of rope revenue (73% in Q1FY27); OceanFibre, plasticated LRPC'],
      ['Thailand turnaround or exit; UM Cables plant repurposed', 'Medium', 'Plan promised within 2-3 quarters (Q1FY27 call)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Volume stays flat; growth only from price', 'Medium', 'Revenue growth falls to mid-single digits; the bear case ({{scen.bear.tp|inr}})'],
      ['Steel and zinc prices fall', 'Medium', 'Pass-through works both ways: lower realisations and inventory losses on ~190 days of stock'],
      ['Middle East disruption spreads or lasts', 'Medium', '~9% of revenue; Saudi and Dubai assets under-used'],
      ['CBAM costs on EU exports from FY28', 'Medium', 'Europe is ~27% of revenue; wire already covered, ropes from FY28'],
      ['Adverse outcome in the ED/CBI cases; acquisition abroad', 'Low', 'Land attachment (₹190 cr), management distraction; capital-allocation risk'],
      ['Further promoter selling', 'High', 'Supply overhang on the stock'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** HOLD. The stock has gone from ₹36 (Apr-2021) to ₹${n0(price)} as the steel debt disappeared and margins doubled; at ${peMult}x Sep-28E our target of {{dcf.tp|inr}} is close to the price. The street (median ₹${n0(medTp)}) pays 25x for growth we think has yet to show in volumes, and our DCF (₹${n0(dcfR)}) is well below the price. We would turn buyers below ₹${n0(buyBelow)}, or if rope volumes grow double digits with margins held at 20%+; we would turn sellers above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Steel wire rope', 'Steel wires twisted into strands, and strands twisted around a core; used to lift, haul and hold loads.'],
      ['Wire rod', 'Hot-rolled steel rod (5.5-16 mm) that Usha Martin draws into wire; its main raw material since the steel plant was sold.'],
      ['LRPC strand', 'Low-relaxation pre-stressed concrete strand: seven-wire strand that keeps its tension, used to pre-stress concrete in bridges and flyovers.'],
      ['Plasticated LRPC', 'LRPC strand coated with plastic for corrosion protection; used in stay cables of cable-stayed bridges; earns more than plain ("black") LRPC.'],
      ['GALSTAR / Galfan', 'Steel wire coated with a zinc-aluminium alloy for corrosion resistance (rockfall nets, fencing).'],
      ['OceanFibre', 'Usha Martin\'s synthetic (fibre) slings for heavy offshore and wind-energy lifts, made by Brunton Shaw (UK).'],
      ['Value-added ropes', 'Ropes for cranes, oil and offshore, elevators, mining and fishing, as opposed to general-purpose (GP) ropes.'],
      ['NSR', 'Net sales realisation: revenue per tonne sold.'],
      ['EBITDA per tonne', 'Operating profit before depreciation, interest and tax, divided by tonnes sold.'],
      ['Discontinued operations', 'Results of a business that has been sold or closed, shown separately (here: residual costs of the 2019 steel sale).'],
      ['CBAM', 'The EU\'s Carbon Border Adjustment Mechanism: a charge on the carbon embedded in imported steel products.'],
      ['ED / PMLA / CBI', 'Enforcement Directorate (money-laundering law, PMLA) and Central Bureau of Investigation: Indian investigating agencies.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Regime break', 'A lasting change in how the market values a stock (here: the re-rating after the steel debt was repaid).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '−47%: steel business reported as discontinued ahead of its sale (comparatives restated in the FY19 accounts).',
  'pat@FY18': 'Loss: steel business, interest ~₹580 cr (cash flow).',
  'otherIncome@FY20': 'Includes a ₹499 cr exceptional gain on the steel sale (completed 9-Apr-2019).',
  'pat@FY20': '₹421 cr incl. the steel-sale gain; continuing business much smaller.',
  'pat@FY21': 'First clean year of the rope business; Covid quarter in Q1.',
  'sales@FY22': '+28%: post-Covid recovery and steel-price pass-through.',
  'otherIncome@FY22': 'Includes a ₹32 cr exceptional gain (Screener).',
  'ebitdaMargin@FY24': '18.6%: richer rope mix; LRPC cut back.',
  'otherIncome@FY26': 'Net of the ₹16.9 cr labour-code charge and ₹24.9 cr discontinued-operations loss (land owed to Tata Steel); includes ~₹19 cr interest on a tax refund.',
  'ebitdaMargin@FY26': '19.1%: One Usha Martin cost savings; value-added rope mix.',
  'sales@Q4FY26': 'Middle East volumes hit by the regional war.',
  'sales@Q1FY27': '+16%: price and mix; volumes flat (Middle East −28%).',
};

module.exports = { risks, glossary, statementNotes };
