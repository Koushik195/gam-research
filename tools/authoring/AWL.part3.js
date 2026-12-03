// AWL report, part 3: segment chapters (edible oils incl. hedging; Food & FMCG). Forecasts come from the model and the
// volumeBuild in assumptions.json (checked in AWL.ctx.js).
const X = require('./AWL.ctx2');
const { n0, n1, n2, SA, SQ, SEGF, YRS, Q1, AS, F, fy26, fy25, fy24, C, BUILD, VB, SHARES, segMargin } = X;
const A5 = SA.filter(a => a.fy >= 'FY22'), V7 = SA.filter(a => a.fy >= 'FY20');
const eoAs = AS.segments.find(s => s.key === 'eo'), fdAs = AS.segments.find(s => s.key === 'food');
const real = q => Math.round(q.eoRev / q.eoVol / 100) * 1000; // ₹ a tonne, rounded to ₹1,000
const hedge = ['Q1FY26', 'Q2FY26', 'Q3FY26', 'Q4FY26'].map(k => SQ.find(q => q.q === k)).map(q => [q.q, q.opEbitda - q.reportedEbitda]);
const kg = t => n1(t / 1000); // ₹ a kg
const eoSwing = SEGF.eo.revenue[1] && BUILD.eo[1].vol * 500 / 10; // ₹ cr of FY28E EBITDA per ₹500 a tonne
const tax1 = 1 - AS.taxRate[1] / 100;

const edibleOils = {
  id: 'edible-oils', nav: 'Edible oils & hedging', kicker: 'Segment: edible oils', title: `Edible oils: ${n1(fy26.eoVol)} million tonnes, an 18% branded share and ₹${n0(fy26.eoEbitdaPerT)} of EBITDA a tonne; scale is the edge, the unit margin is not in its hands`,
  blocks: [
    { p: `AWL sold ${n2(fy26.eoVol)} million tonnes of edible oil in FY26 (+6%; +7% a year since FY22) for ₹${n0(fy26.eoRev)} cr. It leads branded oils with an 18.1% share, about 1.5 times the next player, and gained 60bp in Q4FY26; in e-commerce and quick commerce its share is above 30%. The plants are the moat: more than six million tonnes of refining capacity, about a quarter of India's, much of it at ports where crude oil arrives, running at only 60-65%, so volume can grow for a couple of years without new refineries. More than 70% of the oil is imported, and about a third of the imports come from Wilmar. The business earns a few rupees a kilo: segment EBITDA was ₹${kg(A5[0].eoEbitdaPerT)} a kilo in FY22, ₹${kg(A5[1].eoEbitdaPerT)} in FY23, ₹${kg(A5[2].eoEbitdaPerT)} in FY24, ₹${kg(A5[3].eoEbitdaPerT)} in FY25 and ₹${kg(A5[4].eoEbitdaPerT)} in FY26, on a selling price of ₹106-158 a kilo. Management guides ₹4,000-4,500 a tonne. Q1FY27 delivered ₹${n0(Q1.eoEbitdaPerT)} on volume up only ${Math.round((Q1.eoVol / 0.96 - 1) * 100)}% (the trade ran down stocks after prices jumped ~10% in March 2026), with revenue per tonne up 13%.` },
    { pair: [
      { type: 'column', title: `Edible-oil volume: ${V7[0].eoVol} mt (FY20) to ${fy26.eoVol} mt (FY26); ${n2(BUILD.eo[2].vol)} mt in FY29E`, unit: 'Million tonnes; FY27-29E = GAM (+4.5% / +5% / +5%)', x: [...V7.map(a => a.fy), ...YRS], series: [{ name: 'Volume', values: [...V7.map(a => a.eoVol), ...BUILD.eo.map(y => Math.round(y.vol * 100) / 100)], fmt: 'n1' }], labels: 'all', source: 'AR FY26 ten-year table; Q4FY26 presentation; GAM' },
      { type: 'line', title: 'Revenue per tonne by quarter: ₹1.07 lakh (Q1FY25) to ₹1.58 lakh (Q1FY27)', unit: 'Edible-oil revenue ÷ volume (₹ a tonne, rounded)', x: SQ.map(q => q.q), series: [{ name: 'Revenue per tonne', values: SQ.map(real), fmt: 'num' }], labels: 'ends', source: 'Results presentations (segment revenue and volume), Q1FY25-Q1FY27' },
    ] },
    { h: 'Hedging: why reported and "operational" EBITDA differ' },
    { p: `AWL carries 30-35 days of raw-material stock and buys oil that is 35-40 days away at sea. It protects that position partly with commodity derivatives and forward sales, and says the brand is its main hedge because it can re-price packs quickly. Stocks, hedges and firm contracts are marked to market each quarter. The accounts put a net derivative gain in other income and a net loss in other expenses, so reported EBITDA jumps around: FY26 reported EBITDA was ₹${n0(C.fy26.reportedEbitda)} cr, but ₹${n1(C.otherIncomeNote.fy26.derivativeGain)} cr of hedge gains sat in other income; put together, operational EBITDA was ₹${n0(C.fy26.opEbitda)} cr. By quarter the hedge result was ${hedge.slice(0, 4).map(([q, d]) => `${d >= 0 ? '+' : '−'}₹${Math.abs(d)} cr (${q})`).join(', ')}, and a ₹${Q1.derivativeLossInOtherExpenses} cr loss inside Q1FY27's reported EBITDA. We use the operational basis throughout (history, forecasts and valuation). The hedge does not remove the risk: in H1FY24 a "hedge misalignment" and falling prices produced a quarterly loss, and the Sep-2024 duty hike produced a windfall. The 24-Sep-2026 duty cut is the next test.` },
    { exhibit: { type: 'table', title: 'Our edible-oil build: volume × revenue per tonne × EBITDA per tonne', head: ['', 'FY26', ...YRS, 'Why'], wide: [5], rows: [
      ['Volume (million tonnes)', n2(fy26.eoVol), ...BUILD.eo.map(y => n2(y.vol)), VB.eo._volWhy],
      ['Revenue per tonne (₹)', n0(fy26.eoRealPerT), ...BUILD.eo.map(y => n0(y.pr)), VB.eo._priceWhy],
      ['Revenue (₹ cr)', n0(fy26.eoRev), ...BUILD.eo.map(y => n0(y.rev)), `Growth ${BUILD.eo.map(y => `${y.growth >= 0 ? '+' : '−'}${n1(Math.abs(y.growth))}%`).join(' / ')}`],
      ['EBITDA per tonne (₹)', n0(fy26.eoEbitdaPerT), ...VB.eo.ebitdaPerT.map(n0), VB.eo._marginWhy],
      { hl: true, cells: ['**Segment EBITDA (₹ cr)**', `**${n0(fy26.eoEbitda)}**`, ...BUILD.eo.map(y => `**${n0(y.e)}**`), `${BUILD.eo.map(y => n2(y.margin)).join('% / ')}% of revenue (FY26 ${n2(fy26.eoMarginPct)}%)`] },
    ], source: 'AR FY26; Q1FY27 presentation and call; GAM (assumptions.json volumeBuild, checked against the model in AWL.ctx.js)' } },
    { callout: `**Our view:** volume is the dependable part (we assume +4.5% / +5% / +5%); the margin is not. We sit inside the guided ₹4,000-4,500 band, near the five-year average, and assume the duty cut costs something in the second half of FY27. Each ₹500 a tonne is ~₹${n0(eoSwing)} cr of FY28E EBITDA and ~₹${n1(eoSwing * tax1 / SHARES)} of EPS (~${Math.round(eoSwing * tax1 / SHARES / F.eps[1] * 100)}%); FY24 was ₹1,500 below our number and FY25 ₹1,500 above.` },
  ],
};

const fq = SQ.map(q => ({ q: q.q, rev: q.foodRev, m: Math.round(q.foodRes / q.foodRev * 1000) / 10 }));
const food = {
  id: 'food', nav: 'Food & FMCG', kicker: 'Segment: Food & FMCG', title: `Food & FMCG: revenue up 3.4x in five years to ₹${n0(fy26.foodRev)} cr, but EBITDA of only ₹${n0(fy26.foodEbitda)} cr and a 7% return on capital; management still chooses growth over margin`,
  blocks: [
    { p: `This is the business the "food FMCG" label rests on. Revenue went from ₹1,906 cr in FY21 to ₹${n0(fy26.foodRev)} cr in FY26 by putting wheat flour, rice, pulses, besan, sugar and soya nuggets through the edible-oil distribution network (about 40% of AWL's outlets now bill foods), and by buying brands: Kohinoor basmati (2022), Tops sauces and pickles (GD Foods, Apr-2025; ₹${n0(C.acquisitions.gdFoods.revenueFy26)} cr of revenue at a 54-55% material margin) and, from July 2026, the Madhur sugar brand under licence from Shree Renuka Sugars at a 0.5% royalty (~₹700-800 cr a year). AWL is No.2 in packaged wheat flour (5.3-5.4% share), No.3 in basmati (~9%, +330bp in FY26), No.1 in besan and No.2 in soya nuggets. Profit is thin: segment EBITDA was ₹${n0(fy24.foodEbitda)} cr in FY24, ₹${n0(fy25.foodEbitda)} cr in FY25 and ₹${n0(fy26.foodEbitda)} cr (${n1(fy26.foodMarginPct)}%) in FY26, about ₹${n1(X.foodPerT)} a kilo. FY26 volume fell 4% after a one-off government rice order ended, non-basmati rice was pulled back to chosen regions and local mills undercut on atta. Q1FY27 was strong: revenue +${Math.round((Q1.foodRev / 1414 - 1) * 100)}% to ₹${n0(Q1.foodRev)} cr (underlying volume +${Q1.foodUvgPct}%, rice +${Q1.riceGrowthPct}%, Tops +${Q1.topsGrowthPct}%) and EBITDA of ₹${Q1.foodEbitda} cr, a ${Q1.foodMarginPct}% margin. Management was quick to say that 6% is not the guide: it wants 18-20% revenue growth, will "remain aggressive on the top line" and expects 3-4% margins until the business has scale, with ITC in atta and KRBL and LT Foods in rice as the long-run benchmark.` },
    { pair: [
      { type: 'column', title: `Food & FMCG revenue: ₹1,906 cr (FY21) to ₹${n0(fy26.foodRev)} cr (FY26); ₹${n0(SEGF.food.revenue[2])} cr in FY29E`, unit: 'Segment revenue (₹ crore); FY27-29E = GAM', x: [...SA.filter(a => a.fy >= 'FY21').map(a => a.fy), ...YRS], series: [{ name: 'Revenue', values: [...SA.filter(a => a.fy >= 'FY21').map(a => Math.round(a.foodRev)), ...SEGF.food.revenue.map(Math.round)], fmt: 'num', growth: true }], source: 'AR FY26 ten-year table; GAM' },
      { type: 'line', title: 'Food EBITDA margin: 0-5% so far; we model 4.3-5.0%, above the 3-4% guidance', unit: 'Segment EBITDA ÷ revenue (%); FY22-24 standalone; FY27-29E = GAM', x: [...A5.map(a => a.fy), ...YRS], series: [{ name: 'EBITDA margin', values: [...A5.map(a => a.foodMarginPct), ...YRS.map((_, i) => Math.round(segMargin('food', i) * 10) / 10)], fmt: 'pct' }], labels: 'all', min: 0, max: 7, source: 'Q4FY26 presentation (standalone segment EBITDA); AR FY26 note 43; GAM' },
    ] },
    { exhibit: { type: 'tiles', title: 'Food & FMCG in five numbers', tiles: [
      { k: 'Revenue FY26', v: `₹${n0(fy26.foodRev)} cr`, d: '+3% in FY26; +22% in Q1FY27' },
      { k: 'EBITDA margin', v: `${n1(fy26.foodMarginPct)}%`, d: `FY26; ${Q1.foodMarginPct}% in Q1FY27; guidance 3-4%` },
      { k: 'Capital employed', v: '₹2,841 cr', d: 'standalone, Mar-26; ₹886 cr in FY22' },
      { k: 'Return on capital', v: '7%', d: 'FY26, the best in five years' },
      { k: 'Plant utilisation', v: '~47%', d: 'and half of output still made by tollers' },
    ], source: 'AR FY26; Q4FY26 and Q1FY27 presentations' } },
    { callout: `**Our forecast:** revenue +${fdAs.growth[0]}% / +${fdAs.growth[1]}% / +${fdAs.growth[2]}% (Madhur adds ~₹550 cr in FY27E) and an EBITDA margin of ${fdAs.marginPct[0]}% / ${fdAs.marginPct[1]}% / ${fdAs.marginPct[2]}%, giving ₹${n0(SEGF.food.adjEbitda[2])} cr of EBITDA in FY29E. That is above guidance, because the last five quarters averaged ~5%, and it still leaves food at ~${Math.round(X.segEbitdaShare('food', 2))}% of segment EBITDA. Staples are a scale game with commodity gross margins; only Tops, soya nuggets and the premium rice lines look like branded food. The honest test is return on capital: ₹2,841 cr earning 7% does not yet justify an FMCG multiple on this segment, which is what the street's 3x sales implies.` },
  ],
};

module.exports = { edibleOils, food };
