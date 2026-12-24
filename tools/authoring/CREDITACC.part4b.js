// CreditAccess Grameen report, part 4b: competitive advantage scorecard, Q1FY27 and guidance, earnings quality.
const X = require('./CREDITACC.ctx');
const { C, F, fin, fi, n0, n1, pc, Q1, AK, SE, rest27 } = X;
const F26 = C.fy26, i26 = fi('FY26');

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a low-cost microfinance operator, in a business with no pricing power',
  blocks: [
    { p: 'A lender\'s moat shows up as returns that stay above its cost of equity across a cycle. CreditAccess passes it as well as any microfinance lender can: it earned a positive ROE in each of the last six years, including the Covid year (4.9%) and FY25 (7.7%), and averaged ~12.5% ROE in FY21-FY26 on the company basis. The edge is cost and discipline, not a product or a brand; borrowers can and do take loans from several lenders.' },
    { verdicts: [
      ['Operating cost', 'Advantage', `Opex ${AK.FY24.opexAumCo}-${AK.FY26.opexAumCo}% of AUM (FY24-FY26), cost-to-income ${Q1.costToIncome}% in Q1FY27; employee attrition down to ${Q1.attrition}%.`, 'Durable while the branch model and culture hold; it lets the company price at or below peers and still earn 18%+ ROE in normal years.'],
      ['Rural reach and customer data', 'Advantage', `${n0(Q1.branches)} branches, ${Q1.borrowersLakh} lakh borrowers; ${Q1.ntcPct}% of new customers new to credit; long repayment history on its own customers used in the new ECL model.`, 'Hard to copy in the short run; banks and other MFIs reach the same villages over time.'],
      ['Funding', 'Neutral', `AA-/Stable; ${Q1.cobCo}% cost of borrowing; ${Q1.foreignBorrowingPct}% foreign funding.`, 'Good for an MFI, worse than banks (Bandhan) or AAA NBFCs, which can undercut on price in retail finance.'],
      ['Pricing power', 'Disadvantage', 'Lending rates are visible to the regulator and politicians; management plans ~100bp of cuts in FY27 if credit cost stays low.', 'Excess margins get competed or regulated away; the edge must come from lower cost and losses.'],
      ['Diversification', 'Disadvantage (improving)', `Karnataka ${SG_KA()}% of AUM; group loans ~${n0(100 - Q1.rfShare)}%; retail finance ${Q1.rfShare}% and young.`, 'One state or one product shock can still take a year of profit, as FY25 showed.'],
    ], head: ['Source of advantage', 'Verdict', 'Evidence', 'Durability'], title: 'Moat scorecard', source: 'Company presentations and calls; GAM Research' },
    { callout: '**Honest verdict:** a narrow, cost-based moat. CreditAccess is the operator we would expect to survive every microfinance cycle and gain share after each one; it is not a business whose profits are protected from those cycles. That is why we value it on a through-cycle ROE of ~18%, not on Q1FY27\'s 24%.' },
  ],
};
function SG_KA() { return X.SG.states.rows.find(r => /Karnataka/.test(r[0]))[1]; }

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: 'Q1FY27: a record quarter, with guidance left unchanged on purpose',
  blocks: [
    { p: `Q1FY27 (Apr-Jun 2026, reported 24-Jul) was the best quarter in the company's history: AUM +${Q1.aumGrowth}% YoY to ₹${n0(Q1.aum)} cr, pre-provision profit ₹${Q1.ppop} cr (+${Q1.ppopGrowth}%), credit cost ₹${Q1.creditCost} cr (${Q1.creditCostPctNonAnn}% of AUM for the quarter), PAT ₹${Q1.pat} cr against ₹60 cr a year earlier; ROA ${Q1.roaCo}% and ROE ${Q1.roeCo}%. Motilal Oswal said PAT was ~11% above its estimate. Management kept its FY27 guidance: "we watch one more quarter before we take any further step".` },
    { exhibit: { type: 'table', title: 'FY27 guidance vs Q1 and our forecast', head: ['Metric', 'Guidance (8-May-2026, kept 24-Jul)', 'Q1FY27 actual', 'GAM FY27E'], wide: [1], rows: [
      ['AUM growth', '20-25%', `${Q1.aumGrowth}% YoY (${Q1.aumQoq}% QoQ)`, '{{F.aumGrowth.0|pct}}'],
      ['NIM (company basis)', '12.8-13.2%', `${Q1.nimCo}%`, '{{F.nim.0|pct}} on our basis (NII ÷ average March AUM)'],
      ['Cost-to-income', '33-35%', `${Q1.costToIncome}%`, '{{F.costToIncome.0|pct}}'],
      ['Credit cost', '3-4%', `${Q1.creditCostPctNonAnn}% for the quarter`, '{{F.creditCost.0|pct}}'],
      ['ROA', '4.0-4.8%', `${Q1.roaCo}%`, '{{F.roa.0|pct}} on total assets'],
      ['ROE', '16-20%', `${Q1.roeCo}%`, '{{F.roe.0|pct}}'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; GAM estimates. Company NIM uses average quarterly loans; ours uses average March AUM, so the levels differ.' } },
    { exhibit: { type: 'table', title: 'Track record: FY26 guidance vs delivery', head: ['Metric', 'Guided', 'Delivered', 'Verdict'], rows: [
      ['Credit cost', '5.5-6.0%', `${AK.FY26.creditCostCo}% (0.64pp from a new ECL model)`, 'Missed'],
      ['ROA', '2.9%', `${AK.FY26.roaCo}%`, 'Slight miss'],
      ['ROE', '11.8%', `${AK.FY26.roeCo}%`, 'Slight miss'],
      ['Pre-provision profit', 'budget', '₹2,809 cr, +6.5%, "in line with the budget"', 'Delivered'],
    ], source: 'Q4FY26 call (8-May-2026)' } },
    { callout: `**Our read:** we are below the guidance mid-point on profit, by design. Our FY27E PAT of ₹{{F.pat.0|num}} cr needs only ~₹${n0(rest27)} cr a quarter for Q2-Q4, ${pc((rest27 / Q1.pat - 1) * 100)} on Q1, because we assume the price cuts happen and credit cost returns to ~3.3% (the bottom of guidance plus a cushion). ICICI Direct is at ₹${n0(SE.iciciDirect.patFY27)} cr. If Q2 looks like Q1, our number is too low; the cost of being wrong that way is small next to the cost of extrapolating a peak quarter in microfinance.` },
  ],
};

const earningsQuality = {
  id: 'quality-earnings', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: conservative provisioning, fast write-offs and one open tax demand',
  blocks: [
    { p: 'We rate accounting **GREEN**, with notes. Provisioning is stricter than the rules require (Stage 3 from 60 days on group loans; 65% cover on Stage 3), FY26 included a voluntary move to a new ECL model that cost 0.64pp of AUM, and reported profit ties to the statements without adjustment. What a reader should know:' },
    { bullets: [
      `**Write-offs are large and fast.** ₹1,968 cr (${AK.FY26.writeOffPctAum}% of AUM) was written off in FY26, and ₹${n0(Q1.writeOffTtm)} cr in the year to Jun-2026. GNPA of ${Q1.gnpa}% therefore understates how much went bad; credit cost (${AK.FY26.creditCostCo}% in FY26) is the honest measure.`,
      `**Interest not recognised on bad loans.** ₹${AK.FY26.interestDerecognised} cr of interest was reversed or not booked in FY26, and ₹${Q1.interestDerecognised} cr in Q1FY27 (₹88 cr a year earlier). This is correct accounting, but its fall flatters Q1FY27 NIM versus FY26.`,
      `**Overlays.** A ₹${Q1.overlay} cr management overlay for a "major external event" (the West Asia crisis) sits in Jun-2026 provisions (₹39 cr was added in Q4FY26). It can be released later and add to profit.`,
      '**Income-tax demand.** In FY23 the company received a ₹122.63 cr demand for AY2018-19 on the department\'s contention of excess consideration on the conversion of compulsorily convertible debentures into shares (a pre-IPO transaction). The company assessed the probability of liability as remote, and neither provided for it nor shown it as a contingent liability (FY23 Annual Report, p145). We found no later update; it is ~1.5% of FY26 net worth.',
      '**Madura merger.** Madura Micro Finance was controlled and consolidated from FY20, so its merger into the company (effective 15-Feb-2023, appointed date 1-Apr-2020) changed little in the consolidated numbers; it added 26,75,351 shares (~0.17%) for Madura\'s 42 minority holders.',
    ] },
    { exhibit: { type: 'table', title: 'Tie-out: company vs Screener / our model (FY26, ₹ crore)', head: ['Line', 'Company', 'Screener / our model', 'Gap and why'], wide: [3], rows: [
      ['Interest income', n0(F26.interestIncome), '{{fin.interestIncome.11|num}}', 'Ties'],
      ['Non-interest income', n0(F26.nonInterestIncome), '{{fin.feeIncome.11|num}}', 'Screener ₹70 cr higher; not reconciled (FY26 annual report not available to us)'],
      ['Finance costs', n0(F26.financeCost), '{{fin.interest.11|num}}', 'Rounding and lease interest'],
      ['Operating expenses incl. depreciation', n0(F26.employeeCost + F26.otherExpenses + F26.depreciation), '{{fin.opex.11|num}}', 'Within ₹7 cr'],
      ['Impairment (credit cost)', n0(F26.impairment), '{{fin.provisions.11|num}}', 'Ties (taken from the presentation)'],
      ['Profit before tax', n0(F26.pbt), '{{fin.pbt.11|num}}', 'Ties'],
      ['Net profit', n0(F26.pat), '{{fin.pat.11|num}}', 'Ties'],
    ], source: 'Q4FY26 presentation p36-37 (consolidated); Screener.in; GAM Research' } },
  ],
};

module.exports = { moat, guidance, earningsQuality };
