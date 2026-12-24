// CreditAccess Grameen report, part 2b: industry (microfinance, the FY25-FY26 stress cycle, rules) and the tailwind test.
const X = require('./CREDITACC.ctx');
const { C, D, SG, F, n0, n1, pc, Q1, AK, QK } = X;

const ST = SG.states, KA = ST.rows.find(r => r[0] === 'Karnataka');
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Microfinance: a ₹3.3 lakh crore market that just went through its worst credit cycle since Covid',
  blocks: [
    { p: 'Microfinance in India is lending to low-income households without collateral, mostly to women in groups. Four kinds of lender do it: banks (directly and through partners), small finance banks, NBFC-MFIs such as CreditAccess, and non-profits. On the company\'s figures (from MFIN and CRIF High Mark), microfinance loans were about ₹3.3 lakh cr at Mar-2026, a small slice of a ~₹70 lakh cr rural and semi-urban "micro-retail" credit market that also includes small-business, housing, vehicle and personal loans. CreditAccess\'s ₹29,590 cr is roughly 9% of microfinance (our arithmetic), the largest single NBFC-MFI.' },
    { h: 'How the FY25-FY26 stress cycle happened' },
    { p: 'After Covid, lenders of every type chased the same borrowers, and many households ended up with loans from several microfinance lenders plus unsecured retail loans on top (CreditAccess now tracks "total indebtedness = MFI + unsecured retail finance" and the number of lenders per borrower, Q4FY25 presentation). From mid-2024 repayment slipped across the sector. CreditAccess\'s own description is an "industry crisis during FY25 and FY26". Its GNPA rose from 1.18% (Mar-2024) to 4.76% (Mar-2025), credit cost reached 7.7% of AUM in FY25 and 6.74% in FY26, and it wrote off ₹1,968 cr (7.6% of AUM) in FY26 alone. In Karnataka, its largest state, a state ordinance on microfinance recoveries in February-March 2025 drove ~5% new PAR in one quarter (Q4FY25 presentation).' },
    { p: `The industry\'s response was the **MFIN guardrails**: self-regulatory caps on how many microfinance lenders one borrower may have and on total indebtedness, tightened through 2024-25. They slowed lending (CreditAccess\'s AUM fell 3% in FY25 and was flat through Q3FY26) but cleaned up the borrower base: by Jun-2026 only ${Q1.over3LendersShare}% of CreditAccess\'s AUM was with borrowers who had more than three lenders, and ${Q1.uniqueGlShare}% was with borrowers who borrow only from CreditAccess (26.6% in Aug-2024).` },
    { pair: [
      { type: 'column', title: 'GNPA: from 4.7% to 2.2% in a year', unit: 'Gross NPA, % (group loans 60+ days, retail 90+ days)', x: QK.map(q => q.q), series: [{ name: 'GNPA', values: QK.map(q => q.gnpa), fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', min: 0, source: 'Company presentations; Screener.in (Q2FY26)' },
      { type: 'column', title: 'Credit cost per quarter has fallen by two-thirds', unit: 'Credit cost, % of AUM, non-annualised (company basis)', x: QK.map(q => q.q), series: [{ name: 'Credit cost', values: QK.map(q => q.ccNonAnn), fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', min: 0, source: 'Q4FY26 and Q1FY27 presentations' },
    ] },
    { h: 'Rules that matter' },
    { bullets: [
      '**NBFC-MFI status:** most of the book must be qualifying microfinance loans; analysts on the May-2026 call described it as "the 60-40 mix", which caps how far retail finance can grow inside the company.',
      '**Pricing:** rates are set by board-approved policy; CreditAccess cuts them when credit cost falls (50bp in Q3FY27 and 50bp in Q4FY27 planned if the trend holds).',
      '**Political risk:** state ordinances (Karnataka 2025), loan-waiver talk before elections and coercive-recovery complaints can stop repayments overnight in a district or state. This is the biggest risk a microfinance lender carries.',
      '**Capital:** NBFCs need a 15% capital ratio; CreditAccess runs at ~25%.',
    ] },
    { callout: '**So what:** the guardrails make the next cycle less likely to be caused by over-lending, and the survivors (CreditAccess among them) gained share. But they do not remove the other two causes of microfinance losses: rural income shocks (weather, El Niño) and political interference. Management named El Niño and the West Asia crisis as things it was watching on 24-Jul-2026.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the recovery reach CreditAccess? Yes, faster than the sector, but it also has the most to lose in Karnataka',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Sector tailwind', 'Reaches CreditAccess?', 'Evidence'], wide: [2], rows: [
      ['Delinquency back to normal', '**Yes**', `PAR 15+ accretion ~${Q1.par15AccretionBps}bp a month (pre-crisis level); X-bucket collection efficiency ${Q1.xBucketCe}%; GNPA ${Q1.gnpa}% (Jun-26) from ${QK[0].gnpa}% a year earlier`],
      ['Survivors gain share as weaker MFIs shrink', '**Yes**', `Q1FY27 added ${Q1.newBorrowersLakh} lakh borrowers (${Q1.ntcPct}% new to credit); disbursements +${C.q1fy27.disbGrowth}% YoY; aims for ~1 lakh a month`],
      ['Rural households want bigger, individual loans', '**Yes, deliberately**', `Retail finance ${Q1.rfShare}% of AUM (Jun-26) vs 6.8% a year earlier; average retail ticket ~₹1 lakh vs ~₹63,000 for group loans`],
      ['Cheaper money as rates fall', '**Partly**', 'Cost of borrowings 9.2% (Q1FY27) vs 9.8% in FY25; management expects ~9.3-9.4% in FY27; foreign loans 23.9% of funding'],
      ['Higher margins after the cycle', '**Temporarily**', 'NIM 14.4% (Q1FY27) on lower interest reversals; management plans to hand ~100bp back to borrowers in H2FY27'],
      ['Concentration', '**Against**', `Karnataka ${KA[1]}% of AUM (31.1% in Mar-2025), Maharashtra 21.7%, Tamil Nadu 17.5%: one state shock hits a third of the book`],
    ], source: 'Q1FY27 presentation and call; Q4FY26 presentation; GAM Research' } },
    { callout: `**Verdict:** the recovery is reaching CreditAccess faster than most: it is growing again (+${C.q1fy27.aumGrowth}% YoY in Q1FY27) with GNPA back near pre-crisis levels and profits at record quarterly levels. The open question is not whether the tailwind reaches it, but how much of today's ${Q1.roaCo}% quarterly ROA it keeps once prices are cut and the cycle turns.` },
  ],
};

module.exports = { industry, tailwind };
