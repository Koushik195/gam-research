// RailTel report, part 3: telecom services, project work and the order book, data centres, and the moat scorecard.
const X = require('./RAILTEL.ctx');
const { C, D, SA, SQ, A26, A25, n0, n1, pc, q } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const L9 = SQ.slice(-9), mg = k => L9.map(x => x[k]);
const yoy = (k, x) => { const i = SQ.indexOf(x); return i >= 4 ? Math.round((x[k] / SQ[i - 4][k] - 1) * 1000) / 10 : null; };
const Q1 = q('Q1FY27'), Q0 = q('Q1FY26'), Q4 = q('Q4FY26');

const telecom = {
  id: 'telecom', nav: 'Telecom services', kicker: 'Segment 1', title: 'Telecom services: the asset earns ~38% EBITDA, but pure bandwidth is flat; data centres carry the growth',
  blocks: [
    { p: `Telecom revenue was ₹${n0(A26.telRev)} cr in FY26 (+${n1((A26.telRev / A25.telRev - 1) * 100)}%) and ₹${n0(Q1.telRev)} cr in Q1FY27 (+${n1(yoy('telRev', Q1))}%). Inside it, the pure telecom lines (NLD leased lines, ISP including RailWire, IP-1 infrastructure) were ₹332 cr in Q4FY26 and ₹283 cr in Q1FY27; NLD fell to ₹144 cr from ₹151 cr a year earlier as government renewals and purchase orders (National Knowledge Network) were delayed, and RailWire's ARPU is "continuously under pressure". The growth is in data centres (₹127 cr in FY25, ₹202 cr in FY26) and digital services such as Aadhaar authentication for recruitment exams. Q4FY26 (₹449 cr, +25%) was lifted by connectivity billed on the railway video-surveillance project, including catch-up billing for Q2-Q3 (Q4FY26 call), so FY26 is a slightly flattering base.` },
    { pair: [
      { type: 'column', title: 'Telecom revenue: ₹330-370 cr a quarter, ₹449 cr in Q4FY26', unit: 'Telecom services revenue (₹ crore)', x: L9.map(x => x.q), series: [{ name: 'Revenue', values: mg('telRev').map(Math.round), fmt: 'num' }], labels: 'all', source: 'Quarterly segment results' },
      { type: 'line', title: 'Telecom EBITDA margin: 32-44%, ~38% a year', unit: 'Segment result + depreciation, % of revenue', x: L9.map(x => x.q), series: [{ name: 'Telecom EBITDA margin', values: mg('telEbitdaMargin'), fmt: 'pct' }], labels: 'all', min: 20, max: 50, source: 'Quarterly segment results; Screener.in depreciation' },
    ] },
    { exhibit: { type: 'table', title: 'Telecom revenue lines disclosed on calls (₹ crore)', head: ['', 'Q1FY26', 'Q4FY26', 'Q1FY27'], rows: [
      ['NLD (leased lines, long distance)', '151', '182', '144'], ['ISP (incl. RailWire)', '–', '120', '112'], ['IP-1 (fibre, towers, space)', '–', '30', '27'],
      ['Pure telecom', '–', '332', '283'], ['Data centre, digital and other (difference)', '–', '117', '78'],
      { hl: true, cells: ['**Telecom segment revenue**', `**${n0(Q0.telRev)}**`, `**${n0(Q4.telRev)}**`, `**${n0(Q1.telRev)}**`] },
    ], source: 'Q4FY26 call (1-May-2026); Q1FY27 call (31-Jul-2026); segment results. Data centre and digital is our difference.' } },
    { callout: '**Our read:** the fibre is a real asset, but it is not a growth engine on its own: pure telecom revenue is flat to falling and bandwidth prices keep dropping. What lifts the segment is selling higher-value services on top of it (hosting, cloud, SOC, authentication). We forecast telecom revenue +10% / +12% / +11% at a 37.5-38% EBITDA margin, with data centres at ~₹280 cr and ~₹420 cr in FY27-28E, below management\'s ₹300 cr / ₹500 cr.' },
  ],
};

const projects = {
  id: 'projects', nav: 'Projects & order book', kicker: 'Segment 2', title: `Projects: revenue 6x in five years at a 4-5% margin; the order book (₹${n0(C.q1fy27.orderBook)} cr) gives two years of visibility`,
  blocks: [
    { p: `Project revenue rose from ₹${n0(SA[0].projRev)} cr (FY21) to ₹${n0(A26.projRev)} cr (FY26) and ₹${n0(Q1.projRev)} cr in Q1FY27 (+${n1(yoy('projRev', Q1))}%). The segment result was ${n1(A26.projMargin)}% of revenue in FY26 (${n1(A25.projMargin)}% in FY25, ${n1(SA[3].projMargin)}% in FY24) and ${n1(Q1.projMargin)}% in Q1FY27. Management's aim is to "remain in the 4% to 5% bracket"; the CMD says many project companies earn 2-4%. Billing follows government budgets, so Q4 is always the largest quarter (₹1,220 cr in Q4FY26, 44% of the year). Management expects ₹3,000-3,500 cr of project revenue in FY27; we take ₹{{F.seg.proj.revenue.0|num}} cr (+24%).` },
    { pair: [
      { type: 'column', title: 'Project revenue: Q4 is always the peak', unit: 'Project work revenue (₹ crore)', x: L9.map(x => x.q), series: [{ name: 'Revenue', values: mg('projRev').map(Math.round), fmt: 'num' }], labels: 'all', source: 'Quarterly segment results' },
      { type: 'line', title: 'Project margin: 3-5% in every quarter since FY25', unit: 'Segment result ÷ revenue (%)', x: L9.map(x => x.q), series: [{ name: 'Project margin', values: mg('projMargin'), fmt: 'pct' }], labels: 'all', min: 0, max: 10, source: 'Quarterly segment results' },
    ] },
    { exhibit: { type: 'table', title: 'Order book and order inflow (₹ crore)', head: ['Date', 'Order book', 'Note'], wide: [2], rows: [
      ['31-Jul-2025', '7,197', 'Q1FY26 orders ₹721 cr (Q1FY25: ₹218 cr)'], ['31-Dec-2025', '8,563', ''], ['31-Mar-2026', '~10,650', 'CMD\'s approximation (₹10,166 cr in the 27-Mar presentation)'],
      ['30-Apr-2026', '11,466', '+34% in four months'], { hl: true, cells: ['**31-Jul-2026**', `**${n0(C.q1fy27.orderBook)}**`, `Q1FY27 orders ₹${n0(C.q1fy27.ordersReceived)} cr; 3.4x FY26 project revenue; railways ~23.5%`] },
    ], source: 'Q1FY26, Q4FY26 and Q1FY27 calls; investor presentation (27-Mar-2026)' } },
    { bullets: [
      '**Who the customers are:** state governments 43%, Indian Railways 25%, government departments 17%, CPSEs 11%, banks 2% (Mar-2026). Big FY26 wins: Maharashtra IGR office modernisation ₹1,136 cr, Bihar school science labs ₹822 cr, WCR Kavach ₹386 cr, BMC hospital IT ₹352 cr, Vidarbha traffic system ₹233 cr, ECR Kavach ₹224 cr.',
      '**Kavach:** three orders (~₹1,000 cr), 30-35 months each, billing from FY27; the OEM partner\'s approval was pending in Jul-2026; no new Kavach tenders this year.',
      '**What the margin means:** much of a project is hardware (cameras, servers, lab kits) bought and resold. A 4.3% margin on our FY27E project revenue of ₹3,443 cr is ~₹148 cr, a quarter of what telecom earns on half that revenue.',
    ] },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat scorecard: a real corridor, a captive customer, and no edge in project work',
  blocks: [
    { verdicts: D.moat.map(([a, v, e, c]) => [a, v, rup(e), rup(c)]), head: ['Business', 'Verdict', 'Evidence', 'The catch'], title: 'Competitive advantage scorecard', source: 'Company calls; investor presentation (Mar-2026); AR FY26; GAM Research' },
    { callout: '**Verdict:** RailTel has a narrow moat in telecom (the rail right of way and station nodes, plus the trust that comes with government ownership) and none in projects, where it wins on eligibility and relationships and earns contractor margins. The order book is a strength for revenue visibility, not for returns.' },
  ],
};

module.exports = { telecom, projects, moat };
