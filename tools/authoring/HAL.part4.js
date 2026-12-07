// HAL report, part 4: Q1FY27 & guidance, earnings quality, ownership, governance.
const X = require('./HAL.ctx');
const { C, D, F, A, n0, n1, pc, rup, sd, SQ, b } = X;
const q0 = SQ.find(q => q.q === 'Q1FY26'), q1 = SQ.find(q => q.q === 'Q1FY27');
const yo = k => pc((q1[k] / q0[k] - 1) * 100);
const F26 = C.fy26;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Momentum', title: 'Q1FY27: +14% revenue on repair work and engines; the Tejas deliveries that matter had still not started',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (₹ crore, consolidated)', head: ['', 'Q1FY26', 'Q1FY27', 'Change'], rows: [
      ['Revenue', n0(q0.revenue), n0(q1.revenue), yo('revenue')],
      ['EBITDA (excl. other income)', n0(q0.ebitda), n0(q1.ebitda), yo('ebitda')],
      ['EBITDA margin', `${n1(q0.ebitda / q0.revenue * 100)}%`, `${n1(q1.ebitda / q1.revenue * 100)}%`, `${Math.round((q1.ebitda / q1.revenue - q0.ebitda / q0.revenue) * 1e4)}bp`],
      ['Other income (mostly interest on deposits)', n0(q0.otherIncome), n0(q1.otherIncome), yo('otherIncome')],
      { hl: true, cells: ['**Net profit**', `**${n0(q0.pat)}**`, `**${n0(q1.pat)}**`, `**${yo('pat')}**`] },
      ['Other income as % of pre-tax profit', '41%', '43%', ''],
    ], source: 'Screener.in (Q1FY27 results filed Aug-2026); GAM Research' } },
    { bullets: [
      `**A seasonally small quarter.** Q1 is HAL's weakest quarter (Q1FY26 was 15% of the year; Q4FY26 42%), so one quarter says little about the year. Revenue grew ${yo('revenue')} and the margin rose ${Math.round((q1.ebitda / q1.revenue - q0.ebitda / q0.revenue) * 1e4)}bp; profit grew ${yo('pat')}, helped by ${yo('otherIncome')} higher other income.`,
      '**What brokers took from it.** We did not find a Q1FY27 call transcript; the Aug-2026 broker notes carry management\'s updates: seven GE engines received by July, GE promising 20-22 engines a year, the first Tejas Mk1A targeted for Aug-Sep 2026, Tejas capacity of 24 a year (MOSL, 12-Aug-2026). They read Q1 as a beat on margin with little manufacturing yet: gross margin fell ~270-280bp (MOSL, Nuvama); InCred said the beat came from other income and lower operating costs.',
      '**Tejas Mk1A.** In May management guided first deliveries by August-September 2026 and ~20 jets in FY27. At 30-Sep-2026 brokers were still treating the first delivery to the Air Force as the trigger to come (Jefferies, 30-Sep-2026), i.e. it had not happened.',
    ] },
    { exhibit: { type: 'table', title: 'What management said, and what happened', head: ['When', 'Topic', 'What was said', 'Outcome so far'], wide: [2, 3], rows: C.guidance.map(g => [sd(g.date), g.item, rup(g.said), rup(g.outcome) || '–']), source: 'Q4FY25 and Q4FY26 call transcripts (16-May-2025, 15-May-2026); AR FY26; Screener.in' } },
    { callout: '**Why it matters:** management has missed its own revenue guidance two years running (FY25: guided double-digit, delivered +2%, or +7% adjusted for a one-off; FY26: guided 8-10%, delivered +7%), each time because Tejas Mk1A slipped. FY27\'s 10-12% again rests on Tejas plus HTT-40. We model {{F.salesGrowth.0|pct}}, inside the guidance, because repair work, AL-31FP engines and HTT-40 can carry most of it even if Tejas deliveries are few.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: cash-backed over time, but provisions and interest income move the numbers',
  blocks: [
    { bullets: [
      `**Cash conversion is good over a cycle, erratic year to year.** Operating cash flow was ${Math.round(A.cfoToPat[b])}% of profit in FY26 and ${Math.round(A.cfoToPat[b - 1])}% in FY25; over FY15-26 it was ₹${n0(A.cumulative.cfo)} cr against ₹${n0(A.cumulative.pat)} cr of profit. In FY17-19 it was negative, when the Ministry of Defence paid late. The swing factor is customer advances, not trade receivables (₹${n0(A.receivables[b])} cr, 45 days).`,
      `**Provisions are large and judgement-based.** The P&L "provisions" line fell from ₹${n0(F26.provisionsPlFy25)} cr in FY25 to ₹${n0(F26.provisionsPl)} cr in FY26. FY25 included ~₹800 cr to replace a crashed Su-30 (management); in FY26 HAL made only ₹${n0(F26.replacementProvisionMade)} cr of replacement provisions and reversed ₹${n0(F26.replacementProvisionReversed)} cr, and reversed ₹${n0(F26.redundancyReversal)} cr of stock-obsolescence provisions (reversals of ₹1,067 cr in all, ₹747 cr in FY25). Reversals recur every year, but they are management estimates: the ₹1,067 cr is 3.2% of FY26 revenue, more than the whole fall in the EBITDA margin since FY24.`,
      `**Liquidated damages are a running cost of delay.** HAL booked ₹${n0(F26.ldProvisionMade)} cr of liquidated-damages provisions in FY26 (₹${n0(F26.ldProvisionMadeFy25)} cr in FY25); the closing provision is ₹${n0(F26.ldProvisionClosing)} cr. The auditors list liquidated damages, revenue recognition, contract assets, work in progress and receivables from government as key audit matters. HAL in turn plans to claim damages from GE for late F404 engines but would not quantify them.`,
      `**Interest income is a quarter of pre-tax profit.** Other income was ₹${n0(F26.otherIncome)} cr in FY26 (₹${n0(F26.interestOnDeposits)} cr interest on deposits). It is genuine and recurring while advances stay high, but it is not operating profit and falls if deposit rates fall or advances are consumed faster than new ones arrive.`,
      `**Revenue at delivery makes the P&L lumpy.** Q4 carries ~40% of the year; WIP of ₹${n0(F26.wipBuild)} cr was added in FY26 (value of production ₹${n0(F26.valueOfProduction)} cr vs turnover ₹31,792 cr). When Tejas Mk1A deliveries start, revenue will jump without a matching jump in activity.`,
      '**One segment, little detail.** Defence PSUs are exempt from segment reporting; programme-level revenue and margins are not disclosed.',
    ] },
    { callout: '**Accounting flag: AMBER.** Audits are unqualified and subject to the Comptroller & Auditor General\'s review; cash backs profit over time. The flag is for large judgement-based provisions and reversals, liquidated damages that track delays, revenue lumpiness and the share of profit that comes from interest on customers\' advances.' },
  ],
};

const OH = D.ownership;
const ownership = base => ({ ...base, blocks: [
  { p: `The Government of India (the President of India) owns ${OH.promoter}% (Jun-2026), unchanged since the Mar-2023 offer for sale. Indian institutions own ${OH.dii}%, foreign portfolio investors ${OH.fii}% (down from ~12-13% in 2023-25) and the public ${OH.public}%. At Mar-2026 the largest non-government holders were LIC (3.11%), ICICI Prudential India Opportunities Fund (1.25%), the Government of Singapore (0.96%) and HDFC Defence Fund (0.78%). Shareholders numbered ${n0(OH.shareholders)} (Jun-2026), double the Dec-2023 count.` },
  ...base.blocks,
  { exhibit: { type: 'table', title: 'Named holders', head: ['Holder', 'Stake', 'Date'], wide: [0], rows: OH.named.map(([n, p, d]) => [n, p + '%', d]), source: 'AR FY26 (top ten shareholders at 31-Mar-2026); BSE shareholding pattern Jun-2026 via Screener.in' } },
  { callout: `**Our read: the government is a seller, eventually.** At 71.64% it holds 46.6 percentage points more than it needs for control (51%) and has sold twice since listing (IPO 2018, OFS 2023). An offer for sale is usually priced at a 3-8% discount and weighs on the stock for a few weeks; ${OH.ofsNote}` },
] });

const governance = {
  id: 'governance', nav: 'Management & governance', kicker: 'Governance', title: 'Governance: a well-run PSU, but the owner is also the customer and sets the dividend',
  blocks: [
    { exhibit: { type: 'table', title: 'Key people', head: ['Name', 'Role', 'Note'], wide: [2], rows: C.management.map(m => [m.name, m.role, m.note || '']), source: 'AR FY26; Q4FY26 call' } },
    { verdicts: [
      ['Audit and accounts', 'Good', 'Unqualified opinion; C&AG supplementary audit; emphasis of matter only on a pay-recovery court case.', 'No red flags; provisions need watching.'],
      ['Owner and customer', 'Watch', 'The Ministry of Defence is both the 71.64% owner and almost the only customer: it sets prices (cost-plus with negotiated escalation), timing and the dividend.', 'Minorities ride on the state\'s priorities.'],
      ['Execution record', 'Weak', 'Tejas Mk1A deliveries slipped from FY24 to FY27; revenue guidance missed in FY25 and FY26.', 'Credibility on dates is low.'],
      ['Capital allocation', 'Moderate', 'Low capex, ~30-33% payout, the rest held as deposits; R&D 8% of revenue partly self-funded (15% of PAT to an R&D reserve).', 'Cash builds rather than being returned.'],
      ['Board and leadership', 'Moderate', 'Government-appointed CMD and functional directors; a new CMD from 1-May-2026; independent directors nominated by the ministry.', 'Continuity depends on appointments.'],
      ['Disclosure', 'Moderate', 'One call a year, no segment data; order book and mix given only annually.', 'Hard to track programmes quarter to quarter.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Governance scorecard', source: 'GAM research compilation from AR FY26 and call transcripts' },
  ],
};

module.exports = { guidance, quality, ownership, governance };
