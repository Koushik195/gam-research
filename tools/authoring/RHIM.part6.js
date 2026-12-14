// RHI Magnesita India report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./RHIM.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, pc, price, MULT, altTp, rating, buyBelow, sellAbove, epsCagr, mv } = X;
const up = t => pc((t / price - 1) * 100);
const ptEps = F.sales[1] * 0.01 * 0.74 / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a fair business at a low point, with the price on our side',
  blocks: [
    { callout: '**What you are buying:** India\'s largest refractory maker by management\'s count, run as part of the global leader; a product every steel plant must keep buying; net cash and good cash flow; and plants with room to grow. Also a company that overpaid for its biggest deal, has lost eight points of margin in four years and has missed its margin guidance two years running.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for ~${Math.round(epsCagr)}% EPS growth a year from a low base. Our target of {{dcf.tp|inr}} (${MULT.base}x Sep-28E) is {{dcf.upside|chg}} from ₹${n0(price)}: ${rating}. At the multiple of the last eighteen months it is ₹${n0(altTp.postBreak)} (${up(altTp.postBreak)}). ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Two more quarters at or above a 13% margin', 'Medium', 'Q2 and Q3FY27 results; whether surcharges turn into base prices'],
      ['Tonnes growing 7% or more again', 'Medium', 'Quarterly shipments; the coke-oven contract'],
      ['Own quartzite and recycled magnesia lower costs', 'Medium', 'Mine opening; MINPRO start-up in Q4FY27'],
      ['Weaker rivals slow their expansion', 'Low', 'Capacity news from Calderys, IFGL and others'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Surcharges are withdrawn before costs fall', 'Medium-high', `Each point of margin is ~₹${n1(ptEps)} of FY28E EPS (${Math.round(ptEps / F.eps[1] * 100)}%)`],
      ['Overcapacity lasts beyond FY28', 'Medium', 'The bear case: {{scen.bear.tp|inr}}'],
      ['China restricts or reprices magnesia', 'Medium', 'Most of RHIM\'s steel products use it; cost passes through late'],
      ['A weaker rupee', 'Medium', 'Dollar and euro purchases; small euro loan'],
      ['Another impairment (Hi-Tech goodwill ₹311 cr)', 'Low', 'Hits reported profit and book value, not cash'],
      ['Terms with the parent move against minority holders', 'Low-medium', 'IT charges already up 72% in FY26'],
      ['Steel output slows or plants shut for longer', 'Low-medium', 'Tonnes: steel is ~80% of revenue'],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** buy, but size the position for a ₹${n0(altTp.mncl)}-${n0(altTp.postBreak)} outcome and treat anything above that as a bonus. The downside is real: our bear value is {{scen.bear.tp|inr}} and the DCF is ₹${n0(Math.round(mv('dcf').value / 5) * 5)}. On the house target we would stay buyers below ₹${n0(buyBelow)} and turn sellers above ₹${n0(sellAbove)}. In practice we would review the case well before that, if the price nears ₹${n0(altTp.postBreak)} without the margin holding above 13%, or if the margin falls back under 11% for two quarters.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Refractory', 'A material that keeps its strength at very high temperature; used to line furnaces, ladles and kilns.'],
      ['Magnesia, magnesite', 'Magnesite is the mined mineral; heated, it becomes magnesia (dead-burned or fused), the main raw material for steel linings.'],
      ['Flow control', 'Precision ceramic parts (slide gates, nozzles, stoppers) that start, stop and guide the stream of molten steel.'],
      ['Monolithics, mixes, castables', 'Refractories supplied as powder or paste and shaped on site, rather than as bricks.'],
      ['Total refractory management (TRM), 4PRO', 'Contracts where RHIM supplies, installs and looks after linings, usually paid per tonne of steel. 4PRO adds robots and digital tools.'],
      ['Coke oven', 'A battery of brick chambers that bakes coal into coke for blast furnaces; built from silica bricks.'],
      ['Realisation', 'Revenue divided by tonnes shipped: the average price.'],
      ['Goodwill', 'The part of a purchase price above the value of the assets bought. An impairment writes it down when the business is worth less than hoped.'],
      ['Slump sale', 'Buying a whole business as a going concern for one price.'],
      ['QIP, preferential issue', 'Ways for a listed company to sell new shares: to institutions, or to named investors such as the promoter.'],
      ['Exceptional items', 'Large unusual gains or charges shown separately in the accounts; here, the goodwill impairments.'],
      ['EBITDA', 'Earnings before interest, tax, depreciation and amortisation. We exclude other income; the company includes it.'],
      ['Forward P/E', 'Share price ÷ the next full year\'s EPS.'],
      ['Sep-28E EPS', 'The twelve months to September 2028: half FY28E plus half FY29E.'],
      ['Sector move', 'How far peers\' P/E on 30-Sep-2026 sits above or below their own five-year medians.'],
      ['ROE, ROCE', 'Profit as a percentage of shareholders\' funds, and operating profit as a percentage of all capital used.'],
      ['DCF', 'Discounted cash flow: the value today of future free cash flows.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': 'Orient Refractories before the merger. We have not read its FY18 report, so we give no cause.',
  'ebitdaMargin@FY17': 'Other expenses fell from 18% to 16% of sales (Screener.in).',
  'ebitdaMargin@FY19': 'Material cost rose from 55% to 59% of sales (Screener.in).',
  'ebitdaMargin@FY20': 'Material cost rose from 59% to 62% of sales as RHI India and RHI Clasil were included (Screener.in).',
  'ebitdaMargin@FY22': 'Material cost fell from 62% to 60% of sales and staff cost from 8% to 6%, as sales grew 46% (Screener.in).',
  'pat@FY20': 'RHI India and RHI Clasil included.',
  'sales@FY20': '+86%: not like for like; RHI India and RHI Clasil were merged in (approved in 2021, backdated to 31-Jul-2018).',
  'sales@FY22': '+46%: before any acquisition.',
  'sales@FY23': '+36%: organic growth, plus one quarter of the Dalmia and Hi-Tech plants.',
  'sales@FY24': '+39%: first full year of the bought plants.',
  'ebitdaMargin@FY23': 'Down six points: higher input costs, deal costs of ~₹64 cr and lower-margin plants.',
  'ebitdaMargin@FY25': 'Lower prices (−3.7% a tonne) as rivals added capacity.',
  'ebitdaMargin@FY26': 'Magnesia, freight and rupee costs not fully passed on; weak March quarter.',
  'otherIncome@FY23': 'Includes ₹661 cr goodwill impairment.',
  'otherIncome@FY24': 'Includes ₹326 cr goodwill impairment.',
  'otherIncome@FY26': 'Includes ₹556 cr goodwill impairment.',
  'pat@FY22': '+96%: margin of 19.5%, the best year.',
  'pat@FY23': 'Loss: ₹661 cr impairment; about ₹195 cr profit without it. EPS of −₹24.8 in this table uses year-end shares; the accounts show −₹27.9 on the average count.',
  'pat@FY24': 'Loss: ₹326 cr impairment; about ₹225 cr profit without it.',
  'pat@FY25': 'No exceptional items.',
  'pat@FY26': 'Loss: ₹556 cr impairment; about ₹173 cr profit without it.',
  'otherIncome@Q4FY24': '₹326 cr impairment.',
  'pat@Q4FY26': 'Loss on the ₹556 cr impairment; about ₹39 cr profit without it.',
  'otherIncome@Q4FY26': '₹556 cr impairment, less ₹25 cr of other income (₹20 cr one-off).',
  'sales@Q1FY27': '+6%: price +12%, tonnes −6%.',
};

module.exports = { risks, glossary, statementNotes };
