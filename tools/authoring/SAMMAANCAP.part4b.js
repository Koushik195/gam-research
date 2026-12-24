// Sammaan Capital report, part 4b: competitive advantage scorecard, Q1FY27 and the company's projections, earnings quality.
const X = require('./SAMMAANCAP.ctx');
const { C, F, fin, n0, n1, pc, Q1, PJ, q1Rec, q1Core, AS } = X;
const F26 = C.fy26;
const g27 = (F.pat[0] / PJ.pat[0] - 1) * 100, g28 = (F.pat[1] / PJ.pat[1] - 1) * 100;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a new sponsor and a big balance sheet, but no edge in price, cost or customers',
  blocks: [
    { p: 'Housing finance is a commodity business in which banks set the price. The listed HFCs that earn 13-20% ROE do it with a niche (affordable or self-employed borrowers, a branch network in small towns) or a parent that lends them cheap money. Sammaan has neither yet: it is rebuilding a retail franchise from a balance sheet that was a wholesale lender for most of the last decade.' },
    { verdicts: [
      ['Sponsor and funding access', 'Advantage (new)', 'IHC (Abu Dhabi) owns ~28% and has committed ~₹8,850 cr; ratings upgraded to AA+ in 2026; private and foreign banks lending again.', 'Real, but the funding cost (~10%) is still ~2-3pp above AAA lenders; the edge is access, not price.'],
      ['Capital', 'Advantage', `Net worth ₹${n0(Q1.netWorth)} cr, gearing ${Q1.gearing}x, CRAR ${Q1.crar}%; ₹3,197 cr more due from the warrants.`, 'Lets it grow for three years without raising money; capital is not a moat once deployed.'],
      ['Distribution and customers', 'Disadvantage', '217 branches at Mar-2026 against ~1,300 planned by FY29; ~12,000 new customers in Q1FY27.', 'Must be built in a market where banks, HDFC and Bajaj Housing already compete on price.'],
      ['Underwriting record', 'Disadvantage', 'The wholesale book needed ₹6,499 cr of exceptional losses (FY26) and ₹5,069 cr of provisions (FY25).', 'The new loans are months old; the team that built the old book still runs the company.'],
      ['Cost of funds vs peers', 'Disadvantage', `Stock cost ${Q1.cofStock}% (Jun-2026); company target ~8% by FY29.`, 'Peers with AAA ratings or bank parents borrow ~1.5-2.5pp cheaper; that is most of a housing lender\'s margin.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company earnings updates, calls and Annual Report FY26; GAM Research' },
    { callout: '**Honest verdict:** no moat. Sammaan is a well-capitalised lender with a new sponsor and an old management team, about to enter crowded retail markets at a funding disadvantage. If IHC\'s backing brings AAA funding and the new books stay clean, it could become a mid-teens-ROE lender; that is the bull case, not the base case.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & projections', kicker: 'Latest quarter', title: 'Q1FY27: a profit, made by recoveries; the company\'s projections are far ahead of ours',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026, reported 13-Aug): AUM ₹${n0(Q1.aum)} cr; disbursals ₹${n0(Q1.disbursement)} cr; PAT ₹${n0(Q1.pat)} cr. The headline hides how it was made. Interest income (₹${n0(Q1.interestIncome)} cr) did not cover finance cost (₹${n0(Q1.financeCost)} cr); fair-value gains of ₹${n0(Q1.fvGain)} cr and a ₹${n0(-Q1.impairment)} cr impairment write-back (gross recoveries ₹${Q1.grossRecovery} cr) made the profit. We estimate ~₹${n0(q1Rec)} cr of pre-tax profit came from the provided pool; without it the quarter would have lost ~₹${n0(-q1Core)} cr before tax (our split; the company does not publish it).` },
    { exhibit: { type: 'table', title: 'The company\'s projections vs GAM', head: ['', 'FY27: company', 'FY27E: GAM', 'FY28: company', 'FY28E: GAM', 'FY29: company', 'FY29E: GAM'], rows: [
      ['AUM (₹ cr)', n0(PJ.aum[0]), '{{F.aum.0|num}}', n0(PJ.aum[1]), '{{F.aum.1|num}}', n0(PJ.aum[2]), '{{F.aum.2|num}}'],
      ['PAT (₹ cr)', n0(PJ.pat[0]), '{{F.pat.0|num}}', n0(PJ.pat[1]), '{{F.pat.1|num}}', n0(PJ.pat[2]), '{{F.pat.2|num}}'],
      ['Book value per share (₹)', n0(PJ.bvps[0]), '{{F.bvps.0|n0}}', n0(PJ.bvps[1]), '{{F.bvps.1|n0}}', n0(PJ.bvps[2]), '{{F.bvps.2|n0}}'],
      ['ROE (%)', n1(PJ.roe[0]), '{{F.roe.0|n1}}', n1(PJ.roe[1]), '{{F.roe.1|n1}}', n1(PJ.roe[2]), '{{F.roe.2|n1}}'],
      ['Cost of funds (%)', n1(PJ.cof[0]), '{{F.costOfFunds.0|n1}}', n1(PJ.cof[1]), '{{F.costOfFunds.1|n1}}', n1(PJ.cof[2]), '{{F.costOfFunds.2|n1}}'],
      ['"NIM" (%): company incl. fees; GAM excl. fees', n1(PJ.nim[0]), '{{F.nim.0|n1}}', n1(PJ.nim[1]), '{{F.nim.1|n1}}', n1(PJ.nim[2]), '{{F.nim.2|n1}}'],
    ], source: 'Q4FY26 earnings update p17 (20-May-2026), reaffirmed 13-Aug-2026; GAM estimates. Cost of funds: company = stock cost at year-end; GAM = finance cost ÷ average borrowings.' } },
    { exhibit: { type: 'table', title: 'Track record: what was promised and what happened', head: ['Promise', 'When', 'Outcome', 'Verdict'], wide: [0, 2], rows: [
      ['Run down the legacy wholesale book "over time"', 'FY23-FY25', 'Legacy AUM ₹38,807 cr (Mar-24) → ₹24,894 cr (Mar-25) → ₹20,162 cr (Dec-25); then sold or fair-valued in one quarter with a ₹6,499 cr exceptional loss', 'Done, at a large cost'],
      ['Grow the "growth book" while the legacy book runs off', 'FY24-FY26', 'Growth AUM ₹26,537 cr (Mar-24) → ₹37,452 cr (Mar-25); total AUM fell every year', 'Partly delivered'],
      ['Disbursals ~₹10,000 cr in H1FY27', 'Aug-2026', '₹3,875 cr in Q1; Q2 not reported by 30-Sep', 'Too early'],
      ['Domestic AAA by FY28', 'May-2026', 'AA+ from CRISIL, CARE, ICRA (Apr-May 2026)', 'Too early'],
    ], source: 'Earnings updates Q4FY25-Q1FY27; Q1FY27 call' } },
    { callout: `**Our read:** our PAT is ${pc(g27)} vs the company's for FY27 and ${pc(g28)} for FY28. The gap is mostly margin: the company assumes interest income and fees recover fast as cash is lent out, its cost of funds falls ~1pp a year, and recoveries (~₹7,000 cr "in due course") flow through. We take ₹${n0(AS.otherIncome.reduce((a, c) => a + c, 0))} cr of recoveries and a slower funding path. The company's own track record on growth targets since 2019 is poor; we would need two quarters of ~₹10,000 cr of disbursals and a falling cost of funds to move towards its numbers.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: unmodified audit, but one-offs, overlays and fair-value gains decide every quarter',
  blocks: [
    { p: 'We rate accounting **RED**. The joint auditors (Nangia & Co. LLP and M Verma & Associates) gave an unmodified opinion on FY26 with two emphases of matter. Reported profit for the next two years depends on judgements about the written-off pool more than on lending. What a reader should weigh:' },
    { bullets: [
      `**One exceptional item larger than four years of profit.** FY26 carried a ₹${n0(-F26.exceptional)} cr exceptional loss (plus ₹653 cr through other comprehensive income) on the "change in business model" for a pool of loans and investments sold to an asset reconstruction company or fair-valued. The auditors drew attention to it ("Our opinion is not modified in respect of above matter").`,
      '**A ₹1,850 cr management overlay** above model-based expected credit loss, booked in FY26 and approved by the board on 15-May-2026; the subject of the auditors\' second emphasis of matter. An overlay can be released into profit later; Q1FY27 already shows a net ₹240 cr impairment write-back.',
      `**Fair-value gains and loan-sale gains.** In FY26, fair-value gains (₹${n0(F26.fvGain)} cr) and gains on selling loans (₹${n0(F26.derecognitionGain)} cr) together exceeded fee income twelve times over; in Q1FY27 fair-value gains were ₹${n0(Q1.fvGain)} cr, ${n0(Q1.fvGain / Q1.pbt * 100)}% of pre-tax profit. These depend on valuations of security receipts and investments, not on cash collected.`,
      `**Deferred tax asset of ₹${n0(Q1.dta)} cr** (Jun-2026), ${n0(Q1.dta / Q1.netWorth * 100)}% of net worth, created by the FY26 losses; it is worth book value only if the company earns enough taxable profit.`,
      '**Capital ratio revised by the regulator.** The FY26 annual report says standalone CRAR at Mar-2025, reported as 29.52%, was 24.73% after RBI inspection observations. We treat this as established (company disclosure); it says the old book was carried more generously than RBI thought.',
    ] },
    { exhibit: { type: 'table', title: 'Tie-out: company vs Screener / our model (FY26, ₹ crore)', head: ['Line', 'Company (audited)', 'Screener / our model', 'Gap and why'], wide: [3], rows: [
      ['Revenue from operations', n0(F26.revenueOps), '{{fin.sales.11|num}}', 'Ties within ₹5 cr (rounding of other operating income)'],
      ['of which interest income', n0(F26.interestIncome), '{{fin.interestIncome.11|num}}', 'Ties'],
      ['of which fees, loan-sale and fair-value gains', n0(F26.fees + F26.fvGain + F26.derecognitionGain), '{{fin.feeIncome.11|num}}', 'Fees ₹193 cr + fair-value gains ₹969 cr + gains on selling loans ₹1,417 cr'],
      ['Finance costs', n0(F26.financeCost), '{{fin.interest.11|num}}', 'Ties'],
      ['Operating expenses incl. depreciation', n0(F26.employee + F26.otherExpenses + F26.depreciation), '{{fin.opex.11|num}}', 'Employee ₹673 cr + other ₹468 cr + depreciation ₹88 cr'],
      ['Impairment on financial instruments', n0(F26.impairment), '{{fin.provisions.11|num}}', 'Ties'],
      ['Exceptional items + other income', n0(F26.exceptional + F26.otherIncome), '{{fin.otherIncome.11|num}}', 'Screener nets the exceptional loss into other income'],
      ['Profit before tax', n0(F26.pbtPreExceptional + F26.exceptional), '{{fin.pbt.11|num}}', 'Ties'],
      ['Net profit', n0(F26.pat), '{{fin.pat.11|num}}', 'Ties'],
    ], source: 'Annual Report FY26 (consolidated); Q1FY27 earnings update p11; Screener.in; GAM Research' } },
  ],
};

module.exports = { moat, guidance, earningsQuality };
