// Jubilant Ingrevia report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JUBLINGREA.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, price, MULT, OWN, ALT, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt, DCFALT, SOTP } = X;
const keep = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a better business than in 2024, priced for it; ${rating} on the house rule`,
  blocks: [
    { callout: '**What you are buying:** the world\'s largest pyridine seller turning itself into a CDMO and specialty-ingredients company: a working US$300 mn agro contract, a pipeline management values at ₹3,500 cr+, a multi-purpose plant due by end-2026 and a Specialty margin that went from 16% to 26% in two years. You are also buying two commodity businesses (vitamins and acetyls) that halved group earnings in FY23-24 and drove most of the Q1FY27 jump, a family group that cross-charges services to the company, and returns that are still below the cost of capital.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. The house rule (${n1(OWN.med)}x own median, FY24 trough out, × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) gives {{dcf.tp|inr}}, below the street median of ₹${n0(medTp)}. The brokers pay more because they expect the stock to re-rate as CDMO grows (their segment multiples on our EBITDA give ₹${n0(SOTP.pl)}-${n0(SOTP.ar)}); the cash flows support less (DCF ₹${n0(X.mv('dcf').value)}, ₹${n0(DCFALT.wacc115)} at an 11.5% WACC). ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Agro-CDMO volumes at the contracted run-rate and new CDMO contracts disclosed', 'Medium', 'Q2-Q3FY27 Specialty revenue; any second large contract'],
      ['Specialty margin moving towards 30%', 'Medium', `Each 1pp of group EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['MPP commissioned on time (end-CY26) and filling', 'Medium', 'Q4FY27 commentary; capex staying near ₹500 cr'],
      ['Sector re-rating', 'Low-medium', `At the own median (${MULT.bull}x, no de-rating) the base EPS gives ~₹${n0(tpAt(MULT.bull))}`],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Acetic-acid and B3 prices normalise after the Gulf shock', 'High', 'Intermediates margin back to ~4% and Nutrition to ~12% would cut FY28E EBITDA by ~₹60 cr'],
      ['Agro innovator keeps volumes low', 'Medium', 'Revenue shortfall; EBITDA "protected" by contract terms we cannot see'],
      ['Chinese pyridine and vitamin overcapacity', 'Medium', `Bear case: Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['Capex without returns (MPP, semiconductor lab)', 'Medium', 'ROE stuck near 10-12%; FCF thin while capex is ~₹500 cr a year'],
      ['Group and promoter risks', 'Low-medium', 'Promoter pledge 9.3% of holding (Jun-26); related-party cross-charges'],
      ['Tax and excise disputes', 'Low', 'Contingent liabilities ₹463 cr (state excise ₹167 cr, up from ₹72 cr)'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target. The business has improved, but the price already reflects much of it, and the 2026 profit jump leaned on commodity prices. We would turn more positive on disclosed CDMO revenue and a Specialty margin near 30%, or on a price nearer ₹${n0(buyBelow)}; we would turn negative if acetyls and B3 roll over while Specialty stalls.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Pyridine / picolines', 'Nitrogen-ring chemicals made from ammonia and aldehydes; building blocks for agrochemicals, drugs and vitamin B3 (beta-picoline)'],
      ['Diketene derivatives', 'Specialty chemicals made from diketene (from acetic acid), used in pharma, agro and pigments'],
      ['Vitamin B3 / niacinamide', 'Niacin and its amide; used in animal feed, food and cosmetics'],
      ['Vitamin B4 / choline chloride', 'An animal-feed nutrient; CBT = choline bitartrate, a food grade'],
      ['Acetyls', 'Acetic acid and products made from it: acetic anhydride (for paracetamol, cellulose acetate), ethyl acetate (a solvent)'],
      ['CDMO', 'Contract development and manufacturing organisation: makes a molecule exclusively for an innovator'],
      ['MPP', 'Multi-purpose plant: a flexible plant that can make several CDMO and fine-chemical products'],
      ['Pinnacle 345', 'Management\'s May-2024 plan: 3x revenue and 4x EBITDA in five years'],
      ['Segment EBITDA', 'A segment\'s profit before depreciation, interest, tax and unallocated corporate costs, as the company reports it'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest EPS of the previous three years; left out of the own-multiple median'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['SOTP', 'Sum of the parts: each segment valued on its own multiple, then added up'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': 'First full year after the demerger (FY21 carried only Feb-Mar 2021); acetyls and niacinamide prices at a peak.',
  'sales@FY23': '−4%: acetic-acid prices fell; avian and swine flu cut niacinamide volumes and prices.',
  'pat@FY23': '−35%: Nutrition EBITDA −72%, energy costs up.',
  'sales@FY24': '−13%: Chemical Intermediates −23% on acetic-acid prices; Specialty −12%.',
  'eps@FY24': '₹11.48: a trough year under the house rule (below half of FY22\'s ₹29.93).',
  'ebitdaMargin@FY25': 'Specialty margin 23% (16% in FY24) as CDMO and derivatives grew.',
  'pat@FY26': '₹278 cr after a ₹13 cr labour-code exceptional charge (Q3).',
  'otherIncome@FY26': 'Screener nets the ₹13 cr exceptional; company other income ₹40.5 cr (mostly group cross-charges).',
  'capex@FY24': '₹568 cr: Bharuch CDMO and nutrition plants (₹2,000 cr modular plan).',
  'sales@FY27E': 'Specialty +15% (agro CDMO full year), Nutrition +22% (Q1 annualised), Intermediates +13% (Gulf-shock prices in H1).',
  'ebitdaMargin@FY29E': 'Specialty 28%, Nutrition 14.5%, Intermediates 6%.',
  'otherIncome@Q3FY26': 'Net of the ₹13 cr labour-code exceptional charge.',
  'sales@Q1FY27': '+25%: Intermediates +38% (acetic acid), Nutrition +36%, Specialty +11%.',
  'pat@Q1FY27': '+41%: ₹40 cr of the ₹56 cr YoY EBITDA gain came from Chemical Intermediates.',
};

module.exports = { risks, glossary, statementNotes };
