// IREDA report, part 3: loan growth and sanctions (our loan build vs the street), borrowers and concentration, spread
// and NIM. Asset quality is in part3b.
const X = require('./IREDA.ctx');
const { C, SG, F, SE, n0, n1, n2, pc, Q1, MT, ST2 } = X;
const J = MT['Jun-26'], J0 = MT['Jun-25'], M26 = MT['Mar-26'];
const add = SG.mix.map(r => [r[0], r[4] - r[2]]).sort((a, c) => c[1] - a[1]);
const gr = SG.mix.filter(r => r[2] > 500).map(r => [r[0], (r[4] / r[2] - 1) * 100]).sort((a, c) => c[1] - a[1]);
const FH = SG.flowsHistory, A26 = C.annualKpis.find(k => k.fy === 'FY26'), A25 = C.annualKpis.find(k => k.fy === 'FY25');
const repay = (open, disb, close) => (open + disb - close) / open * 100;
const rp25 = repay(59698, A25.disbursements, 76282), rp26 = repay(76282, A26.disbursements, 93069);
const disbNeed = i => F.aum[i] - (i ? F.aum[i - 1] : M26) + (i ? F.aum[i - 1] : M26) * rp26 / 100;

const franchise = {
  id: 'franchise', nav: 'Loan growth & sanctions', kicker: 'Growth', title: 'Growth: 29% a year to FY26, 2% in Q1FY27; manufacturing and solar added most, state loans ran off',
  blocks: [
    { p: `Loans grew ${n1((J / J0 - 1) * 100)}% in the year to Jun-2026 (₹${n0(J0)} cr → ₹${n0(J)} cr) but only ${n1((J / M26 - 1) * 100)}% in Q1FY27. Over the year, solar and equipment manufacturing each added ~₹5,500 cr and hybrid projects ₹2,600 cr, while loans to state utilities fell ₹2,800 cr in the latest quarter alone (they are short-dated and were repaid). The slowdown is visible earlier in the pipeline: Q1FY27 sanctions were ₹${n0(Q1.sanctions)} cr against ₹${n0(Q1.sanctionsQ1fy26)} cr a year earlier (−71%). The annual report says IREDA "exercised deliberate caution" in segments with over-capacity concerns; together with new appraisal and stressed-asset divisions, that reads as a deliberate tightening after the FY26 losses.` },
    { pair: [
      { type: 'hbar', title: 'Where the last year\'s ₹15,000 cr of growth came from', unit: 'Change in loans, Jun-25 to Jun-26 (₹ crore)', x: add.map(r => r[0]), series: [{ name: 'Change', values: add.map(r => r[1]), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation' },
      { type: 'hbar', title: 'Growth by sector: manufacturing and hybrid doubled', unit: 'Growth in loans, Jun-25 to Jun-26 (%); sectors above ₹500 cr', x: gr.map(r => r[0]), series: [{ name: 'Growth', values: gr.map(r => Math.round(r[1])), fmt: 'pct0' }], labels: 'all', source: 'Q1FY27 presentation' },
    ] },
    { p: `**Sanctions → disbursements → loans.** IREDA sanctions far more than it disburses: ₹51,883 cr sanctioned and ₹34,946 cr disbursed in FY26 (67%); sanctions are often drawn over two to three years and some are cancelled. Loans then run off: repayments and prepayments took ${n1(rp25)}% of the opening book in FY25 and ${n1(rp26)}% in FY26 (state utilities and refinancing by banks are the fast payers). So to grow 12% in FY27 IREDA needs ~₹${n0(disbNeed(0) / 1000)},000 cr of disbursements; Q1 delivered ₹${n0(Q1.disbursements)} cr.` },
    { exhibit: { type: 'table', title: 'Our loan build vs history and the street', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Loans (₹ cr)', '{{fin.aum.9|num}}', '{{fin.aum.10|num}}', '{{fin.aum.11|num}}', '{{F.aum.0|num}}', '{{F.aum.1|num}}', '{{F.aum.2|num}}'],
      ['Growth', '{{fin.aumGrowth.9|pct}}', '{{fin.aumGrowth.10|pct}}', '{{fin.aumGrowth.11|pct}}', '{{F.aumGrowth.0|pct}}', '{{F.aumGrowth.1|pct}}', '{{F.aumGrowth.2|pct}}'],
      ['Sanctions (₹ cr)', n0(FH.sanctions[2]), n0(FH.sanctions[3]), n0(FH.sanctions[4]), 'Q1: 3,380', '', ''],
      ['Disbursements (₹ cr)', n0(FH.disbursements[2]), n0(FH.disbursements[3]), n0(FH.disbursements[4]), `~${n0(Math.round(disbNeed(0) / 100) * 100)} needed (Q1: 6,556)`, `~${n0(Math.round(disbNeed(1) / 100) * 100)}`, `~${n0(Math.round(disbNeed(2) / 100) * 100)}`],
      ['Street loan growth', '', '', '', `${SE.icici.loanGrowth.FY27E}% (ICICI Sec)`, `${SE.icici.loanGrowth.FY28E}% (ICICI Sec)`, 'HDFC Sec: 21% a year FY25-28E'],
    ], source: `AR FY26 p538; Q1FY27 presentation; ICICI Securities (4-Aug-2026), HDFC Securities (12-Feb-2026); GAM estimates. Disbursements needed = growth + repayments at FY26's ${n1(rp26)}% of the opening book.` } },
    { callout: '**Our view:** we take 12% for FY27 (Q2-Q4 need ~3.3% a quarter after Q1\'s 2.0%) and 15-16% after, as storage, hybrid and pumped-storage sanctions convert. That is half the street\'s 21-25%. The street\'s numbers were set before Q1\'s sanction collapse (HDFC Securities) or assume it reverses at once (ICICI Securities). Growth is the single biggest difference between our EPS and the street\'s.' },
  ],
};

const BR = SG.borrower, CC = ST2.concentration, S26 = C.stages.FY26;
const borrowers = {
  id: 'borrowers', nav: 'Borrowers & concentration', kicker: 'Who borrows', title: 'Borrowers: three-quarters private, big tickets, and nearly all the bad loans are private',
  blocks: [
    { p: `Private developers and manufacturers were ${n0(BR.private[5] / J * 100)}% of loans in Jun-2026 (${n0(BR.private[0] / (BR.private[0] + BR.public[0]) * 100)}% in Mar-2023); state and central public-sector borrowers the rest. The difference in risk is stark: of the ₹${n0(S26.s3[0])} cr of Stage 3 loans at Mar-2026, ₹${n0(S26.s3Private)} cr (${n1(S26.s3Private / BR.private[4] * 100)}% of private loans) were private and ₹${n0(S26.s3Public)} cr (${n1(S26.s3Public / BR.public[4] * 100)}% of public loans) public. State-utility loans earn less but rarely default; the growth, the yield and the losses are all in the private book.` },
    { exhibit: { type: 'table', title: 'Concentration (Mar-2026)', head: ['Measure', 'Value', 'Comment'], wide: [2], rows: [
      ['Top 20 borrowers, % of loans', `${CC.top20AdvancesPct}% (₹${n0(CC.top20AdvancesCr)} cr)`, `${CC.top20AdvancesPctFY25}% a year earlier; average ~₹${n0(CC.top20AdvancesCr / 20)} cr each`],
      ['Top 20 exposures incl. undrawn and guarantees, % of total exposure', `${CC.top20ExposurePct}%`, 'No breach of RBI single/group limits reported'],
      ['Top 4 NPA accounts, exposure', `₹${n0(CC.top4NpaExposureCr)} cr`, `₹${n0(CC.top4NpaExposureCrFY25)} cr at Mar-2025`],
      ['Consortium loans (IREDA\'s share)', `₹${n0(CC.consortiumShareCr)} cr sanctioned`, 'Large projects shared with banks and PFC/REC'],
      ['Number of borrowers / average ticket', 'Not disclosed', 'Gap: IREDA does not publish borrower counts'],
    ], source: 'AR FY26 (RBI disclosures, notes to accounts)' } },
    { pair: [
      { type: 'line', title: 'Private borrowers: 72-75% of loans for three years, 77% once state loans ran off', unit: 'Private borrowers, % of loans', x: BR.head.slice(1), series: [{ name: 'Private share', values: BR.private.map((v, i) => Math.round(v / (v + BR.public[i]) * 1000) / 10), fmt: 'n1' }], labels: 'all', min: 60, max: 85, source: 'Company presentations' },
      { type: 'column', title: 'Stage 3 is almost entirely private', unit: 'Stage 3 loans at Mar-2026 (₹ crore)', x: ['Private', 'Public'], series: [{ name: 'Stage 3', values: [Math.round(S26.s3Private), Math.round(S26.s3Public)], fmt: 'num' }], labels: 'all', source: 'AR FY26 ECL note' },
    ] },
    { callout: `**So what:** a 43% top-20 share means one or two defaults can move Stage 3 by a percentage point (Gensol was ~₹729 cr, the AP group ~₹783 cr; each ~0.8% of loans). That is why we model credit cost at 0.65-0.90% rather than the FY22-FY25 average of ~0.24%, and why the bear case adds 0.6pp.` },
  ],
};

module.exports = { franchise, borrowers, ...require('./IREDA.part3b') };
