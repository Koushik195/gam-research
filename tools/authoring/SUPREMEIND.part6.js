// Supreme Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./SUPREMEIND.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, LINES, n0, n1, n2, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, tpAt, Q1, sector, sotp, ASSOC } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good operator at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: '**What you are buying:** India\'s largest plastic-pipe maker by volume (607,487 t in FY26, 12-13% share), ~1 mn tonnes of piping capacity across the country, the widest product range, no debt and a 25% ROCE hurdle; plus packaging, industrial and furniture businesses and a 30.78% stake in Supreme Petrochem worth ~₹4,677 cr at market. A family-run company that has compounded volume ~10% a year.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for a company whose EPS was ₹77 in FY21 and ₹75 in FY26. Our target needs EPS of ₹${n2(epsSep.base)} in the year to Sep-2028 (${n0((Math.pow(F.eps[2] / 75.10, 1 / 3) - 1) * 100)}% a year from FY26) and ${MULT.base}x; the street's 35-40x gives ₹${n0(tpAt(35))}-${n0(tpAt(40))}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Piping volume near guidance', 'Low-medium', 'Q2FY27 results (due by mid-November 2026): piping volume growth above 20% would put +15% for the year in reach'],
      ['Stable PVC', 'Medium', 'MIP extended or anti-dumping duty; no repeat of a 30% monthly fall'],
      ['Profit per kg recovers', 'Medium', 'EBITDA/kg back above ₹23 for a full year without inventory gains; value-added share above 45%'],
      ['Sector re-rates', 'Medium', 'Building-materials peers back towards their five-year medians: our bull multiple is ' + MULT.bull + 'x'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['PVC falls again', 'Medium', 'Destocking plus an inventory loss (≥₹150 cr in FY25): our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}'],
      ['Volume stays slow', 'Medium', `Each 1% of FY28E piping volume is ~₹${n0(LINES[1].piping / 100)} cr of revenue; Q1FY27 −15%`],
      ['Supreme Petrochem normalises lower', 'Medium', `SPL at its FY26 profit (₹327 cr) would cut our FY27E-FY28E associate share (₹${ASSOC.map(n0).join(' / ')} cr) by ₹${n0(ASSOC[0] - 327 * 0.3078)} cr and ₹${n0(ASSOC[1] - 327 * 0.3078)} cr`],
      ['Over-capacity', 'Medium', '~1 mn t of piping capacity, ~65% used in FY26, another 100,000 t coming; competitors are adding too'],
      ['The market re-rates Supreme to the sector', 'Medium', `At ${MULT.base}x the value is {{dcf.tp|inr}}; at Supreme's trailing ${n1(X.P.SUPREMEIND.pe)}x it is roughly today's price`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the sector move.** ${MULT.base}x is Supreme's own forward median since 2021 (${n1(FM.median)}x) moved by the building-materials peers' ${X.pc1(sector)}. On the last 12 months' window the value is ₹${n0(tpAt(ALT.post12))} (HOLD); HSIE's SOTP method gives ₹${n0(sotp.value)}; the street median is ₹${n0(medTp)}.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's target.`,
      '**What we would do:** wait. Supreme is a well-run share-gainer, but at 33x Sep-28E EPS the price already assumes the volume guidance and steady PVC; the entry point is a PVC-driven sell-off, not the current level.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume FY21 → FY26', v: '+84%', d: '409k t to 754k t' },
      { k: 'EPS FY21 → FY26', v: '−2%', d: '₹77.0 to ₹75.1' },
      { k: 'Q1FY27 volume', v: `${n1(Q1.volumeYoY)}%`, d: `profit +${n1(Q1.patYoY)}% (SPL ₹73 cr)` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PVC / CPVC', 'Polyvinyl chloride, the main pipe resin; chlorinated PVC, for hot-water plumbing'],
      ['HDPE / PPR / DWC', 'High-density polyethylene pipe; polypropylene random copolymer pipe; double-wall corrugated drainage pipe'],
      ['MIP', 'Minimum import price: a floor on the price of imported PVC (US$766/t, six months from mid-July 2026)'],
      ['Inventory gain / loss', 'Profit or loss from selling goods made with resin bought at a different price than today\'s'],
      ['Destocking', 'Dealers running down their stock (buying less than they sell), usually when prices are falling'],
      ['Realisation', 'Revenue divided by tonnes sold (₹ per kg)'],
      ['EBITDA per kg', 'EBITDA divided by tonnes sold'],
      ['Value-added products', 'Supreme\'s own label for higher-value lines (CPVC, fittings, specialty films and others)'],
      ['Associate', 'A company in which Supreme holds 20-50% and books its share of profit (Supreme Petrochem, 30.78%)'],
      ['SOTP', 'Sum of the parts: valuing each part separately and adding them up'],
      ['Segment EBIT', 'Segment profit after depreciation, before corporate costs, other income, interest and tax'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '20.2%: PVC boom and inventory gains.',
  'sales@FY22': '+22%: price-led as resins stayed high.',
  'ebitdaMargin@FY23': '13.0%: PVC crash, inventory losses.',
  'pat@FY23': '−11%: margin squeeze; SPL share lower.',
  'pat@FY24': '+24%: margin back to 15.3% on +26% volume.',
  'ebitdaMargin@FY25': '13.7%: inventory loss of at least ₹150 cr.',
  'pat@FY26': 'Flat: volume +12%, ₹100-120 cr 9M inventory loss, ₹70-80 cr Q4 gain; ₹14.4 cr labour-code charge.',
  'capex@FY26': '₹815 cr cash capex; plus ₹302 cr for Wavin in investing cash flow.',
  'otherIncome@FY26': 'Includes ₹101 cr share of Supreme Petrochem profit.',
  'capex@FY27E': '~₹1,000 cr guided.',
  'otherIncome@FY27E': 'Treasury income plus SPL share (₹156 cr) grossed up for tax.',
  'eps@FY28E': 'SPL share falls back to ₹123 cr (our assumption).',
  'opm@Q4FY26': '17.7%: ₹70-80 cr inventory gain after PVC jumped 32% in March.',
  'sales@Q1FY27': '+4%: volume −14%, realisation +21%.',
  'otherIncome@Q1FY27': 'Includes ₹73 cr SPL share (₹25 cr a year earlier).',
};

module.exports = { risks, glossary, statementNotes };
