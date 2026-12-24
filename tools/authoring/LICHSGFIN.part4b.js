// LIC Housing Finance report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./LICHSGFIN.ctx');
const { C, F, n0, n1, n2, Q1, QC, F26 } = X;
const G = C.fy27Guidance;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a trusted name and low costs, but no funding edge and no pricing power',
  blocks: [
    { p: 'A lender\'s moat shows up as a lasting gap between what it earns and what it pays for money, costs and losses. LICHFL\'s gap has been thin (spread ~1.8-2.1%) and is narrowing. We test where its edge comes from and whether rivals can copy it.' },
    { verdicts: [
      ['Brand and distribution', 'Advantage', 'LIC name; LIC\'s home-loan agents; 303 area offices; ~88% salaried borrowers.', 'Real, but banks have bigger branch networks and cross-sell.'],
      ['Cost efficiency', 'Advantage', 'Opex ~0.45% of loans; cost-to-income ~16-18% on our basis; ₹233 lakh profit per employee (FY26).', 'Durable; few lenders run cheaper.'],
      ['Funding cost', 'Disadvantage vs banks', `Cost of funds ${Q1.costOfFunds}% vs bank deposit-funded books; no CASA; AAA bonds and NHB refinance.`, 'The core weakness in prime home loans.'],
      ['Pricing power', 'Weak', 'Banks reprice to the repo rate; ~₹34,000 cr of balance-transfers out in Q2-Q4 FY26; LICHFL matches rates to keep prime customers.', 'Price-taker in its main product.'],
      ['Underwriting', 'Mixed', 'Home loans 1.09% Stage 3; commercial and project 20.53%.', 'Good at home loans, poor at developer loans.'],
      ['Technology', 'Catching up', 'New LOS/LMS (2023-24); straight-through processing from early 2026; ₹960 cr via the HOMY app in Q1; MD: Bajaj Housing and Can Fin "slightly ahead of us".', 'Not a differentiator yet.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company investor updates and calls; AR FY2025-26; GAM Research' },
    { callout: '**Honest verdict:** LICHFL has no moat in the product that is 84% of its book. Its name and its low costs keep it in the game; they do not let it earn more than the market rate. A business like this is worth about book value if it earns its cost of equity, and less if it does not.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +9.4% on a provision write-back; the book grew 0.4% in the quarter and guidance was cut',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026, reported 30-Jul) looked fine on the surface: profit ₹${n0(Q1.pat)} cr (+${Q1.patGrowth}%), Stage 3 down to ${Q1.stage3}%. Underneath, net interest income rose 0.5%, NIM fell to ${Q1.nim}% and the profit came from impairment of −₹164 cr against +₹122 cr a year earlier. The book was ₹${n0(Q1.loanBook)} cr, up 4.0% on the year and ~0.4% on March. On the call management lowered its book-growth guidance to 8-10% (10-12% in May) while keeping disbursement growth at 10-12% and ~15% for Q2.` },
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (standalone)', head: ['Metric', 'Q1FY27', 'Q1FY26', 'Change', 'Comment'], wide: [4], rows: [
      ['Loan book (₹ cr)', n0(Q1.loanBook), n0(Q1.loanBookPrior), '+4.0%', `Home loans ₹${n0(Q1.ihl)} cr (+4%)`],
      ['Disbursements (₹ cr)', n0(Q1.disbursements), n0(Q1.disbursementsPrior), '+14.5%', 'Home +8%, LAP +20%, developer ₹872 cr'],
      ['Net interest income (₹ cr)', n0(Q1.nii), n0(Q1.niiPrior), '+0.5%', `NIM ${Q1.nim}% (${Q1.nimPrior}%)`],
      ['Impairment (₹ cr)', n0(Q1.impairment), n0(Q1.impairmentPrior), '–', '₹132 cr ECL release + ₹32 cr written-off recoveries'],
      ['Profit before tax (₹ cr)', n0(Q1.pbt), '1,699', '+11%', 'Opex incl. ₹22 cr one-off gratuity charge'],
      ['Net profit (₹ cr)', n0(Q1.pat), n0(Q1.patPrior), `+${Q1.patGrowth}%`, 'ROA 1.85%, ROE 14%'],
      ['Stage 3 / PCR', `${Q1.stage3}% / ${Q1.pcrStage3}%`, `${Q1.stage3Prior}% / 51%`, '−48bp', '₹540 cr recovered from NPAs in Q1'],
    ], source: 'Q1FY27 investor update (30-Jul-2026) and call (31-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Guidance and our forecast', head: ['Item', 'Management', 'GAM FY27E'], wide: [1], rows: [
      ['Loan book growth', QC.aumGuidance, '+{{F.aumGrowth.0|pct0}} (₹{{F.aum.0|num}} cr)'],
      ['NIM', QC.nimGuidance, '{{F.nim.0|pct}} (on average loans)'],
      ['Credit cost', QC.creditCostGuidance, '{{F.creditCost.0|pct}} of average loans'],
      ['ROA', G.roa, '{{F.roa.0|pct}} on average assets'],
      ['Recoveries', QC.recoveries, 'Inside our credit cost'],
      ['Developer and LAP loans', `${QC.developer}; ${QC.lapLrd}`, 'Yield {{F.yieldOnAum.0|pct}} (mix helps, repricing hurts)'],
    ], source: 'Q4FY26 call (14-May-2026), Q1FY27 call (31-Jul-2026); GAM Research' } },
    { callout: '**Our read:** management guided double-digit book growth in May-2026 and cut it to 8-10% two months later; the book has not grown 10% in a year since FY21. We give credit for the disbursement pick-up and the recoveries, none for the growth target, and less than full credit for the margin guidance.' },
  ],
};

const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Earnings quality', title: 'Earnings quality: clean accounts, but provisions are doing the work',
  blocks: [
    { p: `The accounts are clean (joint auditors, unmodified opinions), but the source of profit growth has shifted. FY24's +65% came from margin. FY25's +14% and FY26's +3% came from impairment falling from ₹1,644 cr to ₹261 cr and ₹554 cr, while pre-provision profit fell in FY25 and rose 7% in FY26. In Q1FY27 the whole profit growth came from a write-back. Two changes make FY27 harder to read: (1) from Q1 recoveries on written-off loans (~₹32 cr a quarter) move from other income into impairment, lowering both fees and credit cost; (2) management expects ₹500-600 cr of such recoveries in FY27, plus a possible release on a restructured account. Neither recurs forever.` },
    { verdicts: [
      ['Revenue recognition', 'Clean', 'Interest on performing loans; 99% floating-rate book reprices with a lag.', 'Yield moves slowly; no one-offs.'],
      ['Provisions', 'Flattering', 'Impairment −₹164 cr in Q1FY27; recoveries now netted here; ₹3,000 cr written-off pool to recover from.', 'Low credit cost in FY27 is partly recoveries, not underwriting.'],
      ['Restructured book', 'Watch', 'A ~₹500 cr account restructured 1-May-2025; auditors have not yet allowed the upgrade.', 'A release would be a one-off gain.'],
      ['Reclassification', 'Neutral', 'Q1FY27: written-off recoveries moved from other income to impairment (auditors\' request).', 'Fees fall, credit cost falls; profit unchanged.'],
      ['Tax', 'Clean', `Effective rate ~21% (special reserve deduction); FY26 ${n1(21.0)}%.`, 'Stable.'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Earnings-quality checklist', source: 'AR FY2025-26; Q1FY27 investor update and call; GAM Research' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
