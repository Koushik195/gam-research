// REC Ltd report, part 5: ownership, management and governance, forecasts vs the street, the street view.
const X = require('./RECLTD.ctx');
const { C, D, F, n0, n1, n2, pc, price, ST, mosl, emkay, Q1 } = X;
const OW = D.ownership, GV = C.governance, SH = Q1.shareholding;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `At Jun-2026 PFC held ${SH.PFC}% (1,38,59,93,662 shares), foreign portfolio investors ${SH.FIIs}%, mutual funds, AIFs and pension funds ${SH.mutualFundsEtc}%, banks, financial institutions and insurers ${SH.banksInsurance}%, and ${(OW.shareholders / 1e5).toFixed(1)} lakh retail and other holders ${SH.public}%. The government holds REC only through PFC (plus 0.06% directly via government entities). Foreign holdings fell from 21.7% (Dec-2024) to 15.8% as the PSU-financier trade unwound; domestic institutions rose from 13.9% to 17.0% and the number of shareholders from 10.4 lakh to 11.8 lakh.` },
    ...base.blocks,
    { callout: '**So what:** the float is large and liquid (~47% held outside PFC), but the decisive holder is the government. The merger will swap every non-PFC REC share into PFC; REC\'s minority holders will then sit beside a government holding of ~42% or more, depending on how the government keeps control.' },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: ministry-appointed leaders, a board short of independents, and decisions taken in Delhi',
  blocks: [
    { p: `REC is run by ${GV.cmd}. ${GV.df} took charge under the Ministry of Power's order of 2-Apr-2026 after his predecessor Harsh Baweja retired on 31-Jan-2026; ${GV.dp}. The board has a government nominee and a PFC nominee (${GV.nominees}) and independent directors appointed by the ministry (${GV.independents}). The joint statutory auditors (${GV.auditors}) gave unmodified opinions on FY26. Company secretary: ${GV.cs}; chief vigilance officer: ${GV.cvo}.` },
    { verdicts: [
      ['Promoter and group', 'Strong, with strings', 'PFC 52.63%; the government controls both companies and sets their dividends, schemes and now the merger.', 'Underpins AAA funding; minorities have little say on strategy.'],
      ['Management continuity', 'Weak', 'CMD from Apr-2025 (previously PFC\'s CMD held additional charge); Director (Projects) and Director (Finance) both changed in FY26, with the CMD holding additional charge for months.', 'Leadership is rotated by the ministry; long-term plans depend on policy, not on people.'],
      ['Board independence', 'Weak', GV.boardGap, 'A recurring problem at CPSEs; fines are small, but it means fewer independent checks.'],
      ['Related-party dealings', 'Moderate', 'Loans to state and central government entities are the business; transactions with PFC (shared schemes, nominee director) are disclosed.', 'Ordinary for the group; no sign of value transfer.'],
      ['Minority alignment', 'Moderate', '30% payout (the DIPAM floor); swap ratio set by boards controlled by the same owner, with independent valuers and fairness opinions.', 'The merger is the real test; shareholder votes still to come.'],
      ['Disclosure', 'Strong', 'Quarterly decks with segment, staging, borrowing and ratio detail; Stage 3 cases and write-offs named in the annual report.', 'Better than most lenders of its size.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'Annual Report FY2025-26 (corporate governance report, Board\'s report); company announcements' },
    { callout: '**Our view:** governance is typical of a well-run CPSE: transparent numbers, a conservative balance sheet, but no real independence from the owner. Shareholders should expect decisions (pricing for states, dividend, merger terms) to serve policy first. We reflect that in a 1.1 beta and in not paying for the merger.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: EPS flat at ~₹62-63 to FY28E, ₹67 in FY29E; close to the street',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts', x: 'fin.labels', from: 'FY23', to: 'FY29E', rowsRef: [
      { name: 'Loan book (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Loan growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NIM on average loans (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Pre-provision profit (₹ cr)', ref: 'fin.ppop', fmt: 'num' },
      { name: 'Credit cost (% avg loans)', ref: 'fin.creditCost', fmt: 'n2' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'EPS growth (%)', ref: 'fin.epsGrowth', fmt: 'pct' }, { name: 'DPS (₹)', ref: 'fin.dps', fmt: 'n2' }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company, Screener.in (consolidated); GAM estimates. Payout 30%. No merger effects.' } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'Motilal Oswal (25-Jul)', 'Emkay (26-Jul)'], rows: [
      ['FY27E EPS (₹)', '{{F.eps.0|n2}}', n1(mosl.eps.FY27E), n1(emkay.eps.FY27E)],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n1(mosl.eps.FY28E), n1(emkay.eps.FY28E)],
      ['FY29E EPS (₹)', '{{F.eps.2|n2}}', '–', n1(emkay.eps.FY29E)],
      ['FY27E BVPS (₹)', '{{F.bvps.0|n1}}', n0(mosl.bvps.FY27E), n1(emkay.bvps.FY27E)],
      ['FY28E BVPS (₹)', '{{F.bvps.1|n1}}', n0(mosl.bvps.FY28E), n1(emkay.bvps.FY28E)],
      ['Loan growth FY27E / FY28E', '{{F.aumGrowth.0|pct}} / {{F.aumGrowth.1|pct}}', `${mosl.loanGrowth.FY27E}% / ${mosl.loanGrowth.FY28E}%`, `${emkay.loanGrowth.FY27E}% / ${emkay.loanGrowth.FY28E}%`],
      ['ROE FY27E / FY28E', '{{F.roe.0|pct}} / {{F.roe.1|pct}}', `${mosl.roe.FY27E}% / ${mosl.roe.FY28E}%`, `${emkay.roe.FY27E}% / ${emkay.roe.FY28E}%`],
      ['Credit cost FY27E / FY28E', '{{F.creditCost.0|n2}}% / {{F.creditCost.1|n2}}%', '−0.07% / 0.23%', '−0.02% / 0.25%'],
    ], source: 'Motilal Oswal (25-Jul-2026), Emkay (26-Jul-2026); no dated consensus available to us (gap).' } },
    { callout: `**Where we differ:** hardly at all on profit: our FY27-28E EPS sits between the two brokers and our book value within 1% of both. Where we differ is the multiple. Both brokers apply 1.1-1.2x FY28E book; we apply ${X.pbMult.toFixed(2)}x to a later book (Sep-28E), because REC's own history and the sector's de-rating say so. Our FY27E includes Q1's write-back and FX loss (they roughly cancel); we forecast no further write-backs and FX losses at the FY21-26 average from FY28E.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: Buy, ₹${Math.min(...ST.map(s => s.tp))}-${Math.max(...ST.map(s => s.tp))} on 1.1-1.2x FY28E book, set when the stock was ₹362`,
  blocks: [
    { p: `We found two broker notes with targets dated between July and September 2026, both Buy: Motilal Oswal ₹${mosl.tp} (1.1x FY28E book) and Emkay ₹${emkay.tp} (1.2x FY28E adjusted book, a Jun-27 target). Both were written at ₹362, before the stock fell 17% to ₹${n0(price)} in August-September (Morgan Stanley cut its REC and PFC growth estimates on 20-Aug-2026). A consensus of 13 analysts (S&P Global, read mid-2026) averaged ~₹438. We found no Q1FY27 notes from ICICI Securities, Nuvama, Jefferies, CLSA, Kotak or HDFC Securities (gap); 2025 targets of ₹540-650 from Elara, ICICI Securities and UBS predate the merger and the FY26 miss and are not used.` },
    { exhibit: { type: 'table', title: 'The bear arguments, and where we stand', head: ['Argument', 'Made by', 'Our view'], wide: [0, 2], rows: D.critiques.map((c, i) => [c, ['Motilal Oswal, Emkay, Morgan Stanley', 'Our own', 'Motilal Oswal (write-back)', 'Our own'][i], ['Largely agree: our 7-10% growth is below management\'s aim and close to the street.', 'Agree: it is why we use a 1.1 beta and a below-history multiple.', 'Agree: no write-backs forecast after Q1FY27.', 'Agree: we keep it out of the numbers and show the swap only as a cross-check.'][i]]), source: 'Broker notes (Jul-2026); GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
