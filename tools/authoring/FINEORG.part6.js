// Fine Organic report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./FINEORG.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, price, MULT, OWN, rating, buyBelow, sellAbove, medTp, epsSep, sector, pc1, tpAt, mv } = X;
const keep = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * keep / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run franchise in a growth pause, priced as if the pause were over; ${rating} on the house rule`,
  blocks: [
    { callout: '**What you are buying:** India\'s pioneer and largest maker of oleochemical food and polymer additives, with 950+ customers, no debt, ~₹1,500 cr of cash and a 50-year record. You are also buying flat volumes until the SEZ starts (late FY28 at best), a margin that has swung from 19% to 27% with vegetable-oil prices, three overseas projects run by a small family team, high family pay and a related-party acquisition.' },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, close to the stock's own five-year median, while the specialty-chemicals sector trades ${Math.abs(Math.round(sector))}% below its own. The house rule (${n1(OWN.med)}x own median × the ${pc1(sector)} sector move = ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}) gives {{dcf.tp|inr}}, below every broker (₹4,510-6,357; median ₹${n0(medTp)}). Even at Motilal Oswal's 28x our EPS gives ~₹${n0(tpAt(28))}; the DCF gives ₹${n0(mv('dcf').value)}. ${ruleText}` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['SEZ capex visible and on time', 'Medium', 'CWIP and capex in the Sep-2026 and Mar-2027 balance sheets; any firm start date'],
      ['Margin holding above 22% as prices normalise', 'Low-medium', `Each 1pp of EBITDA margin in FY28-29E is worth ~₹${n0(tpPerPp(1))} a share at ${MULT.base}x`],
      ['US plant cost and phasing announced with a clear return case', 'Medium', 'Management promised a figure "within next quarter" (May-2026)'],
      ['Sector re-rating', 'Low-medium', `At the own median (${MULT.bull}x, no de-rating) the base EPS gives ~₹${n0(tpAt(MULT.bull))}`],
      ['The share price itself', '–', `On a {{dcf.tp|inr}} target the rule gives BUY below ~₹${n0(buyBelow)}, HOLD up to ~₹${n0(sellAbove)} and SELL above`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Vegetable-oil prices fall and Q1\'s realisation gains reverse', 'Medium', 'FY24 showed revenue can fall 30% in a year when prices normalise; bear case margin ~19-20%'],
      ['SEZ delayed into FY29 or slow to fill', 'Medium', `Bear case: Sep-28E EPS ₹${n2(epsSep.bear)}, target {{scen.bear.tp|inr}}`],
      ['US plant: large capex, no US operating experience', 'Medium', 'Cash and returns diluted for years; management itself expects "initial hiccups"'],
      ['Related-party and pay decisions', 'Low-medium', 'Oleofine stake partly from a promoter company; executive pay rising faster than profit'],
      ['Liquidity', 'Medium', '75% promoter holding, ~11% with mutual funds: sharp moves on small flows'],
    ], source: 'GAM Research' } },
    { callout: `**How we would act:** ${rating} at ₹${n0(price)} with a {{dcf.tp|inr}} target. We like the business and the balance sheet, and Fine has been honest about the pause. But on the house rule the stock prices in growth that only starts in FY29, at a multiple the rest of the sector no longer gets. We would turn more positive on visible SEZ progress plus a price nearer ₹${n0(buyBelow)}, or if the sector re-rates; we would turn more negative if Q1's margin proves to be a price spike, as FY23's did.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Glossary', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'Meaning'], wide: [1], rows: [
      ['Oleochemicals', 'Chemicals made from vegetable oils and animal fats (fatty acids, alcohols, esters) instead of crude oil'],
      ['Emulsifier', 'An additive that keeps oil and water mixed, e.g. in bread, margarine, chocolate and creams'],
      ['Slip / anti-block / anti-fog additives', 'Polymer additives that let plastic film slide and open easily, stop layers sticking, and keep film clear of water droplets'],
      ['SEZ / JNPA', 'Special Economic Zone (export-oriented, with tax and duty benefits) at the Jawaharlal Nehru Port Authority near Mumbai'],
      ['JV / equity method', 'Joint venture; Fine books only its share of the JV\'s profit or loss, not its revenue'],
      ['EBITDA margin', 'Operating profit before depreciation, interest, tax and other income, as a share of revenue'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest EPS of the previous three years; left out of the own-multiple median'],
      ['Forward P/E / Sep-28E', 'Share price ÷ next full fiscal year\'s EPS; Sep-28E = half FY28E plus half FY29E'],
      ['Sector move', 'The median of the peers\' trailing P/E at the 30-Sep-2026 close against their own five-year medians'],
      ['DCF / FCFF / WACC', 'Discounted cash flow; free cash flow to the firm; weighted average cost of capital'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+66%: Patalganga phase 2 in use and higher oil-linked prices.',
  'sales@FY23': '+61%: post-Covid shortages at Western rivals; Fine had stocked raw materials (chairman: "not a normal year").',
  'ebitdaMargin@FY23': '27.4%: the peak; management calls 18-20% sustainable.',
  'sales@FY24': '−30%: prices normalised; volumes capped by full plants.',
  'pat@FY24': '−33% from the FY23 peak, but EPS (₹134) stayed above half of FY23 (₹202), so not a trough year under the house rule.',
  'otherIncome@FY26': '₹124 cr on Screener includes the ₹7 cr insurance exceptional; company other income ₹116.7 cr (interest ₹84.9 cr, exchange gains ₹28.0 cr).',
  'dep@FY26': '₹18 cr in Q4 after new leases and capitalised R&D, office and warehouses.',
  'capex@FY26': '₹142 cr: R&D, warehouses, office and the start of SEZ spending.',
  'sales@FY27E': 'Price-led: Q1FY27 +18% on higher realisations; volumes flat until the SEZ.',
  'sales@FY29E': 'First full year of the JNPA SEZ plant (phase 1), at low utilisation.',
  'capex@FY27E': 'Mostly SEZ phase 1 (₹700-750 cr over FY27-28); no US plant.',
  'sales@Q1FY27': '+18% YoY: exports +26%, domestic +7% (MOSL); realisations up with vegetable-oil prices.',
  'opm@Q1FY27': '25%: gross margin 45.4%, above management\'s 18-20% EBITDA range.',
  'otherIncome@Q1FY26': 'Includes the ₹7 cr Badlapur business-interruption insurance receipt (exceptional).',
};

module.exports = { risks, glossary, statementNotes };
