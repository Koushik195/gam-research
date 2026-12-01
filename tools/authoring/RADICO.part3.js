// Radico Khaitan report, part 3: Prestige & Above (vodka, whisky, luxury), Regular & Non-IMFL, capacity and backward integration.
const X = require('./RADICO.ctx');
const { C, D, F, AS0, n0, n1, pc, SQ, sq, sa, LINES, Q1S, FY26, cagr } = X;
const L = AS0.businessLines, a26 = sa('FY26'), a25 = sa('FY25'), CP = C.capacity, DI = CP.distilleryMnLitres, MM = X.Q1.magicMoments;
const yoy = (q, k) => { const i = SQ.findIndex(r => r.q === q); return i >= 4 ? (SQ[i][k] / SQ[i - 4][k] - 1) * 100 : null; };
const Q = SQ.slice(4).map(r => r.q), real = r => Math.round(r.paRev / r.paVol * 10);

const pa = {
  id: 'pa', nav: 'Prestige & Above', kicker: 'Segment', title: `Prestige & Above (51% of revenue, 70% of IMFL): volume +28.5% in FY26 and +36% in Q1FY27, led by Magic Moments vodka; luxury is ₹475 cr and growing 25%`,
  blocks: [
    { p: `P&A revenue was ₹${n0(a26.paRev)} cr in FY26 on 16.7 mn cases (₹${n0(real(a26))} a case), up ${n1((a26.paRev / a25.paRev - 1) * 100)}% on volume +28.5% and price/mix +1.8%. Three engines drive it. **Vodka:** Magic Moments sold 8.6 mn cases (~₹1,500 cr) in FY26 and ${MM.volMn} mn in Q1FY27 alone (+${MM.volGrowth}% volume, +${MM.valueGrowth}% value); flavours are now ${MM.flavouredShare}% of the brand (${MM.flavouredShareLy}% a year earlier) and vodka's share of IMFL rose from ${MM.vodkaShareOfImflLy}% to ${MM.vodkaShareOfImfl}% in a year. **Premium whisky and brown spirits:** After Dark (+60%, 3.1 mn cases in FY26) in the largest whisky price segment (~75 mn cases), 8PM Premium Black (+~60% in Q4FY26 after a repackaging), Morpheus brandy; Morpheus whisky is new. **Luxury:** Rampur single malts (~₹8,000-8,500 a bottle for Double Cask), Jaisalmer gin, Sangam, Royal Ranthambore (+50% in FY26), Virasat (~₹4,000) and The Spirit of Kashmyr: ₹475 cr in FY26 with 25% value growth guided for FY27. Because vodka grows fastest but sells for less than whisky, P&A revenue per case was flat in Q1FY27 (₹${n0(Q1S.paRev / Q1S.paVol * 10)} vs ₹${n0(Q1S.paRevLy / Q1S.paVolLy * 10)}).` },
    { pair: [
      { type: 'column', title: 'P&A volume and revenue growth by quarter', unit: 'YoY (%), standalone', x: Q, series: [{ name: 'Volume', values: Q.map(q => Math.round(yoy(q, 'paVol') * 10) / 10), fmt: 'pct' }, { name: 'Revenue', values: Q.map(q => Math.round(yoy(q, 'paRev') * 10) / 10), fmt: 'pct' }], labels: 'all', source: 'Earnings presentations (Q2FY25 derived)' },
      { type: 'line', title: `P&A revenue per case: ₹${n0(real(sq('Q1FY25')))} (Q1FY25) to ₹${n0(real(sq('Q1FY27')))} (Q1FY27): vodka dilutes, luxury lifts`, unit: '₹ per case, standalone', x: SQ.map(r => r.q), series: [{ name: 'P&A realisation', values: SQ.map(real), fmt: 'num' }], labels: 'all', min: 1400, max: 2000, source: 'Earnings presentations' },
    ] },
    { exhibit: { type: 'table', title: 'Our P&A build', head: ['', 'FY26', 'FY27E', 'FY28E', 'FY29E', 'Why'], wide: [5], rows: [
      ['Volume (mn cases)', n1(a26.paVol), ...LINES.map(r => n1(r.paVol)), 'Guidance >25% for FY27; Jefferies 18% CAGR FY26-29'],
      ['  growth', '+28.5%', ...L.pa.volumeGrowth.map(g => pc(g)), ''],
      ['Revenue per case (₹)', n0(real(a26)), ...LINES.map(r => n0(r.paReal)), 'Luxury +25% vs vodka mix; ~75bp price increases'],
      ['  growth', '+1.8%', ...L.pa.realisationGrowth.map(g => `+${g}%`), ''],
      { hl: true, cells: ['**P&A revenue (₹ cr)**', `**${n0(a26.paRev)}**`, ...LINES.map(r => `**${n0(r.paRev)}**`), `**${n1(cagr(a26.paRev, LINES[2].paRev, 3))}% a year FY26-29E**`] },
      ['Share of own volume', `${n1(a26.paVol / a26.vol * 100)}%`, ...LINES.map(r => `${n1(r.paShareVol)}%`), 'Q1FY27 53.1%'],
      ['Share of net revenue', `${n1(a26.paRev / FY26.netRevenue * 100)}%`, ...LINES.map((r, i) => `${n1(X.paShare(i))}%`), ''],
    ], source: 'Earnings presentations; GAM estimates (assumptions.json businessLines)' } },
    { callout: '**Three swing factors.** (1) **Vodka crowding:** every large rival is launching flavoured vodka; Abhishek Khaitan argues more brands widen the category (Magic Moments kept ~60% through two decades of launches), but the 43% growth rate will not last. (2) **The UK FTA:** Scotch duty halves to 75% (40% by year ten), so imported single malts and premium blends get cheaper on the shelf next to Rampur and Royal Ranthambore; management expects only a 7-8% retail price cut and says its malts compete on taste, not price. (3) **States:** Karnataka\'s reforms doubled Radico\'s P&A volumes there (Q1 +83%); Tamil Nadu (the largest market, brandy-led) and Bihar would be big wins if they open, and neither is in our numbers.' },
  ],
};

const regular = {
  id: 'regular', nav: 'Regular & Non-IMFL', kicker: 'Segments', title: 'Regular IMFL (21% of revenue) and Non-IMFL (28%): low-margin volume that keeps the plants full; both fell in Q1FY27 (regular volume −15%, Non-IMFL −3.5%)',
  blocks: [
    { p: `**Regular & Others** (8PM whisky, Contessa rum, Old Admiral brandy and regional brands) sold 19.9 mn cases and ₹${n0(a26.regRev)} cr in FY26 at ~₹${n0(a26.regRev / a26.regVol * 10)} a case, a third of the P&A realisation. FY26 volume jumped 31% when Andhra Pradesh reopened private retail and Radico converted royalty volumes there into its own, becoming the state's largest player (~25% share). That base now works in reverse: Q1FY27 regular volume fell 15.1% (also hit by Maharashtra's MML category and Karnataka's new slabs). Management sells regular brands only where they make money and guides 3-5% growth in a steady state; we model ${L.reg.volumeGrowth[0]}% in FY27E and +${L.reg.volumeGrowth[1]}% after. **Non-IMFL** (₹${n0(a26.nonImfl)} cr): bulk ENA and malt spirit sold to other bottlers, plus animal feed (₹150 cr), PET bottles and scrap. Its margin swings with grain and molasses prices (6-7% in the FY23-24 inflation, ~9% in FY26, 11-11.5% in Q1FY27), and more of the spirit will be used captively as P&A grows, so we model only +2% in FY27E and +5% after. Together the two lines are ~49% of revenue; Non-IMFL alone, at ~9%, earned ~₹${n0(a26.nonImfl * 0.09)} cr of FY26 EBITDA (~${n0(a26.nonImfl * 0.09 / FY26.ebitda * 100)}%).` },
    { pair: [
      { type: 'column', title: 'Regular volume by quarter: 5.4 mn cases (Q1FY26) to 4.6 mn (Q1FY27)', unit: 'Million cases, standalone', x: SQ.map(r => r.q), series: [{ name: 'Regular & Others volume', values: SQ.map(r => r.regVol), fmt: 'n1' }], labels: 'all', source: 'Earnings presentations (Q2FY25 derived)' },
      { type: 'column', title: 'Non-IMFL revenue by quarter: ₹335-447 cr', unit: '₹ crore, standalone', x: SQ.map(r => r.q), series: [{ name: 'Non-IMFL', values: SQ.map(r => Math.round(r.nonImfl)), fmt: 'num' }], labels: 'all', source: 'Earnings presentations (Q2FY25 derived)' },
    ] },
  ],
};

const capacity = {
  id: 'capacity', nav: 'Capacity & integration', kicker: 'Operations', title: `Capacity and backward integration: ${DI.total} mn litres of distillation (Rampur, Sitapur, and a 36% JV in Maharashtra), own malt, PET and glass printing; the build-out is done and capex falls to ~₹170 cr a year`,
  blocks: [
    { p: `Radico runs ten distilleries: six at **Rampur** (UP: ${DI.rampur.total} mn litres a year, including a dual-feed plant that can switch between molasses and grain, and ${DI.rampur.malt} mn litres of malt), the **Sitapur** grain distillery (UP: ${DI.sitapur.total} mn litres, 350 KLPD, set up in FY24) and three at **Aurangabad** in its 36% joint venture Radico NV Distilleries (${DI.aurangabadJv.total} mn litres), which also bottles for Radico and now makes Maharashtra Made Liquor. ${DI.rampur.grain + DI.sitapur.grain + DI.aurangabadJv.grain} mn of the ${DI.total} mn litres run on grain, which suits premium spirits. Bottling is mostly outsourced: 42 units, of which 5 are owned, 6 royalty and 31 tie-up or leased (60-65% of bottling outside its own plants), with Radico buying all materials. It makes its own PET bottles (700 mn units) and prints glass for Magic Moments (10 mn cases). The FY22-24 build-out (~₹1,100 cr) means capacity is not a constraint: ENA needs are 28-30 cr litres against ~33 cr litres made, and management plans no new distillery.` },
    { exhibit: { type: 'table', title: 'Distillation capacity (million litres a year)', head: ['Location', 'Distilleries', 'Molasses', 'Grain', 'Malt', 'Total', 'Note'], wide: [6], rows: [
      ['Rampur (UP)', DI.rampur.units, DI.rampur.molasses, DI.rampur.grain, DI.rampur.malt, DI.rampur.total, DI.rampur.note],
      ['Sitapur (UP)', DI.sitapur.units, '–', DI.sitapur.grain, '–', DI.sitapur.total, `${DI.sitapur.note}; UP subsidy ₹${CP.sitapurGrant.total} cr over 12 years`],
      ['Aurangabad (Maharashtra)', DI.aurangabadJv.units, DI.aurangabadJv.molasses, DI.aurangabadJv.grain, '–', DI.aurangabadJv.total, DI.aurangabadJv.note],
      { hl: true, cells: ['**Total**', '**10**', `**${n1(DI.rampur.molasses + DI.aurangabadJv.molasses)}**`, `**${n1(DI.rampur.grain + DI.sitapur.grain + DI.aurangabadJv.grain)}**`, `**${DI.rampur.malt}**`, `**${DI.total}**`, '**Need: 28-30 cr litres of ENA a year (Q1FY27 call)**'] },
    ], source: 'AR FY26 (plant-wise capacity); investor presentation (May-2026); Q1FY27 call' } },
    { callout: `**Why it matters.** Owning grain spirit and malt protects quality and cost for the premium portfolio, and the Sitapur grant (₹${CP.sitapurGrant.incomeFY26} cr of income in FY26, ~₹4 cr a year) lowers its cost. The flip side: the plants also make bulk spirit that is sold at thin margins (Non-IMFL), and the FY23 build-out met a grain spike that cut EPS 16%. With the plants built, the investment case is now about brands, not capacity.` },
  ],
};

module.exports = { pa, regular, capacity };
