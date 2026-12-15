// NTPC Green report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./NTPCGREEN.ctx');
const { F, n0, n1, n2, price, OWN, OWNW, MULT, SENS, STREETX, rating, fwdEvNow, fwdEvSep, fwdPe, medTp, bld, shares, Q1 } = X;
const ltm = SENS[4], f28 = SENS[5];
const rpkHit = bld[1].mu * 0.1 / 10;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-funded builder of a low-return asset class; ${rating} on the house rule, with a window that decides the rating`,
  blocks: [
    { callout: `**What you are buying:** NTPC's renewable arm: ${n1(Q1.groupMw / 1000)} GW operating at Jun-2026 (${n1(Q1.consMw / 1000)} GW consolidated, the rest through the Ayana JV), ~16 GW under construction, almost all solar on 25-year contracts with central agencies and state utilities, a AAA rating and a parent that funds it cheaply. EBITDA should roughly treble from ₹2,461 cr in FY26 to ₹${n0(F.ebitda[2])} cr in FY29E on our numbers. Returns are the catch: ROE of ${n1(F.roe[0])}-${n1(F.roe[2])}% in FY27-29E, below any cost of equity.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x our FY28E EBITDA (${n1(fwdEvSep)}x Sep-28E) and ${n0(fwdPe)}x FY28E EPS. On the house rule (own forward median since Jan-2025, ${n1(OWN.med)}x, less the power set's same-window de-rating) that is cheap: target {{dcf.tp|inr}}. But the median is lifted by the first post-IPO year; on the last 12 months (${n1(OWNW.ltm.med)}x) the value is ₹${n0(ltm.tp)}, on the FY28-forward months (${n1(OWNW.f28.med)}x) ₹${n0(f28.tp)}, and on the street's own 14.5-16x applied to our EBITDA ₹${n0(STREETX[0].tp)}-${n0(STREETX[1].tp)}. The street's targets (median ₹${n0(medTp)}) rest on EBITDA ~40% above ours. A DCF at 8.5% is negative.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Consolidated additions above 6 GW a year', 'Low-medium', 'FY27 delivery vs the 7-8 GW group guide (595 MW in Q1); Khavda and Bhadla commissioning; firm connectivity'],
      ['Better project returns', 'Medium', 'Storage-linked and peak-power tenders (₹4-6/kWh) replacing plain solar at ₹2.5-2.7; disclosed project IRRs'],
      ['Equity at a premium', 'Medium', 'NTPC infusion or a QIP priced well above book (₹22.5 a share at Mar-26) would cut leverage without hurting value'],
      ['Curtailment eases', 'Medium', 'Rajasthan and Gujarat transmission; 314 MU lost in FY26'],
      ['Disclosure improves', 'Low', 'Tariffs and counterparties by project, consolidated generation, a stand-alone results call'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Slower additions', 'High', `Each 1 GW fewer in FY28E is ~2,000 MU and ~₹${n0(2000 * bld[1].rpk / 10 * 0.88)} cr of EBITDA (~₹${n1(2000 * bld[1].rpk / 10 * 0.88 * MULT.base / shares)} a share at ${MULT.base}x) while the capex is still spent`],
      ['Lower realisation', 'Medium', `Each ₹0.10/kWh on FY28E volumes (${n0(bld[1].mu)} MU) is ~₹${n0(rpkHit)} cr of EBITDA, ~₹${n1(rpkHit * MULT.base / shares)} a share at our multiple`],
      ['Leverage and rates', 'Medium', `Net debt ~₹${n0(Math.round(-F.treasury[2] / 1000) * 1000)} cr by FY29E (~${n1(-F.treasury[2] / F.ebitda[2])}x EBITDA) with no new equity assumed; +1% on debt is ~₹1,000 cr a year before capitalisation`],
      ['Dilution and overhang', 'Medium', 'Public float of 11% vs the 25% minimum; any NTPC sale, OFS or QIP at today\'s price; timing uncertain (SCRR 19A)'],
      ['Contracts and transmission', 'Medium', 'Only 66-79% of FY27-29 planned capacity has PPAs; plants without connectivity sit in CWIP'],
      ['Related parties', 'Low-medium', 'NTPC as EPC contractor, buyer and partner; terms not testable from outside'],
      ['Valuation window', 'High', `The rating changes with the window: ${MULT.base}x (since Jan-2025) vs ${ltm.mult}x (last 12 months) vs ${f28.mult}x (since Jun-2026)`],
    ], source: 'GAM Research; AR FY26; NTPC calls' } },
    { callout: `**Bottom line:** NGEL will grow fast and will not fail: NTPC stands behind it. What is uncertain is how much value the growth creates at ₹2.5-2.7/kWh tariffs and ~22% CUF. The rule we apply to every stock says ${MULT.base}x and {{dcf.tp|inr}} ({{dcf.upside|chg}}): **${rating}**. We publish it as the rule requires and flag that it rests on the multiples of the first post-IPO year; on the stock's more recent history the answer is ₹${n0(f28.tp)}-${n0(ltm.tp)}, from ${X.ratingFor((f28.tp / price - 1) * 100)} to ${X.ratingFor((ltm.tp / price - 1) * 100)}. Buy it if you believe the market will again pay ~25x for NTPC-backed renewables growth; otherwise the price already pays for a lot of capacity that is not yet built.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA / PSA', 'Power purchase / sale agreement: a long-term contract (usually 25 years) to sell power at a fixed tariff'],
      ['SECI', 'Solar Energy Corporation of India, the central agency that auctions renewable contracts and resells the power to states'],
      ['NREL', 'NTPC Renewable Energy Ltd, NGEL\'s 100% subsidiary that holds most new projects'], ['ONGPL / Ayana', 'ONGC NTPC Green, a 50:50 JV with ONGC that owns Ayana Renewable Power (bought in Mar-2025)'],
      ['CUF', 'Capacity utilisation factor: actual output as a share of the maximum possible'], ['Curtailment', 'Output the grid cannot take, usually for lack of transmission'],
      ['TRAS', 'Tertiary reserve ancillary service: backing down at the grid operator\'s request, with compensation'], ['GNA', 'General network access: the right to inject power into the inter-state grid'],
      ['BESS', 'Battery energy storage system; sized in MW and MWh'], ['COD', 'Commercial operation date: when a plant starts earning'],
      ['CWIP', 'Capital work in progress: money spent on plants not yet operating'], ['Capital creditors', 'Unpaid bills to contractors for plants built or being built; we treat them as debt'],
      ['Capitalised interest', 'Interest on construction debt added to the plant\'s cost instead of the P&L until COD'],
      ['MW / GW / MU / BU', 'Megawatt / gigawatt of capacity; million / billion units (kWh) of energy'],
      ['LDs', 'Liquidated damages: penalties contractors pay for late or poor delivery'], ['Change in law', 'Compensation (often a 15-year annuity) for new duties or taxes imposed after bidding'],
      ['MPS', 'Minimum public shareholding: listed companies must have at least 25% public owners'], ['CPSE', 'Central public sector enterprise: a company majority-owned by the Government of India or its companies'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt, minorities and capital creditors) over EBITDA'], ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY23': 'Part year: NTPC\'s renewable plants moved in under the Business Transfer Agreement of 8-Jul-2022.', 'ebitda@FY23': 'Part year after the transfer from NTPC.',
  'pat@FY23': 'Profit above PBT (₹53 cr): deferred-tax credit in the first year.',
  'sales@FY24': 'First full year of the ~3 GW transferred from NTPC plus new plants.', 'ebitda@FY24': 'First full year.', 'pat@FY24': 'First full year.',
  'otherIncome@FY25': 'Incl. ₹165 cr of interest on IPO money and pre-IPO equity (one-off).', 'pat@FY25': 'Before one-offs ~₹351 cr (excl. IPO interest).', 'eps@FY25': 'On the 842.63 cr shares after the Nov-2024 IPO.',
  'otherIncome@FY26': 'Incl. ₹89 cr of IPO interest and ₹31 cr of liquidated damages (one-offs).', 'ebitda@FY26': 'After a ₹44 cr tariff cut (₹30 cr for earlier years).',
  'pat@FY26': 'Before one-offs ~₹455 cr. All tax deferred.', 'interest@FY26': '₹826 cr more was capitalised (48% of the total).', 'capex@FY26': 'Group capacity 5.9 → 10.1 GW (incl. JVs).',
  'otherIncome@Q1FY26': 'Incl. ₹61 cr of IPO interest.', 'sales@Q4FY25': 'YoY: capacity commissioned during FY25 (group 5.9 GW at Mar-25).',
  'sales@Q2FY26': 'YoY: FY25-26 additions.', 'sales@Q3FY26': 'YoY: FY26 additions.', 'sales@Q4FY26': 'YoY: FY26 additions; 2,760 MW was declared commercial only in the last week of March.', 'sales@Q1FY27': 'First quarter with March-2026\'s ~2.8 GW of additions.',
  'sales@FY27E': `GAM: ${n0(bld[0].mu)} MU at ₹${n2(bld[0].rpk)}/kWh on ${n0(bld[0].avg)} MW average.`, 'sales@FY28E': `GAM: ${n1(bld[1].add / 1000)} GW added (consolidated).`,
  'capex@FY27E': 'Guidance ₹35,800 cr incl. JVs.', 'otherIncome@FY27E': 'GAM: built from deposits, contractor advances, surcharges and the JV share.',
  'interest@FY27E': 'GAM: expensed only; ~40% still capitalised.',
};

module.exports = { risks, glossary, statementNotes };
