// Hindustan Zinc report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HINDZINC.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, BL, n0, n1, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, ebitdaSep, shares, evNowFy28, peNowFy28, evAt, evMove } = X;
const perTurn = ebitdaSep / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a superb asset, priced for today's metal prices; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** the world\'s largest integrated zinc producer and India\'s only primary silver producer: irreplaceable Rajasthan mines with 25+ years of life, the lowest-cost zinc chain in the industry, ~74% of India\'s primary zinc market, net cash, and a plan to double capacity. It pays out most of what it earns.' },
    { callout: `**What you are paying:** ${n1(evNowFy28)}x FY28E EV/EBITDA and ${n1(peNowFy28)}x FY28E EPS for earnings that are at a price peak: our FY27E EBITDA is ~50% above FY26 on zinc at a four-year high and silver well above its history, and we expect it to fall in FY28E. Since 2021 the market has paid a median ${n1(OWN.med)}x forward EV/EBITDA; the non-ferrous peers were ${Math.abs(evMove).toFixed(1)}% ${evMove < 0 ? 'below' : 'above'} their five-year medians on 30-Sep-2026. On the street's method and the house multiple the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. Add the ~{{F.divYield.0|n1}}% FY27E dividend yield and the expected 12-month return is in single digits, below our 12.5% cost of equity.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `The stock would have to fall ~${Math.round((1 - buyBelow / price) * 100)}% from ₹${n0(price)}; its 52-week low was ₹${n0(X.M.price.low52)}`],
      ['Zinc holds ~US$3,800+ into FY28 (a lasting mine-supply deficit)', 'Medium', 'LME stocks, treatment charges, Chinese smelter output'],
      ['Silver recovers to US$70+', 'Low-Medium', 'Fed path, solar demand, Indian import duty'],
      ['Debari and tailings on time; ~650 ktpa smelter approved at sensible cost', 'Medium', 'Board approval (3QFY27); capex vs ₹4 lakh a tonne'],
      ['Higher payout without straining the expansion', 'Medium', 'Interim dividends; net cash'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Silver falls to ~US$50 (rates up, solar demand slows)', 'Medium', `~₹${n0(10 * 212)} cr less EBITDA a year vs our US$60 (~${Math.round(2120 / F.ebitda[1] * 100)}% of FY28E)`],
      ['Zinc squeeze unwinds to US$3,000', 'Medium', `~₹${n0((BL.zincUsd[1] - 3000) / 100 * 740)} cr less FY28E EBITDA vs our US$${n0(BL.zincUsd[1])}`],
      ['Rupee appreciates', 'Low', 'Each ₹1 per dollar ≈ ₹325-350 cr of annual EBITDA'],
      ['Government OFS (27.92%) or Vedanta stake sales at a discount', 'Medium', 'Supply of stock; the stock fell ~8% when the Nov-2024 OFS (₹505 floor) was announced'],
      ['Value leakage to Vedanta (brand fee, related-party trades, dividends timed for the parent)', 'Medium', 'Brand fee ₹1,171 cr in FY26 (3% of turnover) to 2030'],
      ['Rajasthan royalty demands or new state mineral levies', 'Low-Medium', '₹1,925 cr + ₹311 cr + ₹324 cr under dispute'],
      ['Expansion cost or delay', 'Medium', '₹40,000-50,000 cr over five years; volume only from 2QFY29'],
    ], source: 'GAM Research; company sensitivities (Q1FY27 deck)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers, and sellers above ~₹${n0(sellAbove)}, unless zinc or silver hold high enough to lift FY28E EBITDA well above our ₹{{F.ebitda.1|num}} cr.`,
      `**Why we are below the street (median ₹${n0(medTp)}):** the July targets were set when spot zinc was lower but silver higher; IIFL and Antique use 9-10x, above the stock's ${n1(OWN.med)}x forward median. At 9x our target would be ₹${n0(evAt(9))}; at 10x ₹${n0(evAt(10))}.`,
      `**Biggest swing factors:** the multiple (each 1x ≈ ₹${n0(perTurn)} a share), silver (each US$1/oz ≈ ₹210 cr of EBITDA, ~₹${n1(210 * MULT.base / shares)} a share at ${MULT.base}x) and zinc (each US$100/t ≈ ₹740 cr, ~₹${n0(740 * MULT.base / shares)} a share).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Zinc cost Q1FY27', v: 'US$851/t', d: 'lowest since the underground transition' },
      { k: 'Silver share of profit', v: '~46%', d: 'LBMA US$73 in Q1, ~US$61 on 30-Sep' },
      { k: 'FY27E EBITDA', v: '₹{{F.ebitda.0|num}} cr', d: 'FY26 ₹22,080 cr' },
      { k: 'EV/EBITDA FY28E', v: `${n1(evNowFy28)}x`, d: `own forward median since 2021 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LME / LBMA', 'London Metal Exchange (zinc and lead prices) and London Bullion Market Association (silver price benchmark).'],
      ['Mined metal / refined metal', 'Metal contained in the ore and concentrate mined; metal actually produced by the smelters and sold.'],
      ['Concentrate', 'Ore crushed and floated to ~50% zinc or ~60% lead before smelting. Hindustan Zinc smelts its own and rarely sells any.'],
      ['Cost of production (COP)', 'The company\'s cash cost per tonne of zinc, after deducting the value of by-products such as sulphuric acid; shown with and without royalty.'],
      ['Net cash cost (GAM)', 'Our measure: all costs except royalty, less by-product revenue, per tonne of zinc and lead sold, in US$.'],
      ['Royalty / DMF / NMET', 'Payments to the state on mined metal (zinc 10%, lead 14.5% of the metal price; silver 7%), plus a district fund (30% of royalty) and an exploration trust (2%).'],
      ['Premium (realisation over LME)', 'How far the company\'s selling price is above the LME or LBMA price: Indian buyers pay import parity (freight and duty).'],
      ['Treatment charge (TC)', 'The fee a smelter charges a miner to process concentrate; record-low or negative TCs mean concentrate is scarce. An integrated miner-smelter neither pays nor earns it.'],
      ['Brand and strategic services fee', 'A fee Hindustan Zinc pays Vedanta for the brand and services: 3% of consolidated turnover from Apr-2025.'],
      ['OFS', 'Offer for sale: a large shareholder sells shares through the stock exchange, usually at a discount.'],
      ['EV/EBITDA', 'Enterprise value (market value less net cash) ÷ EBITDA (profit before interest, tax, depreciation and other income).'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the required annual return used to discount future cash (here the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+30%: zinc averaged US$3,257/t.',
  'ebitda@FY23': '₹17,515 cr: zinc US$3,319/t, the price peak.',
  'pat@FY23': '₹10,511 cr; ₹75.50 a share paid out (₹31,901 cr).',
  'sales@FY24': '−15%: zinc fell 25% to US$2,475/t.',
  'ebitda@FY24': '−22% to ₹13,676 cr despite record silver output (746 t).',
  'sales@FY26': '+20%: silver US$53.1/oz (+75%); silver 24% of revenue.',
  'ebitdaMargin@FY26': '54%: zinc COP down to US$959/t.',
  'pat@FY26': 'Record ₹13,832 cr; EPS ₹32.74.',
  'capex@FY26': '₹5,262 cr incl. ₹1,971 cr growth.',
  'sales@Q4FY26': '₹13,544 cr: silver averaged US$84.3/oz.',
  'ebitda@Q1FY27': 'Record: zinc US$3,466, silver US$73.2, INR 94.6, COP US$851/t.',
  'pat@Q1FY27': '₹5,469 cr, +145% year on year.',
  'sales@FY27E': 'GAM: zinc US$3,725/t, silver US$64/oz, 1,100 kt.',
  'ebitda@FY28E': 'GAM: lower on zinc US$3,300 and silver US$60.',
  'capex@FY28E': 'GAM: ₹11,000 cr (Debari smelter, tailings plant).',
  'pat@FY29E': 'GAM: depreciation rises with the expansion.',
};

module.exports = { risks, glossary, statementNotes };
