// IFCI report, part 4: ownership (Jun-2026), management and governance scorecard, forecasts, street view.
const X = require('./IFCI.ctx');
const { C, D, F, K26, QC, n0, n1, price, mcap } = X;
const OW = D.ownership, MG = C.management;

const ownership = base => ({
  ...base,
  blocks: [
    { p: `In Jun-2026 the President of India (the central government) held ${OW.rows['Promoter (President of India / GoI)']}%, other government bodies ${OW.rows['Government (other)']}%, foreign investors ${OW.rows.FIIs}%, domestic institutions ${OW.rows.DIIs}% and ${OW.shareholders.toLocaleString('en-IN')} public shareholders ${OW.rows.Public}%. ${OW.history} The share count has been 269.43 cr since the Feb-2025 allotment.` },
    ...base.blocks,
    { callout: `**So what:** with ~${(100 - OW.rows['Promoter (President of India / GoI)'] - OW.rows['Government (other)']).toFixed(0)}% of the shares in public hands and institutions almost absent, IFCI trades on retail sentiment and policy headlines: it ran from ~₹48 to ₹101 in the twelve months to 4-Sep-2026 on the NSE IPO and fell back to ₹${n1(price)} by 30-Sep (weekly closes). The government decides strategy, capital and the terms of any consolidation. Above 75% the public-float rule would bind, so further allotments are limited unless the government also sells.` },
  ],
});

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Management and governance: a ministry-run company with negative capital and auditors who were not shown everything',
  blocks: [
    { p: `${MG.md}; ${MG.dmd} (Deputy MD); CFO ${MG.cfo}; statutory auditor ${MG.auditor}, appointed under the Comptroller and Auditor General. As a government company, IFCI's directors, including its independent directors, are appointed by the administrative ministry; the board lacked the required number of independent directors in FY25 and FY26 (AR FY25, AR FY26).` },
    { verdicts: [
      ['Owner alignment', 'Weak', 'The government has recapitalised IFCI by issuing itself shares at market prices; strategy (consolidation, mandates) is set by DFS.', 'Minorities follow; they do not decide.'],
      ['Capital adequacy', 'Weak', 'CRAR −18.78% (Mar-26), −17.58% (Jun-26), against 15%; auditor\'s emphasis of matter.', 'The parent is insolvent on a regulatory basis.'],
      ['Audit and disclosure', 'Weak', 'Auditors were not given PLI scheme files or SDF case data on the nodal ministry\'s instruction ("not reviewed by us"); C&AG comments led to a reissued audit report; no earnings calls found.', 'Less visibility than a listed company should give.'],
      ['Board independence', 'Weak', 'Too few independent directors in FY25 and FY26 (appointment rests with the ministry).', 'Committees thin.'],
      ['Related parties', 'Moderate', 'Group entities (SHCIL, IIDL, IFCI Factors) transact with the parent; consolidation will need valuations and a swap ratio.', 'Watch the swap ratio.'],
      ['Litigation', 'Moderate', 'SHCIL: ₹24.41 cr securities case from FY2000-01 in the Supreme Court (emphasis of matter).', 'Small.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard (flag: RED)', source: 'AR FY25, AR FY26 (auditor\'s reports, C&AG comments, Board\'s report); Q1FY27 results notes 2, 7, 9' },
    { callout: '**Our view:** we see no evidence of wrongdoing; the issues are structural. A government-controlled NBFC with negative capital, a board short of independent directors and an owner that sets the terms of every capital raise and of the coming consolidation deserves a RED governance flag for a minority shareholder.' },
  ],
};

const forecasts = {
  id: 'forecasts', nav: 'Our forecasts', kicker: 'Forecasts', title: 'Our forecasts: owners\' profit ~₹240 cr a year, book ₹43-44 a share after the NSE re-mark',
  blocks: [
    { exhibit: { type: 'table', title: 'Key forecasts (consolidated)', x: 'fin.labels', from: 'FY24', to: 'FY29E', rowsRef: [
      { name: 'Earning assets (₹ cr)', ref: 'fin.aum', fmt: 'num' }, { name: 'Interest income (₹ cr)', ref: 'fin.interestIncome', fmt: 'num' }, { name: 'Fees, dividends, other (₹ cr)', ref: 'fin.feeIncome', fmt: 'num' },
      { name: 'Interest expense (₹ cr)', ref: 'fin.interest', fmt: 'num' }, { name: 'Operating expenses (₹ cr)', ref: 'fin.opex', fmt: 'num' }, { name: 'Impairment (₹ cr)', ref: 'fin.provisions', fmt: 'num' },
      { name: 'Profit before tax (₹ cr)', ref: 'fin.pbt', fmt: 'num' }, { name: 'Net profit incl. minorities (₹ cr)', ref: 'fin.pat', fmt: 'num' }, { name: 'Owners\' profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num', hl: true },
      { name: 'EPS (₹)', ref: 'fin.eps', fmt: 'n2', hl: true }, { name: 'Book value per share (₹)', ref: 'fin.bvps', fmt: 'n1', hl: true }, { name: 'ROE (%)', ref: 'fin.roe', fmt: 'pct' },
    ], source: 'Company, Screener.in; GAM estimates. FY27E book includes the owners\' ₹2,333 cr NSE re-mark (entered as a non-cash equity addition: the engine has no OCI line).' } },
    { p: `FY27E owners' profit of ₹{{F.patAttrib.0|num}} cr assumes no impairment charge (Q1 had a ₹${n1(-QC.impairment)} cr write-back), fees and dividends of ~₹1,440 cr (FY26 ₹1,617 cr included ₹240 cr of fair-value gains and ₹108 cr of product sales we do not repeat), opex of ~₹900 cr and a 20% tax rate; minorities take 52%. Q1FY27 owners' profit was ₹${n1(QC.patOwners)} cr; Q2 normally carries NSE's dividend (Q2FY26 consolidated profit was ₹317 cr on Screener). We do not forecast further NSE price moves, a consolidation, or a capital raise; each would change book materially.` },
  ],
};

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker coverage',
  blocks: [
    { p: `${D.street._method} The market's case, as press and retail commentary put it in Sep-2026, is the NSE listing and the group consolidation; IFCI rose 7.8% to ₹80.95 on the day NSE's IPO opened (Business Today, 17-Sep-2026) and had touched ₹101 two weeks earlier.` },
    { exhibit: { type: 'table', title: 'Two readings of the same company', head: ['', 'Bull reading (market, Sep-2026)', 'Our reading'], wide: [1, 2], rows: [
      ['NSE stake', 'Hidden value about to be unlocked', `Unlocked on 24-Sep: in book at market from Q2FY27 (~₹${n1(X.lookNse / X.shares)} a share look-through)`],
      ['SHCIL', 'Crown jewel worth more than book', `Agreed: the price implies ~₹${n0(X.impliedShcilPremium)} cr above SHCIL\'s book for IFCI\'s 52.86%`],
      ['Consolidation', 'Value moves onto IFCI\'s books', 'Moves assets, not value; SHCIL\'s other holders get IFCI shares at a swap ratio set by valuers'],
      ['The lender', 'Irrelevant', 'A cost: ~₹410 cr of interest a year, negative capital, possible further write-downs'],
      ['Capital', 'Government will support', `Support has come as dilution: ₹1,000 cr of new shares since Apr-2024`],
    ], source: 'Business Today (17-Sep-2026); GAM Research' } },
    { exhibit: { type: 'table', title: 'Critiques', head: ['Point'], rows: D.critiques.map(c => [c]), source: 'GAM Research' } },
  ],
};

module.exports = { ownership, governance, forecasts, street };
