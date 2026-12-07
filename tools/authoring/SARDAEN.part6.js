// Sarda Energy & Minerals report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SARDAEN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, POST, PRE, MULT, POSTMULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, shares, nc27, atMult, segSep } = X;
const perCr = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-bought power plant inside a careful metals group, priced as if the next ten years will look like the last two; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** 600 MW of coal power with its own mine (bought for ₹1,784 cr), 167 MW of hydro, and a small integrated steel and ferro-alloy business; no net debt; EBITDA of ~₹2,000-2,100 cr and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers; and a ₹10,000 cr project pipeline that starts to earn in FY31.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers. The stock's own forward median is ${n1(OWN.med)}x since 2021: ${n1(PRE.med)}x before the SKS deal, ${n1(POST.med)}x since. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) plus ₹${n0(nc27)} cr of net cash gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. On the post-deal window alone the answer is ₹${n0(atMult(POSTMULT))}. The one broker target is ₹${n0(medTp)} at 11x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall; at ~₹${n0(sellAbove)} or below it would be a HOLD`],
      ['Most of the uncontracted IPP capacity signed on long PPAs near ₹6 a unit', 'Medium', `Each ₹0.10 a unit on ~4,000 MU ≈ ₹40 cr of EBITDA (₹${perCr(40)} a share); it would also justify a multiple nearer the post-deal ${n1(POST.med)}x`],
      ['The second 600 MW approved at a cost and with a PPA that show a return above 12%', 'Medium', 'Environmental clearance (2027), board-approved cost, PPA tenders'],
      ['Steel and ferro-alloy margins back to FY25 levels', 'Low-Medium', `+3 pts on both ≈ ₹115 cr of EBITDA (₹${perCr(115)} a share)`],
      ['Loans to the promoter holding company repaid and not renewed', 'Low', 'FY27 annual report, note on related parties'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Merchant power prices fall as solar, storage and new coal plants arrive', 'Medium', 'Hits the uncontracted ~40% of the IPP and Sikkim hydro; our bear case gives {{scen.bear.tp|inr}}'],
      ['A long outage at the one plant that earns most of the profit', 'Low-Medium', 'A 45-day shutdown of one unit took Q3FY26 power EBIT to ₹168 cr from ₹331 cr the quarter before'],
      ['The 600 MW expansion costs more, slips past FY31 or is built without PPAs', 'Medium', 'Net cash turns to net debt by FY29E on our numbers; returns diluted'],
      ['Coal-block or hydro approvals slip; royalty or cess changes (₹127 cr energy-cess claim is contested)', 'Medium', 'Delays the "quadruple mining" plan; contingent liabilities ₹323 cr'],
      ['Treasury losses or more lending to group companies', 'Low-Medium', '₹297 cr in listed shares; ₹425 cr of related-party loans'],
      ['De-rating towards the pre-deal multiples (3-7x)', 'Medium', `Our bear multiple (${MULT.bear}x) comes from those years`],
    ], source: 'GAM Research; AR FY26; quarterly results' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and would rate it HOLD between there and ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a call on the multiple, not on the business.** Our EBITDA is close to the only published estimate. The whole gap is whether Sarda deserves ${n1(POST.med)}x (the two years since the deal) or ${n1(OWN.med)}x (the five-year record). Each 0.5x is ~₹${n0(0.5 * ebSep / shares)} a share. Our rule takes the full record; we show the other answer (₹${n0(atMult(POSTMULT))}) so the reader can judge.`,
      '**What would change our mind:** long PPAs for the rest of the plant, an approved and contracted expansion, or two quarters showing that FY26\'s power margins hold without one-offs.',
      '**Be aware of thin coverage and a 27% free float:** one retail-desk target, institutions own 7%. The price can stay away from any estimate of value for a long time.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Power share of segment EBITDA', v: '67%', d: 'FY26; 29% in FY24' },
      { k: 'Sep-28E EBITDA', v: `₹${n0(ebSep)} cr`, d: `FY26 ₹1,787 cr; power ₹${n0(segSep.power)} cr of segments` },
      { k: 'Net debt', v: 'Nil', d: 'Jun-2026; ₹10,000 cr of projects ahead' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MW / MU', 'Megawatt (capacity) / million units of electricity (1 unit = 1 kilowatt-hour). 100 crore units = 1,000 MU.'],
      ['IPP', 'Independent power producer: a plant that sells power to others, here the 600 MW Binjkot plant bought from SKS Power.'],
      ['Captive power', 'Power a company generates for its own factories.'],
      ['PLF', 'Plant load factor: units generated as a share of what the plant could generate running flat out all year.'],
      ['PPA', 'Power purchase agreement: a contract to sell power at an agreed tariff, medium-term (about five years) or long-term (25 years or more).'],
      ['Merchant / exchange sales', 'Power sold short-term at market prices, for example on the day-ahead market of the power exchange.'],
      ['IBC / NCLT', 'Insolvency and Bankruptcy Code / National Company Law Tribunal: the process and court through which SKS Power was sold.'],
      ['Sponge iron / pellets / billets / wire rod', 'Iron made by reducing ore with coal / iron-ore fines baked into balls for that process / semi-finished steel / rolled steel coil for wires and fasteners.'],
      ['Ferro alloys', 'Alloys of iron with manganese or silicon, added to steel in the furnace. MVA is the furnace transformer rating, a measure of capacity.'],
      ['Segment EBITDA', 'Segment result (profit before interest and tax) plus segment depreciation, as reported; it includes other income booked in segments.'],
      ['EBITDA, Screener basis', 'Revenue less operating costs, before other income, depreciation, interest and tax. The company\'s own EBITDA adds other income.'],
      ['Bridge', 'The line that takes the sum of segment EBITDA to EBITDA on Screener\'s basis (other income counted in segments, net of unallocated items).'],
      ['Tariff true-up / arrears', 'Extra revenue for past years booked when a regulator approves a higher final cost for a regulated plant.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock (here after the SKS Power purchase), which makes a long history less representative.'],
      ['DCF', 'Discounted cash flow valuation; discount rate 12.2% here (the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Steel downturn; profit ₹13 cr.',
  'sales@FY18': '+52%: steel and alloy prices recover.',
  'sales@FY22': '+78%: record steel and ferro-alloy prices; Sikkim hydro (113 MW) in the numbers.',
  'ebitda@FY22': 'Peak of the commodity cycle: steel and ferro-alloy EBIT ₹1,170 cr.',
  'pat@FY22': 'EPS ₹22.31, not passed until FY26.',
  'ebitda@FY23': 'Ferro-alloy EBIT fell from ₹536 cr to ₹194 cr.',
  'ebitda@FY24': 'Trough: steel and alloy prices down; power still small.',
  'sales@FY25': '+20%: SKS Power (600 MW) from 21-Aug-2024.',
  'ebitda@FY25': 'Power segment EBITDA ₹734 cr (₹264 cr in FY24).',
  'ebitda@FY26': 'First full year of the IPP: power EBITDA ₹1,356 cr.',
  'ebitdaMargin@FY26': 'Power is two-thirds of segment EBITDA.',
  'pat@FY26': '₹1,106 cr to owners (+58%); tax mostly deferred.',
  'cfo@FY26': 'Operating cash ₹1,735 cr; cash tax ₹18 cr thanks to SKS tax losses.',
  'ebitda@Q1FY26': 'Unusually high merchant power prices.',
  'ebitda@Q3FY26': '45-day shutdown of one 300 MW unit.',
  'ebitda@Q1FY27': 'Includes ~₹129 cr of Sikkim tariff arrears; billet and wire-rod output down two-thirds.',
  'pat@Q1FY27': '₹458 cr to owners incl. ~₹93 cr of one-time arrears (after minorities).',
  'sales@FY27E': 'GAM: includes ₹163 cr of arrears in Q1.',
  'ebitda@FY27E': 'GAM: ~₹1,920 cr before the arrears.',
  'ebitda@FY28E': 'GAM: power ₹1,525 cr, steel ₹406 cr, ferro alloys ₹315 cr, less ₹225 cr bridge.',
  'capex@FY28E': 'GAM: ₹700 cr plus ₹800 cr assumed for the second 600 MW.',
  'capex@FY29E': 'GAM: ₹700 cr plus ₹2,000 cr assumed for the second 600 MW.',
};

module.exports = { risks, glossary, statementNotes };
