// Aadhar Housing Finance report, part 4c: Q1FY27 results and guidance, earnings quality.
const X = require('./AADHARHFC.ctx');
const { F, n0, n1, pc, Q1, PL, GD } = X;
const q = PL.Q1FY27, p = PL.Q1FY26;
const g = (a, c) => pc((a / c - 1) * 100);
const nti = o => o.totalIncome - o.financeCost;
const assignShare = PL.FY26.assignmentIncome / PL.FY26.pbt * 100;
const rest = (F.pat[0] - q.pat) / 3;

const guidance = {
  id: 'guidance', nav: 'Q1FY27 and guidance', kicker: 'Latest quarter', title: 'Q1FY27: profit +19% on AUM +18%; a seasonal credit-cost spike; guidance kept at ~20%',
  blocks: [
    { exhibit: { type: 'table', title: 'Q1FY27 results (₹ crore)', head: ['', 'Q1FY27', 'Q1FY26', 'YoY', 'Comment'], wide: [4], rows: [
      ['Total income', n0(q.totalIncome), n0(p.totalIncome), g(q.totalIncome, p.totalIncome), `Incl. ₹${n0(q.assignmentIncome)} cr upfront assignment income`],
      ['Finance cost', n0(q.financeCost), n0(p.financeCost), g(q.financeCost, p.financeCost), 'Cost of borrowing 7.7%'],
      ['Net total income', n0(nti(q)), n0(nti(p)), g(nti(q), nti(p)), 'Spread 5.8%, flat'],
      ['Operating expenses', n0(q.opex), n0(p.opex), g(q.opex, p.opex), `Incl. ₹${q.esopCharge} cr ESOP charge; cost-to-income ${Q1.costToIncome}% (${Q1.costToIncomeExEsop}% without it)`],
      ['Credit costs', n0(q.credit), n0(p.credit), g(q.credit, p.credit), '~41bp of AUM annualised; seasonal'],
      ['Profit before tax', n0(q.pbt), n0(p.pbt), g(q.pbt, p.pbt), ''],
      { hl: true, cells: ['**Net profit**', `**${n0(q.pat)}**`, `**${n0(p.pat)}**`, `**${g(q.pat, p.pat)}**`, `ROA ${Q1.roa}%, ROE ${Q1.roe}% (company)`] },
      ['AUM (₹ cr)', n0(Q1.aum), n0(26524), g(Q1.aum, 26524), `+${Q1.aumGrowthQoQ}% QoQ`],
      ['Gross NPA (%)', `${Q1.gnpa}%`, '1.40%', '−9bp', 'Mar-26: 1.08%'],
    ], source: 'Q1FY27 presentation p5, p39, p41 (31-Jul-2026); call transcript (4-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Guidance (Jul-2026) vs our model', head: ['Item', 'Guidance', 'GAM model'], wide: [1, 2], rows: [
      ['AUM growth FY27', '~20% (PAT ~20%; disbursements +17-18%, 20%+ in Q2-Q4)', '{{F.aumGrowth.0|pct}}'],
      ['Credit cost FY27', '23-25bp; GNPA ~1.1% by Mar-27', '{{F.creditCost.0|n2}}% of average AUM'],
      ['Spread', 'Above 5.5% (5.8% at Jun-26)', 'Yield on AUM {{F.yieldOnAum.0|pct}}; cost of funds {{F.costOfFunds.0|pct}}'],
      ['Cost ratios', 'Cost-to-income −30-40bp a year; cost-to-AUM −6-7bp a year', 'Cost-to-income {{F.costToIncome.0|pct}} → {{F.costToIncome.2|pct}}; opex ÷ AUM −5bp a year'],
      ['Returns', 'ROA 4.3-4.4% steady state; ROE ~17% in a couple of years', 'ROA {{F.roa.0|pct}}; ROE {{F.roe.0|pct}} → {{F.roe.2|pct}}'],
      ['Medium term', '₹50,000 cr AUM by FY29; ~750 branches by FY28', 'FY29E AUM ₹{{F.aum.2|num}} cr'],
    ], source: 'Q4FY26 and Q1FY27 calls (5-May and 31-Jul-2026); ICICI Direct (6-May-2026) for branches; GAM Research' } },
    { p: `Our FY27E profit of ₹{{F.pat.0|num}} cr (+{{F.patGrowth.0|pct}}) needs ~₹${n0(rest)} cr a quarter for the rest of the year against ₹${n0(q.pat)} cr in Q1 (${pc((rest / q.pat - 1) * 100)}), which is normal seasonality: Q4FY26 profit was ₹311 cr, 31% above Q1FY26\'s ₹237 cr.` },
    { callout: '**So what:** nothing in Q1 changes the story. The quarter was in line on profit and spread and weak on two seasonal items (disbursements, credit cost) that management expects to reverse. Q2 is the test: if disbursement growth does not reach ~20% on the new counting basis, FY27 AUM growth will land nearer 17-18%.' },
  ],
};

const earningsQuality = {
  id: 'earnings-quality', nav: 'Earnings quality', kicker: 'Accounting', title: 'Earnings quality: clean audit; watch the upfront assignment gains',
  blocks: [
    { exhibit: { type: 'table', title: 'Accounting checks', head: ['Item', 'What we found', 'Verdict'], wide: [1], rows: [
      ['Audit', 'Joint auditors S.R. Batliboi & Associates and Kirtane & Pandit; FY26 report without qualifications or adverse remarks; no fraud reported. N.M. Raiji & Co. replaces Kirtane & Pandit from FY27 (rotation).', 'Clean'],
      ['Upfront gain on assignment', `Under Ind AS the present value of the excess interest on loans sold to banks is booked upfront: ₹${n0(PL.FY26.assignmentIncome)} cr in FY26 (~${Math.round(assignShare)}% of PBT), ₹${n0(PL.Q1FY27.assignmentIncome)} cr in Q1FY27. The cash comes over the loans\' life.`, 'Watch: lifts reported profit when assignments grow; volume depends on banks\' demand for priority-sector loans'],
      ['Disbursement recognition', 'Moved from cheque handover to cheque realisation in Q1FY27; Q1 disbursements were ₹2,036 cr on the new basis, ~14% below the ₹2,359 cr on the old basis.', 'More conservative; makes Q1 growth look weaker'],
      ['Exceptional item', 'FY26: ₹15.9 cr Labour Code past-service cost (₹12.4 cr after tax); reported PAT ₹1,096 cr vs ₹1,108 cr before it. Screener EPS ₹25.15 is on reported profit; we use reported.', 'Small, one-off'],
      ['ESOP cost', '₹13.5 cr in Q4FY26, ₹14.0 cr in Q1FY27 for the Jan-2026 grant; expensed through staff cost.', 'Recurring for the vesting period; included in our opex'],
      ['Provision coverage', `Stage 3 coverage ${Q1.pcrStage3}%, total ECL 1.2% of loans: low for an NPA ratio of ${Q1.gnpa}%, adequate given ~60% loan-to-value on self-occupied homes.`, 'Acceptable; a housing-price fall would test it'],
    ], source: 'Annual Report FY2025-26 (directors\' report items 25-26); Q4FY26 and Q1FY27 presentations; GAM Research' } },
    { callout: '**Accounting flag: AMBER.** Nothing is wrong, but ~14% of pre-tax profit is an upfront, non-cash gain on loan sales whose volume the company chooses, and coverage of bad loans is thin. Both are standard for Indian affordable HFCs; both would flatter profit in a year when assignments rise or collateral values fall.' },
  ],
};

module.exports = { guidance, earningsQuality };
