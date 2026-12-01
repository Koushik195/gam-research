// JSW Steel report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JSWSTEEL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, adjSep, fwdEvNow, fwdPe, bld, shares, JVADJ, Q1 } = X;
const perK = v => n1(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: India's best-placed steel grower, priced for spreads to stay near their high; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest steel capacity (~32 MTPA ex-JVs) with a credible path to 50 MTPA, 61% value-added sales, net debt cut to ~₹46,000 cr by the JFE deal, a 41.3% look-through of a 4.5 MTPA joint venture worth ~₹${n0(JVADJ.bull / shares)} a share at JFE's price, and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA (after taking out the JV stake and adding minorities): about the stock's own forward median (${n1(OWN.med)}x), on EBITDA that assumes ₹12,500/t, already well above the FY23-26 average. Our ${MULT.base}x Sep-28E adjusted EBITDA (₹${n0(adjSep)} cr) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}) uses similar multiples on ~11% more EBITDA.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(sellAbove)} (still HOLD) or ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY on today's numbers`],
      ['EBITDA per tonne holds ~₹14,000 through FY28 (safeguard extended or anti-dumping duties on China, Japan, Russia)', 'Medium', `Each ₹1,000/t ≈ ₹${n0(1000 * bld[1].vol / 10)} cr of FY28E EBITDA (₹${perK(1000 * bld[1].vol / 10)} a share)`],
      ['Dolvi Phase-III on time (Sep-2027) and fast ramp-up', 'Medium-High', 'FY28 volume vs our 31.5 MT'],
      ['Captive coking coal (Mozambique, BCCL linkage) earlier than CY28', 'Low-Medium', 'MdR EPC progress; linkage volumes'],
      ['JFE JV earns and expands (10 MTPA by 2030)', 'Medium', 'JV profit share; any listing or further stake sale would mark the value'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Imports return as the safeguard duty steps down (11.5% to Apr-2027, 11% to Apr-2028); India was a net importer in Q1FY27', 'Medium-High', 'HRC back toward import parity; our bear case (₹8,000-9,000/t) gives {{scen.bear.tp|inr}}'],
      ['Coking coal spikes again (Middle East conflict, Australian supply)', 'Medium', 'Each US$10/t ≈ ₹665/t of steel; JSW buys almost all its coal'],
      ['Capex overruns or a bigger plan (₹2.2 lakh cr for 62 MTPA, JV equity, mines)', 'Medium', 'Free cash flow stays negative; leverage back toward the 2.5x comfort level'],
      ['Related-party transactions and promoter-group mergers (BMM Ispat, Piombino)', 'Medium', 'Dilution if terms are rich; governance discount'],
      ['Equity issuance (₹7,000 cr QIP and NCDs with warrants approved in May-2026)', 'Low-Medium', '~2% dilution if launched near the price'],
      ['Overseas operations slip back into losses', 'Medium', 'US and Italy were loss-making for years before Q1FY27'],
      ['Industry capacity additions in flats (JSW, Tata, AM/NS, JSPL) outrun demand', 'Medium', 'Spreads compress from FY28'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** on today's numbers; above ~₹${n0(sellAbove)} the rule would say SELL.`,
      `**This is a margin call, not a volume call.** We are close to guidance on volumes; we are ~11% below the street on FY28E EBITDA because we assume EBITDA per tonne eases from Q1FY27's ₹${n0(Q1.adjEbitdaPerT)} to ₹12,000-12,500. Each 0.5x on the multiple is ~₹${n0(0.5 * X.opsSep / shares)} a share.`,
      '**What would change our mind:** evidence that spreads of ~₹14,000/t survive the safeguard step-down (prices hold through Q3-Q4FY27 with coal easing), or a fall in the price.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Steel sales', v: '28.6 MT', d: 'FY27 guidance; ~34.5 MT FY29E' },
      { k: 'Adjusted EBITDA per tonne', v: `₹${n0(Q1.adjEbitdaPerT)}`, d: 'Q1FY27; FY23-26 average ~₹9,800' },
      { k: 'Net debt', v: '₹46,157 cr', d: 'Jun-2026; 1.46x LTM EBITDA' },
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
      ['HRC / CRC', 'Hot-rolled coil (the benchmark flat product) / cold-rolled coil.'],
      ['TMT / longs', 'Thermo-mechanically treated reinforcement bars; long products (bars, rods, sections) as opposed to flats (sheet, coil).'],
      ['VASP', 'Value-added and special products: coated, cold-rolled, electrical steel, tinplate, special bars.'],
      ['CRGO / CRNO', 'Cold-rolled grain-oriented / non-oriented electrical steel, used in transformers and motors.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes of steel sold; "adjusted" excludes unrealised FX on long-term borrowings.'],
      ['Spread', 'Steel price less the cost of iron ore and coking coal per tonne of steel.'],
      ['Safeguard duty', 'A temporary import duty to protect an industry from a surge in imports: on flat steel in India, 12% / 11.5% / 11% to Apr-2028.'],
      ['BPSL', 'Bhushan Power & Steel; its Sambalpur plant is now JSW JFE Steel, a 50:50 joint venture with JFE.'],
      ['JVML', 'JSW Vijayanagar Metallics, a JSW subsidiary with its own 5 MTPA plant at Vijayanagar.'],
      ['Look-through', 'JSW\'s indirect economic share: 82.65% of Piombino Steel × 50% of the JV = 41.3%.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['SOTP', 'Sum of the parts: each business and stake valued separately, less net debt and minorities.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (11.7% here).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY20': 'EBITDA/t ₹7,968.',
  'ebitda@FY22': 'Peak: EBITDA/t ₹21,456; BPSL consolidated.',
  'sales@FY22': '+83%: prices and BPSL.',
  'ebitda@FY23': 'EBITDA/t ₹8,284: a trough year under our rule.',
  'pat@FY23': '₹4,144 cr to owners.',
  'ebitda@FY25': 'EBITDA/t ₹8,682; safeguard duty only from Apr-2025.',
  'pat@FY26': '₹22,316 cr incl. the ₹18,051 cr BPSL gain; ₹8,698 cr normalised (company).',
  'otherIncome@FY26': 'Screener adds ₹17,241 cr of exceptional items (BPSL gain less labour-code cost).',
  'pat@Q4FY26': '₹16,370 cr to owners: BPSL slump-sale gain.',
  'ebitda@Q1FY27': 'First quarter without BPSL; EBITDA/t ₹14,997.',
  'sales@FY27E': 'GAM: 28.6 MT (guidance) at ₹76,000/t; BPSL out.',
  'ebitda@FY28E': 'GAM: ₹12,500/t on 31.5 MT (Dolvi Phase-III from Sep-2027).',
  'capex@FY27E': 'GAM: guidance ₹22,000-24,000 cr.',
};

module.exports = { risks, glossary, statementNotes };
