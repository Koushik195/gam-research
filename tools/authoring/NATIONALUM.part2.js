// NALCO report, part 2: what the company does, history and corporate actions, industry, tailwind test.
const X = require('./NATIONALUM.ctx');
const { C, D, SA, SQ, n0, n1, pc } = X;
const Y = C.fy26, PR = C.profile, I = D.industry;
const sh = (v, t) => `${Math.round(v / t * 100)}%`;

const business = {
  id: 'business', nav: 'What it does', kicker: 'The business', title: 'What NALCO does: digs bauxite, refines 2.3 Mt of alumina, smelts 0.47 Mt of aluminium, and exports the surplus alumina',
  blocks: [
    { p: `NALCO is a Navratna state company (Government ${'51.28'}%) with one integrated chain in Odisha. At Panchpatmali (Koraput district) it mines bauxite (${PR.capacity.bauxiteMtpa} Mtpa capacity; 7.7 Mt in FY26) and carries it by a 14.6 km conveyor to the Damanjodi refinery (${PR.capacity.refineryMtpa} Mtpa rated; 2.3 Mt of alumina hydrate in FY26). About 0.9 Mt of alumina goes by rail to its own smelter at Angul (${PR.capacity.smelterMtpa} Mtpa rated, 0.472 Mt cast in FY26, 958-959 pots), which runs on a ${PR.capacity.cppMw} MW captive coal power plant fed partly from its own Utkal D and E coal blocks. The rest of the alumina, ~1.3 Mt, is exported through its terminal at Visakhapatnam port; ~0.14 Mt is now sold in India. It also owns ${PR.capacity.windMw} MW of wind power. Employees: ${n0(PR.employees.Mar26)} (Mar-2026), falling by 170-200 a year.` },
    { exhibit: { type: 'table', title: 'FY26 revenue by product (standalone, ₹ crore)', head: ['Product', 'Revenue', 'Share', 'What it is'], wide: [3], rows: [
      ['Aluminium (metal)', n0(Y.aluminiumRevenue), sh(Y.aluminiumRevenue, Y.revenue), `${n0(Y.metalSalesT / 1000)} kt (461 kt in India) at ₹${n0(Y.metalRealisationRsT)} a tonne; ingots, billets, wire rods, rolled products; priced off the LME (avg $${n0(Y.lmeUsd)}) plus a premium`],
      ['Alumina (chemicals)', n0(Y.aluminaRevenue), sh(Y.aluminaRevenue, Y.revenue), `${n0(Y.aluminaSalesT / 1000)} kt (1,308 kt exported) at ~$${Y.aluminaFobUsd}/t FOB; sold in spot tenders, 40-70% to the Middle East`],
      ['Power, incentives, other', n0(Y.revenue - Y.aluminaRevenue - Y.aluminiumRevenue), sh(Y.revenue - Y.aluminaRevenue - Y.aluminiumRevenue, Y.revenue), 'Power sold to the grid (₹30 cr), export incentives, renewable-energy certificates, scrap'],
      { hl: true, cells: ['**Revenue from operations**', `**${n0(Y.revenue)}**`, '**100%**', `Export ₹${n0(Y.exportTurnover)} cr, domestic ₹${n0(Y.domesticTurnover)} cr`] },
    ], source: 'AR FY26 MD&A 8.1.1, Directors\' report 2.0, note 36.5' } },
    { exhibit: { type: 'table', title: 'Segments in FY26 (₹ crore, standalone; inter-segment alumina at market prices)', head: ['Segment', 'Revenue incl. inter-segment', 'Result (EBIT)', 'EBITDA', 'Assets'], rows: [
      ['Chemical (bauxite, alumina)', n0(SA[5].chemRev), n0(SA[5].chemEbit), n0(SA[5].chemEbitda), '10,895'],
      ['Aluminium (smelter, power)', n0(SA[5].aluRev), n0(SA[5].aluEbit), n0(SA[5].aluEbitda), '5,882'],
      ['FY25 for comparison: chemical / aluminium', `${n0(SA[4].chemRev)} / ${n0(SA[4].aluRev)}`, `${n0(SA[4].chemEbit)} / ${n0(SA[4].aluEbit)}`, `${n0(SA[4].chemEbitda)} / ${n0(SA[4].aluEbitda)}`, ''],
    ], source: 'AR FY26 note 36 (segment result before interest, unallocated items and tax; EBITDA = result + segment D&A). The chemical segment sells ₹1,809 cr of alumina to the smelter at market prices, so a higher alumina price moves profit between segments.' } },
    { callout: '**The model in one line:** EBITDA ≈ alumina sold outside × (alumina price − ~₹21,000 a tonne cash cost) + metal sold × (LME × ~1.09 × USD/INR − ~₹1,61,000 a tonne cash cost). At FY27E volumes every $100 on the LME is worth ~₹500 cr of EBITDA, every $10 on alumina ~₹150-200 cr, every ₹1 on the rupee ~₹225 cr.' },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'History: a state champion that has barely grown its metal output; the big decisions are now',
  blocks: [
    { exhibit: { type: 'table', title: 'Corporate actions and turning points', head: ['When', 'What happened'], wide: [1], rows: C.history, source: C.historySrc } },
    { bullets: [
      '**Buyback, FY21:** share capital fell from ₹932.8 cr to ₹918.3 cr (186.56 cr to 183.66 cr shares). No splits or bonuses since; per-share figures are comparable through the window we use.',
      '**JVs with mixed results:** GNAL (40%, caustic soda at Dahej, producing since 2022) secures a key input; KABIL (40%) explores lithium abroad; the Utkarsha alloys JV with MIDHANI was dropped in 2026 (IRR negative); Angul Aluminium Park (49%) is small.',
      '**2026 war shock:** the Middle East war that disrupted Gulf smelters lifted the LME to $3,670 (May-2026) and NALCO\'s domestic premium from ~$60 to ~$110, while closing the Strait of Hormuz route for its alumina to the Gulf (it found buyers in Indonesia and India instead).',
      '**Expansion decisions (2025-26):** 5th alumina stream (1 Mtpa, in commissioning), Pottangi bauxite mine (3.5 Mtpa, road blocked by protests), 0.5 Mtpa smelter with EGA technology and a 1,080 MW power JV with NLC India (target end-2030).',
    ] },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Industry: a tight aluminium market, a loose alumina market, and an India that imports',
  blocks: [
    { p: I.aluminium },
    { p: `${I.alumina} ${I.india}` },
    { pair: [
      { type: 'column', title: 'India uses far more aluminium than it makes', unit: 'Million tonnes', x: ['FY22', 'FY23', 'FY24', 'FY25', 'FY26'], series: [{ name: 'Primary production', values: [4.03, 4.1, 4.19, 4.24, 4.29], fmt: 'n1' }, { name: 'Consumption (incl. imports, scrap)', values: [3.9, 4.44, 4.95, 5.5, 6.12], fmt: 'n1' }], labels: 'all', source: 'NALCO Q1FY27 deck p10 (industry, export-import data bank)' },
      { type: 'line', title: 'LME in FY26-27: $2,381 to $3,670 and back to ~$3,150', unit: 'LME aluminium, monthly average (US$/t)', x: ['Apr-25', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan-26', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'], series: [{ name: 'LME', values: [2381, 2442, 2516, 2604, 2594, 2653, 2786, 2823, 2875, 3148, 3065, 3370, 3601, 3670, 3459, 3154], fmt: 'num' }], labels: 'ends', source: 'NALCO Q1FY27 deck p8 (3-Aug-2026)' },
    ] },
    { p: I.costs },
    { callout: '**So what:** aluminium demand in India grows 6-8% a year and imports fill the gap, so NALCO can always sell its metal in India at import parity (LME plus duty, freight and premium). Alumina is different: it is a global commodity in surplus, and NALCO is a seller into it. Its earnings therefore follow the LME (which the war pushed up) and an alumina price that the market expects to stay near 11-12% of LME.' },
  ],
};

const Q = SQ;
const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Tailwind test: India\'s aluminium boom reaches NALCO as price, not volume',
  blocks: [
    { exhibit: { type: 'table', title: 'Does the aluminium story reach NALCO\'s numbers?', head: ['Tailwind', 'Reaches NALCO?', 'Evidence'], wide: [2], rows: [
      ['Indian demand +6-8% a year', '**Not as volume**', `Metal sales 423 kt (FY21) → 474 kt (FY26): the smelter is full; no new metal until end-2030`],
      ['Higher LME (Gulf war, Chinese cap)', '**Yes, fully**', `Metal realisation ₹2,01,894/t (FY24) → ₹2,71,571 (FY26) → ~₹3,71,000 (Q1FY27); aluminium segment EBIT ₹${n0(Q[0].aluEbit)} cr (Q1FY25) → ₹${n0(Q[8].aluEbit)} cr (Q1FY27)`],
      ['War premium in India ($60 → $110)', '**Yes, temporarily**', 'Premium set from export tenders every 3-6 months; management expects it to soften as Gulf supply returns'],
      ['Alumina tightness', '**It came and went**', 'FOB $358 (FY24) → $595 (FY25) → $376 (FY26) → ~$323-330 (Q1FY27); ~$370 guided for Q2'],
      ['Cheaper captive coal', '**Yes, partly**', 'Utkal coal 2.8 → 4.0 Mt (FY25-26), target 4.8 Mt; landed ₹1,600/t vs e-auction ₹3,500-3,600; offset in 2026 by caustic soda, coke and fuel oil inflation'],
    ], source: 'AR FY24-FY26; company decks; Q1FY27 call; MOSL/PL notes (3-Aug-2026)' } },
    { pair: [
      { type: 'column', title: 'Metal sold: flat at ~110-126 kt a quarter', unit: 'Aluminium sold (kt)', x: Q.map(q => q.q), series: [{ name: 'Metal', values: Q.map(q => q.metalKt), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
      { type: 'column', title: 'Alumina sold outside: 300-400 kt a quarter since FY25', unit: 'Alumina sold (kt)', x: Q.map(q => q.q), series: [{ name: 'Alumina', values: Q.map(q => q.aluminaKt), fmt: 'n1' }], labels: 'all', source: 'Company decks' },
    ] },
    { callout: `**Verdict:** the Indian aluminium tailwind reaches NALCO only through price, and the price is set in London. That makes NALCO a call on the LME, not on Indian demand, until the new smelter arrives at the end of 2030. EBITDA in our model goes ${pc((X.F.ebitda[2] / X.A.ebitda[X.b] - 1) * 100)} over FY26-29E, all of it from the post-war LME and the alumina volume step-up.` },
  ],
};

module.exports = { business, history, industry, tailwind };
