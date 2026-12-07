// Dixon Technologies report, part 3: segments (forecast by segment), incentives and joint ventures, competitive advantage.
const X = require('./DIXON.ctx');
const { C, D, F, SA, SQ, QL, SEG, segM, n0, n1, n2, A, b } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const yrs = [...SA.map(a => a.fy), ...F.years];
const histF = (k, f) => SA.map(a => a[k + f]);
const PL = C.pli;

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Mobile & EMS drives everything; appliances add margin but not scale',
  blocks: [
    { p: `**Mobile & Other EMS** (91% of FY26 revenue). Revenue ₹10,919 cr (FY24), ₹33,043 cr (FY25), ₹44,257 cr (FY26) and ₹14,179 cr in Q1FY27 (+22%). Inside it (Q1FY27 call): ~7.5 mn smartphones, ~₹2,100 cr of telecom (5.1% margin), ~₹1,300-1,350 cr of IT hardware (as much as all of FY26) and ~₹500 cr of Q-Tech camera modules. Margin: 3.3% (FY24), 3.5% (FY25, FY26), 2.6% in Q1FY27. We forecast revenue +{{as.segments.0.growth.0|pct0}} / +{{as.segments.0.growth.1|pct0}} / +{{as.segments.0.growth.2|pct0}} and margin {{as.segments.0.marginPct.0|pct}} / {{as.segments.0.marginPct.1|pct}} / {{as.segments.0.marginPct.2|pct}}. FY27E: the Q2 order book (9-9.2 mn phones, +20-25% QoQ), ~6 mn Vivo phones in H2 and telecom at the guided ₹6,700-7,000 cr. FY28E: a full Vivo year, exports and components.` },
    { pair: [
      { type: 'column', title: `Mobile & EMS revenue: ₹${n0(SA[2].mobRev)} cr in FY26, ₹${n0(SEG.mob.revenue[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: yrs, series: [{ name: 'Mobile & EMS', values: [...histF('mob', 'Rev'), ...SEG.mob.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'Company presentations; GAM estimates' },
      { type: 'line', title: `Mobile & EMS margin: 3.5% with PLI 1.0, ${n1(segM('mob')[0])}% in FY27E`, unit: 'Operating profit, % of revenue', x: yrs, series: [{ name: 'Margin', values: [...histF('mob', 'Margin'), ...segM('mob').map(v => Math.round(v * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 2, max: 5, source: 'Company presentations; GAM estimates' },
    ] },
    { p: `**Consumer Electronics & Appliances** (TVs, refrigerators; 6% of FY26 revenue). Revenue fell from ₹4,148 cr (FY24) to ₹2,892 cr (FY26) as TV brands moved volume, then rose 47% in Q1FY27 to ₹987 cr on memory-driven TV prices and refrigerator ODM. Margin improved from 3.4% to 4.9% as ODM rose to 72% of the segment (Q1FY27 5.9%). Refrigerator capacity goes from 1.5 mn to ~3.2 mn units. **Home Appliances** (washing machines, all ODM; 3%) earns 10-12%: ₹1,426 cr at 11.1% in FY26, 8.4% in Q1FY27 on polymer prices and the rupee. Capacity rises from 0.6 mn to 0.9 mn units with front-loaders.` },
    { exhibit: { type: 'table', title: 'Segment forecasts (₹ crore)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ['Mobile & Other EMS revenue', ...histF('mob', 'Rev').map(n0), ...SEG.mob.revenue.map(n0)],
      ['  operating margin', ...histF('mob', 'Margin').map(v => n1(v) + '%'), ...segM('mob').map(v => n1(v) + '%')],
      ['Consumer Electronics & Appliances revenue', ...histF('cea', 'Rev').map(n0), ...SEG.cea.revenue.map(n0)],
      ['  operating margin', ...histF('cea', 'Margin').map(v => n1(v) + '%'), ...segM('cea').map(v => n1(v) + '%')],
      ['Home Appliances revenue', ...histF('ha', 'Rev').map(n0), ...SEG.ha.revenue.map(n0)],
      ['  operating margin', ...histF('ha', 'Margin').map(v => n1(v) + '%'), ...segM('ha').map(v => n1(v) + '%')],
      ['Lighting revenue (to Jul-2025)', ...histF('lig', 'Rev').map(n0), '–', '–', '–'],
      { hl: true, cells: ['**Group revenue**', ...SA.map(a => n0(a.rev)), ...F.sales.map(n0)] },
      { hl: true, cells: ['**EBITDA margin**', ...SA.map(a => n1(a.ebitdaMargin) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'Company presentations (FY24 segments sum to ₹17,059 cr vs ₹17,691 cr reported; gap unexplained); GAM estimates' } },
    { exhibit: { type: 'table', title: 'Quarterly segment record', head: ['Quarter', 'Mobile & EMS (₹ cr)', 'margin', 'CE&A (₹ cr)', 'margin', 'Home Appl. (₹ cr)', 'margin'], rows: SQ.map(q => [q.q, n0(q.mobRev), n1(q.mobMargin) + '%', n0(q.ceaRev), n1(q.ceaMargin) + '%', n0(q.haRev), n1(q.haMargin) + '%']), source: 'Company presentations, Q1FY25-Q1FY27' } },
  ],
};

const incentives = {
  id: 'incentives', nav: 'Incentives & JVs', kicker: 'Policy and partners', title: 'Incentives were ~23% of pre-tax profit; the next wave comes through partners',
  blocks: [
    { exhibit: { type: 'table', title: 'Government incentives in Dixon\'s numbers', head: ['Scheme', 'What we know (dated sources)'], wide: [1], rows: [
      ['Accounting', rup(PL.accounting)],
      ['Mobile PLI 1.0', rup(PL.mobile1)],
      ['Over-performance claim', rup(PL.receivableEom)],
      ['IT hardware PLI 2.0', rup(PL.itHw)],
      ['Telecom PLI', rup(PL.telecom)],
      ['Mobile PLI 2.0 (pending)', rup(PL.mobile2)],
      ['ECMS (components)', rup(PL.ecms)],
    ], source: 'AR FY26 consolidated notes 36 and 59, Board\'s report; Q1FY27 call (31-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'The partnerships that drive FY27-FY29', head: ['Venture', 'Dixon\'s share', 'Status at 30-Sep-2026', 'What it adds'], wide: [2, 3], rows: [
      ['Vivo JV (smartphones)', '51%', 'PN3 approval 8-Jul-2026; closing expected within ~2 months of 31-Jul-2026; no closing filing found by 30-Sep', '20-22 mn phones a year at full scale (~67% of Vivo India output); revenue from Q3FY27'],
      ['HKC (display modules)', 'Dixon Display Technologies, 100% at Mar-2026; HKC agreement signed', 'Plant built, machinery being installed; trials Q3FY27, mass production end-Q3/Q4FY27; ECMS approval 30-Mar-2026', 'Displays for phones, IT and cars: higher value per phone'],
      ['Q-Tech India (camera modules)', '51%', 'Acquired 26-Sep-2025; ECMS approval 2-Jan-2026', 'Capacity 70 mn to 180-190 mn modules in 15-18 months; ~₹500 cr a quarter of revenue'],
      ['Inventec (IT hardware, servers)', '60%', 'Plant operational by end-Q3/early-Q4FY27', 'PCBAs, then servers'],
      ['Longcheer (phone design)', '74%', 'Closed 3-Mar-2026', 'Design-led phones'],
      ['Gemtek (optical transceivers)', 'n.d.', 'ECMS approval (Dixon Electroconnect, 2-Jan-2026)', 'Telecom and data-centre optics'],
      ['Signify (lighting)', '50% JV', 'Since 1-Aug-2025', 'Exports to US and European retail from Q2-Q3FY27'],
    ], source: 'AR FY26; Q1FY27 presentation and call; press reports on the Vivo approval (9-Jul-2026) and closing guidance (9-Aug-2026)' } },
    { callout: `**So what:** two numbers decide Dixon's FY28: how much of PLI 2.0 it keeps and how fast components scale. Both are outside our sources on 30-Sep-2026. We assume Mobile & EMS margin recovers to {{as.segments.0.marginPct.1|pct}} in FY28E, about 0.1pp above FY25-26 when PLI 1.0 was paid, and that owners keep ~59% of pre-tax profit as partners share the new ventures. The ₹1,110 cr over-performance claim is the near-term accounting risk: if it is not paid, ~₹384 cr net (8% of net worth) would be written off.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: scale and execution, not pricing power',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [0], rows: D.moat.items, source: 'GAM Research, from AR FY26 and company calls' } },
    { callout: `**Verdict: ${rup(D.moat.verdict)}**` },
  ],
};

module.exports = { segments, incentives, moat };
