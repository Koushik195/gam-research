// KEI Industries report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./KEI.ctx');
const { ruleText } = require('../../src/ratings');
const { F, n0, n1, price, MULT, FM, ALT, POST, rating, buyBelow, sellAbove, epsSep, Q1, sector, tpAt, pc1 } = X;
const tax = 1 - 0.256;
const tpPerPp = pp => MULT.base * (F.seg.cw.revenue[1] + F.seg.cw.revenue[2]) / 2 * pp / 100 * tax / F.shares;
const upAt = m => Math.round((Math.round(m * epsSep.base) / price - 1) * 100);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good cable business at ${n1(X.sepNow)}x Sep-28E EPS; ${rating} on the house multiple`,
  blocks: [
    { callout: '**What you are buying:** one of India\'s three or four largest cable makers, one of the few that can make EHV cable, with a dealer channel that now sells 59% of its output, exports at ~16% of sales, net cash of ~₹850 cr, and a new ₹2,000 cr plant (Sanand) that can add ~50% to revenue once full. Run conservatively by the founding Gupta family, which owns 35% and has never sold.' },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS: in line with KEI's own forward median since 2021 (${n1(FM.median)}x) and below its post-2023 median (${n1(POST.med)}x). EPS growth of ~21% a year in FY27-29E is good but needs Sanand to fill and the record Q1 margin to hold against a new, deep-pocketed rival. At the street's 40-45x the value is ₹${tpAt(40)}-${tpAt(45)} (+${upAt(40)}% to +${upAt(45)}%); on the house rule it is {{dcf.tp|inr}}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Sanand fills on time', 'Medium', 'Q2-Q3FY27 revenue growth back above peers; Sanand at 70%+ use in FY28; EHV line commissioned by Mar-2027'],
      ['Margin holds at 12%+ through Ultravolt', 'Medium', 'C&W EBIT margin in Q2-Q4FY27; dealer share above 55%'],
      ['Exports recover', 'Medium', 'Middle East shipments resume; export order book (₹822 cr) converts; exports toward 20% of sales'],
      ['Cash conversion improves', 'Low-medium', 'Inventory days back below 90; operating cash flow above 70% of EBITDA'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Price war in house wires', 'Medium', `Ultravolt and others target KEI's fastest-growing channel; each 1 point of C&W EBIT margin in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}; our bear case has FY28E EPS of ₹{{scen.bear.eps.1|n1}}`],
      ['Sanand ramp-up slips', 'Medium', 'Phase 1 started 6 months late; another delay leaves FY27-28 volume growth near FY26\'s 6% and depreciation without revenue'],
      ['Copper and aluminium fall', 'Medium', 'Cuts reported growth and causes inventory losses on a much larger inventory'],
      ['Exports disrupted', 'Medium', 'Middle East conflict and US duties already cut Q1FY27 exports 7%'],
      ['Working capital keeps rising', 'Medium', 'Inventory +₹600 cr in Q1FY27; net cash already down from ₹1,737 cr to ₹850 cr in 15 months'],
      ['The market pays 35-40x again', 'Medium', `Then the target is too low: on the post-2023 rule the value is ₹${tpAt(ALT.post)}, at 40x ₹${tpAt(40)}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The target rests on the house multiple.** ${MULT.base}x is KEI's own forward median since 2021 (${n1(FM.median)}x) moved by the peers' ${pc1(sector)}. The stock trades at ${n1(X.sepNow)}x Sep-28E. The street's 40-45x gives ${upAt(40)}-${upAt(45)}% upside; the DCF and EV/EBITDA cross-checks are below the price.`,
      `**Biggest swing factors:** the multiple (each 1x is ~₹${n0(epsSep.base)} a share) and the C&W margin (each point in FY28-29E moves the target by ~₹${n0(tpPerPp(1))}).`,
      `**Price levels:** on today's target the rule gives BUY below ~₹${n0(buyBelow)} and SELL above ~₹${n0(sellAbove)}.`,
      '**What we would do:** hold; the 22% fall from the August high has taken out most of the excess, but we would want evidence that Sanand is lifting volume and that margins survive Ultravolt before paying more.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'FY26 volume growth', v: '6.2%', d: 'revenue +20.7%; plants were full' },
      { k: 'Q1FY27 EBITDA margin', v: '12.4%', d: '10.0% a year earlier; guidance 11-12%' },
      { k: 'Dealer share of sales', v: `${n1(Q1.dealerPct)}%`, d: `Q1FY27; ${n1(Q1.dealerPctPrev)}% a year earlier` },
      { k: 'Price ÷ our Sep-28E EPS', v: `${n1(X.sepNow)}x`, d: `forward median since 2021: ${n1(FM.median)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['C&W', 'Cables and wires: power cables (LT, HT, EHV), control and instrumentation cables, house and winding wires'],
      ['LT / HT / EHV', 'Low-tension (up to 1.1kV), high-tension (up to 33kV) and extra-high-voltage (66-400kV) power cables'],
      ['EPC', 'Engineering, procurement and construction: turnkey projects (here cable laying for power utilities)'],
      ['Dealer (D2C) share', 'Share of sales made through KEI\'s dealers and distributors rather than to institutions or exports'],
      ['Segment EBIT', 'KEI\'s segment result: profit before interest and tax, after depreciation, before unallocated items'],
      ['Gross segment revenue', 'Segment revenue including sales to other KEI segments (cable used in KEI\'s own EPC jobs)'],
      ['Acceptances', 'Supplier invoices paid through bank letters of credit'],
      ['Channel finance', 'Bank funding of dealers\' purchases that KEI carries as debt'],
      ['Pass-through', 'Copper and aluminium price changes passed on in selling prices, so revenue moves with metal prices'],
      ['QIP', 'Qualified institutional placement: a sale of new shares to institutions (KEI, Nov-2024)'],
      ['Forward P/E', 'Share price divided by the next full financial year\'s earnings per share'],
      ['Sep-28E', 'The 12 months to September 2028: half of FY28E plus half of FY29E'],
      ['Sector move', 'How far listed peers\' P/E multiples stood from their own five-year medians on 30-Sep-2026'],
      ['Regime break', 'A lasting change in how the market values a stock inside the history we use'],
      ['DCF', 'Discounted cash flow: the value today of forecast future cash flows'],
      ['ROE / ROCE', 'Return on equity / return on capital employed'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY21': '-14%: Covid lockdown and the planned cut in EPC.',
  'sales@FY22': '+37%: rebound and metal-price inflation.',
  'interest@FY21': 'Fell to ₹57 cr from ₹129 cr as debt was repaid.',
  'sales@FY26': '+21% on volume +6.2%: plants full; average copper +16.9%.',
  'cfo@FY25': '−₹32 cr: inventory and receivables rose; QIP money arrived.',
  'capex@FY26': '₹1,254 cr: mostly the Sanand greenfield plant.',
  'otherIncome@FY26': '₹159 cr: interest on QIP cash ₹90 cr, exchange gains ₹56 cr.',
  'eps@FY25': 'Up 13% vs profit +20%: QIP shares added in Nov-2024.',
  'dep@FY27E': 'Sanand phase 1 and 2 capitalised.',
  'opm@Q1FY27': '12.4%: EHV mix, dealer share 59%, operating leverage.',
  'sales@Q1FY27': '+23%: domestic C&W +29%, exports −7% (Middle East, US duties).',
  'otherIncome@Q1FY27': '₹20 cr: interest on QIP deposits halved as Sanand was paid.',
};

module.exports = { risks, glossary, statementNotes };
