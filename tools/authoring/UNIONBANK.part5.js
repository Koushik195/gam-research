// Union Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./UNIONBANK.ctx');
const { C, D, F, n0, n1, ST, tpMed, tpLo, tpHi, ISSUES } = X;
const OW = D.ownership, GVT = C.government, SE = D.street.streetEstimates;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India owns ${GVT.stakeJun26}% (${n1(GVT.sharesCr)} cr shares) of Union Bank. Domestic institutions held ${OW.dii}%, foreign investors ${OW.fii}% and individuals and others ${OW.public}% in Jun-2026 (Q1FY27 presentation; Screener classifies some holders differently but shows the same 74.76% promoter stake). **Minimum public shareholding:** the 25% public float is already met. The Government's stake fell from 89.07% after the Apr-2020 merger to 83.49% after the May-2021 QIP and to 74.76% after the Feb-2024 QIP (our arithmetic from the allotment filings), so no MPS deadline binds Union at 30-Sep-2026. Any further Government sale (an offer for sale) would be a supply overhang, but none had been announced by 30-Sep-2026.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Who bought the two FY24 QIPs (holders of 5% or more of each issue)', head: ['Issue', 'Allottees with ≥5% of the issue', 'Source'], wide: [1], rows: OW.qipAllottees.map(q => [q.issue, q.holders, q.src]), source: 'BSE allotment filings, 25-Aug-2023 and 26-Feb-2024' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: Government-controlled; the board and the CEO are appointed in Delhi',
  blocks: [
    { p: 'Asheesh Pandey is MD & CEO; he was earlier an Executive Director at Bank of Maharashtra and a Chief General Manager at Union Bank (Aug-2026 roadshow; the date he took charge is a gap in our sources). The three Executive Directors, the Government nominee (an Additional Secretary in the Department of Financial Services) and the RBI nominee are all appointed by the Government under the bank nationalisation law, not by shareholders. In Jun-2025 the Government "has cancelled the appointment of Pankaj Dwivedi as Executive Director of Union Bank of India" (Free Press Journal, 26-Jun-2025); the article gives no reason. On the Q1FY27 call management said write-offs are used "to maintain the gross NPA and to have the proper tax planning". We did not verify RBI penalties for FY25-FY27 (gap).' },
    { verdicts: [
      ['Ownership structure', 'Weak', `Government ${GVT.stakeJun26}%; minority holders cannot change the board.`, 'Policy goals (farm credit, PSU lending, dividends to the budget) can override shareholder returns.'],
      ['Management', 'Moderate', 'Delivered GNPA 2.65%, CET1 16.4% and ROE 17% (Q1FY27) after the merger; CEO and EDs rotate across PSU banks.', 'Continuity depends on Government appointments.'],
      ['Board', 'Weak', 'Government and RBI nominees plus elected shareholder directors; an ED appointment was cancelled in Jun-2025.', 'Board independence is limited by design.'],
      ['Disclosure', 'Moderate', 'Quarterly decks with sector NPAs, recoveries, SMA, capital; no consolidated NIM or ROE.', 'Adequate for a PSU bank.'],
      ['Accounting', 'Moderate', 'Write-offs used to manage GNPA and tax; recoveries and tax-refund interest swell other income.', 'Reported GNPA understates gross stress; profit has one-offs.'],
      ['Capital allocation', 'Moderate', `Three QIPs in FY22-FY24 (₹${n0(ISSUES.reduce((s, x) => s + x.proceeds, 0))} cr, +19% shares; two below book), payout ~20%.`, 'Dilution has stopped; CET1 is now ample.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Aug-2026 roadshow; Q1FY27 call and presentation; Free Press Journal (26-Jun-2025); BSE filings; GAM Research' },
    { callout: '**Our view (AMBER):** nothing we read suggests wrongdoing, but Union is run for more than one owner. The Government sets the board, can cancel appointments and has used PSU banks for policy lending; that is why PSU banks trade at a discount to private banks at the same ROE, and why we value Union against PSU peers.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit down ~7% in FY27E as recoveries fade and ECL starts, then +12-17%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Provisions (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Attributable profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in; GAM estimates. Credit cost FY27-28E includes ~₹6,000 cr of ECL top-up.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM (consolidated)', 'Street', 'Source'], wide: [3], rows: [
      ['FY27E profit (₹ cr)', '{{F.patAttrib.0|num}}', `${n0(SE.hsie.pat.FY27E)}-${n0(SE.pl.patSa.FY27E)}`, 'HSIE; PL standalone (both 16-Jul-2026)'],
      ['FY28E profit (₹ cr)', '{{F.patAttrib.1|num}}', `${n0(SE.hsie.pat.FY28E)}-${n0(SE.pl.patSa.FY28E)}`, 'HSIE; PL standalone'],
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', `${n0(SE.pl.nii.FY27E)}-${n0(SE.hsie.nii.FY27E)}`, 'PL; HSIE'],
      ['FY28E book / adjusted book per share (₹)', '{{F.bvps.1|n1}} (book)', `${SE.hsie.abvps.FY28E} (ABV)`, 'HSIE ABVPS'],
      ['FY27E ROE (%)', '{{F.roe.0|pct}}', `13.2-${SE.pl.roae.FY27E}`, 'HSIE ROAE 13.2%; PL ROAE 14.4%'],
    ], source: 'Broker notes as cited; no consensus standing on 30-Sep-2026 was available to us (gap).' } },
    { callout: '**Where we differ:** our profit is close to HSIE\'s and a little below PL\'s, because we charge more of the ECL top-up in FY27E and grow other income slower after FY26\'s recoveries. Our book is consolidated and includes the insurance and AMC associates, so it is above the brokers\' standalone adjusted book (ABV also deducts net NPA, ~₹6.6 a share).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: Accumulate and Add; targets ₹${n0(tpLo)}-${n0(tpHi)}, median ₹${n0(tpMed)}`,
  blocks: [
    { p: `We found two broker notes standing on 30-Sep-2026, both from 16-Jul-2026 after the Q1FY27 results. Prabhudas Lilladher kept Accumulate and cut its target to ₹190 (from ₹200 in Apr-2026) at 1.0x Mar-28E adjusted book, citing slow deposit growth and the ~₹6,000 cr ECL hit. HSIE has Add with ₹200; that is ~1.0x its FY28E adjusted book of ₹196.9 (our arithmetic; the summary we read does not state the method). Neither gives separate value to the life-insurance JV or the AMC. ${ST.length} notes is a thin street; the median (₹${n0(tpMed)}) is a reference point, not a consensus.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: [
      ['Deposit growth (3.5%) far below loan growth (12.5%); the credit-deposit ratio cannot rise much further', 'PL, HSIE', 'Agree: it caps growth at ~12% in our base.'],
      ['The ECL transition needs ~₹6,000 cr more', 'PL; management', 'We charge it through FY27-28E credit cost.'],
      ['Profit flattered by recoveries, treasury gains and tax-refund interest', 'PL (core PAT); GAM', 'Agree: core ROE is ~12-13%, not the reported 17%.'],
      ['Q1 beat on NIM and operating leverage', 'HSIE, PL', 'True, but one quarter; we keep NII ÷ advances near FY26.'],
    ], source: 'Broker notes, Apr-Jul 2026; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
