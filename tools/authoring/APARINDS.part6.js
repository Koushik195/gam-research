// Apar Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./APARINDS.ctx');
const { ruleText } = require('../../src/ratings');
const { F, AS, n0, n1, price, MULT, FM, ALT, rating, buyBelow, sellAbove, medTp, epsSep, Q1, sector, tpAt, pc1, shares } = X;
const tax = 1 - AS.taxRate[1] / 100;
const tpPerMt = rs => MULT.base * (AS.cdVolumeMt[1] + AS.cdVolumeMt[2]) / 2 * rs / 1e7 * tax / shares; // per ₹1,000/MT on Sep-28E
const upAt = m => Math.round((Math.round(m * epsSep.base) / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong franchise at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: '**What you are buying:** the world\'s largest aluminium-conductor maker with a growing premium mix and US/European utility approvals; India\'s largest transformer-oil supplier (sole HVDC oil supplier to the three HVDC majors so far); and a fast-growing speciality-cable business now approved for US data-centre work. Run by the founding Desai family (57.8%), rated AA by CARE, with ROE ~20%, but working-capital-heavy and financed largely by supplier acceptances.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS (post-QIP shares), twice Apar's own forward median since 2021 (${n1(FM.median)}x) and above its post-2023 median (~27x). Our EPS grows ~${Math.round(((F.eps[2] / 233.38) ** (1 / 3) - 1) * 100)}% a year over FY26-29E, with FY27E flattered by the oil gain. Even the street's highest multiple (40x, PL on conductors and cables) gives ₹${tpAt(40)} (${upAt(40)}%).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Conductor profit holds above ₹50,000/MT', 'Medium', 'Premium mix above 50% after Q1; US/Europe utility orders shipping'],
      ['Oil margins stay above 8%', 'Low-medium', 'Q2-Q3FY27 per-KL EBITDA as gas oil eases; HVDC oil orders'],
      ['US data-centre cables scale', 'Medium', 'Copper MV/LV orders; cable growth above 25% at 10-11%'],
      ['Acceptances and interest fall after the QIP', 'High', 'Finance cost from Q2FY27; CARE expects TOL/TNW below 1x by Mar-2027'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Oil gain reverses', 'Medium-high', `Contract prices lag on the way down too; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Conductor spreads fall to guidance (₹35-36k/MT)', 'Medium', `Each ₹1,000/MT in FY28-29E moves the target by ~₹${n0(tpPerMt(1000))}; at ₹36,000/MT EBITDA falls ~₹${n0((47000 - 36000) * AS.cdVolumeMt[1] / 1e7)} cr`],
      ['US tariffs tighten or US utilities favour local supply', 'Medium', 'US conductor revenue already -34% in Q1FY27; cables exports -14%'],
      ['Metal-price spikes delay clearances', 'Medium', 'Volume -6.7% in Q1FY27; working capital and acceptances rise with metal'],
      ['Execution of the ₹1,500 cr capex', 'Low-medium', 'Start-up costs in cables; utilisation already 85-95%'],
      ['The market keeps paying 40x+', 'Medium-high', `Then the target is too low: the post-2024 window gives ₹${tpAt(ALT.post2)}, 40x ₹${tpAt(40)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is Apar's own forward median since 2021 (${n1(FM.median)}x) moved by the cable peers' ${pc1(sector)}. The early years of that window were exceptionally cheap, which we flag; but the post-2023 and post-2024 windows (${ALT.post}x, ${ALT.post2}x), every broker target we found (post-Q1 median ₹${n0(medTp)}) and both cross-checks are also below the price.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and conductor profit per tonne (each ₹1,000/MT is ~₹${n0(tpPerMt(1000))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** respect the franchise, not the price. The stock doubled in a year on a quarter that included a one-off oil gain and was then used to place equity. We would sell or underweight, and revisit after Q2FY27 shows where oil and conductor spreads settle.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Q1FY27 oil EBITDA', v: `₹${Q1.oilEbitda} cr`, d: '₹84-105 cr a quarter in FY26' },
      { k: 'Conductor EBITDA / MT', v: `₹${n0(Q1.cdPerMt)}`, d: 'Q1FY27; guidance ₹35-36k + tailwinds' },
      { k: 'LC acceptances', v: '₹5,014 cr', d: 'Mar-2026; borrowings ₹956 cr' },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Conductor', 'Bare (uninsulated) wire strung on transmission and distribution towers; mostly aluminium with a steel core (ACSR) or alloy (AAAC)'],
      ['HTLS / AL59 / CTC / OPGW', 'High-temperature low-sag conductors that carry more power on existing towers (reconductoring); an aluminium alloy conductor; copper continuously transposed conductor for transformer windings; optical ground wire carrying fibre'],
      ['Premium mix', 'Share of conductor revenue from HTLS, AL59, copper conductors, CTC and OPGW'],
      ['Transformer oil', 'Insulating and cooling oil for power transformers, made from base oil'],
      ['HVDC', 'High-voltage direct-current transmission links for bulk power over long distances'],
      ['EBITDA post open-period forex', 'Apar\'s division EBITDA after moving the forex effect on open orders out of finance cost, before unallocated corporate costs'],
      ['LC acceptances / supplier finance', 'Supplier invoices paid by banks under letters of credit; Apar repays the banks later and pays interest; shown inside trade payables'],
      ['Section 232 / 301', 'US trade laws used to impose tariffs (232: national security, now 50% on aluminium products; 301: unfair trade practices)'],
      ['QIP', 'Qualified institutions placement: a quick sale of new shares to institutional investors'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s EPS'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock inside the history we use'],
      ['TOL/TNW', 'Total outside liabilities (incl. acceptances) divided by tangible net worth'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+46%: post-Covid recovery and metal prices.',
  'ebitdaMargin@FY23': '8.8%: export conductor premiums; conductor EBITDA ₹184 cr to ₹706 cr.',
  'eps@FY23': '₹167 vs ₹67: the step change the market then re-rated.',
  'cfo@FY24': '-₹283 cr: working capital rose with exports; Nov-2023 QIP ₹1,000 cr.',
  'ebitdaMargin@FY25': '8.6%: US tariffs, Chinese competition; conductor EBITDA/MT -13%.',
  'eps@FY26': 'Pro forma on 4.19 cr post-QIP shares; reported ₹243.21. Incl. ₹26 cr after-tax labour-code charge.',
  'capex@FY26': '₹737 cr; ₹1,500 cr guided for FY27.',
  'ebitdaMargin@FY27E': 'Includes the Q1 oil gain (~₹229 cr over a normal quarter).',
  'eps@FY28E': 'Flat: oil margin back to 6.8% offsets growth.',
  'opm@Q1FY27': '11.5%: oil EBITDA ₹329 cr (₹25,482/KL) after a ₹93 cr provision.',
  'pat@Q1FY27': '₹467 cr, +78%: record quarter; EPS ₹116 on 4.02 cr shares.',
  'otherIncome@Q3FY26': 'Negative: Screener nets the ₹25 cr labour-code exceptional charge.',
};

module.exports = { risks, glossary, statementNotes };
