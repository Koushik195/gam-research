// Chalet report, part 2: business, history, industry, tailwind test.
const fs = require('fs');
const path = require('path');
const X = require('./CHALET.ctx');
const { C, ROOT, n0, n1, Q1, FY26, A } = X;
const scr = sym => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'raw', sym, 'screener.json'), 'utf8')).tables;
const marginOf = sym => { const t = scr(sym)['profit-loss'], i = t.periods.indexOf('Mar 2026'); return Math.round(t.rows['Operating Profit'][i] / t.rows.Sales[i] * 1000) / 10; };
const growthOf = sym => { const q = scr(sym).quarters, r = q.rows.Sales, i = q.periods.indexOf('Jun 2026'), j = q.periods.indexOf('Jun 2025'); return Math.round((r[i] / r[j] - 1) * 1000) / 10; };
const IND = ['CHALET', 'INDHOTEL', 'EIHOTEL', 'LEMONTREE', 'ITCHOTELS'], IN = C.industry.icraSep26;
const coreM = Math.round(X.ann('FY26').coreEbitda / (FY26.hotelRev + FY26.rentalRev) * 1000) / 10;

const business = {
  id: 'business', nav: 'What Chalet does', kicker: 'The business', title: 'A landlord of hotels and offices: it owns the buildings, Marriott mostly runs the hotels, and the Raheja family owns two-thirds of it',
  blocks: [
    { p: `Most hotel companies you know (Taj, Oberoi, ITC) sell a brand. Chalet owns **buildings**. It develops and owns large hotels, then hires an operator: Marriott runs eight of the eleven and Accor one. The operator brings the brand, the booking system and the loyalty programme and takes a fee; Chalet keeps the profit and carries the debt. Royalty and management fees were ₹${n1(FY26.royaltyMgmtFees)} cr in FY26, ${n1(FY26.royaltyMgmtFees / FY26.hotelRev * 100)}% of hotel revenue, and commissions on bookings another ₹${n1(FY26.commission)} cr.` },
    { p: `Two other businesses share the land. **Offices**: 2.4 million sq ft at Powai and Sahar in Mumbai and Whitefield in Bengaluru, 91% committed. **Flats**: one project in Koramangala, Bengaluru, 321 units, almost all sold and being handed over in FY26-27. The flats are a one-off. Since 2025 Chalet also has its own brand, **Athiva**, on the Khandala resort and (with Marriott's Autograph Collection) the Vashi hotel; management has named five more properties with about 900 rooms that will move to it.` },
    { exhibit: { type: 'table', title: 'The hotels (3,389 rooms at 30-Jun-2026)', head: ['Hotel', 'City', 'Rooms', 'Run by'], rows: [...C.hotels.map(h => [h[0], h[1], n0(h[2]), h[3]]), { hl: true, cells: ['**Total**', '', `**${n0(C.hotels.reduce((t, h) => t + h[2], 0))}**`, ''] }], source: 'AR FY26; Q1FY27 deck; Vashi was renamed Athiva Pulse on 25-Aug-2026' } },
    { exhibit: { type: 'table', title: 'FY26 by business (₹ crore)', head: ['', 'Revenue', 'EBITDA', 'Margin', 'Segment profit before tax', 'Segment assets'], rows: [
      ['Hotels', n0(FY26.hotelRev), n0(FY26.hotelEbitda), n1(FY26.hotelEbitda / FY26.hotelRev * 100) + '%', n0(FY26.segPbt.hotel), n0(FY26.segAssets.hotel)],
      ['Offices', n0(FY26.rentalRev), n0(FY26.rentalEbitda), n1(FY26.rentalEbitda / FY26.rentalRev * 100) + '%', n0(FY26.segPbt.rental), n0(FY26.segAssets.rental)],
      ['Flats (one-off)', n0(FY26.resiRev), n0(FY26.resiEbitda), '36.9%', n0(FY26.segPbt.resi), n0(FY26.segAssets.resi)],
      ['Corporate costs', '–', `−${n0(X.ann('FY26').corp)}`, '', '', ''],
      { hl: true, cells: ['**Consolidated**', `**${n0(X.ann('FY26').consRev)}**`, `**${n0(A.ebitda[11])}**`, '42.9%', '', ''] },
    ], source: 'AR FY26 (PDF p344); Q4FY26 call; corporate costs are our derivation (segment EBITDA less consolidated operating EBITDA)' } },
    { pair: [
      { type: 'hbar', title: 'FY26 margin: Chalet\'s core is in line with the best', unit: 'Operating EBITDA margin, FY26 (%); Chalet without flats', x: IND.map(X.shortName), series: [{ name: 'Margin', values: IND.map(s => (s === 'CHALET' ? coreM : marginOf(s))), fmt: 'pct' }], labels: 'all', highlight: 'Chalet', source: 'Screener.in; Chalet core = hotels and offices after corporate costs. Offices earn 83% and lift it' },
      { type: 'hbar', title: 'Q1FY27 growth: Chalet in the middle', unit: 'Revenue growth, June 2026 quarter, year on year (%); Chalet without flats', x: IND.map(X.shortName), series: [{ name: 'Growth', values: IND.map(s => (s === 'CHALET' ? Q1.exResiGrowthPct : growthOf(s))), fmt: 'pct' }], labels: 'all', highlight: 'Chalet', source: 'Screener.in; Q1FY27 deck' },
    ] },
    { callout: '**Why the model matters:** owning gives Chalet all the upside when rates rise, and all the pain when guests stay away: in FY21 EBITDA fell to ₹7 cr. It also means growth costs money. A brand company can add rooms with other people\'s capital; Chalet adds debt or equity.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From a family hotel arm to a listed landlord: an eight-year dispute over flats, a Covid loss, a ₹1,000 cr share placement and three resorts',
  blocks: [
    { exhibit: { type: 'table', title: 'Key events', head: ['When', 'Event'], wide: [1], rows: C.history, source: 'Annual reports FY22-26; exchange filings; company calls; Screener.in' } },
    { callout: '**Corporate actions and per-share data:** no split or bonus. The placement of 1.26 cr shares on 3-Apr-2024 raised the count from 20.5 cr to 21.8 cr; small option exercises brought it to 21.9 cr. Our multiple history uses the share count of each date and takes the ₹1,000 cr off net debt from the day the money came in.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Demand is still ahead of supply, but growth has slowed: the West Asia conflict took foreign guests away from exactly the cities Chalet serves',
  blocks: [
    { p: `Business hotels in big Indian cities have had four good years because few were built. ICRA (${X.shortDate(IN.published)}) expects premium-hotel revenue to grow ${IN.fy27RevGrowth} in FY27 after ${IN.fy26RevGrowthPct}% in FY26, with occupancy of ${IN.fy27OccPct}. Chalet is more exposed to foreign visitors than most: about 40% of its business comes from them. In March 2026 alone it lost about 9,000 room nights to cancellations after the conflict in West Asia. Airline crews, a steady source of rooms near Mumbai airport and at Powai, also fell.` },
    { exhibit: { type: 'table', title: 'Forces acting on Chalet (as of 30-Sep-2026)', head: ['Theme', 'Direction', 'What it means for Chalet'], wide: [2], rows: [
      ['Few new luxury hotels in city centres and near airports', 'Positive', 'Supports room rates (+8.5% in Q1FY27).'],
      ['Foreign guests and airline crew (West Asia)', 'Negative in 2026', 'Occupancy in Mumbai fell to 68.5% from 71.9% in Q1FY27; Hyderabad and Bengaluru also felt it.'],
      ['Office demand from global companies', 'Positive', 'Office space 91% committed; monthly rent up to ₹29 cr in June 2026 from ₹25 cr a year earlier.'],
      ['Weddings, events and short trips', 'Positive', 'Resort revenue per room +19% in Q1FY27, from a low base (51% occupancy).'],
      ['Industry growth slowing to 7-9% (ICRA)', 'Negative', 'Less help from rates; new rooms must fill.'],
    ], source: 'ICRA (29-Sep-2026); Q3FY26, Q4FY26 and Q1FY27 calls; Q1FY27 deck; PL Capital (30-Jul-2026)' } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: Chalet catches the rate cycle and the office boom; it misses the asset-light trend',
  blocks: [{ verdicts: [
    ['Rising room rates', 'Yes', `Room rate ₹${n0(C.kpis.FY26.adr)} in FY26, +13% on FY25 and 67% above FY19.`, 'An owner keeps all of it, after fees.'],
    ['Business travel and events in big cities', 'Partly', 'Occupancy 67% in FY26 (73% a year earlier); building work at Powai and Vashi and new rooms explain part of it.', 'The assets are right; the rooms are not full.'],
    ['Office leasing', 'Yes', 'Office revenue +55% in FY26 and +18% in Q1FY27.', 'A steadier income than hotels, worth about a quarter of our target.'],
    ['Domestic leisure', 'Early', 'Resorts ran at ~43% occupancy in FY26; management wants 60-65%.', 'Three resorts bought or rebuilt since 2023 have yet to prove their returns.'],
    ['Owners paying brands to run hotels', 'No', 'Chalet pays these fees; Athiva is meant to cut them, but is mostly a name on Chalet\'s own hotels.', 'Brand owners can earn fees on other people\'s buildings; Chalet cannot.'],
  ], head: ['Industry tailwind', 'Captured?', 'Evidence', 'So what'], title: 'Tailwind test', source: 'Company decks and calls (2025-26); AR FY26; GAM Research' }],
};
module.exports = { business, history, industry, tailwind };
