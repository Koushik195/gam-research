// AIA Engineering report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./AIAENG.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, ALT, altTp, rating, buyBelow, sellAbove, epsCagr, medTp, mv, CASH } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a business we admire at a price we would not pay',
  blocks: [
    { callout: '**What you are buying:** the world\'s number-two maker of high-chrome grinding media and mill liners, a consumable with sticky customers and a 25-29% EBITDA margin, run by its founder, with no debt, ~₹4,650 cr of treasury and 40% spare capacity, and a credible but unproven plan to convert South American copper and gold mines from forged media.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS for ~${Math.round(epsCagr)}% EPS growth a year from FY26 to FY29E; ~${n1(CASH.peCore)}x Sep-28E core EPS once the cash (₹${n0(CASH.treasPs)} a share by Mar-28E) is taken out. Volume has been flat since FY21. Our target of {{dcf.tp|inr}} (${peMult}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Multi-mine NGDS / high-chrome orders in South America', 'Medium', 'Order announcements; mining tonnes above 45,000 t a quarter'],
      ['Volume guidance of 30,000 t+ a year, then delivery', 'Low-medium', 'Q2-Q3FY27 calls'],
      ['A large buyback or special dividend', 'Low-medium', 'Board decision "after a few more quarters"'],
      ['Duty relief in Brazil, South Africa or Canada', 'Low', 'Anti-dumping reviews'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Trials fail or stall; the Chilean order is not renewed', 'Medium', 'Volume flat at ~260,000 t: the bear case ({{scen.bear.tp|inr}})'],
      ['Chinese entry into high chrome; more duties on Indian castings', 'Low-medium', 'Price and volume'],
      ['Freight, ferrochrome or a stronger rupee squeeze margin', 'Medium', 'Each point of EBITDA margin ≈ 3% of FY28E EPS'],
      ['Falling interest rates cut treasury gains', 'Medium', 'Each 1% of yield ≈ ₹55 cr of pre-tax income, ~3% of EPS'],
      ['Cash spent on low-return projects (head office, overseas plants)', 'Medium', 'ROE stays near 14%'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** SELL on valuation, not on the business. The stock has already fallen from ₹4,776 (7-Aug) to ₹${n0(price)}, but it still trades above its own five-year forward-P/E median and well above our DCF (₹${n0(Math.round(mv('dcf').value / 10) * 10)}). The street (median ₹${n0(medTp)}) is paying for the conversion story at 35x; we would pay for it once tonnes show it. Note the window sensitivity: since Apr-2023 the rule would give ₹${n0(altTp.postBreak)}, a HOLD. We would turn buyers below ₹${n0(buyBelow)}, or sooner if mining volume starts growing 10%+ a year; we stay sellers above ₹${n0(sellAbove)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Grinding media', 'Steel balls or cylinders (cylpebs) that tumble inside a mill and crush ore or clinker; they wear away and are replaced continuously.'],
      ['High-chrome vs forged media', 'Cast balls of chromium-rich alloy (harder, wear slower, cost more) vs plain forged steel balls (cheaper, wear faster).'],
      ['Mill liners', 'Replaceable armour plates inside a mill shell; they protect it and lift the charge.'],
      ['Mill internals', 'Grinding media, liners, diaphragms and discharge parts together.'],
      ['NGDS', 'New-generation discharge system: AIA\'s redesigned discharge end for ball and SAG mills, sold only as a package with liners and media.'],
      ['SAG mill / ball mill', 'Large rotating drums that grind ore; SAG mills use the ore itself plus some balls, ball mills use balls.'],
      ['Conversion', 'A mine switching from forged to high-chrome media (or to AIA\'s package) after trials.'],
      ['Realisation', 'Product sales divided by tonnes sold (₹ per kg).'],
      ['Anti-dumping duty', 'A duty a country puts on imports it judges to be priced unfairly low.'],
      ['Treasury income', 'Interest and gains on AIA\'s debt funds, bonds and deposits.'],
      ['Forward P/E', 'Share price ÷ the next full fiscal year\'s EPS.'],
      ['Sep-28E EPS', 'The 12 months to Sep-2028: half FY28E plus half FY29E.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation (Screener basis, excluding other income).'],
      ['Sector move', 'How far the peer set\'s P/E at the as-of date sits above or below its own five-year median.'],
      ['DCF', 'Discounted cash flow: the present value of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+24%: realisation up to ₹135/kg on raw-material and freight pass-through; volume −2%.',
  'sales@FY23': '+38%: volume +12% to 291,342 t and realisation ₹166/kg.',
  'pat@FY23': '+70%: EBITDA margin 20% → 25% on price and mix.',
  'sales@FY25': '−12%: volume −14% (mining −18%) on destocking and trade barriers.',
  'cfo@FY22': 'Negative: inventory build (₹755 cr → ₹1,226 cr) as raw-material prices rose.',
  'otherIncome@FY26': '₹485 cr incl. ₹170 cr FX gain (rupee fall) and ₹194 cr fair-value gains on debt funds.',
  'pat@FY26': '+20%: margin 28.5%, FX gains and a 20% tax rate (refund).',
  'cfo@FY26': '₹592 cr: receivables up ₹340 cr in Q4.',
  'pat@Q4FY26': '₹393 cr record: ₹64 cr FX gain, castings-rich mix, lower tax.',
  'opm@Q1FY27': '26%: weaker mix, ocean freight, trial costs.',
};

module.exports = { risks, glossary, statementNotes };
