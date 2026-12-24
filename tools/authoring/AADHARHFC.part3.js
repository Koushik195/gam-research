// Aadhar Housing Finance report, part 3: franchise and AUM growth, spread and NIM, asset quality and credit cost.
const X = require('./AADHARHFC.ctx');
const { C, SG, n0, n1, n2, pc, Q1, PL } = X;
const QS = SG.quarterly.filter(q => q.q >= 'Q1FY26'), ST = SG.stages;
const s3 = k => ST[k].s3 / (ST[k].s1 + ST[k].s2 + ST[k].s3) * 100, s2 = k => ST[k].s2 / (ST[k].s1 + ST[k].s2 + ST[k].s3) * 100;
const cc = i => Math.round(X.fin.creditCost[i] * 100) / 100;
const cov = k => ST[k].ecl3 / ST[k].s3 * 100;

const franchise = {
  id: 'franchise', nav: 'Franchise & AUM growth', kicker: 'Franchise', title: 'Franchise: ~20% growth from more branches in smaller towns, not from bigger loans',
  blocks: [
    { p: `AUM grew from ₹${n0(SG.annual[0].total)} cr in Mar-2023 to ₹${n0(SG.annual.at(-1).total)} cr in Mar-2026 (21% a year) and to ₹${n0(Q1.aum)} cr in Jun-2026 (+${Q1.aumGrowthYoY}% YoY, +${Q1.aumGrowthQoQ}% QoQ). Disbursements rose 17% in FY26 to ₹9,556 cr, with a record ₹3,087 cr in Q4. Growth comes mainly from branch expansion (523 branches in Mar-2024, 626 in Mar-2026, plan ~750 by FY28) and from new branches reaching normal productivity in 9-15 months. Balance-transfer outflow (customers refinancing elsewhere) eased to ~5.6% in FY26 (ICICI Direct, May-2026).` },
    { pair: [
      { type: 'column', title: 'AUM added each quarter: ₹800-1,800 cr; Q4 is always the biggest', unit: 'AUM at quarter-end (₹ crore)', x: QS.map(q => q.q), series: [{ name: 'AUM', values: QS.map(q => q.total), fmt: 'num' }], labels: 'all', min: 20000, source: 'Q1FY27 presentation p8; Emkay (1-Aug-2026) for Q2-Q3FY26' },
      { type: 'line', title: 'AUM growth has settled at ~20%', unit: 'AUM growth (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'AUM growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Company; GAM estimates' },
    ] },
    { p: 'The Q1FY27 slowdown is partly accounting. From Q1FY27 Aadhar counts a disbursement when the cheque is realised, not when it is handed over; on the new basis Q1 disbursements were ₹2,036 cr, on the old basis ₹2,359 cr (+19% YoY). Management kept its FY27 guidance (AUM ~20%, disbursements +17-18% for the year and 20%+ in Q2-Q4). We model AUM growth of {{F.aumGrowth.0|pct}} in FY27E, a point below guidance, then {{F.aumGrowth.1|pct}} and {{F.aumGrowth.2|pct}}.' },
    { callout: '**Our view:** this is a branch-led, granular franchise; no single state is more than ~15% of AUM. Growth of ~20% is credible because it needs only ~50 new branches a year and steady productivity. Faster growth would require bigger tickets or more LAP, which management is deliberately rationing.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread: held at 5.7-6.0% for five years; management will not go below 5.5%',
  blocks: [
    { p: `Aadhar\'s portfolio yield on its own loans was 13.5% at Jun-2026 and its cost of borrowing 7.7%: a 5.8% spread, after a 15bp cut in its prime lending rate in Feb-2026. The spread has stayed between 5.7% and 6.0% since FY22, through the 2022-24 rate rises and the 2025-26 cuts, because 73% of assets and 78% of borrowings float and Aadhar passes on changes with a lag. Management says it "will not go below" a 5.5% spread. On our AUM basis (which includes assigned loans and the capital that funds a quarter of the book) NII was {{fin.nim.7|pct}} of average AUM in FY26.` },
    { exhibit: { type: 'table', title: 'Margin build on average AUM (%)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Interest income ÷ AUM (yield)', '{{fin.yieldOnAum.5|pct}}', '{{fin.yieldOnAum.6|pct}}', '{{fin.yieldOnAum.7|pct}}', '{{F.yieldOnAum.0|pct}}', '{{F.yieldOnAum.1|pct}}', '{{F.yieldOnAum.2|pct}}'],
      ['Cost of funds (on borrowings)', '{{fin.costOfFunds.5|pct}}', '{{fin.costOfFunds.6|pct}}', '{{fin.costOfFunds.7|pct}}', '{{F.costOfFunds.0|pct}}', '{{F.costOfFunds.1|pct}}', '{{F.costOfFunds.2|pct}}'],
      ['NII ÷ AUM (NIM)', '{{fin.nim.5|pct}}', '{{fin.nim.6|pct}}', '{{fin.nim.7|pct}}', '{{F.nim.0|pct}}', '{{F.nim.1|pct}}', '{{F.nim.2|pct}}'],
      ['Fees and assignment income ÷ AUM', '{{fin.feePct.5|pct}}', '{{fin.feePct.6|pct}}', '{{fin.feePct.7|pct}}', '{{F.feePct.0|pct}}', '{{F.feePct.1|pct}}', '{{F.feePct.2|pct}}'],
      ['Net total income ÷ AUM', '{{fin.ntiPct.5|pct}}', '{{fin.ntiPct.6|pct}}', '{{fin.ntiPct.7|pct}}', '{{F.ntiPct.0|pct}}', '{{F.ntiPct.1|pct}}', '{{F.ntiPct.2|pct}}'],
    ], source: 'Company, Screener.in; GAM estimates. Yields on AUM are lower than the company\'s 13.5% portfolio yield because ~19% of AUM is assigned (its interest belongs to the buying bank).' } },
    { p: `Fees matter more than at a prime lender: ₹${n0(PL.FY26.nonInterest)} cr of processing fees, insurance commission and other charges plus ₹${n0(PL.FY26.assignmentIncome)} cr of upfront gains on loans assigned to banks in FY26, together {{fin.feePct.7|pct}} of AUM and ~${Math.round((PL.FY26.nonInterest + PL.FY26.assignmentIncome) / (PL.FY26.totalIncome - PL.FY26.financeCost) * 100)}% of net total income. The assignment gain depends on banks\' appetite for priority-sector loans; we model fees at 1.40% of AUM, below FY25-26.` },
    { callout: '**Our view:** margins are a strength and are defended deliberately: the urban book yields 11.5-12%, emerging markets 14-14.8%, and the mix is being tilted to the latter. We model yield on AUM drifting from {{fin.yieldOnAum.7|pct}} to {{F.yieldOnAum.2|pct}} by FY29E and NIM from {{fin.nim.7|pct}} to {{F.nim.2|pct}}. The risk is competition in urban markets, not funding costs.' },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: 1.1-1.4% gross NPA and ~25bp of losses on a low-income book',
  blocks: [
    { p: `Gross NPA (Stage 3) was ${Q1.gnpa}% in Jun-2026, up from 1.08% in Mar-2026 and down from 1.40% (stage-3 share) a year earlier; Stage 2 (30-90 days overdue) was ${n1(s2('jun26'))}% vs ${n1(s2('jun25'))}% a year earlier. NPAs rise every first quarter and fall in the fourth as collections catch up. Provisions cover ${n1(cov('jun26'))}% of Stage 3 and total ECL is 1.2% of loans. Coverage looks low, but the loans are secured on self-occupied homes at ~60% loan-to-value, so loss given default is small: credit costs were {{fin.creditCost.6|n2}}% of average AUM in FY25 and {{fin.creditCost.7|n2}}% in FY26.` },
    { pair: [
      { type: 'column', title: 'Stage 3 rose in Q1FY27 as it does every first quarter', unit: 'Share of gross loans (%)', x: ['Jun-25', 'Mar-26', 'Jun-26'], series: [{ name: 'Stage 2', values: ['jun25', 'mar26', 'jun26'].map(k => Math.round(s2(k) * 100) / 100), fmt: 'n2' }, { name: 'Stage 3', values: ['jun25', 'mar26', 'jun26'].map(k => Math.round(s3(k) * 100) / 100), fmt: 'n2' }], labels: 'all', source: 'Q1FY27 presentation p41 (ECL table)' },
      { type: 'column', title: 'Credit cost: ~25bp a year; Q1FY27 annualised ~41bp', unit: 'Provisions ÷ average AUM (%)', x: ['FY24', 'FY25', 'FY26', 'Q1FY27 (ann.)', 'FY27E'], series: [{ name: 'Credit cost', values: [cc(5), cc(6), cc(7), Math.round(PL.Q1FY27.credit * 4 / ((30571 + Q1.aum) / 2) * 10000) / 100, Math.round(X.F.creditCost[0] * 100) / 100], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27 (ann.)', source: 'Company; GAM estimates' },
    ] },
    { p: `Management guides FY27 credit cost of 23-25bp and gross NPA back to ~1.1% by Mar-2027; early-bucket bounce rates were stable in Q1 (1+ days past due ~7%, per Emkay). We model {{F.creditCost.0|n2}}% of AUM for FY27E, slightly above the guided range after the Q1 spike, and {{F.creditCost.1|n2}}% thereafter.` },
    { callout: '**Our view:** the record is genuinely good for this customer segment, and the business stayed profitable through the DHFL failure and Covid (FY21 profit ₹340 cr, up 80%). But the book has never been through a serious downturn in informal incomes at today\'s size, and 45% of borrowers are self-employed. Our bear case doubles credit cost to ~0.5% of AUM; even then the company stays solidly profitable.' },
  ],
};

module.exports = { franchise, spread, quality };
