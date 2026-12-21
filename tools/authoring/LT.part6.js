// Larsen & Toubro report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./LT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, A, V, n0, n1, pc, b, price, shares, CO, COP, MULT, ALT, altTp, SOTP, rating, buyBelow, sellAbove, medTp, stakePs, coreNow, coreSepNow, fwd27, fwdNow, FY, Q1, BUILD, fy26Core } = X;
const up = t => pc((t / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the best order book in its history, priced close to fair value',
  blocks: [
    { callout: `**What you are buying:** India's largest engineering and construction group with an order book of ₹${n0(Q1.orderBook)} cr (3.8 years of project revenue), a AAA balance sheet with ₹${n0(Q1.liquid)} cr of liquid funds, and majority stakes in LTIMindtree, LTTS and L&T Finance worth ₹${n0(stakePs)} a share after a 20% discount. Plus a set of new ventures (green hydrogen, data centres, electronics, semiconductors) that will absorb ₹42,400 cr over five years.` },
    { callout: `**What you are paying:** ₹${n0(price)}, or ${n1(fwd27)}x our FY27E and ${n1(fwdNow)}x FY28E consolidated EPS. Taking out the stakes, the core business is priced at ${n1(coreNow)}x FY28E core earnings: below the ~${Math.round(COP.med)}x of the last three years, above the ~20x of 2021-22, for core profit growth of about ${Math.round((Math.pow(BUILD[2].core / fy26Core, 1 / 3) - 1) * 100)}% a year on our numbers.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Project margin back above 8%', 'Medium', 'Energy-Conventional margin as legacy jobs end; Infrastructure margin once water provisions reverse. Each 0.5 point is about ₹7 of core EPS in FY28E'],
      ['The conflict eases and Gulf jobs catch up', 'Medium', 'Energy-Green revenue (down 11% in Q1FY27); client agreements on extension costs'],
      ['Order inflow above the 10-12% guidance', 'Medium to high', 'Gulf hydrocarbon awards management expects \'very soon\'; domestic thermal and transmission orders'],
      ['Working capital stays near 5% instead of returning to 10%', 'Low to medium', 'Net working capital each quarter; operating cash flow excluding financial services'],
      ['A lower share price', '–', `On the rule the stock is a BUY below ₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The conflict runs into FY28', 'Medium', 'Management: \'it will become a problem\'. About 37% of the order book is in the Middle East and half the book is fixed-price; our bear case takes 0.7 points off project margins and four points off growth'],
      ['Extension costs are not recovered', 'Medium', 'Recovery is negotiated job by job; the Energy-Conventional margin fell 3.4 points in two years on legacy overruns'],
      ['Other income normalises faster', 'Medium to high', `We assume ₹${n0(F.otherIncome[0])} cr in FY27E after ₹${n0(Q1.otherIncome)} cr in Q1; each ₹1,000 cr is about ₹4-5 of EPS`],
      ['Lakshya 31 investments earn poor returns', 'Medium', 'Green hydrogen and data centres are asset-heavy; the Hyderabad Metro cost a ₹6,013 cr write-off at the parent'],
      ['Domestic public ordering or payments slow', 'Low to medium', 'Water projects in FY26 showed how quickly execution and collections can stall'],
      ['The subsidiaries\' prices fall', 'Medium', `A 10% fall in all three takes about ₹${n0(stakePs / 10)} off the target; we rate L&T Finance SELL`],
      ['The core multiple returns to its pre-2023 level', 'Low to medium', `At the pre-2023 median of about 20x the sum of the parts is about ₹${n0(Math.round((20 * SOTP.base.coreEps + stakePs) / 10) * 10)}`],
    ], source: 'GAM Research' } },
    { p: `**How we would act:** ${rating} on the house rule: target ₹${n0(V.tp)}, ${up(V.tp)} from ₹${n0(price)}. ${ruleText} The stock is a BUY below ₹${n0(buyBelow)} and a SELL above ₹${n0(sellAbove)}. The upside sits a fraction under the BUY threshold, so this is a HOLD that small moves in the price or in the subsidiaries' prices can turn into a BUY; we would rather wait for evidence on the margin than stretch for it. The street's median target is ₹${n0(medTp)}.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['EPC', 'Engineering, procurement and construction: the contractor designs the project, buys the equipment and builds it for an agreed price'],
      ['Order book / order inflow', 'Value of signed contracts not yet executed / value of new contracts signed in the period'],
      ['PPM', 'Projects & Manufacturing: L&T\'s name for its four contracting and manufacturing segments together'],
      ['Fixed-price contract', 'The contractor bears cost increases; the alternative has price-variation clauses linked to input indices'],
      ['Net working capital (% of revenue)', 'Receivables, unbilled revenue and inventories less payables and customer advances, for the non-finance businesses'],
      ['ECL', 'Expected credit loss: a provision against receivables based on how long they have been outstanding'],
      ['Core business / core EPS', 'In this report: the group excluding L&T\'s share of LTIMindtree, LTTS and L&T Finance'],
      ['SOTP', 'Sum of the parts: each business valued separately and added up'],
      ['Holding discount', 'A reduction applied to the market value of listed stakes held through a parent (we use 20%)'],
      ['Sep-28E', 'The twelve months to September 2028: half of FY28E plus half of FY29E'],
      ['Operating profit (Screener basis)', 'Revenue less operating costs, excluding other income and before L&T Finance\'s interest cost; higher than the company\'s EBITDA'],
      ['Lakshya 31', 'L&T\'s five-year plan for FY27-31, announced on 5-May-2026'],
      ['CarbonLite', 'L&T\'s thermal-power EPC business (boilers, turbines and plant construction)'],
      ['Jal Jeevan Mission', 'Central government programme for piped drinking water to rural homes; a large source of water-project orders'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY21': 'Includes a large gain on the sale of a business (profit before exceptional items ₹6,965 cr).',
  'sales@FY21': '-7%: COVID lockdowns stopped project sites.',
  'sales@FY23': '+17%: execution recovers; order inflow strong.',
  'sales@FY24': '+21%: Gulf hydrocarbon and solar jobs ramp up; share count falls 2% after the buyback.',
  'ebitdaMargin@FY24': 'Down ~1.8 points: low-margin projects grow much faster than IT services.',
  'sales@FY25': '+16%.',
  'sales@FY26': '+12% against 15% guided: water projects and early-stage Gulf jobs slowed revenue.',
  'otherIncome@FY26': 'Screener nets the ₹1,722 cr labour-code charge (exceptional) against other income; company-basis other income was ₹5,761 cr.',
  'pat@FY26': '₹16,084 cr after exceptional items; ₹17,238 cr before (+18%).',
  'sales@FY27E': 'Nabha Power and Hyderabad Metro leave the group (about ₹4,000 cr of revenue); soft first half.',
  'otherIncome@FY27E': 'Company-basis other income (FY26 comparable ₹5,761 cr): Q1FY27 alone was ₹2,377 cr.',
  'pat@FY27E': 'Before exceptional items; the tax line in the forecast also carries minority interests.',
  'otherIncome@Q3FY26': 'Negative on Screener\'s basis: the labour-code charge (₹1,791 cr in the quarter) is netted against other income.',
  'pat@Q3FY26': 'After the labour-code charge.',
  'sales@Q1FY27': '+7%: Infrastructure −3%, Energy-Green −11% (supply chain), Energy-Conventional +14%, Technology +15%.',
  'otherIncome@Q1FY27': '+75%: larger surpluses and higher yields; management says not the new norm.',
  'opm@Q1FY27': 'Company EBITDA margin 9.0% (9.9%): ~₹250 cr of extra credit-loss provisions in water and old India projects.',
};

module.exports = { risks, glossary, statementNotes };
