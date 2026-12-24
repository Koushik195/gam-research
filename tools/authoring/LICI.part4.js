// LIC report, part B-4: competitive advantage and earnings quality.
const X = require('./LICI.ctx');
const { C, n0, n1, K, Q1, F6, W } = X;
const sens = C.evSensitivity.rows, tax25 = sens.find(r => /Tax/.test(r[0])), eq10 = sens.find(r => /Equity/.test(r[0]));

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a wide moat in scale and trust, a narrow one in margins',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'What we see', 'Strength'], wide: [1, 2], rows: [
      ['Scale and brand', `${Q1.fypiShare}% of industry first-year premium in Q1FY27 (individual ${Q1.indShare}%, group ${Q1.groupShare}%); ${n1(F6.fypiShare)}% in FY26 (${n1(F6.fypiSharePrev)}% in FY25); a state-owned brand`, 'Strong'],
      ['Distribution', `${F6.agentShare}% of the industry\'s agents; bancassurance and alternate channels small and shrinking (−36% in policies in FY26)`, 'Strong but narrow'],
      ['Group business', `Group APE ₹${n0(F6.apeSplit.group)} cr in FY26 (+27%), ${Q1.groupShare}% share in Q1FY27: employers\' gratuity and superannuation funds`, 'Strong'],
      ['Product and pricing', `Mostly participating (${n1(100 - F6.nonParShareInd)}% of individual APE in FY26), so VNB margin ${F6.vnbMargin}% against 26.7% at ICICI Pru Life (Q1FY27); rising on non-par`, 'Improving'],
      ['Customer retention', `13-month persistency ${Q1.persist13}% (premium basis), 61-month ${Q1.persist61}% (Q1FY27); by number of policies only ${n1(66.45)}% at 13 months`, 'Average'],
      ['Returns', `Operating return on EV ${K.filter(k => k.opRoev != null).map(k => `${n1(k.opRoev)}%`).join(', ')} (FY24-FY26)`, 'Below peers'],
      ['**Verdict**', '**Wide moat in reach and trust**, but it has earned shareholders thin returns: market share has slipped slowly while margins rise from a low base', '**Wide (reach), narrow (returns)**'],
    ], source: 'LIC FY26 deck pp. 10, 12, 20-25; Q1FY27 press release (6-Aug-2026)' } },
    { callout: `**Honest verdict:** no private insurer can match LIC\'s reach, and group business gives it a near-default position with employers. But the moat protects volume, not margin: its share of first-year premium slipped from ${n1(F6.fypiSharePrev)}% to ${n1(F6.fypiShare)}% in FY26, and its returns on EV are the lowest in the listed set.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: reported profit rests on a 2022 policy change; EV swings with markets',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Reported profit', `₹${n0(F6.pat)} cr in FY26 against ₹${n0(F6.vnb)} cr of VNB and ₹${n0(W.evop)} cr of EV operating profit. The jump since FY23 follows the September-2022 change in transferring the non-par solvency-margin accretion to shareholders (FY24 deck note), not a change in the business.`, 'AMBER'],
      ['Tax', 'FY26 tax was a credit (Screener −7% for the year, −63% in Q4FY26); FY23-FY25 13-14%. A 25% tax rate would cut EV by ' + n1(-tax25[1]) + '% (FY26 sensitivity).', 'Watch'],
      ['Embedded value', `Indian Embedded Value; a model built on the company\'s own assumptions, not audited like accounts. A 10% fall in equities cuts EV by ${n1(-eq10[1])}%; FY26 economic variance −₹${n0(-W.economic)} cr.`, 'AMBER'],
      ['Expense overrun', 'A ₹12,914 cr charge to the shareholders\' fund over FY25-FY27 "towards excess of expenses over allowable limits as per regulatory approval" (FY24 deck p. 32).', 'AMBER'],
      ['Conflicting figures', 'FY26 profit ₹57,419 cr standalone (deck) vs ₹57,453 cr consolidated (Screener); FY26 dividend payout 22% (Emkay, on post-bonus shares) vs 11% (Screener). Small; we use the company figures in the text.', 'Watch'],
      ['Margin quality', `Q1FY27 margin up ${n1(Q1.vnbMargin - Q1.vnbMarginPrev)} points: product mix and interest rates (+5.0 points), offset by persistency assumptions and the GST credit loss (Emkay, 7-Aug-2026). Part of the gain is rates, which can reverse.`, 'Watch'],
    ], source: 'LIC FY24 deck (30-May-2024) pp. 18, 32; FY26 deck (21-May-2026) pp. 12, 18-19; Screener.in; Emkay (7-Aug-2026)' } },
    { callout: '**Overall: AMBER.** Nothing wrong found in what we read, and no regulatory order against the company is on file with us. But reported profit reflects an accounting choice, EV moves with the equity market, and part of the recent margin gain came from interest rates. We did not read the FY26 auditor\'s report (gap).' },
  ],
};
module.exports = { moat, quality };
