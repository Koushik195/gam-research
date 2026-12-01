// Nestlé India report, part 3: one chapter per product group (foods/MAGGI and pet food, confectionery, coffee and
// beverages, milk products and nutrition), each with FY25-26 actuals (AR26) and our FY27-29E build (assumptions.businessLines).
const X = require('./NESTLEIND.ctx2');
const { C, PG, BL, build, YRS, n0, n1, shareOf, D } = X;
const g = k => PG.find(x => x.key === k);
const IP = D.industry.penetration;
const salesChart = (k, name, title) => ({ type: 'column', title, unit: `${name} sales, ₹ crore (incl. exports); FY27-29E = GAM build`, x: ['FY25', 'FY26', ...YRS], series: [{ name, values: [Math.round(g(k).fy25.value), Math.round(g(k).fy26.value), ...build[k].map(Math.round)], fmt: 'num', growth: true }], labels: 'all', source: 'AR26 note 24; GAM (assumptions.businessLines)' });
const gr = k => BL.growth[k].map(v => `+${v}%`).join(' / ');
const fact = k => `FY26 ₹${n0(g(k).fy26.value)} cr (${g(k).sharePct}% of sales), value ${g(k).valueGrowthPct >= 0 ? '+' : ''}${g(k).valueGrowthPct}%, tonnes ${g(k).volumeGrowthPct >= 0 ? '+' : ''}${g(k).volumeGrowthPct}%, ₹${g(k).realisationFy26}/kg (₹${g(k).realisationFy25})`;

const foods = {
  id: 'foods', nav: 'MAGGI & pet food', kicker: 'Prepared Dishes & Cooking Aids', title: `MAGGI and pet food: ${fact('prepared').split(',').slice(0, 3).join(',')}; a brand with headroom, priced for the masses`,
  blocks: [
    { p: `Prepared Dishes & Cooking Aids is MAGGI noodles, sauces and seasonings (Masala-ae-Magic, coconut milk powder), pasta, breakfast cereals and Purina pet food (Felix, Friskies, Pro Plan). ${fact('prepared')}. India is the largest MAGGI market in the world and the brand "consistently maintained market leadership" in FY26 (the company does not publish its share). The growth came from volume: new variants (Double Masala, a national "Spicy" range, regional flavours tested on quick commerce), wider rural reach, heavier media and, from Sep-2025, a GST cut from 12-18% to 5% on noodles, pasta, sauces and cornflakes, passed on through lower prices and bigger packs. Pet food grew at a high double-digit rate on cat food (Felix Gravy Lover, Pro Plan Cat launched in Q1FY27). A new MAGGI line (~₹170 cr) was commissioned in the last year.` },
    { pair: [
      salesChart('prepared', 'Prepared dishes', `Prepared dishes: ₹${n0(g('prepared').fy26.value)} cr (FY26) to ₹${n0(build.prepared[2])} cr (FY29E)`),
      { type: 'hbar', title: 'Noodles are eaten less often than biscuits or snacks', unit: 'Purchase occasions per household per month (urban + rural)', x: ['Biscuits', 'Salty snacks', 'Instant noodles'], series: [{ name: 'Occasions', values: [IP.biscuitsOccasions, 5, IP.noodlesOccasions], fmt: 'n1' }], labels: 'all', highlight: 'Instant noodles', source: 'Kantar, via the Aug-2026 analyst-meet deck' },
    ] },
    { callout: `**What we assume:** ${gr('prepared')} for FY27-29E, ${n1(shareOf('prepared', 2))}% of FY29E sales. The case is penetration (noodles ${IP.noodlesMonthly}% monthly against ${IP.biscuitsMonthly}% for biscuits) and pet food. The risks: MAGGI's growth after the GST base laps in Q3FY27, regional and private-label noodles at ₹10-15, and food-safety scrutiny, which in 2015 took the brand off shelves for months.` },
  ],
};

const confectionery = {
  id: 'confectionery', nav: 'Confectionery', kicker: 'Confectionery', title: `Confectionery: KitKat made it the fastest-growing group (+33% in FY26); capacity, cocoa and Cadbury are the limits`,
  blocks: [
    { p: `Confectionery is KitKat, Munch, Milkybar and Polo. ${fact('confectionery')}: the highest growth and the best price-mix in the portfolio. India became the largest KitKat market for Nestlé in the world. Management lists four drivers: more distribution, visicoolers that keep chocolate from melting in small shops, new formats and premium lines (KitKat Pops, Delight and Chunky, many imported from the Middle East; Munch Max; Milkybar Butterscotch), and heavier, youth-focused advertising (KitKat with One Piece, Spotify "Break the Loop"). Nestlé is still the challenger: its chocolates reach ${IP.nestleChocolatesUrbanQuarterly}% of urban homes in a quarter against ${IP.chocolatesUrbanQuarterly}% for the category, whose leader (Mondelez's Cadbury) is far larger. Growth was capped by capacity ("we did run out of capacity, we are putting in more capacity"), helped by a ~₹225 cr new Munch line. The GST cut to 5% from 18% on chocolates took effect in Sep-2025.` },
    { pair: [
      salesChart('confectionery', 'Confectionery', `Confectionery: ₹${n0(g('confectionery').fy26.value)} cr (FY26) to ₹${n0(build.confectionery[2])} cr (FY29E)`),
      { type: 'hbar', title: 'Nestlé reaches a third of the homes that buy chocolate', unit: 'Average quarterly household penetration, urban (%)', x: ['All chocolates', 'Nestlé chocolates'], series: [{ name: 'Penetration', values: [IP.chocolatesUrbanQuarterly, IP.nestleChocolatesUrbanQuarterly], fmt: 'pct' }], labels: 'all', highlight: 'Nestlé chocolates', source: 'Kantar, via the Aug-2026 deck' },
    ] },
    { callout: `**What we assume:** ${gr('confectionery')}, taking confectionery to ${n1(shareOf('confectionery', 2))}% of FY29E sales. Cocoa is the margin risk (prices elevated, erratic rainfall in West Africa per management); imported premium lines carry lower margins; and a +25% volume year on a fresh capacity base will not repeat once the GST cut and new lines are in the base.` },
  ],
};

const coffee = {
  id: 'coffee', nav: 'Coffee & beverages', kicker: 'Powdered & Liquid Beverages', title: `NESCAFÉ: 20 straight quarters of double-digit growth as India drinks more coffee; falling bean prices help margins, may cap prices`,
  blocks: [
    { p: `Powdered & Liquid Beverages is NESCAFÉ instant coffee (Classic, Sunrise, Gold), ready-to-drink cold coffee and, at the top, Nespresso (four boutiques in three cities). ${fact('beverages')}, and Q1FY27 was the 20th consecutive quarter of double-digit growth. The opportunity is a tea country turning to coffee: coffee reaches ${IP.coffeeUrbanMonthly}% of urban homes monthly against ${IP.teaMonthly}% for tea, and cold coffee is a quarter of summer cups. NESCAFÉ ladders from ₹2 sachets to ₹100 capsules. Realisation rose 6% in FY26 because green-coffee prices had surged; by Jun-2026 they were down ${Math.abs(C.inputCosts.coffeeYoY)}% from a year earlier, the main reason gross margin rose 2pp in Q1FY27. Nestlé Professional's coffee machines in offices add an out-of-home channel.` },
    { pair: [
      salesChart('beverages', 'Beverages', `Beverages: ₹${n0(g('beverages').fy26.value)} cr (FY26) to ₹${n0(build.beverages[2])} cr (FY29E)`),
      { type: 'hbar', title: 'Coffee is in a third of urban homes; tea in nine of ten', unit: 'Monthly household penetration (%)', x: ['Tea (urban + rural)', 'Coffee (urban)'], series: [{ name: 'Penetration', values: [IP.teaMonthly, IP.coffeeUrbanMonthly], fmt: 'pct' }], labels: 'all', highlight: 'Coffee (urban)', source: 'Kantar, via the Aug-2026 deck' },
    ] },
    { callout: `**What we assume:** ${gr('beverages')}. Value growth slows faster than volume because lower coffee costs tend to be passed back to consumers (grammage, promotions) within a few quarters; the margin gain is temporary. Competition: Tata Consumer (Tata Coffee Grand), Hindustan Unilever (Bru) and café chains at the premium end.` },
  ],
};

const milk = {
  id: 'milk', nav: 'Milk & nutrition', kicker: 'Milk Products & Nutrition', title: `Milk Products & Nutrition: a third of sales, tonnes down 2% in FY26; the weak spot finally turned in Q1FY27`,
  blocks: [
    { p: `Milk Products & Nutrition is Everyday dairy whitener, Milkmaid condensed milk, UHT milk, infant formula (Lactogen, NAN) and infant cereal (Cerelac). It is the largest group but the slowest: ${fact('milk')}. Analysts on the Aug-2026 call described negative volumes for four or five years. Reasons the company cites or implies: Everyday's dependence on a few regions (South, East, the North-East and Kerala), scrutiny of added sugar in infant cereal (the CMD says Cerelac was within FSSAI limits, but Nestlé added a zero-added-sucrose range after consumer feedback: "post a little bit of disturbance, CERELAC is back to where it should be"), and milk-solid inflation (skimmed milk powder +${C.inputCosts.smpYoY}% YoY by Jun-2026). In Q1FY27 the group grew at a broad-based double-digit rate, up from single digits, as Everyday returned to growth and toddler milks gained share.` },
    { pair: [
      salesChart('milk', 'Milk & nutrition', `Milk & nutrition: ₹${n0(g('milk').fy26.value)} cr (FY26) to ₹${n0(build.milk[2])} cr (FY29E)`),
      { type: 'hbar', title: 'Its share of sales keeps shrinking', unit: 'Share of sale of products (%)', x: ['FY25', 'FY26', 'FY29E (GAM)'], series: [{ name: 'Share', values: [Math.round(g('milk').fy25.value / C.productGroups.fy25.total[1] * 1000) / 10, g('milk').sharePct, Math.round(shareOf('milk', 2) * 10) / 10], fmt: 'pct' }], labels: 'all', source: 'AR26 note 24; GAM' },
    ] },
    { callout: `**What we assume:** ${gr('milk')}, below the company average. One good quarter after years of shrinking volumes is not a trend; the infant-nutrition business also carries regulatory risk (labelling, sugar, marketing codes). If MPN merely stays at FY26's +1%, group revenue growth would be ~2.7pp lower in FY27E and EPS ~3% lower.` },
  ],
};

module.exports = { foods, confectionery, coffee, milk };
