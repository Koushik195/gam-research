// Zydus Wellness report, part 2: what the company does, history and corporate actions, industry, and the tailwind test.
const X = require('./ZYDUSWELL.ctx3');
const { C, F, n0, n1, pc1, FY26, Q1, BS, ACQ, YRS, build, BL, shareOf, SHARES, cagr } = X;
const CAT = C.categories.rows, D25 = C.categories.dec25, CH = C.channels.organisedPct, GD = C.growthDisclosures, P = C.profile;
const retail = r => Math.round(r.size * r.sharePct / 100);
const BR = CAT.filter(r => !/scrubs|peel/.test(r.brand));

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'A house of small wellness brands: leaders in niche Indian categories, plus an online supplements business in Europe bought in 2025',
  blocks: [
    { p: `Zydus Wellness (${P.holdingCompany.replace(' (', ' owns ').replace(')', '')}; the Patel family trust another ${P.familyTrustPct}%) sells consumer health and wellness products. FY26 revenue was ₹${n0(FY26.revenue)} cr, in two very different parts. The **core business** (₹${n0(BL.base.core)} cr) is Indian packaged brands sold through ${n0(P.distributors)} distributors to ${P.outlets.split(',')[0]}: Glucon-D glucose powder and Nycil prickly-heat powder (the two summer brands), Sugar Free and I'm Lite sweeteners, Complan nutrition drink, Everyuth face scrubs and masks, Nutralite spreads and dairy, RiteBite Max Protein bars (bought Dec-2024) and small exports to the Gulf, Africa and South Asia. **Comfort Click** (₹${n0(BL.base.comfortClick)} cr in the seven months after 29-Aug-2025; ₹${n0(BL.fy26.comfortClickProForma)} cr for a full year) sells WeightWorld, maxmedix and Animigo vitamins and supplements online in the UK, Germany, France, Italy and Spain; 75-80% of its sales go through Amazon and the rest through its own websites. It has ~${P.comfortClickStaff} staff, most of them in Hyderabad and Baroda. The group has four plants of its own (Ahmedabad, Aligarh and two in Sikkim), uses 3 international and 15 domestic contract manufacturers, and reports one segment.` },
    { exhibit: { type: 'table', title: 'The brands and where they stand', head: ['Brand', 'What it is', 'Category size and growth (year to Jun-2026)', 'Position', 'Latest growth (company)'], wide: [1], rows: [
      ['**Glucon-D**', 'Glucose powder for instant energy; sold mostly March-June', '~₹980 cr, −9.2%', '#1, 59.1% share', 'Summer brands −18.8% in FY26; Glucon-D flat in Q1FY27'],
      ['**Nycil**', 'Prickly-heat talc; a summer product', '~₹835 cr, −4.8%', '#1, 32.9%', 'Summer brands −12.0% in Q1FY27, mostly Nycil'],
      ['**Sugar Free, I\'m Lite**', 'Low-calorie sweeteners (sucralose, stevia), sugar-free chocolates and cookies; a sugar blend', '~₹345 cr, −6.8%', '#1, 96.1%', 'Core Sugar Free in double digits in Q1FY27; the stevia variant for 21 quarters'],
      ['**Complan**', 'Milk-based nutrition drink for children; now toddler, adult and diabetes variants', '~₹6,350 cr, −7.7%', '#4, 4.0% (4.5% three years ago)', 'Growing for two to three quarters against a shrinking category'],
      ['**Everyuth, Cuticolor**', 'Face scrubs, peel-off masks, face wash; a doctor-prescribed hair colour', 'Facial cleansing ~₹4,750 cr, +8.0%', '#4 overall (8.2%); #1 in scrubs (49.4%) and peel-offs (75.5%)', 'Skin and hair care +21.9% in FY26, +34.5% in Q1FY27'],
      ['**Nutralite**', 'Table spreads, butter, ghee, mayonnaise, cheese for homes and professional kitchens', 'No syndicated data', '#1 in fat spreads (company estimate)', 'Double-digit growth for six years'],
      ['**RiteBite Max Protein**', 'Protein bars, cookies, chips, shakes', 'No syndicated data', '#1 in bars and protein cookies and chips (company estimate)', 'More than twice its earlier ~25% a year'],
      ['**WeightWorld, maxmedix, Animigo**', 'Supplements for adults, children and pets, sold online', `Europe supplements: more than €${ACQ.comfortClick.europeVmsMarketEurBn} bn`, '8-10% of the Amazon categories it sells in', 'International +29.5% like-for-like in FY26, +24.8% in Q1FY27'],
    ], source: 'Q1FY27 presentation slide 10 (Nielsen and IQVIA, MAT Jun-2026, offline channels); Q4FY26 and Q1FY27 presentations and calls; Q3FY26 call' } },
    { pair: [
      { type: 'hbar', title: 'What shoppers spend on each brand in tracked Indian shops', unit: '₹ crore a year at retail prices = category size × share (MAT Jun-2026); offline only, not company revenue', x: BR.map(r => r.brand), series: [{ name: 'Retail sales', values: BR.map(retail), fmt: 'num' }], labels: 'all', source: 'Nielsen and IQVIA via the Q1FY27 presentation; GAM arithmetic' },
      { type: 'stacked', title: `Comfort Click is ${Math.round(BL.base.comfortClick / FY26.revenue * 100)}% of FY26 revenue and ~${Math.round(shareOf('comfortClick', 2))}% by FY29E`, unit: 'Revenue (₹ crore); FY26 actual (Comfort Click for seven months), FY27-29E GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Core business', values: [2709, BL.base.core, ...build.core].map(Math.round), fmt: 'num' }, { name: 'Comfort Click', values: [0, BL.base.comfortClick, ...build.comfortClick].map(Math.round), fmt: 'num' }], source: 'AR FY26 note 45B; GAM estimates' },
    ] },
    { callout: '**So what.** The names are well known, but the leadership is in small pools: sugar substitutes, glucose powder, prickly-heat powder, scrubs and peel-off masks add up to ~₹2,750 cr at retail, and four of the company\'s tracked categories shrank last year. The growth now comes from what was bought (RiteBite, Comfort Click) and from Everyuth. The company does not publish revenue by brand; the retail figures above are the closest public measure.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a ₹500 cr sweetener company until 2019; three acquisitions and one share split later, nearly eight times the revenue and the same EPS',
  blocks: [
    { exhibit: { type: 'table', title: 'What happened and what it did to the numbers', head: ['When', 'Event', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['1988-2009', 'Sugar Free (1988) and Everyuth (1991) are launched inside the Zydus pharma group; Nutralite comes with Carnation Nutra-Analogue Foods (FY2006); the brands move into Zydus Wellness, which lists (FY2009)', 'A ₹400-500 cr business with 23% EBITDA margins, no debt and a 21-27% return on equity (FY15-FY18)'],
      ['30-Jan-2019', `Buys Heinz India (Complan, Glucon-D, Nycil, Sampriti ghee) for ₹${n0(ACQ.heinz.price)} cr`, 'Revenue ₹513 cr (FY18) to ₹1,767 cr (FY20); share count +48%; ₹1,500 cr of debentures; goodwill and brands ₹4,459 cr; EBITDA margin 24% to 18%; the two summer quarters now earn most of the year\'s profit'],
      ['FY2021', '₹1,000 cr raised through a QIP and a preferential issue; ₹1,500 cr of debentures bought back', 'Share count +10% to 31.8 cr (post-split); ₹132 cr of exceptional items that year; interest falls from ₹140 cr (FY20) to ₹26 cr (FY22)'],
      ['FY2022-FY2025', 'Milk, oil and other input inflation; Complan loses share; a brand ("Equals Two") sold to the parent for a ₹5.9 cr gain (FY25)', 'EBITDA margin 17.2% to 13.2-14.0%; tax near zero on brought-forward losses and MAT credit'],
      ['2-Dec-2024', `Buys Naturell India (RiteBite Max Protein) for ₹${n0(ACQ.naturell.cost)} cr`, `Cash and liquid funds fall from ₹316 cr to ₹110 cr; goodwill ₹${n1(ACQ.naturell.goodwill)} cr and brands ₹${n1(ACQ.naturell.brands)} cr; brand amortisation begins`],
      ['29-Aug-2025', `Buys Comfort Click (UK) for GBP ${ACQ.comfortClick.priceGbpMn} mn plus a profit ticker (₹${n0(ACQ.comfortClick.cost)} cr)`, `Net debt ₹75 cr to ₹${n0(BS.netDebt)} cr; brands +₹${n0(ACQ.comfortClick.brands)} cr, goodwill +₹${n1(ACQ.comfortClick.goodwill)} cr; ~₹196 cr a year of brand amortisation and ~₹90-105 cr of interest; gross margin +13 points; international one-third of revenue`],
      ['18-Sep-2025', 'Each ₹10 share split into five ₹2 shares (record date)', '6.36 cr shares become 31.82 cr; price ₹2,578 to ₹521; no change in value. All prices and EPS in this report are on the new basis'],
      ['20-Sep-2025', 'Naturell India merged into the parent through voluntary liquidation', '₹9.7 cr of costs in FY26 exceptional items'],
      ['Jan-Mar 2026', 'The ~GBP 240 mn bridge loan (~5%) is replaced by a three-year euro loan', 'Finance cost ₹38.7 cr (Q4FY26) to ₹26.3 cr (Q1FY27); the debt now moves with the euro'],
    ], source: 'Q1FY27 presentation slide 6 (milestones; financial years); AR FY26 notes 44-45 and Board\'s report; NSE bhavcopies (17/18-Sep-2025); PTI (Heinz); Screener.in' } },
    { pair: [
      { type: 'column', title: 'Shares in issue: +63% since FY18 to pay for Heinz and its debt', unit: 'Crore shares, restated for the 1:5 split', x: ['FY18', 'FY19', 'FY20', 'FY21', 'FY26'], series: [{ name: 'Shares', values: [19.5, 28.8, 28.8, 31.8, 31.8], fmt: 'n1' }], labels: 'all', source: 'Screener.in (equity capital ÷ ₹2); AR FY26 note 17' },
      { type: 'column', title: 'EPS: ₹6.9 in FY18, ₹6.2 in FY26; ₹{{F.eps.2|n1}} by FY29E', unit: 'Reported EPS (₹, post-split); FY27-29E = GAM', x: 'fin.labels', from: 'FY16', series: [{ name: 'EPS', ref: 'fin.eps', fmt: 'n1' }], labels: 'all', source: 'Screener.in; GAM estimates' },
    ] },
    { callout: '**Reading the history.** Each deal bought revenue and a leading position, and each one lowered returns: Heinz with new shares, RiteBite with the cash pile, Comfort Click with debt. Reported EPS in FY26 (₹6.20) was below FY18 (₹6.85). Share basis: Screener\'s prices and EPS are already divided by five before 18-Sep-2025; we checked this against NSE closes (₹1,680.50 on 28-Mar-2025 and ₹2,537.00 on 12-Sep-2025 on the old shares; ₹515.90 on 19-Sep-2025 on the new) and nothing was restated after 30-Sep-2026.' },
  ],
};

const catRow = (r, cg) => [r.category, `~${n0(r.size)}`, pc1(r.growthPct), cg, `${r.sharePct}%`, `#${r.rank}`];
const cg = (a, z, y) => `${n1(cagr(a, z, y))}%`;
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: five tracked categories worth ~₹13,300 cr; the company leads the three small ones and two skin-care niches, and is a minor player in the two big ones',
  blocks: [
    { p: `The company's Indian brands compete in five categories that Nielsen and IQVIA track, plus scrubs and peel-off masks, which are two niches inside facial cleansing. It leads the three small categories (sugar substitutes, glucose powder, prickly-heat powder) and both niches by a wide margin. Two categories are large: nutrition drinks (~₹6,350 cr), where Horlicks, Bournvita and PediaSure-type products dominate and Complan has 4%, and facial cleansing (~₹4,750 cr), where Everyuth has 8.2%. In the year to June 2026 the four food and summer categories shrank 5-9% in tracked shops (two wet summers, and sales moving online where the trackers do not see them), while facial cleansing and its two niches grew 8-13%. Over the four years to December 2025 skin care grew 13-17% a year, glucose powder and prickly-heat powder 6-7% and sugar substitutes 1.6%; nutrition drinks were flat for three years. Organised channels (modern trade and e-commerce) took ${CH.Q1FY27}% of the company's domestic sales in Q1FY27, up from ${CH.FY21}% in FY21; quick commerce alone is 7-8%.` },
    { exhibit: { type: 'table', title: 'The tracked categories (year to June 2026)', head: ['Category', 'Size (₹ cr)', 'Growth YoY', 'Growth a year, Dec-21 to Dec-25', 'Company share', 'Rank'], rows: [
      catRow(CAT[0], cg(D25.glucose.sizeDec21, D25.glucose.size, 4)), catRow(CAT[3], cg(D25.pricklyHeat.sizeDec21, D25.pricklyHeat.size, 4)), catRow(CAT[2], cg(D25.sugarSubstitutes.sizeDec21, D25.sugarSubstitutes.size, 4)),
      catRow(CAT[1], `${cg(D25.nutritionDrinks.sizeDec22, D25.nutritionDrinks.size, 3)} (from Dec-22)`), catRow(CAT[4], cg(D25.facialCleansing.sizeDec21, D25.facialCleansing.size, 4)), catRow(CAT[5], cg(D25.scrubs.sizeDec21, D25.scrubs.size, 4)), catRow(CAT[6], cg(D25.peelOff.sizeDec21, D25.peelOff.size, 4)),
    ], source: 'Nielsen and IQVIA moving annual totals via the Q1FY27 presentation (slide 10) and the Mar-2026 investor presentation (slides 20-29); offline channels only' } },
    { pair: [
      { type: 'hbar', title: 'The food and summer categories shrank; skin care grew', unit: 'Category growth YoY (%), MAT Jun-2026', x: CAT.map(r => r.category), series: [{ name: 'Growth', values: CAT.map(r => r.growthPct), fmt: 'pct' }], labels: 'all', source: 'Nielsen and IQVIA via the Q1FY27 presentation' },
      { type: 'column', title: `Organised channels: ${CH.FY21}% of domestic sales in FY21, ${CH.Q1FY27}% in Q1FY27`, unit: 'Modern trade and e-commerce, % of domestic sales (company)', x: Object.keys(CH), series: [{ name: 'Share', values: Object.values(CH), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 presentation slide 44; Q1FY27 presentation slide 43' },
    ] },
    { p: `**Abroad.** Comfort Click sells in a European vitamins and supplements market that management sizes at more than €${ACQ.comfortClick.europeVmsMarketEurBn} bn and that is moving online. Its revenue grew from GBP ${ACQ.comfortClick.revenueGbpMn.FY23} mn to GBP ${ACQ.comfortClick.revenueGbpMn.FY25} mn in two years (years to June). The business is asset-light and easy to copy: products come from contract makers in the UK, Europe, China and India, and Amazon, which carries 75-80% of its sales, decides who is seen. Its edge is speed (new products follow search trends within months), ratings above 4.6 out of 5 and a repeat-purchase rate above 50%.` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the wellness tailwind reach Zydus Wellness? Yes for what it bought and for Everyuth; no for the three Heinz brands that are still most of the profit',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind by tailwind', head: ['Tailwind', 'Does it reach the company?', 'Evidence'], wide: [2], rows: [
      ['Protein and healthy snacking', '**Yes**', 'RiteBite Max Protein is growing at more than twice its earlier ~25% a year, leads protein bars and has reached ~10% EBITDA margin; but it is a small part of revenue (our estimate ~5-6%)'],
      ['Preventive health and supplements bought online', '**Yes, bought**', `Comfort Click grew ~25-31% like-for-like in the last three quarters; ${n1(shareOf('comfortClick', 0))}% of FY27E revenue. It was purchased at ~${ACQ.comfortClick.evToEbitda}x EBITDA, not built`],
      ['Premium skin care', '**Yes**', 'Skin and hair care +34.5% in Q1FY27; Everyuth moved from #5 to #4 in facial cleansing (8.2%, +40bp)'],
      ['Shift to modern trade, e-commerce and quick commerce', '**Yes**', `${CH.Q1FY27}% of domestic sales through organised channels, which the company calls industry-leading`],
      ['Less sugar', '**Partly**', 'Sugar Free has 96% of sugar substitutes, but the category is only ~₹345 cr and shrank 6.8%; growth comes from the stevia variant and sugar-free chocolates and cookies'],
      ['Energy and hydration drinks', '**Not yet**', 'Glucose powder shrank 9.2%; Glucon-D ready-to-drink, Activon and Recharge are new and small'],
      ['Children\'s nutrition', '**No**', 'Nutrition drinks shrank 7.7%; Complan holds ~4% and has lost half a point in three years'],
      ['Hot summers', '**Unreliable**', 'Two wet seasons in a row: summer brands −18.8% in FY26 and −12.0% in Q1FY27'],
    ], source: 'Company presentations and calls (Q3FY26 to Q1FY27); Nielsen and IQVIA; GAM' } },
    { callout: `**Verdict.** The wellness story is real at the edges and absent at the centre. Domestic sales grew ${GD.fy26.domestic}% in FY26 and ${GD.q1fy27.domestic}% in Q1FY27 because the fast brands (skin care +${GD.q1fy27.skinHair}%, food and nutrition +${GD.q1fy27.foodNutrition}%) are still smaller than the summer brands that fell ${Math.abs(GD.q1fy27.seasonal)}%. The tailwind reaches the group mainly through Comfort Click, which is a European e-commerce business that happens to be owned from Ahmedabad.` },
  ],
};

module.exports = { business, history, industry, tailwind };
