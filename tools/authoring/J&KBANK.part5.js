// J&K Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./J&KBANK.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, tpMed, Q1, ciF, ppopF, ecl } = X;
const OW = D.ownership, AR = ST[0], GV = Object.fromEntries(C.governance.map(g => [g.topic, g]));

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Governments of the Union Territories of J&K and Ladakh hold ${OW.promoter}% as promoter (the split between the two is not in the Jun-2026 pattern; the bank was transferring shares to Ladakh after the 2019 reorganisation, AR FY22). The stake fell from 68.18% after the FY20 preferential issue to 59.40% with the Dec-2023 QIP. In Jun-2026 foreign portfolio investors held ${OW.fii}% (${OW.prior.fii}% a year earlier), mutual funds ${OW.mf}% (${OW.prior.mf}%), other financial institutions ${OW.fi}%, individuals ${OW.individuals}% (${OW.prior.individuals}%), corporates ${OW.corporates}% and NRIs ${OW.nri}%. The RBI allowed Kotak Mahindra Bank (with its group) to acquire up to 9.99% (letter of 6-May-2026, disclosed by the bank); no holding by it appears in the Jun-2026 pattern.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category (%)', head: ['Category', 'Jun-2025', 'Jun-2026'], rows: [['Promoter (UT Governments of J&K and Ladakh)', n1(OW.prior.promoter), n1(OW.promoter)], ['Foreign portfolio investors', n1(OW.prior.fii), n1(OW.fii)], ['Mutual funds', n1(OW.prior.mf), n1(OW.mf)], ['Other financial institutions', n1(OW.prior.fi), n1(OW.fi)], ['Individuals', n1(OW.prior.individuals), n1(OW.individuals)], ['Corporates, NRIs and others', '–', n1(OW.corporates + OW.nri + OW.others)]], source: 'Earnings Update Jun-2026 p13; Earnings Update Jun-2025. Jun-2025 split for corporates and NRIs not captured.' } },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a government bank in private-sector form; steadier since the 2019 overhaul',
  blocks: [
    { p: `The bank is run by MD & CEO Amitava Chatterjee (in post for all of FY26; his predecessor Baldev Prakash, the first MD & CEO after the chairman and MD roles were split in Dec-2021, is listed as "Ex MD & CEO"), Executive Director Sudhir Gupta and CFO Ketan Kumar Joshi (from 17-Jul-2025). S. Krishnan has been part-time chairman since 13-Nov-2025. The UT government nominates directors. In 2019 the chairman was replaced and the board reconstituted (history section: "${GV['2019 board overhaul'].wording.slice(1, 92)}...", AR FY20 p17); the annual report gives no reason. The FY20 secretarial auditor recorded that the bank had "involuntarily become non-compliant" with board-composition rules while the board was rebuilt.` },
    { verdicts: [
      ['Owner', 'Moderate', 'UT Governments of J&K and Ladakh 59.4%; government nominees on the board; the bank convenes the UTLBC.', 'Support in stress (₹1,000 cr of capital in FY20-FY22); policy lending and appointments can follow government priorities.'],
      ['Regulatory history', 'Weak', 'Board overhaul in 2019 with an RBI-appointed director (3-Jul-2019); RBI fine of ₹1 cr in FY22 (lending to NBFCs) and ₹1.34 cr "on non-compliance with regulatory guidelines" in FY26.', 'Past, and the board is now settled, but fines continue.'],
      ['Audit', 'Moderate', 'Qualified opinion on ESPS 2023 funds (FY23); no qualification in FY24.', 'One-off; resolved in the next year\'s accounts.'],
      ['Management', 'Moderate', 'New MD & CEO from FY26, new CFO Jul-2025; guidance (credit 12%) differs from the MD\'s own view (18-20%).', 'Credible on asset quality; mixed messages on growth.'],
      ['Minority treatment', 'Moderate', 'Preferential issues to the government (FY20, FY21-22) and employee share plans priced well below book.', 'Dilutive for minorities at the time; no issue since Dec-2023.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'AR FY20 p17-18; AR FY22 p37; AR FY23 p48; IAR FY26 (board, KMP, secretarial audit); Q1FY27 call' },
    { callout: '**Our view: AMBER.** Since the 2019 overhaul the bank has a full board, split chairman and CEO roles, clean audits after FY23 and five years of rising profit. But government control means government priorities, the regulator has fined the bank twice in five years, and past share issues to the government and employees were well below book.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit flat in FY27E, ~10% a year after; ROE ~13%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Company, Screener.in; GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; bank-style cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%. FY28E book is after the ~₹${n0(ecl)} cr ECL transition charge.` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', `Anand Rathi (${AR.date.split('-').reverse().join('-')})`, 'Comment'], wide: [3], rows: [
      ['FY27E NII (₹ cr)', '{{F.nii.0|num}}', n0(AR.estimates.fy27.nii), 'Close'],
      ['FY27E provisions (₹ cr)', '{{F.provisions.0|num}}', n0(AR.estimates.fy27.provisions), 'Similar normalisation'],
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(AR.estimates.fy27.pat), 'We have lower other income and higher opex'],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(AR.estimates.fy28.pat), 'Our margin is lower'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(AR.estimates.fy28.eps), ''],
      ['FY28E book per share (₹)', '{{F.bvps.1|n1}}', n1(AR.estimates.fy28.bv), 'Ours is after the ECL charge; the broker\'s table does not show one'],
    ], source: 'Anand Rathi, Q1FY27 result update (29-Jul-2026). No dated consensus; aggregator targets of other brokers not verified (gap).' } },
    { callout: `**Where we differ:** our FY28E profit is ~${n0((1 - F.pat[1] / AR.estimates.fy28.pat) * 100)}% below Anand Rathi's, and our FY28E book ~${n0((1 - F.bvps[1] / AR.estimates.fy28.bv) * 100)}% lower, mostly the ECL charge. The bigger gap is the multiple: 1.1x book against our 0.60x.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one dated broker, Anand Rathi, Buy at ₹${n0(tpMed)} (1.1x FY28E book)`,
  blocks: [
    { p: `Anand Rathi raised its target from ₹198 (1.0x FY28E P/BV, 6-May-2026) to ₹${n0(AR.tp)} (1.1x FY28E book of ₹${n1(AR.estimates.fy28.bv)}) after Q1FY27, reading core NIM as flat once a ₹105 cr one-off is excluded, credit growth in line with the system, ROA above 1.2% and ROE ~14%, improving asset quality and an ECL impact below the guided range. Its target is ${pc((AR.tp / price - 1) * 100)} vs the 30-Sep close of ₹${n1(price)}. We found no other dated broker note with a method in 2026; targets of other brokers shown on aggregator sites without dates are not used.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Source', 'Our view'], wide: [0, 2], rows: [
      ...D.critiques.map((c, i) => [c.t, c.src, ['Agree: our NII ÷ advances keeps falling and ROE stays ~13%.', 'Agree: we take credit cost to 0.30-0.45% and charge ECL to book.', 'Agree; it argues for a discount, which the PSU-set multiple already carries.'][i]]),
      ['J&K Bank deserves 1.1x book on ~14% ROE', 'Anand Rathi', `With Ke at 13.7% and g 8%, 14% ROE justifies ~1.05x; at our ~13% it is ${n2(X.mv('jpb').mult)}x. The stock\'s own history (median ${n2(X.PB21.med)}x since 2021) says the market has rarely paid that.`],
    ], source: 'Anand Rathi (29-Jul-2026); Q1FY27 call; IAR FY26; GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
