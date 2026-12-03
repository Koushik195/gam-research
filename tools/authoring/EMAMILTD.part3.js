// Emami report, part 3: the core brands (seasonality, volume vs price, channels) and the strategic investments (start-ups).
const X = require('./EMAMILTD.ctx');
const { C, SQ, QL, n0, n1, rup, BL, build, YRS, FY26, Q1, share, F } = X;
const CH = C.channels, AQ = C.acquisitions, GD = C.guidance;
const Q8 = SQ.slice(0, 8), g = v => (v == null ? '–' : `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v)}%`);
const brow = (label, k) => [label, ...Q8.map(q => g(q[k]))];

const core = {
  id: 'core', nav: 'Core brands & seasonality', kicker: 'Core brands', title: 'The core brands: leaders in small categories, but half the sales follow the weather and FY26 showed what a bad season costs',
  blocks: [
    { p: `About half of Emami's domestic sales are seasonal: summer products are ~30% (Navratna cooling oils and talc, Dermicool prickly-heat powder) and winter products ~18% (BoroPlus antiseptic cream and lotions, Zandu balms, Chyavanprash); the rest (Kesh King, 7 Oils in One, male grooming, most of healthcare) sells all year. FY25 was a hot summer: the talc and prickly-heat range grew 54% to ~₹400 cr. FY26 was the reverse: an early monsoon and unseasonal rain cut the same range to ~₹300 cr (−76% in the September quarter alone), the Navratna and Dermicool range fell 15% for the year and the domestic business fell 1%. Excluding the summer range, domestic sales grew 8%. The winter range had a good Q3FY26 (BoroPlus +16%) and a poor Q4 (−8%).` },
    { pair: [
      { type: 'column', title: 'Navratna (summer) and BoroPlus (winter): growth swings by 30-50 points with the season', unit: 'Revenue growth YoY (%)', x: Q8.map(q => q.q), series: [{ name: 'Navratna range', values: Q8.map(q => q.navratnaPct), fmt: 'pct0' }, { name: 'BoroPlus range', values: Q8.map(q => q.boroplusPct), fmt: 'pct0' }], labels: 'all', source: 'PL (company data, 4-Aug-2026); company updates. FY26 Navratna figures include Dermicool' },
      { type: 'hbar', title: 'Domestic portfolio by season (FY25)', unit: '% of domestic sales', x: ['Non-seasonal', 'Summer (incl. Navratna oils)', 'Winter'], series: [{ name: 'Share', values: [52, 30, 18], fmt: 'pct0' }], labels: 'all', source: 'Company overview deck (Feb-2026)' },
    ] },
    { exhibit: { type: 'table', title: 'Brand growth by quarter (YoY)', head: ['Brand', ...Q8.map(q => q.q)], rows: [
      brow('Navratna (and Dermicool) range', 'navratnaPct'), brow('BoroPlus range', 'boroplusPct'), brow('Pain management (Zandu Balm, Mentho Plus)', 'painPct'), brow('Healthcare (Zandu OTC, medico)', 'healthcarePct'),
      brow('Kesh King', 'keshKingPct'), brow('Male grooming (Smart And Handsome)', 'malePct'), brow('7 Oils in One', 'oils7Pct'),
      { hl: true, cells: ['**Domestic volume**', ...Q8.map(q => `**${g(q.domVolPct)}**`)] },
    ], source: 'PL and Motilal Oswal (company data, 4-Aug-2026); Q4FY26 performance update. From Q1FY27 the company reports four categories instead: hair and scalp care +11%, skin care +3%, healthcare +2%' } },
    { h: 'Volume, price and where the growth is' },
    { bullets: [
      '**Volume vs price:** domestic sales and volume moved together in FY26 (Q2: −15% / −16%; Q3: +11% / +9%; Q4: −3% / −7%), so price and mix added only 1-4 points, less after the GST cut was passed on. In Q1FY27 like-for-like domestic sales grew 12% on 8% volume: ~4 points of price and mix, with ~3% of price increases taken by May-2026 and more planned to cover crude-linked costs.',
      '**Kesh King:** nine quarters of decline (D2C hair-fall brands, a dated formulation) ended after the brand was relaunched as Kesh King Gold in Q2FY26 with BCG\'s help: +10% in Q3FY26, +14% in Q4, mid single digit in Q1FY27; management expects double digits for FY27.',
      '**Smart And Handsome:** the men\'s fairness cream it was built on is shrinking; the brand was renamed from Fair And Handsome in FY25 and extended into sunscreen, deodorants, body wash and beard care. Sales fell 5% in FY26.',
      '**Healthcare:** Zandu OTC (Pancharishta, Nityam) grew in the high teens in Q1FY27; pain balms depend on the monsoon and winter. Zanducare, the online Ayurveda store, has had ~₹120 cr of cumulative sales since FY21.',
      `**Rural and channels:** nearly half the business is rural. ${rup(CH.fy26)}`,
    ] },
    { callout: `**How we model it:** core domestic revenue (₹${n0(BL.base.coreDom)} cr in FY26) grows +${BL.growth.coreDom.join('% / +')}% in FY27-29E. FY27E has easy bases in Q2 and Q4 and a talc recovery worth up to ₹100 cr; after that we assume ~3-4% volume and ~3% price and mix, a little faster than the ~4-5% a year the core managed over FY21-26. One normal summer does not make the business less seasonal: each ₹100 cr of summer sales lost costs ~₹${n0(100 * 0.45)} cr of EBITDA at a ~45% contribution margin (our estimate), ~${n1(45 / F.ebitda[0] * 100)}% of FY27E EBITDA.` },
  ],
};

const SROWS = [
  ['The Man Company (Helios Lifestyle)', '100% (from Nov-2024; first stake 2017)', 'Men\'s grooming: perfumes, deodorants, beard and skin care; digital-first', '₹160.9 cr (₹153.9 cr)', 'Loss ₹29.9 cr (₹21.8 cr)', 'Grew "well north of 20%" in Q1FY27 after two weak years'],
  ['Brillare Science', '100% (from Mar-2024)', 'Salon and D2C hair and skin care; rosemary-oil range', '₹79.8 cr (₹48.9 cr)', 'Loss ₹39.3 cr (₹18.8 cr)', 'Fastest grower; heavy launch advertising in Q4FY26'],
  ['Axiom Ayurveda (AloFrut)', '26% → 63.3% (1-Apr-2026) → 100%; up to ₹200 cr for the 73.5%', 'Aloe-vera fruit drinks; mostly offline; summer-seasonal', '₹210 cr (₹110 cr), group', 'EBITDA ₹40-45 cr (management)', 'The only profitable one; Emami wrote ₹23.65 cr off its 26% stake in FY26'],
  ['IncNut Digital (Vedix, SkinKraft)', '60% (from 1-Jun-2026); up to ₹321 cr', 'Personalised hair and skin care sold mostly on its own sites', 'Not disclosed', '"Very modest" EBITDA losses', 'Revenue flat for about three years; gross margin 70%+'],
  ['Associates: TruNative (20.65%), Cannis Lupus (47.6%)', 'Minority stakes', 'Sports nutrition; pet care (Fur Ball Story)', '₹123.8 cr; ₹7.3 cr', 'Share of loss ₹4.1 cr in FY26', 'Equity-accounted, inside Screener\'s EBITDA'],
];
const strategic = {
  id: 'strategic', nav: 'Strategic investments', kicker: 'New brands', title: 'Strategic investments: 18% of domestic sales and all of the growth, bought with ₹521 cr in 2026, and not yet earning a rupee of EBITDA',
  blocks: [
    { p: `Since 2017 Emami has taken stakes in digital-first consumer start-ups and then bought them out. In Q1FY27 the four subsidiaries reported ₹${n0(Q1.strategicRev)} cr of sales, ${Q1.strategicShareDomPct}% of the domestic business, up ${Q1.strategicLflPct}% like-for-like. A chief growth officer, Dhruv Aggarwal (a former Bain partner), runs them from Gurgaon as separate companies, each with its own CEO. ${rup(GD.strategic)} In aggregate the portfolio is about EBITDA-neutral: Axiom's profit roughly offsets the losses of the other three. About 20% of its sales are offline (Axiom), 25-30% on the brands' own sites and the rest on marketplaces and quick commerce.` },
    { exhibit: { type: 'table', title: 'The portfolio', head: ['Company', 'Stake and cost', 'What it sells', 'FY26 revenue (FY25)', 'FY26 profit', 'Comment'], wide: [2, 5], rows: SROWS, source: 'AR FY26 Board report and notes 3.5, 3.57, 3.64, 3.65; Q4FY26 and Q1FY27 calls' } },
    { pair: [
      { type: 'column', title: `Strategic investments: ₹${n0(BL.base.strategic)} cr (FY26) to ₹${n0(build.strategic[2])} cr (FY29E) on our numbers`, unit: 'Revenue (₹ crore); FY27E adds Axiom and IncNut', x: ['FY26', ...YRS], series: [{ name: 'Revenue', values: [BL.base.strategic, ...build.strategic].map(Math.round), fmt: 'num' }], labels: 'all', source: 'AR FY26; GAM estimates (management: ₹750-800 cr in FY27, 30%+ growth)' },
      { type: 'column', title: 'New-age portfolio and channels: share of domestic sales', unit: '% of domestic business', x: ['FY20', 'FY23', 'FY26'], series: [{ name: 'Organised and new-age channels', values: ['FY20', 'FY23', 'FY26'].map(k => CH.organisedSharePct[k]), fmt: 'pct0' }, { name: 'D2C brands', values: ['FY20', 'FY23', 'FY26'].map(k => CH.d2cBrandsPct[k]), fmt: 'pct0' }], labels: 'all', source: 'Q4FY26 performance update (21-May-2026)' },
    ] },
    { callout: `**Honest read:** this is where the growth is, and it is the right place to look: Emami's old categories are small and its buyers are moving online. But the evidence so far is that Emami can buy growth, not that it can make these brands pay. The Man Company has been in the group since 2017 and still loses ~₹30 cr a year; Brillare's loss doubled in FY26; IncNut was bought after three flat years; and the price of ₹321 cr for 60% of a loss-making business is not small. We model ₹${n0(build.strategic[0])} cr of sales in FY27E (below the ₹750-800 cr target), growth of ${BL.growth.strategic[1]}% and ${BL.growth.strategic[2]}%, and margins of ${BL.margin.strategic.join('% / ')}%: by FY29E the portfolio is ${n1(share('strategic', 2))}% of revenue and ~${n1(build.strategic[2] * BL.margin.strategic[2] / 100 / F.ebitda[2] * 100)}% of EBITDA. More deals are likely; none is in our numbers.` },
  ],
};

module.exports = { core, strategic, _aq: AQ, _f: FY26 };
