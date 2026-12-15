// NHPC report, part 3: competitive position, guidance record, earnings quality, ownership and governance.
const X = require('./NHPC.ctx');
const { n0, n1, n2, rup, C, D, CAP, RCV, DIV, L26, L25, REP, ADJ, ONEOFF, SH, A, b, BKV, OI, proj } = X;
const OWN = D.ownership.jun26, GOV = C.governance, o25 = ONEOFF[2025], o26 = ONEOFF[2026], SUB = proj('Subansiri Lower');
const tot = o => Object.values(o).reduce((s, x) => s + x, 0);

const moat = {
  id: 'moat', nav: 'Competitive position', kicker: 'Moat', title: 'Competitive position: the moat is the regulated tariff and the government behind it, not execution',
  blocks: [
    { exhibit: { type: 'table', title: 'What protects NHPC, and what does not', head: ['Source', 'Strength', 'Evidence'], wide: [2], rows: [
      ['Regulated tariffs', 'Strong', 'CERC cost-plus for the life of each plant; 15.5% post-tax RoE (16.5% for storage and pumped storage) in the 2024-29 rules'],
      ['Sites and hydro know-how', 'Strong', `50 years of building in the Himalaya and the North East; ~${n1(CAP.indiaHydroSharePct)}% of India's hydro capacity; ${n0(CAP.underClearanceMw)} MW in clearance and ${n0(CAP.surveyMw)} MW at survey stage`],
      ['Government backing', 'Strong', 'Budget grants for flood control and roads (₹6,716 cr for Dibang); AAA rating; projects in border states allotted to central PSUs'],
      ['Payment security', 'Medium-strong', `Late-payment-surcharge rules; debtor days ${A.debtorDays[b]}; only ₹${n0(RCV.Mar26.over45d)} cr overdue beyond 45 days at Mar-26`],
      ['Execution', 'Weak', 'Subansiri 15 years late and 4.8x over its first cost; Parbati-II 23 years from approval; Teesta-V out 33 months after a flood'],
      ['Pricing power', 'None', 'Returns are set by CERC; states push back on high new-plant tariffs'],
    ].map(r => r.map(rup)), source: 'CERC Tariff Regulations 2024-29; company presentations; AR FY26; GAM Research' } },
    { callout: '**Our view:** nobody else can easily build India\'s remaining hydro, and nobody else gets the same government support, so NHPC\'s franchise is safe. But the moat protects the return on plants that run; it does nothing for the years a plant spends being built, and that is where NHPC has lost most of its value.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Guidance record', kicker: 'Guidance', title: 'Guidance record: project dates have slipped for two decades; the recent ones are being met, a month or a quarter late',
  blocks: [
    { exhibit: { type: 'table', title: 'What management said and what happened', head: ['When', 'What was said', 'Outcome'], wide: [1, 2], rows: [
      ['2003', 'Subansiri Lower complete by 2010', 'Works stopped 2011-2019; targets moved to Mar-2022, Aug-2023, FY24, FY26; first unit Dec-2025. **Missed repeatedly**'],
      ['2002', 'Parbati-II approved', 'Commissioned Apr-2025. **Missed by over a decade**'],
      ['FY25-FY26', 'Subansiri Lower commissioning in FY26 (the last of the targets)', 'Three 250 MW units in FY26 (23-Dec-2025, 1-Feb-2026, 20-Mar-2026), the fourth on 8-May-2026; four still to come. **Partly met**'],
      ['May-2026 (Q4FY26 call)', 'Teesta-V back in June', 'Commercial operation in July 2026. **Met, a month late**'],
      ['May-2026', 'CERC final Parbati-II tariff order by 30-Jun-2026', 'Still pending at 30-Sep-2026. **Missed (outside the company\'s control)**'],
      ['May-2026', 'Subansiri units 5-8 "one by one till March 2027"; FY27 Subansiri generation 5,000-5,500 MU', `Q1FY27: 1,316 MU from four units. **Open**`],
      ['May-2026', 'Start five hydro projects and one pumped-storage plant in FY27', 'Uri-I Stage-II and Dulhasti Stage-II awarded; Kamala approved (Apr-2026); Etalin MoA (Jun-2026); Sawalkot pending. **Partly met**'],
      ['Aug-2026', `FY27 capex ₹${n0(C.capex.FY27target)} cr; Rangit-IV Nov-2026; Pakal Dul and Kiru Q4FY27`, '**Open**'],
    ].map(r => r.map(rup)), source: 'Company filings and presentations; Q4FY26 call (18-May-2026); Q1FY27 presentation (4-Aug-2026); AR FY26' } },
    { callout: '**Why it matters:** in the past year the company has delivered Subansiri\'s first units and Teesta-V\'s restart within a month or a quarter of the dates it gave, a real improvement on the record before. We still build one quarter of slippage into Subansiri\'s last unit, Pakal Dul and Kiru, and we treat the FY28 earnings step-up as dependent on CERC orders the company does not control.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: `Earnings quality: FY26 EPS ₹${n2(REP[2026])} includes ~₹${n2(REP[2026] - ADJ[2026])} of one-offs; before them, profit fell ${Math.round((1 - ADJ[2026] / ADJ[2025]) * 100)}%`,
  blocks: [
    { p: `NHPC's reported profit is noisy. FY26 included a deferred-tax gain as NHPC moved to the new tax regime (management: deduct ~₹${o26.dtRemeasure} cr net, which takes FY26 to the ₹2,866 cr it calls "adjusted"), ₹489 cr of interest charged to states on old dues (₹3 cr in FY25), insurance income on Teesta-V and Parbati-II above the matching losses, and small write-offs. FY25 had the reverse mix: ₹634 cr of earlier-year sales and ₹466 cr of Teesta-V business-interruption cover, against ₹797 cr of interest on arbitration awards and a ₹383 cr pay-anomaly provision. We strip all of these (after tax at 25.17%): FY26 profit before one-offs is ~₹${n0(ADJ[2026] * SH)} cr, down from ~₹${n0(ADJ[2025] * SH)} cr, because interest and depreciation on the new plants arrived before their full tariff.` },
    { exhibit: { type: 'table', title: 'From reported to "before one-offs" (₹ crore, after tax, profit to owners)', head: ['', 'FY25', 'FY26'], rows: [
      ['Reported profit to owners', n0(L25.owners), n0(L26.owners)],
      ['Less: deferred-tax gain on moving to the new tax regime (management, net)', '–', `(${n0(o26.dtRemeasure)})`],
      ['Less: interest from beneficiary states on old dues', '–', `(${n0(o26.beneficiaryInterest)})`],
      ['Less: earlier-year sales (FY26: a reversal, added back)', `(${n0(o25.priorSales)})`, n0(-o26.priorSales)],
      ['Less: insurance and business-interruption income, net of insured losses', `(${n0(o25.insuranceNet)})`, `(${n0(o26.insuranceNet)})`],
      ['Add back: interest on arbitration awards; pay-anomaly provision (FY25)', n0(-(o25.arbitration + o25.payAnomaly)), '–'],
      ['Add back: wind impairment; interest paid to beneficiaries (FY26)', '–', n0(-(o26.impairment + o26.interestToBeneficiary))],
      { hl: true, cells: ['**Profit before one-offs**', `**${n0(L25.owners - tot(o25))}**`, `**${n0(L26.owners - tot(o26))}**`] },
      ['EPS reported / before one-offs (₹)', `${n2(REP[2025])} / ${n2(ADJ[2025])}`, `${n2(REP[2026])} / ${n2(ADJ[2026])}`],
    ], source: 'AR FY26 (notes 24-29, tax note); Q4FY26 call; GAM Research (NHPC.mult.js). Pre-tax items taxed at 25.17%; NHDC\'s share of insurance income not separated.' } },
    { exhibit: { type: 'table', title: 'Accounting items a reader should know', head: ['Item', 'What it does', 'Size'], wide: [1, 2], rows: [
      ['Regulatory deferral accounts', 'Costs CERC rules let NHPC recover later (Kishanganga depreciation moderation, Subansiri transmission charges, tax items); shown below PBT by the company, in other income by Screener and us', `₹${n0(L26.rda)} cr net income in FY26 (₹${n0(L25.rda)} cr FY25); asset ₹${n0(BKV.rdaAssetMar26)} cr at Mar-26`],
      ['Provisional booking at 80%', 'New plants\' revenue booked at 80% of the claimed tariff until CERC rules', '~₹450 cr under-recovered in FY26 (Parbati-II ~₹300 cr, Subansiri ~₹150 cr)'],
      ['Capitalised interest', 'Interest on loans for plants being built is added to their cost', '₹1,838 cr of ₹3,261 cr gross in FY26; falls as plants commission'],
      ['Tax regime switch', 'Deferred tax remeasured at Mar-26; MAT credit used', 'FY26 tax a ₹327 cr credit on ₹3,894 cr PBT; Q1FY27 24.2%'],
      ['Screener\'s FY26 presentation', 'Grosses up ~₹1,140 cr in both expenses and other income: EBITDA ₹4,097 cr vs ₹5,236 cr on the company\'s lines', 'Restated in our model (NHPC.patch.js)'],
    ].map(r => r.map(rup)), source: 'AR FY26 consolidated notes; Q4FY26 call; GAM Research' } },
    { callout: '**Our read:** none of this is aggressive accounting; it is regulated accounting, and it makes reported profit swing by ₹500-1,200 cr a year in either direction. On a clean basis profit has fallen for two years while the new plants were capitalised. Book value, our method, is barely affected, but the P/E cross-check and the forecasts use the clean basis.' },
  ],
};

const ownership = {
  id: 'ownership', nav: 'Ownership & governance', kicker: 'Ownership & governance', title: `Ownership and governance: government ${OWN.promoters}% after selling 6% in June; a board short of independent directors`,
  blocks: [
    { pair: [
      { type: 'hbar', title: 'Shareholding, Jun-2026', unit: '%', x: ['Government of India', 'Domestic institutions', 'Foreign institutions', 'Public and others'], series: [{ name: 'Jun-2026', values: [OWN.promoters, OWN.diis, OWN.fiis, Math.round((OWN.public + OWN.government) * 100) / 100], fmt: 'pct' }], labels: 'all', source: OWN.src },
      { type: 'column', title: `Dividends paid by NHPC: ₹${n0(DIV.paidCr.FY26)}-${n0(DIV.paidCr.FY25)} cr a year`, unit: '₹ crore', x: Object.keys(DIV.paidCr), series: [{ name: 'Dividends paid', values: Object.values(DIV.paidCr), fmt: 'num' }], labels: 'all', source: 'AR FY26; Q1FY27 presentation (to NHPC shareholders)' },
    ] },
    { exhibit: { type: 'table', title: 'Governance checklist', head: ['Area', 'What we found', 'Our view'], wide: [2], rows: [
      ['Control', `Government of India ${OWN.promoters}% through the Ministry of Power (67.40% until the Jun-2026 sale); ${n0(OWN.shareholders)} shareholders`, 'Policy goals (hydro build-out, dividends, stake sales) come first'],
      ['Board independence', GOV.board, 'Weak: fixed only when the government appoints directors'],
      ['Management', `${GOV.cmd}. Functional directors: ${GOV.directors}.`, 'Experienced hydro engineers; recent delivery has improved'],
      ['Audit', GOV.auditors, 'Standard for a central PSU'],
      ['Stake sales', 'Government sold 3.5% at ₹66 (Jan-2024) and 6.01% at a ₹71 floor (Jun-2026)', 'More supply possible; the government can go to 51%'],
    ].map(r => r.map(rup)), source: GOV.src } },
    { callout: '**Our read:** clean books and a predictable dividend, but a board the government keeps short of independent directors and a shareholder that sells into strength. That does not change our numbers; it is one reason the stock should not trade at a premium to its own history.' },
  ],
};

module.exports = { moat, guidance, quality, ownership };
