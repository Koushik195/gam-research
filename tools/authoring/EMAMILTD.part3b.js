// Emami report, part 3b: international business and the competitive-advantage scorecard.
const X = require('./EMAMILTD.ctx');
const { C, D, n0, n1, rup, BL, build, YRS, F, share } = X;
const IN = C.international, MO = D.moat;
const GQ = ['Q2FY26', 'Q3FY26', 'Q4FY26', 'Q1FY27'];

const international = {
  id: 'international', nav: 'International', kicker: 'International', title: 'International: 18% of revenue, four-fifths of it in the Gulf and South Asia; a good business that the Strait of Hormuz switched off for a quarter',
  blocks: [
    { p: `International revenue was ₹${n0(IN.fy26Rev)} cr in FY26 (+${IN.growth.FY26}%, ${IN.sharePct}% of the group): MENA ${IN.mix.MENA}%, SAARC and South-East Asia ${IN.mix['SAARC and SEA']}%, CIS ${IN.mix.CIS}% and Africa and others ${IN.mix['Africa and others']}%. ${rup(IN.notes)}` },
    { pair: [
      { type: 'column', title: 'International growth: +8%, +9%, then −5% and −12% as the Gulf shut', unit: 'International revenue growth YoY, INR (%)', x: GQ, series: [{ name: 'Growth', values: GQ.map(q => IN.growth[q]), fmt: 'pct0' }], labels: 'all', highlight: 'Q1FY27', source: 'Company quarterly updates' },
      { type: 'hbar', title: 'FY26 international sales by region', unit: '% of international revenue', x: Object.keys(IN.mix), series: [{ name: 'Share', values: Object.values(IN.mix), fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 performance update (21-May-2026)' },
    ] },
    { bullets: [
      '**What went wrong:** from 28-Feb-2026 the West Asia conflict closed the Strait of Hormuz. Half of what Emami sells in the Gulf is made in the UAE from imported materials, 30% comes from Europe and 20% from India and Asia; March sales collapsed. Personal care recovered by April (+2%), but pain balms are made only in India and large orders had still not shipped in August 2026.',
      '**What management says:** the international CEO expected double-digit growth from Q2FY27 in May; in August the vice-chairman moved that to "significant growth" from Q3 and Q4, after realigning supply chains and prices.',
      '**Currency:** the rupee weakened to ~₹96.6 per US dollar by July 2026, which helps reported growth once shipments resume and raises the cost of imported inputs at home.',
      '**Margins:** the company does not disclose them; we treat international as earning the core margin.',
    ] },
    { callout: `**How we model it:** +${BL.growth.intl.join('% / +')}% in FY27-29E (₹${n0(build.intl[0])} cr → ₹${n0(build.intl[2])} cr): a weak first half, a recovery on easy bases and a weaker rupee in the second, then growth close to the ~10% five-year average. International falls to ${n1(share('intl', 2))}% of revenue by FY29E because the start-ups grow faster. The risk is concentration: ~41% of it depends on one region that was at war in 2026. A further 10% shortfall in international sales in FY27E would cut group EBITDA by ~${n1(build.intl[0] * 0.10 * BL.margin.core[0] / 100 / F.ebitda[0] * 100)}%.` },
  ],
};

const SCORE = [
  ['Brands in small categories', 'STRONG', 'Navratna (cooling oil), BoroPlus (antiseptic cream), Zandu (balms), Kesh King (Ayurvedic hair-fall oil), Dermicool and Navratna (cool talc): leaders in niches too small for multinationals to attack head-on. Gross margin 66-70%'],
  ['Distribution and rural reach', 'STRONG', '5.4 million outlets, ~500,000 served directly, ~100,000 towns; nearly half the business is rural'],
  ['Advertising scale in its niches', 'MODERATE', '₹739 cr a year (19.6% of revenue), celebrity-led; but ~6 points of it now goes to start-ups, and digital-first rivals reach the same consumer cheaply'],
  ['Pricing power', 'MODERATE', 'Price increases of ~3% taken in early FY27 with more planned; gross margin recovered from 64.7% (FY23) to 69.9% (FY26). But volume fell in three of four FY26 quarters, and talc sells on the weather, not the price'],
  ['Category growth', 'WEAK', 'Mature, seasonal categories: core domestic revenue grew ~4-5% a year over FY21-26; men\'s fairness cream is shrinking; Kesh King lost nine quarters to D2C brands'],
  ['Edge in the new businesses', 'WEAK', 'Male grooming, personalised beauty and fruit drinks are crowded and digital-first; Emami brings capital and distribution, not a cost or brand advantage; aggregate EBITDA is nil'],
  ['Returns on capital', 'STRONG (old business)', `ROE ~28% and operating cash flow ~100% of EBITDA on almost no fixed capital; falling as cash moves into acquisitions (ROE ~${Math.round(F.roe[0])}% in FY27E)`],
];
const moat = {
  id: 'moat', nav: 'Competitive advantage', kicker: 'Moat', title: 'Competitive advantage: a real moat around the old brands; it protects margins, it does not produce growth, and it does not extend to the start-ups',
  blocks: [
    { exhibit: { type: 'table', title: 'Competitive advantage scorecard', head: ['Source', 'Rating', 'Evidence'], wide: [2], rows: SCORE, source: rup(MO.src) } },
    { callout: `**Honest verdict:** Emami has a moat, but a narrow one. ${rup(MO.limits)}. EBITDA grew 1.8% a year over FY21-26. The moat explains the margin and the cash flow; it does not explain a growth multiple, and the market has stopped paying one.` },
  ],
};

module.exports = { international, moat, _y: YRS };
