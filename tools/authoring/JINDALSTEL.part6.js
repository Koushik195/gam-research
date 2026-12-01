// Jindal Steel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JINDALSTEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1 } = X;
const stEbM = X.medOf(X.ST.filter(s => s.ebitda?.FY28E).map(s => s.ebitda.FY28E)), stUp = Math.round((stEbM / F.ebitda[1] - 1) * 100);
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the plant is built and the ramp-up is real, but the price already assumes the savings land; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** 15.6 MTPA of integrated steelmaking capacity that sold 8.68 MT last year, a niche in rails, plates and structurals, captive ore and coal, a slurry pipeline about to start, net debt of ~₹16,000 cr (1.7x EBITDA), and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers as volumes rise ~40% in three years.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, above the stock's own forward median (${n1(OWN.med)}x), on EBITDA that already assumes ₹12,500 a tonne, more than Jindal earned in FY25 or FY26. Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr) less net debt gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) uses 7-9x on ~${stUp}% more EBITDA: it is paying up front for ₹14,000-17,000 a tonne.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} stays HOLD; below ~₹${n0(buyBelow)} it is a BUY on our rule`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY on today's numbers`],
      ['EBITDA per tonne holds ~₹13,000+ through FY28 (savings land and spreads hold)', 'Medium', `Each ₹1,000/t ≈ ₹${n0(1000 * bld[1].vol / 10)} cr of FY28E EBITDA (₹${perK(1000 * bld[1].vol / 10)} a share)`],
      ['Faster ramp-up: BF-2 at 13,000 t/day by Dec-2026, DRI-2 on time, sales at the top of guidance (11 MT)', 'Medium', 'Quarterly sales vs ~2.8 MT a quarter needed for 10.5 MT'],
      ['Slurry pipeline commissioned and ~₹700/t saving visible', 'Medium-High', 'Q2-Q3FY27 cost per tonne'],
      ['A stable leadership team that delivers the 18-20% ROCE hurdle', 'Low-Medium', 'ROCE (7% in Q1FY27)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Imports return as the safeguard duty steps down (11.5% to Apr-2027, 11% to Apr-2028); India was a net importer in Q4FY26 and Q1FY27', 'Medium-High', 'HRC back toward import parity; our bear case (~₹10,500/t) gives {{scen.bear.tp|inr}}'],
      ['Ramp-up slips (metallics shortage, BF-2 below rating, pipeline delays)', 'Medium', `Each 1 MT of FY28E volume ≈ ₹${n0(bld[1].ept / 10)} cr of EBITDA (₹${perK(bld[1].ept / 10)} a share)`],
      ['Coking coal spikes (Middle East conflict, Australian supply)', 'Medium', 'Each US$10/t ≈ ₹700/t of steel (GAM estimate)'],
      ['Management turnover continues', 'Medium', 'Third leadership team since Jul-2025; execution and credibility risk'],
      ['Related-party dealings and promoter-group projects (Jharkhand MoU; purchases from group companies)', 'Medium', 'Value leakage; governance discount'],
      ['Overseas subsidiaries need more support (JSML negative net worth ₹5,379 cr; Australian closure costs)', 'Low-Medium', 'Further write-offs; cash to subsidiaries'],
      ['New capex beyond ₹7,000-10,000 cr a year (Patratu blast furnace, new mines)', 'Low-Medium', 'Free cash flow stays thin; deleveraging stalls'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers; above ~₹${n0(sellAbove)} the rule would say SELL.`,
      `**This is a margin call, not a volume call.** Our volumes are close to the street; our FY28E EBITDA per tonne (₹${n0(bld[1].ept)}) is well below it (₹13,300-16,900). Each 0.5x on the multiple is ~₹${n0(0.5 * ebSep / shares)} a share.`,
      `**What would change our mind:** two or three quarters above ₹13,000 a tonne at ~2.8-3.0 MT a quarter once the pipeline and DRI-2 run, or a lower price. Q1FY27 was ₹${n0(Q1.adjEbitdaPerT)} on 2.23 MT.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Capacity vs sales', v: '15.6 MTPA / 8.7 MT', d: 'FY26; 10.5-11 MT guided for FY27' },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.adjEbitdaPerT)}`, d: 'Q1FY27; FY23-26 average ~₹12,100' },
      { k: 'Net debt', v: '₹15,927 cr', d: 'Jun-2026; 1.71x LTM EBITDA' },
      { k: 'Price ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['HRC / TMT', 'Hot-rolled coil (the benchmark flat product) / thermo-mechanically treated reinforcement bars (the benchmark long product).'],
      ['Flats / longs', 'Sheet, coil and plate / bars, rods, rails and sections.'],
      ['BF / BOF / EAF', 'Blast furnace (makes hot metal from ore and coke) / basic oxygen furnace (turns hot metal into steel) / electric arc furnace (melts scrap and DRI).'],
      ['DRI / HBI', 'Direct reduced iron (iron made from ore with gas or coal, without a blast furnace) / hot briquetted iron, a compacted form of DRI.'],
      ['Metallics', 'Iron inputs for steelmaking (hot metal, DRI, HBI, scrap). Jindal\'s steel shops can make more than its iron units supply.'],
      ['Q&T plates', 'Quenched and tempered plates: heat-treated high-strength plates for defence, mining and heavy engineering.'],
      ['Slurry pipeline', 'A pipe that carries iron-ore fines mixed with water from the mines (Barbil) to the plant (Angul), replacing rail and road.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes of steel sold; "adjusted" excludes one-off FX.'],
      ['Safeguard duty', 'A temporary import duty to protect an industry from a surge in imports: on flat steel in India, 12% / 11.5% / 11% to Apr-2028.'],
      ['CWIP', 'Capital work in progress: assets being built, on the balance sheet but not yet earning.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (~11.9% here).'],
      ['JSML', 'Jindal Steel (Mauritius) Ltd, the holding company of the overseas mining subsidiaries.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY18': '+54%: higher steel volumes and prices (Screener; group still included Jindal Power).',
  'sales@FY19': '+41%: higher volumes and prices.',
  'sales@FY22': '+48%: record steel prices.',
  'sales@Q4FY26': '+23% YoY: 2.62 MT sold as Angul ramped up.',
  'sales@Q1FY27': '+26% YoY: volume +17%; realisation up ~₹7,500/t QoQ.',
  'ebitda@FY16': 'Steel downturn; losses every year FY15-FY20.',
  'ebitda@FY17': 'Partial recovery in steel prices.',
  'ebitda@FY18': 'Recovery in prices and volumes.',
  'ebitda@FY19': 'Recovery continued.',
  'ebitda@FY21': '+92%: steel prices surged in H2FY21.',
  'ebitdaMargin@FY16': 'Steel downturn.',
  'ebitdaMargin@FY17': 'Partial recovery.',
  'ebitdaMargin@FY21': '38%: steel price surge.',
  'ebitdaMargin@FY22': '30%: record prices, but costs caught up.',
  'ebitdaMargin@FY23': '19%: prices off the peak.',
  'pat@FY16': 'Loss of ₹3,087 cr: high debt and depreciation.',
  'pat@FY19': 'Loss of ₹2,412 cr incl. ₹1,485 cr exceptional items (Screener).',
  'pat@FY20': 'Loss narrowed to ₹400 cr.',
  'pat@FY21': 'Back to profit (₹4,267 cr) on the price surge.',
  'pat@FY23': 'Lower EBITDA; ₹559 cr exceptional items.',
  'pat@FY24': 'No material exceptional items.',
  'ebitda@FY22': 'Peak: ~₹20,400/t; record steel prices.',
  'pat@FY22': 'Jindal Power sold after year-end (31-May-2022).',
  'ebitda@FY23': 'Prices off the peak: ~₹12,900/t.',
  'pat@FY25': 'After ₹1,229 cr of exceptional items.',
  'ebitda@FY26': 'Includes ₹561 cr FX gain; adjusted ₹9,099 cr (₹10,482/t).',
  'pat@FY26': 'After ₹871 cr exceptional (Australian mine ₹834 cr).',
  'capex@FY26': '₹9,574 cr: BF-2, BOF-3, CRM, power plant.',
  'ebitda@Q3FY26': 'Low: ₹6,981/t.',
  'ebitda@Q1FY27': '₹11,937/t despite a BOF relining shutdown.',
  'sales@FY27E': 'GAM: 10.5 MT (guidance 10.5-11.0) at ₹68,500/t.',
  'ebitda@FY28E': 'GAM: ₹12,500/t on 12.0 MT.',
  'capex@FY27E': 'Guidance ~₹8,500 cr.',
};

module.exports = { risks, glossary, statementNotes };
