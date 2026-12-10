// Kaynes Technology report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./KAYNES.ctx');
const { C, D, SA, SQ, QL, n0, n1 } = X;
const B = C.business, ST = C.structure, rup = s => String(s).replace(/Rs ?/g, '₹');
const f26 = SA.find(r => r.fy === 'FY26');
const VN = { industrial: 'Industrial', auto: 'Automotive (incl. EV)', itIot: 'IT, IoT and consumer', rail: 'Railways', medical: 'Medical', aero: 'Aerospace, space and strategic' };
const VK = Object.keys(VN);
const q1 = SQ.find(q => q.q === 'Q1FY27'), q0 = SQ.find(q => q.q === 'Q1FY26');
const yoy = k => `${Math.round((q1[k] / q0[k] - 1) * 100)}%`;
const mon = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const dt = d => (d.length === 10 ? `${+d.slice(8)}-${mon[+d.slice(5, 7) - 1]}-${d.slice(0, 4)}` : d);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'A high-mix electronics maker with a smart-meter business attached and two chip-era plants on the way',
  blocks: [
    { p: `Kaynes Technology makes electronic boards, cable harnesses and complete products for other companies (EMS), and increasingly designs them. ${rup(B.what)}` },
    { p: rup(B.lines) },
    { exhibit: { type: 'table', title: 'Where the revenue comes from: end-markets (FY26 and Q1FY27, ₹ crore)', head: ['Vertical', 'FY26', 'Share', 'Q1FY27', 'YoY', 'What and for whom'], wide: [5], rows: [
      ['Industrial', n0(f26.industrial), '55%', n0(q1.industrial), yoy('industrial'), 'Power electronics, smart meters (sold through Gridcrest), solar, test equipment; the largest vertical (it appears to include smart meters; the company does not say)'],
      ['Automotive (incl. EV)', n0(f26.auto), '25%', n0(q1.auto), yoy('auto'), 'EV two-wheeler controllers and chargers, passenger-vehicle electronics; one large EV client cut volumes ~90% in FY26'],
      ['IT, IoT and consumer', n0(f26.itIot), '10%', n0(q1.itIot), yoy('itIot'), 'IoT devices, communication equipment'],
      ['Railways', n0(f26.rail), '6%', n0(q1.rail), yoy('rail'), 'Kavach train-protection electronics, signalling (Sensonic); margins "north of 30%" on rail products (Q4FY26 call)'],
      ['Medical', n0(f26.medical), '2%', n0(q1.medical), yoy('medical'), 'Medical devices for OEMs'],
      ['Aerospace, space and strategic', n0(f26.aero), '2%', n0(q1.aero), yoy('aero'), 'Avionics, defence electronics; first 3U satellite in development'],
      { hl: true, cells: ['**Total**', `**${n0(f26.total)}**`, '100%', `**${n0(q1.total)}**`, `**${yoy('total')}**`, 'Core EMS ~73% of FY26, metering ~27%'] },
    ], source: 'PL Q1FY27 note (10-Aug-2026), which converts the company\'s vertical percentages into rupees (its medical and aerospace rows are equal as printed); Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'Group structure (Jun-2026)', head: ['Entity', 'Kaynes\' share', 'What it does'], wide: [2], rows: ST.subsidiaries.map(r => [rup(r[0]), `${r[1]}%`, rup(r[2])]), source: 'Q1FY27 results note 2; AR FY26 (Form AOC-1 and business-combination note). All profit-making units are wholly owned, so minorities are negligible.' } },
    { callout: '**How it makes money:** an EMS company buys components (about 65% of revenue for Kaynes, less than the ~75% of consumer-focused peers because its work is low-volume and engineering-heavy) and earns a conversion and engineering margin on top. Kaynes\' gross margin of ~34-41% is high for the industry because its customers are industrial, rail and defence OEMs who pay for qualification and reliability. The smart-meter business is different: it is a project business with installation and multi-year service, paid slowly by state utilities.' },
  ],
};

const history = {
  id: 'history', nav: 'History', kicker: 'History & corporate actions', title: 'From a Mysuru defence supplier to a ₹3,600 cr group: an IPO, two QIPs, four deals and a credibility crisis',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ...C.capitalHistory.map(r => [dt(r.date), r.event, r.impact]),
      ['FY26', 'Cryo Precision Technologies and Aerocaliph Components (76% each)', 'Small; precision parts for ISRO and DRDO'],
      ['FY26-FY27', 'OSAT Unit 1 at Sanand inaugurated; ISM Facility Support Agreement signed (70% capital subsidy on ₹2,615 cr)', '₹473 cr OSAT capex in FY26; ₹170 cr subsidy received by Jul-2026'],
    ].map(r => r.map(rup)), source: rup(C.capitalSrc) } },
    { callout: '**The December-2025 episode, briefly.** A Kotak Institutional Equities report questioned how Kaynes had accounted for the Iskraemeco purchase (a ₹115 cr customer-contract intangible and a capital reserve netted against Sensonic\'s goodwill), inconsistent related-party disclosures between the parent and subsidiaries, and its cash conversion. In a call on 8-Dec-2025 the CFO walked through each point and called them "errors in reporting of disclosure in notes to accounts and not lapse of intent, governance or conduct". No restatement had been made by 30-Sep-2026. The stock, already falling, lost about half its value between October 2025 and January 2026, and institutions cut their holding from 34% (Sep-2025) to 18% (Jun-2026).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian EMS: ~USD 40 bn growing towards USD 150 bn by FY30; components are short in 2026',
  blocks: [
    { p: `${rup(D.industry.ems)} ${rup(D.industry.policy)}` },
    { p: `**2026 is a shortage year.** ${rup(D.industry.supply)} For an EMS company this raises revenue (prices are passed through) but dilutes margins, delays deliveries and ties up cash in inventory: Kaynes chose to stock up from February 2026, taking inventory to ~105 days by June.` },
    { p: `**Who else does this.** ${rup(D.industry.competition)} Kaynes is closest in mix to Syrma SGS among listed peers, but more weighted to industrial, rail and defence and with more of its own products.` },
    { callout: '**So what:** the market is growing fast and policy is pushing value addition into components (PCBs, chip packaging), where Kaynes has invested early. But scale and capital matter in this business, and the 2026 component cycle favours companies with strong balance sheets. Kaynes\' balance sheet is the weakest part of its story.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the tailwind reach Kaynes? Revenue yes; profit and cash, not yet',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches revenue?', 'Reaches profit?', 'Evidence'], wide: [3], rows: [
      ['Industrial and power electronics demand', 'Yes', 'Yes', 'Industrial +31% in Q1FY27; margin-rich, qualified programmes'],
      ['Railway safety (Kavach) and signalling', 'Yes', 'Yes', 'Railways +81% in Q1FY27; rail product margins "north of 30%" (Q4FY26 call); Kavach pipeline ~₹27 cr in one zonal tender (AR FY26)'],
      ['EV electronics', 'Yes, unevenly', 'Partly', 'Auto +35% in Q1FY27; but the largest EV two-wheeler client cut orders ~90% in FY26; a new large EV client in serial supply from Q1FY27'],
      ['Smart meters (RDSS)', 'Yes', 'Not in cash', '₹971 cr revenue in FY26 but ₹1,365 cr of receivables; supplies cut in Q1FY27'],
      ['China+1 / exports', 'Yes', 'Yes', 'August Electronics (Canada): overseas revenue ₹24 cr → ₹102 cr in Q1; customers include Honeywell, Otis, Eaton'],
      ['Semiconductor Mission (OSAT) and ECMS (PCB)', 'From H2FY27', 'Later', '₹1,200 cr invested; 70% capital subsidy on OSAT; first revenue Q3FY27; start-up losses meanwhile'],
    ], source: 'Q4FY26 and Q1FY27 calls and presentations; PL (10-Aug-2026); AR FY26' } },
    { pair: [
      { type: 'column', title: 'Quarterly revenue: ₹673 cr (Q1FY26) to ₹946 cr (Q1FY27)', unit: '₹ crore', x: QL, series: [{ name: 'Revenue', values: SQ.map(q => q.total), fmt: 'num' }], labels: 'all', source: 'Company results (as reported)' },
      { type: 'column', title: 'Core EMS by quarter: ₹442 cr to ₹742 cr', unit: '₹ crore', x: QL, series: [{ name: 'Core EMS', values: SQ.map(q => q.ems), fmt: 'num' }], labels: 'all', source: 'Q4FY26 and Q1FY27 calls' },
    ] },
    { callout: `**Verdict:** the tailwind reaches revenue: core EMS rose from ₹${n0(q0.ems)} cr to ₹${n0(q1.ems)} cr in a year (+${Math.round((q1.ems / q0.ems - 1) * 100)}%, including the August Electronics acquisition). It reaches EBITDA (a ~15.6% margin). It does not yet reach net profit or cash: Q1FY27 profit fell 24% and operating cash flow was −₹259 cr. Until metering receivables are collected and OSAT/PCB earn money, the tailwind feeds the balance sheet, not the shareholder.` },
  ],
};

module.exports = { business, history, industry, tailwind };
