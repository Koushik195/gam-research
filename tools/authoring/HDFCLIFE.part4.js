// HDFC Life report, part B-4: competitive advantage and earnings quality.
const X = require('./HDFCLIFE.ctx');
const { C, n0 } = X;
const SN = C.snapshot, GD = C.gstDemand;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a narrow moat built on a parent bank, scale and product breadth',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive-advantage scorecard', head: ['Source of advantage', 'Evidence', 'Strength'], wide: [1], rows: [
      ['Distribution', 'HDFC Bank (47% of retail APE) plus 500+ partners, 700+ branches and an agency growing 20%; but banks are open architecture and HDFC Life lost share at its own parent in FY26', 'Moderate'],
      ['Scale and brand', `Top-three private insurer; ₹${(C.q1fy27.aum / 100000).toFixed(1)} lakh crore of assets; market share 11.2% (Q1FY27), down from 16.5% in FY23 (individual weighted premium)`, 'Moderate, eroding'],
      ['Product and pricing', 'Broad mix (ULIP, non-par, par, protection, annuity, a new variable annuity); created the non-par "Sanchay Plus" category; VNB margin 24-28% since FY23', 'Moderate'],
      ['Cost and persistency', `Expense ratio 19.4-22.6%; 13-month persistency 84-87%, 61-month 52-65% (FY23-Q1FY27)`, 'Average'],
      ['Returns', 'Operating return on EV 15-20% since FY21, above the 13% cost of equity Emkay uses, but falling', 'Moderate'],
      ['**Verdict**', '**Narrow moat.** The bank parent, brand and product engine are real, but regulation sets commissions, costs and product terms, and rivals can copy products within quarters', '**Narrow**'],
    ], source: 'HDFC Life investor presentations (Q4FY25, Q1FY27); Q1FY27 call transcript; broker notes (Jul-2026)' } },
    { callout: '**Honest verdict:** HDFC Life is one of the best-run private insurers, but it is not protected from what hit the sector. Its market share has fallen from 16.5% to about 11%, and its margin premium over peers has narrowed, partly by choice (it stepped back from loss-making pricing) and partly by rule changes.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: profit is the wrong yardstick, EV is a model, and a GST dispute is open',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting and earnings-quality checks', head: ['Check', 'What we found', 'Flag'], wide: [1], rows: [
      ['Reported profit', 'Net profit ₹1,912 cr in FY26 against VNB of ₹4,030 cr: new-business strain and reserving make accounting profit a poor guide to value. FY24-FY25 profit was helped by large tax credits (Screener tax rate −61% and −40%).', 'Watch'],
      ['Embedded value', 'Indian EV, built on the company\'s own assumptions (rates, persistency, mortality, costs); not audited like the accounts. A 25% tax rate on insurers would cut EV 4.7% and VNB 9.5% (company sensitivity).', 'AMBER'],
      ['Operating variances', 'Small and mostly positive over ten years (FY22: −₹490 cr, Covid); Q1FY27 took a −40 bp assumption change for persistency.', 'GREEN'],
      ['Contingent liabilities', `₹${n0(C.gstDemand.contingentTotalCr)} cr at Mar-26, of which ₹${n0(GD.statutoryDisputedCr)} cr tax disputes. ${GD.what}`, 'AMBER'],
      ['Accounting change', 'Ind AS 117 due; the board approved seeking forbearance for FY27. Reported profit and equity will change; cash and EV should not.', 'Watch'],
      ['Auditors', C.management.auditors, 'GREEN'],
    ], source: `HDFC Life FY26 annual report (published 24-Jun-2026; contingent liabilities p.${GD.page}); Q1FY27 investor presentation p.12 and p.33; Q1FY27 and Q4FY26 call transcripts; Screener.in` } },
    { callout: '**Overall: AMBER.** Nothing wrong found in the accounts. The value rests on an actuarial model that has, so far, been borne out by small operating variances; the GST demand (₹1,041 cr plus penalty) is under appeal and not provided for.' },
  ],
};
module.exports = { moat, quality };
