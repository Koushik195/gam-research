// Finolex Cables report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./FINCABLES.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, CO, ALT, altTp, rating, buyBelow, sellAbove, SOTP, stakePs, sector, pc1, pc, Q1, coreSepNow, shares, medTp } = X;
const B = SOTP.base;
const perPp = MULT.base * (F.sales[1] + F.sales[2]) / 2 / 100 * 0.77 / shares; // 1 point of EBITDA margin on Sep-28E revenue

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a cable business priced for a fibre boom; ${rating} on the house multiple`,
  blocks: [
    { callout: `**What you are buying:** a sixty-year-old house-wire brand with flat wire volumes and a ~10% cable margin, a fibre business enjoying a global shortage (Q1FY27 EBIT ₹${n1(Q1.ccRes)} cr vs ₹1.3 cr a year earlier) and doubling capacity, ~₹2,600 cr of liquid treasury and a 32.39% stake in Finolex Industries worth ~₹${n0(stakePs / 0.8)} a share at market. No debt; a professional management team; a controlling family still in court with itself.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E standalone EPS, or ${n1(coreSepNow)}x Sep-28E core EPS after taking out the stake at market less 20%. Over the last five years the market paid a median ${n1(CO.med)}x for that core. Our SOTP gives {{dcf.tp|inr}}; even the street's own 24x core multiple with a 40% stake discount gives ₹${n0(altTp.street24)} on our EPS. The post-Q1 street median target is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Fibre stays tight', 'Medium', 'Q2-Q3FY27 communication-cables margin above 15%; 8 mn fkm sold out; data-centre and export orders'],
      ['House wire holds its ground', 'Medium', 'Building-wire volume back to high single digits; electrical-cables margin at 10.5% through Ultravolt\'s first year'],
      ['Capital allocation', 'Low', 'A buyback or special dividend from the ~₹2,600 cr treasury; an exit or restructuring of the FIL cross-holding'],
      ['Power cables and FMEG scale up', 'Low-medium', 'LV/HV share rising above 10% of electrical sales; FMEG toward ₹500 cr'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Fibre prices fall back', 'Medium-high', 'Global capacity responds to $12-18/km prices; the last boom (FY19) was followed by five years at ~2% margins'],
      ['Price war in house wire', 'Medium', `Ultravolt and Adani start in Finolex's core product; each 1 point of EBITDA margin in FY28-29E moves the target by ~₹${n0(perPp)}`],
      ['Copper falls', 'Medium', 'Revenue and inventory losses on a larger inventory (₹1,023 cr at Mar-2026)'],
      ['Governance', 'Medium', 'The Chhabria cases on the cross-holding votes; control of Orbit Electricals'],
      ['The market keeps paying 25x+', 'Medium', `Then our target is too low: at the street's 24x core + stake at 40% the value is ₹${n0(altTp.street24)}; on the post-2023 window ₹${n0(altTp.post)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x core EPS is Finolex Cables' own core forward median since 2021 (${n1(CO.med)}x) moved by the cables and electricals peers' ${pc1(sector)}, plus the FIL stake at market less 20% (₹${n0(stakePs)} a share). Every sensitivity we ran, including the street's own method on our EPS, gives less than the 30-Sep price.`,
      `**Biggest swing factors:** the core multiple (each 1x is ~₹${n0(B.coreEps)} a share) and the fibre margin (each ₹100 cr of fibre EBIT is ~₹${n0(100 * 0.77 / shares * MULT.base)} a share at ${MULT.base}x).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** sell into the fibre excitement. The stock has risen ~80% since March on one exceptional quarter in a segment management says will normalise, while the core business is losing ground in house wire. We would revisit nearer ₹1,000 or on evidence that fibre margins hold in the teens.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Electrical-cables EBIT margin', v: '10.3%', d: 'FY26 and Q1FY27; 16.0% in FY20' },
      { k: 'Fibre segment EBIT, Q1FY27', v: `₹${n1(Q1.ccRes)} cr`, d: '₹1.3 cr a year earlier; "do not annualise"' },
      { k: 'FIL stake per FCL share', v: `₹${n0(stakePs / 0.8)}`, d: `at market; ₹${n0(stakePs)} after our 20% discount` },
      { k: 'Price ÷ Sep-28E core EPS', v: `${n1(coreSepNow)}x`, d: `five-year core median ${n1(CO.med)}x` },
      { k: 'Street median target', v: `₹${n0(medTp)}`, d: 'Geojit, Jefferies (post-Q1)' },
    ] } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Standalone / consolidated', 'Standalone = Finolex Cables alone; consolidated adds its share of the profit of Finolex Industries (associate) and Finolex J-Power (joint venture)'],
      ['FIL / FNXP / FINPIPE', 'Finolex Industries Ltd, the listed PVC-pipes maker in which Finolex Cables owns 32.39%'],
      ['FJPS', 'Finolex J-Power Systems, a 49% joint venture making extra-high-voltage power cables'],
      ['SOTP', 'Sum of the parts: each part valued separately and added up'],
      ['Core EPS', 'Standalone EPS less the dividend received from Finolex Industries (which is valued separately)'],
      ['Holding discount', 'The cut applied to a listed stake\'s market value because the holder cannot easily sell it or control its cash'],
      ['Preform', 'The glass rod from which optical fibre is drawn; the costliest step in making fibre'],
      ['fkm / G.652.D', 'Fibre-kilometres (fibre length); G.652.D is the standard single-mode fibre'],
      ['House (building) wire', 'Low-voltage insulated wire used inside buildings'],
      ['FMEG', 'Fast-moving electrical goods: fans, lighting, switches, water heaters'],
      ['Segment EBIT', 'Segment result: profit before interest and tax, after depreciation, before unallocated income and costs'],
      ['FVTPL / FVOCI', 'Investments measured at fair value with gains through profit (FVTPL) or through equity (FVOCI)'],
      ['Sep-28E', 'The twelve months to September 2028: half FY28E plus half FY29E, the earnings a 12-month target is set on'],
      ['Section 80M', 'Income-tax rule that lets a company deduct dividends received to the extent it pays dividends out'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+36%: post-Covid rebound and copper inflation.',
  'ebitdaMargin@FY22': '11.0% from 12.8%: copper costs and a loss in communication cables.',
  'ebitdaMargin@FY25': '9.7%: electrical-cables EBIT margin fell to 10.6% from 12.7%.',
  'otherIncome@FY22': '₹151 cr incl. ₹80 cr dividend from Finolex Industries (nil in FY21).',
  'otherIncome@FY26': '₹238 cr: fund gains ₹139 cr, FIL dividend ₹72 cr, interest ₹20 cr.',
  'cfo@FY26': '₹49 cr: inventory up ~₹300 cr with copper prices.',
  'capex@FY24': '₹219 cr: fibre preform, e-beam and solar cable lines.',
  'dep@FY27E': 'Preform and fibre-draw lines capitalised (Q1FY27 ₹22 cr).',
  'sales@FY27E': 'Copper held at Q1 levels; fibre capacity doubled.',
  'ebitdaMargin@FY28E': 'Fibre margin normalises to ~12%; Ultravolt in house wire.',
  'opm@Q1FY27': '12.3%: communication cables EBIT ~30% on low-cost fibre stock.',
  'sales@Q1FY27': '+44%: copper pass-through; fibre +62%.',
  'otherIncome@Q2FY26': '₹110 cr incl. the ₹72 cr FIL dividend.',
};

module.exports = { risks, glossary, statementNotes };
