// AWL report, part 2: what the company does, history and corporate actions, industry (edible-oil duties, staples), tailwind test.
const X = require('./AWL.ctx2');
const { n0, n1, C, D, SA, fy26, fy25, fy22, Q1, SEGF, YRS, segShare, segEbitdaShare, segMargin, F, AS, BUILD, VB } = X;
const segEb26 = fy26.eoEbitda + fy26.foodEbitda + fy26.ieEbitda, P = C.profile;
const sh = (a, t) => Math.round(a / t * 1000) / 10;
const V7 = SA.filter(a => a.fy >= 'FY20');

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: `What AWL does: India's largest branded edible-oil seller (80% of revenue, 72% of segment EBITDA), a ₹${n0(fy26.foodRev)} cr packaged-staples business still earning little, and an oleochemicals and castor arm`,
  blocks: [
    { p: `AWL Agri Business (Adani Wilmar until March 2025) reports three segments. **Edible oils** (₹${n0(fy26.eoRev)} cr in FY26, ${n1(fy26.eoVol)} million tonnes): it imports crude palm, soyabean and sunflower oil, crushes domestic mustard and soya, refines at ten-plus port-based and inland refineries and sells under Fortune (the flagship), Kings, Aadhar and Raag, with Fortune Xpert and Premio at the top end. Volume mix is roughly palm 30%, soya 30-35%, sunflower 20% and mustard and other local oils 15%. It holds ${P.edibleOilShare.split(' (')[0]} and is No.1 in soyabean and mustard oil. **Food & FMCG** (₹${n0(fy26.foodRev)} cr, ${n1(fy26.foodVol)} mt): wheat flour (No.2), rice (Fortune and Kohinoor; No.3 in basmati), pulses, besan (No.1), sugar (Fortune, and Madhur under licence from Jul-2026), soya nuggets, poha, Tops sauces and pickles (GD Foods, 80% owned) and a small soap range; about 80% is sold to households, the rest to institutions. **Industry essentials** (₹${n0(fy26.ieRev)} cr, ${n1(fy26.ieVol)} mt): oleochemicals (fatty acids, glycerine, soap noodles), specialty chemicals (Omkar), castor oil and derivatives (largely exported) and de-oiled cakes. Exports were ₹${n0(P.exportsFy26)} cr (10% of revenue). The network: ${P.plants.split(';')[0]}; ${P.reach.split(' (Jun')[0]}; alternate channels (e-commerce, quick commerce, modern trade) of ₹5,200 cr+, growing above 40%.` },
    { pair: [
      { type: 'hbar', title: 'FY26: edible oils are 80% of revenue and 72% of segment EBITDA; food is 9% and 12%', unit: '% of FY26 revenue and of segment EBITDA (before unallocated costs)', x: ['Edible oils: revenue', 'Edible oils: EBITDA', 'Food & FMCG: revenue', 'Food & FMCG: EBITDA', 'Industry essentials: revenue', 'Industry essentials: EBITDA'], series: [{ name: 'Share', values: [sh(fy26.eoRev, fy26.totRev), sh(fy26.eoEbitda, segEb26), sh(fy26.foodRev, fy26.totRev), sh(fy26.foodEbitda, segEb26), sh(fy26.ieRev, fy26.totRev), sh(fy26.ieEbitda, segEb26)], fmt: 'pct' }], labels: 'all', source: 'AR FY26 consolidated note 43 (operational segment EBITDA)' },
      { type: 'stacked', title: `Volume: 4.3 million tonnes (FY20) to ${fy26.totVol} mt (FY26); food from 0.4 to ${fy26.foodVol} mt`, unit: 'Sales volume (million tonnes)', x: V7.map(a => a.fy), series: [{ name: 'Edible oils', values: V7.map(a => a.eoVol), fmt: 'n1' }, { name: 'Food & FMCG', values: V7.map(a => a.foodVol), fmt: 'n1' }, { name: 'Industry essentials', values: V7.map(a => a.ieVol), fmt: 'n1' }], minLabel: 0.3, source: 'AR FY26 ten-year table; Q4FY26 presentation' },
    ] },
    { exhibit: { type: 'table', title: 'The three segments (FY26 and our FY29E)', head: ['Segment', 'FY26 revenue (₹ cr)', 'FY26 EBITDA', 'FY29E revenue (₹ cr)', 'FY29E EBITDA', 'Share of segment EBITDA FY29E', 'What drives it'], wide: [6], rows: [
      ['Edible oils', n0(fy26.eoRev), `₹${n0(fy26.eoEbitda)} cr (₹${n0(fy26.eoEbitdaPerT)} a tonne)`, n0(SEGF.eo.revenue[2]), `₹${n0(SEGF.eo.adjEbitda[2])} cr (₹${n0(VB.eo.ebitdaPerT[2])} a tonne)`, `${Math.round(segEbitdaShare('eo', 2))}%`, 'Volume +5% a year; oil prices and duties; stock and hedge timing'],
      ['Food & FMCG', n0(fy26.foodRev), `₹${n0(fy26.foodEbitda)} cr (${n1(fy26.foodMarginPct)}%)`, n0(SEGF.food.revenue[2]), `₹${n0(SEGF.food.adjEbitda[2])} cr (${n1(segMargin('food', 2))}%)`, `${Math.round(segEbitdaShare('food', 2))}%`, 'Distribution reach, rice and atta share, Tops and Madhur; margin vs growth trade-off'],
      ['Industry essentials', n0(fy26.ieRev), `₹${n0(fy26.ieEbitda)} cr (₹${n0(fy26.ieEbitdaPerT)} a tonne)`, n0(SEGF.ie.revenue[2]), `₹${n0(SEGF.ie.adjEbitda[2])} cr (₹${n0(VB.ie.ebitdaPerT[2])} a tonne)`, `${Math.round(segEbitdaShare('ie', 2))}%`, 'Oleochemical capacity (Krishnapatnam), castor exports, specialty mix'],
    ], source: 'AR FY26 note 43; GAM estimates' } },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'From an Adani-Wilmar joint venture to a Wilmar subsidiary: the business did not change in 2025, the owner and the name did',
  blocks: [
    { p: 'Adani Wilmar was set up in 1999 as an equal joint venture between the Adani group and Singapore\'s Wilmar International, one of the world\'s largest palm-oil and oilseed groups. It built the Fortune edible-oil brand, added castor (2008) and oleochemicals (2013), grew a packaged-staples business over the last decade (soya nuggets in 2015, poha in 2022) and listed in February 2022. In December 2024 Adani announced it would leave. It sold 13.5% to the public in January 2025, 10.42% to institutions in July 2025, 13% to Wilmar and its last 7% in the market in November 2025, all at about ₹275 a share where disclosed. Wilmar\'s arm, Lence Pte, now owns 56.94% and AWL is a Wilmar subsidiary. The company was renamed AWL Agri Business in March 2025, and the long-serving chief executive, Angshu Mallick, handed over to the finance chief, Shrikant Kanhere, in November 2025. The share count has not changed since the IPO, so per-share history needs no adjustment.' },
    { exhibit: { type: 'table', title: 'Corporate actions and what they did to the numbers', head: ['Date', 'Event', 'Impact on the numbers'], wide: [1, 2], rows: [
      ['Feb-2022', 'IPO: ₹3,600 cr of new shares at ₹230; listed 8-Feb-2022', 'Shares 114.3 cr → 129.97 cr; net worth ₹3,299 cr → ₹7,606 cr; money used for capex, debt and acquisitions (fully used by FY26)'],
      ['May-2022', 'Kohinoor basmati brand acquired', 'Basmati rank No.3; Kohinoor ~50,000 tonnes in FY26 (+20%)'],
      ['FY24', 'Edible-oil prices fall; hedge misalignment in H1', 'Operational EBITDA ₹1,661 cr → ₹1,135 cr; net profit ₹582 cr → ₹148 cr; EPS ₹1.14'],
      ['Aug-2024', '67% of Omkar Chemical Industries (surfactants)', 'Specialty chemicals now 7-8% of industry essentials'],
      ['Sep-2024', 'Import duty on crude oils raised to 27.5%', 'Stock gains: Q3FY25 EBITDA ₹792 cr; FY25 net profit ₹1,226 cr'],
      ['Dec-2024 → Nov-2025', 'Adani exits in four steps (13.5% offer for sale, 10.42% block, 13% to Wilmar, 7% in the market); renamed AWL Agri Business (17-Mar-2025)', 'No new shares; promoters 87.88% → 56.94%; free float 12% → 43%; Wilmar subsidiary from 19-Nov-2025'],
      ['Apr-2025', '80% of GD Foods (Tops) for ₹383.62 cr plus contingent ₹36.42 cr', 'Goodwill +₹267 cr, brand ₹229 cr; revenue +₹470 cr in FY26; minorities appear (₹2.8 cr)'],
      ['FY26', 'First dividend: ₹1 a share', '12% payout; exceptional cost ₹25.83 cr for the new labour codes'],
      ['Jul-2026', 'Madhur sugar brand licensed from Shree Renuka Sugars (Wilmar group) at 0.5% royalty', '~₹700-800 cr of annual revenue at the food segment\'s margin'],
    ], source: 'AR FY26 (directors\' report, notes 16, 37, 47); Q1FY27 call; Business Standard (17/18-Jul-2025, 19-Nov-2025); Screener.in' } },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Edible oils: 70% imported and priced by the world market and the customs tariff; three duty changes in two years moved AWL\'s profit more than anything it did',
  blocks: [
    { p: `${D.industry.edibleOil} ${D.industry.dutyCycle}` },
    { exhibit: { type: 'table', title: 'Import duty on edible oils: the policy cycle', head: ['Effective', 'Change', 'Effect on AWL'], wide: [1, 2], rows: [
      ['14-Sep-2024', 'Crude palm/soy/sunflower basic duty 0% → 20% (effective 5.5% → 27.5%); refined 12.5% → 32.5% (effective 35.75%)', `Oil in stock and in transit re-valued upward: Q3FY25 operational EBITDA ₹792 cr (₹615 cr the quarter before); FY25 edible-oil EBITDA ₹${n0(fy25.eoEbitdaPerT)} a tonne, the highest on record`],
      ['31-May-2025', 'Crude oils 20% → 10% (effective ~16.5%); refined unchanged', `Wider crude-refined gap protects refiners, but Q1FY26 was weak (reported EBITDA ₹366 cr, operational ₹519 cr after a ₹153 cr hedge gain); FY26 edible-oil EBITDA ₹${n0(fy26.eoEbitdaPerT)} a tonne`],
      ['24-Sep-2026', 'Crude palm/soy 10% → 5% (effective ~11%); crude sunflower nil; refined palm/soy 27.5%, refined sunflower 22.5%', 'Lower landed cost and selling prices from Q3FY27; a stock effect on 30-35 days of inventory unless hedged; we model lower revenue per tonne in H2 and ₹4,200 a tonne for the rest of FY27E'],
    ], source: C.duty.map(d => d.src).join('; ') + '; company results presentations' } },
    { p: `${D.industry.staples} ${D.industry.industryEssentials}` },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the sector tailwind reach AWL? Branded staples and quick commerce do, slowly and at low margin; duty policy has turned from tailwind to headwind',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwind test', head: ['Tailwind', 'Reaches AWL?', 'Evidence'], wide: [2], rows: [
      ['Loose to branded staples (₹7.4 lakh cr market, ~15% branded)', 'Yes, slowly', `Food revenue ₹1,906 cr (FY21) to ₹${n0(fy26.foodRev)} cr (FY26), but only +3% in FY26; atta share 5.3-5.4%, basmati ~9% (+330bp); EBITDA margin ${n1(fy26.foodMarginPct)}%`],
      ['Consolidation in branded edible oil', 'Partly', 'Share 18.1%, +60bp in Q4FY26; regional brands still hold about half; volume +6% in FY26 and +2% in Q1FY27'],
      ['E-commerce and quick commerce', 'Yes', 'Alternate channels ₹5,200 cr+ in FY26 (+47%); ~15% of oil and ~25% of food volume; quick commerce +56% in Q1FY27; management says the channel is more profitable'],
      ['Premium and health oils', 'Small so far', 'Fortune Xpert and Premio (olive, cold-pressed mustard) launched in four metros; not yet visible in the per-tonne margin'],
      ['Import-duty protection', 'No longer', 'The Sep-2024 hike made FY25; the May-2025 and 24-Sep-2026 cuts take it back'],
      ['Self-reliance in oilseeds (oil palm mission)', 'No', 'AWL has no plantations and no plan for them (Q4FY26 call); it buys mustard from farmers and imports ~70%'],
      ['Wilmar ownership', 'Already in the numbers', 'Wilmar supplied about a third of imports before it took control; management expects more use of its R&D, not a step change'],
    ], source: 'AR FY26; Q4FY26 and Q1FY27 calls and presentations; Investor Day (21-May-2026); GAM' } },
    { callout: `**Verdict:** the structural tailwind (branded staples, modern channels) is real, but it reaches the smallest and least profitable part of AWL. Food & FMCG rises from ${n1(sh(fy26.foodRev, fy26.totRev))}% of revenue in FY26 to ${n1(segShare('food', 2))}% in FY29E in our model, and from ${Math.round(sh(fy26.foodEbitda, segEb26))}% to ${Math.round(segEbitdaShare('food', 2))}% of segment EBITDA. The other four-fifths is an oil trade whose margin is set by prices, duties and hedges.` },
  ],
};

module.exports = { business, history, industry, tailwind };
