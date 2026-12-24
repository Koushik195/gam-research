// UCO Bank report, part 5: ownership (Jun-2026), management and governance, forecasts vs the street, street view.
const X = require('./UCOBANK.ctx');
const { D, F, n0, n1, n2, pc, price, tpMed, HS, Q1, ciF, ppopF, pat27exDta, govPct, govShares, shares, ofsValue, qipValue } = X;
const OW = D.ownership;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `The Government of India owned ${govPct}% of UCO Bank at Jun-2026 (${n1(govShares)} cr of ${n0(shares)} cr shares). Institutions held ${OW.institutions}% and individuals and others ${OW.nonInstitutions}%, so only ~${n0(shares - govShares)} cr shares (~₹${n0((shares - govShares) * price)} cr at the 30-Sep close) trade. The government's stake was 95.39% before the Mar-2025 QIP; most of its shares came from capital infusions at ₹12.76-16.89 a share up to May-2021 (FY22 annual report), below today's price.` },
    ...base.blocks,
    { exhibit: { type: 'table', title: 'Shareholding by category, Jun-2026 (%)', head: ['Category', '%', 'Shares (crore)'], rows: [
      ['Government of India', n2(govPct), n1(govShares)], ['Institutions (mutual funds, insurers, foreign investors, banks)', n2(OW.institutions), n1(shares * OW.institutions / 100)], ['Individuals and others', n2(OW.nonInstitutions), n1(shares * OW.nonInstitutions / 100)],
    ], source: 'Q1FY27 presentation p39; HDFC Securities (26-Jul-2026). Named holders above 1% other than the government not captured (gap).' } },
    { callout: `**So what:** the float is tiny, so the stock moves on small flows, and the coming sale of ~₹${n0(ofsValue)}-${n0(qipValue)} cr (Capital) is several times what the market now holds. The QIP of Mar-2025 is a guide: the stock fell below the ₹34.27 issue price within days (Business Standard, 1-Apr-2025) and has not closed a week there since.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: state-run, with an acting CEO and a missed public-float deadline',
  blocks: [
    { p: `MD & CEO Ashwani Kumar completed his term on 31-May-2026. On 19-Jun-2026 Executive Director Rajendra Kumar Saboo was given additional charge of the MD & CEO post, initially until 31-Aug-2026 or until a regular appointment; no regular appointment had been announced by ${X.ASOF_TXT} (PSU Connect, 24-Aug-2026). As at every PSU bank, the government appoints the CEO, executive directors and board nominees, and sets wage agreements; minority holders have no say in these. UCO came out of the RBI's Prompt Corrective Action framework during FY22 (FY22 annual report p24).` },
    { verdicts: [
      ['Owner', 'Moderate', `Government ${govPct}%; recapitalised the bank through the bad-loan years.`, 'No solvency risk; but the owner also decides pricing of the coming float sale.'],
      ['Leadership', 'Weak', 'Acting MD & CEO since 19-Jun-2026; regular appointment pending at 30-Sep-2026.', 'Strategy and the QIP may wait for a permanent CEO.'],
      ['Regulatory record', 'Moderate', 'Under PCA until FY22; no regulatory action found in our sources since.', 'Past, and the balance sheet has been repaired.'],
      ['Listing compliance', 'Weak', `Public float ${n2(100 - govPct)}% vs 25% required; the 1-Aug-2026 deadline passed with no sale or QIP.`, 'Non-compliance is the government\'s choice; it creates the supply overhang.'],
      ['Disclosure', 'Moderate-Strong', 'Quarterly segment NPAs, NPA movement, RWA, guidance tracked against actuals, call transcripts.', 'Missing: ECL need in rupees; consolidated quarterly figures.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (overall: AMBER)', source: 'PSU Connect (24-Aug-2026); Business Standard (31-Jul-2024, 29-Jul-2025); FY22 annual report; Q1FY27 presentation and call' },
    { callout: '**Our view: AMBER.** Nothing points to misconduct; the risks are those of a state-controlled bank with a thin float: leadership gaps, decisions taken for policy reasons, and minority holders who will be diluted or sold to on terms they do not set.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts vs the street', kicker: 'Forecasts', title: 'Our forecasts: profit grows ~19% a year to FY29E, but ROE stays ~11-12%',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (standalone)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Net advances (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Advances growth (%)', ref: 'fin.aumGrowth', fmt: 'pct' }, { name: 'Net interest income (₹ cr)', ref: 'fin.nii', fmt: 'num' },
      { name: 'NII ÷ average advances (%)', ref: 'fin.nim', fmt: 'pct' }, { name: 'Other income (₹ cr)', ref: 'fin.otherIncome', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' },
      { name: 'Credit cost (% avg advances)', ref: 'fin.creditCost', fmt: 'pct' }, { name: 'Tax rate (%)', ref: 'fin.taxRate', fmt: 'pct' }, { name: 'Net profit (₹ cr)', ref: 'fin.pat', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1' },
      { name: 'ROA on total assets (%)', ref: 'fin.roa', fmt: 'pct' }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: `Bank presentations, Screener.in (standalone); GAM estimates. Pre-provision profit (NII + other income − opex): ₹${n0(ppopF[0])} / ${n0(ppopF[1])} / ${n0(ppopF[2])} cr FY27-29E; cost-to-income ${n1(ciF[0])}% / ${n1(ciF[1])}% / ${n1(ciF[2])}%. FY27E profit before the one-time DTA charge ₹${n0(pat27exDta)} cr. Book value is capital + reserves ÷ shares (Valuation explains the difference from the bank's ₹${n2(Q1.bvpsReported)}).` } },
    { exhibit: { type: 'table', title: 'Our estimates vs the street (estimates standing on 30-Sep-2026)', head: ['Metric', 'GAM', 'HDFC Securities (26-Jul-2026)', 'Comment'], wide: [3], rows: [
      ['FY27E net profit (₹ cr)', '{{F.pat.0|num}}', n0(HS.pat27), 'Both after the ₹1,237 cr DTA charge; we assume less other income'],
      ['FY28E net profit (₹ cr)', '{{F.pat.1|num}}', n0(HS.pat28), 'HDFC Securities is 34% higher: faster growth and lower costs'],
      ['FY28E EPS (₹)', '{{F.eps.1|n2}}', n2(HS.eps28), ''],
      ['FY28E ROE (%)', '{{F.roe.1|pct}}', `${HS.roae28}%`, 'Ours is on book including revaluation reserves (higher equity)'],
      ['FY28E book per share (₹)', '{{F.bvps.1|n1}}', `${n1(HS.abv28)} (adjusted)`, 'Theirs is net of net NPAs and on the bank\'s narrower book'],
    ], source: 'HDFC Securities retail research, Pick of the Week (26-Jul-2026). No other dated broker forecasts found (gap).' } },
    { callout: `**Where we differ:** our FY28E profit is well below the only broker's (₹${n0(F.pat[1])} cr vs ₹${n0(HS.pat28)} cr): we assume recoveries from written-off loans fall back, the cost-to-income ratio stays ~52%, and loan growth slows to deposit growth. Our book is larger because we use capital + reserves; so the same price looks cheaper on our P/B than on the street's P/ABV.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one broker covers UCO, with a target of ₹${n0(tpMed)}`,
  blocks: [
    { p: `**Coverage is thin.** The only dated broker note with a target that we found published on or before ${X.ASOF_TXT} is HDFC Securities' retail-research "Pick of the Week" of 26-Jul-2026: Buy, target ₹${HS.tp} (${HS.multiple} FY28E adjusted book of ₹${HS.abv28}), bull case ₹${HS.bull}, with the price then ₹${n2(HS.priceAtCall)}. Its case: the bank is past the "pain phase", net NPAs are below 1%, RAM loans are ~65% of the book, retail deposits are stable and NIM is above 3%; it flags the float dilution. We found no current note from the large institutional brokers; aggregator tables showing other targets could not be traced to dated notes and are not used. With one target, the "street median" is simply ₹${HS.tp}, ${pc((HS.tp / price - 1) * 100)} vs the 30-Sep close of ₹${n2(price)}.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Our view'], wide: [0, 1], rows: D.critiques.map((a, i) => [a, [
      'Agree: we forecast other income down 17% in FY28E.',
      'Agree: we slow loan growth to 16% / 14% / 13% and raise funding costs.',
      'Agree: ROE stays below our 13.4% cost of equity to FY29E; this is why our multiple is ~1x book, not more.',
      'Agree: it is the main risk to the share price; we show the QIP dilution and an overhang sensitivity in Valuation.',
    ][i]]), source: 'GAM Research; HDFC Securities (26-Jul-2026); Q1FY27 call' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
