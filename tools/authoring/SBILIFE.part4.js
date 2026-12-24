// SBI Life report, part B-4: competitive advantage and earnings quality.
const X = require('./SBILIFE.ctx');
const { C, n0, K, Q1 } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real, wide moat in distribution and cost, rented from its parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Distribution', `SBI and regional rural banks (47-60% of APE), ${n0(C.distribution.agents)} agents, 81 corporate agents; private-market leader in individual rated premium (22.9% FY26)`, 'Strong'],
      ['Cost', 'Total cost ratio 8.9% (FY24), 9.7% (FY25), 10.6% (FY26); 12.0% in Q1FY27 with one-offs', 'Strong'],
      ['Scale and brand', `₹${n0(Q1.aum)} cr AUM; claim settlement ratio 99.44% (FY26, company); the SBI name in every district`, 'Strong'],
      ['Product and pricing', `VNB margin ${K.at(-1).vnbMargin}% (FY26), down from 30.1% (FY23); mix shifting to protection and non-par`, 'Average'],
      ['Returns', `Operating RoEV 19.7-22.9% in FY22-FY26`, 'Strong'],
      ['**Verdict**', '**Wide moat**, but it is the parent\'s branch network; its durability depends on SBI and on the regulator\'s view of bank-led selling', '**Wide, borrowed**'],
    ], source: 'SBI Life releases and investor presentations FY24-Q1FY27; broker notes (Motilal Oswal, PL, ICICI Direct, Jul-2026)' } },
    { callout: '**Honest verdict:** no rival can buy SBI\'s branches, and SBI Life converts them into new business at a total cost ratio of about 10-11% of premium. That advantage is contractual and parental, not intellectual property: it lasts as long as SBI keeps SBI Life as its insurer and the regulator lets banks steer customers to one company.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, but value rests on an actuarial model and reported profit lags it',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Reported profit', `₹${n0(C.fy26.pat)} cr in FY26 against ₹${n0(C.fy26.vnb)} cr of VNB and ₹${n0(C.evWalkFY26.evop)} cr of EV operating profit. New-business strain makes accounting profit a poor guide to value.`, 'Watch'],
      ['Embedded value', 'Indian EV under the actuaries\' APS 10, reviewed by Willis Towers Watson; a model on the company\'s own assumptions, not audited like accounts. A 25% tax rate would cut VNB by 9.6% (company).', 'AMBER'],
      ['Basis change', 'EV moved to an effective-tax-rate basis in FY22; history restated (Mar-21 EV +9%). We use the restated series.', 'Watch'],
      ['Investment income on Screener', 'Revenue swings with mark-to-market gains on policyholders\' funds (Q4FY26 revenue ₹4,071 cr); this is not shareholders\' profit.', 'Watch'],
      ['Margin quality', `Q1FY27 margin ${Q1.vnbMargin}% included +0.9 points from economic assumptions and −1.1 from GST.`, 'Watch'],
      ['Persistency', `13-month ${Q1.persist13}% (steady); 61-month fell to ${Q1.persist61}% from ${Q1.persist61Prev}% (Covid-era cohort, per management)`, 'Watch'],
    ], source: 'SBI Life Q1FY27 release and presentation (24-Jul-2026); FY22 call (5-May-2022); Screener.in' } },
    { callout: '**Overall: AMBER, for the EV model only.** We found nothing wrong in the results filings we read (we did not read the FY26 auditors\' report: a data gap); the main judgement is the actuarial one in EV, common to every insurer.' },
  ],
};
module.exports = { moat, quality };
