// Cochin Shipyard report, part 2: business, history & corporate actions, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./COCHINSHIP.ctx');
const { C, D, A, ROOT, n0, n1, rup, b, OBM, SA } = X;
const PR = C.profile, OB = C.orderBook.history, FY = C.fy26;
const q1g = sym => { const q = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables.quarters; const i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((q.rows.Sales[i] / q.rows.Sales[j] - 1) * 1000) / 10; };
const PG = ['COCHINSHIP', 'MAZDOCK', 'GRSE', 'HAL', 'BEL', 'BDL', 'SOLARINDS', 'MIDHANI'];
const fy26 = SA.at(-1);

const business = {
  id: 'business', nav: 'What Cochin Shipyard does', kicker: 'The business', title: 'Two businesses in one yard: lumpy shipbuilding (two-thirds of revenue) and high-margin ship repair',
  blocks: [
    { p: `Cochin Shipyard (CSL), set up by the government at Kochi in 1972 and listed in Aug-2017, builds and repairs ships. **Shipbuilding** (₹${n0(fy26.sbRev)} cr, ${Math.round(100 - fy26.srShare)}% of FY26 revenue) covers Navy and Coast Guard vessels (INS Vikrant; eight anti-submarine-warfare shallow-water craft; next-generation missile vessels) and commercial ships, mostly for European owners: multipurpose and short-sea vessels, commissioning service vessels for offshore wind, zero-emission container ships (Samskip), LNG-fuelled container ships (CMA CGM), dredgers and electric tugs. **Ship repair** (₹${n0(fy26.srRev)} cr, ${Math.round(fy26.srShare)}%) runs from the Kochi yard, the new International Ship Repair Facility (ISRF) and leased units in Mumbai, Kolkata and the Andaman & Nicobar Islands; it is the only Indian yard to repair aircraft carriers and claims ~45% of the Indian repair market. Two wholly owned subsidiaries add small-ship capacity: Udupi-CSL (₹618 cr FY26 revenue) and Hooghly-CSL (₹123 cr). Exports were ₹${n0(FY.segments.exportRevenue)} cr of FY26 revenue (31%).` },
    { exhibit: { type: 'table', title: 'The order book by category (₹ crore)', head: ['Category', 'Vessels (Sep-26)', '31-Mar-2026', 'Sep-2026'], wide: [0], rows: [
      ...OBM.map(o => [o.seg, o.vessels == null ? '–' : String(o.vessels), n0(o.mar26), o.latest ? n0(o.latest) : '–']),
      { hl: true, cells: ['**Total**', '**78**', `**${n0(OBM.reduce((t, o) => t + o.mar26, 0))}**`, `**${n0(OBM.reduce((t, o) => t + o.latest, 0))}**`] },
    ], source: rup(X.SG.orderBookMixSrc) } },
    { pair: [
      { type: 'hbar', title: 'Defence is ~54% of the book, exports ~33%', unit: 'Order book, Sep-2026 (₹ crore)', x: OBM.filter(o => o.latest).map(o => o.seg), series: [{ name: 'Balance', values: OBM.filter(o => o.latest).map(o => o.latest), fmt: 'num' }], labels: 'all', source: 'Q1FY27 investor presentation (10-Sep-2026)' },
      { type: 'column', title: 'Repair grew from 17% to 39% of revenue, then 33%', unit: 'Ship repair, % of segment revenue', x: SA.map(a => a.fy), series: [{ name: 'Repair share', values: SA.map(a => a.srShare), fmt: 'pct0' }], labels: 'all', source: 'Consolidated segment reporting; GAM calculation' },
    ] },
    { exhibit: { type: 'table', title: 'Reach and assets', head: ['', 'Detail'], wide: [1], rows: [
      ['Capacity', rup(PR.capacity)],
      ['Repair units and subsidiaries', rup(PR.units)],
      ['People', rup(PR.employees)],
      ['Customers', 'Indian Navy and Coast Guard (two shipbuilding customers were 47% of shipbuilding revenue and two repair customers 61% of repair revenue in FY26, AR note 58); European owners (Wilson, Samskip, ASKO, CMA CGM, Svitzer, a German MPV owner); DCI; port and inland-waterways authorities'],
      ['Partners', 'Drydocks World / DP World (ISRF JV, Vadinar MoU); HBL Engineering (marine batteries JV, 40%); Conoship (23%, pending); KPIT (hydrogen fuel cell); HD KSOE (MoU; block-fabrication JV dropped Sep-2026)'],
    ], source: 'AR FY26; Q1FY27 investor presentation and call (10-Sep-2026)' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From bulk carriers (1981) to INS Vikrant (2022): the events that shape the numbers',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events and what they did to the numbers', head: ['When', 'Event', 'Impact'], wide: [1, 2], rows: [
      ['1972-2009', 'Government yard set up at Kochi (1972); bulk carriers for SCI; repair and export ships; IAC-1 keel laid 2009', 'The carrier contract was nominated, not tendered'],
      ['Aug-2017', 'IPO; listed on NSE/BSE (market value ~₹6,000 cr)', 'Buyback of ₹200 cr in Dec-2018'],
      ['2019-2021', 'Hooghly-CSL (ex-HDPEL, ₹227 cr) and Udupi-CSL (Tebma via insolvency, ₹118 cr); Mumbai, Kolkata, A&N repair units leased', 'Small-ship and repair footprint; subsidiaries 100% owned'],
      ['Jul/Sep-2022', 'INS Vikrant delivered and commissioned', `FY23 revenue −26% and EPS ₹${n1(A.eps[b - 3])} (half FY22): the trough year`],
      ['FY24-25', 'Two aircraft-carrier refits (INS Vikrant, INS Vikramaditya) in ship repair', 'Repair revenue x3 to ₹1,865 cr, segment margin 36-39%; record EPS'],
      ['Jan-2024', 'New 310 m dry dock (₹1,800 cr) and ISRF (₹970 cr) inaugurated; 1:2 share split (face value ₹10 to ₹5) on 10-Jan-2024', 'Gross block x2.5 by FY25; depreciation ₹75 cr (FY24) to ₹130 cr (FY26); 26.31 cr shares'],
      ['Oct-2024', 'Government OFS: 4.95% at a ₹1,540 floor', 'Government 72.86% to 67.91%; domestic institutions 3% to 6.6%'],
      ['FY26', 'CMA CGM order for six LNG container ships (first by an international liner with an Indian yard); Svitzer electric tugs; CMD Madhu S Nair retires (31-Jan-2026)', 'Export book ₹6,025 cr at Mar-26; working capital and short-term loans up'],
      ['Jun-Jul 2026', 'Marine-battery JV with HBL (40%); government OFS of up to 5.04% at a ₹1,400 floor (7-8 Jul)', 'Government 63.33% (Sep-2026 deck)'],
      ['Sep-2026', 'Board approves ISRF transfer to a 50:50 JV with Drydocks World for ₹1,800 cr; Tuticorin land (₹306 cr); block-fabrication JV with HD KSOE dropped', 'Not in our forecasts until approved (ISRF); capex in our model'],
    ], source: 'Company presentations, AR FY26, Q1FY27 call; Business Standard (Oct-2024 OFS); Business Today (Jul-2026 OFS)' } },
    { callout: '**Corporate actions and per-share data:** one share split (1:2, 10-Jan-2024; sometimes described as a bonus, it was a sub-division of each ₹10 share into two ₹5 shares, AR FY26 note 22) and a ₹200 cr buyback in Dec-2018 since listing. Screener restates per-share history for the split, so every EPS, price and P/E figure in this report is on today\'s 26.31 cr shares. The government sold 4.95% in Oct-2024 and up to 5.04% in Jul-2026.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Indian shipbuilding: a big naval and commercial pipeline, now tendered and shared',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.economics)} That is why CSL's FY24-25 profit came from repair, and why export growth shows up as inventory before it shows up as cash.` },
    { p: rup(D.industry.policy) },
    { exhibit: { type: 'table', title: 'The pipeline CSL is chasing (status on 30-Sep-2026)', head: ['Programme', 'Size (₹ crore)', 'Status', 'CSL\'s position'], wide: [2, 3], rows: C.pipeline.defence.filter(r => !/IAC-2/.test(r[0])).concat([['IAC-2 (second carrier)', 'n.d.', 'Not at the acceptance-of-necessity stage (CMD)', 'Natural builder if ever ordered; no visibility']]).concat(C.pipeline.commercial.map(r => [r[0], r[1], r[2], 'Bidding / negotiating'])), source: 'Q1FY27 call (10-Sep-2026); sizes as stated by the CMD' } },
    { pair: [
      { type: 'hbar', title: 'Jun-2026 quarter revenue growth: CSL +2%', unit: 'Revenue growth, Jun-2026 quarter, year on year (%)', x: PG.map(X.shortName), series: [{ name: 'Growth', values: PG.map(q1g), fmt: 'pct' }], labels: 'all', highlight: 'Cochin Shipyard', source: 'Screener.in (consolidated quarters)' },
      { type: 'hbar', title: 'FY26 EBITDA margin: shipyards earn less than defence electronics', unit: 'EBITDA margin, FY26 (%)', x: PG.map(X.shortName), series: [{ name: 'Margin', values: PG.map(s => X.P[s]?.ebitdaMargin ?? null), fmt: 'pct' }], labels: 'all', highlight: 'Cochin Shipyard', source: 'Screener.in (peers at the 30-Sep-2026 close)' },
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the pipeline is real, but it reaches CSL as tendered, lower-margin work',
  blocks: [
    { verdicts: [
      ['Navy fleet expansion', 'Partly', `Book ₹${n0(OB.at(-1)[1])} cr (defence ₹11,900 cr); L1 on NGSV (~₹5,000 cr) for about a year; LPD/MCMV RFPs not yet out.`, 'Orders come, slowly; margins are bid, not nominated.'],
      ['Aircraft carriers (IAC-2)', 'No', 'Not at AoN stage (CMD, 10-Sep-2026).', 'The biggest option is not even started.'],
      ['Commercial and export shipbuilding policy', 'Yes, with a cost', 'Export book ₹7,200 cr; 432-vessel demand aggregation; capex subsidy and interest subvention schemes.', 'Revenue grows; cash comes at delivery; Asian price competition.'],
      ['Ship-repair clusters', 'Yes, later', 'ISRF (82 ships a year) moving into a DDW JV; Vadinar 36 months after clearance; Tuticorin at DPR stage.', 'Adds revenue from FY28-29; ISRF profit becomes a 50% share.'],
      ['Green vessels and marine electrification', 'Small', 'Hydrogen and electric vessels delivered; HBL battery JV targets ₹640 cr revenue by 2031 (CSL 40%, equity-accounted).', 'Capability, not yet profit.'],
    ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company filings, presentations and calls; press and broker reports to 30-Sep-2026; GAM Research' },
  ],
};

module.exports = { business, history, industry, tailwind };
