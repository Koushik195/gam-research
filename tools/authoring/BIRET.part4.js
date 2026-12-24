// Brookfield India REIT report, part B-4: earnings quality, ownership, governance.
const X = require('./BIRET.ctx');
const { C, A, n0, n1, n2 } = X;
const AU = C.audit, FE = C.fees, F6 = C.fy26, Q1 = C.q1fy27, UH = C.unitholding, E3 = C.ecoworld360;
const cr = v => n0(v / 10), L = A.sales.length - 1;

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit and cash backs the distribution, but profit is distorted by deferred tax and partners\' shares',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Check', 'What we found', 'Verdict'], wide: [1], rows: [
      ['Audit', `${AU.auditor}: ${AU.q1.toLowerCase()} (10-Aug-2026); FY26 accounts audited`, 'Clean'],
      ['Cash against profit', `Cash from operations ₹${n0(A.cfo[L])} cr in FY26 against operating profit ₹${n0(A.ebitda[L])} cr (${n0(A.cfo[L] / A.ebitda[L] * 100)}%); ${n0(A.cfo.reduce((s, v) => s + v, 0) / A.ebitda.reduce((s, v) => s + v, 0) * 100)}% over FY22-26`, 'Good'],
      ['Deferred tax', `FY26 tax ₹${cr(AU.taxFy26RsMn.current + AU.taxFy26RsMn.earlierYears + AU.taxFy26RsMn.deferred)} cr, of which deferred ₹${cr(AU.taxFy26RsMn.deferred)} cr (Q4 alone ₹${cr(AU.taxQ4fy26RsMn.deferred)} cr) and a ₹${cr(-AU.taxFy26RsMn.earlierYears)} cr credit for earlier years. Deferred tax is not paid in cash, so profit understates the cash for distribution`, 'Noise in profit'],
      ['MAT credits', 'SPVs pay minimum alternate tax (MAT) and carry credits; the tax bill passed by the Lok Sabha would let them use the credits. A write-off or write-back could swing profit by large amounts either way', 'Watch'],
      ['Partners\' share', `₹${n1(Q1.nci)} cr of Q1FY27 profit (${n0(Q1.nci / Q1.pat * 100)}%) belongs to GIC and 360 ONE; ₹${n1(F6.nci)} cr in FY26. We report profit after it`, 'Disclosed'],
      ['Other income', `₹${n1(Q1.otherIncome)} cr in Q1FY27 included ₹30.3 cr of mutual-fund gains on the QIP cash, which will not recur once the cash is spent`, 'One-off in Q1'],
      ['Distribution vs cash flow', `Q1FY27 distributed 100% of net distributable cash flow (NDCF) and drew ₹21.8 cr of surplus cash at the REIT and ₹14.4 cr in the SPVs (rule: at least 90%)`, 'Full payout'],
      ['Capital in the payout', `₹${n2(Q1.dpuMix.repayment)} of the ₹${n2(Q1.dpu)} DPU was repayment of SPV loans (a return of capital to unitholders)`, 'Common for REITs; disclosed'],
    ], source: 'Q1FY27 consolidated results (pages 1-2, notes 1, 9, 17, 19); Q1FY27 presentation page 20; Screener.in' } },
    { callout: '**Accounting flag: AMBER.** Nothing we found suggests the numbers are wrong. The flag is amber because accounting profit tells an investor little: in FY26 a ₹189 cr deferred-tax charge and the partners\' share took profit to ₹7.29 a unit while ₹21.40 was distributed. Read the NDCF statement, not the income statement.' },
  ],
};

const ownership = base => ({ ...base, blocks: [
  { exhibit: { type: 'table', title: 'Unitholders after the April-2026 QIP', head: ['Holder', 'Share of units', 'Comment'], wide: [2], rows: [
    ['Brookfield Corporation entities (sponsor group)', `${n1(UH.brookfieldCorp)}%`, 'Sponsor; owns the Manager'], ['Brookfield-managed funds', `${n1(UH.sponsorFunds)}%`, ''],
    { hl: true, cells: ['**Brookfield group**', `**${n1(UH.brookfieldGroup)}%**`, 'Diluted by the April-2026 QIP'] },
    ['Mutual funds, foreign portfolio investors, insurers, others', `${n1(100 - UH.brookfieldGroup)}%`, 'Split not read reliably from the presentation; the Jun-2026 filing was not reachable'],
  ], source: 'Q4FY26 presentation page 11 (post-QIP); BSE unitholding page refused our requests (gap)' } },
  { p: `The QIP of April 2026 issued ${n0(C.units.qipUnits / 1e5) / 100} crore units (${n1(C.units.qipUnits / C.units.jun26 * 100)}% of units now in issue) to institutions at ₹${C.units.qipPrice}, so institutional ownership rose. GIC owns 50% of G1, Downtown Powai (IT/Commercial) and the North Commercial Portfolio, and 360 ONE ${n1(E3.stakePct)}% of Ecoworld; these sit inside the SPVs, not among BIRET's unitholders. **What could change it:** 360 ONE may exit its Ecoworld stake in windows from 2028 to 2031, and BIRET may offer it new BIRET units, priced on an agreed NAV-linked formula (results note 15).` },
] });

const governance = {
  id: 'governance', nav: 'Governance', kicker: 'Management & governance', title: 'Governance: a respected sponsor with a conflict built in; fees and related-party deals need watching',
  blocks: [
    { exhibit: { type: 'table', title: 'Governance scorecard', head: ['Area', 'Evidence', 'Score'], wide: [1], rows: [
      ['Sponsor and manager', 'Brookfield (US$1 trillion+ under management) sponsors the REIT and owns its Manager, Brookprop Management Services; trustee Axis Trustee Services. The company calls it "India\'s only 100% institutionally managed pan-India office REIT"', 'Green'],
      ['Related-party acquisitions', 'Ecoworld (Dec-2025) was bought from the Brookfield sponsor group; Waterstones and Bluegrass, also sponsor assets, are shown as the pipeline. Deals come with independent valuations and need unitholder approval (the BKC purchase is subject to it). No allegation found', 'Amber'],
      ['Fees to related parties', `Property management fees ₹${cr(FE.propertyMgmtFy26RsMn)} cr in FY26 (₹${cr(FE.propertyMgmtQ1RsMn)} cr in Q1FY27), paid partly to a Brookfield affiliate; investment management fee to the Manager ₹${cr(FE.investmentMgmtFy26RsMn)} cr. Together about ${n0((FE.propertyMgmtFy26RsMn + FE.investmentMgmtFy26RsMn) / 10 / F6.revenue * 100)}% of FY26 revenue`, 'Amber'],
      ['Unit issuance', 'Units rose from 74.9 cr (Mar-26) to 83.0 cr after a QIP at ₹323, 2.1% below the floor price and 17% below the then NAV (₹387). Earlier deals were also part-funded with units', 'Amber'],
      ['Management change', 'Shashank Jain became CEO of the Manager before the Q1FY27 results, after Alok Aggarwal; the head of finance also changed. Strategy described as unchanged', 'Watch'],
      ['Balance sheet discipline', 'LTV 25.9%, AAA ratings, little debt due before FY31; management targets up to about 35% for acquisitions', 'Green'],
      ['Disclosure', 'Quarterly NDCF statements, asset-level data, call transcripts published; unitholder questions on DPU answered in calls', 'Green'],
    ], source: 'Q1FY27 presentation pages 3, 9-11, 21; Q1FY27 results notes 2, 15, 16; Q4FY26 presentation pages 10-11, 36; calls of 12-May and 11-Aug-2026' } },
    { callout: '**Governance flag: AMBER.** Brookfield is a credible, institutional sponsor and the balance sheet is run conservatively. But the sponsor sells assets to the REIT it manages and is paid fees by it, and unitholders have twice seen DPU diluted by unit issues to fund those purchases. The checks (valuers, unitholder votes) exist; we would judge each deal by its yield against BIRET\'s cost of capital.' },
  ],
};

module.exports = { quality, ownership, governance };
