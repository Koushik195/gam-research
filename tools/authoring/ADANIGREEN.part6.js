// Adani Green report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ADANIGREEN.ctx');
const { F, n0, n1, n2, price, OWN, OWNW, MULT, SENS, rating, fwdEvNow, fwdEvSep, fwdPe, medTp, bld, ebSep, shares } = X;
const hb = SENS[1], ltm = SENS[3];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a first-class builder of a low-return asset class; ${rating} on the house rule, with a window that decides the rating`,
  blocks: [
    { callout: `**What you are buying:** India's largest renewable fleet (20.1 GW, ~75% on 25-year contracts, 95-99.5% availability), a 30 GW site at Khavda, a record of building ~5 GW a year, storage as a second engine, and a controlling shareholder that brings transmission, modules and buyers. EBITDA should roughly double in three years (our ₹${n0(F.ebitda[0])} / ${n0(F.ebitda[1])} / ${n0(F.ebitda[2])} cr in FY27-29E).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x our FY28E EBITDA (${n1(fwdEvSep)}x Sep-28E) and ${n1(fwdPe)}x FY28E EPS. On the house rule (own forward median since 2021, ${n1(OWN.med)}x, less the sector's small de-rating) that is cheap: target {{dcf.tp|inr}}. But that median is lifted by 2021-2022, before the short-seller report; on the multiples the stock has earned since Feb-2023 (${n1(OWNW.hb.med)}x) the value is ₹${n0(hb.tp)}, and on the last 12 months (${n1(OWNW.ltm.med)}x) ₹${n0(ltm.tp)}. The street (median ₹${n0(medTp)}) sits between. A DCF at a 10% WACC does not support the price at all.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Additions above 5 GW a year', 'Medium', 'FY27 delivery vs 5 GW guided (848 MW in Q1); Khavda commissioning pace'],
      ['Curtailment ends on time', 'Medium', '7 GW of Khavda evacuation by end-CY2026; hybrid and wind CUF back towards FY24 levels (40.7% / 29.4%)'],
      ['AESL tariffs disclosed and fair', 'Low-medium', 'Tariff and IRR per contract; independent valuation of the related-party PPAs'],
      ['A lower cost of capital', 'Medium', 'Bond spreads after the US case resolution; ratings of the restricted groups'],
      ['Storage earns as guided', 'Medium', '₹25-30 lakh EBITDA per MWh on 10+ GWh by Mar-2027'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Lower realisation', 'Medium', `Each ₹0.10/kWh on FY28E volumes (${n0(bld[1].mu)} MU) is ~₹${n0(bld[1].mu * 0.1 / 10 * 0.935)} cr of EBITDA, ~₹${n0(bld[1].mu * 0.1 / 10 * 0.935 * MULT.base / shares)} a share at our multiple`],
      ['Leverage and rates', 'Medium', `Net debt ~₹${n0(Math.round(-F.treasury[2] / 1000) * 1000)} cr by FY29E (~${n1(-F.treasury[2] / F.ebitda[2])}x EBITDA); +1% on debt costs ~₹1,500-1,900 cr a year pre-tax`],
      ['Related-party value transfer', 'Medium', 'AESL contracts, group EPC and module supply set prices between companies with the same controlling shareholder'],
      ['Hedging and FX costs', 'High', '₹400-700 cr a year in FY24-FY26, excluded from our forecasts by house rule'],
      ['Regulatory and legal', 'Low-medium', 'TANGEDCO tariff appeal (₹1,077 cr booked); SEC judgment approval; any revival of SEBI proceedings'],
      ['Group events', 'Low-medium', 'The stock fell 75% (2023) and 29% (2024) on group news, not on the plants'],
      ['Valuation window', 'High', `The rating changes with the window: ${MULT.base}x (since 2021) vs ${hb.mult}x (since Feb-2023) vs ${ltm.mult}x (last 12 months)`],
    ], source: 'GAM Research; AR FY26; Q1FY27 call' } },
    { callout: `**Bottom line:** we like the company and we are wary of the arithmetic. The rule we apply to every stock says ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. We publish it as the rule requires and flag that it rests on 2021-2022 multiples set before the short-seller report; on the stock's post-2023 history the answer is ₹${n0(ltm.tp)}-${n0(hb.tp)}, from SELL to BUY. Investors who believe the pre-2023 multiples will return should own it; those who think the post-2023 range is the new normal will find it fairly priced.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA', 'Power purchase agreement: a long-term contract (usually 25 years) to sell power at a fixed tariff'],
      ['SECI', 'Solar Energy Corporation of India, the central agency that auctions renewable contracts and resells the power to states'],
      ['C&I', 'Commercial and industrial customers who buy renewable power directly'], ['Merchant sales', 'Power sold on the exchanges at market prices'],
      ['CUF', 'Capacity utilisation factor: actual output as a share of the maximum possible'], ['Curtailment', 'Output the grid cannot take, usually for lack of transmission'],
      ['Hybrid', 'A plant that combines solar and wind at one connection, giving a steadier output'], ['BESS', 'Battery energy storage system; sized in MWh'],
      ['Pumped storage (PSP)', 'Hydro storage that pumps water uphill when power is cheap and generates when it is dear'],
      ['MW / GW / MU / GWh', 'Megawatt / gigawatt of capacity; million units (kWh) of energy; gigawatt-hours of storage'],
      ['Khavda', 'AGEL\'s 538 sq km renewable park in Gujarat, planned for 30 GW'], ['AESL', 'Adani Energy Solutions, the group\'s transmission and distribution company; from FY27 a buyer of AGEL\'s new merchant and storage capacity'],
      ['Restricted group', 'A ring-fenced set of project companies that issues bonds against its own cash flows'],
      ['Perpetual securities', 'Unsecured instruments with no maturity shown in equity; AGEL\'s are held by a promoter entity at 11%'],
      ['Minorities (NCI)', 'The share of consolidated subsidiaries owned by others: here TotalEnergies\' 50% of three platforms'],
      ['Run-rate EBITDA', 'Company measure: a year of EBITDA from the capacity operating at a date'], ['Cash profit', 'Company measure: profit before depreciation and deferred tax, roughly cash earnings after interest'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and similar claims) over EBITDA'], ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const ramp = 'Early build-out from a small base (Kamuthi, Tamil Nadu, and the first SECI/NTPC plants).';
const early = 'Early-year margins move with non-power revenue (sale of goods) inside Screener\'s total; not analysed further.';
const capN = (f, p) => `Operating capacity ${n0(X.C.business.capacityHistory[f])} MW at year end (${p}).`;
const statementNotes = {
  'sales@FY17': ramp, 'sales@FY18': ramp, 'sales@FY19': capN('FY19', 'from a small base'), 'ebitda@FY17': ramp, 'ebitda@FY18': ramp, 'ebitda@FY19': capN('FY19', 'from a small base'),
  'ebitdaMargin@FY17': early, 'ebitdaMargin@FY18': early, 'ebitdaMargin@FY19': early, 'ebitdaMargin@FY20': early, 'ebitdaMargin@FY21': early,
  'pat@FY17': 'Loss: interest and depreciation ahead of revenue in the early build-out.', 'pat@FY18': 'Loss: early build-out.', 'pat@FY19': 'Loss: early build-out.', 'pat@FY20': 'Small loss as the build-out continued.',
  'pat@FY21': 'Back to profit: ' + capN('FY21', '+36%'), 'ebitda@FY21': capN('FY21', '+36%'),
  'sales@FY22': capN('FY22', '+56%, incl. the acquired SB Energy plants'), 'ebitda@FY22': capN('FY22', '+56%'), 'pat@FY22': capN('FY22', '+56%'),
  'sales@FY23': capN('FY23', '+49%') + ' Total includes equipment sales to group projects.', 'pat@FY23': capN('FY23', '+49%'),
  'ebitda@FY24': capN('FY24', '+35%') + ' Margin back to ~79% as low-margin equipment sales shrank.', 'ebitdaMargin@FY24': 'Less low-margin equipment sales than in FY23.',
  'sales@Q2FY25': 'Capacity additions (~30% a year).', 'sales@Q4FY25': 'Capacity additions (~30% a year).', 'sales@Q1FY26': 'Power revenue ₹3,312 cr; ~₹490 cr non-power revenue in Screener\'s total.',
  'pat@Q3FY26': 'Loss: seasonally weakest quarter (revenue ₹2,618 cr) and finance cost of ₹1,698 cr incl. FX and derivative items.',
  'ebitda@FY23': 'Margin diluted by low-margin equipment sales to group projects.',
  'otherIncome@FY23': 'Includes share of associates (Mundra Solar) and exceptional items.',
  'interest@FY24': 'Incl. derivative loss ₹486 cr and FX loss ₹195 cr.',
  'pat@FY25': 'After ₹557 cr to minorities; exceptional loss ₹326 cr.',
  'interest@FY26': 'Incl. FX loss ₹2,343 cr less derivative gain ₹1,941 cr.',
  'pat@FY26': 'Tax only ₹14 cr; ₹335 cr to minorities.',
  'capex@FY26': 'Record 5,051 MW added.',
  'sales@FY27E': `GAM: ${n0(bld[0].mu)} MU at ₹${n2(bld[0].rpk)}/kWh plus storage.`,
  'ebitda@FY28E': `GAM: ~${n1(bld[1].end / 1000)} GW by year end; storage ₹${n0(bld[1].bessE)} cr.`,
  'capex@FY27E': 'Guidance ~₹42,000 cr.',
  'interest@FY27E': 'GAM: no FX or derivative items.',
};

module.exports = { risks, glossary, statementNotes };
