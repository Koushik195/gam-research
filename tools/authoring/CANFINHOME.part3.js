// Can Fin Homes report, part 3: franchise and growth (disbursements vs run-down, mix), spread and NIM, asset quality.
const X = require('./CANFINHOME.ctx');
const { C, SG, F, n0, n1, n2, pc, Q1, G27 } = X;
const QK = C.quarterlyKpis, AK = C.annualKpis, SQ = SG.quarterly;

const franchise = {
  id: 'franchise', nav: 'Franchise & growth', kicker: 'The central question', title: 'Disbursements are booming; the book is not, because borrowers leave as fast as they arrive',
  blocks: [
    { p: `Can Fin disbursed a record ₹10,531 cr in FY26 (+23%) and ₹${n0(Q1.disbursements)} cr in Q1FY27 (+29%). New branches opened since 2023 (₹299 cr in Q1) and a sales team that did not exist in FY24 (₹276 cr) added a fifth of the quarter's lending. Yet the book grew only 1.8% in the quarter, because ₹${n0(Q1.runDown)} cr (4.40% of the opening book) ran off: scheduled repayments, prepayments, ~₹408 cr of balance transfers to other lenders, and closures from borrowers' own funds or property sales. Management had expected the move to quarterly reset to slow balance transfers; it has not.` },
    { pair: [
      { type: 'column', title: 'Disbursements up 29%, net addition small', unit: 'Q1FY27 (₹ crore)', x: ['Opening book', 'Disbursements', 'Run-down', 'Closing book'], series: [{ name: '₹ cr', values: [42209, Q1.disbursements, -Q1.runDown, Q1.aum], fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p44' },
      { type: 'column', title: 'Quarterly disbursements: rising every quarter of FY26', unit: 'Disbursements (₹ crore)', x: QK.map(q => q.q), series: [{ name: 'Disbursements', values: QK.map(q => q.disbursements), fmt: 'num' }], labels: 'all', source: 'Q1FY27 presentation p44' },
    ] },
    { exhibit: { type: 'table', title: 'Growth arithmetic: what 14% needs', head: ['', 'FY25', 'FY26', 'FY27 guidance', 'GAM FY27E'], rows: [
      ['Disbursements (₹ cr)', '8,568', '10,531', n0(G27.disbursements), '~12,700'],
      ['Run-down (₹ cr)', '~5,350', '~6,540', `~${n0(G27.rundown)}`, '~7,200'],
      ['AUM growth', `${n1((AK[5].aum / AK[4].aum - 1) * 100)}%`, `${n1((AK[6].aum / AK[5].aum - 1) * 100)}%`, `~${G27.aumGrowth}%`, '{{F.aumGrowth.0|pct}}'],
    ], source: 'Annual Report FY2025-26; Q4FY26 and Q1FY27 calls; run-down = opening + disbursements − closing; GAM estimates' } },
    { p: 'Mix is shifting slowly toward higher-yield loans. Self-employed borrowers rose from 30% to 32% of the book in a year; Roadmap-2028 targets 35% self-employed and a larger share of non-housing loans (top-ups, loans against property, plots) by Mar-2028. Self-employed loans earn ~0.5 percentage point more. This is a deliberate, small move toward the affordable lenders\' model; it raises yield a little and credit risk a little.' },
    { exhibit: { type: 'table', title: 'Loan book by borrower type (₹ crore)', head: ['', ...SQ.map(q => q.q)], rows: [
      ['Salaried & professionals', ...SQ.map(q => n0(q.salaried))],
      ['Self-employed', ...SQ.map(q => n0(q.senp))],
      ['Self-employed share', ...SQ.map(q => `${n1(q.senp / q.total * 100)}%`)],
      ['Total', ...SQ.map(q => n0(q.total))],
    ], source: 'Q1FY27 presentation p35 (staff loans included in the total)' } },
  ],
};

const spread = {
  id: 'spread', nav: 'Spread & NIM', kicker: 'Margins', title: 'Spread and NIM: near a peak, held up by cheaper borrowing',
  blocks: [
    { p: `In FY26 Can Fin moved most of its book from annual to quarterly rate resets (annual-reset loans fell from 67% of AUM in Q1FY26 to 13% in Q1FY27) and passed the RBI's cuts to borrowers faster. Loan yield fell from 10.09% to 9.81%; but 70% of borrowings float on repo, T-bill and G-sec benchmarks, so cost of borrowing fell faster, from 7.47% to 6.98%. The spread widened from 2.62% to 2.83% and NIM from 3.64% to 3.81%. Management guides 2.75% spread and 3.75% NIM "on a conservative basis" and says it is "confident that the NIM will be maintained at 3.81% plus". The risk is on the funding side: new bank loans now cost 7.25-7.5% against 6.95% a year ago.` },
    { pair: [
      { type: 'line', title: 'Spread widened 21bp in a year', unit: 'Spread and NIM (%), company basis, quarterly', x: QK.map(q => q.q), series: [{ name: 'Spread', values: QK.map(q => q.spread), fmt: 'n2' }, { name: 'NIM', values: QK.map(q => q.nim), fmt: 'n2' }], labels: 'ends', min: 2, max: 4.5, source: 'Q1FY27 presentation p25, p39 (Q2-Q3FY26 NIM not in our sources)' },
      { type: 'line', title: 'Our model: NIM slips from FY26\'s high', unit: 'NII ÷ average loan book (%)', x: 'fin.labels', from: 'FY23', to: 'FY29E', series: [{ name: 'NIM (model)', ref: 'fin.nim', fmt: 'pct' }], labels: 'all', min: 3, max: 4.5, source: 'Screener.in, company; GAM estimates' },
    ] },
    { callout: `**Our assumption:** interest income at {{F.yieldOnAum.0|pct}} of average AUM (10.38% in FY26, ~10.2% in Q1FY27 annualised) and cost of funds at {{F.costOfFunds.0|pct}}-{{F.costOfFunds.2|pct}} (6.97% in FY26). That gives NIM on our basis of {{F.nim.0|pct}} in FY27E, ~10bp below FY26, and flat after. Every 10bp of NIM is ~₹${n0(F.avgAum[1] * 0.001 * 0.79)} cr of FY28E profit (~${n1(F.avgAum[1] * 0.001 * 0.79 / F.pat[1] * 100)}%).` },
  ],
};

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: bad loans below 1%, the stress pool shrinking',
  blocks: [
    { p: `Gross NPA was ${Q1.gnpa}% (₹${Q1.gnpaCr} cr) and net NPA ${Q1.nnpa}% in Jun-2026. More telling is the "delinquency pool" the company discloses (all loans with any overdue, SMA-0 to NPA): it fell from ₹3,979 cr (10.26% of the book) in Jun-2025 to ₹${n0(Q1.delinquencyPool)} cr (${Q1.delinquencyPct}%) in Jun-2026, after a bout of stress in Karnataka and Telangana in FY24-25. Total provisions are ₹${Q1.totalProvisions} cr (1.2% of loans), including a ₹${Q1.managementOverlay} cr management overlay and ₹${Q1.restructuredProvision} cr for restructured loans; Stage 3 coverage including the overlay is ${Q1.pcrInclOverlay}%. Cumulative technical and credit write-offs are small (the MD put them at ~₹20 cr over 20-25 years, plus ₹50-60 cr of fraud accounts still carried as NPA with 100% provisions).` },
    { pair: [
      { type: 'line', title: 'Delinquency pool: 10.3% of the book to 8.0% in a year', unit: 'Loans with any overdue ÷ loan book (%)', x: QK.map(q => q.q), series: [{ name: 'Delinquency pool', values: QK.map(q => q.delinquencyPct), fmt: 'n2' }], labels: 'all', min: 6, max: 11, source: 'Q1FY27 presentation p40' },
      { type: 'column', title: 'Credit cost: 0.1-0.3% of loans for six years', unit: 'Provisions ÷ average loan book (%)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Credit cost', ref: 'fin.creditCost', fmt: 'n2' }], labels: 'all', source: 'Annual Report FY2025-26 p13; GAM estimates' },
    ] },
    { callout: `**Our assumption:** credit cost {{F.creditCost.0|n2}}% of average AUM in FY27E rising to {{F.creditCost.2|n2}}% by FY29E, above the ~10bp guidance and the FY26 actual (0.10%) because the mix shifts toward self-employed and non-housing loans. Even a doubling to ~0.3% (the bear case) would cut FY28E profit by only ~${n1(F.avgAum[1] * 0.0015 * 0.79 / F.pat[1] * 100)}%: in this business growth and margin matter far more than losses.` },
  ],
};

module.exports = { franchise, spread, quality };
