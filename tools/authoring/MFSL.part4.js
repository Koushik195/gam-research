// Max Financial Services report, part B-4: competitive advantage and earnings quality.
const X = require('./MFSL.ctx');
const { C, n0 } = X;
const F6 = C.fy26;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: Axis Max Life has a real but narrow edge; MFSL itself has none',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Axis Max Life (the asset)', 'MFSL itself'], wide: [1, 2], rows: [
      ['Distribution', 'Strong but concentrated: Axis Bank\'s branches (65-70% of the bank\'s life sales, per brokers) plus its own agency and online; non-Axis bank partners grew 21% in Q1FY27', 'None'],
      ['Scale', 'About 10% of the private market (individual new business, Q1FY27); smaller than HDFC Life, SBI Life and ICICI Pru', 'Not relevant'],
      ['Product and pricing', 'Balanced mix (savings, unit-linked, protection 25%, annuity); VNB margin 23-27% in FY24-Q1FY27, down from 31% in FY23', 'None'],
      ['Returns', 'Operating return on EV 18-22% in FY22-FY26', 'Owns the insurer; adds a holding cost and a discount'],
      ['**Verdict**', '**Narrow moat:** a bank partner that is also an owner, and good execution, in an industry where regulation sets commissions and costs', '**No moat.** MFSL is a wrapper around 80% of the insurer'],
    ], source: 'MFSL investor presentations; Q1FY27 call transcript; broker notes (Motilal Oswal, PL Capital, Emkay, Aug-2026)' } },
    { callout: '**Honest verdict:** the advantage is the Axis Bank relationship, and it cuts both ways. Axis owns nearly a fifth of the insurer, wants more, and could renegotiate the terms on which its branches sell Axis Max Life policies.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: reported profit is the wrong measure; EV is a model output; a SEBI notice is pending',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Reported profit', `₹${n0(F6.patOwners)} cr attributable in FY26 against ₹2,647 cr of VNB. New-business strain and policyholder reserving make accounting profit a poor guide to value.`, 'Watch'],
      ['Embedded value', 'Market-consistent EV, a model built on the company\'s own assumptions (risk-free curve, persistency, mortality, costs); not audited like accounts. A 25% tax rate on the insurer would cut EV by 10.5% (company sensitivity, Mar-26).', 'AMBER'],
      ['Margin quality', 'About 70% of the Q1FY27 margin gain came from the yield curve, which management says may reverse in Q2.', 'AMBER'],
      ['Conflicting figures', 'The Q1FY27 call transcript gives profit of ₹180 cr and premium of ₹10,610 cr; the investor release ₹118 cr and ₹7,607 cr. We use the release.', 'Watch'],
      ['SEBI show-cause notice', 'SEBI\'s notice (FY25) to MFSL, Axis Max Life and certain former and present directors and officers alleges non-compliance with securities rules in FY11 and FY22 over transactions in Axis Max Life shares. MFSL has replied, been heard and filed written submissions; it says it complied and has made no provision. The auditors draw attention to it.', 'AMBER'],
      ['Auditor', 'S.R. Batliboi & Co. LLP, also joint auditor of Axis Max Life; emphasis of matter on the SEBI notice.', 'GREEN'],
    ], source: 'MFSL FY26 annual report (standalone note 50, pp. 193 and 249-250; published 27-Jul-2026); Q1FY27 investor release and call transcript' } },
    { callout: '**Overall: AMBER.** Nothing wrong found in the accounts, but the value rests on an actuarial model, part of the latest margin gain is rates, and a SEBI matter about past dealings in the insurer\'s shares is unresolved.' },
  ],
};
module.exports = { moat, quality };
