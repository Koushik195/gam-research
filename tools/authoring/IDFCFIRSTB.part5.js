// IDFC First Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./IDFCFIRSTB.ctx');
const { C, D, F, fin, n0, n1, n2, pc, price, ST, EST, tpHi, tpLo, tpMed, Q1 } = X;
const OW = D.ownership, FR = C.fraud, CR = C.capitalRaise2025;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `IDFC First has had no promoter since IDFC Ltd merged into it on 1-Oct-2024. At Jun-2026 foreign investors held ${OW.fii}%, domestic institutions ${OW.dii}%, the Government of India ${OW.government}% (the President of India, inherited from IDFC Ltd's register) and retail and others ${OW.public}%, across ~28 lakh shareholders. The largest single holders are Warburg Pincus (Currant Sea Investments, ~9.4% from its CCPS conversion) and ADIA (Platinum Invictus, ~5.1%), both from the 2025 issue at ₹60 a share. Foreign ownership rose from ~24.6% (Sep-2025) to ~36.8% (Dec-2025) when their shares converted.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Largest named shareholders, 30-Jun-2026', head: ['Holder', '% of shares'], rows: OW.holders.map(([h, v]) => [h, `${v.toFixed(2)}%`]), source: OW.holdersNote } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a founder-CEO with a clear vision, a strong board, and a fraud that tested controls',
  blocks: [
    { p: 'V. Vaidyanathan built Capital First from a ₹780 cr NBFC and has run the merged bank since Dec-2018; his presentations are unusually detailed, and his long-term targets are explicit. The board has an independent chairman (Sanjeeb Chaudhuri) and 8 of 11 directors independent. Warburg Pincus has a non-executive director (Narendra Ostawal), even though shareholders voted down the resolution giving it a nominee seat in May-2025 (Business Standard, 19-May-2025). In Feb-2026 the bank disclosed a fraud in Haryana government accounts at a Chandigarh branch: as reported, the bank "detects Rs 590 crore fraud linked to Haryana govt accounts, suspends four officials" (Business Today, 22-Feb-2026), repaid ₹583 cr of principal and interest to the state within days, and Haryana\'s vigilance bureau arrested four people including an ex-branch manager (Business Today, 25-Feb-2026). The bank charged ₹646 cr to Q4FY26 opex.' },
    { verdicts: [
      ['Management quality', 'Strong', 'Founder-CEO since 2018; detailed disclosure; delivered the deposit transformation he promised (CASA 8.7% to 50.8%).', 'Key-person risk: the strategy and the investor story centre on one person.'],
      ['Board independence', 'Strong', '8 of 11 directors independent incl. the chairman; former RBI executive director on the board.', 'Good oversight on paper.'],
      ['Internal controls', 'Weak (tested)', `${FR.wording.slice(0, 210)}...`, 'A control failure in government-account handling; we have seen no regulator order or penalty in our sources by 30-Sep-2026.'],
      ['Capital allocation and dilution', 'Moderate', `₹7,500 cr CCPS at ₹60 (2025) to Warburg Pincus and ADIA, above book (~₹52) but below where the stock traded in 2023; shares in issue up ~39% since Mar-2022.`, 'Equity has funded growth that has not yet earned its cost of capital.'],
      ['Disclosure', 'Strong', 'Business-level cost-to-income, product-level NPA and SMA, NPA movement, normalised profit; one-offs flagged.', 'Better than most mid-size banks.'],
      ['Ownership structure', 'Moderate', 'No promoter; anchor holders Warburg (~9.4%), Government (7.7%), ADIA (~5.1%).', 'No controlling shareholder to backstop capital; also no promoter conflicts.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Q1FY27 deck p63-67; Business Standard (17-Apr-2025, 19-May-2025, 8-Oct-2025, 24-Feb-2026); Business Today (22-Feb-2026, 25-Feb-2026); Q4FY26 deck p47' },
    { callout: '**Governance flag: AMBER.** Board, disclosure and management are strong, but the Feb-2026 fraud shows a control gap in one of the bank\'s fastest-growing deposit channels (government business), and repeated equity issuance has diluted shareholders while returns stayed below the cost of equity. We would move to GREEN after a clean RBI inspection cycle and recoveries on the fraud.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit 2.5x FY26 by FY27E, ROE to ~12% by FY29E; slightly below the street on FY28',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Loans (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'Fee & other income (₹ cr)', ref: 'fin.feeIncome', fmt: 'num' }, { name: 'Cost-to-income (%)', ref: 'fin.costToIncome', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true }, { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2' },
      { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' }, { name: 'ROA (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Screener.in, company; GAM estimates FY27-29E' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Motilal Oswal (26-Jul-26)', 'ICICI Direct (28-Jul-26)'], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(EST.mosl.fy27Pat), n0(EST.idirect.fy27Pat)],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(EST.mosl.fy28Pat), n0(EST.idirect.fy28Pat)],
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', n0(EST.mosl.fy27Nii), n0(EST.idirect.fy27Nii)],
      ['FY28E NII (₹ cr)', '{{F.nii.1|num}}', n0(EST.mosl.fy28Nii), n0(EST.idirect.fy28Nii)],
      ['FY27E / FY28E EPS (₹)', '{{F.eps.0|n2}} / {{F.eps.1|n2}}', `${EST.mosl.fy27Eps} / ${EST.mosl.fy28Eps}`, '–'],
      ['FY28E book per share (₹)', '{{F.bvps.1|n1}}', `${EST.mosl.fy28Bv} (ABV ${EST.mosl.fy28Abv})`, `ABV ${EST.idirect.fy28Abv}`],
      ['FY28E ROA', '{{F.roa.1|pct}}', `${EST.mosl.fy28Roa}%`, `${EST.idirect.fy28Roa}%`],
    ], source: 'Motilal Oswal and ICICI Direct Q1FY27 result notes; GAM estimates' } },
    { callout: 'We are in line with the street on FY27 (₹3,900-4,350 cr) and ~10% below it on FY28: we assume cost growth stays near 13-14% and do not take credit cost below 1.5%, so our FY28E ROA is ~1.0% vs 1.0-1.1% for the street. The gap is small next to the gap in valuation methods (below).' },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: mostly Buy or Accumulate after Q1, targets ₹${n0(tpLo)}-${n0(tpHi)} (median ₹${n0(tpMed)}), on 1.4-1.55x FY28E book`,
  blocks: [
    { p: `After the Q1FY27 results, most brokers upgraded: CLSA to Accumulate (₹95 from ₹73), ICICI Securities to Buy (₹100 from ₹77), Axis Capital to Add (₹85 from ₹70), Nuvama to Buy (₹95). Motilal Oswal stayed Neutral (₹90, 1.4x Mar-28E adjusted book). Business Today's count of 16 post-Q1 updates had Investec highest (₹115) and Morgan Stanley lowest (₹75). The median of the ${ST.length} targets we have is ₹${n0(tpMed)}, ${pc((tpMed / price - 1) * 100)} above the ₹${n1(price)} close on 30-Sep-2026. We found no broker notes dated August or September 2026, so this is the post-Q1 position.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who', 'Our view'], wide: [0, 2], rows: D.critiques.map(([a, w]) => [a, w, {
      0: 'Agree: our FY29E ROE is {{F.roe.2|pct}}, still below a 13.7% cost of equity.',
      1: 'Agree: and another raise is likely as CET1 is used up.',
      2: 'A real control failure; the money was repaid and the charge is one-off, but the risk is in governance, not the P&L.',
      3: 'Agree: we strip the one-offs; our FY27E ROA is {{F.roa.0|pct}}.',
      4: 'Agree: it lowers NIM and credit cost together; we model both.',
    }[D.critiques.indexOf(D.critiques.find(c => c[0] === a))]]), source: 'Broker notes; press; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
