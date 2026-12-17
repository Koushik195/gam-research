// Finolex Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./FINPIPE.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, n2, pc1, price, mcap, MULT, CO, SOTP, altTp, rating, buyBelow, sellAbove, medTp, Q1, sector, stakeMkt, stakePs, P } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;
const B = SOTP.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cheap stock for good reasons; ${rating} on the house multiple`,
  blocks: [
    { callout: `**What you are buying:** India's only large pipe maker with its own PVC plant, a farm brand built since 1981, 520,000 t of pipe capacity at 64% use, no net debt, ₹${n0(Q1.netFreeCash)} cr of net free cash and a 14.51% stake in Finolex Cables worth ₹${n0(stakeMkt)} cr at market. Against that: share loss, an agri-heavy mix and a profit set by a commodity spread.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS; ${n1(X.coreSepNow)}x Sep-28E core EPS after taking out the stake at market less 20%; and ~₹${n0(mcap - stakeMkt - Q1.netFreeCash)} cr for the operating business once the stake (at market) and the cash are taken out. Our target needs core EPS of ₹${n2(B.coreEps)} in the year to Sep-2028 (FY26: ₹${n2(9.65 - 17.75 / 62.07)}) and ${MULT.base}x.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume back to growth', 'Medium', 'Q2FY27 results (due by mid-November 2026): flat or better volume year on year after July\'s "best month"'],
      ['A use for the cash', 'Low', 'A special dividend or buyback from the ₹2,636 cr; even half returned would be ~₹21 a share'],
      ['PVC protection extended', 'Medium', 'MIP extended beyond six months or an anti-dumping duty: a steadier spread'],
      ['A settlement on the cross-holding', 'Low', 'Would let the market value the Finolex Cables stake closer to market'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The PVC-EDC spread closes', 'Medium', 'FY23 showed EBITDA can fall 71% in a year; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n2}}'],
      ['Share loss continues', 'Medium', `Each 1% of FY28E volume is ~₹${n0(F.sales[1] / 100)} cr of revenue; volume fell for four quarters to Q1FY27`],
      ['Finolex Cables falls', 'Medium', `The stake is ₹${n1(stakePs)} of our target; Finolex Cables rose ~87% from Mar-2026 to 30-Sep-2026, and a 30% fall would cut ~₹${n0(stakePs * 0.3)} a share`],
      ['Governance', 'Ongoing', 'The cash stays idle, pay keeps rising, or the cross-holding fight escalates'],
      ['The market keeps pricing Finolex on its own de-rating', 'Medium', `On its own five-year move (not allowed by §7c) the value is ₹${altTp.ownMove}, about today's price`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on two things:** the sector move (core median ${n1(CO.med)}x × ${pc1(sector)} = ${MULT.base}x, not Finolex's own −44% de-rating) and the stake (₹${n1(stakePs)} a share at market less 20%). Plain P/E on reported EPS gives ₹${altTp.plainRep}; the street median is ₹${n0(medTp)}.`,
      `**Biggest swing factors:** the core multiple (each 1x is ~₹${n1(B.coreEps)} a share), the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}) and the Finolex Cables price.`,
      `**Price levels:** the rule gives HOLD below ~₹${n0(sellAbove)} and BUY below ~₹${n0(buyBelow)} on today's target.`,
      '**What we would do:** buy in size only with a view on PVC. The stock prices in the share loss and the governance; the upside comes from the spread holding, volume returning to flat-to-up, and the stake. The cash is an option the owners have not shown they will exercise.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 volume', v: `${n1(Q1.volumeYoY)}%`, d: '67,699 t; industry ~−8-10%' },
      { k: 'EPS before land gains', v: '₹4.04-11.89', d: 'FY21-FY26 range' },
      { k: 'Stake + net cash', v: `${n0((stakeMkt + Q1.netFreeCash) / mcap * 100)}%`, d: 'of the market value' },
      { k: 'Core P/E, Sep-28E', v: `${n1(X.coreSepNow)}x`, d: `own core forward median since 2021: ${n1(CO.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PVC / CPVC', 'Polyvinyl chloride, the main pipe resin; chlorinated PVC, for hot-water plumbing'],
      ['EDC / VCM', 'Ethylene dichloride and vinyl chloride monomer, the raw materials for PVC'],
      ['PVC-EDC delta', 'The PVC price less the EDC price (US$ a tonne): the resin plant\'s spread'],
      ['MIP', 'Minimum import price: a floor on the price of imported PVC, for six months from mid-July 2026'],
      ['Inventory gain / loss', 'Profit or loss from selling goods made with raw material bought at a different price than today\'s'],
      ['Destocking', 'Dealers running down their stock, usually when prices are falling'],
      ['Agri / non-agri', 'Pipes for irrigation and farm water vs plumbing, sewage and building pipes'],
      ['Net free cash', 'The company\'s measure: cash and liquid investments less borrowings, excluding strategic stakes'],
      ['FVOCI', 'Fair value through other comprehensive income: how the Finolex Cables stake is carried'],
      ['MoU', 'Memorandum of understanding: here, the 2011 agreement between FIL and FCL on how each votes its cross-holding'],
      ['Core EPS', 'EPS before land gains, less the Finolex Cables dividend per share'],
      ['SOTP', 'Sum of the parts: valuing each part separately and adding them up'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF / ROE / ROCE', 'Discounted cash flow; return on equity; return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '28.6%: PVC boom; resin segment profit ₹696 cr.',
  'otherIncome@FY22': 'Includes the ₹376 cr land gain (Screener shows it in other income).',
  'pat@FY22': '₹315 cr after-tax land gain inside; ₹736 cr without it.',
  'ebitdaMargin@FY23': '6.7%: PVC collapse; resin profit ₹92 cr.',
  'pat@FY23': '−76%: trough year under our rule.',
  'otherIncome@FY25': 'Includes the ₹417 cr Chinchwad land gain.',
  'pat@FY25': '₹333 cr after-tax land gain inside; ₹467 cr without it.',
  'ebitdaMargin@FY26': '16.5%: incl. ₹35-40 cr Q4 inventory gain (CFO).',
  'cfo@FY26': '₹192 cr: inventory up ₹244 cr.',
  'eps@FY27E': 'Margin back to 13% from 16.5%; volume flat.',
  'opm@Q2FY25': '1.3%: EBITDA ₹11 cr, the low of the series.',
  'opm@Q4FY26': '25.3%: PVC spike in March, ₹35-40 cr inventory gain.',
  'sales@Q1FY27': '−15%: volume −26.5% (destocking after April\'s PVC fall).',
};

module.exports = { risks, glossary, statementNotes };
