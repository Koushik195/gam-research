// HUDCO report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./HUDCO.ctx');
const { C, F, n0, n1, Q1, F26, G, fy26Core, eps26Core } = X;
const Q0 = C.q1fy26;
const dtl = F26.dtlReversalPl, fxPost = 936.63 * (1 - 0.25168), oneOffOi = (113.70 + 25.42) * (1 - 0.206);

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: access and low cost, but no pricing power',
  blocks: [
    { p: 'A lender\'s moat shows up as a lasting gap between what it earns and what it pays for money, costs and losses. HUDCO\'s gap is thin (spread ~2%) but steady, and its costs and government-book losses are close to zero. We test where the edge comes from and whether competitors can copy it.' },
    { verdicts: [
      ['Relationships with states and urban bodies', 'Advantage', '56 years with state housing boards, development authorities and water boards; 20 regional and 11 development offices; MoUs worth ₹6.5-8 lakh cr; appraisal and project-monitoring skills for urban projects.', 'Real but copyable: banks and NaBFID lend to the same states.'],
      ['Government ownership', 'Advantage', '75% GoI (MoHUA); Navratna; AAA rating; access to GoI-serviced bonds, tax-free and 54EC bonds, and the RBI swap window.', 'Lowers funding cost and reassures borrowers; also brings DIPAM payout rules and OFS supply.'],
      ['Cost efficiency', 'Advantage', 'Opex 0.26-0.30% of loans; 622 employees; ₹278 cr of loans per employee.', 'Durable: wholesale lending needs no branches.'],
      ['Funding cost', 'Parity', 'Cost of funds 6.95% (Q1FY27) vs PSU peers in a similar band; above banks (deposits) and NaBFID.', 'Cannot underprice banks for long.'],
      ['Underwriting', 'Mixed', 'Government book: Stage 3 ₹158 cr on ₹1.59 lakh cr; private book: 85% of it is NPA.', 'Good at lending to states, poor at private projects; the latter is now ~1% of loans.'],
      ['Pricing power', 'Weak', 'Spread 2.06% (FY25) → 1.83% (Q1FY27); CMD: competition from NABARD, NaBFID and banks; housing lent at ~MCLR.', 'Margin is set by the market, not by HUDCO.'],
      ['Regulation', 'Parity', 'NBFC-IFC (Aug-2024); 20% risk weight on state-guaranteed loans; concentration limits waived for zero-risk-weight state exposures.', 'Same rules for PFC, REC, IREDA.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations and calls; AR FY2025-26; GAM Research' },
    { callout: '**Honest verdict:** HUDCO has a narrow moat in access and cost, not in price. It can keep winning state urban projects because it knows the borrowers and runs lean, but it earns a spread the market sets. That is a business worth around book value plus the value of its growth, not a franchise that deserves a large, permanent premium.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: record sanctions and +35% profit, a lower spread, and a falling share price',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026, reported 27-Jul) was strong on volume: sanctions ₹65,485 cr (+91%), disbursements ₹16,377 cr (+28%), loan book ₹1,73,123 cr (+29%), profit ₹851 cr (+35%), no new NPA. The tax rate fell to 20.2% (no deferred tax on the special reserve). The weak point was margin: spread 1.83% (2.01% a year earlier) and NIM 2.72% (2.94%). The stock closed at ₹202.15 on 28-Jul and fell 18% to ₹166.58 by 30-Sep, in line with the other government lenders (PFC, REC, IRFC also fell well below their median valuations).` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance', head: ['Metric', 'Q1FY27', 'Q1FY26', 'Change', 'Comment'], wide: [4], rows: [
      ['Loan book (₹ cr)', n0(Q1.loanBook), '1,34,410', '+29%', 'UI ₹1,29,333 cr; housing ₹43,790 cr'],
      ['Sanctions / disbursements (₹ cr)', '65,485 / 16,377', '34,224 / 12,812', '+91% / +28%', 'Water and sanitation ₹33,988 cr of sanctions'],
      ['Revenue from operations (₹ cr)', n0(Q1.revenue), n0(Q0.revenue), '+27%', 'Yield 8.78% (9.08%)'],
      ['Finance cost (₹ cr)', n0(Q1.financeCost), n0(Q0.financeCost), '+29%', 'Cost of funds 6.95% (7.07%)'],
      ['Other costs + impairment (₹ cr)', n0(Q1.otherCost + Q1.impairment), n0(Q0.otherCost + Q0.impairment), '–', 'Q1FY26 had a ₹103 cr write-back and FX costs'],
      ['Profit before tax (₹ cr)', n0(Q1.pbt), n0(Q0.pbt), '+24%', ''],
      ['Net profit (₹ cr)', n0(Q1.pat), n0(Q0.pat), '+35%', 'Tax rate 20.2% (26.5%)'],
      ['Spread / NIM (%)', '1.83 / 2.72', '2.01 / 2.94', '−18bp / −22bp', 'Management: back to ~2% / ~3% by year-end'],
      ['Gross / net NPA (%)', '0.96 / 0.05', '–', '', 'PCR 95.06%'],
    ], source: 'Q1FY27 presentation (27-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Guidance and our forecast', head: ['Item', 'Management (Q1 call, 28-Jul-2026)', 'GAM FY27E'], wide: [1], rows: [
      ['Disbursements', G.disbursementFy27, '₹62,000 cr (95% of plan)'],
      ['Repayments', G.repaymentsFy27, '₹20,000 cr'],
      ['Loan book', G.loanBookFy30, '₹{{F.aum.0|num}} cr (+{{F.aumGrowth.0|pct0}}); ₹{{F.aum.2|num}} cr in FY29E'],
      ['Spread / NIM', `${G.spread}; NIM ${G.nim}`, 'Spread {{F.spread.0|pct}}; NIM {{F.nim.0|pct}} (our basis)'],
      ['Tax rate', G.taxRate, '{{F.taxRate.0|pct}}'],
      ['Foreign borrowing', G.ecbShare, 'Cost of funds {{F.costOfFunds.0|pct}}'],
      ['NPA resolution', G.npaResolution, 'Not in our base case; in the bull case'],
      ['Borrowing plan', G.borrowingPlanFy27, 'Borrowings ₹{{F.borrowings.0|num}} cr at Mar-27E (₹1,43,119 cr at Mar-26 incl. perpetuals)'],
    ], source: 'Q1FY27 call transcript; GAM Research' } },
    { callout: '**Our read:** management has delivered on volume every year since FY24 and the FY27 plan is backed by a large sanctioned queue. Its margin promise is less certain: the spread has fallen from 2.06% (FY25) to 1.96% (FY26) and 1.83% (Q1FY27), and the explanation (new loans "capitalising" from Q3) is not something we can verify. We give credit for growth, partial credit for the margin.' },
  ],
};

const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: FY26 was distorted both ways; the underlying profit grew ~18%',
  blocks: [
    { p: `Reported FY26 profit of ₹${n0(F26.pat)} cr (+49%) needs two adjustments. (1) A ₹${n0(dtl)} cr tax credit: the board decided to stop booking deferred tax on the statutory special reserve (as other government and private NBFCs do), reversing ₹1,800 cr of past provisions, ₹${n0(dtl)} cr of it through profit (AR note 39). (2) A ₹955 cr realised loss on FX derivatives (FCNR hedges; ₹937 cr net of small investment gains), ₹${n0(fxPost)} cr after tax. Removing both gives ~₹${n0(fy26Core)} cr (EPS ₹${n1(eps26Core)}), up 18% on FY25. Two smaller one-offs sit inside other income (₹114 cr interest on a tax refund, ₹25 cr profit on selling property, ~₹${n0(oneOffOi)} cr after tax). The tax change itself is lasting: it lowers the effective rate from ~25% to ~20.6%, worth ~5% of profit a year.` },
    { exhibit: { type: 'table', title: 'FY26 profit bridge (₹ crore)', head: ['Item', '₹ crore', 'EPS (₹)'], rows: [
      ['Reported net profit', n0(F26.pat), n1(F26.pat / 200.19)],
      ['− DTL write-back on the special reserve (one-off)', `−${n0(dtl)}`, `−${n1(dtl / 200.19)}`],
      ['+ FX/derivative loss after tax at 25.168% (one-off)', `+${n0(fxPost)}`, `+${n1(fxPost / 200.19)}`],
      { hl: true, cells: ['**= Profit before exceptional items**', `**${n0(fy26Core)}**`, `**${n1(eps26Core)}**`] },
      ['Memo: tax-refund interest and property sale, after tax', `${n0(oneOffOi)}`, n1(oneOffOi / 200.19)],
      ['Memo: provision write-backs (recoveries on old NPAs)', '192 pre-tax', 'Recurring since FY21 but ending'],
      ['Memo: FY26 profit on the old tax basis (company)', n0(F26.patOldBasis), n1(F26.patOldBasis / 200.19)],
    ], source: 'AR FY2025-26 notes 27, 28, 39; GAM Research. We use ₹16.0 as FY26 EPS in the forward P/E history.' } },
    { verdicts: [
      ['Revenue recognition', 'Clean', 'Interest on performing loans; interest on NPAs recognised on receipt (settlements lift the yield in recovery years).', 'Yield can be lumpy by ~10-20bp.'],
      ['Provisions', 'Flattering, ending', 'Write-backs every year FY21-FY26 (₹74-411 cr) from recoveries on fully provided loans.', 'We assume none from FY27E.'],
      ['Tax', 'One-off then lower', '₹1,533 cr DTL reversal in FY26; ~20.6% rate from FY27.', 'Ongoing benefit is real.'],
      ['FX', 'One-off (we think)', '₹955 cr loss in FY26; FCNR largely repaid; RBI-window loans hedged by the RBI.', 'Foreign debt is rising; a repeat is possible if hedging slips.'],
      ['Perpetual coupons', 'Below the line', '₹113 cr a year from Feb-2027 is a distribution, not an expense, under Ind AS.', 'We charge it as interest so EPS is on common shareholders.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings-quality checklist', source: 'AR FY2025-26; Q1FY27 call; GAM Research' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
