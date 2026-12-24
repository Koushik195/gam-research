// IIFL Finance report, part 4b: moat, Q1FY27 and guidance vs our forecasts, earnings quality.
const X = require('./IIFL.ctx');
const { C, F, G, n0, n1, pc, Q1, rest27 } = X;
const q1y = Q1.q1fy26, q4 = Q1.q4fy26;

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'Moat: reach and cross-sell, not pricing power',
  blocks: [
    { verdicts: [
      ['Scale', 'Moderate', `₹${n0(Q1.aum)} cr AUM, ${n0(Q1.branches)} branches; third among gold-loan NBFCs, far behind Muthoot (6,127 branches) and banks.`, 'Big enough to fund cheaply abroad, not big enough to set prices.'],
      ['Cost of funds', 'Moderate', 'Cost of borrowing ~9.1% in Q1FY27 vs 7.7% at AAA-rated Poonawalla Fincorp; Moody\'s Ba3.', 'A structural disadvantage of ~100-150bp against the best-rated NBFCs and banks.'],
      ['Distribution', 'Strong', 'One branch sells gold, MSME and (via the housing arm) home loans in small towns; co-lending with 15 banks.', 'Lets IIFL originate more than its capital could hold.'],
      ['Underwriting record', 'Weak', 'The RBI\'s 2024 findings on assaying, LTV, cash and auctions; microfinance and unsecured losses in FY25-26.', 'The market will not pay a gold-lender multiple until the record is longer.'],
      ['Regulatory standing', 'Moderate', 'Embargo lifted in Sep-2024; new RBI gold-loan rules from Apr-2026 apply to all lenders.', 'A second order would be far more damaging than the first.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive position', source: 'Company presentations; RBI; Jefferies via BusinessToday (10-Sep-2026); GAM Research' },
    { callout: '**Our view:** IIFL has a franchise (reach, cross-sell, co-lending partnerships) but not a moat of the Muthoot kind (lowest cost, longest record, highest trust). Its returns depend on running the gold book cleanly at a ~70% LTV while banks and new NBFCs compete for the same customers. We rate competitive position AMBER.' },
  ],
};

const guidance = {
  id: 'guidance', nav: 'Q1FY27 & guidance', kicker: 'Latest quarter', title: `Q1FY27: profit ₹${n0(Q1.pat)} cr (+${Math.round((Q1.pat / q1y.pat - 1) * 100)}% YoY), and a 3-year plan of ~20% AUM growth and 18-20% ROE`,
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 at a glance (consolidated, ₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27', 'YoY', 'QoQ'], rows: [
      ['AUM', n0(q1y.aum), n0(X.F26.aum), n0(Q1.aum), pc((Q1.aum / q1y.aum - 1) * 100), pc((Q1.aum / X.F26.aum - 1) * 100)],
      ['Net interest income', n0(q1y.nii), n0(q4.nii), n0(Q1.nii), pc((Q1.nii / q1y.nii - 1) * 100), pc((Q1.nii / q4.nii - 1) * 100)],
      ['Off-book income', n0(q1y.offBookIncome), n0(q4.offBookIncome), n0(Q1.offBookIncome), pc((Q1.offBookIncome / q1y.offBookIncome - 1) * 100), pc((Q1.offBookIncome / q4.offBookIncome - 1) * 100)],
      ['Provisions', n0(q1y.provisions), n0(q4.provisions), n0(Q1.provisions), pc((Q1.provisions / q1y.provisions - 1) * 100), pc((Q1.provisions / q4.provisions - 1) * 100)],
      ['Profit (before minorities)', n0(q1y.pat), n0(q4.pat), n0(Q1.pat), pc((Q1.pat / q1y.pat - 1) * 100), pc((Q1.pat / q4.pat - 1) * 100)],
      ['Profit (attributable)', n0(q1y.patAttrib), n0(q4.patAttrib), n0(Q1.patAttrib), pc((Q1.patAttrib / q1y.patAttrib - 1) * 100), pc((Q1.patAttrib / q4.patAttrib - 1) * 100)],
      ['Gross NPA (%)', n1(q1y.gnpa), n1(X.F26.gnpa), n1(Q1.gnpa), '', ''],
    ], source: 'Q1FY27 presentation p4, p7, p11' } },
    { exhibit: { type: 'table', title: 'Management targets vs our forecasts', head: ['Metric', 'Company FY27', 'Company FY28-29', 'GAM FY27E', 'GAM FY28-29E'], rows: [
      ['AUM growth', G.fy27.aumGrowth, `${G.fy28_29.aumCagr} CAGR`, '{{F.aumGrowth.0|pct0}}', '{{F.aumGrowth.1|pct0}} / {{F.aumGrowth.2|pct0}}'],
      ['Credit cost', `${G.fy27.creditCost} (on loans)`, `${G.fy28_29.creditCost} (on loans)`, '{{F.creditCost.0|pct}} of AUM (~1.7% of loans)', '{{F.creditCost.1|pct}} / {{F.creditCost.2|pct}} of AUM'],
      ['ROA', G.fy27.roa, G.fy28_29.roa, '{{F.roa.0|pct}} (on total assets)', '{{F.roa.1|pct}} / {{F.roa.2|pct}}'],
      ['ROE', G.fy27.roe, G.fy28_29.roe, '{{F.roe.0|pct}}', '{{F.roe.1|pct}} / {{F.roe.2|pct}}'],
      ['Off-book share of AUM', G.fy27.offBookShare, G.fy28_29.offBookShare, 'not modelled separately', ''],
    ], source: 'Q1FY27 presentation p20 ("Financial Targets: FY27 & 3-Year Plan"); GAM estimates' } },
    { p: `Our FY27E attributable profit of {{F.patAttrib.0|num}} cr needs ~₹${n0(rest27)} cr a quarter for Q2-Q4, ${pc((rest27 / Q1.patAttrib - 1) * 100)} vs Q1's ₹${n0(Q1.patAttrib)} cr. Q1 was flattered by a low credit cost (~1.05% of AUM annualised) that management expects to run higher for the year (1.5-1.7% of loans); against that, the book should be ~15% bigger on average. The FY27 ROE target of 16-20% is stated "equity raise amount will have impact": a raise would push it to the bottom of the range.` },
  ],
};

const earningsQuality = {
  id: 'earningsquality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: upfront gains on sold loans, a tax dispute and security receipts to watch',
  blocks: [
    { bullets: [
      `**Upfront gains.** Off-book income was ₹${n0(X.F26.offBookIncome)} cr in FY26 (37% of net total income) and ₹${n0(Q1.offBookIncome)} cr in Q1FY27. Part of it is the gain on direct assignment, booked when loans are sold, i.e. profit recognised before the interest is earned. It is lumpy and depends on banks buying.`,
      `**One-offs.** FY25 carried a ₹586.5 cr exceptional loss (Screener other income −₹583 cr); FY26 a ₹20.1 cr Labour Code charge; Q1FY27 a ₹${n0(Math.abs(Q1.fvGain))} cr fair-value loss.`,
      `**Tax.** ${C.callGuidance.tax} (Q1 call); not provided for in our numbers.`,
      `**Security receipts.** ${C.callGuidance.sr}; their carrying value is a judgement until then.`,
      '**Auditors.** Joint statutory auditors Sundaram & Srinivasan and Sharp & Tannan Associates (Annual Report 2025-26); we did not extract the audit report text (gap).',
      '**Book value.** The company reports ₹318.8 a share at Mar-2026; Screener equity ÷ shares gives ₹327 (our model basis). We have not reconciled the ₹8 difference (gap).',
    ] },
    { callout: '**Our view:** AMBER. Nothing we saw is aggressive by NBFC standards, but upfront assignment gains, a large disputed tax demand and security receipts make reported profit less clean than the headline, and the 2024 RBI findings included "lack of transparency in charges being levied to customer accounts".' },
  ],
};

module.exports = { moat, guidance, earningsQuality };
