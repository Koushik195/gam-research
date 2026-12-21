// Nava report, part 6: honest summary and risks, glossary, statement notes.
const X = require('./NAVA.ctx');
const { F, n0, n1, price, rating, OWN, OWNRR, MULT, SENS, fwdPe, ndF, ndEb, impliedX, buyBelow, X: MX } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run plant, a better credit story than five years ago, and a price that already assumes it stays that way; ${rating}`,
  blocks: [
    { callout: '**What you are buying:** two-thirds of a 300 MW mine-mouth coal plant in Zambia that runs ~90% of the time under a 20-year dollar contract, with a second 300 MW unit and 100 MW of solar coming on the same site; 414 MW of old Indian merchant plants and two silico-manganese smelters at 100%; a ~US$255 m bet on Zambian sugar and avocados; ₹1,297 cr of net cash at Mar-2026 spent on the build, with US$450 m of project debt raised in Zambia. Family-controlled, clean accounts, a modest dividend.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(MX.fwdEvNow)}x our FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS. Our parts are worth ₹${n0(price)} only at ${n1(impliedX)}x Sep-28E EBITDA. The stock's own median since 2021 is ${n1(OWN.med)}x; it traded at 2-4x while ZESCO was not paying and at 8-10x after the arrears were collected. The price assumes the post-award multiple is the new normal for a business whose only customer for 70% of its EBITDA is a state utility that ran up years of arrears within the last five years.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Phase II on time, at Phase I-like margins', 'Medium', 'Unit 1 synchronisation (~Jun-2027 on current guidance); a 48% margin instead of our 40% adds ~US$15 m of EBITDA a year'],
      ['ZESCO pays on time for two more years', 'Medium-high', 'Maamba receivables (US$67.9 m at Jun-26, ~3 months of billing), Zambian tariff reforms, IMF programme reviews'],
      ['A higher multiple is earned, not assumed', '–', `${SENS[1].mult}x (median since Apr-2024 × peers' move) would give ₹${n0(SENS[1].tp)}; we follow the full-window rule`],
      ['Cash returned rather than reinvested', 'Low-medium', 'A third buyback or a higher payout instead of more agribusiness capex'],
      ['A lower entry price', '–', `BUY below ₹${n0(buyBelow)} on our current target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['ZESCO stops paying again', 'Low-medium', 'It happened in 2019-22: overdue bills built up to hundreds of millions of dollars (US$490 m has since been collected under the award), Maamba could not service its debt, and the stock traded at 2-3x EBITDA. Phase II and solar double the exposure'],
      ['Phase II delays or overruns', 'Medium', 'Already moved from Q4FY27 to Q2FY28; each quarter costs ~US$19 m of EBITDA and adds capitalised interest on US$290 m of debt'],
      ['Kwacha, Zambian tax and politics', 'Medium', 'A stronger kwacha raises local costs and books deferred tax (₹262 cr FY26); post-election (Aug-2026) fiscal changes; mining royalties'],
      ['Agribusiness returns', 'Medium-high', 'US$255 m into sugar and avocados, new to Nava; we carry them at cost: our bear case halves that'],
      ['Indian merchant prices', 'Medium', 'Daytime exchange prices are falling with solar additions; India power, services and corporate EBITDA (₹410 cr) is ~26% of the group'],
      ['Leverage during the build', 'Low-medium', `Consolidated net debt peaks at only ₹${n0(Math.max(...ndF))} cr on our numbers (Mar-27E/28E), but Zambia alone carries ~₹3,000 cr of net project debt at Sep-27E against one customer, and ZCCM-IH holds 35% of Maamba`],
    ], source: 'GAM Research; AR FY26; Q1FY27 presentation and call' } },
    { callout: `**Bottom line:** Nava is a better company than its 2021 price said and a riskier one than its 2026 price says. At ${MULT.base}x Sep-28E EBITDA (the stock's own five-year median, adjusted for the sector) Phase II, solar and the India plants are worth {{dcf.tp|inr}} a share after ZCCM-IH's share and the build-out debt: {{dcf.upside|chg}}, **${rating}**. If you believe the post-award multiple (${n1(OWNRR.med)}x since Apr-2024) is permanent, the stock is close to fair; we do not think one good credit cycle with one customer is enough to say so.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Maamba / MEL / MCL', 'Maamba Energy Ltd (formerly Maamba Collieries Ltd), Zambia: the 300 MW coal plant, its coal mine and Phase II; 65% Nava, 35% ZCCM-IH'],
      ['ZESCO', 'Zambia\'s state power utility, the buyer under Maamba\'s, Phase II\'s and the solar plant\'s power purchase agreements'],
      ['ZCCM-IH', 'ZCCM Investments Holdings, Zambia\'s listed state mining holding company; Maamba\'s minority shareholder'],
      ['PPA', 'Power purchase agreement: a long-term contract to sell a plant\'s output at an agreed tariff'],
      ['The award (Dec-2022)', 'The settlement under which ZESCO agreed to clear Maamba\'s arrears in instalments; US$490 m collected by Mar-2026'],
      ['ECL', 'Expected credit loss: the provision a company books against receivables it may not collect; written back when collected'],
      ['Kwacha deferred tax', 'Maamba reports in US$ but is taxed on kwacha accounts; currency moves change the dollar value of future tax, booked as deferred tax'],
      ['PLF', 'Plant load factor: units generated as a share of what the plant could produce running all year'],
      ['NBEIL', 'Nava Bharat Energy India Ltd, the 150 MW plant in Telangana (100% Nava)'],
      ['SiMn', 'Silico-manganese, a ferro alloy used in steelmaking; Nava\'s main alloy'],
      ['TCD / KLPD', 'Tonnes of cane crushed a day / thousand litres of ethanol a day'],
      ['SOTP', 'Sum of the parts: each business valued separately, less net debt and minority shareholders\' share'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending 30-Sep-2028, the basis for a 12-month target set on 30-Sep-2026'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY17': 'Before our detailed FY22-FY26 review; cause not analysed (ferro alloys and Indian power were weak).',
  'ebitdaMargin@FY16': 'Before our detailed FY22-FY26 review; cause not analysed.',
  'ebitdaMargin@FY17': 'See EBITDA FY17.',
  'pat@FY17': 'See EBITDA FY17.',
  'sales@FY18': 'Maamba\'s 300 MW plant in commercial operation (2017): Zambian power revenue added.',
  'ebitda@FY18': 'Maamba in commercial operation.',
  'ebitdaMargin@FY18': 'Maamba\'s high-margin power sales added.',
  'pat@FY18': 'Maamba\'s first year, after its interest and depreciation.',
  'sales@FY19': 'First full year of Maamba (~90% load factor).',
  'ebitda@FY19': 'First full year of Maamba.',
  'ebitdaMargin@FY19': 'First full year of Maamba.',
  'pat@FY20': 'Not analysed in detail (before our FY22-FY26 review).',
  'sales@FY22': 'Ferro-alloy and Indian exchange power prices rose across the industry; split not analysed.',
  'pat@FY22': '₹322 cr ECL provision on ZESCO arrears, kwacha restatement loss and a litigation provision; ₹748 cr before one-offs.',
  'ebitdaMargin@FY23': 'FY22 carried the ₹322 cr ECL provision inside EBITDA; FY23 had none.',
  'pat@FY23': 'No ECL provision; FX and forward-contract gains; ₹780 cr before one-offs.',
  'pat@FY24': 'Includes the ₹195 cr ECL write-back and ₹116 cr insurance claim; ₹735 cr before one-offs.',
  'pat@FY25': 'Includes the ₹145 cr ECL write-back and a kwacha tax credit; ₹947 cr before one-offs.',
  'ebitdaMargin@FY26': 'Maamba\'s operating margin fell (kwacha costs, mining); smaller ECL write-back; ferro volumes up at low margins.',
  'pat@FY26': 'End of Maamba\'s power tax holiday and the ₹262 cr kwacha deferred-tax charge (₹170 cr to owners); ₹873 cr before one-offs.',
  'otherIncome@FY23': 'FX and forward-contract gains in Zambia; interest on ZESCO arrears.',
  'ebitdaMargin@FY27E': 'GAM: no ECL write-backs; Phase I at 48%; solar from Oct-2026.',
  'sales@FY28E': 'GAM: Phase II from mid-2027 (half a year) and a full year of solar.',
  'ebitda@FY28E': 'GAM: Phase II half a year at 40%; solar full year.',
  'sales@FY29E': 'GAM: Phase II full year; sugar from Q4FY28.',
};

module.exports = { risks, glossary, statementNotes };
