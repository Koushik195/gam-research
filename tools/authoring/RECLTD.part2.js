// REC Ltd report, part 2: what the company does, history and corporate actions. Industry and tailwinds in part2b.
const X = require('./RECLTD.ctx');
const { C, SG, n0, n1, pc, Q1, F26 } = X;
const LB = SG.loanBook, jn = LB.periods.indexOf('Jun-26');

const business = {
  id: 'business', nav: 'What REC does', kicker: 'Company', title: 'A government-owned bank for the power sector: it borrows at AAA rates and lends mostly to state utilities',
  blocks: [
    { p: `REC (formerly Rural Electrification Corporation) was set up in 1969 to finance village electrification. Today it is a non-deposit-taking NBFC, registered with the RBI as an infrastructure finance company, and a "Maharatna" central public-sector enterprise. Since March 2019 it has been a subsidiary of Power Finance Corporation (PFC), which bought the government's 52.63% for ₹14,500 cr. REC lends long-term (typically 10-15 years) to build and run power plants, transmission lines and distribution networks, and since 2022-23 also to roads, metros, ports, airports and other infrastructure. At Jun-2026 its book was ₹${n0(Q1.loanBook)} cr: ₹${n0(Q1.stateSector)} cr (84%) to state and central government entities and ₹${n0(Q1.privateSector)} cr (16%) to private companies.` },
    { p: `It is also the government's delivery arm for power schemes. REC is the nodal agency for the Revamped Distribution Sector Scheme (RDSS, outlay ₹3.04 lakh cr), for PM Surya Ghar (rooftop solar for 1 crore homes), and it lent states the money to clear ₹1.39 lakh cr of old dues to generators under the 2022 Late Payment Surcharge Rules. Its wholly owned subsidiary, REC Power Development and Consultancy (RECPDCL), runs transmission bid processes (it sets up project companies such as Bellary Davanagere and Umred Power Transmission and sells them to winning bidders) and installs smart meters; it earned ₹449 cr of revenue in FY26 and adds ~₹26 cr to profit. An RBI no-objection (May-2024) to open a subsidiary in GIFT City IFSC still awaits the Ministry of Power.` },
    { exhibit: { type: 'table', title: 'Where the money goes: loan book by segment (₹ crore)', head: ['Segment', ...LB.periods, 'Share Jun-26', 'Growth FY26', 'What it is'], wide: [6], rows: [
      ...LB.rows.map(r => [r.name, ...r.values.map(n0), `${n1(r.values[jn] / LB.total[jn] * 100)}%`, pc((r.values[1] / r.values[0] - 1) * 100), {
        'Distribution (excl. RBPF)': 'State discoms: capex, RDSS, LPS and working-capital loans',
        'Conventional generation': 'Coal, gas and large hydro plants, mostly state gencos',
        'Renewable energy': 'Solar, wind, hybrid, pumped storage, hydro; mostly private developers',
        'Infrastructure & logistics': 'Roads, metros, airports, ports, irrigation, mining (allowed since 2022-23)',
        'Transmission': 'State and private transmission lines and substations',
        'Others / short-term': 'Short-term and medium-term loans, other power-sector loans',
        'Revolving bill-payment facility (RBPF)': 'Short loans that let discoms pay generators on time',
      }[r.name] || '']),
      { hl: true, cells: ['**Total**', ...LB.total.map(v => `**${n0(v)}**`), '**100%**', `**${pc((LB.total[1] / LB.total[0] - 1) * 100)}**`, `State ${n0(Q1.stateSector / Q1.loanBook * 100)}%, private ${n0(Q1.privateSector / Q1.loanBook * 100)}%`] },
    ], source: 'Q4FY26 and Q1FY27 presentations' } },
    { callout: `**Why this matters:** REC's customers are mostly state governments in another form. That is why its losses are low and its funding cheap, and also why it cannot price freely: when a state can borrow from a bank at a lower rate, it repays REC (₹${n0(F26.repayments)} cr of principal came back in FY26, a third of the opening book), and when the centre wants discoms helped, REC lends on the centre's terms. Its growth depends on the power-capex cycle and on how hard banks compete for state paper.` },
  ],
};

const AK = C.annualKpis;
const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Fifty-seven years: village wires, a private-power bust, a PFC takeover and now a merger',
  blocks: [
    { p: 'REC spent its first three decades financing rural electrification for state electricity boards. It listed in 2008 and, like PFC, lent heavily to private coal and gas plants in 2009-2014. Many of those plants failed when coal, gas and power-purchase contracts did not materialise: REC\'s gross NPAs peaked at 7.2% in 2019. The government sold its stake to PFC in March 2019 (raising ₹14,500 cr for its own budget), leaving two listed lenders with the same owner, the same customers and the same regulator. The 2020-2022 Covid and LPS packages then pushed both into a lending boom backed by state guarantees, and the stressed private plants were resolved through IBC and sales between 2020 and 2026. In 2022-23 the government widened REC\'s mandate to infrastructure and logistics. In the 2026 Budget it announced the merger with PFC.' },
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['2009-2014', 'Lending to private thermal plants', 'Seeds of the 2016-2019 stress (Stage 3 peaked at 7.24% in Mar-2019)'],
      ['Sep-2016', '1:1 bonus issue', 'Shares 98.7 cr → 197.5 cr (all per-share history restated)'],
      ['Mar-2019', 'Government sells its 52.63% to PFC for ₹14,500 cr', 'REC becomes a listed subsidiary of a listed parent'],
      ['FY21-FY22', 'Covid liquidity package for discoms (2020)', 'Loan book +17% in FY21; provisions ₹2,420 cr and ₹3,473 cr; ROE ~21%'],
      ['Jun-2022 onward', 'Late Payment Surcharge Rules: discoms\' ₹1.39 lakh cr legacy dues spread over up to 48 instalments', 'REC and PFC fund the clearance; dues down to ₹3,330 cr by Mar-2026'],
      ['Aug-2022', '1:3 bonus issue', 'Shares 197.5 cr → 263.3 cr'],
      ['2022-23', 'Mandate widened to infrastructure and logistics', 'I&L book ₹13,400 cr (Q1FY25) → ₹59,289 cr (Jun-2026, incl. energy-and-mining loans)'],
      ['FY24', 'Net provision write-back ₹1,358 cr as stressed loans are resolved', 'PAT +27%; ROE 22% (peak)'],
      ['FY26', 'Nine stressed assets resolved (₹6,264 cr); ₹1.9 lakh cr repaid', 'Stage 3 0.24%; loan book +3% only; PAT +2.7%'],
      ['Feb-Jun 2026', 'Budget announces restructuring; boards approve merger into PFC at 88:100', 'Appointed date 1-Apr-2027; approvals pending'],
    ], source: 'Annual reports FY24 and FY26; company presentations; Union Budget 2026-27; PIB' } },
    { pair: [
      { type: 'column', title: 'Sanctions are huge; the book grows far more slowly', unit: 'Sanctions in the year (₹ \'000 crore)', x: AK.map(k => k.fy), series: [{ name: 'Sanctions', values: AK.map(k => Math.round(k.sanctions / 100) / 10), fmt: 'n1' }], labels: 'all', source: 'AR FY24 p32; AR FY26 at a glance' },
      { type: 'line', title: 'Loan growth: 17% in FY21 and FY24, 3% in FY26', unit: 'Loan book growth (%)', x: 'fin.labels', from: 'FY21', to: 'FY29E', series: [{ name: 'Loan growth', ref: 'fin.aumGrowth', fmt: 'pct' }], labels: 'all', min: 0, max: 20, source: 'Company; GAM estimates' },
    ] },
  ],
  _ca: C.corporateActions,
};

module.exports = { business, history, ...require('./RECLTD.part2b') };
