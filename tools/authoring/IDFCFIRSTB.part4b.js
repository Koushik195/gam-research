// IDFC First Bank report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./IDFCFIRSTB.ctx');
const { C, F, A, b, n0, n1, n2, pc, Q1, K26, G27 } = X;

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real edge in underwriting the self-employed; not yet in cost or funding',
  blocks: [
    { verdicts: [
      ['Retail underwriting', 'Strong', 'Fifteen years of cash-flow scorecards (Capital First from 2010); RAM gross NPA ~2% and net <1% through demonetisation, GST, IL&FS, Covid and the MFI crisis (deck p40); collection efficiency ~99.5%.', 'Durable: data and process, not a licence.'],
      ['Deposit franchise', 'Building', `Customer deposits 7.8x since the merger; CASA ${Q1.casaRatio}%; app rated 4.9 on Android. But cost of funds (${Q1.costOfFunds}%) is still above the large banks' and the retail-liabilities business loses money (C:I 148% FY26).`, 'Improving; not an advantage yet.'],
      ['Cost position', 'Weak', `Cost-to-income ${Q1.costToIncomeExTrading}% (Q1FY27, ex trading), high even by management's own targets (~50% for the lending businesses in 4-5 years); opex ~5% of average assets ({{fin.opex.11|num}} cr in FY26).`, 'The core weakness; operating leverage is the thesis.'],
      ['Scale', 'Moderate', 'Loans ₹3.05 lakh cr: a mid-size bank (market value ~₹70,000 cr vs ~₹9.5-11 lakh cr for HDFC Bank and ICICI Bank at 30-Sep-2026, Screener).', 'Enough to compete in retail; not a cost advantage.'],
      ['Brand and customer service', 'Moderate', 'Zero fees on savings-account services (Q4FY24 deck p4); #1 mobile banking app in India (Forrester 2025, per deck p13).', 'Helps deposits; easy to copy.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Q1FY27 deck p13-16, p33-40, p50-53; GAM Research' },
    { callout: '**Verdict: a narrow moat in one place.** IDFC First is genuinely good at lending to the self-employed and mass-market salaried, and has built a credible deposit franchise from nothing. It has no cost advantage, and its funding is still dearer than the large banks\'. Until costs fall, the franchise earns less than its cost of equity, so there is no economic moat in the strict sense yet.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: record profit, helped by one-offs; guidance raised on NIM, credit cost and ROA',
  blocks: [
    { p: `Q1FY27 profit was ₹${n0(Q1.pat)} cr (+${Q1.patGrowth}% YoY). NII rose ${Q1.niiGrowth}% to ₹${n0(Q1.nii)} cr; fees +23% to ₹${n0(Q1.feeOtherIncome)} cr; treasury gains ₹${Q1.tradingGain} cr; opex +16% to ₹${n0(Q1.opex)} cr (+2.3% QoQ excluding the Q4 fraud charge); core pre-provision profit +36% to ₹${n0(Q1.corePpop)} cr; provisions −31% to ₹${n0(Q1.provisions)} cr. Two items flattered the quarter: ~6bp of NIM from interest on an income-tax refund and the treasury gain. Motilal Oswal puts the adjusted ROA at ~0.90% vs the reported ${Q1.roa}%.` },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1 and our forecast', head: ['Metric', 'FY27 guidance (25-Jul-2026)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['Loan growth', G27.loanGrowth, `${Q1.loansGrowth}% YoY`, '{{F.aumGrowth.0|pct}}'],
      ['NIM', G27.nim, `${Q1.nim}% (${Q1.nimExOneOffs}% adjusted)`, 'engine basis {{F.nim.0|pct}} on loans'],
      ['Credit cost', G27.creditCost, `${Q1.creditCost}%`, '{{F.creditCost.0|pct}} of average loans'],
      ['Opex growth', G27.opexGrowth, '16.4% YoY', `${pc((F.opex[0] / (K26.opex - K26.fraudInOpex) - 1) * 100)} on FY26 ex fraud`],
      ['Cost-to-income', G27.costToIncome, `${Q1.costToIncomeExTrading}%`, '{{F.costToIncome.0|pct}}'],
      ['ROA', G27.roa, `${Q1.roa}%`, '{{F.roa.0|pct}}'],
    ], source: 'Q1FY27 call p9-14; Q1FY27 deck p3, p44; GAM Research' } },
    { callout: '**Track record:** FY26 credit cost came in at 2.13% against a 2.10% guide (Q4FY26 call); Q4FY26 NIM 5.93% against a 5.85% guide; FY26 opex grew 12.3% excluding the fraud. The ROA promise has slipped before (FY25-FY26 were derailed by microfinance). We sit slightly below the ~1% FY27 ROA guide because we strip out the Q1 one-offs.' },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean accounts, well-flagged one-offs, conservative provisioning in Q1',
  blocks: [
    { exhibit: { type: 'table', title: 'One-offs in the last five quarters (standalone, ₹ crore)', head: ['Quarter', 'Item', 'Effect', 'Source'], wide: [1], rows: [
      ['Q4FY26', 'Haryana government-account fraud charged to opex', '−646 pre-tax (−483 post-tax)', 'Q4FY26 deck p47'],
      ['Q4FY26', 'Loss on selling a stressed power company\'s shares, offset by a provision release', '−274 trading / +274 provisions (nil on PBT)', 'Q4FY26 deck p47'],
      ['Q4FY26', 'Income-tax refund', '+174 in tax', 'Q4FY26 deck p47'],
      ['Q1FY27', 'CGFMU guarantee claim on MFI loans, used to build a contingency provision', '+514.8 / −515 (nil)', 'Q1FY27 deck p3'],
      ['Q1FY27', 'Interest on the income-tax refund', '~6bp of NIM (~₹45 cr, our arithmetic)', 'Q1FY27 call p3'],
    ], source: 'Company presentations and calls' } },
    { exhibit: { type: 'table', title: 'Tie-out: Screener vs company (FY26, ₹ crore)', head: ['Line', 'Company (standalone)', 'Screener / our model (consolidated)', 'Gap and why'], wide: [3], rows: [
      ['Interest earned', n0(K26.interestIncome), n0(A.sales[b] - K26.feeOtherIncome), 'Same'],
      ['Fee & other income', n0(K26.feeOtherIncome), `${n0(K26.feeOtherIncome)} (moved from Other Income)`, 'Our patch'],
      ['Operating expenses incl. depreciation', n0(K26.opex), n0(A.expenses[b] - 5379 + A.dep[b]), 'Provisions taken net of the ₹274 cr gross-up; small consolidation difference'],
      ['Provisions', `${n0(K26.provisions)} (gross)`, '5,379', 'Net of the ₹274 cr gross-up'],
      ['Profit before tax', n0(K26.pbt), n0(A.pbt[b]), 'Subsidiary loss and consolidation'],
      ['Net profit', n0(K26.pat), n0(A.pat[b]), 'Consolidated is ₹25 cr lower'],
    ], source: 'Q4FY26 deck p48; Screener.in; tools/authoring/IDFCFIRSTB.patch.js' } },
    { callout: '**Accounting flag: GREEN.** The bank flags its one-offs clearly and reports normalised figures alongside. Provision coverage (71.5%) is adequate, write-offs are steady and the Q1 contingency provision is conservative. Two points to watch: Screener\'s Q1FY27 consolidated profit (₹1,148 cr) does not match the standalone ₹1,075 cr and we could not reconcile it (we use the bank\'s figures), and the move to expected-credit-loss provisioning will change the timing of provisions and fee recognition.' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
