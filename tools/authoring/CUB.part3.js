// City Union Bank report, part 3: franchise and loan mix, spread and NIM, asset quality and credit cost.
const X = require('./CUB.ctx');
const { F, fin, fi, n0, n1, n2, pc, Q1, AK, QK, SG } = X;
const Qs = SG.quarterly, keys = SG.keys, names = SG.names;
const QN = Qs.find(q => q.q === 'Q1FY27'), Q0 = Qs.find(q => q.q === 'Q1FY26');
const yoy = k => Math.round((QN[k] / Q0[k] - 1) * 1000) / 10;
const AKn = AK.filter(r => r.gnpa != null && r.fy >= 'FY20');
const nimQ1 = Q1.nii * 4 / ((fin.aum[fi('FY26')] + Q1.netAdvances) / 2) * 100;

const franchise = {
  id: 'franchise', nav: 'Franchise & loan mix', kicker: 'Loans', title: 'Gold is the growth engine (non-agri gold +56% in a year); MSME, the core, grows ~15%',
  blocks: [
    { pair: [
      { type: 'stacked', title: 'Gross advances by sector: +25% in a year', unit: '₹ \'000 crore', x: Qs.map(q => q.q), series: keys.slice(0, 5).map(k => ({ name: names[k], values: Qs.map(q => Math.round(q[k] / 100) / 10), fmt: 'n1' })).concat([{ name: 'Other corporate', values: Qs.map(q => Math.round((q.nbfc + q.lbe + q.large + q.other) / 100) / 10), fmt: 'n1', color: '#8c8c8c' }]), minLabel: 4, source: 'Q1FY27 presentation p22' },
      { type: 'hbar', title: 'Non-agri gold and commercial real estate lead growth', unit: 'Growth YoY to Jun-2026 (%)', x: keys.map(k => names[k]), series: [{ name: 'YoY', values: keys.map(yoy), fmt: 'pct' }], labels: 'all', source: 'Q1FY27 presentation p22' },
    ] },
    { p: `MSME loans (₹${n0(QN.msme)} cr, ${n1(QN.msme / QN.total * 100)}% of gross advances) grew ${yoy('msme')}% YoY. Management blames lower utilisation of sanctioned limits (70% vs a usual 73-74%) and ~₹900 cr a month of repayments, and says MSME will grow 2-3% above the system; average MSME disbursement is ~₹3,500 cr a quarter. Gold loans (agricultural jewel loans inside "agriculture" plus non-agri gold) are ~${n0(Q1.goldShare)}% of advances: non-agri gold grew ${yoy('goldNonAgri')}%. The plan is to hold gold at 31-32%, MSME at 55-60% and secured retail at ~10%; loans sourced through agents (DSAs) stay at 1-2% of the book.` },
    { callout: '**So what:** CUB\'s recent growth has leaned on gold, which is safe (62% average loan-to-value; 78% even after a 20% fall in gold prices) but competitive and tied to gold prices. For growth to stay at ~20% without the gold share rising, MSME has to accelerate, which it did not in Q1. We model {{F.aumGrowth.0|pct}} for FY27, below the 25% Q1 run-rate.' },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'A stable 3.6-4.0% NIM since FY20; guided slightly lower from here',
  blocks: [
    { pair: [
      { type: 'line', title: 'Our basis: yield on advances vs cost of funds', unit: 'Interest earned ÷ avg advances; interest expended ÷ avg (deposits + borrowings); NII ÷ avg advances (%)', x: 'fin.labels', from: 'FY18', to: 'FY29E', series: [{ name: 'Yield on advances', ref: 'fin.yieldOnAum', fmt: 'pct' }, { name: 'Cost of funds', ref: 'fin.costOfFunds', fmt: 'pct' }, { name: 'NII ÷ advances', ref: 'fin.nim', fmt: 'pct' }], labels: 'ends', min: 3, max: 14, source: 'Screener.in, company; GAM estimates' },
      { type: 'column', title: 'Company NIM: 3.60% (FY25) to 3.78% (Q1FY27)', unit: 'NIM on interest-earning assets (%), company basis', x: [...AK.filter(r => r.nimCo && r.fy >= 'FY20').map(r => r.fy), 'Q1FY27'], series: [{ name: 'NIM', values: [...AK.filter(r => r.nimCo && r.fy >= 'FY20').map(r => r.nimCo), Q1.nimCo], fmt: 'n2' }], labels: 'all', highlight: 'Q1FY27', source: 'Q4FY26 presentation p8; Q1FY27 presentation p9' },
    ] },
    { p: `CUB's reported NIM has stayed between 3.6% and 4.0% in every year since FY20 (3.74% in FY26, 3.78% in Q1FY27). Yield on advances was 9.79% in Q1 (9.80% in Q4FY26), helped by gold-loan yields up 20-25bp in a year; cost of deposits eased to 5.56% on repricing, but borrowing costs rose (₹94 cr in Q1 vs ₹73 cr in Q4) and management expects deposit costs to rise ~5bp, so it guides NIM to 3.65-3.70% "in the next few quarters". About ₹700 cr was parked in mutual funds in Q1, moving ₹12 cr of income from interest to other income.` },
    { p: `On our basis (all interest income ÷ average net advances, because the engine has one asset line) NII was ${n2(fin.nim[fi('FY26')])}% of average advances in FY26 and ${n2(nimQ1)}% annualised in Q1FY27. We forecast {{F.nim.0|pct}} / {{F.nim.1|pct}} / {{F.nim.2|pct}}: yield {{F.yieldOnAum.0|pct}} drifting to {{F.yieldOnAum.2|pct}}, cost of funds held at {{F.costOfFunds.0|pct}} (Q1 annualised 5.54%), which matches the guided ~5-10bp squeeze. The bear case takes another 15bp off yields.` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Twelve quarters of falling NPAs; the clean-up is done, the provision cushion is moderate',
  blocks: [
    { pair: [
      { type: 'line', title: 'GNPA 1.73%, NNPA 0.61% at Jun-2026', unit: 'Gross and net NPA (% of advances)', x: [...AKn.map(r => r.fy), 'Q1FY27'], series: [{ name: 'GNPA', values: [...AKn.map(r => r.gnpa), Q1.gnpa], fmt: 'n2' }, { name: 'NNPA', values: [...AKn.map(r => r.nnpa), Q1.nnpa], fmt: 'n2' }], labels: 'all', min: 0, max: 6, source: 'Q4FY26 presentation p8; Q1FY27 presentation p27' },
      { type: 'column', title: 'Slippage ratio: 3% (FY21-23) to 1.1% (FY26)', unit: 'New NPAs ÷ gross advances (%), company', x: AK.filter(r => r.slippage).map(r => r.fy), series: [{ name: 'Slippage', values: AK.filter(r => r.slippage).map(r => r.slippage), fmt: 'n2' }], labels: 'all', source: 'Q4FY26 presentation p8; Q1FY27 presentation p27' },
    ] },
    { p: `Gross NPAs were ₹${n0(Q1.gnpaCr)} cr (${Q1.gnpa}%) and net NPAs ₹${n0(Q1.nnpaCr)} cr (${Q1.nnpa}%) at Jun-2026; both have fallen for 12 straight quarters. New bad loans in Q1 were ₹${Q1.slippagesCr} cr against ₹${Q1.recoveriesCr} cr of recoveries, and loans overdue 1-90 days (SMA-0/1/2) were ${Q1.smaTotal}% of advances, down from 10.78% in Sep-2024. Management guides FY27 slippages of ₹700-750 cr (1.2-1.3%) and a steady-state credit cost of ~0.40%. Restructured standard loans are down to ₹${Q1.restructuredCr} cr (0.66%).` },
    { p: 'Two caveats. First, CUB\'s reported "credit cost" (0.04% in FY26) is net of recoveries from written-off loans; actual provisions were ₹343 cr, 0.58% of average advances, and recoveries sit in other income. Second, provision cover excluding technical write-offs is 65% (85% including them), improved every quarter but below larger private banks. ECL from 1-Apr-2027 needs ~0.45% of loans (~₹300 cr) by the bank\'s estimate, a ~65bp hit to capital adequacy that CUB can absorb. We hold credit cost at {{F.creditCost.0|pct}} of advances for FY27-29E; the bear case adds 40bp.' },
    { exhibit: { type: 'table', title: 'Asset-quality markers', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['Gross NPA (%)', '2.99', '1.91', '1.73'], ['Net NPA (%)', '1.20', '0.68', '0.61'], ['Slippages (₹ cr)', 'n.d.', '199', '195'],
      ['SMA-0+1+2 (% of advances)', '7.12', '2.47', '2.85'], ['SMA-2 (% of advances)', '1.59', '0.72', '0.90'],
      ['PCR excl. / incl. technical write-offs', '61% / 79%', '65% / 84%', '65% / 85%'], ['Provisions (₹ cr)', '70', '120', '78'],
    ], source: 'Q1FY27 presentation p9-12, p27; Q4FY26 and Q1FY27 calls; PL (29-Jul-2026)' } },
  ],
};

module.exports = { franchise, spread, quality };
