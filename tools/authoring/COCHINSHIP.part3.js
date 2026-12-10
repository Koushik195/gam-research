// Cochin Shipyard report, part 3: shipbuilding book and revenue build, ship repair and the ISRF-Drydocks World JV,
// the expansion plan, moat.
const X = require('./COCHINSHIP.ctx');
const { C, D, F, A, n0, n1, rup, SQ, QL, SA, b, BL, YRS, isrfCashPs, isrfAllPs } = X;
const OB = C.orderBook.history, obEnd = OB.at(-1)[1], G = C.guidance, J = C.isrfJv;
const fy26 = SA.at(-1), q1 = SQ.at(-1), q0 = SQ.find(q => q.q === 'Q1FY26');

const orders = {
  id: 'orders', nav: 'Shipbuilding & order book', kicker: 'Order book', title: `Shipbuilding: a ₹${n0(obEnd)} cr book (4.4x revenue) gives visibility, but new defence orders arrive slowly`,
  blocks: [
    { p: `The group order book was ₹${n0(obEnd)} cr in Sep-2026 (Q1FY27 deck), ${n1(obEnd / A.sales[b])}x FY26 revenue: defence ₹11,900 cr (eight ASW shallow-water craft, of which three delivered, and the next-generation missile vessels), exports ₹7,200 cr (31 vessels), domestic commercial ₹1,600 cr and repair ₹1,200 cr. It has moved sideways since Jun-2025 (₹${n0(OB[1][1])} cr) because deliveries roughly matched new orders. Of 78 vessels, 31 were in design, 30 in hull fabrication and 17 at an advanced stage. Two orders are close: five Next Generation Survey Vessels (~₹5,000 cr, CSL L1 for about a year, signing expected around Nov-2026) and a repeat dredger for DCI (~₹1,300 cr, nomination). Shipbuilding revenue grew ${Math.round((q1.sbRev / q0.sbRev - 1) * 100)}% in Q1FY27 to ₹${n0(q1.sbRev)} cr and CSL plans ten deliveries in FY27 (three done by 10-Sep-2026).` },
    { pair: [
      { type: 'column', title: 'Order book: ~₹20,000-22,000 cr since mid-2025', unit: 'Group order book (₹ crore)', x: OB.map(o => o[0].replace(/^\d+-/, '')), series: [{ name: 'Order book', values: OB.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(C.orderBook.src) },
      { type: 'line', title: 'Shipbuilding margin swings with completions: 8-24% a quarter', unit: 'Shipbuilding segment result ÷ revenue (%)', x: QL, series: [{ name: 'Shipbuilding', values: SQ.map(q => q.sbMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 30, source: 'Consolidated segment reporting (results filings)' },
    ] },
    { exhibit: { type: 'table', title: 'Our revenue build (₹ crore)', head: ['Segment', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Basis'], wide: [5], rows: [
      ['Shipbuilding', n0(BL.FY26.shipbuilding), ...YRS.map(y => n0(BL[y].shipbuilding)), 'Book ₹20,700 cr + NGSV + dredger; ten FY27 deliveries; +14-17% a year'],
      ['Ship repair', n0(BL.FY26.shipRepair), ...YRS.map(y => n0(BL[y].shipRepair)), 'Q1FY27 run-rate ₹394 cr; ISRF ramp-up; no carrier refit'],
      { hl: true, cells: ['**Total revenue**', `**${n0(A.sales[b])}**`, '**{{F.sales.0|num}}**', '**{{F.sales.1|num}}**', '**{{F.sales.2|num}}**', '{{F.salesGrowth.0|chg}} / {{F.salesGrowth.1|chg}} / {{F.salesGrowth.2|chg}}'] },
    ], source: 'GAM Research estimates; FY26 from AR FY26 note 58' } },
    { callout: `**Our view:** the book can carry 12-15% revenue growth for three years, as management guides (${rup(G.revenue)}). What it cannot do is restore the old margins: the Navy now tenders everything, export ships are fixed-price against Asian yards, and new orders start at the bid margin. P-17B favours yards that built P-17A (the CMD said so); LPDs suit CSL best but have no RFP yet; IAC-2 is not even at AoN.` },
  ],
};

const repair = {
  id: 'repair', nav: 'Ship repair & the ISRF JV', kicker: 'Ship repair', title: 'Ship repair: the profit engine of FY24-25, back to normal, and its new facility handed to a 50:50 JV',
  blocks: [
    { p: `Ship repair earned ₹${n0(SA.find(a => a.fy === 'FY25').srEbit)} cr of segment profit in FY25 on ₹${n0(SA.find(a => a.fy === 'FY25').srRev)} cr of revenue (${n1(SA.find(a => a.fy === 'FY25').srMargin)}%), more than shipbuilding on ₹2,955 cr. The reason was two aircraft-carrier refits (INS Vikrant and INS Vikramaditya; Kotak and the CMD). In FY26 repair revenue fell to ₹${n0(fy26.srRev)} cr and the margin to ${n1(fy26.srMargin)}%; the last three quarters of FY26 earned 10-19%. Q1FY27 recovered to ${n1(q1.srMargin)}% on ₹${n0(q1.srRev)} cr. Management now guides repair at ~20-24% EBITDA and ~30% of revenue.` },
    { pair: [
      { type: 'column', title: 'Repair segment profit by quarter: from ₹335 cr to ₹32 cr and back to ₹135 cr', unit: 'Ship-repair segment result (₹ crore)', x: QL, series: [{ name: 'Repair PBIT', values: SQ.map(q => q.srEbit), fmt: 'num' }], labels: 'all', source: 'Consolidated segment reporting (results filings)' },
      { type: 'line', title: 'Repair margin: 43-44% at the carrier peak, 10-34% since', unit: 'Ship-repair segment result ÷ revenue (%)', x: QL, series: [{ name: 'Ship repair', values: SQ.map(q => q.srMargin), fmt: 'pct' }], labels: 'all', min: 0, max: 50, source: 'Consolidated segment reporting (results filings)' },
    ] },
    { h: 'The ISRF transfer to a Drydocks World JV (board-approved 9-Sep-2026)' },
    { p: rup(J.text) },
    { bullets: [
      `**Value.** ₹1,800 cr (independent valuation) for an asset that cost ₹970 cr and opened in 2024: ₹${n0(isrfCashPs)} a share of cash and ₹${n0(isrfAllPs)} a share in total at the transfer value, before tax on the gain. It crystallises value and brings DDW's global customers and operating know-how.`,
      '**Cost.** CSL gives up operating control (DDW names three of five directors) and half of ISRF\'s profit; ISRF revenue would leave the consolidated top line (equity-accounted JV), although CSL says Navy and government jobs will still be taken by CSL and executed by the JV. ISRF revenue and profit are not disclosed.',
      '**Our model** leaves ISRF inside the group (approvals from MoPSW, DIPAM and shareholders were pending on 30-Sep-2026). If completed by Mar-2027, the ₹900 cr cash would add ~₹50 cr a year of post-tax interest (~₹2 a share) and offset the lost ISRF profit share.',
    ] },
    { callout: '**Our view:** repair is a genuinely good business for CSL (dock capacity is scarce, turnaround is paid for), but FY24-25 were a carrier windfall. We model repair at ₹1,700-2,000 cr in FY27-29E and a company margin of 15-15.5%, above management\'s "conservative" 14%.' },
  ],
};

const expansion = {
  id: 'expansion', nav: 'The expansion plan', kicker: 'Capex', title: 'Round two of capex: ~₹6,500 cr over five years for blocks, Vadinar and Tuticorin, mostly with debt',
  blocks: [
    { exhibit: { type: 'table', title: 'Planned projects (Q1FY27 deck and call, 10-Sep-2026)', head: ['Project', 'Capex (₹ cr)', 'Timing', 'Revenue potential (management)'], wide: [3], rows: [
      ['Block fabrication facility (Kochi; ~60,000 t a year, CSL alone after HD KSOE talks ended) and other Kochi infrastructure', '4,100 (with Kochi infra)', '2026-30', 'Feeds the new dry dock; adds up to 150,000 CGT a year of delivery capacity (deck)'],
      ['Vadinar repair cluster (two floating docks, with Deendayal Port)', '920 (CSL) + 650 (port)', 'CCEA May-2026; 36 months after environmental clearance', '₹300-600 cr after three years'],
      ['Tuticorin hybrid yard (110 acres, 30-year lease)', '306 (land, paid) + DPR stage', 'Phased land handover Sep-2026 to Dec-2027', '₹650-700 cr rising to ₹1,800-2,000 cr over 7-8 years'],
      ['ISRF Phase II (10 more workstations)', '~1,500', 'Inside the DDW JV', '₹1,000-1,200 cr ISRF revenue in five years (whole facility)'],
      ['Green Maritime Propulsion (marine batteries, 40%); Conoship (23%)', '~50 (JV capital, total)', 'Formed Jun-2026; acquisition in progress', 'JV ₹640 cr by 2031 (consolidated by HBL)'],
    ], source: 'Q1FY27 investor presentation and call (10-Sep-2026)' } },
    { bullets: [
      `**Funding.** ~80:20 debt to equity (CMD), a 25% capex subsidy under the Shipbuilding Development Scheme and up to 3% interest subvention, both applied for. We model gross capex of ₹${F.capex.map(n0).join(' / ')} cr in FY27-29E with no subsidy, interest rising to ₹{{F.interest.2|num}} cr and net debt of ₹${n0(-F.treasury[2])} cr by Mar-2029.`,
      `**Returns.** Management targets a 14-15% ROCE on the new investment; CSL's ROCE was 16% in FY26 (Screener). Projects of this kind (a block shop, floating docks, a greenfield yard) take 2-4 years to fill.`,
      '**What we do not model:** Tuticorin revenue (DPR stage), Vadinar revenue (no environmental clearance yet), the subsidy, and any equity raise.',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: unique large-ship and repair capacity, no pricing power',
  blocks: [
    { verdicts: D.moat.map(r => r.map(rup)), head: ['Dimension', 'Verdict', 'Evidence', 'So what'], title: 'Moat scorecard', source: 'GAM research compilation (company filings, calls and press to Sep-2026)' },
    { callout: '**Honest verdict:** CSL owns scarce physical assets (the largest dry dock in India, carrier experience, the biggest repair network) and that is a real advantage in winning large or unusual ships and repair jobs. It is not a pricing moat: the Navy tenders, export customers compare with Korean and Chinese yards, and the high-margin years came from work that was nominated or one-off. The moat protects volume, not margin.' },
  ],
};

module.exports = { orders, repair, expansion, moat };
