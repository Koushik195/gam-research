// VBL report, part 5: earnings quality, ownership, governance, our forecasts vs the street.
const X = require('./VBL.ctx');
const { C, D, F, V, A, AS, b, n0, n1, n2, pc, Y25, Q2, mosl, emkay, kotak, BLD, OB } = X;
const G = C.governance, O = D.ownership;
const grantShare = Y25.governmentGrants / Y25.ebitda * 100, ebitda24 = 4711.1;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: currency gains and state incentives did much of CY25\'s work',
  blocks: [
    { p: `Three items in the CY25 accounts matter for anyone extrapolating its profit. **(1) Currency gains.** Other income was ₹${n0(Y25.otherIncome)} cr, of which ₹${n0(Y25.otherIncomeNote.forexGain)} cr (65%) was a net foreign-exchange gain on international operations (AR note 29); in CY24 there was none. **(2) Government grants inside revenue.** ₹${n0(Y25.governmentGrants)} cr of state industrial-promotion tax exemptions (SGST refunds for plants in incentive states) sit in "other operating revenue" and so in EBITDA, up from ₹${n0(Y25.governmentGrantsCY24)} cr in CY24 (AR note 28E). That is ${n1(grantShare)}% of CY25 EBITDA, and the ₹${n0(Y25.governmentGrants - Y25.governmentGrantsCY24)} cr increase was most of CY25's ₹${n0(Y25.ebitda - ebitda24)} cr EBITDA growth: before grants, EBITDA grew about ${n1(((Y25.ebitda - Y25.governmentGrants) / (ebitda24 - Y25.governmentGrantsCY24) - 1) * 100)}%. The incentives are legitimate and tied to new plants, but they are time-limited. **(3) No exceptional items** are reported (Screener's "exceptional" column is its own reclassification, under 3% of PBT in CY21-25).` },
    { exhibit: { type: 'table', title: 'Earnings-quality checklist', head: ['Check', 'Finding', 'Flag'], wide: [1], rows: [
      ['Other income', `CY25 ₹${n0(Y25.otherIncome)} cr = treasury ₹${n1(OB.CY25.treasury)} cr + other interest/misc ₹${n1(OB.CY25.otherInterest + OB.CY25.misc)} cr + forex ₹${n1(OB.CY25.forex)} cr. We forecast no forex gains: CY26E ₹{{F.otherIncome.0|num}} cr, CY27E ₹{{F.otherIncome.1|num}} cr`, 'AMBER'],
      ['Government grants in revenue', `₹${n0(Y25.governmentGrants)} cr (CY25), ₹${n0(Y25.governmentGrantsCY24)} cr (CY24): ${n1(grantShare)}% of EBITDA; schemes expire over time`, 'AMBER'],
      ['Cash conversion', `Operating cash after tax / EBITDA ${n0(A.cfoToEbitda[b])}% in CY25 (${n0(A.cfoToEbitda[b - 1])}% CY24; ~87% before tax per Screener); tax paid ₹888 cr vs ₹948 cr booked`, 'GREEN'],
      ['Capitalised costs', 'Interest and employee costs of new plants are capitalised during construction (AR note 4A); normal, but it flatters P&L in build years', 'GREEN'],
      ['Restatements', 'The Devyani Food Industries (Kenya) purchase is a common-control deal (seller is a promoter-group company); Ind AS 103 requires pooling, so prior periods get restated. Our model uses the figures as first reported (VBL.patch.js)', 'AMBER'],
      ['Supplier payments', 'Payments to micro and small suppliers made after the due date: ₹272 cr in CY25 (₹95 cr in CY24); interest accrued but unpaid ₹14.9 cr (AR note 49)', 'AMBER'],
      ['Minorities', `Small: ₹${n0(Y25.nci)} cr in CY25 (15% of Zimbabwe, 5% of Zambia, 2.08% of BevCo); EPS and our model are after minorities`, 'GREEN'],
    ], source: 'AR CY25 notes 4A, 28E, 29, 41, 49, 50; Screener.in; GAM Research' } },
    { callout: `**So what:** before the currency gain, CY25 attributable profit grew ~${Math.round(((Y25.patOwners - Y25.otherIncomeNote.forexGain * 0.764) / 2594.6 - 1) * 100)}%, not 17%. Our CY26E EPS growth of {{F.epsGrowth.0|pct}} looks low against H1's +17% partly for this reason (we assume no forex gains) and partly because depreciation and interest step up in H2.` },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { p: `The Jaipuria family owns ${O.categories.promoters}% through RJ Corp (${O.promoters[0][1]}%), Ravi Jaipuria (${O.promoters[1][1]}%), Varun Jaipuria (${O.promoters[2][1]}%) and Devyani Jaipuria (${O.promoters[3][1]}%); nothing is pledged. RJ Corp sold 13.8 mn shares (~0.4%) during CY25. Foreign investors cut their stake from 25.3% (Dec-2024) to ${O.categories.fii}% (Jun-2026) while Indian mutual funds rose from 2.6% (Sep-2024) to ${O.categories.mutualFunds}%. The free float is ~41%.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders, Jun-2026', head: ['Holder', 'Type', '% of shares'], rows: [
    ...O.promoters.map(([n, v]) => [n, 'Promoter group', n1(v) + '%']), ...O.institutions.map(([n, v]) => [n, 'Institution', n1(v) + '%']),
    { hl: true, cells: ['**Categories**', '', `Promoters ${O.categories.promoters}%, FIIs ${O.categories.fii}%, DIIs ${O.categories.dii}% (MFs ${O.categories.mutualFunds}%, insurers ${O.categories.insurance}%), public ${O.categories.public}%`] },
  ], source: 'BSE shareholding pattern Jun-2026 via Trendlyne; Business Today (2-Sep-2026); AR CY25 note 17' } },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management & governance: excellent operators, a group with many related parties',
  blocks: [
    { p: `Ravi Jaipuria (non-executive Chairman) built RJ Corp, which also controls Devyani International (KFC and Pizza Hut franchisee), Devyani Food Industries (Kenya), Cryoviva and other businesses. His son Varun Jaipuria is Executive Vice-Chairman; Raj Gandhi (President) and R. J. S. Bagga are whole-time directors. Execution has been outstanding: volumes compounded ~23% a year in CY20-25 with margins rising. The governance questions are about the group around VBL.` },
    { verdicts: [
      ['Related parties', 'Partly', G.relatedParties, 'Arm\'s length per the AR; watch deal pricing'],
      ['Promoter-group acquisition', 'Partly', 'Devyani Food Industries (Kenya) bought for US$32 mn on an independent valuer\'s net-asset value (BTA 6-Jul-2026)', 'Small (0.2% of market value) but sets a precedent'],
      ['Board', 'Partly', G.board, 'Five independents; overlap with Devyani\'s board'],
      ['CFO continuity', 'No', 'Three group CFOs between May-2024 and Jul-2025 (Lalit Malik, Rajesh Chawla, Pankaj Madan)', 'A flag for a company of this size'],
      ['Pay', 'Yes', 'Executive directors ₹6.5-8.5 cr each in CY25; Chairman draws nothing', 'Reasonable for the size'],
      ['Pledges and selling', 'Yes', `${G.promoterPledge}; ${G.promoterSelling}`, 'No pledge risk'],
      ['Audit', 'Yes', `${C.auditor}; CRISIL AAA/Stable`, 'Clean opinion'],
      ['Disclosure', 'Partly', 'Stopped giving outlet and cooler counts in Feb-2026 ("information to competitors"); no capacity or segment profit disclosure', 'Less to track execution with'],
    ], head: ['Area', 'Comfort', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'AR CY25 (notes 46, Annexure A), calls, Trendlyne shareholding, CRISIL' },
  ],
};

const fmt = v => (v == null ? '–' : n2(v));
const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts vs the street: similar revenue, lower EPS below the EBITDA line',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM vs the street (estimates standing on 30-Sep-2026; calendar years)', head: ['', 'CY25', 'CY26E', 'CY27E', 'CY28E'], rows: [
      ['Revenue, GAM (₹ cr)', n0(A.sales[b]), '{{F.sales.0|num}}', '{{F.sales.1|num}}', '{{F.sales.2|num}}'],
      ['Revenue, Motilal Oswal', '', n0(mosl.revenue.CY26E), n0(mosl.revenue.CY27E), '–'],
      ['EBITDA, GAM (₹ cr)', n0(A.ebitda[b]), '{{F.ebitda.0|num}}', '{{F.ebitda.1|num}}', '{{F.ebitda.2|num}}'],
      ['EBITDA, Motilal Oswal', '', n0(mosl.ebitda.CY26E), n0(mosl.ebitda.CY27E), '–'],
      { hl: true, cells: ['**EPS, GAM (₹)**', n2(A.eps[b]), '**{{F.eps.0|n2}}**', '**{{F.eps.1|n2}}**', '**{{F.eps.2|n2}}**'] },
      ['EPS, Motilal Oswal (28-Jul)', '', fmt(mosl.eps.CY26E), fmt(mosl.eps.CY27E), '–'],
      ['EPS, Emkay (29-Jul)', '', fmt(emkay.eps.CY26E), fmt(emkay.eps.CY27E), fmt(emkay.eps.CY28E)],
      ['EPS growth, Kotak (10-Sep)', '', '–', '+11.6%', '+10.2%'],
      ['GAM vs Emkay EPS', '', pc((F.eps[0] / emkay.eps.CY26E - 1) * 100), pc((F.eps[1] / emkay.eps.CY27E - 1) * 100), pc((F.eps[2] / emkay.eps.CY28E - 1) * 100)],
    ], source: 'Motilal Oswal (28-Jul-2026), Emkay (29-Jul-2026), Kotak (10-Sep-2026) notes; GAM Research' } },
    { p: `Our revenue is in line with Motilal Oswal and our EBITDA ~1% below. The EPS gap (${pc((F.eps[1] / mosl.eps.CY27E - 1) * 100)} vs MOSL in CY27E) is below EBITDA: we carry depreciation of ₹{{F.dep.1|num}} cr in CY27E (MOSL ~₹1,587 cr, flat on CY26 despite capex), finance cost of ₹{{F.interest.1|num}} cr on South African debt (MOSL ₹50 cr) and other income of ₹{{F.otherIncome.1|num}} cr without currency gains (MOSL ₹325 cr). Kotak's India volume path (14% / 9% / 9%) is close to ours (13% / 10% / 9%).` },
    { exhibit: { type: 'table', title: 'Key forecast drivers', head: ['Driver', ...F.years, 'Why'], wide: [4], rows: [
      ['India volume growth', ...AS.businessLines.india.volumeGrowth.map(g => g + '%'), AS.businessLines.india._why.slice(0, 260) + '…'],
      ['International volume growth', ...AS.businessLines.intl.volumeGrowth.map(g => g + '%'), 'H1 +30% incl. Twizza; organic ~12% in H2, ~9-10% after'],
      ['Revenue per case (group)', ...AS.revPerUnitGrowth.map(g => '+' + n1(g) + '%'), AS._revPerUnitWhy.slice(0, 200) + '…'],
      ['EBITDA margin', ...AS.ebitdaMargin.map(g => g + '%'), 'H1 25.8%; H2 19.1% (Twizza, Q3 cost catch-up); +20 bp a year after'],
      ['Capex (₹ cr)', ...AS.capex.map(n0), 'CY26 incl. Twizza ₹1,131 cr; India capacity additions resume in CY28'],
      ['Tax + minorities', ...AS.taxRate.map(g => g + '%'), 'CY25 24.3%, H1CY26 23.8%'],
    ], source: 'assumptions.json (each driver with its rationale); GAM Research' } },
  ],
};

module.exports = { quality, ownership, governance, forecasts };
