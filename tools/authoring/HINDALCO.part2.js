// HINDALCO report, part 2: what the company does, history, industry, tailwind test, competition.
const X = require('./HINDALCO.ctx');
const { C, D, A26, n0, n1 } = X;
const pctOf = (a, t) => n1(a / t * 100) + '%';

const business = {
  id: 'business', nav: 'What Hindalco does', kicker: 'The business', title: 'An Indian aluminium and copper producer that owns the world\'s largest aluminium roller',
  blocks: [
    { p: 'Hindalco, the Aditya Birla Group\'s metals company, has three businesses. **India aluminium upstream** mines bauxite, refines alumina (3.8 Mt in FY26, including Utkal) and smelts 1.34 Mt of aluminium a year at four smelters with captive power, selling ingots, billets and wire rod and feeding its own mills. **India downstream and copper**: rolling, extrusions, foil and battery foil (446 kt sold in FY26), and India\'s largest copper smelter at Dahej (487 kt of metal sales, mostly continuous-cast rod, plus sulphuric acid, gold and silver). **Novelis** (100%, bought in 2007) rolls and recycles aluminium sheet in North America, Europe, South America and Asia (3.56 Mt shipped in FY26), mainly for beverage cans (~60%), cars and aerospace; it is the largest aluminium recycler in the world and reports in US dollars under US GAAP.' },
    { exhibit: { type: 'table', title: 'The businesses, FY26 (₹ crore; segment EBITDA, company definition)', head: ['Business', 'Revenue', 'EBITDA (margin)', 'Volume', 'What drives profit'], wide: [4], rows: [
      ['**Novelis**', `**${n0(A26.novRev)}**`, `${n0(A26.novEbitda)} (${pctOf(A26.novEbitda, A26.novRev)})`, `${n0(A26.novKt)} kt; US$${A26.novUsdT}/t`, 'Conversion margin per tonne, scrap spreads, volumes; metal is passed through'],
      ['**Aluminium Upstream**', `**${n0(A26.upRev)}**`, `${n0(A26.upEbitda)} (${pctOf(A26.upEbitda, A26.upRev)})`, `${n0(A26.upKt)} kt; US$${A26.upUsdT}/t`, 'LME price and premiums vs alumina, coal, power and carbon costs'],
      ['**Aluminium Downstream**', `**${n0(A26.dnRev)}**`, `${n0(A26.dnEbitda)} (${pctOf(A26.dnEbitda, A26.dnRev)})`, `${n0(A26.dnKt)} kt; US$${A26.dnUsdT}/t`, 'Product mix (FRP, foil, battery foil) and utilisation'],
      ['**Copper**', `**${n0(A26.cuRev)}**`, `${n0(A26.cuEbitda)} (${pctOf(A26.cuEbitda, A26.cuRev)})`, `${n0(A26.cuKt)} kt; US$${A26.cuUsdT}/t`, 'Treatment and refining charges, by-products (acid, precious metals), rod premiums'],
      ['Inter-segment sales', n0(A26.elimRev), '(512)', `${n0(429)} kt of upstream metal`, 'Eliminated on consolidation'],
      { hl: true, cells: ['**Hindalco consolidated**', `**${n0(A26.consRev)}**`, `**${n0(A26.consEbitda)} (${pctOf(A26.consEbitda, A26.consRev)})**`, '', 'Company EBITDA incl. other income and GAAP adjustments'] },
    ], source: 'Q4FY26 presentation (22-May-2026); AR FY26 Note 29' } },
    { pair: [
      { type: 'hbar', title: 'Novelis is 58% of revenue but 39% of segment EBITDA (FY26)', unit: 'FY26 (₹ crore)', x: ['Novelis', 'Upstream', 'Downstream', 'Copper'], series: [{ name: 'Revenue', values: [A26.novRev, A26.upRev, A26.dnRev, A26.cuRev], fmt: 'num' }, { name: 'EBITDA', values: [A26.novEbitda, A26.upEbitda, A26.dnEbitda, A26.cuEbitda], fmt: 'num' }], labels: 'all', source: 'Q4FY26 presentation' },
      { type: 'column', title: 'Novelis shipments: 3.86 Mt in FY22, 3.56 Mt in FY26 (fires)', unit: 'Novelis shipments (kt)', x: [...X.SA.map(a => a.fy), ...X.F.years], series: [{ name: 'Shipments', values: [...X.SA.map(a => a.novKt), ...X.AS.novBuild.kt], fmt: 'num' }], labels: 'all', source: 'Novelis results; GAM estimates (Bay Minette from FY28E)' },
    ] },
  ],
};

const history = {
  id: 'history', nav: 'History & corporate actions', kicker: 'History', title: 'Big bets abroad, accidents at home: Novelis, Aleris, Bay Minette, two fires and a shelved IPO',
  blocks: [
    { p: 'Hindalco bought Novelis in 2007 for ~US$6 bn including debt, at the top of the last cycle, and added Aleris in 2020 (US$2.8 bn). Novelis then committed to Bay Minette (2022), whose budget has doubled. In 2024 Novelis filed for a New York IPO of up to US$945 m (a secondary sale by Hindalco\'s holding company), postponed it in June and withdrew the filing in October 2024; SEC records show no new filing up to 30-Sep-2026, and in FY26 the parent instead put US$950 m of equity into Novelis, funded by a US$1 bn loan. In India the company has been adding downstream capacity (Aditya FRP, battery foil) and now upstream (Aditya smelter and refinery, captive coal mines).' },
    { exhibit: { type: 'table', title: 'Corporate actions and events, and what they did to the numbers', head: ['When', 'What', 'Impact on the numbers'], wide: [1, 2], rows: C.history, source: 'AR FY26; company presentations and calls; Novelis filings (SEC submissions index)' } },
    { callout: '**Why it matters for valuation:** with no Novelis listing, the market has to value Novelis inside Hindalco\'s share price. We back out what that price has implied for Novelis each week since 2021 (after valuing India like NALCO) and use it as Novelis\' multiple, the same way our Tata Motors PV report backs out JLR.' },
  ],
};

const industry = {
  id: 'industry', nav: 'Industry', kicker: 'Industry', title: 'Aluminium had its biggest supply shock in decades in 2026; by September most of the premium was gone',
  blocks: [
    { p: `**Aluminium.** ${D.industry.aluminium}` },
    { p: `**India.** ${D.industry.india}` },
    { p: `**Copper.** ${D.industry.copper}` },
    { p: `**Flat-rolled products.** ${D.industry.flatRolled}` },
    { bullets: [
      '**China\'s cap.** China produces ~44 Mt against a ~45 Mt policy cap, so new supply comes from Indonesia, India, the Gulf and Africa: the main reason the market was in deficit even before the war.',
      '**Backwardation.** Futures for 2027-28 were below spot in mid-2026 (Hindalco stopped hedging FY27 for that reason and hedged FY28 at ~US$3,160): the market expects prices to fall as Gulf smelters restart.',
      '**Costs.** Alumina ~US$330-350/t; Indian coal costs rise in the monsoon; carbon and furnace oil rose after the war. Hindalco\'s cost of production rose ~4% in Q1FY27 and is guided +5-6% in Q2.',
    ] },
  ],
};

const tailwind = {
  id: 'tailwind', nav: 'Tailwind test', kicker: 'Tailwind test', title: 'Does the aluminium upcycle reach Hindalco\'s profits? Yes, in full, which is the problem: it can leave as fast',
  blocks: [
    { exhibit: { type: 'table', title: 'Tailwinds, tested', head: ['Tailwind', 'Evidence it is real', 'Does it reach Hindalco?', 'Catch'], wide: [1, 3], rows: [
      ['High LME after the Gulf shock', 'LME ~US$3,577 in Q1FY27; deficit ~1 Mt in 2026', 'Yes: upstream EBITDA US$2,331/t, 55% margin', 'Only 29% hedged; LME US$3,160 on 30-Sep and backwardated'],
      ['India aluminium demand', '+11-12% in FY26; FRP +10% in Q1FY27', 'Yes: domestic sales 77% of upstream; FRP ramping', 'Q1FY27 demand only +3%; imports 3.6 Mt cap pricing'],
      ['Copper scarcity and acid prices', 'TC/RC near zero; China acid export ban', 'Mixed: record ₹918 cr EBITDA from by-products', 'Treatment charges, the core earnings, have collapsed'],
      ['US tariffs (Section 232, 50%)', 'Midwest premium at records', 'Against Novelis: ~US$70 m a quarter of net cost', 'Relief depends on Oswego normalising and trade policy'],
      ['Can and auto aluminium demand', 'Cans +4% a year ex-China; auto content +3-5%', 'Yes, via Bay Minette from FY28', 'Bay Minette cost ~US$5 bn; returns only from FY29-30'],
    ], source: 'Company calls and presentations (May-Aug 2026), AR FY26, GAM Research' } },
    { callout: '**Verdict:** the tailwind is real and reaches Hindalco directly, because India upstream is an unhedged, low-cost producer. That is why FY27E EBITDA is ~40% above FY26. But it is a price tailwind, not a volume or share gain, and the price had already fallen 12% from the Q1 average by 30-Sep-2026.' },
  ],
};

const competition = {
  id: 'competition', nav: 'Competition', kicker: 'Competition', title: 'Competition: one of three Indian smelters, and the global leader in rolled aluminium',
  blocks: [
    { p: D.competition },
    { exhibit: { type: 'table', title: 'Where Hindalco stands', head: ['Market', 'Position', 'Main rivals', 'Trend'], wide: [3], rows: [
      ['India primary aluminium', '#2 by capacity (1.34 Mt, to 1.71 Mt by FY29)', 'Vedanta Aluminium (the largest), NALCO, imports', 'Adding 374 kt at Aditya; Vedanta and NALCO also expanding'],
      ['India flat-rolled and foil', '#1', 'Jindal Aluminium (extrusions), imports from China (anti-dumping duty)', 'Aditya FRP 170 kt and battery foil ramping'],
      ['India refined copper', '#1 (>50% of domestic supply)', 'Adani Kutch Copper (ramping), imports; Sterlite Tuticorin shut', 'New competition from Kutch; +300 kt Dahej expansion by FY29'],
      ['Global flat-rolled aluminium', '#1 (3.6 Mt; largest recycler)', 'Constellium, Arconic, Speira, Kobe Steel, Chinese rollers', 'Adding 600 kt (Bay Minette) to a US can market short of sheet'],
    ], source: 'Company filings and calls; GAM Research' } },
  ],
};

module.exports = { business, history, industry, tailwind, competition };
