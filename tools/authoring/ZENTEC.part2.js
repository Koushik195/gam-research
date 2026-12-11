// Zen Technologies report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./ZENTEC.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, BL, LINES, LNAME, FY26, Q1, SA } = X;
const P = C.profile, CA = C.corporateActions, QIP = CA.qip;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['ZENTEC', 'BEL', 'HAL', 'BDL', 'SOLARINDS', 'MIDHANI', 'MAZDOCK', 'GRSE', 'DATAPATTNS'];
const yr = fy => SA.find(a => a.fy === fy);

const business = {
  id: 'business', nav: 'What Zen does', kicker: 'The business', title: 'Simulators that train soldiers, and systems that find and stop drones',
  blocks: [
    { p: `Zen Technologies (Hyderabad; established in 1993; listed on the NSE since 2015) designs and makes **combat-training solutions** (virtual simulators for tanks, infantry weapons, artillery, air-defence guns and driving; live firing ranges and tank targets; combat training centres; and, through Applied Research International, naval, marine and offshore simulators) and **counter-drone systems** (radar and RF detection, jamming and GNSS spoofing, integration with L-70 and ZU-23 air-defence guns and remote weapon stations). Since FY25 it has added drones and loitering munitions (TISA Aerospace), the HyperStrike interceptor drone, drone motors and propulsion (Vector Technics), an unmanned ground vehicle (Vrishabh), ammunition and a cyber-security suite. Customers are the Army, Navy, Air Force (new), paramilitary and state police, and export customers in the Middle East, Africa, South-East Asia and the CIS. It reports one segment ("Defence and Homeland") and does not split revenue by product line for full years.` },
    { exhibit: { type: 'table', title: 'Where the FY26 revenue came from (GAM build)', head: ['Source', '₹ crore', 'Share', 'What it is'], wide: [3], rows: [
      ...LINES.map(k => [LNAME[k], n0(BL.FY26[k]), `${n1(BL.FY26[k] / A.sales[b] * 100)}%`, { equipment: 'Simulators, live ranges, counter-drone systems and hardware delivered by Zen itself (standalone revenue ₹423 cr less services)', amc: 'Annual maintenance contracts from year 3 of a simulator\'s ~10-year life, training courses (AR: "services" revenue ₹76.6 cr)', subsidiaries: 'ARI (~₹131 cr, ~30% PAT margin), Unistring (EW/RF), ~₹10 cr from the rest (CFO, 4-May-2026)' }[k]]),
      { hl: true, cells: ['**Total**', `**${n0(A.sales[b])}**`, '**100%**', `Domestic ₹${n0(P.revenueGeoFy26.domestic)} cr, overseas ₹${n0(P.revenueGeoFy26.overseas)} cr (FY25: ₹${n0(P.revenueGeoFy25.overseas)} cr overseas)`] },
    ], source: 'AR FY26 note 41 (geography, timing); Q4FY26 call (standalone and subsidiary revenue); GAM split' } },
    { exhibit: { type: 'table', title: 'The group after the FY25-26 acquisitions', head: ['Company', 'Zen\'s stake (cost)', 'What it does'], wide: [2], rows: C.subsidiaries.map(r => r.map(rup)), source: 'AR FY26 (notes 5, consolidation table); Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['People', rup(P.employees)],
      ['R&D', rup(P.rd)],
      ['Customers', rup(P.customersFy26)],
      ['Certifications', P.certifications],
      ['Order book (30-Jun-2026)', `₹${n0(Q1.orderBookEnd)} cr: equipment ₹${n0(Q1.orderBookEquipment)} cr, AMC ₹${n0(Q1.orderBookAmc)} cr; domestic ₹${n0(Q1.orderBookDomestic)} cr, export ₹${n0(Q1.orderBookExport)} cr`],
    ], source: 'AR FY26; Q1FY27 investor presentation' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Thirty years of simulators; a near-death order drought in FY21-22; a counter-drone breakout',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1993-2015', 'Founded by Ashok and Kishore Dutt Atluri; first tank simulator, UAV and infantry simulators, combat training centres (AR FY26 timeline)', 'Revenue ₹50-150 cr a year; profitable but lumpy'],
      ['FY21-22', 'Few orders from the forces; counter-drone system launched (2021)', `Revenue ₹${yr('FY21').rev} cr and ₹${yr('FY22').rev} cr; EPS ₹0.39 and ₹0.25`],
      ['25-Nov-2021', rup(CA.ccd.what), 'Shares +5% (consolidated count 7.95 cr → 8.40 cr in FY24); ₹87 cr of equity'],
      ['FY23-25', 'First anti-drone order (2022); simulator and counter-drone orders scale up; a large anti-drone export order', `Revenue ₹219 cr → ₹440 cr → ₹974 cr; EPS ₹5.4 → ₹15.2 → ₹31.0 (the earnings break)`],
      ['23-Aug-2024', `QIP of ${QIP.shares.toFixed(2)} lakh shares at ₹${QIP.price} (₹${n0(QIP.amount)} cr)`, `Shares ${QIP.sharesBefore.toFixed(2)} cr → ${QIP.sharesAfter.toFixed(2)} cr (+7.4%); cash ~₹1,200-1,300 cr since`],
      ['Feb-2025 to Nov-2025', 'Acquires ARI (76%, then 100%), Vector Technics (51%), Bhairav Robotics (45%), TISA Aerospace (76%), Anawave (76%); US$10 m into the US subsidiary', 'Subsidiaries ₹260 cr of FY26 revenue; minorities ₹24 cr of FY26 profit; goodwill ₹76 cr'],
      ['FY25-26', 'Order inflow ₹221 cr in FY25; Operation Sindoor (May-2025) validates the counter-drone system; ₹1,175 cr of FY26 inflows', 'FY26 revenue −29%, EPS −31%; book rebuilt to ₹1,336 cr at Mar-26'],
      ['Q1FY27', 'HyperStrike interceptor, AI counter-drone, Vrishabh UGV, smart-border suite launched; Arms Act licence; ₹177.5 cr tank-simulator order (July)', 'Revenue ₹142 cr; margin 27%; execution back-ended'],
    ], source: 'AR FY25-26; investor presentations and calls; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** two equity issues since 2021 (the CCD preferential, converted by May-2023, and the Aug-2024 QIP); no split, bonus or buyback in the window. Screener\'s annual EPS uses the weighted share count, so our forward-P/E series needs no adjustment; our EV series uses each year\'s implied share count and adds the QIP cash until the Mar-2025 balance sheet is public. The share count on 30-Sep-2026 is 9.03 cr (face value ₹1).' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Training and counter-drone: more money and urgency, but tender timing rules everything',
  blocks: [
    { p: rup(D.industry.budgetText) },
    { p: 'For Zen the budget headline matters less than whether specific tenders are floated. Simulators are bought in batches by each arm; counter-drone systems have moved to fast-track procurement since 2025, with ~12-month delivery. The CMD estimates the army and navy simulator market at "upwards of" ~₹25,000 cr (27-Jul-2026), and sizes demand from training hours (e.g. 2,400 tank simulators for India\'s tank crews vs a "small slice" procured), but no large simulator tender was floated in FY26-Q1FY27: "the problem is of demand… the government has not floated any tenders in the recent times." Counter-drone is more competitive: BEL, Adani Defence, Paras Defence and many start-ups, with IDDM (designed-in-India) rules that have so far disqualified bidders without their own code and drawings.' },
    { exhibit: { type: 'table', title: 'Forces acting on Zen\'s markets (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Zen'], wide: [2], rows: D.industry.themes.map(r => r.map(rup)), source: rup(D.industry.src) } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: Zen −10%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Zen Technologies', source: 'Screener.in quarterly results' },
      { type: 'hbar', title: 'FY26 EBITDA margin: Zen among the highest', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Zen Technologies', source: 'Screener.in (FY26 annual)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: counter-drone yes; simulators and exports not yet',
  blocks: [
    { verdicts: [
      ['Counter-drone after Operation Sindoor', 'Yes', '~₹800 cr of anti-drone orders after the operation (CMD); Q3-Q4FY26 inflows ₹1,017 cr; hard-kill orders ~₹40 cr.', 'The main driver of the FY26 order recovery.'],
      ['Simulator modernisation', 'Not yet', 'No large simulator tender in FY26-Q1FY27; ₹177.5 cr upgrade order in July-2026; ₹700-800 cr "incoming".', 'The second leg of the ₹4,000 cr target; still a promise.'],
      ['Navy and Air Force training', 'Partly', 'ARI (naval simulation) ~₹131 cr of FY26 revenue; C295 simulator R&D done, no Air Force order yet.', 'Acquired, not organic, so far.'],
      ['Indigenisation (IDDM, Buy-Indian)', 'Yes', 'Foreign-code bidders disqualified in recent counter-drone tenders; Zen single qualified vendor in some.', 'Protects price for now; competition will rise.'],
      ['Exports', 'No (FY26)', `Overseas revenue ₹${n0(C.profile.revenueGeoFy25.overseas)} cr in FY25 → ₹${n0(C.profile.revenueGeoFy26.overseas)} cr in FY26; export book ₹${n0(Q1.orderBookExport)} cr at Jun-26.`, 'US ambition (US$100 m in year three) is long-dated.'],
      ['Drones, propulsion, robotics', 'Early', 'Vector Technics had a "very small turnover"; UGV trials pending; "at least two to three years" for robotics (CFO).', 'Option value, R&D cost today.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company calls and presentations (May and Jul-2026); AR FY26; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
