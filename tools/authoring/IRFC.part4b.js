// IRFC report, part 4b: Q1FY27 and guidance, earnings quality (capitalised interest, variation clauses, FX,
// moratorium extension, lease conversion, one-offs and what they do to the valuation median).
const X = require('./IRFC.ctx');
const { C, F, F26, GD, Q1, n0, n1, n2, pc1 } = X;
const q = { q126: { rev: 6915, int: 5124, oi: 3, pat: 1745.69 }, q426: { rev: 7336, int: 5524, oi: -7.37, pat: 1684.31 }, q127: { rev: Q1.revenue, int: Q1.financeCost, oi: Q1.otherIncome, pat: Q1.pat } };
const nii = k => q[k].rev - q[k].int, g = (a, b) => (a / b - 1) * 100;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: `Q1FY27: record profit of ₹${n0(Q1.pat)} cr (+${n1(Q1.patGrowthPct)}%), but +3% without a ₹130 cr currency gain; NII up only 3%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 against the year before and the quarter before (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY'], rows: [
      ['Total income (Screener revenue)', n0(q.q126.rev), n0(q.q426.rev), n0(q.q127.rev), pc1(g(q.q127.rev, q.q126.rev))],
      ['Interest expense', n0(q.q126.int), n0(q.q426.int), n0(q.q127.int), pc1(g(q.q127.int, q.q126.int))],
      ['Net interest income (incl. fees)', n0(nii('q126')), n0(nii('q426')), n0(nii('q127')), pc1(g(nii('q127'), nii('q126')))],
      ['Other income (FX, refunds)', n0(q.q126.oi), n0(q.q426.oi), n0(q.q127.oi), '–'],
      ['Net profit', n0(q.q126.pat), n0(q.q426.pat), n0(q.q127.pat), pc1(g(q.q127.pat, q.q126.pat))],
      ['Net profit excl. the FX gain', n0(q.q126.pat), n0(q.q426.pat), n0(Q1.patExFx), pc1(g(Q1.patExFx, q.q126.pat))],
      ['NIM, company (annualised)', '–', '1.50% (FY26)', `${Q1.nim}%`, '–'],
      ['AUM (₹ lakh crore)', '–', '4.85', '4.79', '–'],
    ], source: 'Screener.in quarterly table; Q1FY27 results and press release (30-Jul-2026); Q4FY26 results' } },
    { p: `The headline was a record, and management called it so. Underneath, net interest income grew ~3% while AUM grew ~4% year on year; an analyst on the call pointed out that this means NIM fell year on year. The CMD's answer: the old 35-40bp MoR leases are running off and Q1 is always slow for new lending (only ~₹2,000 cr disbursed). The ₹130 cr other income was a gain on yen borrowed for a metro loan before it was paid out. Revenue and interest both jumped ~₹900 cr from Q4 because ₹1.65 lakh cr of projects started their leases on 24-Mar-2026 (see Spread and NIM). AUM dipped to ₹4.79 lakh cr because IRFC books the MoR's repayments evenly through the year although the cash arrives later (in September, per the CMD).` },
    { exhibit: { type: 'table', title: 'Guidance scorecard', head: ['Promise', 'When made', 'Outcome by 30-Sep-2026'], wide: [0, 2], rows: [
      ['FY26 non-MoR sanctions ₹60,000 cr', 'FY26', 'Beat: ₹72,949 cr'],
      ['FY26 non-MoR disbursements ₹30,000 cr', 'FY26', 'Beat: ₹35,067 cr'],
      ['Double-digit growth in profit (stated aim)', 'Q4FY26 call', 'FY26 +7.8%; Q1FY27 +10.4% reported, ~+3% without the FX gain'],
      ['NIM 1.65% in FY27 (by Q4)', 'Q4FY26 call', 'Open: 1.48% in Q1FY27; CMD: "Once you meet me in Q4, you will find that"'],
      ['AUM ~₹5 lakh cr by Mar-2027; disbursements above FY26', 'Q4FY26 and Q1FY27 calls', 'Open: ₹4.79 lakh cr and ~₹2,000 cr disbursed in Q1'],
      ['NIM +10bp a year, 2% by 2030; MoR : non-MoR 60 : 40 in 3-5 years', 'Q1FY27 call', 'Long-dated; our model reaches {{F.nim.2|pct}} NIM in FY29E'],
    ], source: GD.src } },
    { callout: '**Our view:** management delivered on volume in FY26 and talks big on the pipeline ("₹20 lakh crores on the platter"). The test for FY27 is whether H2 disbursements make up for a slow Q1 without cutting margins below 100bp. We are below management on NIM and roughly in line on AUM.' },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean on credit and cash, complicated by large accounting entries that mostly net out',
  blocks: [
    { exhibit: { type: 'table', title: 'The accounting entries that move IRFC\'s lines (FY26)', head: ['Item', 'Size', 'Effect on profit', 'Our treatment'], wide: [1, 2, 3], rows: [
      ['Interest capitalised on projects in moratorium', `₹${n0(F26.interestCapitalised)} cr (FY25 ₹8,557 cr)`, 'Neutral by design: matched by ₹8,331 cr of "pre-commencement lease interest" income', 'Falls to ~₹4,250 / 2,300 / 700 cr in FY27-29E; revenue and interest both rise'],
      ['Variation-clause true-up (floating-rate and FX interest)', `₹${n0(F26.variationDifferentialToCompany)} cr owed to IRFC (FY25 ₹${n0(F26.variationDifferentialPrev)} cr), booked in lease income`, 'Keeps the agreed spread; without it IRFC would bear the rate move', 'Part of normal income; not a one-off'],
      ['Notional hedging cost on unhedged MoR ECBs', `₹${n0(F26.hedgingCostRefundableToMoR)} cr recovered and owed back to the MoR (no hedging cost incurred)`, 'Nil', 'Ignored'],
      ['FX and derivative amounts recoverable from the MoR', '₹11,386 cr at Mar-2026 (₹6,689 cr a year earlier)', 'Nil now; a sovereign receivable that is 20% of net worth', 'Watch: it grows when the rupee weakens'],
      ['Lease conversion of ₹1.65 lakh cr of projects (24-Mar-2026)', 'Moved from "advance" to "lease receivable"', 'Neutral on margin; changes the income split', 'Explains the Q1FY27 jump in revenue and interest'],
      ['Moratorium extension (EBR-IF 2019-20, one year)', 'Interest kept capitalising for a year longer', 'Defers cash, not profit', 'A sign the MoR controls timing'],
      ['Tax', 'Nil (section 115BAA; depreciation on leased rolling stock)', 'Full tax (~25.2%) would cut EPS by a quarter', 'Nil through FY29E; full-tax case shown'],
    ], source: 'AR FY2025-26 notes 6, 26, 33 and 45; Q1FY27 results note 4' } },
    { p: `**One-offs.** The genuinely one-time items are small: ~₹50 cr of interest on an income-tax refund in Q3FY26 (other income FY26 ₹53 cr vs ₹4 cr in FY25), a ₹7 cr FX loss in Q4FY26 and the ₹130 cr FX gain in Q1FY27. Even the largest is 1.7% of a year's profit. Our forecasts carry none (FY27E other income ₹4 cr, so reported FY27 profit will be ~₹130 cr above our number unless the yen gain reverses). For the P/E cross-check we take FY26 EPS before the refund interest (₹${n2(X.X.ADJ[2026])} vs ₹${n2(X.X.REP[2026])}); the median forward P/E is ${n1(X.X.HPE.med)}x either way.` },
    { callout: '**Our view:** IRFC\'s accounts are unusual, not aggressive. Profit is backed by cash rentals from the sovereign, there are no bad loans to hide, and the large entries (capitalised interest, true-ups) net out. Two things deserve scrutiny: the growing FX receivable from the MoR, and the MoR\'s power over timing (moratorium extensions, when leases are signed and repaid).' },
  ],
};

module.exports = { guidance, earningsQuality };
