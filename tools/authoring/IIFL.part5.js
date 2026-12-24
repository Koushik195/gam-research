// IIFL Finance report, part 5: ownership, management and governance, forecasts vs the street, street view.
const X = require('./IIFL.ctx');
const { C, D, F, n0, n1, pc, ST, tpHi, tpLo, tpMed, MO, Q1 } = X;
const OW = C.ownership, MG = C.management, E = MO.estimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the promoter group (Nirmal Jain, R Venkataraman and family) held ${OW.promoters}%, Fairfax (through FIH Mauritius Investments) ${OW.holders[0][1]}%, other institutions ${OW.institutional}% and the public ${OW.public}%. Fairfax has a nominee on the board. Institutional holdings fell from ${OW.mar26.institutional}% in Mar-2026 to ${OW.institutional}% in Jun-2026; Capital Group, at ${OW.mar26.capitalGroup}% in Mar-2026, is not among the named holders in June. We have not seen a disclosure of its trades, so we do not know whether it sold all or part of its stake.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, Jun-2026', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(1)}%`]), source: 'Q1FY27 presentation p41; Q4FY26 presentation p40' } },
    { callout: '**So what:** a ~25% founder stake plus Fairfax\'s ~15% give a stable core of ~40%; the rest is widely held and has moved with sentiment (foreign holders fell ~4 points in Q1FY27, per Motilal Oswal\'s table). An equity raise would most likely dilute the founders below 25% unless they participate.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: founder-led, a strong board on paper, and a regulatory order in 2024',
  blocks: [
    { p: 'Founder Nirmal Jain (Managing Director) and co-founder R Venkataraman (Joint MD) have run the group since 1995. The CFO changed in Q1FY27: the Q4FY26 press release quotes "Kapish Jain, CFO", while the Q1FY27 deck and call name Vikas Jain; on the call the MD said the previous CFO "is still there handling strategy" and referred to personal health reasons (we did not read an exchange disclosure of the change). The subsidiaries have their own chiefs: Girish Kousgi (MD & CEO, IIFL Home Finance) and N Venkatesh (MD, IIFL Samasta). The group\'s boards are chaired by a former RBI Deputy Governor (B. P. Kanungo), a former NABARD chairman and a former NHB chairman; independent directors include a former ICAI president and a former SBI MD & CEO. The deck marks Fairfax, ADIA and LIC nominees across the group\'s boards. Joint statutory auditors: Sundaram & Srinivasan and Sharp & Tannan Associates (Annual Report 2025-26).' },
    { verdicts: [
      ['Promoter alignment', 'Moderate', `Founders hold ${OW.promoters}% (24.9% in Mar-2026); Fairfax holds ${OW.holders[0][1]}% with a board nominee.`, 'Meaningful skin in the game, but below a controlling stake.'],
      ['Regulatory record', 'Weak', 'RBI cease-and-desist order on gold loans (Mar-2024) citing assaying, LTV, cash and auction lapses; lifted Sep-2024.', 'The defining governance event; the market still discounts it.'],
      ['Board', 'Strong', 'Chairs and independent directors include a former RBI Deputy Governor, former NABARD and NHB chairmen, a former ICAI president and a former SBI MD & CEO.', 'A board built to reassure the regulator.'],
      ['Disclosure', 'Moderate', 'Detailed product, entity and off-book data each quarter; CFO change visible only through the call and deck; no AOC-1 figures used here.', 'Good on operations, thinner on people and capital plans.'],
      ['Capital allocation', 'Moderate', 'Exited unsecured lending after losses; rights issue in 2024; parent capital tight again in 2026.', 'Growth has repeatedly outrun parent capital.'],
      ['Accounting', 'Moderate', 'Upfront assignment gains; ₹475 cr tax demand under appeal; security receipts; joint auditors.', 'See earnings quality: AMBER.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'RBI press release (4-Mar-2024); Q1FY27 presentation p42-43 and call; Annual Report 2025-26; GAM Research' },
    { callout: '**Our view:** AMBER. The founders are experienced and the board is heavyweight, but the 2024 order was about basic controls in the company\'s main product, and that is not erased by two clean years. We want to see the gold book run at a 70% LTV through a gold-price correction without incident before calling governance GREEN.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS ₹{{F.eps.0|n1}} / ₹{{F.eps.1|n1}} / ₹{{F.eps.2|n1}}, close to the street; ROE ~19%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'AUM (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'AUM growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on AUM (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg AUM)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true }, { name: 'Minority interest (₹ cr)', ref: 'fin.minority', fmt: 'num' },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. FY26 interim dividend ₹4 (Annual Report 2025-26); we model a 10% payout. No equity raise.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs Motilal Oswal (23-Jul-2026)', head: ['Metric', 'GAM FY27E', 'MOSL FY27E', 'GAM FY28E', 'MOSL FY28E'], rows: [
      ['Attributable PAT (₹ cr)', '{{F.patAttrib.0|num}}', n0(E.patPostNciFY27), '{{F.patAttrib.1|num}}', n0(E.patPostNciFY28)],
      ['EPS (₹)', '{{F.eps.0|n1}}', n1(E.epsFY27), '{{F.eps.1|n1}}', n1(E.epsFY28)],
      ['Book value per share (₹)', '{{F.bvps.0|n0}}', n0(E.bvFY27), '{{F.bvps.1|n0}}', n0(E.bvFY28)],
      ['ROE (%)', '{{F.roe.0|pct}}', `${n1(E.roeFY27)}%`, '{{F.roe.1|pct}}', `${n1(E.roeFY28)}%`],
      ['NII (₹ cr)', '{{F.nii.0|num}}', n0(E.niiFY27), '{{F.nii.1|num}}', n0(E.niiFY28)],
      ['Credit cost', '{{F.creditCost.0|pct}} of AUM', `${n1(E.creditCostFY27)}% (MOSL basis)`, '{{F.creditCost.1|pct}} of AUM', `${n1(E.creditCostFY28)}% (MOSL basis)`],
    ], source: 'Motilal Oswal (23-Jul-2026); GAM estimates. MOSL\'s NII and credit cost definitions may differ from ours (on-book loans vs total AUM). No consensus available to us (gap).' } },
    { callout: `**Where we differ:** hardly at all on profit and book: our EPS and BVPS are within ~2% of Motilal Oswal's for FY27-28. The difference is in the multiple, not the numbers: Motilal Oswal applies a sum of the parts worth ~1.5x book; the house rule gives ${X.pbMult}x.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: thin coverage we could verify; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `We could verify only two targets standing on 30-Sep-2026. Motilal Oswal (Buy, ₹${MO.tp}, 23-Jul-2026) values IIFL on a sum of the parts on Mar-28E book and argues for a "structural shift to secured lending", NIM expansion and falling credit cost; its target has moved ₹600-720 over the past year. HSBC (Buy) cut its target to ₹510 from ₹710 on 1-Apr-2026 (reported by a secondary source; we did not see the note and it may have been revised since). A consensus figure of ~₹703 from four analysts appears on aggregator sites; we could not verify it and do not use it.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.filter(r => r.length === 3).map(r => [r[0], r[1], r[2]]), source: 'Broker notes and press; Q1FY27 call; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
