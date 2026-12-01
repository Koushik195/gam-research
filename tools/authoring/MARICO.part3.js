// Marico report, part 3: segment chapters (Parachute and copra; hair oils and Saffola; Foods, premium personal care and
// digital-first; International) and the competitive advantage scorecard.
const X = require('./MARICO.ctx');
const { C, D, F, SQ, n0, n1, rup, fy24, fy25, fy26, segRev, segM, YRS, intlShare } = X;
const I = C.international, Q1 = C.q1fy27, G = C.guidance;
const mk = Object.keys(I.fy26Ccg);

const parachute = {
  id: 'parachute', nav: 'Parachute and the copra cycle', kicker: 'Segment: India core', title: 'Parachute: a 59% share and real pricing power, but its revenue is a copra derivative',
  blocks: [
    { p: 'Parachute coconut oil in rigid blue bottles is ~35% of India revenue and the anchor of the business. It is a staple: high penetration, low growth, sold in packs from ₹10 and ₹20 price points up to large "loyalty" bottles. Its revenue moves with copra. In FY26 copra rose 57% (after rising in FY25); Marico raised prices by ~60% against a ~100% cost rise and cut grammage in ₹10/₹20 packs, and reported volumes fell ~2% (positive in transactions after the ml cuts). Management called keeping transactions positive through a 60% price rise "unprecedented"; the market-share data agree: volume share rose to ~57% (MAT Mar-26) and ~59% (MAT Jun-26), up 400bp, as smaller packers struggled with supply. From Q4FY26 copra fell ~35% and Marico took one ~10% price cut on loyalty packs (not on price-point packs, and grammage was not restored). Q1FY27 Parachute volume grew 10%, a 20-quarter high, with value +23% as last year\'s hikes were still in the base.' },
    { pair: [
      { type: 'column', title: 'Parachute volume: −1% in Q4FY26, +10% in Q1FY27 after the price cut', unit: 'Parachute rigids volume growth YoY (%)', x: ['FY26', 'Q4FY26', 'Q1FY27'], series: [{ name: 'Volume growth', values: [-2, -1, 10], fmt: 'pct' }], labels: 'all', highlight: 'Q1FY27', source: 'AR FY26 MD&A; Q4FY26 and Q1FY27 information updates' },
      { type: 'column', title: 'Copra: +57% in FY26, −29% YoY in Q1FY27; crude inputs went the other way', unit: 'YoY change in average market price (%)', x: ['Copra FY26', 'Rice bran oil FY26', 'Copra Q1FY27', 'Rice bran oil Q1FY27'], series: [{ name: 'YoY', values: [57, 16, -29, 23], fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks (annexure: market prices, not Marico\'s purchase prices)' },
    ] },
    { callout: '**What happens next:** management guides Parachute back to mid-single-digit volume growth ("10% is an aberration") and expects no further price cuts in the off-season. With prices ~10% lower on loyalty packs and the FY26 hikes anniversarising, Parachute revenue growth should fall from +23% in Q1 to around zero or below in H2FY27, which is the main reason India revenue growth slows from 21% to ~13% for FY27E and ~10% after. The upside is margin: copra ~30-35% below its peak is the largest cost relief Marico has had since FY24, when the India segment earned a 22.4% margin.' },
  ],
};

const hairOils = {
  id: 'hairoils', nav: 'Hair oils and Saffola', kicker: 'Segment: India core', title: 'Value-added hair oils are the jewel (+20%, No. 1); Saffola oil is being shrunk on purpose',
  blocks: [
    { p: 'Value-added hair oils (VAHO: Parachute Advansed jasmine, amla and almond, Nihar Naturals, Hair & Care) are ~18% of India revenue and the most profitable part of the core. Revenue grew 20% in FY26 and 22% in Q1FY27; value share rose ~100bp to ~29% (MAT Mar-26) and another 80bp to Jun-26; the mid and premium segments grew volumes in the high teens. Management credits premiumisation, Project SETU\'s direct distribution and the late-2025 GST cut, and aims to build almond oil (where a rival leader earns "super-normal profit", in Saugata Gupta\'s words) into a ₹100 cr+ franchise by FY28. Saffola edible oils (~16%) is the opposite: a large, low-margin, commodity-linked business. Revenue grew ~13% in FY26 on price, but in Q1FY27 volumes fell high single digits as Marico cut entry-level variants that were below its "threshold profitability" and pushed cold-pressed oils and Saffola Gold. Management is content with mid-single-digit volume growth and expects Foods to become "the bigger part of the Saffola architecture".' },
    { exhibit: { type: 'table', title: 'The core franchises at a glance', head: ['Franchise', 'Share of India revenue', 'FY26 growth', 'Q1FY27', 'Market position (MAT Jun-26)'], wide: [4], rows: [
      ['Parachute coconut oil', '35%', 'value up on price; volume about 2% lower', 'volume +10%, value +23%', '59% volume share, No. 1'],
      ['Value-added hair oils', '18%', '+20% revenue', '+22% value', '~29% value share, No. 1 (+80bp)'],
      ['Saffola edible oils', '16%', '~+13% revenue, low single-digit volume', '+7% revenue, volume down high single digit', 'Premium health positioning; cold-pressed growing'],
      ['Saffola oats (Foods)', 'part of ~10%', 'Foods +13%', 'Foods +43% (double digit organic)', '42% value share, No. 1'],
    ], source: 'Q1FY27 deck slides 9-10 and 29; AR FY26 MD&A; Q1FY27 call' } },
    { callout: '**Our read:** VAHO is the best business in the portfolio and the one most likely to keep growing in double digits; it also shows the value of the distribution push (SETU). Saffola oil is a drag on volume and should be treated as a cash business. Together the "core" (~70% of India revenue) can grow ~7-9% a year in normal copra years; the rest of India\'s growth has to come from the new businesses.' },
  ],
};

const newBiz = {
  id: 'newbiz', nav: 'Foods, premium & digital brands', kicker: 'Segment: growth bets', title: 'Foods, premium personal care and digital-first brands: ~23% of India revenue, growing 25-40%, partly bought at full prices',
  blocks: [
    { p: `The diversification is real. Foods crossed ₹1,000 cr of revenue in FY26 and an annualised ₹1,300 cr+ in Q1FY27 (+43%, double digits without the acquisitions); premium personal care (serums, styling, skin care, the new Parachute Advansed Protein shampoo aiming at ~₹100 cr in year one) runs at ~₹450 cr; the digital-first brands at over ₹1,100 cr. Together they were ~23% of India revenue in FY26 (22% in FY25), and management targets ~27% in FY27 and ~33% by FY30, with their share of India profit already ~5x the FY20 level. Profitability is improving: Beardo earns a double-digit EBITDA margin, Plix (~₹800 cr revenue, ~45% sold direct to consumers) mid-to-high single digits, Cosmix high teens; True Elements lost ₹43 cr in FY26 and 4700BC ₹24 cr (pro-forma). The target is a double-digit margin for the digital portfolio by end-FY27 and a ₹4,000 cr, early-teens-margin digital business by 2030.` },
    { exhibit: { type: 'table', title: 'What Marico has paid for its growth bets (disclosed)', head: ['Brand', 'When', 'Stake', 'Price', 'Size and margin', 'Left to pay'], wide: [4], rows: [
      ['Plix (plant-based nutrition, hair and skin)', 'May-2025 (top-up)', '51.36% → 60%', '₹86 cr for 8.80%', '~₹800 cr revenue; mid-to-high single-digit margin', 'Remaining 40% under the buy-out obligation'],
      ['True Elements (clean-label foods)', 'Oct-2025', '53.98% → 100%', 'not in our sources', 'FY26 loss ₹43 cr', 'None'],
      ['4700BC (gourmet snacks)', 'Jan-2026', '94.02%', '₹257 cr', 'ARR ~₹140 cr; FY26 pro-forma loss ₹24 cr', '₹54 cr obligation (at acquisition)'],
      ['Cosmix (plant protein, functional nutrition)', 'Feb-2026', '60%', '₹226 cr', 'ARR ~₹100 cr; high-teens EBITDA margin', '₹199 cr obligation (at acquisition)'],
      ['Skinetiq / Candid (skincare, Vietnam)', 'Apr-2026', '75%', '₹262 cr', 'Mid-20s EBITDA margin', 'Not disclosed'],
    ], source: 'AR FY26 notes 41-42 and Board\'s report; Q4FY26 and Q1FY27 calls. Total obligation to buy minorities ₹2,055 cr at Mar-26 (AR note 13(b))' } },
    { callout: '**Our read:** the strategy is sensible (reduce dependence on copra, own faster-growing categories) and the execution so far is good. But the price is high. Cosmix at ₹226 cr for 60% of a ~₹92 cr-revenue business is ~4x sales; the ₹2,055 cr still owed for the minority stakes in Plix, Cosmix and 4700BC compares with ~₹1,040 cr of combined annual revenue for the three brands; and the remeasurement of these obligations (₹1,650 cr over FY25-26) is a cost shareholders bear without it ever touching EPS. D2C categories (protein, ACV, serums) are crowded, with price wars noted by analysts on the Q1 call. We give credit for growth in our India forecasts, not for value creation on the deals.' },
  ],
};

const intl = {
  id: 'international', nav: 'International', kicker: 'Segment: International', title: `International: a quarter of revenue at a ~26% margin, growing in the teens, but still ~45% Bangladesh`,
  blocks: [
    { p: `International revenue was ₹${n0(fy26.intlRevReported)} cr in FY26 (+20% in both rupees and constant currency, a 14-year high), at a segment EBITDA margin of 25.9% (27.9% in FY25, 26.8% in FY24). Bangladesh is ~45% of it (₹1,474 cr by customer location in FY26), down from ~50% in FY20; Marico owns 90% of the listed Marico Bangladesh, its most profitable subsidiary (₹471 cr of profit in FY26). Vietnam (male grooming, female personal care, and now Candid skincare via Skinetiq), MENA (Gulf and Egypt), South Africa (ethnic hair care) and new-country exports make up the rest. Premium categories (shampoo, styling, skin and baby care) were ~30% of International revenue in FY26, targeted at ~40% by FY30. In Q1FY27 constant-currency growth slowed to ${Q1.intlCcg}% (Bangladesh only ${Q1.bangladeshCcg}%, on inflation and price anniversarisation) while rupee growth was ${Q1.intlGrowthInr}%, helped by a weaker rupee and Skinetiq.` },
    { pair: [
      { type: 'column', title: 'Constant-currency growth by market: FY26 vs Q1FY27', unit: 'CCG YoY (%)', x: mk, series: [{ name: 'FY26', values: mk.map(m => I.fy26Ccg[m]), fmt: 'pct' }, { name: 'Q1FY27', values: mk.map(m => I.q1fy27Ccg[m]), fmt: 'pct' }], labels: 'all', source: 'Q4FY26 and Q1FY27 decks' },
      { type: 'column', title: `International: ${n1(intlShare(0))}% of FY27E revenue; we hold a 26% margin`, unit: 'International revenue (₹ crore); FY26 restated estimate, FY27-29E = GAM', x: ['FY24', 'FY25', 'FY26', ...YRS], series: [{ name: 'International', values: [fy24.intlRev, fy25.intlRev, fy26.intlRev, ...segRev('intl')], fmt: 'num' }], labels: 'all', source: 'AR FY25-26 note 30; GAM' },
    ] },
    { callout: `**Risks to watch:** Bangladesh (politics, inflation, the taka), the Gulf (the West Asia conflict disrupted supply in Mar-2026; the Middle East is ~4% of group turnover) and currency translation, which flattered Q1FY27 and can reverse. We model rupee growth of ${YRS.map((y, i) => `${n1(segRev('intl')[i] / (i ? segRev('intl')[i - 1] : fy26.intlRev) * 100 - 100)}%`).join(' / ')} and a flat ~${n1(segM('intl')[0])}% margin; management guides mid-teens CCG for FY27 and teens CCG to FY30.` },
  ],
};

const SCORE = [
  ['Brand strength', 'Parachute 59% volume share; VAHO No. 1 at ~29%; Saffola oats 42%; styling 51%, serums 44%', 'Strong'],
  ['Cost position and supply chain', 'Decades of copra buying; thin, AI-managed distributor pipelines; gained 400bp share when rivals ran short', 'Strong'],
  ['Distribution', '~58 lakh outlets, 10,200+ distributors; SETU raising direct reach 1.5x; digital channels >20% of India', 'Good'],
  ['Pricing power', 'Took ~60% Parachute price rises with positive transactions; but cannot price ahead of copra for long', 'Good in the core'],
  ['New categories', 'Late entrant in shampoo and skincare; D2C brands bought, not built; crowded categories', 'Weak / unproven'],
  ['Returns', 'ROCE ~49%, RONW 43% (FY26); but goodwill and brands now 60% of equity', 'Strong, diluting'],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat in coconut and hair oils; none yet in the new businesses',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Evidence', 'Verdict'], wide: [1], rows: SCORE, source: `${rup(D.moat.share)}; Q1FY27 deck slide 29; CRISIL (2-Sep-2026); AR FY26` } },
    { callout: '**Honest verdict:** Marico has a durable moat where it has always had one: Parachute and value-added hair oils, built on brand, copra procurement and distribution. It has no moat yet in foods, shampoo, skincare or D2C, where it is buying scale. The moat protects share and returns; it does not protect the margin from copra, which is why the earnings track record is steady rather than fast (EPS +8.4% a year FY21-26).' },
  ],
};

module.exports = { parachute, hairOils, newBiz, intl, moat, _u: { G, SQ, F } };
