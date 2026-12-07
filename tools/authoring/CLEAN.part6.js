// Clean Science report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./CLEAN.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, n2, price, MULT, ALT, PE, PEB, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sectorO, pc1, tpAt, mv } = X;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * 0.755 / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: ${rating} on the house rule, but our target is ${Math.round((X.V.tp / medTp - 1) * 100)}% above the street's`,
  blocks: [
    { callout: `**What you are buying:** one of India's most profitable chemical franchises (a 42% EBITDA margin in its legacy molecules, no debt, ~₹430 cr of cash) whose old products have stopped growing and face cheaper Chinese and new Indian supply, plus a young HALS business that is growing fast (₹${n0(Q1.cfclRevenue)} cr of outside sales in Q1FY27) at a 15% margin. Group EPS should grow ~${Math.round(X.epsCagr)}% a year to FY29E, from a weak FY26.` },
    { callout: `**What you are paying:** ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS. Since January 2022 the stock's median forward P/E is ${n1(PE.med)}x; since the August 2025 promoter sale, ${n1(PEB)}x. Specialty-chemical peers trade ${pc1(sectorO)} below their own medians since 2022, which takes the house multiple to ${MULT.base}x and the target to {{dcf.tp|inr}}. **The caveat:** every broker values the stock at 22-32x FY28E, the EV/EBITDA and DCF cross-checks give ₹${n0(mv('ev').value)} and ₹${n0(mv('dcf').value)}, and the post-break window gives ~₹${n0(tpAt(ALT.postBreak))}. Our rating rests on the house window, and we say so plainly.` },
    { exhibit: { type: 'table', title: 'What would make us more confident in the upside', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Legacy revenue grows again', 'Medium', 'Standalone sales back above ₹220 cr a quarter; Kemin volumes from Q3FY27; MEHQ prices hold'],
      ['CFCL margin into the 20s', 'Medium', 'HALS mix, NOR HALS from Q3FY27, HQ/catechol utilisation above 30%; CFCL EBITDA above ₹20 cr a quarter'],
      ['Chemical sector re-rates', 'Low-medium', 'Peers trade ~30% below their medians since 2022; a recovery lifts our multiple mechanically'],
      ['Anti-dumping duty on HALS UV-770', 'Unknown', 'DGTR investigation started Sep-2025'],
      ['A lower price', '–', `Below ~₹${n0(buyBelow)} the rule gives BUY (it already does); above ~₹${n0(sellAbove)}, SELL`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['MEHQ and BHA price war', 'Medium-high', 'Chinese HQ-route MEHQ and new Indian vapour-phase capacity; each point of legacy margin is ~₹0.6 of FY28E EPS; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}'],
      ['Customer loss', 'Medium', 'FY26 showed it: one 4-MAP account went in-house in China. Top four legacy products are still ~60% of sales'],
      ['HALS stays a low-margin business', 'Medium', 'BASF, Sabo, Rianlon and Suqian Unitechem are larger; ~₹850 cr invested in CFCL earned ~₹3 cr of EBITDA in FY26'],
      ['Single-site and supply-chain risk', 'Medium', 'All plants at Kurkumbh; Q1FY27 lost ~2 weeks of output to one supplier\'s shutdown; labour shortages delayed PC-2'],
      ['Input costs and the rupee', 'Medium', 'Phenol, acetone and ammonia are crude-linked; Indian costs rose faster than China\'s in 2026; ~60% of revenue exported'],
      ['Valuation regime', 'High', `If the market keeps paying the post-break ${n1(PEB)}x, our target is ~₹${n0(tpAt(ALT.postBreak))}, below today's price (a SELL on that window)`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rating comes from the house rule, not from conviction that the old multiple returns.** The own-history median (${n1(PE.med)}x) was formed when Clean Science grew fast at a 45% margin with no new rivals. On the post-break window alone the same method gives ~₹${n0(tpAt(ALT.postBreak))}; the street's 22-32x on our EPS gives ₹${n0(25 * F.eps[1])}-${n0(32 * F.eps[1])}.`,
      '**This is a multiple call, not an earnings call.** Our EPS is in line with the street (FY28E consensus ~₹31). If you believe the August 2025 sale and Chinese competition reset the stock for good, treat the post-break value as the realistic one.',
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      '**Owners of the stock** hold a debt-free, cash-generative company at a valuation already near the street\'s. We would hold through FY27 and judge on two numbers: legacy quarterly revenue and CFCL margin.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Legacy EBITDA margin', v: '43%', d: 'FY26 standalone; 42.7% in Q1FY27 (deck)' },
      { k: 'HALS share of sales', v: '22%', d: 'Q1FY27; ~1,000 t a quarter' },
      { k: 'Promoter stake', v: '51.3%', d: 'Jun-2026; 75% before the Aug-2025 sale' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2022: ${n1(PE.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: `bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}} · street ₹${n0(medTp)}` },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['MEHQ', 'Monomethyl ether of hydroquinone: added to acrylic acid and its esters to stop them polymerising in storage'],
      ['BHA / BHT / TBHQ', 'Antioxidants that keep fats in feed and food from going rancid'],
      ['AP', 'Ascorbyl palmitate: a fat-soluble form of vitamin C used in infant food and cosmetics'],
      ['Anisole / guaiacol / veratrole', 'Building-block aromatics for perfumes, MEHQ, BHA, cough-syrup drugs, vanillin and crop chemicals'],
      ['4-MAP', '4-methoxy acetophenone: raw material for avobenzone, a UV filter in sunscreens'],
      ['DCC', 'Dicyclohexyl carbodiimide: a reagent used to make anti-retroviral drugs'],
      ['HQ', 'Hydroquinone: a large commodity chemical; Chinese makers use it to make MEHQ by a different route'],
      ['HALS / NOR HALS', 'Hindered amine light stabilisers: additives that protect plastics from sunlight; NOR (alkoxy) HALS are a premium grade for harsh uses such as agricultural films'],
      ['Catalytic / vapour-phase route', 'A process in which a catalyst drives the reaction continuously in the gas phase, with fewer steps and less waste than batch chemistry'],
      ['CFCL', 'Clean Fino-Chem Ltd, the 100% subsidiary that makes HALS and all new products'],
      ['Standalone / consolidated', 'The parent company alone / the parent plus its subsidiaries'],
      ['DGTR / anti-dumping', 'India\'s trade-remedies authority / an extra import duty on goods sold below fair value'],
      ['IPO / OFS / block deal', 'Initial public offering / offer for sale by existing holders / a large negotiated trade on the exchange'],
      ['EBITDA', 'Profit before interest, tax, depreciation and other income'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own medians over the same window on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock, which makes a long-run median less representative'],
      ['DCF / ROE / ROCE', 'Discounted cash flow / return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+34%: post-Covid demand and new capacity (MEHQ, guaiacol, BHA +50%).',
  'sales@FY23': '+37%: price spike in its molecules after Covid-era shortages; record profit.',
  'sales@FY24': '−15%: prices normalised; HALS started in Unit III.',
  'dep@FY25': '+50%: Clean Fino-Chem\'s HALS plant (commissioned Mar-2024) depreciated for a full year.',
  'sales@FY26': '−1%: standalone −12% (4-MAP customer lost, Chinese MEHQ pricing), CFCL outside sales ₹45 cr to ₹142 cr.',
  'ebitda@FY26': 'Includes ~₹11 cr of directors\' bonus written back in Q4FY26.',
  'pat@FY26': '−13%: lower legacy sales and higher depreciation.',
  'sales@FY27E': 'CFCL roughly doubles on HALS (₹250-300 cr guided); legacy +3%.',
  'ebitdaMargin@FY27E': 'Legacy 42%, CFCL 15% (Q1FY27 levels).',
  'opm@Q3FY26': 'Standalone margin 40.3%: low offtake and pricing; CFCL at breakeven.',
  'opm@Q4FY26': 'Helped by the ~₹11 cr bonus write-back (employee cost 1.5% of sales).',
  'otherIncome@Q1FY27': '₹22 cr vs ₹3-13 cr a quarter in FY26; composition not disclosed.',
  'sales@Q1FY27': '+10%: record; HALS ~22% of sales; standalone −6% after a two-week input shortage.',
};

module.exports = { risks, glossary, statementNotes };
