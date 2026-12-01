// Patanjali Foods report, part 2: what the company does, history and corporate actions, industry (edible-oil duties and the
// oil palm mission), and the tailwind test.
const X = require('./PATANJALI.ctx2');
const { n0, n1, C, D, fy26, fy25, fy22, BL, Q1, SEGF, YRS, segShare, segEbitdaShare, F } = X;
const segEb26 = fy26.eoEbitda + fy26.fmcgEbitda + fy26.windEbitda;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What Patanjali Foods does: one of India\'s largest edible-oil sellers, with a fast-growing FMCG arm bought from its promoter; oils are 72% of revenue but only 38% of segment EBITDA',
  blocks: [
    { p: `Patanjali Foods (formerly Ruchi Soya) has three reported segments. **Edible oils** (₹${n0(fy26.eoRev)} cr in FY26 before inter-segment sales): refined palm, soybean, sunflower and mustard oils and vanaspati under Ruchi Gold, Mahakosh, Sunrich, Nutrela and Patanjali; seed crushing; oleochemicals; and an oil palm plantation business (₹${n0(BL.plantationRev)} cr incl. internal transfers, ${n0(BL.plantationAreaHa)} hectares planted). Branded oils are ~${BL.eoBrandedPct}% of segment sales. **FMCG** (₹${n0(fy26.fmcgRev)} cr): food (₹${n0(BL.food)} cr: staples such as atta, rice, pulses and besan ₹${n0(BL.staples)} cr, ghee ₹${n0(BL.ghee)} cr, honey, dry fruits, spices, juices), biscuits (₹${n0(BL.biscuits)} cr; Doodh biscuits ~₹1,300 cr), Nutrela textured soya (₹${BL.tsp} cr), nutraceuticals (₹${BL.nutra} cr) and home & personal care (₹${n0(BL.hpc)} cr: Dant Kanti toothpaste, Kesh Kanti, soaps, dishwash). **Wind power** (₹34 cr) is captive. Products reach over 2 million outlets directly; modern trade, e-commerce and quick commerce are ~15% of sales.` },
    { pair: [
      { type: 'hbar', title: 'FY26: oils are most of the revenue, FMCG most of the profit', unit: '% of FY26 segment revenue (gross) and of segment EBITDA', x: ['Edible oils: revenue', 'Edible oils: EBITDA', 'FMCG: revenue', 'FMCG: EBITDA'], series: [{ name: 'Share', values: [Math.round(fy26.eoRev / (fy26.eoRev + fy26.fmcgRev + fy26.windRev) * 1000) / 10, Math.round(fy26.eoEbitda / segEb26 * 1000) / 10, Math.round(fy26.fmcgRev / (fy26.eoRev + fy26.fmcgRev + fy26.windRev) * 1000) / 10, Math.round(fy26.fmcgEbitda / segEb26 * 1000) / 10], fmt: 'pct' }], labels: 'all', source: 'AR FY26 consolidated note 34' },
      { type: 'hbar', title: `FMCG by line, FY26: food ₹${n0(BL.food)} cr, HPC ₹${n0(BL.hpc)} cr, biscuits ₹${n0(BL.biscuits)} cr`, unit: '₹ crore, FY26', x: ['Food (staples, ghee, others)', 'Home & personal care', 'Biscuits', 'Nutrela textured soya', 'Nutraceuticals'], series: [{ name: 'Revenue', values: [BL.food, BL.hpc, BL.biscuits, BL.tsp, BL.nutra].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A' },
    ] },
    { exhibit: { type: 'table', title: 'The three segments (FY26 and our FY29E)', head: ['Segment', 'FY26 revenue (₹ cr)', 'EBITDA margin FY26', 'FY29E revenue (₹ cr)', 'EBITDA margin FY29E', 'Share of segment EBITDA FY29E', 'What drives it'], wide: [6], rows: [
      ['Edible oils (incl. plantation)', n0(fy26.eoRev), `${fy26.eoEbitdaPct}%`, n0(SEGF.eo.revenue[2]), `${n1(X.segMargin('eo', 2))}%`, `${Math.round(segEbitdaShare('eo', 2))}%`, 'Global veg-oil prices, import duties, inventory timing, volumes +3-5%'],
      ['FMCG (foods, biscuits, TSP, HPC)', n0(fy26.fmcgRev), `${fy26.fmcgEbitdaPct}%`, n0(SEGF.fmcg.revenue[2]), `${n1(X.segMargin('fmcg', 2))}%`, `${Math.round(segEbitdaShare('fmcg', 2))}%`, 'HPC and biscuit growth, staples pricing, Patanjali brand health'],
      ['Wind power', n0(fy26.windRev), `${Math.round(fy26.windEbitda / fy26.windRev * 100)}%`, n0(SEGF.wind.revenue[2]), '40%', '~1%', 'Captive; mills damaged by theft in FY26'],
    ], source: 'AR FY26 note 34; GAM estimates' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From bankrupt soya crusher to Patanjali\'s listed food arm in seven years: every step changed the numbers',
  blocks: [
    { p: 'Ruchi Soya, founded in 1986 by Dinesh Shahra to make soybean oil (it set up India\'s first soya seed processing facility), grew into a large edible-oil importer and refiner before losses pushed it into insolvency in Dec-2017. A consortium led by Patanjali Ayurved won it; the resolution plan took effect on 6-Sep-2019, creditors\' claims were extinguished and old shareholders were left with ~1%. The Patanjali group has since used the listed company as the home for its food and consumer businesses, buying them in from Patanjali Ayurved, and as a way to raise public money (the 2022 FPO). The share count and the business have both changed, so long-run comparisons need care: we put every price and EPS on the post-bonus basis and show FY26 earnings before one-offs.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['Date', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Dec-2017 → Sep-2019', 'Insolvency; Patanjali consortium resolution plan effective 6-Sep-2019; Patanjali board from 18-Dec-2019', 'FY20 profit ₹7,672 cr includes a ₹7,443 cr debt write-back; FY20 EPS before it ₹2.6'],
      ['Jan-2020', 'Relisted with ~1% free float (29.58 cr shares)', 'Prices in 2020-21 reflect a tiny float; before our Apr-2021 window'],
      ['May-2021', 'Biscuits business bought from Patanjali Natural Biscuits (₹60 cr)', 'FMCG segment starts to grow: ₹1,683 cr in FY22'],
      ['Apr-2022', 'FPO: 6.62 cr shares at ₹650 (₹4,300 cr); float to 19%', 'Shares +22%; debt from the takeover repaid (borrowings ₹3,696 cr → ₹1,454 cr)'],
      ['Jun/Jul-2022', 'Renamed Patanjali Foods; foods retail business bought from Patanjali Ayurved (₹690 cr, from 1-Jul-2022)', 'FMCG revenue ₹1,683 cr (FY22) → ₹6,218 cr (FY23)'],
      ['Jul-2023', 'Promoter OFS of 7% (minimum public shareholding)', 'Promoters 80.8% → 73.8%; no new shares'],
      ['Nov-2024', 'Home & personal care bought from Patanjali Ayurved (₹1,100 cr)', '+₹1,149 cr revenue in five months of FY25, ₹2,661 cr in FY26'],
      ['Sep-2025', '2:1 bonus issue', 'Shares ×3 (108.8 cr); Screener divides earlier prices and EPS by 3, so the series stay comparable'],
      ['FY26', '₹788 cr tax credit for earlier years; ₹199 cr exceptional costs; ₹600 cr advance for the YEIDA plant', 'Reported EPS ₹16.68 vs ₹10.68 before one-offs; net debt up to ₹1,853 cr'],
    ], source: 'AR FY23, FY25, FY26; Screener.in; GAM' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Edible oils: an import-dependent, duty-driven commodity; three duty changes in two years moved Patanjali\'s profit more than anything it did',
  blocks: [
    { p: `${D.industry.edibleOil} ${D.industry.dutyCycle}` },
    { exhibit: { type: 'table', title: 'Import duty on edible oils: the policy cycle', head: ['Effective', 'Change', 'Effect on Patanjali'], wide: [1, 2], rows: [
      ['14-Sep-2024', 'Crude palm/soy/sunflower basic duty 0% → 20% (effective 5.5% → 27.5%); refined 12.5% → 32.5% (effective 35.75%)', 'Stocks re-valued upward: edible-oil EBITDA margin 4.6% in FY25 (0.5% in FY24); higher palm prices helped the plantation business'],
      ['31-May-2025', 'Crude oils 20% → 10% (effective ~16.5%); refined unchanged', 'Wider crude-refined gap favours domestic refiners; FY26 margin 2.6%'],
      ['24-Sep-2026', 'Crude palm/soy 10% → 5% (effective ~11%); crude sunflower nil; refined palm/soy 27.5%, refined sunflower 22.5%', 'Lower landed costs and selling prices from Q3FY27; inventory losses likely; lower fresh-fruit-bunch prices for plantations'],
    ], source: C.duty.map(d => d.src).join('; ') } },
    { p: `${D.industry.oilPalm} ${D.industry.fmcg}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach Patanjali? The oil palm push does; consumption growth reaches HPC and biscuits; duty policy is now a headwind',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches Patanjali?', 'Evidence'], wide: [2], rows: [
      ['Self-reliance in edible oils (oil palm mission)', 'Yes, slowly', `${n0(BL.allocatedHa / 1000)}k hectares allocated, ${n0(Q1.plantationAreaHa)} planted at Jun-26 (+${n0(BL.areaAddedHa)} ha in FY26); plantation revenue +${Q1.plantationGrowthPct}% in Q1FY27; only ~${Q1.primeYieldPct}% of area in prime yield`],
      ['Rising branded share in edible oils', 'Partly', `Branded ~${BL.eoBrandedPct}% of segment sales; but margins still 2-4% and set by duties and prices`],
      ['Consumption recovery in FMCG', 'Yes in HPC and biscuits', `HPC ₹${Q1.hpcRev} cr in Q1FY27 at ~19% margin; biscuits +${Q1.biscuitsGrowthPct}% at ${Q1.biscuitsEbitdaPct}%`],
      ['Food inflation', 'Two-edged', `Lifts revenue (foods price +${Q1.foodsPricePct}%, volume +${Q1.foodsVolumePct}% in Q1FY27) but staples lost ₹${-Q1.staplesEbitda} cr`],
      ['Import-duty protection', 'No longer', 'Duty cut on 24-Sep-2026 reverses part of the Sep-2024 hike that made FY25'],
      ['Modern trade / quick commerce', 'Yes', `~${C.profile.mtEcomSharePct}% of sales, growing ~25% a year; target 20% in 18 months`],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls; GAM' } },
    { callout: `**Verdict:** the structural tailwinds (domestic oil palm, premium HPC, packaged foods) are real but small next to a ₹${n0(fy26.eoRev)} cr edible-oil trade whose margin is set by policy and prices. FMCG's share of revenue rises only from ${n1(fy26.fmcgRev / (fy26.eoRev + fy26.fmcgRev + fy26.windRev) * 100)}% in FY26 to ${n1(segShare('fmcg', 2))}% in FY29E in our model.` },
  ],
};

module.exports = { business, history, industry, tailwind };
