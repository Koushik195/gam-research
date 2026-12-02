// Jindal Stainless report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JSL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, POST, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27 } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run market leader with real volume growth, priced for it already; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's largest stainless producer (2.57 MT sold in FY26, 4.2 MTPA melt incl. Indonesia), growing volume ~10% a year towards 3.3-3.5 MT by FY29, with net debt of ~0.5x EBITDA, ROCE around 20% and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n1(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers, about the stock's own forward median (${n1(OWN.med)}x since 2021; ${n1(POST.med)}x since the merger closed). Our ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less ₹${n0(nd27)} cr of net debt at Sep-27E, gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): ${rating}. The street (median ₹${n0(medTp)}, all Buy) uses similar multiples on EBITDA per tonne ₹1,000-3,500 higher than ours.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', `A ~${Math.round((1 - buyBelow / price) * 100)}% fall would make it a BUY on today's numbers`],
      ['Anti-dumping duty on China, Indonesia and Vietnam', 'Medium', `Each ₹1,000/t of spread ≈ ₹${n0(1000 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(1000 * volSep / 10)} a share)`],
      ['EBITDA per tonne holds at Q1FY27\'s ~₹22,900 through FY28', 'Low-Medium', 'H2FY27 guidance after Q2 results; nickel price'],
      ['Volume reaches 3.5 MT by FY29 (HRAP end-FY27, cold rolling 2.67 MTPA by FY28, Indonesian slabs)', 'Medium', 'Quarterly volume ~0.75-0.8 MT by FY28'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['No trade remedy; Chinese, Indonesian and Vietnamese imports keep prices at parity; QCO lapses further', 'Medium', 'EBITDA per tonne back to ~₹17,500-19,000 (FY25 level); our bear case gives {{scen.bear.tp|inr}}'],
      ['Nickel falls sharply (inventory losses, lower prices)', 'Medium', 'Spread squeeze for a quarter or two; NPI associate profit falls'],
      ['Energy supply shock again (LPG, propane, gas)', 'Low-Medium', 'Q1FY27 showed ~7% volume lost; PNG now reduces the risk'],
      ['Indonesian policy (ore benchmark, export bans, taxes) or partner disputes', 'Medium', 'Associates at book ₹1,180 cr; slab supply'],
      ['Maharashtra greenfield (eventual 4 MTPA) funded with debt at a poor point in the cycle', 'Low-Medium', 'Capex several times today\'s; not in our numbers'],
      ['De-rating towards the pre-2023 multiples (2.5-6x)', 'Low-Medium', `Our bear multiple (${MULT.bear}x) comes from those years`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is a margin call, not a growth call.** We agree with the street on volume; the gap to its targets is EBITDA per tonne (₹21,000 vs ₹22,000-24,500) and the higher company-basis EBITDA brokers use. Each ₹1,000/t is ~₹${perK(1000 * volSep / 10)} a share; each 0.5x on the multiple ~₹${n0(0.5 * ebSep / shares)}.`,
      `**What would change our mind:** an anti-dumping duty, or two more quarters at Q1FY27's ₹${n0(Q1.ebitdaPerT)} a tonne once nickel settles.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Sales volume', v: '2.57 MT', d: `FY26; ${n1(bld[2].vol)} MT FY29E` },
      { k: 'EBITDA per tonne', v: `₹${n0(Q1.ebitdaPerT)}`, d: 'Q1FY27; FY23-26 average ~₹20,300' },
      { k: 'Net debt ÷ EBITDA', v: '0.53x', d: 'Jun-2026, company basis' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT / kt', 'Million tonnes per year (capacity) / million tonnes / thousand tonnes.'],
      ['Stainless steel', 'Steel with at least ~10.5% chromium, which resists rust; nickel and molybdenum improve it further.'],
      ['200 / 300 / 400 series', 'Grade families: low-nickel austenitic (manganese instead of nickel) / nickel-bearing austenitic (e.g. 304, 316) / ferritic and martensitic (little or no nickel).'],
      ['Melt shop / EAF', 'Where scrap and alloys are melted and cast into slabs; JSL uses electric arc furnaces (EAF).'],
      ['HRAP / CRAP', 'Hot-rolled annealed and pickled / cold-rolled annealed and pickled: the finishing lines that turn hot coil into saleable products.'],
      ['NPI / RKEF', 'Nickel pig iron, a low-grade nickel alloy / rotary kiln electric furnace, the process that makes it from Indonesian laterite ore.'],
      ['Anti-dumping duty (ADD)', 'A duty on imports sold below their home price, set after an investigation by DGTR (Directorate General of Trade Remedies).'],
      ['QCO', 'Quality-control order: imports must carry Indian standard (BIS) certification; suspended for stainless steel until Mar-2027.'],
      ['CBAM', 'The EU\'s Carbon Border Adjustment Mechanism: a charge on the carbon content of imports into Europe.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes sold. We use Screener\'s basis (before other income); the company\'s figure is slightly higher.'],
      ['Associate', 'A company in which JSL holds a significant stake (here 49%) without control; only its share of profit is booked.'],
      ['EV/EBITDA', 'Market value plus debt, less cash and investments, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Regime break', 'A lasting change in how the market values a stock (here the re-rating after the 2023 merger), which makes a long history less representative.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity (12.2% here, about the cost of equity).'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': 'JSL after the 2015 restructuring (JSL Hisar split off).',
  'pat@FY16': 'Net loss ₹556 cr; corporate debt restructuring.',
  'pat@FY17': 'Back to a small profit.',
  'sales@FY22': '+169%: restated to include JSL Hisar (merger, appointed date 1-Apr-2020) and the stainless boom.',
  'ebitda@FY22': 'Peak: EBITDA/t ₹30,468 (merged, restated).',
  'pat@FY22': 'Restated merged profit; EPS ₹38.70 on the merged share count (Screener shows ₹58.59 on pre-merger shares).',
  'eps@FY22': 'Screener divides merged profit by pre-merger shares; restated EPS ₹38.70.',
  'ebitda@FY23': 'EBITDA/t ₹20,324: nickel fell, the boom faded.',
  'ebitdaMargin@FY23': 'Material cost 69% of sales (65% in FY22).',
  'pat@FY23': 'Merger effective 2-Mar-2023; shares 82.3 cr.',
  'cfo@FY24': 'Inventory released; Jajpur expansion done.',
  'ebitda@FY25': 'EBITDA/t ₹18,832: imports pressed prices.',
  'pat@FY26': '₹3,185 cr (+27%); EBITDA/t ₹21,365; PT Glory Metal consolidated from Jul-2025.',
  'cfo@FY26': 'Working capital and Indonesian consolidation.',
  'ebitda@Q1FY27': 'EBITDA/t ₹22,874 on 0.581 MT; gas shortage.',
  'sales@FY27E': 'GAM: 2.72 MT at ₹1,88,000/t (guidance +7-9% volume).',
  'ebitda@FY28E': 'GAM: 3.0 MT at ₹21,000/t.',
  'capex@FY27E': 'GAM: guidance ~₹2,600 cr.',
};

module.exports = { risks, glossary, statementNotes };
