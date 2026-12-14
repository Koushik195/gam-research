// Adani Power report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ADANIPOWER.ctx');
const { F, n0, n1, n2, price, OWN, MULT, rating, fwdEvNow, fwdPe, medTp, bld } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong operator with a real pipeline, priced as if it were already built; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest private thermal fleet (18.3 GW, ~95% contracted, ~90% availability), a 23.7 GW pipeline with 13.3 GW already under 25-year contracts at ₹3.6-4.3/kWh capacity charges, a record of buying and fixing distressed plants cheaply, and Q1FY27 continuing EBITDA up 22%.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdEvNow)}x our FY28E EBITDA and ${n1(fwdPe)}x FY28E EPS, against a forward EV/EBITDA median of ${n1(OWN.med)}x since the turnaround, while power peers de-rated. The street (median ₹${n0(medTp)}) is right that EBITDA can double by FY32; it is paying for that today, with the capex, the borrowing and the execution still ahead. Our ${MULT.base}x gives {{dcf.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Projects on time and on budget', 'Medium', 'Korba Ph-II by Dec-2026, Mahan Ph-II unit 1 in Q1FY28; capex per MW vs ~₹10 cr'],
      ['PLF and merchant prices hold near Q1FY27', 'Low-medium', 'Quarterly PLF above 72%; exchange prices above ₹6/kWh outside the summer'],
      ['More PPAs at ₹4+/kWh capacity charges', 'Medium', 'UP, Gujarat, West Bengal and Uttarakhand bids (~13 GW)'],
      ['Group legal clouds lift', 'Low-medium', 'Dismissal of the SEC complaint; closure of SEBI\'s MPS notices'],
      ['A lower entry price', '–', `BUY below ₹${n0(X.buyBelow)} on our current target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Construction delays or cost overruns', 'Medium', 'Each year of delay on 4 GW defers ~₹9,000-10,000 cr of EBITDA while interest is capitalised then expensed'],
      ['Funding cost rises with leverage', 'Medium', 'Net debt ~3x EBITDA by FY29E on our numbers; group headlines can widen spreads'],
      ['Merchant prices and PLF fall back', 'Medium', `FY26 levels (PLF 67%, merchant ₹5.30) would cut FY28E EBITDA by ~₹${n0(bld[1].mu * 0.15 / 10)} cr at ₹0.15/kWh`],
      ['Bangladesh payments', 'Medium', '~US$400 mn overdue at end-June 2026; political change in Dhaka can slow payment'],
      ['Regulatory reversals', 'Low', 'Appeals pending (e.g. RUVITL at APTEL on the Rajasthan compensation methodology; GUVNL appeal on LPS) could claw back past income'],
      ['Governance', 'Low-medium', 'An adverse SEBI finding on public shareholding could force promoter sales; US case developments'],
      ['Climate policy', 'Low (5 years)', 'Carbon pricing or financing limits on coal would hit new projects first'],
    ], source: 'GAM Research; AR FY26 notes 37 and 69-70; Q1FY27 call' } },
    { callout: `**Bottom line:** we like the business more than the stock. Our ${rating} is a call on price, not on the company: at ${MULT.base}x the multiple the stock itself traded at for most of the last two and a half years, less the peers' de-rating, the shares are worth {{dcf.tp|inr}}. We would turn constructive nearer ₹${n0(X.buyBelow)}, or if the first new units arrive on time and the next bids lift the contracted pipeline at ₹4+/kWh.` },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PPA / PSA', 'Power purchase (supply) agreement: a long-term contract to sell power to a distribution company at a regulated two-part tariff'],
      ['Capacity charge', 'The fixed part of the tariff, paid when the plant is available; covers debt, depreciation, fixed costs and return on equity'],
      ['Energy charge', 'The variable part of the tariff that passes fuel cost through'],
      ['Merchant sales', 'Power sold on the exchanges or short-term contracts at market prices'],
      ['PLF', 'Plant load factor: actual output as a share of the maximum possible'],
      ['Availability', 'Share of time a plant can run; drives the capacity charge'],
      ['MU / BU', 'Million / billion units (kWh)'],
      ['Discom', 'State electricity distribution company, the main buyer'],
      ['BPDB', 'Bangladesh Power Development Board, Godda\'s only buyer'],
      ['Change in law / compensatory tariff', 'Regulatory claims for extra costs caused by new laws or fuel-supply changes; their settlement produced the one-time income'],
      ['LPS / carrying cost', 'Late-payment surcharge and interest on regulatory dues, booked in other income'],
      ['Continuing EBITDA', 'Company measure excluding prior-period (one-time) items; includes continuing other income'],
      ['Operating EBITDA (our basis)', 'Continuing EBITDA less continuing other income; what we forecast and value'],
      ['Subcritical / supercritical / ultra-supercritical', 'Boiler technologies in rising order of efficiency'],
      ['BTG', 'Boiler, turbine and generator: the main equipment of a thermal unit'],
      ['Perpetual securities', 'Unsecured instruments with no maturity, shown in equity; Adani Power\'s were held by promoter entities and redeemed by Mar-2026'],
      ['MPS', 'Minimum public shareholding: listed companies must keep at least 25% with the public'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt and similar claims) over EBITDA'],
      ['Sep-28E', '½ FY28E + ½ FY29E: the year ending two years after our target date'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY20': 'Loss: imported-coal PPAs under water before tariff relief.',
  'ebitda@FY21': 'Includes one-time regulatory revenue (₹3,745 cr total one-time incl. OI).',
  'otherIncome@FY22': 'Mostly carrying cost / LPS on regulatory claims.',
  'otherIncome@FY24': '₹8,638 cr of prior-period income (company); continuing ₹1,292 cr.',
  'pat@FY24': 'Peak: ₹9,322 cr of one-time income; PAT above PBT (deferred tax credit).',
  'ebitda@FY24': 'Godda\'s first year; continuing EBITDA ₹18,789 cr.',
  'pat@FY26': '₹2,146 cr one-time (net); tax 16% on DTA recognition.',
  'capex@FY26': 'Build-out starts: ₹23,350 cr.',
  'ebitda@Q1FY27': 'Includes ₹1,352 cr of one-time revenue (energy-charge revision).',
  'sales@FY27E': `GAM: ${n0(bld[0].mu)} MU at ₹${n2(bld[0].rpk)}/kWh; no one-offs.`,
  'ebitda@FY28E': `GAM: ₹${n2(bld[1].epk)}/kWh; Korba Ph-II and Mahan Ph-II.`,
  'capex@FY27E': 'GAM: ~₹25,000 cr guided + ₹4,194 cr JAL assets.',
};

module.exports = { risks, glossary, statementNotes };
