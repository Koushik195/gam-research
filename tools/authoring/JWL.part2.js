// JWL report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./JWL.ctx');
const { C, D, ROOT, n0, n1, rup, SA, SQ, P, shortName } = X;
const PR = C.profile, FY = C.fy26, L = SA.at(-1), T = FY.standalone.revenue;
const PG = ['JWL', 'TITAGARH', 'TEXRAIL', 'BEML', 'RVNL', 'IRCON', 'RITES', 'CONCOR'];
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return i < 0 || j < 0 ? null : Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const sh = v => `${Math.round(v / T * 100)}%`;

const business = {
  id: 'business', nav: 'What Jupiter does', kicker: 'The business', title: `A wagon maker (${sh(L.wagRev)} of FY26 standalone revenue) that also makes wheelsets, truck bodies and batteries`,
  blocks: [
    { p: `${rup(PR.name)}, based in Kolkata, is ${rup(PR.description)} It sells to Indian Railways, to private companies that run their own trains (steel, cement, logistics) and to truck makers. Three customers made up 52% of FY26 revenue. Exports are almost nil.` },
    { exhibit: { type: 'table', title: 'What it sells (FY26)', head: ['Business', 'Revenue (₹ cr)', 'What it is', 'Where it stands'], wide: [2, 3], rows: [
      ['Wagons', n0(L.wagRev), `${n0(L.wagons)} freight wagons with Jupiter's own bogies and couplers`, '8,718 in FY25; capacity about 1,000 a month'],
      ['Truck bodies and parts', n0(L.cvRev), `${n0(L.cvUnits)} load bodies and components for commercial vehicles`, 'The old CEBBCO business; revenue flat since FY22'],
      ['Containers', n0(L.ctRev), `${n0(L.containers)} containers`, 'Management aims to double volume in FY27'],
      ['Track crossings and other', n0(L.cmsRev + L.othRev), 'Cast steel crossings for tracks, spares and others', 'Small'],
      ['Wheelsets (JTRWF)', n0(L.whlRev), `${n0(L.wheelsets)} wheelsets, plus axles; part is sold to Jupiter itself (~₹182 cr removed on consolidation)`, 'The best subsidiary: ₹57 cr of profit; Q1FY27 volume collapsed to 1,282'],
      ['Batteries and electric vans (JEM, 75%)', '36', 'Battery storage systems, small electric trucks', 'Lost ₹24.6 cr in FY26'],
      ['Freight brakes (Stone India)', 'n.d.', 'Air-brake systems for wagons, approved by RDSO, the Railways\' research body', 'Production started in July 2026; lost ₹29.3 cr in FY26'],
    ], source: 'AR FY26 (MD&A product table, AOC-1); Q1FY27 presentation. Product lines are standalone; JTRWF, JEM and Stone India are subsidiaries.' } },
    { exhibit: { type: 'table', title: 'Subsidiaries and joint ventures (₹ crore)', head: ['Company', 'Turnover FY24 / FY25 / FY26', 'Profit FY24 / FY25 / FY26'], rows: FY.subs.map(r => r.map(rup)), source: 'AR FY24-FY26 (AOC-1 statements). FY24 figures for JTRWF are for the full year; Jupiter bought it on 20-Mar-2024.' } },
    { exhibit: { type: 'table', title: 'Plants and owners', head: ['', 'Detail'], wide: [1], rows: [['Plants', rup(PR.plants)], ['Capacity', rup(PR.capacity)], ['Promoters', rup(PR.promoters)]], source: 'AR FY26; Q1FY27 presentation; Q4FY26 call' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'A 2022 reverse merger, three share sales and a string of small acquisitions',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event'], wide: [1], rows: C.corporateActions.map(r => r.map(rup)), source: rup(C.corporateActionsSrc) } },
    { callout: '**Read old data with care.** On paper CEBBCO bought Jupiter; in substance Jupiter took over CEBBCO. Data sites still show CEBBCO\'s own accounts for FY15-20 and divide Jupiter\'s FY21-22 profit by CEBBCO\'s old 8.95 cr shares (EPS ₹5.97 and ₹5.55). On the 38.74 cr shares after the merger the figures are ₹1.4 and ₹1.3. We leave out FY15-20 and use the merged share count. Since then shares have risen to 42.74 cr through three QIPs and the Tatravagonka warrants, and nothing is outstanding.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'One large buyer, one scarce part: how the wagon business works',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: rup(D.industry.economics) },
    { p: rup(D.industry.policy) },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter: Jupiter grew fastest, from the lowest base', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Jupiter Wagons', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin across rolling-stock and railway names', unit: 'EBITDA margin, FY26 (%)', x: PG.map(shortName), series: [{ name: 'Margin', values: PG.map(s => P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Jupiter Wagons', source: 'Screener.in (at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the themes are real, but few had reached the order book by September 2026',
  blocks: [
    { verdicts: [
      ['Railways spending (₹2.93 lakh cr in FY27)', 'Not yet', 'Order book down from ₹7,102 cr (Mar-2024) to ₹4,550 cr (Jun-2026); no large wagon tender floated by 30-Sep-2026.', 'Our FY28-29E wagon growth assumes the tender comes. It is an assumption, not an order.'],
      ['Private freight trains', 'Yes', '~80% of the ~7,000 wagons on order are private; ₹475 cr of orders in Q1FY27 (JSW, Central Warehousing, Orissa Alloy).', 'Keeps the plants partly busy; too small to fill them.'],
      ['Making wheels in India', 'Yes, from FY29', 'Odisha plant (100,000 wheelsets a year); Tatravagonka off-take for 10 years; Lucchini as partner.', 'Large revenue, little profit in the first full year; 25% of it belongs to the partners.'],
      ['Battery storage', 'Small', 'JEM turnover ₹36 cr; orders above ₹500 cr, of which ~₹400 cr is a project JEM must build and own for 15 years.', 'Needs capital; still losing money.'],
      ['Faster passenger trains', 'Small', 'Brake discs with Kovis make a small profit; the Dako brake venture lost ₹28 cr in FY26.', 'No visible earnings yet.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings, presentations and calls to 30-Sep-2026; PRS India; GAM Research' },
  ],
};
if (SQ.at(-1).q !== 'Q1FY27') throw new Error('JWL: last quarter must be Q1FY27');
module.exports = { business, history, industry, tailwind };
