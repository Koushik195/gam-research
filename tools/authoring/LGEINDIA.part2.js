// LG Electronics India report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./LGEINDIA.ctx');
const { C, D, SA, n0, n1, A, b, FY26 } = X;
const B = C.business, MX = B.fy26Mix, ms = B.marketShare, rup = s => String(s).replace(/Rs ?/g, '₹');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'Appliances are 74% of revenue, televisions and displays 26%; almost everything is made in India',
  blocks: [
    { p: `LG Electronics India is the 85%-owned Indian arm of LG Electronics Inc. of Korea. It makes and sells home appliances and consumer electronics under one brand, LG, from two plants (Greater Noida and Pune), with a third being built at Sri City in Andhra Pradesh. FY26 revenue was ₹${n0(A.sales[b])} cr: ₹${n0(MX.saleOfProducts)} cr from products (89% made in its own plants, 11% traded), ₹${n0(MX.services)} cr from services (installation, repairs, maintenance contracts) and ₹${n0(MX.otherOperating)} cr of other operating income. It has no subsidiaries.` },
    { exhibit: { type: 'table', title: 'What it sells', head: ['Segment', 'FY26 revenue (₹ cr)', 'Share', 'Products', 'Market position (offline value share)'], wide: [3, 4], rows: [
      ['Home Appliances & Air Solution (H&A)', n0(MX.haRevenue), `${n1(MX.haSharePct)}%`, 'Refrigerators, washing machines, room and commercial air conditioners, microwave ovens, dishwashers, water and air purifiers, compressors', `Washing machines ${n1(ms.ytdDec25.washingMachines)}% (#1, ${n1(ms.gapToNo2Pct.washingMachines)} points ahead of #2); refrigerators ${n1(ms.ytdDec25.refrigerators)}% (#1); room ACs ${n1(ms.ytdDec25.roomAC)}% (#1 on the company's data); microwaves ${n1(ms.ytdSep25.microwave)}%; side-by-side refrigerators ${n1(ms.ytdDec25.sideBySideRef)}%`],
      ['Home Entertainment (HE)', n0(MX.heRevenue), `${n1(MX.heSharePct)}%`, 'Televisions (OLED, QNED, LED), monitors, audio, information displays and signage, PCs', `Televisions ${n1(ms.ytdSep25.tv)}% (#1); OLED TVs ${n1(ms.ytdDec25.oledTv)}%; information displays 36% (Q1FY27 call)`],
    ], source: 'AR FY26 notes 18 and 34; company presentations and calls (syndicate agencies; year to Dec-2025, TVs and microwaves year to Sep-2025)' } },
    { pair: [
      { type: 'donut', title: 'Three-quarters appliances, one-quarter screens', unit: '% of FY26 revenue', x: ['Home Appliances & Air Solution', 'Home Entertainment'], series: [{ name: 'Share', values: [MX.haSharePct, MX.heSharePct], fmt: 'pct' }], source: 'AR FY26 note 34' },
      { type: 'column', title: 'Appliances grew 6.5% a year over FY23-FY26, entertainment 10%', unit: 'Segment revenue (₹ crore)', x: SA.map(a => a.fy), series: [{ name: 'Home Appliances & Air Solution', values: SA.map(a => a.haRev), fmt: 'num' }, { name: 'Home Entertainment', values: SA.map(a => a.heRev), fmt: 'num' }], labels: 'all', source: 'Company earnings releases' },
    ] },
    { exhibit: { type: 'table', title: 'The engine room', head: ['', 'What LG India has'], wide: [1], rows: [
      ['Plants', rup(B.plants)],
      ['Compressors', rup(B.capacity)],
      ['Reach', rup(B.reach)],
      ['Local sourcing', rup(B.localisation)],
      ['Exports', rup(B.exports)],
      ['Entry range', rup(B.essential)],
      ['B2B and services', rup(B.b2bAmc)],
    ], source: 'AR FY26; Q2FY26-Q1FY27 calls' } },
    { callout: '**How it makes money:** LG designs products with the parent\'s technology (for which it pays a royalty of ~1.9% of revenue), makes most of them in India with 55% local content, and sells through dealers, large retail chains, its own brand shops and online. It earns more on premium models (large refrigerators, front-load washers, OLED TVs), where its share is highest, and it is now adding an entry range (LG Essential), exports and service contracts. Because a large part of the cost is fixed or dollar-linked, a weak summer or a weak rupee hits margin quickly.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Twenty-eight years as a wholly owned subsidiary, heavy dividends to Korea, then a parent-only IPO',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate history and what it did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['1997', 'Incorporated on 20-Jan-1997 as a wholly owned subsidiary of LG Electronics Inc.; first plant at Greater Noida, second later at Ranjangaon, Pune', 'A single-brand, India-only business; no acquisitions of size since'],
      ['FY22-FY24', 'Financing outflows, almost all dividends to the parent, of ₹8,445 cr over FY21-FY24: 1.5 times the profit of those four years', 'Net worth fell from ₹6,586 cr (Mar-21) to ₹3,772 cr (Mar-24); cash from ₹5,511 cr to ₹2,223 cr. ROE of 37-40% in FY24-25 was partly the result of this shrunken equity'],
      ['FY25', 'Bonus issue: equity capital ₹113 cr to ₹679 cr (67.88 cr shares)', 'EPS before FY25 is restated on today\'s share count in this report'],
      ['Nov-2024', 'Addendum to the 2017 licence agreement removes the contingent "additional royalty"', 'A ₹6,744 cr contingent liability (Mar-2024) fell to ₹315 cr (Mar-2025)'],
      ['Sep-2025', 'GST cut on air conditioners and televisions (announced 15-Aug, in force 22-Sep-2025)', 'Buyers waited in Q2FY26 (revenue +1%); TVs and premium appliances recovered in Q3-Q4'],
      ['Oct-2025', 'IPO: the parent sold 10.18 cr shares (15%) at ₹1,140 for ₹11,605 cr; listed 14-Oct-2025 at ₹1,710-1,715', 'No money came to the company and the share count did not change. The stock has closed between ₹1,318 and ₹1,738 since'],
      ['Jan-2026', 'Advance Pricing Agreement with the tax department for FY14-FY23', '₹488 cr of contingent liabilities removed; one-time tax pushed the Q3FY26 tax rate to 41%'],
      ['FY26', 'Cool summer, weak rupee; no dividend declared; Sri City construction starts', 'Revenue +1%, EBITDA −23%, capital work in progress ₹75 cr to ₹458 cr'],
      ['May-2026', 'Government restricts compressor imports to 60-70% of FY25 volumes', 'Favours LG, which makes 1 mn AC compressors and 7 mn refrigerator compressors a year and is adding 2 mn at Sri City'],
    ], source: 'AR FY26 (notes 11, 31, 32; milestones page); Q2FY26-Q1FY27 calls; IPO terms from Chittorgarh (14-Oct-2025); Screener.in' } },
    { callout: '**What history says about the parent:** LG Electronics Inc. ran this company for cash for years, then listed it without leaving any of the proceeds in it. Since listing it has done the opposite: no dividend and ₹5,000 cr of new investment funded from profits. Both choices were the parent\'s to make. Minority shareholders own 15% of a very good business and none of the decisions.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'A long runway of low penetration, with a business cycle set by the weather',
  blocks: [
    { p: `${rup(D.industry.size)} ${rup(D.industry.penetration)} The drivers are simple: ${D.industry.drivers.charAt(0).toLowerCase()}${rup(D.industry.drivers.slice(1))}` },
    { exhibit: { type: 'table', title: 'What moves the industry', head: ['Factor', 'What we know'], wide: [1], rows: [
      ['Weather', rup(D.industry.cyclicality)],
      ['Policy', rup(D.industry.policy)],
      ['Competition', rup(D.industry.competition)],
      ['Costs', 'Steel, copper, aluminium, plastics and display panels, much of it priced in dollars; the rupee fell ~5.6% year on year in Q4FY26 and cost LG about one point of margin'],
    ], source: 'AR FY26 MD&A; Q3FY26-Q1FY27 calls' } },
    { callout: '**So what:** the long-term growth case (more households buying their first refrigerator, washing machine and air conditioner, then upgrading) is sound and widely accepted. It is also why most listed appliance and electrical companies still trade at about 40x earnings or more. The investment question is not whether the market grows but how much of that growth turns into profit for LG, and what one pays for it.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Does the tailwind reach LG?', title: 'Tailwind test: premiumisation reaches LG fully; the air-conditioner boom only partly',
  blocks: [
    { exhibit: { type: 'table', title: 'Does each sector tailwind reach LG India?', head: ['Tailwind', 'Does it reach LG?', 'Evidence', 'Verdict'], wide: [2], rows: [
      ['Premiumisation (bigger, smarter, more efficient)', 'Yes', `LG's share is highest where prices are highest: OLED TVs ~60%, side-by-side refrigerators ${n1(ms.ytdDec25.sideBySideRef)}%; 55-inch-plus TVs grew 53% in Q1FY27 and are half of its TV sales`, 'Strong'],
      ['First-time buyers in small towns', 'Partly', 'LG was absent from entry price points until the Essential range (Oct-2025): 5 lakh units in Jan-Jun 2026, margins "in line"; still small against ~₹18,000 cr of appliance revenue', 'Building'],
      ['Air-conditioner penetration', 'Partly', `LG's AC share is ${n1(ms.ytdDec25.roomAC)}%, about half its share in refrigerators and washing machines; it sold over 1 mn ACs in Q4FY26; Sri City adds capacity from Q4FY27`, 'Moderate'],
      ['GST cut (Sep-2025)', 'Yes', 'Covered ACs and TVs; H2FY26 TV demand recovered and management says the cut offset the price rise on new energy-label models', 'Helpful, one-off'],
      ['Make in India / import curbs', 'Yes', 'Own compressors, 55% localisation, state incentives (Maharashtra ₹706 cr over 15 years; Andhra Pradesh capital subsidy for Sri City)', 'Strong'],
      ['Exports', 'Early', 'Only 5-7% of revenue; +30% in Q1FY27; which markets India serves is the parent\'s decision', 'Unproven'],
    ], source: 'Company calls and presentations (Nov-2025 to Aug-2026); AR FY26; GAM Research' } },
    { callout: '**Verdict:** the tailwinds are real and LG is the best-placed listed company to catch them at the premium end. Over FY23-FY26, though, its appliance revenue grew 6.5% a year, well below the ~14% the industry is said to grow: the leader in mature categories grows more slowly than the market until AC share, the entry range and exports become large enough to matter.' },
  ],
};

module.exports = { business, history, industry, tailwind };
