// Cera Sanitaryware report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CERA.ctx2');
const { ruleText } = require('../../src/ratings');
const { F, AS, LINES, n0, n1, n2, pc1, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector, tpAt, sepNow, mv, upUnrounded, tpUnrounded } = X;
const { exHigh } = require('./CERA.part5');
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cash-rich bathware brand at ${n1(sepNow)}x Sep-28E EPS; ${rating} on the house multiple, if the margin comes back`,
  blocks: [
    { callout: '**What you are buying:** one of India\'s leading bathware brands, with 7,000+ dealers, a plant in Gujarat that makes the complex half of its range, no debt and ₹943 cr of cash. Revenue is growing at close to 20% for the first time in three years, helped by price rises and by rivals\' supply trouble in Morbi. What you are not yet buying is the margin: 13.1% in FY26 and 10.1% in Q1FY27 against 15-16% in FY23-FY25.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, against a forward median of ${n1(FM.median)}x since 2021 and the street's 30x. About ₹${n0(X.treas0 / F.shares)} a share of the price is net cash. The stock has fallen ${Math.abs(Math.round(X.M.price.returns['1y']))}% in a year and is below every broker target we found. That is the market saying it wants to see the margin first.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Margin back above 14%', 'Medium', 'Q2FY27 results (due by mid-November 2026) and Q3FY27: gross margin moving from 46% towards 51%, EBITDA margin above 14% by Q3'],
      ['Volume growth holds as prices rise', 'Medium', 'Sanitaryware volume +7-10%, faucetware +10-18% through H2FY27 against a tougher base'],
      ['Cash is put to work or returned', 'Low-medium', 'A decision on the ₹150 cr plant by March 2027; a second buyback or a higher payout'],
      ['Brass eases', 'Unknown', 'Brass below ₹850/kg would let the 16% faucet price rise drop through to margin'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Margin stays near 12-13%', 'Medium-high', `Brass keeps rising or discounts stay high: our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}} and a value of {{scen.bear.tp|inr}}`],
      ['Morbi recovers and prices fall', 'Medium', 'Cera\'s 2026 volume gains came partly from rivals\' shortages; BOB Capital lists share loss as a risk'],
      ['Projects pulled forward', 'Medium', `Projects were ${Q1.projectShare}% of Q1FY27 revenue after Cera rushed old-price orders out; H2 growth may be thinner`],
      ['The market does not re-rate', 'Medium-high', `On the last 12 months' multiple (${ALT.post12}x) the value is ₹${tpAt(ALT.post12)}; at today's ${n1(sepNow)}x it is the price`],
      ['Treasury income falls', 'Low-medium', 'Each point of yield on ~₹900 cr of cash is ~₹9 cr of pre-tax profit, about ₹5 of EPS'],
      ['New brands keep losing money', 'Medium', 'Senator and Polipluz cost ~₹25-28 cr in FY27 (salaries and publicity) for ~₹60-80 cr of targeted revenue; their head has left'],
      ['Housing slowdown', 'Low-medium', 'Bathware follows completions and renovation; retail was weak for nine quarters to Q2FY26'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText} Before rounding the value is ₹${n1(tpUnrounded)} (${pc1(upUnrounded)}), so the rating does not turn on rounding.`,
      `**The target rests on the house multiple and on the margin.** ${MULT.base}x is Cera's own forward median since 2021 (${n1(FM.median)}x) moved by the building-materials peers' ${pc1(sector)}. The stock trades at ${n1(sepNow)}x. Later windows give ${ALT.post25}-${ALT.post12}x and ₹${tpAt(ALT.post25)}-${tpAt(ALT.post12)}, which is HOLD, and we think those are closer to what the market will pay until the margin is proven. The EV/EBITDA cross-check (₹${n0(mv('ev').value)}) supports the target; the DCF (₹${n0(mv('dcf').value)}) supports only the current price.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives HOLD above ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      '**What we would do:** the rule says BUY and the balance sheet limits the downside, but this is a BUY that depends on one number. We would build a position in steps and add only when a quarter shows the EBITDA margin back above 14%. If Q2 and Q3FY27 both come in below 13%, our FY28E margin of 14.3% is wrong and the value falls towards the bear case.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 revenue growth', v: `+${n1(Q1.revenueYoY)}%`, d: 'sanitaryware +14%, faucetware +25%' },
      { k: 'EBITDA margin', v: `${n1(Q1.ebitdaMargin)}%`, d: 'Q1FY27; 13.1% in FY26, 16.3% in FY23' },
      { k: 'Cash and equivalents', v: `₹${n0(Q1.cash)} cr`, d: 'Jun-2026; about 14% of market value' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(sepNow)}x`, d: `forward median since 2021: ${n1(FM.median)}x; street 30x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Sanitaryware', 'Ceramic bathroom products: WCs, wash basins, cisterns'],
      ['Faucetware', 'Taps, mixers, showers and related fittings, mostly made of brass'],
      ['Wellness', 'Bathtubs, shower enclosures, steam and whirlpool products, kitchen sinks'],
      ['Outsourced / bought-in', 'Products made by other manufacturers to Cera\'s design and sold under its brand'],
      ['Morbi', 'A cluster of ceramic factories in Gujarat where most unorganised sanitaryware and tiles are made'],
      ['Kiln', 'The furnace in which ceramic sanitaryware is fired; Cera has two at Kadi'],
      ['Projects / retail', 'Sales to builders and institutions on contract / sales through dealers to households'],
      ['Turnover discount', 'A rebate paid to dealers for reaching sales targets; deducted from revenue from Q1FY27'],
      ['Comparable base', 'FY26 revenue restated by us to the new presentation (about ₹1,988 cr against ₹2,050 cr reported)'],
      ['Mark-to-market (fair-value) gain', 'The rise in the value of investments held, booked as income even if not sold'],
      ['Exceptional items', 'Gains or charges that should not recur (FY26: past-service cost under the new Labour Codes)'],
      ['Buyback (tender offer)', 'The company buys its own shares from holders at a fixed price; Cera bought 1.08 lakh shares at ₹12,000 in 2024'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+20%: post-Covid rebound.',
  'sales@FY23': '+25%: housing recovery and price rises; margin peak 16.3%.',
  'otherIncome@FY24': '₹59 cr: gains on debt funds as bond yields fell.',
  'pat@FY25': 'Flat EBITDA; helped by ₹34 cr of credit balances written back and a 19.5% tax rate.',
  'ebitdaMargin@FY26': '13.1%: brass up ~30%, higher trade discounts, new-brand costs; no price rise until March.',
  'otherIncome@FY26': 'Screener nets the ₹7.8 cr labour-code exceptional charge; reported other income ₹52.9 cr.',
  'pat@FY26': '−17%: lower margin and lower treasury gains.',
  'sales@FY27E': 'New presentation (discounts netted): +18% like for like, +14.6% against reported FY26.',
  'ebitdaMargin@FY27E': 'Below the 13.5-14% guidance: Q1 was 10.1% and Q2 is still affected.',
  'ebitdaMargin@FY28E': 'Price rises fully in; both kilns running.',
  'capex@FY28E': 'Assumes the ₹150 cr sanitaryware plant is approved (not yet decided).',
  'sales@Q1FY26': 'Restated to ₹407 cr (₹419 cr as first reported).',
  'sales@Q2FY26': 'As reported (old presentation).',
  'otherIncome@Q3FY26': 'Net of the ₹18.5 cr labour-code provision (exceptional).',
  'otherIncome@Q4FY26': 'Includes the ₹10.7 cr write-back of that provision.',
  'sales@Q4FY26': 'Restated to ₹624 cr (₹644 cr as first reported).',
  'sales@Q1FY27': '+19.5% like for like: volume-led.',
  'opm@Q1FY27': '10.1%: wage arrears, one kiln shut, old-price project orders.',
};

module.exports = { risks, glossary, statementNotes };
