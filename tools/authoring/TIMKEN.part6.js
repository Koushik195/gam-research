// Timken India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./TIMKEN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, n0, n1, b, price, OWN, OWNR, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, shares } = X;
const peMult = MULT.base, dcfR = Math.round(mv('dcf').value / 10) * 10;
const epsPerPt = Math.round(F.sales[1] / 100 * (1 - 0.252) / shares / F.eps[1] * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good business at a full price, with a new plant to fill',
  blocks: [
    { callout: `**What you are buying:** the Indian arm of the inventor of the tapered roller bearing, 51% owned by The Timken Company; five balanced end-markets (rail, trucks and tractors, aftermarket, process industries, exports to the group); debt-free; and a ~₹750 cr Bharuch plant plus a ₹120 cr rail line that should lift volumes and margins in FY27-29 if they fill.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year, after three flat years. That is a little below Timken's own median (${n1(OWN.med)}x), and far above what the cash flows justify (DCF ₹${n0(dcfR)}). Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Bharuch SRB/CRB utilisation above 70% and EBITDA margin back above 20%', 'Medium', 'Quarterly margins; Bharuch revenue on calls'],
      ['Railway tenders resume and the Jamshedpur line wins export orders', 'Medium', 'Rail revenue by quarter'],
      ['The parent shifts more tapered-bearing production to India (US tariffs on China)', 'Medium', 'Export revenue; related-party limits'],
      ['A higher payout once capex falls', 'Low-medium', 'Board dividend decisions'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Truck and tractor cycle turns down (20% of revenue)', 'Medium', `Each point of EBITDA margin ≈ ${epsPerPt}% of FY28E EPS; the bear case ({{scen.bear.tp|inr}})`],
      ['Bharuch stays a substitute for imports at thin margins', 'Medium', 'Depreciation (~₹40 cr a year) without matching profit; ROCE stays ~19%'],
      ['The parent\'s 80/20 review moves export volumes elsewhere or raises transfer costs', 'Low-medium', 'A fifth of revenue; a third of costs are group purchases'],
      ['Steel, gas and rupee costs outrun pass-through (rail and PSU contracts are fixed)', 'Medium', 'Gross margin (39.9% in Q1FY27)'],
      ['The market applies MNCL\'s 40x', 'Medium', `₹${n0(altTp.street40)} on our Sep-28E EPS`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule, with flags. The case needs Bharuch to fill and margins to recover to ~20%; the multiple needs no re-rating (${peMult}x is a little below the five-year median). But on reported EPS the same rule gives ${ALT.reported}x and ₹${n0(altTp.reported)} (a HOLD), and the street median is ₹${n0(medTp)}. We would buy below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)} on our target.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Bearing', 'A part that lets a shaft or wheel turn with little friction while carrying a load: rolling elements (balls or rollers) between two rings.'],
      ['Tapered roller bearing (TRB)', 'Cone-shaped rollers that carry loads from two directions at once; used in truck axles, tractors, gearboxes and rail wheels. Invented by Timken in 1898.'],
      ['Spherical / cylindrical roller bearing (SRB / CRB)', 'Heavy-duty bearings for steel mills, mining, cement and wind gearboxes; made at the new Bharuch plant.'],
      ['Plain bearing (GGB)', 'A bearing with no rolling elements (a sleeve or bushing), often polymer-lined; the GGB brand.'],
      ['PPAP', 'Production part approval process: the customer\'s sign-off on each new part before volume supply.'],
      ['Intercompany exports', 'Sales to other Timken group companies abroad, at transfer prices.'],
      ['APA (Advance Pricing Agreement)', 'An agreement with the tax authorities on how transfer prices are set for several years; Timken\'s FY20-24 APA added a one-off ₹27.5 cr to FY25 revenue.'],
      ['Royalty', 'A fee paid to the parent for its technology and brand (2.5% of revenue).'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['Thin-peer rule', 'If fewer than three usable close peers exist, widen to the next group the market uses and show sub-sets as sensitivities.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-13%: COVID lockdowns.',
  'sales@FY22': '+56%: recovery in trucks, tractors and rail; exports to the group 28% of FY23 revenue.',
  'ebitdaMargin@FY23': '20.0% from 23.2%: steel and freight costs; export mix.',
  'sales@FY25': '+10% consolidated: rail +17%; includes ₹27.5 cr of APA revenue and GGB (pooled).',
  'pat@FY25': '+18%: APA revenue and a ₹37.0 cr tax-provision reversal (~₹57.6 cr after tax).',
  'pat@FY26': '-10%: no FY25 one-offs; Bharuch depreciation and ramp-up costs; other income down on lower cash.',
  'dep@FY26': '+25%: Bharuch lines capitalised.',
  'otherIncome@FY26': 'Down on lower cash after the ₹271 cr dividend, the ₹129 cr GGB purchase and capex.',
  'capex@FY25': '₹378 cr: Bharuch SRB/CRB plant.',
  'opm@Q3FY26': '13%: Bharuch ramp-up (~170 bp), labour codes (~60 bp), unfavourable mix.',
  'opm@Q4FY26': '22%: record ₹1,000 cr+ quarter; rail ₹278 cr; exports ₹222 cr.',
  'pat@Q4FY25': 'Includes the APA revenue and tax reversal.',
  'sales@Q1FY27': '+15%: process +31%, exports +22%, mobile +18%; rail +2%.',
};

module.exports = { risks, glossary, statementNotes };
