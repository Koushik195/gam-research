// NTPC report, part 3: competitive position, guidance record, earnings quality (regulatory deferral, prior-period sales,
// the tax-regime switch), ownership and governance. Forecasts in part3b.
const X = require('./NTPC.ctx');
const { n0, n1, n2, rup, C, D, STD, OPS, K, C26, C25, Q1, A, b, ADJ, REP, CAP } = X;
const yrs = ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], fyN = y => 2000 + +y.slice(2);
const one25 = STD.pat.FY25 - STD.adjPat.FY25, one26 = STD.pat.FY26 - STD.adjPat.FY26;
const OWN = D.ownership.jun26;

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: the moat is the regulatory contract and pit-head scale, not technology',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects NTPC, and what does not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['25-year cost-plus contracts with states', 'High', 'Fixed charges paid on availability; 15.5% post-tax return on regulated equity; fuel passed through'],
      ['Payment security', 'High', `Receivable days ${OPS.receivableDays.FY25} → ${OPS.receivableDays.FY26} (FY26); tripartite agreements let RBI deduct dues from state accounts`],
      ['Scale and sites', 'High', `${n1(CAP.groupJun26 / 1000)} GW; ~25% of India's electricity; land, water and coal linkages at existing sites make brownfield units cheaper and faster`],
      ['Captive coal and logistics', 'Medium', `${OPS.captiveCoalMmt.FY26} MMT in FY26 (${OPS.captiveSharePct.FY26}% of needs)`],
      ['Renewables (NGEL)', 'Low', 'Auction tariffs; competes with Adani Green, ReNew, JSW, Tata Power on price; transmission-constrained'],
      ['Pricing power', 'None', 'Returns are set by CERC every five years; the next tariff period starts in FY30'],
    ], source: 'CERC tariff regulations; AR FY26; company calls; GAM Research' } },
    { callout: '**Our view:** NTPC\'s moat protects its return, not its growth. Nobody can take its regulated plants\' cash flows away, but nobody will pay it more than CERC allows either. In renewables, where it has to bid, it is one of many and earns ~3% on NGEL\'s equity today.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: capex and dividend plans met; capacity targets late, renewables most of all',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'What was said', 'Outcome'], wide: [1, 2], rows: [
      ['May-2024 (Q4FY24 call)', 'Standalone capex ₹22,700 cr for FY25', `₹${n0(K.standaloneCapex.FY25)} cr: met`],
      ['May-2024', '~10.4 GW of coal capacity to be tendered in FY25', `Awards followed through FY25-26; ${n1(CAP.underConstructionGw.coal)} GW of coal under construction at Jun-2026: broadly met`],
      ['FY26 plan (NGEL)', '~5 GW of renewables in FY26 (8 GW a year after)', `${n1(CAP.fy26Added.ngelRe / 1000)} GW delivered; some units "spilled over" to FY27 (management, May-2026)`],
      ['May-2026 (Q4FY26 call)', '~8 GW of renewables in FY27; Patratu unit 3 within FY27', `By late July ~0.6 GW done; 57% of FY27 RE has firm grid connectivity`],
      ['FY26', 'Group capex ₹1.08 lakh cr over FY26-27', `₹${n0(K.groupCapex.FY26)} cr in FY26 (group, incl. JVs); Q1FY27 ₹${n0(Q1.groupCapex)} cr`],
      ['Standing guide', `Dividend payout ${K.payoutGuidePct}% of profit`, `DPS ₹${K.dps.FY23} (FY23) to ₹${K.dps.FY26} (FY26); 37% of EPS before one-offs in FY26 (32% of reported): met`],
    ].map(r => r.map(rup)), source: 'Q4FY24 and Q4FY26 call transcripts; Analysts Meet (27-Jul-2026); AR FY26' } },
    { callout: '**Why it matters:** our revenue path assumes the thermal schedule with modest slippage (MOSL flags delays at Patratu, Lara and Talcher in CEA data) and haircuts renewables more: our capex and revenue assume NGEL adds well under its 8 GW a year until transmission catches up.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: reported FY26 EPS ₹${n1(REP[2026])} includes ~₹${n1(REP[2026] - ADJ[2026])} of one-offs; we value on ₹${n1(ADJ[2026])}`,
  blocks: [
    { p: `NTPC's reported profit moves with three items that are not ongoing earnings. (1) **Regulatory deferral account** movements: income or expense the regulator will let NTPC recover or must give back later (mostly deferred tax, exchange differences and pay revisions); net of tax ₹${n0(C25.regDefNetOfTax)} cr of income in FY25, a ₹${n0(-C26.regDefNetOfTax)} cr charge in FY26 and ₹${n0(Q1.regDefNetOfTax)} cr of income in Q1FY27. (2) **Prior-period sales**: tariff true-ups for earlier years when CERC issues final orders (standalone ₹${n0(STD.priorPeriodSales.FY25)} cr in FY25, ₹${n0(STD.priorPeriodSales.FY26)} cr in FY26). (3) **The FY26 switch to the new tax regime** (Sec 115BAA): remeasuring deferred tax gave a ₹${n0(-C26.deferredTax)} cr deferred-tax credit, partly offset by the regulatory-deferral charge.` },
    { pair: [
      { type: 'column', title: `EPS: reported vs before one-offs (FY26 ₹${n1(REP[2026])} vs ₹${n1(ADJ[2026])})`, unit: '₹ per share', x: yrs, series: [{ name: 'Reported (attributable)', values: yrs.map(y => REP[fyN(y)]), fmt: 'n1' }, { name: 'Before one-offs (GAM basis)', values: yrs.map(y => Math.round(ADJ[fyN(y)] * 100) / 100), fmt: 'n1' }], labels: 'all', source: 'Screener.in; company adjusted PAT; GAM Research' },
      { type: 'column', title: 'Standalone PAT: reported vs the company\'s adjusted figure', unit: '₹ crore', x: ['FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Reported', values: [STD.pat.FY25, STD.pat.FY26, STD.pat.Q1FY26, STD.pat.Q1FY27] }, { name: 'Adjusted (company)', values: [STD.adjPat.FY25, STD.adjPat.FY26, STD.adjPat.Q1FY26, STD.adjPat.Q1FY27] }], labels: 'all', source: 'Q4FY26 and Q1FY27 snapshots' },
    ] },
    { exhibit: { type: 'table', title: 'From reported to "before one-offs" (₹ crore)', head: ['', 'FY25', 'FY26'], rows: [
      ['Consolidated profit attributable (reported)', n0(A.pat[b - 1]), n0(A.pat[b])],
      ['Less standalone one-offs (reported less the company\'s adjusted PAT: regulatory deferral, prior-period sales, tax remeasurement)', n0(-one25), n0(-one26)],
      { hl: true, cells: ['**Before one-offs (our valuation basis)**', `**${n0(A.pat[b - 1] - one25)}**`, `**${n0(A.pat[b] - one26)}**`] },
      ['EPS before one-offs (₹)', n2(ADJ[2025]), n2(ADJ[2026])],
      ['For reference: consolidated EPS excluding all regulatory-deferral movements (AR)', n2(C25.epsExRegDef), n2(C26.epsExRegDef)],
    ], source: 'AR FY26 (consolidated P&L); Q4FY26 snapshot; GAM Research. FY23-FY24 stay at reported EPS (no company adjusted figure in the documents we hold).' } },
    { callout: `**Our read:** the one-offs are real accounting, not tricks, but they make reported growth misleading: FY26 reported EPS rose ${Math.round((REP[2026] / REP[2025] - 1) * 100)}%, earnings before one-offs ${Math.round((ADJ[2026] / ADJ[2025] - 1) * 100)}%. Subsidiaries' one-offs (NEEPCO's deferred-tax revision, APCPL's CERC order inside the JV share) are left in, because the company does not quantify them at group level. Cash conversion is good: receivables are at a multi-year low, and the dividend has been paid in cash every year.` },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership & governance', title: `Ownership and governance: government ${OWN.promoters}%, a board short of independents for three years`,
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Shareholding, Jun-2026', unit: '%', x: ['Government of India', 'Domestic institutions', 'Foreign institutions', 'Public'], series: [{ name: 'Jun-2026', values: [OWN.promoters, OWN.diis, OWN.fiis, OWN.public], fmt: 'pct' }], labels: 'all', source: 'BSE shareholding pattern via Screener.in' },
      { type: 'column', title: 'Dividend per share: up every year', unit: '₹', x: Object.keys(K.dps), series: [{ name: 'DPS', values: Object.values(K.dps), fmt: 'n2' }], labels: 'all', source: `Company; FY26 = ${K.dpsFY26Split}` },
    ] },
    { bullets: [
      `**The government decides.** ${D.ownership.goi} Tariff policy, coal allocation and which states' plants NTPC takes over are all set in Delhi. Minorities share the regulated return but have no say on capital allocation.`,
      `**Institutions have moved from foreign to domestic.** ${D.ownership.trend}`,
      `**Board composition.** ${C.governance.board}. ${C.governance.lodr}.`,
      `**Auditors.** ${C.governance.auditors}; ${C.profile.cmd}; ${C.profile.cfo}.`,
      '**Related parties.** The CMD is also CMD of the listed subsidiary (NGEL) and chairs THDC and NEEPCO; dealings between NTPC, its JVs and subsidiaries (power purchase, consultancy, coal supply) are disclosed as related-party transactions in the AR. Minority holders of NGEL and NTPC can be on opposite sides of an equity infusion.',
    ].map(rup) },
  ],
};

module.exports = { moat, guidance, quality, ownership };
