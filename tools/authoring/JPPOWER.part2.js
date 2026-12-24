// Jaiprakash Power Ventures report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./JPPOWER.ctx');
const { C, D, SA, yr, n0, n1, n2, APL_PX } = X;
const B = C.business, K = C.corporate;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Three plants, 2,220 MW, about half the output sold at the exchange price',
  blocks: [
    { p: `Jaiprakash Power Ventures (JPVL) owns and runs three power plants: the 1,320 MW Nigrie supercritical coal plant in Singrauli (Madhya Pradesh), the 500 MW Bina coal plant (Madhya Pradesh) and the 400 MW Vishnuprayag run-of-river hydro plant in Uttarakhand. In FY26 it sold ${n0(B.saleableMu.FY26)} million units (MU) for ₹5,563 cr of revenue. Nigrie sold 5,799 MU of its 9,666 MU on power exchanges or bilateral deals; Bina 1,375 MU of 2,963 MU. Hydro sells everything to Uttar Pradesh under a 30-year cost-plus contract. So roughly half of JPVL's units, and most of the swing in its profit, are priced by the market. It also owns an idle 2 MTPA cement grinding unit and, until this year, the captive Amelia (North) coal mine that fed Nigrie.` },
    { exhibit: { type: 'table', title: 'The plants', head: ['Plant', 'MW', 'Contracts, buyers and performance'], wide: [2], rows: B.plants.map(p => [p[0], n0(p[1]), p[2]]), source: 'AR FY26 and FY25 directors\' reports; Q1FY27 results note 1' } },
    { pair: [
      { type: 'column', title: 'Units sold: 13.0-14.1 billion a year', unit: 'Saleable energy (MU)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'MU', values: ['FY24', 'FY25', 'FY26'].map(f => yr(f).salesMu), fmt: 'num' }], labels: 'all', source: 'AR FY26, AR FY25' },
      { type: 'line', title: 'Plant load factor: Nigrie high, Bina held back by its buyer', unit: 'PLF (%)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Nigrie', values: ['FY24', 'FY25', 'FY26'].map(f => yr(f).plfNigrie), fmt: 'pct' }, { name: 'Bina', values: ['FY24', 'FY25', 'FY26'].map(f => yr(f).plfBina), fmt: 'pct' }], labels: 'all', min: 50, max: 100, source: 'AR FY26, AR FY25' },
    ] },
    { callout: '**So what:** JPVL is a merchant power play with a small regulated base. The PPAs (39% of thermal capacity plus all of hydro) cover fixed costs and debt service; the merchant half sets the profit. That is why EBITDA swung from ₹2,236 cr (FY24) to ₹1,367 cr (FY26) with the plants running about as hard.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From the Jaypee group\'s debt collapse to Adani Power as 24% owner',
  blocks: [
    { p: 'JPVL was built by the Jaypee group in 2006-2015 (Vishnuprayag 2006, Bina 2012-13, Nigrie 2014-15), mostly with debt. By Mar-2015 borrowings were ₹32,065 cr (Screener); losses followed from FY16 and lenders restructured in 2019. The parent, Jaiprakash Associates (JAL), went into insolvency in June 2024; Adani Enterprises won it and Adani Power took JAL\'s 24% of JPVL in 2026.' },
    { exhibit: { type: 'table', title: 'Corporate actions that changed the numbers', head: ['When', 'What happened', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Apr-2019', K.restructuring, 'Borrowings ₹23,194 cr (Mar-19) → ₹6,023 cr (Mar-20); FY20 loss ₹2,147 cr on write-downs; interest ₹1,474 cr (FY19) → ₹579 cr (FY21)'],
      ['Jan-2020', 'JSW Energy and FCCB dues converted into equity', 'Equity capital ₹5,996 cr → ₹6,853 cr; 685.35 cr shares since'],
      ['2019 onward', K.cccp, '₹3,806 cr claim on equity that converts at the market price: we deduct it like debt'],
      ['3-Jun-2024 to 2026', K.jal, `Adani Power paid ₹${n2(APL_PX)} a share; no open offer was made (our reading: 24% is below the 25% takeover-code trigger). Adani nominees joined the board in May-2026`],
      ['Oct-2025', 'FGD contract with GE Power India foreclosed after the Jul-2025 exemption for category-C plants', '₹41.54 cr settlement in FY26; no FGD capex'],
      ['27-Feb-2026 / 19-Sep-2026', 'NARCL (assignee of SBI) filed for insolvency against JPVL over the JAL guarantee; settled for ₹511 cr', 'Cash outflow ~₹511 cr (we deduct it in the valuation); the IBC application to be withdrawn when conditions are met'],
      ['May-2026', B.coal, '₹193.63 cr exceptional provision in Q1FY27; Nigrie\'s fuel source changes'],
    ], source: 'AR FY26 (key developments, notes 19 and 63, directors\' report); Q1FY27 results notes 3 and 10; press summaries of the 27-Feb-2026 and 19-Sep-2026 disclosures; ianslive (21-May-2026)' } },
    { callout: `**So what:** the equity story since 2019 has been about the balance sheet, not growth: no megawatt has been added since 2015. The new chapter is ownership. Adani Power runs 18 GW of coal plants and buys and fixes distressed ones; it paid ₹${n2(APL_PX)} a share, above the ₹15.13 close on ${X.ASOF_TXT}. It owns 24%, not control, and has said nothing public about merging JPVL or buying out minorities.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand is growing; merchant prices are set by solar in the day and coal at night',
  blocks: [
    { p: `${D.industry.demand} ${D.industry.merchant}` },
    { exhibit: { type: 'table', title: 'What drives JPVL\'s economics (status on 30-Sep-2026)', head: ['Driver', 'Where it stood', 'Direction for JPVL'], wide: [1], rows: [
      ['Peak demand', '242.49 GW met in FY26; shortage 0.03%', 'Supports thermal running hours at night and in summer'],
      ['Exchange prices', 'Fell in FY26 as solar grew; spiked in Q1FY27 (Middle East disruption)', 'Sets about half of JPVL\'s revenue; Q1FY27 not a run-rate'],
      ['Fuel', D.industry.fuel, 'Nigrie must buy coal after the Amelia surrender: cost unknown'],
      ['Regulation', D.industry.regulation, 'PPA tariffs cost-plus; true-ups can claw back'],
      ['Emission norms', 'Category-C plants exempt from FGD (11-Jul-2025)', 'Saves capex; reversible by a future notification'],
    ], source: 'AR FY26 MD&A and directors\' report; Q1FY27 results notes; Team A\'s ADANIPOWER fact base for merchant realisation' } },
    { callout: `**So what:** ${D.competition}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach JPVL?', title: 'Tailwind test: more demand helps, but JPVL has no new capacity to capture it',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Evidence it reaches JPVL', 'Verdict'], wide: [1], rows: [
      ['Rising peak demand', `PLF already high at Nigrie (${n1(yr('FY26').plfNigrie)}% in FY26); Bina limited by MPPMCL schedules`, 'Partly: little spare capacity'],
      ['New thermal PPAs at ₹3.6-4.3/kWh capacity charges', 'No bid or new project disclosed by 30-Sep-2026; Nigrie and Bina sites have land (Adani Power, Q1FY27 call, per Team A)', 'Not yet'],
      ['High merchant prices', 'Q1FY27 EBITDA ₹759 cr (+26% YoY)', 'Yes, but temporary'],
      ['Adani Power\'s fuel and trading skills', 'Adani nominees on the board from May-2026', 'Possible; no numbers yet'],
    ], source: 'AR FY26; Q1FY27 results; ADANIPOWER fact base (Team A)' } },
    { callout: '**Verdict:** the sector tailwind reaches JPVL only through prices, not volumes, unless its new owner builds on its sites. Price is the factor that reversed in FY25-FY26.' },
  ],
};

module.exports = { business, history, industry, tailwind };
