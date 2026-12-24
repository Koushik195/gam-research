// Authum report, part B-4: competitive advantage, earnings quality.
const X = require('./AIIL.ctx');
const { C, F6, SA, n0 } = X;
const G = k => C.governance.find(g => g.k === k);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Competitive advantage', title: 'Competitive advantage: a person and a network, not a franchise',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source of advantage', 'Evidence', 'Score'], wide: [1], rows: [
      ['Investment skill', 'Net worth ₹420 cr (Mar-20) to ₹14,728 cr (Mar-26); FY25 exits ₹1,797 cr profit; best FY26 exit 14.8x MOIC (company figures)', 'STRONG'],
      ['Distressed-asset deal access', 'RCFL/RHFL bought under an RBI resolution plan; Nitco debt bought from an ARC and converted; India SME ARC acquired', 'MODERATE'],
      ['Cost of funds', 'Promoter money (ICDs, preference shares) and A-rated bank lines; no deposit franchise', 'WEAK'],
      ['Scale and brand in lending', '25+ branches and ~450 people inherited from RCFL; fresh book ₹3,928 cr', 'WEAK'],
      ['Durability', 'Depends on the promoter family\'s judgment; no disclosed succession or investment-committee process outside the family', 'WEAK'],
    ], source: 'FY26 annual report; corporate presentation May 2026; GAM Research' } },
    { callout: '**Verdict: no moat in the usual sense.** The edge is the family\'s skill and network in concentrated and distressed investing. That is real but not owned by the company, cannot be bought by minorities except through this stock, and is not protected against a bad market or a key-person event.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: three profit lines that tell three different stories',
  blocks: [
    { p: `Authum's profit swings for reasons that are not about the business year. FY23 consolidated profit (₹${n0(SA[0].pat)} cr) was almost entirely the ₹4,286 cr exceptional bargain-purchase gain on RCFL. FY24-FY26 profits leaned on recoveries and provision write-backs on the acquired books (₹2,051 cr, ₹1,145 cr, ₹1,779 cr). Gains on shares are split: some go through profit, most through OCI, which never reaches EPS. And standalone and consolidated figures differ because the RCFL acquisition accounting sits only in the consolidated accounts.` },
    { exhibit: { type: 'table', title: 'Accounting points we checked', head: ['Item', 'What the filings say', 'Our read'], wide: [1, 2], rows: [
      ['Stakes above 20% not consolidated', 'Prataap Snacks, Nitco, MIRC Electronics and Katra Phytochem are held at fair value, not as associates; management says there is no intention to exercise significant influence (auditors\' emphasis of matter)', 'Book reflects market prices; but Authum lends to and works with some of these companies'],
      ['Restatement', G('Restatement').wording.slice(0, 160) + '…', 'Small (₹5.86 cr) but the second restatement linked to the RCFL scheme'],
      ['Unlisted holdings', '22% of the investment book; level-3 fair values estimated by management', 'The biggest judgment in the book'],
      ['Subsidiary going concern', 'OEDL (ex-RCFL): accumulated loss ₹903 cr, negative net owned funds; prepared as a going concern on the parent\'s comfort', 'Parent support is a call on Authum\'s capital'],
      ['Interim CFO', 'Whole-time director Mr. Amit Dangi made interim CFO on 25-Aug-2026 while a search runs', 'No independent finance head at the as-of date'],
    ], source: 'Q1FY27 results (notes 4-7, limited review reports); FY26 annual report; board outcome 25-Aug-2026' } },
    { callout: '**Accounting flag: AMBER.** Nothing in the filings is qualified, and the auditors\' review conclusions are unmodified. But profit has been dominated by one-offs, the main assets are marked by price or by management, and the finance function is run by a family director for now.' },
  ],
};
module.exports = { moat, quality };
