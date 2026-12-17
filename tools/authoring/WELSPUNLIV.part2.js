// Welspun Living report, part 2: what the company does, history and corporate actions, the industry and the tariff
// story, and the tailwind test. Facts from company.json / deep.json (sources dated on or before 30-Sep-2026).
const X = require('./WELSPUNLIV.ctx');
const { C, D, n0, n1, SA, yr, F, bld } = X;
const B = C.business, T = C.tariffs, FY = C.fy26, MX = B.mixFY26, MQ = B.mixQ1FY27;
const mixSum = MX.htB2B + MX.htBranded + MX.htBrandedEcom + MX.advTextiles + MX.flooringB2B + MX.flooringBranded;
const sh = v => Math.round(v / mixSum * 100) + '%';
const SRC_CO = 'Annual Report FY26; Q4FY26 and Q1FY27 presentations and calls';

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'A contract factory for towels and sheets: 59% of revenue faces the US and ten customers are 65% of sales',
  blocks: [
    { p: `Welspun Living (Welspun India until December 2023) buys cotton, spins, weaves, dyes, stitches and packs it into towels, bath rugs, bed sheets and rugs at Anjar and Vapi in Gujarat, and ships most of it to large retailers in the US, UK and Europe, mainly under the retailer's own label. It ranks first in the US in towels and bath rugs and in the top two in sheets (company). Around this core it has built smaller businesses: its own and licensed brands (Christy in the UK, Spaces and Welspun in India, Disney Home and Martha Stewart under licence), advanced textiles (spunlace fabric, wet wipes), flooring made at Hyderabad, and two pillow plants in Ohio and Nevada.` },
    { p: `Three facts set the risk. First, "about 59% of our revenue is US-facing" (MD's letter, AR FY26). Second, the top ten customers were ${B.top10Customers.fy26}% of product sales in FY26, up from ${B.top10Customers.fy25}% in FY25 (AR FY26, note 28). Third, more than 80% of export business is FOB: the customer is the importer and pays the US duty, so any tariff becomes a price negotiation with a very large buyer.` },
    { exhibit: { type: 'table', title: 'Where FY26 sales came from (net sales by business, ₹ crore)', head: ['Business', 'FY26', 'Share', 'FY26 growth', 'Q1FY27', 'Q1 growth'], rows: [
      ['Home textiles: B2B (retailers\' own labels, hotels)', n0(MX.htB2B), sh(MX.htB2B), '−11%', n0(MQ.htB2B), '+31%'],
      ['Home textiles: branded, incl. e-commerce', n0(MX.htBranded + MX.htBrandedEcom), sh(MX.htBranded + MX.htBrandedEcom), '−9% (e-commerce +1%)', n0(MQ.htBranded), '+26%'],
      ['Advanced textiles (spunlace, needle-punch, wet wipes)', n0(MX.advTextiles), sh(MX.advTextiles), '−16%', n0(MQ.advTextiles), 'flat'],
      ['Flooring: B2B', n0(MX.flooringB2B), sh(MX.flooringB2B), '−23%', n0(MQ.flooringB2B), '−8%'],
      ['Flooring: branded', n0(MX.flooringBranded), sh(MX.flooringBranded), '+18%', n0(MQ.flooringBranded), '+14%'],
      { hl: true, cells: ['**Net sales of the five lines**', `**${n0(mixSum)}**`, '100%', '', `**${n0(MQ.htB2B + MQ.htBranded + MQ.advTextiles + MQ.flooringB2B + MQ.flooringBranded)}**`, ''] },
      ['Other operating income (export incentives, scrap) and reconciling items', n0(FY.revenue - mixSum), '', '', n0(C.q1fy27.revenue - (MQ.htB2B + MQ.htBranded + MQ.advTextiles + MQ.flooringB2B + MQ.flooringBranded)), ''],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(FY.revenue)}**`, '', '**−11%**', `**${n0(C.q1fy27.revenue)}**`, '**+24%**'] },
    ], source: 'Q4FY26 presentation (15-May-2026) p.11 and Q1FY27 presentation (13-Aug-2026) p.9, converted from ₹ million; AR FY26. The "other" line is our residual: revenue from operations less the five lines. The company does not disclose export incentives separately in the documents we read.' } },
    { exhibit: { type: 'table', title: 'Capacity and how full it is', head: ['Line', 'Annual capacity', 'Utilisation FY26 / FY25', 'Q1FY27'], rows: C.capacity.rows, source: 'AR FY26 p.152; Q1FY27 presentation p.10. Management guides to "around 80%" across home-textile lines for FY27.' } },
    { callout: `**So what:** the factory is the business. Bath linen ran at 90% in FY25 and 78% in FY26; bed linen fell from 79% to 69% and was at 60% in Q1FY27. With fixed costs this large, utilisation and the spread between cotton and the selling price decide profit. Brands are 18% of sales and the domestic consumer business only "near about breakeven" (MD, 13-Aug-2026); they soften the cycle a little but do not change it.` },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: forty years of building towel capacity; the recent corporate actions are a rename, a merger and two buybacks',
  blocks: [
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY22-FY23', 'Cotton prices hit records and US retailers cut stock after the pandemic boom', 'EBITDA fell from ₹1,362 cr to ₹753 cr; profit to owners ₹601 cr → ₹199 cr. The first trough in our window'],
      ['Dec-2023', 'Welspun India renamed Welspun Living', 'No effect on the accounts; NSE symbol WELSPUNLIV'],
      ['Aug-2024', 'Buyback of 1.27 cr shares at ₹220; the promoter family trust was reported to have sold 3.9% in the market for about ₹781 cr in the same month', 'Cash out ₹278 cr plus ₹65 cr of buyback tax; promoter holding 70.5% → 66.2%'],
      ['Apr-May 2025', 'NCLT approved the merger of two wholly owned subsidiaries (Welspun Home Solutions into Welspun Advanced Materials, since renamed Welspun Home Solutions; AR FY26 note 42)', 'No effect on the consolidated accounts'],
      ['Mar-Aug 2025', 'US duty on Indian goods: 10% from March, then 25%, then 50% from 28-Aug-2025 (MD\'s account)', 'FY26 revenue −11%, EBITDA margin 12.3% → 8.4%; Q2FY26 margin 6.3%'],
      ['Feb-2026', 'India-US interim framework; the extra duty falls to 10%', 'Q4FY26 margin back to 10.2% (Screener basis)'],
      ['31-Mar-2026', 'Nevada pillow plant starts (US$13 mn); full production from 15-Jun-2026', 'Second US plant after Ohio; pillow revenue target US$60 mn in FY27'],
      ['May-Jun 2026', 'Buyback of 1.44 cr shares at ₹175 by tender (₹252 cr); promoters tendered pro rata', 'Shares 95.91 cr → 94.47 cr (−1.5%); we use the new count for every forecast EPS'],
      ['15-Jul-2026', 'India-UK free trade agreement in force', 'Indian towels and sheets enter the UK duty-free, level with Pakistan'],
      ['24-Jul-2026', 'US Section 301 duty of 10% on India replaces the temporary Section 122 duty', 'The 10% now has no expiry date; China, Vietnam and Turkey pay 12.5%'],
      ['After Jun-2026', 'Flood at the Vapi plant; partial restart within a week; insured', 'Q2FY27 "will be impacted largely" (MD); no figure given'],
    ], source: `${SRC_CO}; buyback letter of offer (25-May-2026); India Infoline (30-Aug-2024) for the 2024 promoter sale.` } },
    { callout: '**What the history says about the numbers:** earnings have halved twice in four years for reasons outside the company\'s control (cotton in FY23, tariffs in FY26) and recovered within a year each time. Any multiple applied to one year\'s profit has to be read with that in mind; this is why we value the stock on a 12-month-forward EBITDA a full year past the FY26 trough.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry and tariffs', kicker: 'Industry', title: 'The industry: India supplies 45% of America\'s cotton towels and 60% of its cotton sheets, so US trade policy sets the cycle',
  blocks: [
    { p: `Home textiles are made by a small number of large integrated mills in India, Pakistan, China and Turkey and sold to a small number of large retailers. India has 45% of US imports of cotton terry towels and 60% of cotton sheets (OTEXA data quoted by the MD, 15-May-2026). Within India the large exporters are Welspun Living, Trident, Indo Count and Himatsingka Seide. Buyers set prices; makers compete on cost, reliability and scale. Cotton is the largest cost, and export incentives (RoSCTL, duty drawback) are a visible part of margins.` },
    { exhibit: { type: 'table', title: 'US duties on Indian home textiles: what happened, and where things stood on 30-Sep-2026', head: ['Period', 'Extra US duty on Indian goods', 'Source'], wide: [1], rows: [
      ['Before March 2025', 'None beyond normal (MFN) duties', 'Company'],
      ['March to August 2025', '10%, then 25%', 'MD, Q4FY26 call'],
      ['28-Aug-2025 to Feb-2026', '50%', 'MD, Q4FY26 call'],
      ['Feb-2026 to 24-Jul-2026', '10% under Section 122 (a temporary 150-day measure), after the India-US interim framework', 'Q4FY26 call'],
      { hl: true, cells: ['**From 24-Jul-2026 (standing on 30-Sep-2026)**', '**10% under Section 301, on top of normal duties, with no expiry date.** Pakistan and Bangladesh also 10%; China, Vietnam and Turkey 12.5%. India did not get the textile tariff-rate-quota relief some competitors got', 'Business Today 24-Jul-2026; company presentation 13-Aug-2026'] },
      ['India-US trade agreement', 'Not signed. "In advanced talks" (company, 13-Aug-2026); management has spoken of 15% or 18% under it', 'Q4FY26 call; Q1FY27 presentation'],
    ], source: 'Company calls of 15-May-2026 and 13-Aug-2026; Q1FY27 presentation p.11; Business Today (24-Jul-2026). Nothing after 30-Sep-2026 is used.' } },
    { p: `${T.sharing} ${T.uk} ${T.eu} ${T.rosctl}` },
    { exhibit: { type: 'table', title: 'What drives a home-textile exporter\'s margin', head: ['Driver', 'Where it stood on 30-Sep-2026', 'Direction for margins'], wide: [1], rows: [
      ['US duty on India vs rivals', '10% for India, Pakistan and Bangladesh; 12.5% for China, Vietnam, Turkey', 'Neutral against Pakistan; a small edge against China and Turkey; worse than the nil of early 2025'],
      ['Raw materials', 'Cotton +10%, man-made fibre +20%, crude +40% in spring 2026 (MD); Q1FY27 gross margin −246 bp YoY', 'Negative until passed on'],
      ['Utilisation', 'Bath 83%, bed 60% in Q1FY27; "around 80%" guided', 'Positive: the main source of the Q1 recovery'],
      ['Export incentives', 'RoSCTL extended only to 31-Dec-2026', 'A risk each time the scheme comes up for renewal'],
      ['Freight and the West Asia conflict', 'Rates up; the company says long-term carrier contracts protect dispatches', 'Mildly negative'],
      ['New markets', 'UK duty-free from 15-Jul-2026; EU agreement concluded, not in force', 'Positive from FY28; orders take a product cycle to arrive'],
    ], source: SRC_CO } },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: the UK and EU agreements are real; the US, where the money is made, is a negotiated truce',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the tailwind reach Welspun Living?', head: ['Tailwind', 'Does it reach the company?', 'Our read'], wide: [1], rows: [
      ['"China plus one" sourcing', 'Yes, and it already has: India\'s US share in towels and sheets is 45-60%', 'Mostly in the base. More share has to come from Pakistan, not China'],
      ['India-UK FTA', 'Yes. UK and Europe grew 20%+ in Q1FY27; Christy gives a local base; Pakistan has over 50% of a US$5-7 bn market', 'Real, but from a smaller base: all non-US markets together were about 41% of sales in Q1FY27, and the company does not split out the UK'],
      ['India-EU FTA', 'Not yet: concluded in January 2026, not in force on 30-Sep-2026', 'An FY28-29 item'],
      ['US tariff relief', 'Partly. 50% → 10% restored volumes (B2B +31% in Q1FY27). But 10% is still a new cost shared "50-50" with customers', 'The recovery from the trough is real; the old margin is not guaranteed'],
      ['US onshore pillows', 'Yes: Ohio at 81%, Nevada started; US$60 mn target', 'About 5% of revenue at target; tariff-proof but low-value'],
      ['Domestic brands', 'Yes: +21% in Q1FY27, target ₹1,000 cr', 'Near breakeven; a mix benefit later, not a profit driver now'],
    ], source: `${SRC_CO}` } },
    { callout: `**Verdict:** the tailwinds are genuine and they do reach the company, but the largest one (US duties falling from 50% to 10%) is a return towards normal, not a new source of growth, and it rests on a trade arrangement that was still unsigned on 30-Sep-2026. We forecast revenue of ₹${n0(F.sales[0])} cr in FY27E (+${n1(F.salesGrowth[0])}%) and ₹${n0(F.sales[2])} cr by FY29E, and a margin that recovers to ${n1(F.ebitdaMargin[2])}%, short of FY24's 14.1%.` },
  ],
};

module.exports = { business, history, industry, tailwind };
