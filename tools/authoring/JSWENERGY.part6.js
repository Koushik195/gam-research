// JSW Energy report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JSWENERGY.ctx');
const { F, n0, n1, n2, price, OWN, OWNW, MULT, SENS, STREETX, rating, fwdEvNow, fwdEvSep, fwdPe, medTp, ebSep, shares, T, W, H } = X;
const post = SENS[1];
const w28 = W.mu[1], perKwh = mu => mu * 0.1 / 10; // ₹0.10/kWh on MU → ₹ crore

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good buyer of assets with a stretched balance sheet; at ₹${n0(price)} the growth is in the price: ${rating}`,
  blocks: [
    { callout: `**What you are buying:** a 14.5 GW generator with ~96% of capacity under long-term contracts, ~13.6 GW under construction, a record of buying distressed plants cheaply (Mahanadi, Utkal), a promoter family that has just put ₹3,000 cr into the company at ₹525, and a move into storage (29.6 GWh locked in). EBITDA should grow ~17% a year to ₹${n0(F.ebitda[2])} cr in FY29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x our FY28E EBITDA (${n1(fwdEvSep)}x Sep-28E) and ${n1(fwdPe)}x FY28E EPS, against the stock's own forward median of ${n1(OWN.med)}x EBITDA since 2021. The house rule gives ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}); the post-break window gives ₹${n0(post.tp)}. The street's ₹${n0(medTp)} median needs 12-15x for renewables, i.e. paying today for the 30 GW plan. Net debt of ~₹${n0(Math.round((-F.treasury[2] - 4000) / 1000) * 1000)} cr by FY29E leaves little room for error: each turn of multiple is ~₹${n0(ebSep / shares)} a share.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Renewable additions of 3 GW+ a year delivered', 'Medium', 'FY27: 1.1 GW by 8-Jul; 1.5 GW guided for H1; 3 GW for the year'],
      ['Mahanadi buy-out at or below book', 'Medium', 'Price for the lenders\' 26% (₹2,826 cr of minorities at Mar-26; ₹523 cr of FY26 profit)'],
      ['Leverage falls below 5x', 'Medium', 'Net debt/EBITDA (operating) 4.95x at Jun-2026; warrant money (₹1,875 cr) and further JSW Steel share sales'],
      ['Storage contracts at good returns', 'Medium', 'Bhavali and Kandhaura pumped storage on time (FY30-31); new BESS awards'],
      ['Firm merchant prices', 'Low-medium', 'Exchange prices (₹5.10/kWh in Q1FY27 vs ₹4.40) on the <4% open capacity and Utkal/Maruti merchant shares'],
    ], source: 'GAM Research; Q1FY27 call' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Slower renewable additions', 'Medium-high', `FY26 organic additions were ~1.25 GW; each 1 GW of wind/solar not built costs ~₹${n0(1000 * W.muPerMw[1] * W.ebitdaPerKwh[1] / 10)} cr of a full year's EBITDA (~₹${n0(1000 * W.muPerMw[1] * W.ebitdaPerKwh[1] / 10 * MULT.base / shares)} a share at our multiple)`],
      ['Lower renewable tariffs on new contracts', 'Medium', `Each ₹0.10/kWh on FY28E wind/solar output (${n0(w28)} MU) is ~₹${n0(perKwh(w28))} cr of EBITDA, ~₹${n0(perKwh(w28) * MULT.base / shares)} a share at our multiple`],
      ['Hydrology', 'Medium', `Hydro output fell 26% in Q1FY27; each 10% of our FY28E hydro output (${n0(H.mu[1])} MU) is ~₹${n0(H.mu[1] * 0.1 * H.ebitdaPerKwh[1] / 10)} cr of EBITDA`],
      ['Thermal availability and coal', 'Medium', `Mahanadi outages (17 days in Q1FY27); imported coal for Ratnagiri. Each ₹0.10/kWh of thermal EBITDA on ${n0(T.mu[1])} MU is ~₹${n0(perKwh(T.mu[1]))} cr`],
      ['Leverage and interest rates', 'Medium', `Gross borrowings ~₹95,000 cr in FY28E; +1% on debt costs ~₹950 cr a year before tax (~₹3.9 a share of EPS)`],
      ['Acquisitions', 'Medium', 'Management buys growth; a large debt-funded deal would raise leverage again (KSK Mahanadi was ₹16,084 cr)'],
      ['Valuation', 'Medium', `On the post-break window (${post.mult}x) the stock is worth ₹${n0(post.tp)}; at the bear multiple (${MULT.bear}x) {{scen.bear.tp|inr}}`],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { callout: `**Bottom line:** JSW Energy is a better business than it was in 2021 and management has bought well. But growth has been paid for with debt and new shares, so profit per share has not grown, and the next leg (greenfield renewables, pumped storage, Salboni) earns lower returns than the distressed plants did. The rule we apply to every stock says ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. We would turn more positive on delivery of 3 GW a year with leverage falling, or on a lower price.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA', 'Power purchase agreement: a long-term contract (usually 25 years) to sell power at a fixed or formula tariff'],
      ['Capacity charge / energy charge', 'The two parts of a thermal tariff: a fixed payment for being available, and a payment that passes through fuel cost'],
      ['PLF / deemed PLF', 'Plant load factor: output as a share of the maximum; deemed PLF adds availability the buyer pays for but does not take'],
      ['CUF', 'Capacity utilisation factor: the PLF of a wind, solar or hydro plant'], ['Merchant sales', 'Power sold on the exchanges at market prices'],
      ['Hybrid', 'A plant that combines solar and wind at one connection, giving a steadier output'], ['BESS', 'Battery energy storage system; sized in MWh'],
      ['Pumped storage (PSP)', 'Hydro storage that pumps water uphill when power is cheap and generates when it is dear'],
      ['MW / GW / MU / GWh', 'Megawatt / gigawatt of capacity; million units (kWh) of energy; gigawatt-hours of storage'],
      ['NCLT', 'National Company Law Tribunal: the insolvency court through which KSK Mahanadi was bought'],
      ['QIP', 'Qualified institutions placement: a share sale to institutional investors'], ['Warrants', 'Rights to buy new shares at a set price (here ₹525) within 18 months; 25% is paid upfront'],
      ['Minorities (NCI)', 'The share of consolidated subsidiaries owned by others: here mainly the lenders\' 26% of JSW Mahanadi'],
      ['Deferred-tax assets', 'Future tax savings from past losses, booked as a credit when the company expects to use them'],
      ['Cash profit', 'Company measure: profit before depreciation and deferred tax, roughly cash earnings after interest'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and similar claims) over EBITDA'], ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const acq26 = 'First full year of KSK Mahanadi (1,800 MW of coal, bought via NCLT in Mar-2025) and O2 Power (1,343 MW of renewables at acquisition, Apr-2025).';
const statementNotes = {
  'pat@FY17': 'EBITDA fell 17% and finance cost rose 12% (a full year of debt for the Himachal hydro purchase, Sep-2015); FY16 had included ₹226 cr of exceptional gains.',
  'pat@FY18': 'EBITDA fell another 18% and an exceptional charge of ₹380 cr was booked (Screener schedule).',
  'pat@FY19': 'Recovery from FY18\'s low base (no repeat of the ₹380 cr exceptional charge); profit to owners per Screener\'s profit-for-EPS schedule.',
  'pat@FY20': 'Profit to owners above PBT (₹544 cr): a net tax credit in the year; EBITDA +4%.',
  'pat@FY22': 'PBT doubled (₹1,099 cr → ₹2,238 cr): EBITDA +23%, finance cost −13%, other income ₹248 cr → ₹575 cr.',
  'ebitdaMargin@FY23': 'Revenue +27% but EBITDA −8%: costly imported coal at the thermal plants.', 'sales@FY23': 'Mytrah (1,753 MW) and Utkal (700 MW) bought during the year.',
  'ebitda@FY24': 'First full year of Mytrah (1,753 MW) and Utkal (700 MW); lower coal costs.', 'ebitdaMargin@FY24': 'Lower coal costs and a higher renewable share.',
  'sales@FY26': acq26, 'ebitda@FY26': acq26, 'ebitdaMargin@FY26': 'Renewables (~80% margin) rose to ~45% of EBITDA with O2 Power.',
  'pat@FY26': 'Includes ₹1,016 cr of deferred-tax assets recognised on past losses; ₹523 cr to minorities. Before one-offs ~₹1,180 cr.',
  'interest@FY26': 'Full year of the KSK Mahanadi and O2 Power debt.', 'capex@FY26': 'Excludes acquisitions (₹8,696 cr of other investing).',
  'sales@Q1FY26': 'KSK Mahanadi (from Mar-2025) and O2 Power (from Apr-2025).', 'sales@Q2FY26': 'KSK Mahanadi and O2 Power.', 'sales@Q3FY26': 'KSK Mahanadi and O2 Power.', 'sales@Q4FY26': 'KSK Mahanadi and O2 Power.',
  'pat@Q1FY27': 'Mahanadi evacuation outage (17 days), weak hydro (−26%) and higher interest and depreciation.',
  'pat@FY27E': 'GAM: no deferred-tax credits; tax 24% plus ~₹350 cr of minorities.', 'capex@FY27E': 'Guidance ₹20,000 cr plus the Maruti Clean Coal purchase.',
  'ebitda@FY28E': `GAM: Mahanadi unit 4 (600 MW) and Maruti (300 MW) from FY28; ~${n1(W.endMw[1] / 1000)} GW of wind/solar by year end.`,
  'interest@FY27E': 'GAM: ~8.0% on average gross borrowings.',
};

module.exports = { risks, glossary, statementNotes };
