// Astral report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./ASTRAL.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, LINES, n0, n1, n2, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, tpAt, Q1, sector, mv } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerPp = pp => MULT.base * (F.sales[1] + F.sales[2]) / 2 * pp / 100 * tax / F.shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a quality franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple, with a big flag`,
  blocks: [
    { callout: '**What you are buying:** India\'s CPVC plumbing pioneer and the brand plumbers ask for: 263,030 t of plumbing sales in FY26 at a 19.6% segment margin, 417,640 t of capacity with room to grow, its own CPVC resin from Q4FY27, an adhesives business growing 15-25% a year, a paints option, net cash and a founder who still runs it.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for a company whose EPS was ₹20.33 in FY24 and ₹19.97 in FY26. Our target needs EPS of ₹${n2(epsSep.base)} in the year to Sep-2028 (${n0((Math.pow(F.eps[2] / 19.97, 1 / 3) - 1) * 100)}% a year from FY26) and ${MULT.base}x. The street's 48-55x on our EPS gives ₹${n0(tpAt(48))}-${n0(tpAt(55))}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume at the top of guidance', 'Medium', 'Q2FY27 results (due by mid-November 2026): plumbing volume growth of 20%+ would put 15% for the year in reach; management may raise guidance'],
      ['CPVC resin plant on time', 'Medium', 'Construction finished by Dec-2026, trials in Q4FY27, a plumbing margin above 19% in FY28'],
      ['Paints and UK turn profitable', 'Medium', 'UK at 8-10% margin for FY27; paints at a low single-digit margin with 20-25% growth'],
      ['Stable PVC', 'Medium', 'MIP extended or an anti-dumping duty; no repeat of a sharp monthly fall'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['PVC falls again after the MIP lapses', 'Medium', 'Destocking plus an inventory loss: our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}'],
      ['Volume stays slow', 'Medium', `Each 1% of FY28E plumbing volume is ~₹${n0(LINES[1].pl / 100)} cr of revenue; Q1FY27 was flat`],
      ['CPVC resin plant late or below plan', 'Medium', 'A new chemical process for Astral; a two- or three-quarter delay pushes the margin step-up into FY29'],
      ['Capital goes to new adventures', 'Low-medium', 'Paints, acquisitions (DSS) or a revived demerger could absorb the free cash flow we forecast'],
      ['The market keeps Astral where it is', 'High', `The base case needs ${MULT.base}x; the stock has traded at ${n1(X.POST.min)}-${n1(X.POST.max)}x forward for a year. If it stays there, the 12-month window value is ₹${n0(tpAt(ALT.post12))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on Astral's own history.** ${MULT.base}x is Astral's forward median since 2021 (${n1(FM.median)}x) moved by the building-materials peers' ${X.pc1(sector)}. Most of that history was set when the market paid 75-100x forward; on the last 12 months' window the value is ₹${n0(tpAt(ALT.post12))}, the street median is ₹${n0(medTp)} and the DCF ₹${n0(mv('dcf').value)}. We flag this clearly: the rule's answer is well above every broker.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the margin (each point of EBITDA margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)} on today's target.`,
      '**What we would do:** own it for the earnings recovery, not for a return to 77x. The investment case that does not depend on the multiple is EPS growing ~25-30% a year to FY29 as the plants fill and the resin plant starts; at the street\'s 48-55x that alone is worth ₹1,700-2,000. The rule\'s target adds a re-rating we would not count on.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Plumbing tonnes FY21 → FY26', v: '+93%', d: '136,590 t to 263,030 t' },
      { k: 'EPS FY24 → FY26', v: '−2%', d: '₹20.33 to ₹19.97' },
      { k: 'Q1FY27 profit', v: '+52%', d: `plumbing margin ${n1(Q1.plMargin)}%, volume flat` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `own forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PVC / CPVC', 'Polyvinyl chloride, the main pipe resin; chlorinated PVC, which takes hot water and is used for plumbing inside buildings'],
      ['Compound / resin', 'Resin is the base polymer powder; compound is resin mixed with additives, ready to be extruded into pipe'],
      ['SWR', 'Soil, waste and rain-water drainage pipe'],
      ['PEX-Al-PEX', 'A multilayer pipe (cross-linked polyethylene with an aluminium layer)'],
      ['MIP', 'Minimum import price: a floor on the price of imported PVC (six months from mid-July 2026)'],
      ['Inventory gain / loss', 'Profit or loss from selling goods made with resin bought at a different price than today\'s'],
      ['Destocking / restocking', 'Dealers running down (or building up) their stock, usually when prices fall (or rise)'],
      ['Realisation', 'Revenue divided by tonnes sold (₹ per kg)'],
      ['EBITDA per kg', 'Plumbing EBITDA divided by tonnes sold'],
      ['Segment EBITDA (company basis)', 'Astral\'s own segment profit, which includes other income allocated to the segments'],
      ['Demerger', 'Splitting a business into a separately listed company owned by the same shareholders'],
      ['Bonus issue', 'Free shares to existing holders (1:3 = one new share for every three held); per-share figures are adjusted'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '20.1%: PVC boom and inventory gains.',
  'sales@FY22': '+38%: price-led as resins peaked; plumbing ₹225/kg.',
  'pat@FY23': '−6%: PVC fell; paints (Gem) losses; minority −₹16 cr.',
  'pat@FY24': '+19%: plumbing volume +24%.',
  'pat@FY25': '−4%: PVC soft, new plants under-used, UK and paints weak.',
  'pat@FY26': '+2% to owners: volume +15.8%, ₹22.6 cr exceptional items.',
  'otherIncome@FY26': 'Screener nets ₹22.6 cr exceptional items; AR other income ₹47.3 cr.',
  'capex@FY24': 'Peak build-out: Kanpur, Hyderabad, Dahej adhesives.',
  'capex@FY27E': '₹300-350 cr guided; incl. the CPVC resin plant.',
  'ebitdaMargin@FY28E': 'Captive CPVC resin (40,000 t) from Q4FY27.',
  'eps@FY27E': 'Q1 ₹4.47 (+48%); July volume +40%.',
  'opm@Q4FY26': '18%: Q4 is the peak season; plumbing volume +24%.',
  'sales@Q1FY27': '+16%: plumbing volume flat, realisation +10%; adhesives +25%.',
};

module.exports = { risks, glossary, statementNotes };
