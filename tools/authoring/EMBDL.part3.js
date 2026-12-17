// Embassy Developments report, part B-3: industry, tailwind test, launch pipeline, land bank.
const X = require('./EMBDL.ctx');
const { C, D, n0, n1, n2, peers5, peersWin, fac5, facWin, closes } = X;
const AN = D.industry.anarockQ2_2026, G = C.guidance, LB = C.landBank;

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Housing in 2026: prices still rising, volumes slipping, unsold stock building',
  blocks: [
    { p: `By mid-2026 the housing market had slowed. In the June 2026 quarter the top seven cities sold about ${n0(AN.salesUnits)} homes, ${-AN.salesYoY}% fewer than a year earlier and ${-AN.salesQoQ}% fewer than the quarter before (Anarock). Developers launched more than they sold (${n0(AN.launchesUnits)} homes, +${AN.launchesYoY}%), so unsold stock rose ${AN.unsoldYoY}% to about ${n1(AN.unsoldUnits / 1e5)} lakh homes. Average prices were up ${AN.priceYoY}% on the year but only ${AN.priceQoQ}% on the quarter. Anarock linked the slowdown to tensions in West Asia and uncertainty about jobs in information technology.` },
    { pair: [
      { type: 'column', title: 'Embassy\'s three markets in the June 2026 quarter: Bengaluru held up best', unit: 'Homes sold, change on a year earlier (%)', x: ['Bengaluru', 'NCR', 'MMR', 'Top seven cities'], series: [{ name: 'Sales YoY', values: [AN.bengaluruYoY, AN.ncrYoY, AN.mmrYoY, AN.salesYoY], fmt: 'chg' }], labels: 'all', source: 'Anarock Q2 2026, as reported by Business Today, 1-Jul-2026' },
      { type: 'hbar', title: 'The stock market has marked developers down from their five-year norms', unit: 'Price-to-book on 30-Sep-2026 against own five-year median (%)', x: peers5.map(p => p.name.replace(/ Ltd\.?$| Limited$/, '')), series: [{ name: 'P/B vs five-year median', values: peers5.map(p => Math.round(p.move * 10) / 10), fmt: 'chg' }], labels: 'all', source: 'NSE closes; Screener.in book values; GAM Research' },
    ] },
    { h: 'What matters for a developer in this phase' },
    { bullets: [
      '**Buyers favour large, trusted builders.** After a decade of stalled projects, buyers pay more for a builder who will finish. Management expects the industry to keep consolidating towards the strongest developers (Q1FY27 call). Embassy has the brand in Bengaluru; in Mumbai and Gurugram it is the new owner of old Indiabulls projects, six of which it finished and handed over in FY26.',
      '**The premium end has led.** Embassy sells mostly premium and luxury homes. It said its Bengaluru launches took over 65% of all FY26 sales in the ₹10 cr-plus bracket in the city, a market of about ₹2,000 cr (Q4FY26 update). This end is also the most exposed to share-market wealth and to technology-sector pay.',
      '**Approvals decide timing.** Management said Bengaluru\'s planning authority was not meeting after a change of chief minister, and that other developers had moved launches from Q1 to Q2 (Q1FY27 call). Embassy launched nothing in Q1FY27.',
      '**Money is not cheap for everyone.** Embassy pays about 14% on its debt. For comparison, Motilal Oswal discounts the project cash flows of Godrej Properties at 10.6% (note of 4-Aug-2026).',
    ] },
    { callout: `**Our read:** demand is softer than a year ago but not falling apart, and Bengaluru, where most of Embassy's FY27 launches are, is the firmest of its three markets. Developer shares have de-rated: the median of our eight realty peers trades ${n1(-fac5)}% below its five-year price-to-book median, and ${n1(-facWin)}% below its median of the last twelve months.` },
  ],
};

const LP = [['Embassy One, North Tower', 'Bengaluru', 0.4, 1400, 'Ready building; launch moved from Q1 to Q2'], ['Embassy Knowledge Park villas', 'Bengaluru', 1.1, 2500, 'Launched mid-Sep-2026 as Embassy Origins'], ['Embassy Knowledge Park apartments (South)', 'Bengaluru', 1.5, 1950, 'Launched mid-Sep-2026 as Embassy Origins'], ['109 Commercial, Gurugram', 'NCR', 0.5, 800, 'Targeted Q3'], ['Embassy Serenity, Alibaug', 'MMR', 0.3, 450, 'RERA approval in hand; after the monsoon'], ['Plots at Embassy Springs', 'Bengaluru', 0.2, 200, ''], ['Front-parcel villas and apartments, Embassy Springs', 'Bengaluru', 1.7, 1900, ''], ['Whitefield (joint development, 68.5% share)', 'Bengaluru', 1.7, 2000, ''], ['Embassy Hub, Plot A (91% share)', 'Bengaluru', 1.2, 2100, '']];
const tailwind = {
  id: 'tailwind', nav: 'Does the tailwind reach Embassy?', kicker: 'Tailwind test', title: 'Does the housing cycle reach Embassy? Yes in sales, not yet in cash',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Question', 'Evidence', 'Verdict'], wide: [1], rows: [
      ['Is it selling?', 'Pre-sales ₹2,031 cr (FY25) → ₹4,631 cr (FY26); ₹868 cr in Q1FY27 with no launch. 59% of the 4.3 million sq ft launched in FY26 was sold by June 2026; 72% of Bengaluru launches sold within six months', 'YES'],
      ['Does it meet its own targets?', 'FY26 pre-sales ₹4,631 cr against ₹5,000 cr guided; management blamed an approval delay on one project. No launch in Q1FY27 against a plan for one', 'MOSTLY'],
      ['Is cash following?', 'Collections fell 10% in FY26 to ₹1,673 cr while pre-sales doubled: 36% of pre-sales. FY27 target ₹3,000 cr (50%); the industry norm is about 70% (management)', 'NOT YET'],
      ['Is debt falling?', 'Net debt including shareholder loans rose from about ₹3,640 cr (Sep-2025) to ₹4,426 cr (Jun-2026)', 'NO'],
      ['Is profit following?', 'Loss of ₹872 cr in FY26 and ₹234 cr in Q1FY27. Revenue from the FY26 launches starts in FY28 at the earliest (management) and mostly from FY31', 'NO'],
    ], source: 'Company investor updates and earnings calls (May and August 2026)' } },
    { h: 'The FY27 launch plan' },
    { p: `Management plans eleven launches in FY27 with a sales value of ₹${n0(G.fy27LaunchGdv)} cr: nine of its own (₹13,300 cr) and two development-management projects (₹6,100 cr). Seven of the nine are in Bengaluru. It expects ₹6,000 cr of pre-sales from its own projects, 30% more than FY26.` },
    { exhibit: { type: 'table', title: 'Own projects planned for launch in FY27', head: ['Project', 'City', 'Area (mn sq ft)', 'Sales value (₹ cr)', 'Status at 30-Sep-2026'], wide: [0, 4], rows: [...LP.map(r => [r[0], r[1], n1(r[2]), n0(r[3]), r[4] || 'Targeted Q3-Q4']), { hl: true, cells: ['**Total, nine projects**', '', '**8.7**', '**13,300**', 'Plus Juhu (₹3,050 cr) and Sky Terraces (₹3,050 cr) on a fee basis'] }], source: 'Q1FY27 investor update and call; press report of the Embassy Origins launch. Status is our reading of management comments' } },
    { p: `**Can it reach ₹6,000 cr?** Q1 delivered ₹868 cr. To reach the target the next three quarters must average about ₹1,700 cr. FY26 shows this is possible when launches land (₹2,632 cr in Q4FY26), and the first big FY27 launch (Embassy Origins, about ₹4,500 cr of sales value) came in mid-September. But FY26 also showed that one late approval costs several hundred crore. Our valuation does not depend on the exact figure for one year; it depends on the whole pipeline being sold and built over ten years.` },
    { callout: '**Verdict: the tailwind reaches the sales desk, not yet the bank account.** Embassy is selling well in the firmest market. The test for FY27 is collections of ₹3,000 cr and a net debt figure that stops rising.' },
  ],
};

const land = {
  id: 'land', nav: 'Land bank & offices', kicker: 'Assets we do not value', title: `The land bank: ${n0(LB.total)} acres on paper, very little of it ready to build on`,
  blocks: [
    { p: `Outside the projects, Embassy reports a "fully paid" land bank of ${n0(LB.total)} acres: ${n0(LB.west)} acres in the west (Maharashtra), ${n0(LB.north)} in the north and ${n0(LB.south)} in the south. It calls this one of the largest among listed developers. We looked at what management itself says about each part.` },
    { exhibit: { type: 'table', title: 'What the land bank is', head: ['Parcel', 'Size', 'What management says', 'Our treatment'], wide: [2], rows: [
      ['**Nashik (Sinnar) SEZ land**', '1,400-plus acres', 'Leased from MIDC for an SEZ. MIDC issued termination and eviction notices in 2023; courts have stayed eviction. The company is seeking an "amicable solution" and expects SEZ de-bonding to take another 6 to 9 months. Likely use: small and mid-sized industrial plots', 'Nil'],
      ['**Sohna Road, near Gurugram**', 'About 500 acres', '"A lot of this land" is forest land in the Aravallis; about 75 acres could be developed. No estimate of market value', 'Nil'],
      ['**Raigad / Panvel region and others**', 'The rest', '"Scattered lands" where the old Indiabulls did not finish buying contiguous plots. Not a focus for management today; parcels are sold when an offer comes', 'Nil'],
      ['**Embassy Knowledge Park, offices**', '116 acres, Bengaluru', 'Kept out of every GDV and surplus figure on purpose; plan under evaluation', 'Nil'],
    ], source: 'Q1FY27 investor update (p.16); Q4FY26 and Q1FY27 earnings calls; FY26 annual report' } },
    { p: '**Why nil.** We have no sourced value for any of this land, and management declined to give one. Almost half is in a dispute with a state agency; most of the Sohna land cannot be built on; the rest is scattered. Some of it has value: the company sold about 25 acres at Whitefield for about ₹956 cr in 2025, and it has sold other non-core land. But a number from us would be a guess. We show in Valuation what each ₹500 cr of land value would add.' },
    { callout: '**This is the main thing our NAV leaves out, and probably part of why the market pays more than our NAV.** A settlement with MIDC on Nashik, or a plan for the Knowledge Park offices, would be real news for the stock.' },
  ],
};
module.exports = { industry, tailwind, land };
