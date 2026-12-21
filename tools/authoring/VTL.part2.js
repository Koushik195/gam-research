// Vardhman Textiles report, part 2: what the company does, history and corporate actions, the industry and the
// cotton-yarn spread, and the tailwind test. Facts from company.json / deep.json (sources dated on or before 30-Sep-2026).
const X = require('./VTL.ctx');
const { C, n0, n1, F, bld } = X;
const B = C.business, FY = C.fy26, Q = C.q1fy27, G = B.geography;
const SRC_CO = 'Annual Report FY26; Q4FY26 and Q1FY27 presentations and calls';
const LN = bld.map(r => Object.fromEntries(r.lines.map(l => [l.key, l.v])));
const base = Object.fromEntries(X.LB.lines.map(l => [l.key, l.fy26]));

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: 'India\'s largest spinner: two-thirds yarn, one-third fabric, and a price set by cotton every month',
  blocks: [
    { p: `Vardhman Textiles buys cotton and man-made fibre and spins them into yarn on about 1.25 million spindles at 15 sites in Punjab, Himachal Pradesh and Madhya Pradesh: the largest spinning capacity in India. Roughly a third of the yarn is exported, a third is sold in India and a third goes to its own 1,550 looms, which make woven fabric for shirts and trousers; the fabric is dyed and finished on 240 million metres a year of processing capacity and sold to garment exporters and brands. Around this sit three small lines: shirts (7,500 a day, being doubled), synthetic performance fabric (started March 2026) and acrylic fibre, made at Bharuch by the 70.74%-owned listed subsidiary Vardhman Acrylics. The group employs ${n0(B.employees)} people.` },
    { p: `Yarn was ${B.mixFY26.yarnPct}% and fabric ${B.mixFY26.fabricPct}% of FY26 standalone revenue of ₹${n0(FY.standalone.revenue)} cr; in Q1FY27, with yarn prices up, the split was ${B.mixQ1FY27.yarnPct}% / ${B.mixQ1FY27.fabricPct}%. Customers outside India were ${Math.round(G.fy26.outside / FY.revenue * 100)}% of consolidated revenue in FY26 (₹${n0(G.fy26.outside)} cr; AR FY26 note 40). The company discloses no customer concentration; it sells in 60-75 countries. Export yarn is sold about 90-95 days forward and domestic yarn 45-50 days (Joint MD, 31-Jul-2026), so a quarter's prices are largely known when it starts.` },
    { exhibit: { type: 'table', title: 'Where revenue came from (₹ crore)', head: ['Line', 'FY26', 'Share', 'Q1FY27', 'What sets it'], rows: [
      ['Yarn (cotton, blended, specialty)', n0(base.yarn), `${Math.round(base.yarn / FY.revenue * 100)}%`, n0(Q.standalone.revenue * B.mixQ1FY27.yarnPct / 100), 'Spindles (full) × yarn price; price follows cotton'],
      ['Fabric and garments', n0(base.fabric), `${Math.round(base.fabric / FY.revenue * 100)}%`, n0(Q.standalone.revenue * B.mixQ1FY27.fabricPct / 100), 'Orders from brands and garment exporters; cost passed on with a lag'],
      ['Acrylic fibre (external sales)', n0(base.acrylic), `${Math.round(base.acrylic / FY.revenue * 100)}%`, n0(Q.revenue - Q.standalone.revenue), 'One plant; price follows crude oil'],
      { hl: true, cells: ['**Consolidated revenue**', `**${n0(FY.revenue)}**`, '100%', `**${n0(Q.revenue)}**`, ''] },
    ], source: 'Q1FY27 presentation p.15 (yarn and fabric as a percentage of standalone revenue, which equals the consolidated textiles segment); AR FY26 note 40; Q1FY27 results. The rupee split of yarn and fabric is our arithmetic on those percentages; acrylic fibre in Q1FY27 is consolidated revenue less standalone revenue.' } },
    { exhibit: { type: 'table', title: 'Capacity on 30-Sep-2026', head: ['Line', 'Capacity', 'Status'], rows: C.capacity.rows, source: 'Q1FY27 presentation pp.5, 9, 16; AR FY26 Board report; Q1FY27 call (31-Jul-2026).' } },
    { callout: '**So what:** the spindles are full, so yarn volume grows only when spindles are added (+4% in FY26, +2% in Q1FY27). Revenue and profit therefore move with the yarn price and with the gap between yarn and cotton. Fabric is a third of revenue and steadier, and it is where most of the new capacity has gone.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: sixty years of adding spindles; the only corporate action in our window is the 2022 share split',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], rows: C.history.map(h => [h[0], h[1]]), source: 'Annual Report FY26; company presentations.' } },
    { exhibit: { type: 'table', title: 'Events that changed the numbers', head: ['When', 'What happened', 'Effect on the numbers'], wide: [1, 2], rows: [
      ['FY22', 'Cotton bought cheap in the 2020-21 season was spun into yarn sold during a world shortage', 'EBITDA ₹814 cr → ₹2,274 cr; margin 23.6%; profit to owners ₹1,547 cr, still the record'],
      ['26-Mar-2022', 'Face value split from ₹10 to ₹2: one share became five (NSE circular of 14-Mar-2022)', 'No effect on value. Screener\'s prices and EPS are adjusted; every per-share figure in this report is on the post-split basis'],
      ['FY23-FY24', 'Cotton at record prices, then falling; Indian cotton dearer than world cotton; weak yarn demand', 'EBITDA ₹1,324 cr, then ₹973 cr (43% of the FY22 peak). FY24 is the trough year under our rule'],
      ['FY24', 'The company stocked cotton: inventory ₹2,395 cr → ₹4,182 cr', 'Operating cash flow −₹1,055 cr; investments fell from ₹2,549 cr to ₹1,699 cr'],
      ['FY25-FY26', '₹3,660 cr capex programme: spindles, processing, synthetic fabric, green power', 'Capex ₹1,033 cr and ₹1,738 cr; borrowings ₹1,238 cr → ₹1,855 cr'],
      ['FY26', 'US duty of 50% on Indian goods, over by the time of the May 2026 call', 'Fabric orders from US brands slowed; a sampling season was missed (Q1FY27 call)'],
      ['Mar-2026', 'Synthetic fabric plant (18 mn metres) and fourth processing line (31 mn metres) start', 'Depreciation ₹401 cr (FY25) → ₹465 cr (FY26) → ₹126 cr in Q1FY27 alone'],
      ['Apr-Jul 2026', 'Cotton and yarn prices rise (New York cotton from about US$0.67 to US$0.80 a pound)', 'Q1FY27 operating margin 17.5% against 11.8% in Q4FY26'],
    ], source: `${SRC_CO}; NSE circular CML51655 (14-Mar-2022) for the split; Screener.in for the annual figures.` } },
    { callout: '**What the history says about the numbers:** from FY15 to FY26 revenue grew 3.5% a year and the margin has ranged from 10% to 24%. The peaks (FY22) and troughs (FY24) came from cotton, not from anything the company did. We therefore value the stock on EBITDA a full year past the present upswing (Sep-28E), on a margin of 15%: above the 10-13% of FY23-26 and below Q1FY27\'s 17.5%.' },
  ],
};

const IP = X.D.industry.points;
const industry = {
  id: 'industry', nav: 'Industry and the spread', kicker: 'Industry', title: 'The industry: spindles have closed in India and China, and the spread between yarn and cotton has recovered to its long-run range',
  blocks: [
    { p: 'Cotton spinning is a commodity business. Yarn of a given count is the same from any mill, the price is set in a market that clears every month, and raw material, mostly cotton, was 55% of the revenue of Vardhman in FY26 (Screener). What a spinner earns is the spread: the price of a kilogram of yarn less the cotton in it. The Joint Managing Director put Indian mills\' spread at US$0.60-0.70 a kg "in the last two to three years", against US$0.85-1.00 historically, and at about US$0.90 in Q1FY27 (31-Jul-2026).' },
    { exhibit: { type: 'table', title: 'What management and the street said about the cycle, with dates', head: ['Subject', 'What was said', 'Source and date'], wide: [1], rows: [
      ['Capacity in India', '12-13 million spindles closed permanently in three years; about 0.5 million added last year and 0.7-0.8 million announced this year', 'Joint MD, Q1FY27 call, 31-Jul-2026'],
      ['Capacity abroad', 'China\'s spindles down from 116-117 million to 84-85 million; Indonesia, Vietnam, Turkey and Bangladesh are not adding', 'Joint MD, 31-Jul-2026'],
      ['Yarn exports', 'India\'s cotton-yarn exports up from under 100 to about 105-110 million kg a month; China takes about 30%, China and Bangladesh about 60%', 'Joint MD, 31-Jul-2026'],
      ['Cotton', 'Indian cotton up from about ₹55,000 to ₹64,000 a candy; Indian and world prices aligned for the first time in two years; next season "not less than ₹65,000-66,000" on the higher support price', 'Joint MD, 31-Jul-2026'],
      ['Spread, street view', 'Spreads up from about ₹130 a kg in FY26 to ₹148 in H1FY27; "we expect yarn spreads to peak in 2QFY27 and then moderate by ~5-10% due to new cotton arrivals"', 'Motilal Oswal, 30-Sep-2026'],
      ['US tariff', '"The U.S. tariffs were over"; exporters back at 90-100% utilisation', 'Joint MD, Q4FY26 call, 8-May-2026'],
      ['Crude oil', 'Touched US$100 a barrel in the US-Iran war; about US$87-88 at the end of July; polyester and acrylic prices rose with it', 'Joint MD, 31-Jul-2026'],
    ], source: 'Company call transcripts (BSE filings); Motilal Oswal textile sector update of 30-Sep-2026. Industry figures are management\'s estimates, not official statistics.' } },
    { p: 'Two things follow. First, the closure of weak mills is a real change in supply: it explains why spreads recovered without a demand boom. Second, the recovery so far is to the bottom of the old range, and part of Q1FY27\'s profit was a one-time gain on cheap cotton in stock. Management said so itself: "these numbers have some trading margins, which may not be available once we move to the market prices of cotton", and "13%, 14% could be the right way of looking at it" for spinning margins.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: fewer spindles is a real help; most of the rest reaches fabric and garments, which are still small',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the tailwind reach Vardhman?', head: ['Tailwind', 'Does it reach the company?', 'Our read'], wide: [1], rows: [
      ['Spindle closures in India and China', 'Yes, directly: it is the largest spinner left and has a AA+ balance sheet', 'Real. It lifts the floor under the spread; it does not stop the spread moving with cotton'],
      ['China buying yarn', 'Partly: 7-8% of its yarn goes to China', 'Helps prices for everyone; depends on China\'s cotton policy, which can change in a season'],
      ['Higher yarn prices in 2026', 'Yes: Q1FY27 revenue +13% with volume +2%', 'Largely a pass-through of dearer cotton plus a stock gain. Not repeatable'],
      ['End of the 50% US duty; UK and EU trade agreements', 'Through fabric and garment customers, with a lag: US orders were expected back from August 2026', 'Real for fabric (a third of revenue); the EU agreement was not in force on 30-Sep-2026'],
      ['"China plus one" in garments and synthetics', 'Small so far: shirts about ₹140 cr of revenue, synthetic fabric at 15-20% utilisation in July', 'An FY28-29 item; peak revenue from shirts is put at about ₹300 cr, under 3% of sales'],
      ['Government support (PM MITRA parks, incentives)', 'Not yet: the Dhar site has no land or power and no approved spending', 'Outside our forecast'],
    ], source: SRC_CO + '; Motilal Oswal (22-Jun-2026) for the shirts\' share of revenue.' } },
    { callout: `**Verdict:** the supply side of spinning has improved for good, and that is worth a better margin than FY24-26. We forecast revenue of ₹${n0(F.sales[0])} cr in FY27E (+${n1(F.salesGrowth[0])}%) and ₹${n0(F.sales[2])} cr by FY29E, with yarn at ₹${n0(LN[2].yarn)} cr and fabric at ₹${n0(LN[2].fabric)} cr, and a margin of ${n1(F.ebitdaMargin[0])}% in FY27E settling at ${n1(F.ebitdaMargin[2])}%. We do not forecast a return to FY22.` },
  ],
};

module.exports = { business, history, industry, tailwind };
