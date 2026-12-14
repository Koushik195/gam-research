// Chalet report, part 3: hotels, offices, flats, pipeline, moat.
const X = require('./CHALET.ctx');
const { C, F, SQ, SA, SEG, BL, n0, n1, pc, Q1, FY26, exist, rentBuild, sh, V, CRE, part } = X;
const K = C.kpis, g = (a, c) => pc((a / c - 1) * 100), R = C.resi;

const hotels = {
  id: 'hotels', nav: 'The hotels', kicker: 'Core business: hotels', title: 'Hotels: rates up, occupancy down; Mumbai is stuck behind building sites and missing foreign guests',
  blocks: [
    { p: `Hotel revenue grew ${g(FY26.hotelRev, X.ann('FY25').hotelRev)} to ₹${n0(FY26.hotelRev)} cr in FY26 and EBITDA ${g(FY26.hotelEbitda, X.ann('FY25').hotelEbitda)} to ₹${n0(FY26.hotelEbitda)} cr. The margin slipped to 43.9% from 44.7% because new rooms in Bengaluru and the resorts carry costs before they fill. In Q1FY27 revenue rose ${g(Q1.hotelRev, Q1.hotelRevPy)}: room rate ₹${n0(Q1.adr)} (${g(Q1.adr, Q1.adrPy)}), occupancy ${Q1.occ}% (${Q1.occPy}%). Outside Mumbai, revenue per room grew ${Q1.othersRevparGr}%; **in the Mumbai region, which is about ${Q1.mmrShareHotelRevPct}% of hotel revenue, only ${Q1.mmrRevparGr}%**. Two of the four Mumbai hotels had builders on site: the Powai tower next to the Westin, and the rebuilt Vashi hotel.` },
    { pair: [
      { type: 'column', title: 'Winter is the season: quarterly hotel revenue', unit: 'Hotel revenue (₹ crore)', x: SQ.map(q => q.q), series: [{ name: 'Hotel revenue', values: SQ.map(q => Math.round(q.hotelRev)), fmt: 'num' }], labels: 'all', source: 'Company decks; PL Capital' },
      { type: 'hbar', title: 'Revenue per room: Mumbai lags', unit: 'RevPAR growth, Q1FY27, year on year (%)', x: ['Mumbai region', 'Other business cities and resorts', 'Resorts only', 'All hotels'], series: [{ name: 'Growth', values: [Q1.mmrRevparGr, Q1.othersRevparGr, Q1.resortRevparGr, 6.5], fmt: 'pct' }], labels: 'all', highlight: 'Mumbai region', source: 'Q1FY27 deck and call' },
    ] },
    { exhibit: { type: 'table', title: 'Operating record', head: ['', 'FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26', 'Q1FY27'], rows: [
      ['Room rate (₹)', ...['FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => n0(K[y].adr)), n0(Q1.adr)],
      ['Occupancy', ...['FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => K[y].occ + '%'), Q1.occ + '%'],
      ['RevPAR (₹)', ...['FY19', 'FY21', 'FY23', 'FY24', 'FY25', 'FY26'].map(y => n0(K[y].revpar)), n0(Q1.revpar)],
      ['Hotel EBITDA margin', 'n.a.', 'n.a.', '42.0%', '44.8%', '44.7%', '43.9%', '42.6%'],
    ], source: 'Q1FY27 deck slide 38; AR FY23; segment tables. Q1 is a lean quarter; n.a. = not taken from the filings' } },
    { bullets: [
      '**Dependence on Marriott.** Marriott runs eight of the eleven hotels. It brings guests Chalet could not reach alone, but it also holds the contracts, the brand and the loyalty members. The fee terms are not disclosed.',
      '**Occupancy is the test.** Each point of occupancy on 3,389 rooms at about ₹13,700 a night is worth roughly ₹17 cr of room revenue a year, most of it profit.',
      '**Our forecast.** Existing hotels +8.5% / +9% / +8%, margins 44.5% / 44.5% / 45.5%: occupancy recovers towards 70%, and rates grow 5-6% a year.',
    ] },
    { callout: '**So what:** these are good hotels having an average year. If the builders leave Powai in the second half and foreign guests return, growth in FY28 is easy. If occupancy stays in the mid-60s, the last four years of rate rises will look like the top of a cycle.' },
  ],
};

const rb = rentBuild.map(v => Math.round(v));
const offices = {
  id: 'offices', nav: 'The offices', kicker: 'Second engine: offices', title: 'Offices: ₹254 cr of EBITDA at 83% margins, up 65% in a year; a second Powai tower is next',
  blocks: [
    { p: `Chalet had spare building rights next to its hotels and used them for offices: Sahar (0.5 million sq ft, 95% committed), Powai (0.9 million, 90%) and Whitefield (1.0 million, 89%). Rent rose from ₹${n0(X.ann('FY24').rentRev)} cr in FY24 to ₹${n0(FY26.rentalRev)} cr in FY26 and is running at ₹29 cr a month; management guides ₹30-32 cr in FY27. This income does not depend on tourists, and banks lend against it cheaply: management says current rents could support about ₹2,000 cr of rent-backed loans.` },
    { pair: [
      { type: 'stacked', title: 'Office revenue: the next step is the second Powai tower', unit: 'Office revenue (₹ crore)', x: ['FY24', 'FY25', 'FY26', ...F.years], series: [{ name: 'Existing offices', values: [124, 197, 306, ...BL.rent.existing], fmt: 'num' }, { name: 'New (CIGNUS Powai II, Koramangala)', values: [0, 0, 0, ...BL.rent.cignus2.map((v, i) => v + BL.rent.koramangala[i])], fmt: 'num' }], source: 'Company; GAM estimates' },
      { type: 'line', title: 'Margins improve as space fills', unit: 'Office EBITDA margin (%)', x: SQ.map(q => q.q), series: [{ name: 'Margin', values: SQ.map(q => Math.round(q.rentEbitda / q.rentRev * 1000) / 10), fmt: 'pct' }], labels: 'last', min: 60, max: 95, source: 'Company decks; PL Capital' },
    ] },
    { callout: `**So what:** we value the offices at ${CRE} times Sep-28E EBITDA of ₹${n0(X.R28)} cr, the middle of what four brokers use (10x to 14x), or ₹${n0(part(/^Offices/).perShare)} a share. The risk is concentration: ICRA says the top five tenants pay 66% of the rent. The upside we leave out: the second Powai tower is only about half let on average in our FY29E.` },
  ],
};

const rev2 = R.phase2Msf * R.phase2Psf / 10;
const flats = {
  id: 'flats', nav: 'The flats', kicker: 'One-off: Koramangala', title: 'The Bengaluru flats: a profit that happens once, and whose cash has mostly been collected already',
  blocks: [
    { p: `Raheja Vivarea in Koramangala has 321 flats. The project stopped in FY2014 when Hindustan Aeronautics (HAL) objected to the height near its airport; the company and HAL settled in October 2021, Chalet demolished the floors above the tenth on nine towers and restarted. Phase 1 is handed over (152 flats in FY26, one more in Q1FY27): ₹${n0(FY26.resiRev)} cr of revenue and ₹${n0(FY26.resiEbitda)} cr of EBITDA in FY26. Phase 2 (168 flats, about ₹${n0(rev2)} cr) is due in FY27. After that there is nothing more to sell: the commercial block will be leased.` },
    { exhibit: { type: 'table', title: 'Why we do not add value for the flats (₹ crore, March 2026)', head: ['Item', 'Amount', 'What it means'], wide: [2], rows: [
      ['Sales value of Phase 2 still to be booked', n0(rev2), '0.31 million sq ft at ₹19,833; books in FY27E in our model'],
      ['Advances already received from these buyers', n0(R.flatAdvancesMar26), 'In the bank; has already lowered net debt'],
      ['Still to be collected', `~${n0(R.receivable)}`, 'AR FY26'],
      ['Building cost already spent (inventory)', n0(R.netInventory), 'The rest of the cost is still to be paid; amount not disclosed'],
      { hl: true, cells: ['**Adjustment in our sum of the parts**', `**−${n0(-X.adv)}**`, '**Advances less inventory: profit we book in FY27E that will not bring new cash**'] },
    ], source: 'AR FY26 (PDF p118, p306, p323, p360); Q1FY27 deck slide 14; GAM Research' } },
    { callout: `**So what:** ICICI Direct and PL add ₹293 cr and ₹362 cr for this project on top of net debt. On the March 2026 accounts we think most of that cash is already in the balance sheet, so we give no multiple and no extra value, and take off ₹${n0(-X.adv)} cr to avoid counting the advances twice. Using the brokers' figure instead would lift our target to ₹${n0(X.S('nav').tp)} (${X.S('nav').rating}).` },
  ],
};

const pipeline = {
  id: 'pipeline', nav: 'Pipeline', kicker: 'What is being built', title: 'The pipeline: 1,655 rooms and a million square feet; only two projects matter before FY29, and dates slip',
  blocks: [
    { p: `Chalet wants more than 5,000 rooms by FY30. Two projects decide the next two years: the **Taj at Delhi airport** (about 380 rooms, under an IHCL franchise) and **CIGNUS Powai II**. Anand Rathi puts the Taj's revenue potential at about ₹200 cr a year at 70% occupancy and ₹16,000 a night. In November 2025 management still expected it to open in the first half of FY27; after pollution-related stoppages it is now 70 rooms in Q4FY27 and the rest from Q1FY28. South Goa is still waiting for approvals. Hyderabad and Airoli are in buildings leased from companies of the promoters' REIT (Mindspace), with Chalet paying for the interiors.` },
    { exhibit: { type: 'table', title: 'Projects (company dates) and how we treat them', head: ['Project', 'Size', 'Company date', 'Note'], wide: [3], rows: C.pipeline, source: 'Q1FY27 deck slide 20; Q4FY26 deck; board filing 23-Feb-2026; calls (Nov-2025 to Jul-2026); AR FY26' } },
    { callout: '**So what:** we count the Taj, CIGNUS II and the Koramangala offices. We give no separate value to the hotels that open in Q4FY29 or later, although their cost is in our net debt: at every March since 2023 Chalet has had ₹680-1,360 cr of debt tied up in unopened projects, so the multiple the market has paid since 2023 already includes hope for them. Valuing them at cost, in both the history and the target, gives ₹' + n0(X.S('uc').tp) + ' (' + X.S('uc').rating + '). **The minority sale:** the board approved bringing a partner into the Delhi hotel company in May 2026; the stake and price are not public. At a fair price it changes nothing; we make no adjustment.' },
  ],
};

const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Moat: the land and the landlord\'s skills, not a brand',
  blocks: [
    { verdicts: [
      ['Location and scarcity', 'Strong', 'Four hotels with 1,517 rooms in Mumbai, next to the airport, Powai lake and Navi Mumbai; large sites in Hyderabad and Whitefield.', 'New rivals need years of approvals and expensive land.'],
      ['Mixed use', 'Good', 'Offices, shops and hotels share land and feed each other; offices were 15% of core revenue and 25% of segment EBITDA in FY26.', 'Income in bad hotel years.'],
      ['Development know-how', 'Good', 'K Raheja Corp builds offices and malls; Chalet says its cost per room is the lowest in the trade (company claim).', 'Helps returns, but ties Chalet to the group.'],
      ['Brand and customers', 'Weak', 'Marriott and Accor own the guest relationship in nine hotels; Athiva has one resort and one city hotel.', 'Chalet cannot take the guests with it.'],
      ['Pricing power', 'Fair', `Room rates up ${g(K.FY26.adr, K.FY23.adr)} in three years, while occupancy fell five points.`, 'Rates have been pushed about as far as volume allows.'],
    ], head: ['Source', 'Verdict', 'Evidence', 'So what'], title: 'Competitive advantage scorecard', source: 'AR FY26; Q1FY27 call; company decks; GAM Research' },
    { callout: '**Honest verdict:** Chalet has a real but local advantage: buildings that are hard to copy. It has no brand moat, and an owner\'s returns follow the cycle.' },
  ],
};
module.exports = { hotels, offices, flats, pipeline, moat };
