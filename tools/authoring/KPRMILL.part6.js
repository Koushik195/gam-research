// K.P.R. Mill report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./KPRMILL.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, pc1, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector, tpAt, sepNow, mv, upUnrounded, tpUnrounded, multUnrounded, trailPe, treas0 } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a very good textile company at ${n1(sepNow)}x Sep-28E EPS; ${rating}, because the price already assumes the growth`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest knitted-garment maker by volume, integrated from cotton to T-shirt, with its own power, about 31,000 employees, most of them living in company hostels, net cash and a 20% ROCE; plus a sugar and ethanol business that earns about 5% on its assets. Nearly two-thirds of exports go to Europe, where duties on Indian garments are going. It is run by the three brothers who founded it, who run it well and tell investors little.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(trailPe)}x the last four quarters' EPS, ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E, against a forward median of ${n1(FM.median)}x since 2021 and about 24x before mid-2023. Net cash is ₹${n0(treas0 / F.shares)} a share, 2% of the price. EPS grew 1% a year over FY22-FY26; the price assumes that changes.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Garment volumes turn up', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27: pieces sold above 50 million a quarter and value per piece back above ₹185'],
      ['EU agreement ratified and started', 'Medium', 'A firm start date; Europe is 65% of exports'],
      ['Odisha fills quickly', 'Medium', 'Start in Q1FY28 as the company plans; how fast it fills'],
      ['Yarn spread stays wide', 'Low-medium', 'Gross margin holding near 40% through H2FY27'],
      ['A lower price', '–', `Below about ₹${n0(buyBelow)} the rule gives BUY on today's target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The re-rating reverses', 'Medium', `At the pre-mid-2023 multiple (${ALT.preRe}x) the value is ₹${tpAt(ALT.preRe)}; without the sector move (${ALT.noMove}x) it is ₹${tpAt(ALT.noMove)}, a SELL`],
      ['Garments stay soft', 'Medium', 'Two quarters of lower volume and a 6% fall in value per piece; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}} and a value of {{scen.bear.tp|inr}}'],
      ['Yarn spread and ethanol normalise', 'Medium-high', 'They produced the Q1FY27 profit growth; FY22\'s spread was gone within a year'],
      ['Sugar and ethanol policy', 'Medium', 'Cane price, sale quotas and ethanol prices are set by government; the segment made 0.3% in Q1FY26 and 15.5% in Q4FY26'],
      ['Cotton', 'Medium', '₹1,844 cr of inventory, mostly cotton bought in season: a fall in cotton prices hurts through stock, a rise through cost'],
      ['Trade policy', 'Medium', 'The US tariff has moved between 10% and 50% within a year; the EU agreement is not yet ratified'],
      ['More promoter selling', 'Low-medium', 'Two reported sales in two years (Sep-2024, May-2025) put about 6.2% of the company on the market; the share fell about 7% on the day of the second'],
      ['Wages and labour', 'Medium', `Staff cost +17% in FY26 and +${Q1.employeeCostYoY}% in Q1FY27; Odisha is a new labour market for the company`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} The unrounded multiple of ${n2(multUnrounded)}x gives ₹${tpUnrounded.toLocaleString("en-IN", { minimumFractionDigits: 1, maximumFractionDigits: 1 })} (${pc1(upUnrounded)}), so the rating does not turn on rounding of the multiple or of the target.`,
      `**The target rests on the house multiple.** ${MULT.base}x is KPR Mill's own forward median since 2021 (${n1(FM.median)}x) moved by the textile peers' ${pc1(sector)}. It equals what the market pays today (${n1(sepNow)}x), so the report's message is "fairly priced on its recent history", not "cheap". The street's median target is ₹${n0(medTp)}; EV/EBITDA gives ₹${n0(mv('ev').value)}; the DCF ₹${n0(mv('dcf').value)}.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** hold, not add. The business deserves a premium to other textile companies and gets one. What is missing is evidence: garment volumes rising again and the first quarters with duty-free access to the UK. The share closed at ₹823 on 20-Mar-2026 and was ₹937 when ICICI Direct wrote in late May; at those prices the same target would have been a BUY. We would rather buy on a setback than pay 34x for a plan.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'EPS, FY22 to FY26', v: '₹24.47 → ₹25.35', d: '+1% a year; revenue +8% a year' },
      { k: 'Garment sales, Q1FY27', v: '−7%', d: 'volume −1%, value per piece −6%' },
      { k: 'Europe share of exports', v: `${n1(Q1.exportMix.europe)}%`, d: 'UK duty-free since Jul-2026; EU agreement awaits ratification' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `forward median since 2021: ${n1(FM.median)}x; before mid-2023: ~24x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Vertical integration', 'Doing several steps of the chain in one company: here spinning, knitting, dyeing and sewing'],
      ['Spinning / yarn', 'Twisting cotton fibre into thread (yarn)'],
      ['Knitting / knitted garments', 'Making stretchy fabric from loops of yarn; T-shirts and innerwear are knitted, shirts and denim are woven'],
      ['Processing', 'Dyeing, printing and finishing fabric'],
      ['Yarn spread', 'Price of yarn less the price of the cotton in it: the spinner\'s gross margin'],
      ['Value per piece', 'Garment sales divided by the number of garments sold'],
      ['Utilisation', 'Output as a share of capacity'],
      ['TCD / KLPD', 'Tonnes of cane crushed per day / kilolitres of ethanol per day: sugar-mill and distillery capacity'],
      ['Co-generation', 'Electricity made by burning bagasse, the fibre left after cane is crushed'],
      ['Ethanol blending', 'Mixing ethanol into petrol; oil companies buy it at government-set prices'],
      ['Reciprocal tariff', 'The extra US import duty imposed on a country\'s goods in 2025, on top of normal duties'],
      ['FTA / CETA', 'Free-trade agreement / the India-UK Comprehensive Economic and Trade Agreement'],
      ['Export incentives', 'Government refunds of duties and taxes on exported goods, booked in revenue'],
      ['Bulk deal', 'A large trade reported by the exchange with the names of buyer and seller'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income (the company\'s own figure includes other income)'],
      ['EBIT', 'Profit before interest, tax and other income, after depreciation'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Re-rating', 'A rise in the multiple the market pays, without a matching rise in earnings'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+37%: post-Covid yarn prices and garment orders.',
  'ebitdaMargin@FY22': '25.3%: an exceptional yarn spread; the peak.',
  'sales@FY23': '+28%: second sugar and ethanol complex; new garment capacity.',
  'ebitdaMargin@FY23': 'Spread normalises; sugar earns less than textiles.',
  'pat@FY24': 'Profit flat for a second year.',
  'cfo@FY25': '₹1,401 cr: working capital released; debt cut from ₹1,158 cr to ₹466 cr.',
  'otherIncome@FY26': '₹134 cr (₹74 cr): interest on ₹1,303 cr of deposits, subsidies, ₹13.7 cr gain on plant sold.',
  'pat@FY26': '+6%, nearly all from other income; operating margin 19.1%, the lowest since FY20.',
  'sales@FY27E': 'Garments +1%, yarn and fabric +12%, ethanol +30%.',
  'ebitdaMargin@FY27E': 'Q1 19.4%; wider yarn spread, higher staff cost.',
  'capex@FY27E': '₹1,225 cr programme approved 10-Aug-2026, from cash.',
  'capex@FY28E': 'Odisha garment plant and Perundurai processing plant.',
  'sales@FY28E': 'Garments +13% as Odisha (45 mn pieces) starts.',
  'sales@Q4FY26': 'Flat: garment volume −9.8%.',
  'sales@Q1FY27': '+9.6%: sugar segment +21%, textiles +1%.',
  'opm@Q1FY27': '19.4% vs 17.6%: gross margin +4.8 points on yarn prices.',
  'otherIncome@Q1FY27': '₹35 cr: mostly interest on deposits.',
};

module.exports = { risks, glossary, statementNotes };
