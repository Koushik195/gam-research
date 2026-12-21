// IRFC report, part 2: the business model (leases to the Ministry of Railways, cost-plus margin, moratorium
// accounting), history and the railway-funding backdrop (budget support vs extra-budgetary resources).
const X = require('./IRFC.ctx');
const { C, F26, IN, SG, n0, n1, n2, SRC } = X;
const AK = C.annualKpis, DIS = SG.kpiBlocks.find(k => /MoR funding/.test(k.title));

const business = {
  id: 'business', nav: 'How IRFC makes money', kicker: 'The business', title: 'The Railways\' banker: borrow at near-sovereign rates, lease to the Ministry at cost plus 35-40bp',
  blocks: [
    { p: 'Indian Railway Finance Corporation (IRFC) was set up in 1986 to raise money for Indian Railways outside the budget. It does not run trains or build lines. It borrows in the bond and loan markets, buys rolling stock (locomotives, coaches, wagons) or pays for railway projects (new lines, doubling, electrification), and leases them to the Ministry of Railways (MoR). The MoR pays rent that covers IRFC\'s cost of borrowing plus a small margin. When the lease ends, the asset passes to the MoR for a nominal sum.' },
    { exhibit: { type: 'table', title: 'How a lease to the Ministry of Railways works', head: ['Feature', 'What it means', 'Why it matters'], wide: [1, 2], rows: [
      ['Term', '30 years: a 15-year primary period in which IRFC recovers capital and interest, then a 15-year secondary period at nominal rent', 'IRFC\'s money comes back in the first 15 years; repayments (capital recovery) were ₹20,589 cr in FY26'],
      ['Price', 'Cost-plus: the lease rate (IRR) = IRFC\'s average cost of that year\'s new borrowing + a margin fixed for the year', 'IRFC never takes an interest-rate bet on the MoR book; it earns a fixed spread'],
      ['Margin', '40bp on rolling stock, 35bp on projects (CMD, Q4FY26 call)', 'Thin, but on a ₹4.5 lakh cr book with almost no costs'],
      ['True-ups', 'Each year-end, differences between assumed and actual cost are settled (FY26: ₹2,624 cr owed to IRFC; ₹1,507 cr of hedging cost recovered, owed back to the MoR)', 'Large accounting entries, but they keep the spread where it was agreed'],
      ['Projects (since Oct-2015)', 'Five-year moratorium while the project is built: IRFC capitalises its interest cost (₹7,690 cr in FY26) and the lease starts when the moratorium ends', 'Income and cost are both "parked" until the lease starts, then both rise together'],
      ['Credit risk', 'The counterparty is the Government of India (MoR); the RBI exempts this exposure from provisioning and concentration limits', 'No NPA since inception; capital adequacy of 110.9% because MoR assets carry no risk weight'],
    ], source: 'AR FY2025-26 (business overview, BRSR, note 33); Q4FY26 call (15-May-2026)' } },
    { p: `**How the margin was set for FY26 and FY27: it wasn't.** The weighted average cost and margin have been finalised for all money lent to the MoR up to FY2022-23; the MoR has given IRFC no funding target since (FY24 nil, FY25 and FY26 "NIL target", AR FY2025-26 note 46). With no new MoR money there was no new MoR lease to price. The old leases keep their old margins. We found no IRFC allocation for FY27 either: the FY27 railway budget relies on ₹${n0(IN.railwayCapex.gbs.FY27BE)} cr of budgetary support and only ₹${n0(IN.railwayCapex.ebr.FY27BE)} cr of extra-budgetary resources, with the lender not named.` },
    { p: `**Why credit cost is (almost) zero.** On the MoR book, IRFC lends to the sovereign under a contract that passes every cost through. There has never been a default. The only provisions IRFC now makes are the RBI-required 0.4% on its new loans to other companies (₹${n0(F26.nonMorExposure)} cr of exposure at Mar-2026, ₹${n2(F26.impairment)} cr charged in FY26). **What risk remains** is not default but (1) renegotiation: the MoR is both IRFC's owner and its customer, and could in principle ask for lower margins or slower payment, (2) the new non-MoR loans, which are ordinary corporate credit to state-owned power, fertiliser and railway companies, priced at 100-120bp, and (3) the timing gap between when interest is capitalised and when a project lease actually starts (the EBR-IF 2019-20 moratorium was extended by a year).` },
    { callout: '**So what:** IRFC is closer to a government funding vehicle than a bank. Its income is predictable to the decimal on the old book. Its growth is not in its own hands: it depends on whether the MoR chooses to borrow through it, and on whether its new corporate lending can win business at margins three times the old ones.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History', title: 'From an off-budget funding arm to a listed Navratna looking for new borrowers',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: [
      ['1986', 'Incorporated to fund rolling stock for Indian Railways through market borrowing.'],
      ['Oct-2015', 'Starts funding railway projects (EBR-IF), not just rolling stock; five-year moratorium structure.'],
      ['FY2019-20', 'Moves to the section 115BAA tax regime; taxable income nil since (depreciation on leased assets).'],
      ['FY2020-21', 'Covid year: record ₹1,04,369 cr lent to the MoR as the budget falls short.'],
      ['29-Jan-2021', 'IPO at ₹26 (₹4,633 cr; fresh issue + government OFS); lists at ₹25.'],
      ['FY2023-24', 'MoR funding stops: railway capex moves onto the budget; AUM flat for three years.'],
      ['Jul-Sep 2023', 'Rail and PSU stocks re-rate; IRFC goes from ₹33 to ₹79 in ten weeks and to ₹217 (weekly close) by Jul-2024.'],
      ['Mar-Apr 2025', 'Navratna status (Mar-2025); RBI exemptions for sovereign exposure; "IRFC 2.0" (1-Apr-2025): lending to projects linked to railways; a JPY 130 bn (~$1.1 bn) green loan.'],
      ['FY2025-26', 'First full year of outside lending: ₹72,949 cr signed and ₹35,067 cr disbursed (guidance was ₹60,000 cr and ₹30,000 cr); ₹1.65 lakh cr of projects move from moratorium to lease (24-Mar-2026).'],
      ['Feb and Jun 2026', 'Two government offers for sale (at floors of ₹104 and ₹91): stake 86.4% → 82.9%.'],
    ], source: 'AR FY2025-26 (timeline, notes 33, 40, 46); Business Standard (29-Jan-2021); Screener.in prices' } },
    { p: `The numbers tell the story of the funding model. Disbursements to the MoR were ₹${n0(DIS.rows[0].values.FY21)} cr in FY21 and ₹${n0(DIS.rows[0].values.FY22)} cr in FY22, fell to ₹${n0(DIS.rows[0].values.FY23)} cr in FY23 and have been nil since. AUM rose from ₹1.55 lakh cr (FY18) to ₹4.66 lakh cr (FY23), then stalled at ₹4.6 lakh cr until the outside lending started.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Railway funding', kicker: 'The backdrop', title: 'The Railways now pay for capex from the budget: 95% of FY27\'s ₹2.93 lakh cr, which leaves IRFC little to fund',
  blocks: [
    { p: `Railway capex now runs at ₹2.6-2.9 lakh cr a year. Until FY22 a large part was funded "extra-budgetary" (EBR), mostly by IRFC borrowing on the MoR's behalf, which kept the debt off the government's books but left the Railways paying the lease rentals. From FY24 the finance ministry has paid for capex directly through gross budgetary support (GBS), which is cheaper for the government as a whole. EBR fell to ₹${n0(IN.railwayCapex.ebr.FY25A)} cr in FY25 and ₹${n0(IN.railwayCapex.ebr.FY26RE)} cr in FY26 and is budgeted at ₹${n0(IN.railwayCapex.ebr.FY27BE)} cr in FY27.` },
    { pair: [
      { type: 'stacked', title: 'Railway capex: budget support has replaced market borrowing', unit: '₹ \'000 crore', x: ['FY25A', 'FY26RE', 'FY27BE'], series: [{ name: 'Budget support (GBS)', values: [IN.railwayCapex.gbs.FY25A, IN.railwayCapex.gbs.FY26RE, IN.railwayCapex.gbs.FY27BE].map(v => Math.round(v / 1000)), fmt: 'num' }, { name: 'Extra-budgetary (EBR)', values: [IN.railwayCapex.ebr.FY25A, IN.railwayCapex.ebr.FY26RE, IN.railwayCapex.ebr.FY27BE].map(v => Math.round(v / 1000)), fmt: 'num' }], labels: 'last', source: 'PRS Legislative Research, Demand for Grants 2026-27 (Railways)' },
      { type: 'column', title: 'IRFC\'s lending to the MoR: ₹1 lakh cr in FY21, nil since FY24', unit: 'Disbursements to the MoR (₹ \'000 crore)', x: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'MoR disbursements', values: ['FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => Math.round(DIS.rows[0].values[y] / 1000)), fmt: 'num' }], labels: 'all', source: 'IRFC presentation Mar-2025 (FY22 year mapping ours), AR FY2022-23, AR FY2025-26 note 46' },
    ] },
    { p: '**What this means for loan growth.** With no new MoR money, the MoR book can only shrink: capital recovery was ~₹20,000 cr a year in FY25-FY26 and rises as the ₹1.65 lakh cr of newly started project leases begin to repay. Everything IRFC adds must come from its new mandate. The upside case is real but unscheduled: the seven high-speed rail corridors and the Dankuni-Surat freight corridor announced in the Feb-2026 budget are too big for the budget alone (the CMD speaks of ₹16 lakh cr for high-speed rail), and the previous freight corridors were funded by World Bank and JICA loans that IRFC hopes to replace ("Fund in India"). None of that funding was decided by 30-Sep-2026.' },
    { callout: '**Our view:** the shift to budget funding is a policy choice, not a temporary gap, and it has lasted four years. We assume no new MoR lending in FY27-FY29E. A return of MoR or high-speed-rail funding through IRFC is the bull case, not the base case.' },
  ],
};

module.exports = { business, history, industry };
