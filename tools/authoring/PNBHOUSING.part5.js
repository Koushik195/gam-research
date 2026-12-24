// PNB Housing Finance report, part 5: ownership, management & governance, our forecasts vs the street, street view.
const X = require('./PNBHOUSING.ctx');
const { D, C, F, V, n0, n1, price, ST, tpMed, tpLo, tpHi, mosl, moslOnOurs, underwrite } = X;
const OW = D.ownership;

const ownership = base => ({ ...base, blocks: [
  { p: `At Jun-2026 Punjab National Bank (promoter) held ${OW.promoter}%, domestic institutions ${OW.dii}%, foreign institutions ${OW.fii}% and the public ${OW.public}% (${n0(OW.shareholders)} shareholders). ${OW.topHolders} The shift since 2024 is large: Carlyle, the biggest shareholder for most of the company's listed life, left (it is in the top-ten list at Mar-2025, not at Jun-2025), and domestic mutual funds and insurers bought. PNB's stake has been ~28% since the rights issue; it is a lender, not an operator, and has not said it plans to sell or buy.` },
  ...base.blocks,
  { callout: '**So what:** the Carlyle overhang is gone and ownership is now institutional and domestic. The flip side: with 46% held by domestic institutions and only 9% by retail, the stock is crowded with the same funds that own most mid-cap lenders, so a sector de-rating would hit it.' },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: AMBER. A clean-up done well, but two abrupt CEO changes and a stalled 2021 deal',
  blocks: [
    { p: 'The board is chaired by D. Surendran, a PNB nominee; PNB has one more nominee director and the rest are independent (two joined on 10-Jul-2026). Ajai Kumar Shukla has been MD & CEO since Dec-2025; Jatul Anand (Executive Director) and Vinay Gupta (CFO) have provided continuity through two leadership changes. The 2021 Carlyle preferential issue was halted after it was challenged before SEBI and SAT; the board abandoned it on 14-Oct-2021. The Jul-2025 resignation of the MD & CEO came without a successor in place; a shareholder said on the 4-Aug-2025 call that the board "had no plan in place to manage the news". We note these as governance-process weaknesses described in the company\'s own filings and calls; no regulator has made a finding of wrongdoing against the company in the sources we read.' },
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Test', 'Score', 'Evidence'], wide: [2], rows: [
      ['Promoter alignment', 'AMBER', 'PNB holds 28%; a passive financial owner, no operating role'],
      ['Board and leadership continuity', 'AMBER', 'CEO vacancies in late 2021 (Q2FY22 call: Executive Director leading "in the interim") and Aug-Dec 2025; new CEO since Dec-2025'],
      ['Capital-raising conduct', 'AMBER', '2021 preferential issue to Carlyle at a price challenged before SEBI/SAT; abandoned. 2023 rights issue open to all shareholders'],
      ['Disclosure', 'GREEN', 'Detailed quarterly presentations: stage-wise ECL, vintage delinquency, recoveries, segment yields'],
      ['Accounting', 'AMBER', 'Clean audits in the sources read; profit flattered by recoveries and Stage 1 provision release (disclosed)'],
      ['Overall', 'AMBER', 'Matches the cover flag'],
    ], source: 'Company presentations and call transcripts (2021-2026); GAM Research' } },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Forecasts vs street', kicker: 'Forecasts', title: 'Our forecasts: profit flat in FY27E, then +12-13% a year; ROE stuck near 11.5-12%',
  blocks: [
    { exhibit: { type: 'table', title: 'GAM forecasts (₹ crore unless stated)', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Loan asset', '{{fin.aum.11|num}}', '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Net interest income', '{{fin.nii.11|num}}', '{{F.nii.0|num}}', '{{F.nii.1|num}}', '{{F.nii.2|num}}'],
      ['Pre-provision profit', '{{fin.ppop.11|num}}', '{{F.ppop.0|num}}', '{{F.ppop.1|num}}', '{{F.ppop.2|num}}'],
      ['Provisions', '{{fin.provisions.11|num}}', '{{F.provisions.0|num}}', '{{F.provisions.1|num}}', '{{F.provisions.2|num}}'],
      ['Net profit', '{{fin.pat.11|num}}', '{{F.pat.0|num}}', '{{F.pat.1|num}}', '{{F.pat.2|num}}'],
      ['EPS (₹)', '{{fin.eps.11|n2}}', '{{F.eps.0|n2}}', '{{F.eps.1|n2}}', '{{F.eps.2|n2}}'],
      ['Book value per share (₹)', '{{fin.bvps.11|n1}}', '{{F.bvps.0|n1}}', '{{F.bvps.1|n1}}', '{{F.bvps.2|n1}}'],
      ['ROA (%)', '{{fin.roa.11|pct}}', '{{F.roa.0|pct}}', '{{F.roa.1|pct}}', '{{F.roa.2|pct}}'],
      ['ROE (%)', '{{fin.roe.11|pct}}', '{{F.roe.0|pct}}', '{{F.roe.1|pct}}', '{{F.roe.2|pct}}'],
    ], source: 'Screener.in, company; GAM Research estimates' } },
    { p: `**Versus the street.** We could not obtain brokers' full forecast tables dated before 30-Sep-2026 (a data gap). Motilal Oswal's ₹${n0(mosl.tp)} target at 1.5x FY28E book implies FY28E book of ~₹${n0(mosl.tp / 1.5)} a share, against our ₹${n0(F.bvps[1])}: our book forecasts are close, so the gap to the street is the multiple, not the numbers. The results-day consensus (Business Today) was ${D.street.consensus.buy} Buys, ${D.street.consensus.hold} Holds, average target ₹${n0(D.street.consensus.avgTp)}.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view & critique', kicker: 'The street', title: `The street: ${D.street.consensus.buy} of ${D.street.consensus.buy + D.street.consensus.hold} brokers say Buy; targets ₹${n0(tpLo)}-${n0(tpHi)}`,
  blocks: [
    { p: `The street's case: growth back to 18-20%, a mix shift to Affordable and Emerging Markets that lifts yields, NIM bottoming at ~3.5%, AAA upgrades cutting funding costs, pristine asset quality and ROA of ~2.3-2.4% for a 12-13% ROE. On that view 1.5x FY28E book (Motilal Oswal) is fair: ₹${n0(mosl.tp)}, or ${n1(moslOnOurs)}x our FY28E book. Six targets standing on 30-Sep-2026 have a median of ₹${n0(tpMed)}.` },
    { bullets: D.critiques.map(c => c) },
    { callout: `**Where we differ:** not on growth or asset quality but on returns and the price of them. A 12-13% ROE against a ~13% cost of equity is worth about 1x book, and the street's 1.5x needs ROE nearer 15%, which PNBHF last earned in FY19 (17%, Screener, at ~9.5x borrowings to equity before the funding crisis). Our underwritten value of ~₹${n0(underwrite)} is ${Math.round((1 - underwrite / tpMed) * 100)}% below the street median.` },
  ],
};

module.exports = { ownership, governance, forecasts, street };
