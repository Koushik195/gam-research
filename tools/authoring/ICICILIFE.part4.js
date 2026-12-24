// ICICI Prudential Life report, part B-4: competitive advantage and earnings quality.
const X = require('./ICICILIFE.ctx');
const { C, n0, n1, K, Q1, F6, W } = X;
const sens = C.evSensitivity.rows, tax25 = sens.find(r => /Tax/.test(r[0])), eq10 = sens.find(r => /Equity/.test(r[0]));

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat built on distribution breadth and a bank parent',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'What we see', 'Strength'], wide: [1, 2], rows: [
      ['Distribution', `No channel above about 30% of APE (Q1FY27: bancassurance ${n1(Q1.channelMix.banca)}%, group ${n1(Q1.channelMix.group)}%, agency ${n1(Q1.channelMix.agency)}%, partnership ${n1(Q1.channelMix.partnership)}%, direct ${n1(Q1.channelMix.direct)}%); ICICI Bank plus "over 52 banks and 1,500 partnerships"`, 'Good'],
      ['Scale', `Sum-assured market share ${n1(Q1.sumAssuredShare)}% (Q1FY27); in-force sum assured ₹${n1(Q1.inForceSumAssuredLakhCr)} lakh crore; AUM ₹${n0(Q1.aum)} cr`, 'Good'],
      ['Product and pricing', `Unit-linked heavy (${n1(F6.apeMix.linked)}% of FY26 APE), so sales follow the equity market and margins are modest; margin ${n1(K.at(-1).vnbMargin)}% in FY26, ${n1(Q1.vnbMargin)}% in Q1FY27, against 32.0% in FY23`, 'Average'],
      ['Customer retention', `13-month persistency ${n1(Q1.persist13)}% (Q1FY27), down from 89.1% in FY25; 61-month ${n1(Q1.persist61)}%`, 'Weakening'],
      ['Returns', `Operating return on EV ${K.filter(k => k.opRoev != null).map(k => `${n1(k.opRoev)}%`).join(', ')} (FY22, FY24-FY26)`, 'Average'],
      ['**Verdict**', '**Narrow moat:** distribution breadth and the ICICI brand, in an industry where the regulator sets commissions and costs and products are easy to copy', '**Narrow**'],
    ], source: 'ICICI Pru Life results decks FY22-Q1FY27; Q1FY27 call transcript (filed 22-Jul-2026)' } },
    { callout: '**Honest verdict:** ICICI Pru does not depend on one bank: ICICI Bank\'s branches are part of one channel among five, which matters now that Prudential is leaving. But the edge does not show up in margins or returns: the FY26 margin (24.7%) is barely above FY21\'s 25.1%, operating RoEV has drifted down to 11.9%, and the stock has the lowest P/EV of the three listed private insurers.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: reported profit is the wrong measure; EV is a model output; the books are clean',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Reported profit', `₹${n0(F6.pat)} cr in FY26 against ₹${n0(F6.vnb)} cr of VNB and ₹${n0(W.evop)} cr of EV operating profit. New-business strain and policyholder reserving make accounting profit a poor guide to value.`, 'Watch'],
      ['Embedded value', `Indian Embedded Value under APS 10, reviewed by Milliman Advisors; a model built on the company\'s own assumptions, not audited like accounts. A 25% tax rate would cut EV by ${n1(-tax25[2])}%; a 10% fall in equities by ${n1(-eq10[2])}% (FY26 sensitivity).`, 'AMBER'],
      ['Assumption changes', `FY26 operating assumption changes ₹${n0(W.operatingAssumptions)} cr and a persistency variance of ₹${n0(W.persistencyVariance)} cr: experience ran behind assumptions.`, 'AMBER'],
      ['Margin quality', `The Q1FY27 margin rise is "largely being explained by the product mix" (CFO), not rates, and it came despite a third quarter without GST input-tax credit.`, 'GREEN'],
      ['Conflicting figures', 'Screener shows FY26 equity of ₹15,533 cr; the balance sheet we use (Elara, 16-Jul-2026) shows shareholders\' funds of ₹13,631 cr. We have not reconciled the two (fair-value change account and presentation are the likely cause) and use neither in the valuation.', 'Watch'],
      ['Auditor', 'Joint auditors Walker Chandiok & Co LLP and M. P. Chitale & Co; unmodified opinion for FY26, with the usual other-matter paragraph relying on the Appointed Actuary for policy liabilities. Chaturvedi & Co LLP proposed at the 26th AGM.', 'GREEN'],
    ], source: 'ICICI Pru Life FY26 deck pp. 17-18; FY26 annual report (independent auditors\' report; pp. 18, 55, 141); Q1FY27 call transcript; Screener.in' } },
    { callout: '**Overall: AMBER.** Nothing wrong found in the accounts, and no regulatory action against the company is on file. The value rests on an actuarial model whose persistency assumption has been running ahead of experience.' },
  ],
};
module.exports = { moat, quality };
