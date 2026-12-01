// Britannia report, part 2: what the company does, history and corporate actions, industry, and the GST tailwind test.
const X = require('./BRITANNIA.ctx');
const { C, D, SA, n0, n1, rup, PEERS, shortName, derate, EXTRA } = X;
const H = C.history3, PR = C.profile;
const bySym = s => PEERS.find(p => p.symbol === s);

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Britannia does: India\'s biscuit leader, with a quarter of sales in bakery adjacencies and dairy',
  blocks: [
    { p: `Britannia makes and sells packaged bakery and dairy foods. Biscuits are about three-quarters of revenue (Good Day, Marie Gold, Milk Bikis, Tiger, NutriChoice, Bourbon, 50-50, Jim Jam, Little Hearts, Treat, Pure Magic); the rest is cake, rusk, bread, wafers, croissant and dairy (cheese through the Britannia Bel JV, ghee, milk drinks). CRISIL puts its share of the Indian biscuit market at over a third by value. India is 94% of revenue (₹${n0(H.fy26.india)} cr in FY26); the international business (₹${n0(H.fy26.outsideIndia)} cr, flat in FY26) sells to 80+ countries from plants in Oman, Dubai, Kenya, Nepal and Egypt and the Mundra export unit. Products reach ~28.7 lakh outlets directly (Mar-2025) through 5,299 distributors plus rural preferred dealers. About 60-65% of biscuits are sold in ₹5 and ₹10 packs, so price changes happen through grammage, not the printed price.` },
    { pair: [
      { type: 'stacked', title: 'Revenue by geography: India grew 7%, international was flat in FY26', unit: 'Revenue from operations (₹ crore)', x: ['FY24', 'FY25', 'FY26'], series: [{ name: 'India', values: [H.fy24.india, H.fy25.india, H.fy26.india], fmt: 'num' }, { name: 'Outside India', values: [H.fy24.outsideIndia, H.fy25.outsideIndia, H.fy26.outsideIndia], fmt: 'num' }], minLabel: 900, source: 'AR FY25-26 note 43' },
      { type: 'column', title: 'E-commerce: 2% of domestic sales (FY22) to 6% (FY26)', unit: 'E-commerce share of domestic revenue (%)', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'E-commerce', values: [2, 3, 3, 4, 6], fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 presentation; AR FY26 p. 12' },
    ] },
    { exhibit: { type: 'table', title: 'The portfolio: what we know and what is not disclosed', head: ['Category', 'Brands / facts', 'Share of revenue', 'Recent trend (company)'], wide: [1, 3], rows: [
      ['Biscuits', 'Good Day, Marie Gold, Milk Bikis (largest brand in Tamil Nadu), Tiger, NutriChoice, Bourbon, 50-50, Jim Jam, Little Hearts, Treat, Pure Magic', '~75%', 'Volume +9% in Q1FY27; signature brands grew ~3x other products in FY26'],
      ['Cake, rusk, wafers', 'Britannia cake, Fudge !t brownies (₹20), Toastea rusk, Treat wafers and wafer rolls', 'not disclosed', 'Double-digit growth in Q1FY27; cake and rusk grew ~1.4x biscuits in Q4FY26, led by e-commerce'],
      ['Croissant', 'Treat Croissant (Triple Choco, Dubai Kunafa variants)', '~1% (ARR ~₹200 cr)', '+30% or more; margin at or slightly above the company average'],
      ['Bread', 'Britannia bread (slices, buns)', 'not disclosed', 'Staple; "Har Slice Par Prize" campaign'],
      ['Dairy', 'Laughing Cow / Britannia cheese (Bel JV, 51%), Satvam ghee, Winkin\' Cow drinks', 'not disclosed', 'Double-digit growth, led by ghee and cheese slices; the JV lost ₹60 cr in FY26'],
      ['International', 'GCC, Africa (Kenya), North America, Nepal, Egypt, ANZ', '5.8%', 'Flat in FY26 and Q1FY27 (West Asia war); growth expected from Q2FY27'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 presentations and calls. Company reports one segment; "~25% non-biscuit" from the Q1FY27 call' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a century-old brand, a decade of margin gains, and payouts that once ran ahead of profits',
  blocks: [
    { p: 'Britannia was incorporated in Kolkata in 1918 and is controlled by the Wadia group through Bombay Burmah Trading Corporation (50.55%). The modern story starts in 2014, when Varun Berry became MD and the company took its EBITDA margin from 11% to 19% by FY21 through cost efficiency, new plants close to markets and a direct-reach drive (7.3 lakh outlets in FY14 to ~28.7 lakh in FY25, CRISIL). Two bonus-debenture issues (2019, 2021) and large dividends then paid out more than the company earned, funded partly with debt. Since 2022 the story has been leadership churn and slower growth.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['When', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ...C.history.map(([d, e]) => [d, rup(e), ({ '1918': '–', '2014': 'EBITDA margin 11% (FY15) → 19% (FY21)', 'Aug-2019': 'Reserves fell; ₹721 cr redeemed in FY23', 'May-2021': 'Debt peaked at ₹2,997 cr (Mar-23); ₹691 cr redeemed in FY25', 'Sep-2022': '–', 'FY23': 'FY23 EPS ₹96.4 reported, ₹84.5 before the gain; dairy now an equity-accounted JV (loss in EBITDA)', 'Mar-2025': '–', '22-Sep-2025': 'Dual pricing hit wholesale/rural for ~2 quarters; volumes recovered to ~9% by Q1FY27', 'Nov-Dec 2025': 'Phantom-option payout of ₹87.8 cr to Berry (cash, outside P&L); new team', 'Mar-May 2026': 'International revenue flat; LPG and fuel inflation in Q1FY27' })[d] || '–']),
    ], source: rup(C.historySrc) } },
  ],
};

const peerRow = s => { const p = bySym(s); return p ? [shortName(s) + (EXTRA.includes(s) ? ' (outside the factor set)' : s === 'BRITANNIA' ? ' (the company)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[s] == null ? '–' : `${derate[s] >= 0 ? '+' : '−'}${Math.abs(Math.round(derate[s]))}%`, n1(p.evEbitda), p.roe + '%'] : null; };
const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a huge, penetrated, price-sensitive category where the leader wins on reach and cost, not on technology',
  blocks: [
    { p: rup(D.industry.structure) },
    { p: `${rup(D.industry.channels)} ${rup(D.industry.inputs)}` },
    { exhibit: { type: 'table', title: 'Listed FMCG peers at the 30-Sep-2026 close (trailing)', head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: ['BRITANNIA', 'NESTLEIND', 'ITC', 'TATACONSUM', 'HINDUNILVR', 'MARICO', 'DABUR', 'GODREJCP', 'COLPAL', 'EMAMILTD', 'PGHH', 'GILLETTE'].map(peerRow).filter(Boolean), source: 'Screener.in, trailing multiples scaled to the NSE close on 30-Sep-2026 (asof-peers.js). Nestlé India has no usable five-year P/E median on Screener. Colgate\'s Screener revenue looks mis-scaled. Parle (the largest rival) is unlisted' } },
    { callout: '**So what:** Britannia competes with Parle (unlisted, strongest in ₹5 glucose biscuits and rural India), ITC Sunfeast, Mondelez in cream biscuits and many regional players. Scale, reach and buying power give it the best margins in the category, but biscuit formats are easy to copy and price points are fixed, so growth comes from volume, mix and grammage management. Its valuation tracks the FMCG sector, which had de-rated ~29% against its five-year median by 30-Sep-2026.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test: GST cut', kicker: 'Tailwind test', title: 'Does the GST cut reach Britannia? Yes, but slowly and as volume, not price',
  blocks: [
    { p: `${rup(C.gst.change)} ${rup(C.gst.passThrough)} ${rup(C.gst.dualPricing)}` },
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Does it reach Britannia?', 'Evidence (to 30-Sep-2026)'], wide: [2], rows: [
      ['GST 18% → 5% on biscuits and cakes (22-Sep-2025)', 'Yes, as more grams per ₹5/₹10 pack; price cuts only on larger packs', 'Q3-Q4FY26 net sales +9% / +7%; Q1FY27 volume +9% once dual pricing ended (June)'],
      ['Unorganised to organised shift (5% rate narrows the tax gap)', 'Gradually', 'Management: compliance easier at 5%; no market-share number published (Nielsen data "needs evaluation")'],
      ['Rural recovery', 'Yes, after dual pricing ended', 'Wholesale/rural "gatekeeper" channel (~25% of sales) recovered in June 2026'],
      ['Quick commerce', 'Yes, mostly for adjacencies and large packs', 'E-commerce 6% of domestic sales; QC 80-85% of it; growing "very healthy double digits"'],
      ['Lower input costs (FY26)', 'Reversed in 2026', 'Palm oil, sugar, milk, laminates and LPG up in Q1FY27; half recovered'],
    ], source: 'Company calls (May-2026, Aug-2026); AR FY26 MD&A; Business Standard (4-Sep-2025)' } },
    { callout: '**Verdict:** the GST cut is a real but slow tailwind for Britannia. Because ₹5 and ₹10 packs dominate, the consumer sees more biscuits, not a lower price, so elasticity builds over quarters. The cut also let rivals sell at ₹4.50 / ₹9 during the transition, which cost Britannia transactions for two quarters. The clean read on the benefit starts with Q2FY27 (weak Sep-2025 base) and Q3FY27.' },
  ],
};

module.exports = { business, history, industry, tailwind };
