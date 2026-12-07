// JSW Cement report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./JSWCEMENT.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, OWN, MULT, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, bld, shares, Q1, nd27, sectorMv, pc1, half, atMult, C } = X;
const volSep = (bld[1].vol + bld[2].vol) / 2;
const perK = v => n0(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const move = price < buyBelow ? 'already in BUY territory' : price > sellAbove ? 'already in SELL territory' : `a fall below ~₹${n0(buyBelow)} would make it a BUY; a rise above ~₹${n0(sellAbove)} a SELL`;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real GGBS niche and a credible North entry, priced about right for a de-rated sector with stretched leverage; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's dominant GGBS producer (~84% share, slag from JSW Steel), a South-and-East cement business that has just entered the North, a plan to go from 24.1 to 43.5 MTPA by FY30 for ~₹7,500 cr, net debt of ~3x EBITDA, and EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, below JSW's own forward EV/EBITDA median since Oct-2025 (${n1(OWN.med)}x). Cement peers trade ${pc1(sectorMv)} against their own medians over the same year; applying that gives ${MULT.base}x Sep-28E EBITDA (₹${n0(ebSep)} cr), less net debt of ₹${n0(nd27)} cr at Sep-27E: {{dcf.tp|inr}} ({{dcf.upside|chg}}), ${rating}. The street (median ₹${n0(medTp)}) uses 13-14x FY28E.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium', move],
      ['Nagaur at North margins from H2FY27 (EBITDA per tonne back above ₹950 company-wide)', 'Medium', `Each ₹100/t ≈ ₹${n0(100 * volSep / 10)} cr of Sep-28E EBITDA (₹${perK(100 * volSep / 10)} a share)`],
      ['GGBS back to double-digit growth', 'Medium', 'RMC activity in Mumbai, Pune, Bengaluru; slag availability at Dolvi'],
      ['Cement sector re-rates back to its medians', 'Medium', `Without the sector move, ${half(OWN.med)}x gives ~₹${n0(atMult(half(OWN.med)))} on our EBITDA`],
      ['Capex paced to keep net debt under 3x', 'Medium', 'Central India decision; equity or asset sales (JSW One stake listing)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['North stays a price-taker: incumbents add capacity in Rajasthan and Haryana', 'Medium-High', 'Margins below ours; our bear case gives {{scen.bear.tp|inr}}'],
      ['Slag price reset by JSW Steel (every 2.5 years from Oct-2024) or slag shortfalls (Dolvi, Q4FY26)', 'Medium', 'Hits the highest-margin line; a related-party decision'],
      ['Leverage: net debt above the board\'s 3x ceiling on our numbers (~3.4-3.6x in FY27-28E)', 'Medium', 'Capex delays or an equity raise; ~₹42 a share of net debt already'],
      ['Fuel and packing stay high after the West Asia war', 'Medium', 'Fuel ₹1.80/Mcal in Q1FY27 vs ₹1.49'],
      ['Shiva Cement keeps losing money; more parent loans', 'Medium', `₹125.5 cr loss in FY26; ₹303 cr of loans from JSW Cement`],
      ['Incentive slippage (Rajasthan accounting; West Bengal revocation)', 'Low-Medium', '~₹50 cr a year at stake in Rajasthan'],
      ['Overhang: 72% promoter holding, free float 28%; the UAE JV investor\'s exit', 'Low-Medium', 'Liquidity and possible group transactions'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would be buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers.`,
      `**This is mostly a multiple call.** Our FY28E EBITDA sits inside the street's range; the gap to the street's ~₹${n0(medTp)} is the multiple (13-14x vs our ${MULT.base}x). Each 1x is ~₹${n0(ebSep / shares)} a share.`,
      `**What would change our mind:** a full quarter of North EBITDA at or above the South's, GGBS growth back above 10%, or capex paced so net debt stays under 3x (Q1FY27 operating EBITDA was ₹${n0(Q1.opEbitdaPerT)}/t).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'GGBS market share', v: '~84%', d: 'FY26, company estimate; 5.78 MT sold' },
      { k: 'Operating EBITDA per tonne', v: `₹${n0(Q1.opEbitdaPerT)}`, d: 'Q1FY27; ₹979 without the North; FY26 ₹888' },
      { k: 'Net debt ÷ EBITDA', v: `${C.q1fy27.netDebtToEbitda}x`, d: 'Jun-2026 (company); board ceiling 3x' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own median since Oct-2025 ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MTPA / MT', 'Million tonnes per year (capacity) / million tonnes.'],
      ['Clinker', 'The intermediate product made by burning limestone in a kiln; ground with gypsum and slag or fly ash to make cement. Most of cement\'s fuel use and CO2 comes from clinker.'],
      ['Blast-furnace slag', 'A by-product of iron-making in a blast furnace; when quenched with water it becomes granulated slag.'],
      ['GGBS', 'Ground granulated blast-furnace slag: dried and finely ground slag, used to replace part of the cement in concrete.'],
      ['OPC / PSC / composite cement', 'Ordinary Portland cement (mostly clinker) / Portland slag cement (clinker + slag) / clinker blended with slag and fly ash.'],
      ['Clinker factor', 'Clinker as a share of cement made; lower means less fuel and CO2 per tonne.'],
      ['RMC', 'Ready-mix concrete, mixed in a plant and delivered to site in trucks; the main user of GGBS.'],
      ['Grinding unit', 'A plant that grinds clinker (and slag) into cement near the market; it has no kiln.'],
      ['Integrated plant', 'A plant with its own limestone mine, kiln and cement mill (e.g. Nandyal, Nagaur).'],
      ['Realisation', 'Price per tonne after GST and discounts.'],
      ['Trade / non-trade', 'Bags sold through dealers to individual builders / bulk sales to projects and RMC (lower prices).'],
      ['CCPS', 'Compulsorily convertible preference shares: issued in 2021 to Apollo-linked AP Asia, Synergy Metals and SBI, carried as a liability at fair value and converted into shares before the IPO.'],
      ['Operating EBITDA per tonne', 'Company operating profit before depreciation, other income and the JV share, divided by tonnes sold (cement + GGBS + clinker).'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own median multiple over the same window as ours.'],
      ['Minority interest', 'The share of a subsidiary owned by outside shareholders (33.77% of Shiva Cement).'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY23': 'Fuel spike; Screener also books ~₹134 cr of CCPS fair-value loss in costs (company operating EBITDA ₹816 cr).',
  'ebitda@FY24': 'Company operating EBITDA ₹1,099 cr (₹877/t); Screener lower by the CCPS charge.',
  'ebitda@FY25': 'Weak cement prices; company ₹864 cr; Screener also deducts the CCPS charge (₹150.5 cr) and JV loss (₹98.5 cr).',
  'pat@FY25': 'Loss after ₹150.5 cr CCPS charge and ₹98.5 cr JV loss.',
  'ebitda@FY26': '+44% (company basis): volume +11%, cement price up, costs down; Nagaur from 30-Mar-2026.',
  'otherIncome@FY26': 'Includes the ₹1,504.5 cr exceptional charge (₹1,466 cr on CCPS conversion) netted by Screener; normal other income ₹183 cr incl. ₹54 cr one-off gain and ₹31 cr JV share.',
  'pat@FY26': 'Loss to owners after the CCPS charge; adjusted PAT ₹668 cr; Q4 includes a ₹211 cr deferred-tax write-back.',
  'eps@FY26': 'On 136.34 cr shares after the CCPS conversion and the IPO (Aug-2025).',
  'capex@FY26': '₹1,962 cr: Nagaur integrated plant, Sambalpur grinding unit, renewables.',
  'ebitda@Q1FY27': 'North start-up: ~₹40 cr loss incl. ₹33 cr marketing; ex-North ₹979/t.',
  'otherIncome@Q1FY27': 'Includes ~₹55 cr from JSW One (13.56% JV) and ₹12.7 cr Fujairah JV share.',
  'sales@FY27E': 'GAM: cement +28% with Nagaur, GGBS +6%, RMC ₹850 cr.',
  'ebitda@FY28E': 'GAM: ₹980/t as Nagaur scales and fuel eases; new grinding units start.',
  'capex@FY27E': 'GAM: ~₹2,300 cr guided (FY28 ~₹2,000-2,200 cr).',
};

module.exports = { risks, glossary, statementNotes };
