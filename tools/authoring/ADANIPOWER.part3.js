// Adani Power report, part 3: operations (PLF, realisation, EBITDA per unit, receivables), the growth pipeline
// (capacity, capex, funding, execution so far) and the moat.
const X = require('./ADANIPOWER.ctx');
const { C, F, SA, QS, Q1, A26, bld, n0, n1, n2, AS } = X;
const yr = f => SA.find(a => a.fy === f), fy = ['FY23', 'FY24', 'FY25', 'FY26'];
const G = C.growth;

const operations = {
  id: 'operations', nav: 'Plant economics', kicker: 'Operations', title: `Operating EBITDA per unit: ₹${n2(yr('FY24').ebitdaPerKwh)} (FY24), ₹${n2(A26.ebitdaPerKwh)} (FY26), ₹${n2(Q1.ebitdaPerKwh)} in Q1FY27; we use ₹${n2(bld[0].epk)}-${n2(bld[2].epk)}`,
  blocks: [
    { p: `We look at the business per unit sold, on the company's continuing numbers (no prior-period items) and before other income. Revenue per kWh fell from ₹${n2(yr('FY23').revPerKwh)} in FY23 to ₹${n2(A26.revPerKwh)} in FY26 as imported coal got cheaper (passed through) and merchant prices fell; operating EBITDA per kWh rose from ₹${n2(yr('FY23').ebitdaPerKwh)} to ₹${n2(yr('FY24').ebitdaPerKwh)} with Godda and then eased to ₹${n2(A26.ebitdaPerKwh)}. In Q1FY27 it was ₹${n2(Q1.ebitdaPerKwh)}: PLF 78% (67% a year earlier), PPA sales 25 BU (+30%) and merchant 4 BU at ₹7.04/kWh (+13%).` },
    { exhibit: { type: 'table', title: 'Unit economics (continuing basis)', head: ['', ...fy, 'Q1FY27', ...F.years], rows: [
      ['Units sold (MU)', ...fy.map(f => n0(yr(f).salesMu)), n0(Q1.salesMu), ...bld.map(r => n0(r.mu))],
      ['PLF (%)', ...fy.map(f => yr(f).plf), Q1.plf, ...bld.map(r => n1(r.plf))],
      ['Continuing revenue per kWh (₹)', ...fy.map(f => n2(yr(f).revPerKwh)), n2(Q1.revPerKwh), ...bld.map(r => n2(r.rpk))],
      ['Operating EBITDA per kWh (₹)', ...fy.map(f => n2(yr(f).ebitdaPerKwh)), n2(Q1.ebitdaPerKwh), ...bld.map(r => n2(r.epk))],
      { hl: true, cells: ['**Continuing operating EBITDA (₹ cr)**', ...fy.map(f => `**${n0(yr(f).contOpEbitda)}**`), `**${n0(Q1.contOpEbitda)}**`, ...bld.map(r => `**${n0(r.eb)}**`)] },
      ['Memo: continuing other income (₹ cr)', ...fy.map(f => n0(yr(f).contOI)), n0(Q1.contOI), ...F.otherIncome.map(n0)],
    ], source: 'Company presentations (Q4FY24, Q4FY25, Q4FY26, Q1FY27, Aug-2026); GAM estimates. Operating EBITDA = continuing EBITDA less continuing other income. FY27-29E other income includes ~₹400 cr a year of associate profit (JPVL).' } },
    { pair: [
      { type: 'column', title: 'Quarterly units sold (MU): Q4 and Q1 are the strong quarters', unit: 'MU', x: QS.map(q => q.q), series: [{ name: 'MU', values: QS.map(q => q.salesMu), fmt: 'num' }], labels: 'all', source: 'Company presentations' },
      { type: 'column', title: 'Quarterly operating EBITDA per kWh (₹)', unit: '₹/kWh', x: QS.map(q => q.q), series: [{ name: '₹/kWh', values: QS.map(q => q.ebitdaPerKwh), fmt: 'n2' }], labels: 'all', source: 'Company presentations; GAM' },
    ] },
    { h: 'Working capital and the people who owe money' },
    { p: `Debtor days fell from 126 (FY22) to 79 (FY26) on Screener's basis as old regulatory dues were paid. 85% of receivables are owed by state discoms and BPDB (Bangladesh); ₹3,037 cr is backed by letters of credit and Godda's receivables by a Bangladesh sovereign guarantee. Late payment earns a surcharge (LPS), which is why other income has been high: FY26 interest income of ₹1,953 cr included ₹1,465 cr of LPS and carrying cost, ₹1,262 cr of it for earlier periods. We keep working capital at the FY26 share of revenue (~${n0(F.owcPct)}%) and forecast only a small, falling current-period LPS.` },
    { callout: `**Our assumption:** ₹${n2(bld[0].epk)} per kWh in FY27E (Q1 plus ~₹2.02 for the rest of the year, against ₹1.91 in Q2-Q4 FY26), rising to ₹${n2(bld[1].epk)} and ₹${n2(bld[2].epk)} as new units with ₹3.6-4.3/kWh capacity charges start. Each ₹0.10/kWh on FY28E volumes is ~₹${n0(bld[1].mu * 0.1 / 10)} cr of EBITDA (~${n1(bld[1].mu * 0.1 / 10 / bld[1].eb * 100)}%).` },
  ],
};

const growth = {
  id: 'growth', nav: 'The 24 GW pipeline', kicker: 'Growth', title: '23.7 GW to build by FY32: 56% contracted, all main equipment ordered, ~₹2 lakh cr of capex, ~₹60,000 cr of new debt',
  blocks: [
    { p: `${G.pipeline} ${G.additions} ${G.ppaTariffs}` },
    { exhibit: { type: 'table', title: 'The pipeline (MW)', head: ['Project', 'MW', 'Status (Jul/Aug-2026)'], wide: [2], rows: [
      ...G.projects.map(p => [p[0], n0(p[1]), p[2] || 'Planned; ordering done for the programme']),
      { hl: true, cells: ['**Total**', `**${n0(G.projects.reduce((s, p) => s + p[1], 0))}**`, '60% brownfield (next to existing plants); +~3 GW at planning stage'] },
    ], source: 'Investor presentation (Aug-2026); Q1FY27 call (23-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Capex and funding: guidance vs our model (₹ crore)', head: ['', ...F.years, 'Source'], wide: [4], rows: [
      ['Guided capex', '~25,000', '~33,000', '>35,000', 'Q1FY27 call'],
      ['Our capex', ...F.capex.map(n0), 'FY27E incl. ₹4,194 cr for the JAL power assets'],
      ['Our cash from operations', ...F.cfo.map(n0), 'GAM model'],
      ['Our free cash flow', ...F.fcf.map(n0), 'GAM model'],
      ['Our net debt at year-end', ...F.treasury.map(t => n0(-t)), 'Screener basis (borrowings less cash and investments)'],
      ['Net debt / EBITDA (x)', ...F.treasury.map((t, i) => n1(-t / F.ebitda[i])), 'Guided 2-3x, never above 3x'],
    ], source: 'Q1FY27 call; GAM estimates' } },
    { h: 'Execution so far' },
    { p: 'The record on **acquisitions** is strong: Raipur, Raigarh and Mahan were bought for ₹7,234 cr together and earned ₹5,064 cr of EBITDA in FY26 alone; cumulative EBITDA since purchase is ₹19,780 cr (company figures). The record on **building** is older and mixed: Mundra, Tiroda and Kawai were built in 2009-2014 and then lost money for years on coal costs; Godda (PPA signed 2017) started in 2023. The new programme is far larger than anything the company has built before: ~24 GW in six years against ~9 GW built in 2009-2014. Korba Phase-II (guided by Dec-2026) and Mahan Phase-II (unit 1 in Q1FY28) are the first tests. We assume FY27-FY28 additions on time and about half of the FY29 additions within the year.' },
    { callout: `**Funding:** management says funds from operations (~₹20,000 cr a year) and ~₹60,000 cr of new debt cover the plan, with net debt/EBITDA kept at 2-3x. Our model reaches ~${n1(-F.treasury[2] / F.ebitda[2])}x by FY29E, at the ceiling, before the FY30-FY32 peak of the programme. A QIP is authorised. Promoters hold 74.96%; new equity would dilute them and outside shareholders alike.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Moat', kicker: 'Competitive position', title: 'The moat: sites, scale and coal logistics; not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Where the advantage is, and where it is not', head: ['Source', 'Evidence', 'How durable'], wide: [1], rows: [
      ['Sites for brownfield expansion', '60% of the 23.7 GW pipeline sits next to existing plants (land, water, rail, ash handling in place)', 'Durable: cuts cost and time vs greenfield'],
      ['Scale and procurement', '24 GW of boiler-turbine sets ordered in one programme', 'Medium: bargaining power with equipment suppliers'],
      ['Coal logistics', 'Group ports and rail handle ~74 MTPA; FSAs for 87% of domestic-coal capacity', 'Medium: shared with the group, priced as related-party services'],
      ['Turning round stressed plants', 'Raipur, Raigarh, Mahan, Korba: ~₹3.5 cr/MW vs ~₹10 cr/MW new', 'Strong record; few assets left to buy'],
      ['Pricing', 'Capacity won in competitive state auctions', 'None: returns are set by the bid'],
    ], source: 'Investor presentation (Aug-2026); MOFSL (3-Sep-2026); GAM' } },
    { callout: '**So what:** Adani Power is the lowest-cost builder of new thermal capacity in the private sector, which is why it wins bids. That protects volume growth, not margins.' },
  ],
};

module.exports = { operations, growth, moat };
