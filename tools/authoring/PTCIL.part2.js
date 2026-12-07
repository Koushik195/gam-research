// PTC Industries report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./PTCIL.ctx');
const { C, D, EN, n0, n1, rup } = X;

const business = {
  id: 'business', nav: 'What PTC does', kicker: 'The business', title: 'Three businesses under one roof: a castings exporter, a titanium start-up and a UK machine shop',
  blocks: [
    { p: `**PTC Industries (standalone)** is the 1963 foundry: investment, centrifugal and "Replicast" castings in stainless, duplex, nickel and cobalt alloys for valves, pumps, LNG, marine, oil and gas, energy and some defence customers. It earned ₹${n0(EN.standalone.revFy26)} cr of revenue in FY26 (+19%), about 59% exported, at an EBITDA margin of only ~10% before other income.` },
    { p: `**Aerolloy Technologies** (100%, set up in Feb-2020) is the growth engine. At the Strategic Materials Technology Complex in the Uttar Pradesh Defence Industrial Corridor (Lucknow) it melts titanium and nickel/cobalt superalloys (vacuum arc, vacuum induction and plasma arc furnaces; an electron-beam furnace was being commissioned), casts them into large vacuum investment castings and forges them on a 4,500/5,100-tonne press. Its customers include Blue Origin (BE-4 rocket-engine castings), Honeywell (long-term agreement), Safran Aircraft Engines (order announced Mar-2025), ISRO's VSSC (titanium ingots), BrahMos and DRDO labs, and, from Aug-2026, Airbus. FY26 revenue ₹${n0(EN.aerolloy.revFy26)} cr (+210%), profit ₹${n0(EN.aerolloy.patFy26)} cr.` },
    { p: `**Trac Precision Solutions** (UK, bought on 19-Dec-2024) machines aero-engine and power-generation parts (five-axis milling, grinding, EDM). It brought ₹${n0(EN.trac.revFy26)} cr of FY26 revenue but only ₹${n1(EN.trac.ebitdaFy26)} cr of EBITDA and ₹${n1(EN.trac.patFy26)} cr of profit. Its role is to give the group a machining step close to European aerospace customers, so PTC can sell finished parts rather than raw castings.` },
    { exhibit: { type: 'table', title: 'The three entities in FY26 (₹ crore)', head: ['', 'Revenue', 'Growth', 'EBITDA (company basis)', 'Net profit', 'What it does'], wide: [5], rows: [
      ['PTC standalone', n0(EN.standalone.revFy26), '+19%', `${n1(EN.standalone.ebitdaInclOiFy26)} incl. ₹${n1(EN.standalone.oiFy26)} cr other income`, n1(EN.standalone.patFy26), 'Castings for oil & gas, LNG, marine, energy, defence'],
      ['Aerolloy Technologies', n0(EN.aerolloy.revFy26), '+210%', `${n1(EN.aerolloy.ebitdaFy26)} (47% of total income)`, n1(EN.aerolloy.patFy26), 'Titanium and superalloy melting, casting, forging'],
      ['Trac Precision (UK)', n0(EN.trac.revFy26), 'first full year', n1(EN.trac.ebitdaFy26), n1(EN.trac.patFy26), 'Precision machining of aero-engine parts'],
      ['Intra-group', n0(EN.intraFy26), '', '', '', 'Sales between the three'],
      { hl: true, cells: ['**Consolidated**', '**602.8**', '**+96%**', '**172.3 (incl. ₹40.5 cr other income)**', '**101.6**', ''] },
    ], source: 'AR FY26 (MD&A, Form AOC-1, note 51); Q4FY26 presentation (Aerolloy and Trac EBITDA). Intra-group: GAM calculation.' } },
    { callout: `**How it makes money:** PTC sells by the part, under long qualification cycles. A customer first places a development order, inspects the first articles, audits the process and only then orders serial volumes. Margins are high once a part is qualified (Aerolloy ~42-45%) because few suppliers can make it. The cost is time and working capital: inventory days were ~1,000 in FY26. Exports were 82% of FY26 revenue (EU 30%, India 18%, UK 17%, US 11%).` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Sixty years a foundry; five years a titanium company, funded by four equity raises',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones and corporate actions', head: ['Date', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1963', 'Founded by Satish Chandra Agarwal as Precision Tools & Castings, an investment-casting foundry', 'Export castings business; ~₹100-140 cr of revenue through the 2010s'],
      ['Feb-2020', 'Aerolloy Technologies incorporated', 'Titanium/superalloy capex from FY21'],
      ['Aug-2022', 'Rights issue: 3 shares for every 2 at ₹10', 'Share count up 2.5x at a tiny price; past EPS restated'],
      ['Dec-2022', 'Preferential shares and warrants at ₹2,349 (~₹214 cr)', 'Net worth ₹168 cr → ₹306 cr (FY23)'],
      ['Jan-2024', 'Preferential issue at ₹6,000 (up to ₹141 cr)', 'Net worth ₹645 cr at Mar-2024'],
      ['Sep-2024', 'QIP: 5.30 lakh shares, ₹700 cr (~₹13,200)', 'Cash ₹382 cr at Mar-2025; promoters 62.9% → 59.8%'],
      ['19-Dec-2024', 'Acquired Trac Precision Solutions (UK)', '+₹247 cr revenue in FY26 at a ~6% EBITDA margin; goodwill ₹63 cr'],
      ['11-May-2025', 'Titanium & Superalloys Materials Plant inaugurated (VAR, VIM, PAM)', 'Aerolloy revenue +210% in FY26'],
      ['Q4FY26', '4,500/5,100 t open-die forging press completes trials', 'Melt-cast-forge under one roof; depreciation up'],
      ['29-Jun-2026', 'Board approves up to ₹1,800 cr of new equity and a higher borrowing limit', 'Not launched by 30-Sep-2026; not in our share count'],
      ['Jul/Aug-2026', 'BrahMos systems order; ARDE titanium cradle; Gun Factory Kanpur; Airbus titanium-castings agreement', 'Development orders; values not disclosed'],
    ], source: rup('AR FY26 and FY25; exchange filings via Business Standard / Business Today (2022-2026); ICRA (27-Apr-2026)') } },
    { callout: 'The share count went from ~0.5 cr (before the 2022 rights issue) to 1.50 cr, and the money raised (~₹1,060 cr) is most of today\'s ₹1,507 cr of net worth. Earnings per share, not profit, is what shareholders get: profit grew 25x in five years, EPS 20x. Another ~5% dilution was approved before our as-of date.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: rup(D.industry.title),
  blocks: [
    { p: rup(D.industry.p1) },
    { p: rup(D.industry.p2) },
    { exhibit: { type: 'table', title: 'Who makes aerospace titanium and superalloy parts', head: ['Company', 'Where', 'What', 'Relevance to PTC'], wide: [3], rows: [
      ['Precision Castparts (Berkshire Hathaway)', 'US', 'Castings, forgings, titanium mill products', 'Dominant incumbent in engine castings'],
      ['Howmet Aerospace', 'US', 'Engine castings, fasteners, titanium structures', 'Incumbent; capacity tight'],
      ['ATI, Carpenter', 'US', 'Titanium and nickel alloys, mill products', 'Material suppliers PTC aims to match'],
      ['VSMPO-AVISMA', 'Russia', 'Titanium', 'Largely cut out of Western supply chains since 2022'],
      ['MIDHANI', 'India (state-owned)', 'Superalloys, titanium, special steels', 'Closest Indian peer in materials'],
      ['Azad Engineering, MTAR', 'India', 'Aero-engine and turbine parts, precision machining', 'Listed Indian peers in components'],
    ], source: 'AR FY26 MD&A; company websites; GAM Research' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the aerospace and defence tailwind reach PTC? Yes, but slowly and through qualification',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach PTC?', 'Evidence'], wide: [2], rows: [
      ['Airbus/Boeing backlogs (~11 years of output)', 'Partly, from FY28+', 'Safran (Mar-2025 order) and Airbus (Aug-2026) are qualification-stage; Trac machines engine parts today'],
      ['Titanium supply squeeze (Russia out)', 'Yes, in principle', 'EBCHR recycling (5,000 tpa) targets aerospace scrap-to-ingot; no serial ingot contract disclosed'],
      ['Indian defence indigenisation', 'Yes', 'BrahMos systems order, ARDE, Gun Factory Kanpur, GTRE engine work; India only 18% of FY26 revenue'],
      ['Space launch growth', 'Yes, small', 'Blue Origin BE-4 castings; ISRO-VSSC titanium ingots'],
      ['Gas-turbine boom (data centres)', 'Yes, via Trac and castings', 'Siemens Energy UK qualification; Trac power-generation parts'],
    ], source: 'AR FY26; presentations Q3FY26-Q1FY27; ICRA 27-Apr-2026' } },
    { callout: `**Verdict:** the tailwinds are genuine and PTC is one of very few Indian companies positioned for them. But they reach the P&L only after qualification, and the company does not disclose an order book. ${rup(D.industry.tailwind[2])}` },
  ],
};

module.exports = { business, history, industry, tailwind };
