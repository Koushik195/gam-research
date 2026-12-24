// IFCI report, part 3: the run-off lender (asset quality, credit cost), funding and capital, the ROA → ROE tree,
// moat scorecard, Q1FY27 and what management has said, earnings quality.
const X = require('./IFCI.ctx');
const { K, K26, QC, QS, n0, n1, n2, pc } = X;

const lender = {
  id: 'lender', nav: 'The run-off loan book', kicker: 'Asset quality', title: 'The loan book: 95.7% non-performing, mostly provided, slowly shrinking',
  blocks: [
    { p: `At Jun-2026 IFCI's gross NPAs were ₹${n0(QS.gnpa)} cr, ${QS.gnpaPct}% of its loans (₹${n0(K26.gnpa)} cr, ${K26.gnpaPct}% in Mar-26). Net NPAs were ${QS.nnpaPct}% of net advances: after provisions, almost every rupee of loan still on the books is a bad one. The ratio rises because the few good loans repay and none are added. IFCI recognises interest on Stage 3 loans and writes the same amount off as bad debt (₹${n1(K26.stage3InterestWrittenOff)} cr in FY26, ₹${n1(QS.stage3InterestWrittenOff)} cr in Q1FY27), which inflates both income and expenses without touching profit; the auditors flag it as an emphasis of matter. RBI-norm provisions exceed the Ind AS allowance by ₹${n1(QS.iracpExcess)} cr, covered by a ₹${n1(QS.impairmentReserve)} cr impairment reserve.` },
    { pair: [
      { type: 'column', title: 'Impairment: write-backs in FY24-25, a charge in FY26, a write-back in Q1FY27', unit: 'Consolidated impairment on financial instruments (₹ crore)', x: ['FY24', 'FY25', 'FY26', 'Q1FY26', 'Q1FY27'], series: [{ name: 'Impairment', values: [K.FY24.provisions, K.FY25.provisions, K26.provisions, 16.86, QC.impairment], fmt: 'num' }], labels: 'all', source: 'AR FY25, AR FY26, Q1FY27 results' },
      { type: 'column', title: 'Net loans down to ₹1,194 cr', unit: 'Consolidated loans net of impairment (₹ crore, at March)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'Loans', values: [K.FY24.loansNet, K.FY25.loansNet, K26.loansNet], fmt: 'num' }], labels: 'all', source: 'AR FY25, AR FY26' },
    ] },
    { callout: '**Our view:** the loan book is a source of volatility, not value. Recoveries can write back provisions (₹519 cr in FY24-25); more slippage on what is left can cost as much again (₹279 cr standalone in FY26). We assume nil credit cost in FY27E (the Q1 write-back offsets later charges) and ~₹24 cr a year after. The C&AG found IFCI\'s ECL on security receipts slightly understated in FY26 (₹1.2 cr); small, but it shows the estimates are optimistic at the margin.' },
  ],
};

const funding = {
  id: 'funding', nav: 'Funding & capital', kicker: 'Funding', title: 'Funding and capital: ₹3,500 cr of 11-12% legacy debt, a negative capital ratio, and the government as the only source of equity',
  blocks: [
    { p: `Consolidated borrowings were ₹3,523 cr at Mar-26 (debt securities ₹${n0(K26.debtSecurities)} cr, subordinated debt ₹${n0(K26.subDebt)} cr), down from ₹28,598 cr in FY16 as IFCI repaid bonds from recoveries and asset sales. Finance cost was ₹416 cr (₹${n1(QC.financeCost)} cr in Q1FY27), ~11.5% of average borrowings: legacy coupons, and no way to refinance cheaply with a capital ratio of ${QS.crar}%. Standalone debt-equity was ${QS.debtEquity}x at Jun-26 on a net worth of ₹${n0(QS.netWorth)} cr. The secured bonds carry 100% security cover over receivables.` },
    { exhibit: { type: 'table', title: 'Capital: the parent versus the group', head: ['Measure', 'Value', 'Read'], wide: [2], rows: [
      ['IFCI standalone net worth (Jun-26)', `₹${n0(QS.netWorth)} cr`, 'Other equity is negative (−₹909 cr at Mar-26)'],
      ['CRAR (Jun-26)', `${QS.crar}%`, 'Below the 15% minimum; no fresh lending possible'],
      ['Consolidated owners\' equity (Mar-26)', `₹${n0(K26.equityOwners)} cr`, 'Mostly SHCIL\'s NSE stake, one level down'],
      ['Non-controlling interest (Mar-26)', `₹${n0(K26.nciBs)} cr`, 'SHCIL\'s other shareholders'],
      ['GoI equity since Apr-2024', '₹1,000 cr', 'Two preferential allotments at ₹40.33 and ₹61.94'],
    ], source: 'Q1FY27 results notes 9, Reg 52(4) annexure (via InvestyWise, 11-Aug-2026); AR FY25, AR FY26' } },
    { callout: '**So what:** the parent cannot grow, and cannot pay a dividend with negative reserves. Its options are recoveries, asset sales, dividends from SHCIL, more government money, or the consolidation (which would bring SHCIL\'s balance sheet inside IFCI and could fix the capital ratio on paper).' },
  ],
};

const roaTree = {
  id: 'roa-tree', nav: 'ROA → ROE tree', kicker: 'Returns', title: 'Returns: ~2% ROE, because the assets are an NSE stake and cash, and half the profit belongs to someone else',
  blocks: [
    { exhibit: { type: 'table', title: 'From earning assets to owners\' ROE (% of average earning assets)', x: 'fin.labels', from: 'FY25', to: 'FY29E', rowsRef: [
      { name: 'Interest income', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Fees, dividends, other operating income', ref: 'fin.feePct', fmt: 'pct' },
      { name: 'Operating expenses', ref: 'fin.opexPct', fmt: 'pct' }, { name: 'Impairment', ref: 'fin.creditCost', fmt: 'pct' },
      { name: 'Net profit incl. minorities (₹ cr)', ref: 'fin.pat', fmt: 'num' }, { name: 'Owners\' profit (₹ cr)', ref: 'fin.patAttrib', fmt: 'num' },
      { name: 'ROE (owners)', ref: 'fin.roe', fmt: 'pct', hl: true },
    ], source: 'Company; GAM estimates. FY27E ratios fall because the NSE re-mark enlarges the asset base, not because income falls.' } },
    { callout: '**So what:** an NSE stake yields its dividend (~2% of value), bank deposits yield perhaps 6-7% (our assumption), and IFCI\'s debt costs ~11.5%. Add SHCIL\'s fee business and the parent\'s costs and the group earns ~2% on owners\' equity, against a 13.1% cost of equity. That is why justified P/B and residual income value IFCI\'s earnings at a small fraction of book.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: none in the lender; a real one in SHCIL, which IFCI owns 52.86% of',
  blocks: [
    { verdicts: [
      ['Lending franchise', 'None', 'No new loans since FY22; negative capital; funding cost ~11.5%', 'Run-off only'],
      ['SHCIL custody and depository', 'Moderate-Strong', 'Largest custodian; sticky institutional clients; competes with bank custodians and CDSL/NSDL participants', 'Valuable, but IFCI owns 52.86%'],
      ['e-Stamping (SHCIL)', 'Strong', 'Government-appointed record-keeping agency across many states', 'Annuity-like, policy-dependent'],
      ['Government mandates (PLI, SDF)', 'Weak-Moderate', 'Fee-based nodal work, re-awarded by ministries', 'Small'],
      ['NSE stake', 'n.a.', 'A financial asset, now listed', 'Worth its market price, no more'],
    ], head: ['Area', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'AR FY26; GAM Research' },
    { callout: '**Verdict:** IFCI itself has no moat; the good business sits in a subsidiary with outside shareholders. If you want SHCIL\'s franchise, IFCI is a leveraged, diluted and politically managed way to own 52.86% of it.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & outlook', kicker: 'Latest quarter', title: `Q1FY27: owners' profit ₹${n1(QC.patOwners)} cr, helped by a ₹${n1(-QC.impairment)} cr write-back; revenue −20%`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 (consolidated unless stated, ₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'Q4FY26'], rows: [
      ['Revenue from operations', n1(QC.revenueOps), n1(QC.q1fy26.revenueOps), n1(QC.q4fy26.revenueOps)],
      ['Net profit incl. minorities', n1(QC.pat), n1(QC.q1fy26.pat), n1(QC.q4fy26.pat)],
      ['Owners\' profit', n1(QC.patOwners), n1(QC.q1fy26.patOwners), n1(QC.q4fy26.patOwners)],
      ['Impairment (write-back negative)', n1(QC.impairment), '16.9', '83.5'],
      ['Standalone profit', n1(QS.pat), '7.4', '–'],
    ], source: 'Q1FY27 results (11-Aug-2026)' } },
    { p: `Revenue fell 20% YoY: a ₹${n1(-QC.fvChange)} cr fair-value loss (vs a ₹58.7 cr gain), lower sale of services (₹58.5 cr vs ₹80.3 cr). Fees rose 6% to ₹${n1(QC.fees)} cr. We found no earnings call (Screener lists none) and no guidance; the only forward-looking disclosure is the consolidation note (in-principle approval since Nov-2024, no timetable). The quarter that matters is Q2FY27: NSE's dividend and listing (re-mark through OCI, IPO proceeds at SHCIL).` },
  ],
};

const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: small, volatile, and mostly someone else\'s',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting points', head: ['Item', 'What it does', 'Our treatment'], wide: [1, 2], rows: [
      ['Interest on Stage 3 loans recognised and written off', `Inflates revenue and expenses by ₹${n1(K26.stage3InterestWrittenOff)} cr (FY26); profit unchanged`, 'Left in; ratios read with care'],
      ['NSE stake at fair value through OCI', `FY25 book +₹${n0(K.FY25.ociOwners)} cr for owners without touching profit`, 'Book includes it; we re-mark to the 30-Sep close in FY27E'],
      ['Impairment write-backs', '₹294 cr (FY24) and ₹225 cr (FY25) lifted profit', 'Not forecast'],
      ['Deferred-tax-asset write-downs', 'Tax rate 68% (FY24), 53% (FY25)', '20% forecast'],
      ['Scheme files not shared with auditors', 'PLI and SDF records not reviewed by the auditors on the ministry\'s instruction', 'Governance flag'],
      ['C&AG comments (24-Jun-2026)', 'ECL on security receipts understated; auditors reissued their report', 'Governance flag; amounts small'],
    ], source: 'AR FY26 (auditor\'s reports, C&AG comments, notes); Q1FY27 results' } },
  ],
};

module.exports = { lender, funding, roaTree, moat, guidance, earningsQuality };
