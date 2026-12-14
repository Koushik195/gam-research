// TITAGARH report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./TITAGARH.ctx');
const { C, D, ROOT, n0, n1, rup, SA } = X;
const q0 = X.SQ.find(q => q.q === 'Q1FY26');
const PR = C.profile, FY = C.fy26, G = C.guidance, Q1 = C.q1fy27;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['TITAGARH', 'JWL', 'TEXRAIL', 'BEML', 'RVNL', 'IRCON', 'RITES', 'CONCOR'];
const fy26 = SA.find(a => a.fy === 'FY26'), oth = FY.revenueConsol - FY.frs - FY.prs;
const sh = v => Math.round(v / FY.revenueConsol * 100);

const business = {
  id: 'business', nav: 'What Titagarh does', kicker: 'The business', title: `Two businesses: freight wagons (${sh(FY.frs)}% of FY26 revenue) and passenger trains (${sh(FY.prs)}%), plus a small shipyard`,
  blocks: [
    { p: `${rup(PR.name)}, based in Kolkata, is ${rup(PR.description)} In FY26 consolidated revenue was ₹${n0(FY.revenueConsol)} cr: **Freight Rail Systems** ₹${n0(FY.frs)} cr (${sh(FY.frs)}%; 7,019 wagons, castings, bridges and track-maintenance vehicles, segment EBIT ₹${n0(FY.frsEbit)} cr, ${n1(FY.frsEbit / FY.frs * 100)}%), **Passenger Rail Systems** ₹${n0(FY.prs)} cr (${sh(FY.prs)}%; 63 metro and Vande Bharat coaches, propulsion and traction motors, EBIT ₹${n0(FY.prsEbit)} cr, ${n1(FY.prsEbit / FY.prs * 100)}%), and ₹${n0(oth)} cr from shipbuilding (Titagarh Naval Systems since 1-Jan-2026) and other subsidiaries.` },
    { exhibit: { type: 'table', title: 'The two businesses', head: ['Segment', 'FY26 revenue (₹ cr)', 'What it makes', 'Main customers', 'Rivals'], wide: [2, 3, 4], rows: [
      ['Freight Rail Systems', n0(FY.frs), 'Freight wagons (BOXNS, BCNA, tank and special wagons), cast bogies and couplers from two foundries, steel bridges, rail-borne maintenance vehicles, wagon leasing (new, FY26)', 'Indian Railways (bulk of volume), private wagon buyers and lessors (steel, cement, logistics), Balmer Lawrie (first lease)', 'Jupiter Wagons, Texmaco Rail, Railways\' own workshops'],
      ['Passenger Rail Systems', n0(FY.prs), 'Stainless-steel and aluminium metro cars, Vande Bharat sleeper coaches (with BHEL), EMU propulsion, traction motors (with ABB localisation)', 'Metro corporations (Pune, Bengaluru, Gujarat, Mumbai), Indian Railways through the BHEL consortium', 'Alstom, BEML, Hyundai Rotem, Siemens, Medha, ICF and other Railways factories'],
      ['Shipbuilding (TNSL)', n0(oth), 'Navy and coastal vessels; Falta shipyard under construction', 'Indian Navy, port and inland-waterway bodies', 'Garden Reach, Cochin Shipyard, private yards'],
    ], source: 'AR FY26 (08-Sep-2026); Q4FY26 presentation (01-Jun-2026); Q1FY27 presentation and call (14-Aug-2026)' } },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Plants', rup(PR.plants)], ['Capacity', rup(PR.capacity)], ['Promoters', rup(PR.promoters)],
    ], source: 'AR FY26; Q1FY27 presentation (slide 5) and call' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From wagon maker (1997) to metro trains: the events that shape the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.corporateActions.map(([w, e]) => [w, rup(e)]), source: rup(C.corporateActionsSrc) } },
    { callout: `**Corporate actions and per-share data:** no split or bonus since FY24. Shares reached 13.47 cr in FY24 after a preferential issue (76 lakh shares at ₹380) and a QIP (75.03 lakh at ₹933), so every forecast and every forward P/E since Apr-2024 is on 13.47 cr shares. The 21.12 lakh promoter warrants (₹947, allotted 4-Nov-2025) are out of the money at ₹${n0(X.price)} and are not counted; if converted they add ~1.6% to the share count and ₹200 cr of cash. **FY25 was restated** in the FY26 accounts for Firema's audited loss: Screener carries the restated EPS (₹${n1(SA.find(a => a.fy === 'FY25').eps)}); the figure first reported was ₹${n1(FY.fy25AsReported.eps)}.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Two markets with one buyer: Railways freight tenders and city metro / Vande Bharat orders',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: rup(D.industry.economics) },
    { p: rup(D.industry.policy) },
    { exhibit: { type: 'table', title: 'What management guided (Jun-Aug 2026)', head: ['Area', 'What management said'], wide: [1], rows: [['Coaches', rup(G.coaches)], ['Wagons', rup(G.wagons)], ['Margins', rup(G.margins)], ['Long term', rup(G.longTerm)]], source: 'Q4FY26 call (01-Jun-2026); Q1FY27 call (14-Aug-2026)' } },
    { pair: [
      { type: 'hbar', title: `Jun-2026 quarter revenue growth: Titagarh +${Math.round((Q1.revenue / Q1.revenueQ1fy26 - 1) * 100)}%`, unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Titagarh Rail', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin across rolling-stock and railway names', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Titagarh Rail', source: 'Screener.in (at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: metro and Vande Bharat reach Titagarh as orders; freight is between tenders',
  blocks: [
    { verdicts: [
      ['Metro build-out (~1,100 km to ~2,000 km by 2030)', 'Yes', '491 metro cars in the book (Pune, Bengaluru, Gujarat, Mumbai); repeat Pune option; aluminium line for future bids.', 'Two-year supply cycles; the main driver of FY27-28E revenue.'],
      ['Vande Bharat sleeper', 'Yes, from FY28', '80 trainsets with BHEL (Titagarh ~51% of car value) plus a 35-year maintenance JV; first train due Q3-Q4 FY27.', 'Series production from FY28 carries our FY29E PRS revenue; a first-of-kind prototype risk.'],
      ['Freight-share target (3 bn t)', 'Not now', `Loading ~1.67 bn t in FY26; wagon output cut to 600-650 a month; the large tender had not been awarded by Aug-2026; FRS revenue −25% in FY26 and −${Math.round((1 - Q1.frs / q0.frs) * 100)}% in Q1FY27.`, 'Freight recovery is an assumption in FY28-29E, not yet an order.'],
      ['Forged wheels (import substitution)', 'Option', '49% JV with Ramkrishna Forgings; 20-year Railways off-take of 80,000 wheels a year; trial production Q2FY27.', 'Start-up losses in EBITDA now; profit share from FY28 if it runs.'],
      ['Shipbuilding', 'Small', 'Book ~₹470 cr; Falta yard (~₹610 cr) running from FY28; investors sought for TNSL.', 'Capital use ahead of returns.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings, presentations and calls to 30-Sep-2026; ICICI Securities via Business Today (15-Sep-2026); GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
