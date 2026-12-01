// Patanjali Foods report, part 3: segment chapters (edible oils incl. oil palm plantations; FMCG foods, biscuits and Nutrela;
// home & personal care). Forecast figures come from the model and the fmcgBuild in assumptions.json.
const X = require('./PATANJALI.ctx2');
const { n0, n1, SA, SQ, SEGF, YRS, BL, Q1, FB, FBR, FBE, fbRev, fbEbitda, AS, F, fy26, C } = X;
const segQ = SQ.map(q => ({ q: q.q, eoM: Math.round(q.eoRes / q.eoRev * 1000) / 10, fmM: Math.round(q.fmcgRes / q.fmcgRev * 1000) / 10, eoRev: Math.round(q.eoRev), fmRev: Math.round(q.fmcgRev) }));
const eoAs = AS.segments.find(s => s.key === 'eo'), fmAs = AS.segments.find(s => s.key === 'fmcg');
const L = key => FB.find(l => l.key === key);

const edibleOils = {
  id: 'edible-oils', nav: 'Edible oils & plantations', kicker: 'Segment: edible oils', title: `Edible oils: ₹${n0(fy26.eoRev)} cr of revenue at a 2-4% margin; the oil palm plantations are the only part with a structural edge`,
  blocks: [
    { p: `The edible-oil segment imports crude palm, soybean and sunflower oil, crushes domestic seeds (soybean, mustard), refines and packs them, and sells mostly branded oil (~${BL.eoBrandedPct}% of sales) through distributors, modern trade and institutions; FY26 mix was palm ${BL.eoMixPct.palm}%, soya ${BL.eoMixPct.soya}%, vanaspati ${BL.eoMixPct.vanaspati}% and mustard ${BL.eoMixPct.mustard}% of revenue. Revenue rose 18.4% in FY26 and 27% in Q1FY27, almost all from price. Volumes grow with the market (guidance +3-5%). The margin is the problem and the opportunity: segment EBITDA was 5.9% in FY22, 0.9% in FY23, 0.5% in FY24, 4.6% in FY25, 2.6% in FY26 and 5.2% in Q1FY27. The swings come from inventory: the company buys oil weeks or months ahead ("long positions"), so rising prices or a duty hike add profit and falling prices or a duty cut take it away. Management targets 2-4% (a little below 4% for FY27).` },
    { pair: [
      { type: 'column', title: `Edible-oil revenue: ₹22,883 cr (FY22) to ₹${n0(fy26.eoRev)} cr (FY26); ₹{{F.seg.eo.revenue.2|num}} cr in FY29E`, unit: 'Segment revenue, gross of inter-segment sales (₹ crore); FY27-29E = GAM', x: [...SA.map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.map(a => Math.round(a.eoRev)), ...SEGF.eo.revenue.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY23, FY25, FY26 segment notes; GAM' },
      { type: 'line', title: 'Quarterly segment result margin: edible oils 1.2% to 4.8%, FMCG 5.9% to 11.8%', unit: 'Segment result (after depreciation) as % of segment revenue', x: segQ.map(s => s.q), series: [{ name: 'Edible oils', values: segQ.map(s => s.eoM), fmt: 'pct' }, { name: 'FMCG', values: segQ.map(s => s.fmM), fmt: 'pct' }], labels: 'all', source: 'Quarterly results filings (segment information), restated where re-reported' },
    ] },
    { h: 'Oil palm plantations: slow, but the one durable advantage' },
    { p: `Under the National Mission on Edible Oils - Oil Palm, state governments allocate areas to processors, who supply saplings and buy farmers' fresh fruit bunches (FFB) at a government-linked price. Patanjali has ${(BL.allocatedHa / 100000).toFixed(2)} lakh hectares allocated across 12 states (the largest in the industry, the company says); ${n0(BL.plantationAreaHa)} ha were planted at Mar-26 (+${n0(BL.areaAddedHa)} ha in the year) and ${n0(Q1.plantationAreaHa)} ha at Jun-26. In FY26 it processed ${n0(BL.ffbMt)} tonnes of FFB into ${n0(BL.cpoMt)} tonnes of crude palm oil (oil extraction rate ${BL.oerPct}%), with plantation revenue of ₹${n0(BL.plantationRev)} cr including transfers to its own refineries; Q1FY27 plantation revenue was ₹${Q1.plantationRev} cr (+${Q1.plantationGrowthPct}%). Oil palm yields little in its early years and peaks between years 7 and 25 (company); only ~${Q1.primeYieldPct}% of the planted area is in that phase, so volumes should compound for years. The catch: FFB prices track domestic crude palm oil prices, so the duty cut also cuts plantation revenue.` },
    { exhibit: { type: 'tiles', title: 'Oil palm in five numbers', tiles: [
      { k: 'Area allocated', v: `${(BL.allocatedHa / 100000).toFixed(2)} lakh ha`, d: '12 states' },
      { k: 'Area planted', v: `${n0(Q1.plantationAreaHa)} ha`, d: `Jun-26; ${n0(BL.plantationAreaHa)} at Mar-26` },
      { k: 'In prime yield', v: `~${Q1.primeYieldPct}%`, d: 'trees aged 7-25 years' },
      { k: 'Crude palm oil made', v: `${n0(BL.cpoMt)} t`, d: `FY26; OER ${BL.oerPct}%` },
      { k: 'Plantation revenue', v: `₹${n0(BL.plantationRev)} cr`, d: 'FY26, incl. internal transfers' },
    ], source: 'AR FY26 MD&A; Q1FY27 call' } },
    { callout: `**Our forecast:** revenue +${eoAs.growth[0]}% / +${eoAs.growth[1]}% / +${eoAs.growth[2]}% and EBITDA margin ${eoAs.marginPct[0]}% / ${eoAs.marginPct[1]}% / ${eoAs.marginPct[2]}%. FY27E keeps Q1's price gains and 5.2% margin but assumes a weaker H2 after the 24-Sep duty cut (~4% lower prices and an inventory hit in Q3). After that we sit in the middle of the 2-4% band plus ~0.3pp from maturing plantations. If FY28E margin were 4.5% instead of 3.3%, EPS would be ~₹${n1(X.F.eps[1] + SEGF.eo.revenue[1] * 0.012 * (1 - AS.taxRate[1] / 100) / X.SHARES)} rather than ₹${n1(F.eps[1])}.` },
  ],
};

const foods = {
  id: 'foods', nav: 'Foods, biscuits, Nutrela', kicker: 'Segment: FMCG (foods)', title: `Foods: biscuits and Nutrela earn 14-18%; the ₹${n0(BL.food)} cr food portfolio, mostly staples and ghee, has gone from ₹937 cr of EBITDA (FY24) to ₹459 cr (FY26), and staples lost money in Q1FY27`,
  blocks: [
    { p: `The food portfolio bought in 2022 (staples ₹${n0(BL.staples)} cr, ghee ₹${n0(BL.ghee)} cr, honey, dry fruits, kesar, spices, juices and herbal products) peaked at ₹7,296 cr of revenue and ₹937 cr of EBITDA in FY24. Since then revenue has fallen to ₹${n0(BL.food)} cr and EBITDA to ₹459 cr (FY26), and in Q1FY27 staples lost ₹${-Q1.staplesEbitda} cr (a write-down of pulses with quality issues, input inflation, discounts to stay competitive) while ethnic foods made ₹${Q1.ethnicEbitda} cr. Ghee sold ₹${Q1.gheeRev} cr in Q1, soft after weak summer demand and export disruption in the Middle East. Staples are low-margin by nature (atta, rice and pulses are commodities); management calls them a way to "complete our presence in the kitchen". The better businesses are biscuits (₹${n0(BL.biscuits)} cr in FY26, +16%; Q1FY27 ₹${Q1.biscuitsRev} cr, +${Q1.biscuitsGrowthPct}%, ${Q1.biscuitsEbitdaPct}% margin vs ${Q1.biscuitsEbitdaPctLy}% a year earlier, led by ₹5/₹10 Doodh biscuits) and Nutrela textured soya (₹${BL.tsp} cr; ~40% share; 18%+ margin).` },
    { pair: [
      { type: 'column', title: 'Food portfolio: revenue and EBITDA fell after FY24', unit: '₹ crore (company category charts)', x: ['FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Revenue', values: [3791, 7296, 6208, Math.round(BL.food)], fmt: 'num' }, { name: 'EBITDA', values: [346, 937, 808, 459], fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A (Food category performance)' },
      { type: 'column', title: `Biscuits: ₹906 cr (FY22) to ₹${n0(BL.biscuits)} cr (FY26), EBITDA ₹56 cr to ₹230 cr`, unit: '₹ crore', x: SA.map(a => a.fy), series: [{ name: 'Revenue', values: SA.map(a => Math.round(a.biscuitsRev)), fmt: 'num' }, { name: 'EBITDA', values: SA.map(a => a.biscuitsEbitda), fmt: 'num' }], labels: 'all', source: 'AR FY26 MD&A (Biscuits & Confectionery category performance)' },
    ] },
    { exhibit: { type: 'table', title: 'Our FMCG line build (₹ crore; margins are GAM estimates)', head: ['Line', 'FY26', 'Growth FY27-29E', 'FY29E', 'EBITDA margin FY27-29E', 'Why'], wide: [5], rows: [
      ...FB.map(l => [l.name, n0(l.base), l.growth.map(g => `${g}%`).join(' / '), n0(FBR[l.key][2]), l.margin.map(m => `${m}%`).join(' / '), l._why]),
      { hl: true, cells: ['**FMCG segment**', `**${n0(fy26.fmcgRev)}**`, `**${fmAs.growth.map(g => `${n1(g)}%`).join(' / ')}**`, `**${n0(fbRev[2])}**`, `**${fmAs.marginPct.map(m => `${n1(m)}%`).join(' / ')}**`, `FY26 margin ${fy26.fmcgEbitdaPct}%; EBITDA ₹${n0(fbEbitda[0])} / ${n0(fbEbitda[1])} / ${n0(fbEbitda[2])} cr`] },
    ], source: 'AR FY26 MD&A; Q4FY26 and Q1FY27 calls; GAM (checked against the model in PATANJALI.ctx.js)' } },
  ],
};

const hpc = {
  id: 'hpc', nav: 'Home & personal care', kicker: 'Segment: FMCG (HPC)', title: `Home & personal care: the best business in the group (₹${n0(BL.hpc)} cr, ~19% margin in Q1FY27), bought from the promoter in Nov-2024`,
  blocks: [
    { p: `HPC came over from Patanjali Ayurved on 1-Nov-2024 for ₹1,100 cr: dental care (Dant Kanti), skin care, hair care (Kesh Kanti) and home care (dishwash, detergents), with plants and ~₹435 cr of inventory. FY26, its first full year, brought ₹${n0(BL.hpc)} cr of revenue; Q1FY27 ₹${Q1.hpcRev} cr (dental ₹${Q1.dentalRev} cr, skin ₹${Q1.skinRev} cr, home ₹${Q1.homeCareRev} cr, hair and other ₹${Q1.hairOtherRev} cr) and EBITDA of ₹${Q1.hpcEbitda} cr (~${Math.round(Q1.hpcEbitda / Q1.hpcRev * 100)}%). Management guides ~15% growth and an 18%+ margin, ~200bp better than under the parent, and says skin care is the fastest-growing line (+58% YoY in Q4FY26). The brand stays with Patanjali Ayurved: the company pays a licence fee (3% of gross sales of licensed products, minimum ₹83 cr a year, per the Jul-2024 disclosure as reported) and royalties of ₹123 cr in FY26 in total. The products compete with HUL, Colgate and Dabur in categories led by much larger rivals; growth rests on new variants, smaller packs and the south, where Ruchi Soya's distribution helps.` },
    { pair: [
      { type: 'hbar', title: `HPC in Q1FY27: dental ₹${Q1.dentalRev} cr of ₹${Q1.hpcRev} cr`, unit: '₹ crore, Q1FY27', x: ['Dental care', 'Skin care', 'Home care', 'Hair care and other'], series: [{ name: 'Revenue', values: [Q1.dentalRev, Q1.skinRev, Q1.homeCareRev, Q1.hairOtherRev], fmt: 'num' }], labels: 'all', source: 'Q1FY27 call' },
      { type: 'column', title: `HPC revenue: ₹${n0(BL.hpc)} cr in FY26 to ₹${n0(FBR.hpc[2])} cr in FY29E`, unit: '₹ crore; FY25 = five months; FY27-29E = GAM', x: ['FY25', 'FY26', ...YRS], series: [{ name: 'Revenue', values: [1149, Math.round(BL.hpc), ...FBR.hpc.map(Math.round)], fmt: 'num' }], labels: 'all', source: 'AR FY25 segment note; AR FY26 MD&A; GAM' },
    ] },
    { callout: `**Our view:** HPC alone would be worth more than many listed mid-cap FMCG companies: ~₹${n0(FBE.hpc[1])} cr of FY28E EBITDA in our build. But Patanjali Foods does not own the brand, pays for it, and depends on a promoter group whose regulatory scrutiny (a risk Jefferies flags) can hit demand for the brand. We model growth of ${L('hpc').growth.join('% / ')}% and margins of ${L('hpc').margin.join('% / ')}%: guidance, not more.` },
  ],
};

module.exports = { edibleOils, foods, hpc };
