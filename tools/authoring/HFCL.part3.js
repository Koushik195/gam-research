// HFCL report, part 3: segments (forecast build), order book / capacity / defence, competitive advantage.
const X = require('./HFCL.ctx');
const { C, D, F, AS, SA, SEG, KEYS, segM, n0, n1, A, b } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const G = C.guidance, DD = C.defenceDeal, hist = SA.filter(a => ['FY24', 'FY25', 'FY26'].includes(a.fy));
const segA = k => AS.segments.find(s => s.key === k);
const g = k => segA(k).growth.map(v => `${v >= 0 ? '+' : ''}${v}%`).join(' / ');
const NM = { tp: 'Telecom products', def: 'Defence', tk: 'Turnkey contracts & services', oth: 'Others' };
const HK = { tp: ['tpRev', 'tpOp'], def: ['defRev', 'defOp'], tk: ['tkRev', 'tkOp'], oth: ['othRev', 'othOp'] };

const segments = {
  id: 'segments', nav: 'Segments', kicker: 'Segments', title: 'Telecom products drive everything; turnkey is being run down; defence is an option',
  blocks: [
    { p: `**Telecom products** (59% of FY26 revenue, 83% of Q1FY27). Revenue ₹1,862 cr (FY24), ₹2,390 cr (FY25), ₹2,931 cr (FY26) and ₹1,590 cr in Q1FY27 alone. Inside it: optical fibre and cable (the bulk; ~₹16,000 cr of the order book), data-centre connectivity (~₹100 cr in Q1, ~₹800 cr targeted for FY27) and networking products (₹500-600 cr a year at a 12-15% EBITDA margin, management). We forecast ${g('tp')} for FY27-29E: Q1 annualised in FY27, then the new fibre and cable lines, at flat prices. Segment margin ${segA('tp').marginPct.join('% / ')}% (FY26 31.1%, Q1FY27 ~33%).` },
    { p: `**Turnkey contracts and services** (38% of FY26). The old core (₹3,218 cr in FY21) is shrinking by design: BharatNet Phase III (3-year EPC, 7-year O&M), the Army NFS network (warranty costs, AMC of ~₹170 cr a year expected from Q2FY27), railways. It lost ₹111 cr (segment EBITDA) in FY26 and ~₹87 cr in Q1FY27. We forecast ${g('tk')} and margins of ${segA('tk').marginPct.join('% / ')}%. **Defence** (₹77 cr in FY26): we forecast ${g('def')} (₹${n0(SEG.def.revenue[0])} / ₹${n0(SEG.def.revenue[1])} / ₹${n0(SEG.def.revenue[2])} cr) against management's ₹500 cr / ₹3,000 cr+ (FY27 / FY29), because the aerospace deal has not closed and land-system orders are still in trials.` },
    { pair: [
      { type: 'column', title: `Telecom products: ₹${n0(SA.at(-1).tpRev)} cr in FY26, ₹${n0(SEG.tp.revenue[2])} cr in FY29E`, unit: 'Revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Telecom products', values: [...hist.map(a => Math.round(a.tpRev)), ...SEG.tp.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY24/FY26 segment notes; GAM estimates' },
      { type: 'column', title: 'Segment EBITDA: telecom products carries the group', unit: '₹ crore', x: ['FY24', 'FY25', 'FY26', ...F.years], series: KEYS.slice(0, 3).map(k => ({ name: NM[k], values: [...hist.map(a => Math.round(a[HK[k][1]])), ...SEG[k].adjEbitda.map(Math.round)], fmt: 'num' })), labels: 'none', source: 'AR segment notes (result + depreciation); GAM estimates' },
    ] },
    { exhibit: { type: 'table', title: 'Segment build (₹ crore; segment EBITDA = result + depreciation)', head: ['', 'FY24', 'FY25', 'FY26', 'FY27E', 'FY28E', 'FY29E'], rows: [
      ...KEYS.flatMap(k => [[`${NM[k]}: revenue`, ...hist.map(a => n0(a[HK[k][0]])), ...SEG[k].revenue.map(n0)], [`  segment EBITDA margin`, ...hist.map(a => a[HK[k][0]] ? n1(a[HK[k][1]] / a[HK[k][0]] * 100) + '%' : '–'), ...segM(k).map(v => n1(v) + '%')]]),
      ['Unallocated (segment sum less operating EBITDA)', ...hist.map(a => n0(a.segOpSum - a.ebitdaOp)), ...AS.unallocated.map(v => n0(v))],
      { hl: true, cells: ['**Revenue**', ...hist.map(a => n0(a.rev)), ...F.sales.map(n0)] },
      { hl: true, cells: ['**Operating EBITDA margin (excl. other income)**', ...hist.map(a => n1(a.ebitdaOp / a.rev * 100) + '%'), ...F.ebitdaMargin.map(v => n1(v) + '%')] },
    ], source: 'AR FY24 and FY26 segment notes; Screener.in; GAM estimates' } },
  ],
};

const orders = {
  id: 'orders', nav: 'Orders, capacity & defence', kicker: 'Order book and capacity', title: 'A ₹26,665 cr order book, capacity that is nearly sold out, and a defence deal that leaks 49%',
  blocks: [
    { exhibit: { type: 'table', title: 'Order book (dated)', head: ['Date', 'Order book (₹ cr)', 'What we know'], wide: [2], rows: [
      ['Mar-2025', '~9,955', 'Back-calculated from the +113% to Mar-2026'], ['Jun-2025', '10,480', 'Q1FY26'], ['Dec-2025', '11,125', 'Q3FY26 presentation'],
      ['Mar-2026', '21,206', 'Exports ₹12,250 cr (58%); products ~69%, turnkey and O&M ~31% (O&M ₹3,508 cr); includes the US$1.1 bn (₹10,159 cr) OFC contract (CARE, Q4FY26 call)'],
      ['Jun-2026', '26,665', 'OFC ~₹16,000 cr; defence ~₹300 cr (~₹2,300 cr incl. the aerospace business being acquired, not yet in the book); ₹22,000 cr+ executable within five years (Q1FY27 call)'],
    ], source: 'Q3FY26, Q4FY26 and Q1FY27 presentations and calls; CARE Ratings (14-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'Capacity and capex (status at 30-Sep-2026)', head: ['Project', 'What we know (dated sources)'], wide: [1], rows: [
      ['Fibre and cable', rup(C.business.capacity)], ['Capex plan', rup(G.capex)], ['Preform economics', rup(G.preform)], ['Pricing', rup(G.pricing)], ['Data-centre connectivity', rup(G.dataCentre)],
    ], source: 'Q4FY26 call (30-Apr-2026); Q1FY27 presentation and call (22-Jul-2026); CARE (14-Jul-2026)' } },
    { exhibit: { type: 'table', title: 'The defence deal (HASPL): who will own what', head: ['Holder', 'Share of HASPL after closing'], rows: DD.shareholding.map(([h, v]) => [rup(h), `${v.toFixed(2)}%`]), source: `${rup(DD.src)}. ${rup(DD.orderBook)}. ${rup(DD.timing)}.` } },
    { callout: `**So what:** ${rup(DD.what)} The deal gives HFCL an aerospace business with a ~₹2,000 cr export order book, but HFCL shareholders keep only 51% of the combined defence platform; the MD's son (6.5%), the sellers (9.5%), an employee trust (15%) and outside investors (18%) share the rest. Management's ₹3,000 cr+ defence revenue for FY29 is therefore worth roughly half as much per HFCL share as the headline suggests. We put defence minorities in the tax line from FY28E.` },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: real but time-limited in fibre; not yet in defence',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Verdict'], wide: [0], rows: D.moat.items.map(r => r.map(rup)), source: 'GAM Research, from AR FY26 and company calls (management claims marked as such)' } },
    { callout: `**Verdict: ${rup(D.moat.verdict)}**` },
  ],
};

module.exports = { segments, orders, moat };
