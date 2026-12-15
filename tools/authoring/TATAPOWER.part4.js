// Tata Power report, part 4: growth (what the ₹25,000 cr a year buys, the FY30 aspiration vs our numbers, funding),
// moat, Q1FY27 and earnings quality (one-offs, regulatory income, JV share, minorities).
const X = require('./TATAPOWER.ctx');
const { C, F, AS, A26, Q1, Q1P, n0, n1, n2, epsAdj, epsRep, segE } = X;
const G = C.growth, K = X.SG.kpi, CO = C.fy26, Q = C.q1fy27;
const pc = (a, b) => `${a >= b ? '+' : '−'}${Math.abs(Math.round((a / b - 1) * 100))}%`;
const nd29 = -F.treasury[2], coEb29 = segE('thermal')[2] + segE('re')[2] + segE('td')[2] + segE('oth')[2];

const growth = {
  id: 'growth', nav: 'Growth & capital needs', kicker: 'Growth', title: 'Growth: ~₹25,000 cr a year into renewables, grids and pumped storage; the FY30 aspiration needs far more than we forecast',
  blocks: [
    { p: `**Where the money goes.** ${G.capex} **Renewables:** ${G.re} **Pumped storage and Bhutan:** ${G.psp} **Nuclear:** ${G.nuclear}` },
    { exhibit: { type: 'table', title: 'The FY30 aspiration vs FY26 and our FY29E (company basis)', head: ['', 'FY26 actual', 'GAM FY29E', 'Company FY30 aspiration', 'What the gap needs'], wide: [4], rows: [
      ['Revenue (₹ cr)', n0(CO.revenue), n0(F.sales[2]), '1,00,000', 'Every business growing far faster than we model'],
      ['EBITDA incl. other income (₹ cr)', n0(CO.ebitda), n0(coEb29), '30,000', `~₹${n0(30000 - coEb29)} cr more: at ~₹0.55 cr of EBITDA per MW, ~${Math.round((30000 - coEb29) / 550)} GW more RE than we model`],
      ['PAT before minorities (₹ cr)', n0(CO.patBeforeExc), `~${n0(Math.round((F.pat[2] + 1550) / 50) * 50)}`, '10,000', 'Interest and depreciation grow with the same capex, so profit lags EBITDA'],
      ['Clean capacity (GW)', `${K.capacityGw.cleanOpPlusUc} (operating + under construction)`, `~${Math.round((K.reCapacityMwJun26 / 1000 - 0.226 + AS.segBuild.re.reAddGw.reduce((a, b) => a + b, 0)))} of RE operating`, '>20', 'RE additions well above the 2.5-2.7 GW a year guided for FY27, plus PSP on time'],
    ], source: 'Q4FY26 presentation (FY30 aspiration); Q1FY27 presentation; GAM estimates. GAM PAT before minorities = owners\' PAT + ~₹1,550 cr of minorities.' } },
    { pair: [
      { type: 'column', title: 'Capex vs operating cash after interest (GAM model)', unit: '₹ crore', x: F.years, series: [{ name: 'Capex', values: F.capex, fmt: 'num' }, { name: 'Operating cash after interest', values: F.capex.map((c, i) => Math.round(c + F.fcf[i])), fmt: 'num' }], labels: 'all', source: 'GAM model (cash from operations after interest, before dividends)' },
      { type: 'column', title: `Net debt (Screener basis) to ~₹${n0(Math.round(nd29 / 1000) * 1000)} cr by FY29E`, unit: '₹ crore', x: ['FY26', ...F.years], series: [{ name: 'Net debt', values: [Math.round(X.netDebt26), ...F.treasury.map(t => Math.round(-t))], fmt: 'num' }], labels: 'all', source: 'GAM model: borrowings less cash and investments' },
    ] },
    { callout: `**Our view:** we model ₹${n0(AS.capex[0])} cr of capex a year (guidance ₹25,000 cr for FY27) and only the projects that are contracted or under way: RE additions of ${AS.segBuild.re.reAddGw.join(' / ')} GW, Mumbai transmission and the TBCB lines; PSP and Bhutan earn nothing before FY29-30. On that, company-basis EBITDA reaches ~₹${n0(Math.round(coEb29 / 100) * 100)} cr in FY29E, well short of the ₹30,000 cr FY30 aspiration, and net debt rises by ~₹12,000-13,000 cr a year. Something has to give: more equity in TPREL (as in 2022-23), asset recycling, or slower growth. The aspiration is a target, not a forecast, and we do not value it.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: strong where a regulator grants a licence, thin where it competes in auctions or behind tariff walls',
  blocks: [
    { verdicts: [
      ['Distribution licences (Odisha, Delhi, Mumbai)', 'Strong', 'Sole licensee in Odisha (four discoms) and north Delhi; Mumbai shared with Adani Electricity; 13.2 mn customers in all. Returns on equity set by regulators, plus incentives for beating loss targets.', 'Durable, but capped: the regulator sets the return and can delay recovery (₹10,790 cr of regulatory assets).'],
      ['Transmission (Mumbai, Powerlinks, TBCB)', 'Strong', `Regulated equity ₹${n0(2646 + 468)} cr; 2,332 ckm of bid-won lines under construction`, 'Regulated assets are steady; bid-won lines are won on price, so returns are thin but locked in for 35 years.'],
      ['Utility-scale renewables', 'Weak', `${n1(K.reCapacityMwJun26 / 1000)} GW operating; won in competitive auctions at ₹2.5-3.5 a unit; 87% of the pipeline in long-term PPAs`, 'Scale and Tata\'s AA+ funding cost help, but every bidder can build a solar plant: returns compete down to the cost of capital.'],
      ['TP Solar (cells and modules)', 'Weak', `${K.mfgMarginQ1}% EBITDA margin in Q1FY27 behind ALMM and DCR rules; India's cell and module capacity is growing much faster than demand`, 'Policy, not a moat. Margins should fall as protected capacity fills.'],
      ['Rooftop solar', 'Moderate', `India's largest rooftop installer: ${K.rooftopMwpQ1} MWp in Q1FY27; ₹${n0(K.rooftopOrderBookQ1)} cr order book; the Tata brand matters to households`, 'The most franchise-like growth business, with little capital tied up.'],
      ['Mundra', 'No', 'Imported-coal plant on a cost-plus SPPA with no return on equity', 'Recovers costs until 2038; creates no value.'],
    ], head: ['Business', 'Moat', 'Evidence', 'So what'], title: 'Moat by business', source: 'Q1FY27 presentation and call; GAM Research' },
    { callout: '**So what:** the licences are real moats, and the Tata name lowers funding costs across the group (AA+; S&P BBB). But the growth businesses (utility RE, manufacturing) earn what competition and policy allow. That is why we do not pay the street\'s 12-13x for renewables (Valuation).' },
  ],
};

const quarter = {
  id: 'q1fy27', nav: 'Q1FY27', kicker: 'Latest quarter', title: `Q1FY27: profit to owners ₹${n0(Q.patOwners)} cr (+11%); Mundra back under the SPPA, manufacturing strong, RE additions slow`,
  blocks: [
    { p: `Revenue ₹${n0(Q.revenue)} cr (${pc(Q1.revenue, Q1P.revenue)}), EBITDA incl. other income ₹${n0(Q1.ebitda)} cr (${pc(Q1.ebitda, Q1P.ebitda)}), PAT ₹${n0(Q.pat)} cr (${pc(Q1.pat, Q1P.pat)}) of which ₹${n0(Q.nci)} cr to minorities; owners ₹${n0(Q.patOwners)} cr. Interest ₹${n0(Q.interest)} cr and depreciation ₹${n0(Q.dep)} cr rose 10% and 9% with the capex. The JV share almost doubled to ₹${n0(Q1.jv)} cr (₹${n0(Q1P.jv)} cr) as Tata Projects' losses narrowed and coal prices firmed.` },
    { exhibit: { type: 'table', title: 'Q1FY27 by business (₹ crore, company basis)', head: ['', 'EBITDA Q1FY26', 'EBITDA Q1FY27', 'YoY', 'What drove it'], wide: [4], rows: [
      ['Mundra, coal & shipping', n0(Q1P.mundraEbitda), n0(Q1.mundraEbitda), pc(Q1.mundraEbitda, Q1P.mundraEbitda), `SPPA billing; PAT ₹${n0(Q1.mundraPat)} cr (₹${n0(Q1P.mundraPat)} cr); availability ${K.mundraAvailQ1}%`],
      ['RE generation', n0(Q1P.regenEbitda), n0(Q1.regenEbitda), pc(Q1.regenEbitda, Q1P.regenEbitda), `More capacity; only ${K.reAddedQ1Mw} MW added in the quarter`],
      ['TP Solar', n0(Q1P.mfgEbitda), n0(Q1.mfgEbitda), pc(Q1.mfgEbitda, Q1P.mfgEbitda), 'Record output; higher share of external cell sales'],
      ['Solar EPC incl. rooftop', n0(Q1P.epcEbitda), n0(Q1.epcEbitda), pc(Q1.epcEbitda, Q1P.epcEbitda), 'Rooftop +23% in revenue; utility EPC wound down (no new orders)'],
      ['Odisha discoms', n0(Q1P.odEbitda), n0(Q1.odEbitda), pc(Q1.odEbitda, Q1P.odEbitda), `AT&C ${K.odishaAtcQ1}% (seasonal)`],
      ['TPDDL (Delhi)', n0(Q1P.dlEbitda), n0(Q1.dlEbitda), pc(Q1.dlEbitda, Q1P.dlEbitda), `AT&C ${K.tpddlAtcQ1}%`],
      ['Mumbai transmission', n0(Q1P.mtEbitda), n0(Q1.mtEbitda), pc(Q1.mtEbitda, Q1P.mtEbitda), 'Higher capitalisation'],
      { hl: true, cells: ['**Consolidated (incl. other income)**', `**${n0(Q1P.ebitda)}**`, `**${n0(Q1.ebitda)}**`, `**${pc(Q1.ebitda, Q1P.ebitda)}**`, ''] },
    ], source: 'Q1FY27 presentation (27-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'What management said on 27-Jul-2026 (known by 30-Sep)', head: ['Topic', 'What was said'], wide: [1], rows: [
      ['Capex', G.capex], ['Renewables', G.re], ['TP Solar', G.mfg], ['Rooftop', G.rooftop], ['Mundra', C.corporate.mundra], ['Odisha', G.odisha],
    ], source: 'Q1FY27 earnings call and presentation' } },
    { callout: `**Our read:** a clean quarter. The two things to watch through FY27 are the RE additions (2.5-2.7 GW guided, 226 MW done) and Mundra's approvals from the four other buying states; Q1's ₹${n0(Q1.mundraEbitda)} cr from Mundra is close to the ₹${n0(AS.segBuild.thermal.mundraEbitda[0] / 4)} cr a quarter we assume.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: regulatory income, a coal-mine JV, one-offs every year, and a quarter of profit to minorities',
  blocks: [
    { p: `Four things make Tata Power's reported profit hard to read. (1) **Regulatory income:** discoms book the gap between allowed and actual costs as income (~₹1,100 cr in FY26 by our estimate, incl. TPDDL's ₹320 cr pre-tax true-up); it is real but arrives as cash only when tariffs are raised. (2) **JV share:** ₹708 cr in FY26, mostly the Indonesian coal mines, which swing with coal prices (FY23 dividends from JVs ₹3,310 cr). (3) **Exceptional items** every year (FY25 −₹422 cr, FY26 −₹94 cr). (4) **Minorities:** ₹1,370 cr in FY26, 26% of profit. We value on operating EBITDA, which avoids (1)-(3), and deduct minorities.` },
    { exhibit: { type: 'table', title: 'From reported to underlying owners\' EPS (₹)', head: ['', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'], rows: [
      ['Reported EPS (owners)', ...[2022, 2023, 2024, 2025, 2026].map(y => n2(epsRep[y]))],
      ['One-offs added back (₹ cr, after tax)', ...[2022, 2023, 2024, 2025, 2026].map(y => n0(X.ONEOFF[y]))],
      { hl: true, cells: ['**EPS before one-offs**', ...[2022, 2023, 2024, 2025, 2026].map(y => `**${n2(epsAdj[y])}**`)] },
    ], source: 'Screener.in (exceptional items after tax, FY22-24); company (FY25 −₹422 cr; FY26 −₹94 cr impairment, less the owners\' 51% of TPDDL\'s ₹239 cr post-tax true-up). 319.53 cr shares.' } },
    { callout: '**So what:** underlying EPS fell ~15% in FY26 (Mundra\'s nine-month shutdown), after rising every year from FY22. Our forecasts carry no one-offs; the P/E cross-check uses EPS before one-offs (the reported-EPS median is a sensitivity).' },
  ],
};

module.exports = { growth, moat, quarter, quality };
