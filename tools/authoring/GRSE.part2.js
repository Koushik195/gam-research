// Garden Reach Shipbuilders report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./GRSE.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, RM } = X;
const PR = C.profile, OB = C.orderBook, FY = C.fy26;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['GRSE', 'MAZDOCK', 'COCHINSHIP', 'HAL', 'BEL', 'BDL', 'SOLARINDS', 'MIDHANI'];
const r25 = RM.find(r => r.fy === 'FY25'), r26 = RM.find(r => r.fy === 'FY26');
const LINES = [['shipbuilding', 'Shipbuilding (contract revenue)'], ['shipRepair', 'Ship repair and refits'], ['bdSpares', 'Base & depot spares'], ['baileyBridge', 'Bailey bridges'], ['gun', 'Naval surface guns'], ['dieselEngines', 'Diesel engines'], ['otherOps', 'General engineering, scrap, other']];

const business = {
  id: 'business', nav: 'What GRSE does', kicker: 'The business', title: 'A warship yard first (82% of revenue), with small engineering lines and a growing non-defence book',
  blocks: [
    { p: `Garden Reach Shipbuilders & Engineers (GRSE), a Ministry of Defence company on the Hooghly in Kolkata, builds surface warships for the Indian Navy and Coast Guard: P-17A stealth frigates (three, with Mazagon Dock building four), anti-submarine shallow-water craft, large survey vessels, next-generation offshore patrol vessels, landing craft and fast attack craft. It has delivered more than 100 warships. Around that core it builds research vessels for government ministries, export and commercial ships (12 multipurpose vessels for a German owner, a dredger for Bangladesh, electric ferries for West Bengal), repairs ships, and runs three small engineering lines (Bailey bridges, deck machinery and pumps, naval guns made with BHEL) and a diesel-engine plant in Ranchi. Shipbuilding was ₹${n0(r26.shipbuilding)} cr (${Math.round(r26.shipbuilding / A.sales[b] * 100)}%) of FY26 revenue; spares for the ships it built ₹${n0(r26.bdSpares)} cr; exports ₹${n1(FY.exportRevenue)} cr (AR FY26). It publishes no segment profit (exempt from Ind AS 108).` },
    { exhibit: { type: 'table', title: 'Revenue by product line (₹ crore)', head: ['Line', 'FY25', 'FY26', 'Change'], wide: [0], rows: [
      ...LINES.map(([k, nm]) => [nm, n0(r25[k]), n0(r26[k]), r25[k] ? `${Math.round((r26[k] / r25[k] - 1) * 100)}%` : '–']),
      { hl: true, cells: ['**Revenue from operations**', `**${n0(A.sales[b - 1])}**`, `**${n0(A.sales[b])}**`, `**${Math.round((A.sales[b] / A.sales[b - 1] - 1) * 100)}%**`] },
    ], source: rup(X.SG.revenueMixSrc) } },
    { pair: [
      { type: 'hbar', title: 'P-17A and ASW craft were 47% of the Jun-2026 book; both finish in FY27', unit: 'Order book, 30-Jun-2026 (₹ crore)', x: OB.jun26Mix.map(o => o[0].replace(/ \(.*\)$/, '')), series: [{ name: 'Balance', values: OB.jun26Mix.map(o => o[1]), fmt: 'num' }], labels: 'all', source: rup(OB.jun26Src) },
      { type: 'column', title: 'Spares, repair and bridges grew faster than ships in FY26', unit: 'Non-shipbuilding revenue (₹ crore)', x: ['FY25', 'FY26'], series: [{ name: 'Spares', values: [r25.bdSpares, r26.bdSpares], fmt: 'num' }, { name: 'Repair', values: [r25.shipRepair, r26.shipRepair], fmt: 'num' }, { name: 'Bridges', values: [r25.baileyBridge, r26.baileyBridge], fmt: 'num' }, { name: 'Guns', values: [r25.gun, r26.gun], fmt: 'num', color: '#7a5c99' }], labels: 'all', source: 'AR FY26 note 20' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Capacity', rup(PR.capacity)],
      ['Units', rup(PR.units)],
      ['People', rup(PR.employees)],
      ['Customers', 'Indian Navy and Coast Guard (~74% of the shipbuilding book at Jun-2026); Ministry of Earth Sciences and other research customers; a German owner (Carsten Rehder, per press), Bangladesh, West Bengal; ONGC (LoI)'],
      ['Listing and capital', rup(PR.listing)],
    ], source: 'AR FY26; Q1FY27 call (6-Aug-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a Hooghly workshop (1884) to Navratna (2026): the events that shape the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1884-1960', 'Private engineering workshop; nationalised in 1960 under the Ministry of Defence', 'A Navy yard first, with engineering side lines'],
      ['2015-2019', 'P-17A frigates (three, signed 2015), ASW shallow-water craft (eight, 2019), Survey Vessels Large (four)', 'The programmes behind FY22-27 revenue'],
      ['Oct-2018', 'IPO at ₹118; the government sold ~25.5%', 'Government at 74.50% ever since: no OFS, split, bonus or buyback'],
      ['FY23-FY26', 'Peak build and deliveries; NGOPV, research vessels, German MPVs and ferries added', `Revenue ₹${n0(A.sales[b - 3])} cr to ₹${n0(A.sales[b])} cr; eight ships delivered in FY26`],
      ['2025', 'L1 for five Next Generation Corvettes (~₹33,000 cr); price negotiation completed', 'Not signed by 30-Sep-2026: the swing factor for FY28-29'],
      ['31-Mar-2026', 'Three ships handed over on the last day of FY26; contract amendments on P17A, ASW SWC, NGOPV', 'Receivables x4.7; +₹62.6 cr profit from re-estimates (note 48)'],
      ['19/21-Jun-2026', 'Navratna status; three ships commissioned together at Kolkata', 'More autonomy for the greenfield yards'],
      ['Aug-2026', 'LoIs for four ONGC platform support vessels and an electric tug; greenfield yards announced (~₹4,200 cr)', 'First non-defence PSU order from demand aggregation'],
    ], source: 'AR FY26; Q4FY26 (12-May-2026) and Q1FY27 (6-Aug-2026) calls; Screener shareholding history' } },
    { callout: '**Corporate actions and per-share data:** none since listing. GRSE has had 11.4552 cr shares since the 2018 IPO (no split, bonus, buyback or OFS); asked about a split, the CMD said it is for the administrative ministry and DIPAM to decide (6-Aug-2026). Every EPS, price and P/E figure in this report is on that share count.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian naval shipbuilding: a large pipeline, now tendered and shared among five or six yards',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.economics)} That is why a lull in signing shows up as lower revenue a year or two later, and why GRSE's profit depends on interest as much as on ships.` },
    { p: rup(D.industry.policy) },
    { exhibit: { type: 'table', title: 'The pipeline GRSE is chasing (status on 30-Sep-2026)', head: ['Programme', 'Size (₹ crore)', 'Status', 'GRSE\'s position'], wide: [2, 3], rows: [
      ['Next Generation Corvettes (5 of 8)', '~33,000', 'L1; price negotiated; contract awaited', 'Expected "this quarter" (CMD, Aug-2026)'],
      ['P-17B frigates (7)', '70,000 (AoN)', 'RFP live', 'P-17A builder with Mazagon Dock'],
      ['Mine countermeasure vessels (12)', '36,000 (AoN)', 'RFP expected CY2026; split 8 + 4', 'Bidding'],
      ['Landing Platform Docks (4)', '~35,000', 'RFP expected CY2026', 'Needs a bigger site or partner'],
      ['Fast interceptor craft (120) / follow-on FACs (31)', '~3,500 each', 'Bids due / live', 'Small-ship specialist'],
      ['Interceptor boats (22) / Coast Guard NGOPVs (6)', '1,200-1,300 / ~2,500', 'Bids submitted / live', 'Builds Navy NGOPVs already'],
      ['PSU commercial ships (PSVs, MR tankers, VLGCs, Aframax, containers)', 'n.d.', 'PSV LoI; others tendering', 'With partner yards until the new yards exist'],
    ], source: 'Q1FY27 call (6-Aug-2026); sizes as stated by the CMD' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: GRSE +39%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Garden Reach Shipbuilders', source: 'Screener.in (quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: GRSE among the lowest in defence', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Garden Reach Shipbuilders', source: 'Screener.in (peers at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the pipeline is real, but it reaches GRSE late, shared and at bid margins',
  blocks: [
    { verdicts: [
      ['Navy fleet expansion', 'Partly', `Book ₹${n0(OB.jun26Total)} cr (lowest in ten years); NGC L1 but unsigned; ~₹80,000 cr of live RFPs, most of it P-17B.`, 'Orders come, slowly; FY28 revenue dips before the NGC ramps.'],
      ['Indigenisation', 'Yes', '~80% indigenous by value on SVL and ASW SWC (CMD); GRSE is the integrator, the content goes to BEL, HAL and others.', 'Keeps orders in India; the value-add sits with suppliers.'],
      ['Commercial and export shipbuilding', 'Small', 'German MPVs and Bangladesh dredger ₹1,355 cr; new exports paused to chase domestic PSU demand (CMD); PSV LoI.', 'Diversifies the book; large ships need a new yard.'],
      ['Navratna and capacity', 'Later', '28 to 32 concurrent platforms by end-2026; two greenfield yards (~₹4,200 cr) over 3-5 years.', 'Capex rises well before any revenue.'],
      ['Higher interest on advances', 'Fading', 'Interest income ₹246 cr in FY26 vs ₹250 cr in FY25 on less cash; rates eased.', 'A new NGC advance would restore it.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings and calls; broker and press reports to 30-Sep-2026; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
