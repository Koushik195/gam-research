// BHEL report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./BHEL.ctx');
const { C, D, A, ROOT, n0, n1, rup, SA, b, A26, Q1, FY26 } = X;
const P = C.profile, OB = C.orderBook.history;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['BHEL', 'CGPOWER', 'THERMAX', 'LT', 'CUMMINSIND', 'KPIL', 'TRITURBINE', 'POWERINDIA'];

const business = {
  id: 'business', nav: 'What BHEL does', kicker: 'The business', title: 'India\'s power-plant maker: boilers, turbines and generators, plus rail, transmission and defence',
  blocks: [
    { p: `Bharat Heavy Electricals, set up in ${P.founded} and ${rup(P.owner)}, designs, makes, erects and services heavy electrical and mechanical equipment from ${P.units.split(':')[0]}. Its core product is the **boiler-turbine-generator (BTG) set** for coal power stations, sold either as equipment or as a full EPC (engineering, procurement and construction) contract that runs four to six years. BHEL sets make up ${P.shares.split(';')[0]} (AR FY26). The **Power** segment (${Math.round(A26.powerRev / A26.rev * 100)}% of FY26 revenue) covers coal, gas, hydro and nuclear sets, spares and services for the installed base, emission-control equipment and, since FY26, coal-to-chemicals plants. The **Industry** segment (${Math.round(A26.industryRev / A26.rev * 100)}%) covers rail traction and trainsets, transmission (transformers, HVDC terminals), defence (naval gun mounts), captive power for steel, aluminium and cement plants, oil & gas equipment, renewables and exports.` },
    { exhibit: { type: 'table', title: 'Two segments, FY26 (₹ crore)', head: ['Segment', 'Revenue', 'Share', 'Segment result (PBIT)', 'Margin', 'Order book Mar-26'], rows: [
      ['**Power**', n0(A26.powerRev), `${Math.round(A26.powerRev / A26.rev * 100)}%`, n0(A26.powerResult), `${n1(A26.powerResult / A26.powerRev * 100)}%`, n0(A26.powerBook)],
      ['**Industry** (incl. exports)', n0(A26.industryRev), `${Math.round(A26.industryRev / A26.rev * 100)}%`, n0(A26.industryResult), `${n1(A26.industryResult / A26.industryRev * 100)}%`, n0(A26.industryBook)],
      { hl: true, cells: ['**Total**', `**${n0(A26.rev)}**`, '**100%**', `**${n0(A26.powerResult + A26.industryResult)}**`, `**${n1((A26.powerResult + A26.industryResult) / A26.rev * 100)}%**`, `**${n0(A26.orderBookEnd)}**`] },
    ], source: 'AR FY26 segment note; segment result is before unallocated corporate costs (₹1,240 cr) and finance cost' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Installed base', rup(P.installedBase)],
      ['Market position', rup(P.shares)],
      ['People', `${n0(P.employees)} employees at Mar-2026 (${n0(P.employeesFy22)} at Mar-2022); employee cost ₹${n0(FY26.employeeCost)} cr in FY26`],
      ['Joint ventures', rup(FY26.jvResults) + '; Raichur Power Corporation; Bharat Coal Gasification & Chemicals (with Coal India)'],
      ['Order book (30-Jun-2026)', `₹${n0(Q1.orderBook)} cr: ${rup(C.orderBook.mixJun26)}`],
    ], source: 'AR FY26; Q1FY27 supplementary information (16-Jul-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Boom, a seven-year drought, and a second thermal cycle',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1964', 'Incorporated as a government company to build India\'s power equipment', 'Supplied 476 coal sets (1,43,010 MW) in India to date'],
      ['Jan-2008', 'The stock peaks at ₹325 (split- and bonus-adjusted) in the first thermal cycle', 'FY15, the earliest year in our data: revenue ₹31,323 cr, net profit ₹1,450 cr'],
      ['FY16-FY22', 'Thermal ordering dries up; Covid stops sites in FY21', `Revenue down to ₹${n0(A.sales[A.labels.indexOf('FY21')])} cr in FY21; losses in FY16, FY20 and FY21 (−₹${n0(-A.pat[A.labels.indexOf('FY21')])} cr); orders only ₹20,379 cr in FY22`],
      ['Sep-2017 / Dec-2018', '1:2 bonus (shares 244.8 cr to 367.1 cr); buyback of ~18.9 cr shares at ₹86 (₹1,628 cr)', 'Shares at 348.2 cr since Jan-2019; per-share history restated'],
      ['FY24-FY26', 'Second thermal cycle: India targets ~97 GW of new coal capacity by 2034-35; BHEL wins ₹77,907 / 92,535 / 75,916 cr of orders', 'Order book from ₹91,336 cr (Mar-23) to ₹2,39,057 cr (Mar-26); revenue +19% in FY25 and FY26'],
      ['FY26', 'Consortium with Titagarh building 80 Vande Bharat sleeper trainsets (with 35 years of maintenance)', 'Transportation book ~₹15,000 cr (Jun-2026)'],
      ['FY26', 'HVDC (Bhadla-Fatehpur) and first coal-gasification orders (₹8,288 cr from BCGCL); 8.9 GW commissioned', `EPS ₹${n1(A.eps[b])}, three times FY25; dividend ₹1.40`],
      ['11-12 Feb-2026', 'Government sells 5% through an OFS at a ₹254 floor (~₹4,400 cr)', 'Promoter stake 63.17% to 58.17%'],
      ['Q1FY27', 'Meja 3x800 MW EPC (~₹21,000 cr) and Dangote export order; first June-quarter profit in eight years', `Order book ₹${n0(Q1.orderBook)} cr`],
    ], source: 'AR FY26; Screener.in; Business Standard (bonus, Sep-2017; buyback, Dec-2018); Business Today and PTI (OFS, Feb-2026); Q1FY27 supplementary information' } },
    { callout: '**Corporate actions and per-share data:** a 1:1 bonus (2007), a split from ₹10 to ₹2 (2011), a 1:2 bonus (2017) and one buyback (2018-19) since FY07; no equity raise. Screener restates per-share history, so all EPS and P/E figures are on today\'s 348.2 cr shares. The Feb-2026 OFS changed ownership, not the share count.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian power equipment: coal ordering is back, for now; grids, nuclear and rail are the longer runway',
  blocks: [
    { p: 'After a decade in which almost no new coal plants were ordered, India went back to coal in 2023-24: peak demand kept beating forecasts, and the Central Electricity Authority\'s long-term plan now calls for 315 GW of coal capacity by FY36 (about 97 GW more than in 2022-23). More than 35 GW was ordered from equipment makers in FY25-26 alone, and BHEL took ~57% of FY26 thermal orders (AR FY26). JM Financial counts a 110 GW+ pipeline (39 GW under construction, 22 GW awarded, 35 GW tendering, 15 GW announced). The cycle will not last for ever: renewables plus batteries are getting cheaper every year, and JPMorgan argues the best of the ordering is already behind us. BHEL\'s other markets (transmission, rail, nuclear, defence) are growing but are more competitive, with global OEMs such as Hitachi Energy, Siemens Energy and GE Vernova in transmission.' },
    { exhibit: { type: 'table', title: 'Forces acting on BHEL\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for BHEL'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: BHEL +40%, second only to Hitachi Energy', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'BHEL', source: 'Screener.in quarterly results' },
      { type: 'hbar', title: 'FY26 EBITDA margin: BHEL still at the bottom of the group', unit: 'EBITDA margin, last full year (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'BHEL', source: 'Screener.in (last full year published by 30-Sep-2026)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: BHEL captures the coal tailwind fully; the rest only partly',
  blocks: [
    { verdicts: [
      ['Coal-power ordering', 'Yes', `~57% of FY26 thermal orders; power order book ₹${n0(A26.powerBook)} cr (Mar-26); Meja (~₹21,000 cr) in Q1FY27.`, 'Drives revenue to FY30; the risk is execution, not demand.'],
      ['Grid and HVDC build-out', 'Partly', 'Bhadla-Fatehpur HVDC; transmission book ~₹14,000 cr; 29 transformers ordered in Q1FY27.', 'A real but contested market (global OEMs lead).'],
      ['Rail modernisation', 'Partly', '80 Vande Bharat sleeper trainsets with Titagarh; traction electrics; maiden Kavach order.', 'Transportation book ~₹15,000 cr; margins unproven.'],
      ['Nuclear and pumped hydro', 'Early', 'Nuclear book ~₹12,000 cr; 60% of installed nuclear secondary side; hydro ~₹5,500 cr.', 'Optional upside from FY29+, depends on policy.'],
      ['Defence indigenisation', 'Small', 'SRGM gun mounts for the Navy; defence book ~₹7,000 cr.', 'Too small to move the numbers.'],
      ['Energy transition (solar, storage)', 'Against BHEL', 'Only ~1,150 MW of solar projects done; no storage franchise.', 'The long-run threat to the coal business.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'AR FY26; Q1FY27 supplementary information; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
