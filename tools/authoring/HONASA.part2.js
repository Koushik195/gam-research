// Honasa report, part 2: what the company does, history & corporate actions, industry, tailwind test.
const X = require('./HONASA.ctx');
const { C, D, F, A, n0, n1, pc, FY26, FY25, Q1, b, rup, YRS, sa } = X;
const IND = D.industry, BRS = C.brands.items, CH = C.channels, HIST = C.history.items, ACQ = C.acquisitions.items;

const business = {
  id: 'business', nav: 'What the company does', kicker: 'Business', title: `What Honasa does: a "house of brands" in beauty and personal care, ₹${n0(A.sales[b])} cr of FY26 sales, 68% online, all of it made by contract manufacturers; two brands past ₹1,000 cr of run-rate`,
  blocks: [
    { p: `Honasa Consumer designs, markets and sells beauty and personal-care products (face wash, shampoo, sunscreen, serums, moisturisers, baby care, colour cosmetics, hair colour and now perfume) under eight brands. It owns no factories: products are made by contract manufacturers to its formulations (it bought a small R&D lab and plant, Cosmogenesis, in FY25), and it spends a third of its revenue on advertising, most of it on digital media and some 4,000 influencer collaborations a year. Its first brand, **Mamaearth** (2016), sells "toxin-free" products built around natural ingredients (onion, rice, ubtan, rosemary) and is still a little over half of sales. **The Derma Co** (2020) sells science-led "actives" (hyaluronic acid, niacinamide, salicylic acid) and has grown into the second ₹1,000 cr brand. Around them sit Aqualogica (hydration for Gen Z), Dr. Sheth's (bio-actives), BBlunt (salon hair care) and Staze (cosmetics), plus Reginald Men (men's skin care, bought in January 2026) and FIKN (perfume, launched August 2026). FY26 sales: ₹${n0(A.sales[b])} cr reported, ₹${n0(FY26.revenueLfl)} cr like-for-like; ₹${n1(FY26.outsideIndia)} cr (${Math.round(FY26.outsideIndia / FY26.revenue * 100)}%) outside India, mainly the Gulf. "Focus categories" (face wash, sunscreen, serum, shampoo, moisturiser, baby, lipstick) were 80% of sales in FY26 and 85% in Q1FY27.` },
    { exhibit: { type: 'table', title: 'The portfolio', head: ['Brand (since)', 'How', 'What it sells', 'What we know (to 30-Sep-2026)'], wide: [2, 3], rows: BRS.map(x => [`**${x.name}** (${x.year})`, x.how, rup(x.what), rup(x.facts)]), source: 'Investor Day (10-Jun-2026); Q4FY26 and Q1FY27 presentations and calls; AR FY26' } },
    { exhibit: { type: 'table', title: 'Channels: FY26 mix and relative profitability', head: ['Channel', 'Share of FY26 sales', 'Contribution vs own site', 'Note'], wide: [3], rows: [...CH.items.map(c => [c.k, c.share, c.relCm2, rup(c.note)]), { hl: true, cells: ['**Industry salience, 2025**', `**GT ${CH.industry.gt}%, MT ${CH.industry.mt}%, e-com ${CH.industry.ecom}%, QC ${CH.industry.qc}%, own sites ${CH.industry.own}%**`, '', '**Honasa is over-weight online by ~3x**'] }], source: 'Investor Day slide 12 (FY26 channel mix; contribution margin after channel costs relative to own platform; Redseer for industry); AR FY26; Q1FY27 presentation' } },
    { callout: '**So what:** Honasa is a marketing and product company, not a manufacturer. That makes it asset-light (capex ₹7-20 cr a year) and fast (100+ launches a year), but it also means its only defences are brands and execution: anyone with a contract manufacturer and an advertising budget can enter its categories, and many have. The economics improve as the mix moves from its own site (1x contribution) to quick commerce, modern trade and general trade (2.5-3x), which is why the offline build matters so much.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: from a baby-care start-up (2016) to a listed house of brands (2023); one acquisition written off, one distribution reset, one new acquisition that is working',
  blocks: [
    { exhibit: { type: 'table', title: 'Milestones', head: ['When', 'What happened'], wide: [1], rows: HIST.map(h => [h.d.length > 7 ? X.shortDate(h.d) : h.d, rup(h.e)]), source: 'Investor Day; AR FY24, FY26; call transcripts; press (Inc42, Kotak Neo, Business Today) on the dated events' } },
    { exhibit: { type: 'table', title: 'Acquisitions and stakes, and what they did to the numbers', head: ['When', 'What', 'Cost (₹ cr)', 'Outcome'], wide: [3], rows: ACQ.map(a => [a.d.length > 7 ? X.shortDate(a.d) : a.d, a.name, a.cost != null ? n0(a.cost) : 'n.d.', rup(a.outcome)]), source: 'AR FY26 notes 4, 7, 17, 41; Inc42 (FY23 impairment, Oct-2023; Fluence, 26-Aug-2026)' } },
    { callout: `**What the history means for the numbers.** (1) FY21's ₹1,332 cr loss and the FY21-FY23 "borrowings" in Screener are accounting for preference shares before the IPO, not trading losses. (2) FY23's loss was the Momspresso write-off (₹155 cr exceptional): a content platform bought for the wrong reasons. (3) The 2024 reset ("Project Neev") replaced super-stockists with direct distributors in the top-100 cities and took back old stock: Q2FY25 revenue −7%, EBITDA −₹31 cr. (4) Reginald Men added ₹37 cr of revenue in Q4FY26 alone and will add roughly three more quarters (~₹115-125 cr) to FY27 that are not in the base. (5) The Flipkart settlement change lowers reported revenue by ~1.2% a quarter from Q2FY26 without touching profit; from Q2FY27 both years carry it.` },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a ~USD26 bn beauty and personal-care market where digital-first brands have taken share for a decade, and where the incumbents are now buying and copying them',
  blocks: [
    { p: `${rup(IND.market)}. **Channels are shifting:** ${rup(IND.channels)}. ${rup(IND.insurgents)}. **The competition has woken up:** ${rup(IND.competition)}. Fragrance is the newest front: ${rup(IND.fragrance)}.` },
    { pair: [
      { type: 'hbar', title: 'Industry channel salience (2025) vs Honasa (FY26): Honasa sells ~3x more online than the market', unit: '% of sales; Honasa = midpoint of the company\'s bands', x: ['General trade', 'Modern trade', 'E-commerce', 'Quick commerce', 'Own sites'], series: [{ name: 'Industry (Redseer)', values: [CH.industry.gt, CH.industry.mt, CH.industry.ecom, CH.industry.qc, CH.industry.own], fmt: 'pct' }, { name: 'Honasa', values: [17.5, 12.5, 37.5, 10, 22.5], fmt: 'pct' }], labels: 'all', source: 'Investor Day slide 12 (Redseer; company)' },
      { type: 'hbar', title: 'Relative contribution after channel costs: own site 1x, general trade 3x', unit: 'Weighted-average CM2 relative to own platform, FY26 (company)', x: ['Own platform', 'E-commerce', 'Modern trade', 'Quick commerce', 'General trade'], series: [{ name: 'Relative CM2', values: [1, 2, 2.5, 2.5, 3], fmt: 'x' }], labels: 'all', source: 'Investor Day slide 12' },
    ] },
    { callout: '**Our read:** the category is large, under-penetrated (fragrance 3% of BPC vs 11% globally; Mamaearth in ~2 lakh of India\'s outlets) and premiumising, so growth is not the question. The question is who captures it. Low entry barriers online let Honasa in; the same barriers let others in now, and the big incumbents (HUL with Minimalist) can outspend a ₹2,400 cr company offline, where Honasa is still building.' },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: does premiumisation reach Honasa? Yes in actives and quick commerce, partly in Mamaearth, not yet in the brands below ₹200 cr',
  blocks: [
    { exhibit: { type: 'table', title: 'Five tailwinds, scored for Honasa', head: ['Tailwind', 'Evidence it reaches Honasa', 'Score'], wide: [1], rows: [
      ['Premiumisation of skin care (actives, serums, sunscreen)', 'The Derma Co from ₹750 cr+ to ₹1,000 cr ARR in one quarter; three ₹200 cr+ categories inside it; "largest actives brand" per Euromonitor (management)', 'Strong'],
      ['Quick commerce and e-commerce growth', `Quick commerce ~10% of sales and the fastest-growing channel; e-commerce +20% in Q1FY27 with double-digit share in focus categories`, 'Strong'],
      ['Offline modern and general trade', 'GT secondary +40%, MT offtake +40% in Q1FY27; share gains of 360bp in face cleansers and 166bp in shampoo in MT (Jun-26); but only two years into direct distribution', 'Moderate'],
      ['Gen Z as the buying cohort', 'Aqualogica relaunched for Gen Z; Gen Z ~45% of e-commerce BPC buyers (management); Staze small', 'Weak so far'],
      ['New categories (fragrance, nutraceuticals, oral care)', 'FIKN launched Aug-2026; Fluence (nutraceuticals) called off; 25% of Fang Oral Care; FY31 target only ₹250 cr from new categories', 'Option, not earnings'],
    ], source: 'Q4FY26 and Q1FY27 presentations and calls; Investor Day; AR FY26' } },
    { callout: `**Verdict:** the tailwinds reach Honasa where it has a brand with a clear proposition (The Derma Co, Mamaearth's hero products) and in the channels where it is strong (online, quick commerce). They do not automatically reach it offline, where it competes with incumbents on distribution, or in its smaller brands. That is why our FY27-29E revenue growth (${F.salesGrowth.map(g => n1(g)).join('% / ')}%) is close to management's high-teens plan but not above it.` },
  ],
};

module.exports = { business, history, industry, tailwind };
