// HUDCO report, part 3b: asset quality (NPAs, Stage 2, recoveries, coverage, concentration).
const X = require('./HUDCO.ctx');
const { C, SG, n0, n1 } = X;
const kp = fy => C.annualKpis.find(k => k.fy === fy);
const NP = C.npa, ST = SG.stages;
const s2pct = (i, tot) => (ST.totalStage2[i] / tot * 100).toFixed(1);

const quality = {
  id: 'quality', nav: 'Asset quality', kicker: 'Asset quality', title: 'Asset quality: the private-sector NPAs are fully provided; the question now is late-paying state agencies',
  blocks: [
    { p: `HUDCO's bad loans came almost entirely from its brief foray into private infrastructure and real estate. Gross NPAs were ₹3,054 cr (4.03%) in FY21; by Jun-2026 they were ₹1,669 cr (0.96%), and net NPAs ₹82 cr (0.05%) after 95% coverage. What is left is old and fully provided: four consortium accounts in insolvency (NCLT) for ₹1,060 cr, seven suit-filed cases for ₹401 cr and five small others. In FY26 HUDCO resolved 11 long-pending accounts (₹403 cr), wrote off nine (₹13 cr) and recovered ₹403 cr, of which ₹349 cr came from five government agencies. In Q1FY27 there was no new NPA. Every recovery on a fully provided loan is a write-back, which is why HUDCO has reported negative provisions in every year since FY21.` },
    { pair: [
      { type: 'line', title: 'Gross and net NPA (%)', unit: '% of loans', x: ['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], series: [{ name: 'Gross NPA', values: [...['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => kp(y).gnpa), 0.96], fmt: 'n2' }, { name: 'Net NPA', values: [...['FY20', 'FY21', 'FY22', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => kp(y).nnpa), 0.05], fmt: 'n2' }], labels: 'ends', min: 0, max: 4.5, source: 'Company presentations' },
      { type: 'column', title: 'Provisions: write-backs every year since FY21', unit: 'Impairment on financial instruments (₹ crore; negative = write-back)', x: 'fin.labels', from: 'FY20', to: 'FY29E', series: [{ name: 'Impairment', ref: 'fin.provisions', fmt: 'num' }], labels: 'all', source: 'Company P&L; GAM estimates FY27-29E' },
    ] },
    { exhibit: { type: 'table', title: 'The NPA pool, Jun-2026 (all 100% provided)', head: ['Bucket', '₹ crore', 'Accounts', 'Status'], wide: [3], rows: [
      ...NP.pool.map(([k, v, n]) => [k, n0(v), String(n), { 'Consortium projects under NCLT': 'Insolvency resolution; management hopes for ~₹1,100 cr of resolutions in FY27', 'Consortium projects outside NCLT': 'Being resolved with the lead banks', 'Non-consortium under NCLT': 'Insolvency', 'Suit-filed / DRT': 'Debt recovery tribunal; slow' }[k]]),
      ['Government agencies in Stage 3 (Mar-26)', n0(158.29), '–', 'State housing ₹31 cr, urban infrastructure ₹128 cr; recoveries from agencies were ₹349 cr in FY26'],
    ], source: 'Q1FY27 presentation p22; AR FY2025-26 note 10(a)' } },
    { h: 'The new watch item: Stage 2' },
    { p: `Stage 2 means a loan is 31-90 days overdue. HUDCO's Stage 2 rose from ₹4,079 cr (${s2pct(0, 92654)}% of loans) at 1-Apr-2024 to ₹11,852 cr (${s2pct(1, 124828)}%) at Mar-25 and ₹13,924 cr (${s2pct(2, 160724)}%) at Mar-26. Almost all of it is government: ₹10,017 cr in state housing agencies (24% of the government housing book) and ₹3,906 cr in urban infrastructure. The annual report puts loans overdue under the MoU measure at 1.51% of loans. State agencies often pay late when budget releases are delayed, and they have historically paid in the end; HUDCO's entire expected-loss provision on government loans (all stages) is only ~₹103 cr. But a 24% Stage 2 ratio in one segment is high, it is rising, and it is not discussed in the presentations.` },
    { exhibit: { type: 'table', title: 'Stage-wise gross loans (₹ crore)', head: ['Segment', 'Stage 1', 'Stage 2', 'Stage 3', 'Stage 2 share'], rows: ST.rows.flatMap(([seg, a, b, c]) => [[`${seg}, FY24 / FY25 / FY26`, `${n0(a[0])} / ${n0(b[0])} / ${n0(c[0])}`, `${n0(a[1])} / ${n0(b[1])} / ${n0(c[1])}`, `${n0(a[2])} / ${n0(b[2])} / ${n0(c[2])}`, `${(c[1] / (c[0] + c[1] + c[2]) * 100).toFixed(1)}% (FY26)`]]), source: 'AR FY2025-26 note 10(a); FY24 = opening balance at 1-Apr-2024' } },
    { exhibit: { type: 'table', title: 'Concentration', head: ['Measure', 'Mar-25', 'Mar-26'], rows: [
      ['20 largest borrowers, % of advances', '77.98%', '74.11%'],
      ['20 largest borrowers, % of exposure (incl. undrawn)', '70.89%', '75.70%'],
      ['Top four NPA accounts (₹ cr)', '1,235', '1,082'],
      ['Single-party limit (NBFC-IFC)', '30% of Tier 1', '30% of Tier 1; zero-risk-weight state exposures exempt'],
    ], source: 'AR FY2025-26 note 41. State-wise exposure is not disclosed (gap).' } },
    { callout: `**Our view:** the old problem is solved and provided for; the upside from it is ~₹1,100 cr of possible write-backs (in our bull case, not our base). The new risk is not default but delay: a state that stops paying for a few quarters would turn Stage 2 into Stage 3 and force provisions, and HUDCO has ~75% of its loans with 20 borrowers. We model no write-backs in FY27E and a credit cost of 3-5bp from FY28E; the bear case assumes 30bp more a year.` },
  ],
};

module.exports = { quality };
