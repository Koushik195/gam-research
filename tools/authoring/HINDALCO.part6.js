// HINDALCO report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./HINDALCO.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, n0, n1, price, MULT, novSep, indSep, rating, buyBelow, sellAbove, medTp, sotpAt, shares, sep, NOV, now, CONS, Q1 } = X;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a good operator at a cyclical high, priced above its own history; ${rating} at {{dcf.tp|inr}}`,
  blocks: [
    { callout: '**What you are buying:** one of the lower-cost integrated aluminium producers outside the Gulf (1.34 Mt, going to 1.71 Mt), India\'s largest copper smelter and downstream aluminium business, and Novelis, the world\'s largest aluminium roller and recycler, about to add a 600 kt US mill. Plus ₹13.5K cr of group-company shares.' },
    { callout: `**What you are paying:** ₹${n1(price)}, ${n1(price / F.eps[1])}x our FY28E EPS and ${n1(now.cons)}x FY28E EV/EBITDA, above the ${n1(CONS.med)}x Hindalco has averaged since 2021 on the EBITDA it went on to earn, at a time when that EBITDA is inflated by a war-time aluminium price. Valuing India like NALCO, the price implies ${n1(now.nov)}x for Novelis (median ${n1(NOV.med)}x). Our {{dcf.tp|inr}} ({{dcf.upside|chg}}) uses earnings close to the street's; the gap is the multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['LME stays above US$3,200 into 2027 as Gulf restarts slip', 'Medium', 'EGA and Alba restarts; LME forward curve; Hindalco FY28 hedges'],
      ['Novelis reaches US$600/t and Bay Minette ships on time', 'Medium', 'Q2FY27 Novelis results; Bay Minette first coils (Q1FY28)'],
      ['Captive coal cuts upstream cost by US$150-200/t', 'Medium', 'Chakla first coal (~Q4FY27), Bandha, Meenakshi'],
      ['Net debt peaks below ₹80K cr', 'Medium', 'Oswego insurance (~US$0.8 bn to come), Novelis working capital'],
      ['A lower price', '–', `At ~₹${n0(buyBelow)} or less the rule would make it a BUY on our target`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['LME falls to ~US$2,700 as Gulf supply returns', 'Medium', 'Bear case {{scen.bear.tp|inr}}; each US$100/t ≈ ₹1,000 cr of upstream EBITDA'],
      ['Indian coal and carbon costs keep rising', 'Medium', 'Q2 cost +5-6%; erodes the upstream margin'],
      ['Bay Minette ramps slowly or costs rise again', 'Medium', 'Start-up losses US$100-150 m a year; returns below the cost of capital'],
      ['Another accident at Novelis (fire, flood)', 'Low-Medium', 'FY25-26: ₹8.2K cr of exceptional losses'],
      ['US tariffs or scrap spreads squeeze Novelis', 'Medium', 'US$70 m a quarter of tariffs already inside EBITDA'],
      ['Novelis leverage stays above 4x', 'Medium', 'Higher interest; the parent may inject more equity'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule would move us to HOLD below ~₹${n0(sellAbove)}** and to BUY below ~₹${n0(buyBelow)} on today's numbers.`,
      `**This is a multiple call, not an earnings call.** Our EPS is in the top half of the street. Each 1x on India is ~₹${n0(indSep / shares)} a share and each 1x on Novelis ~₹${n0(novSep / shares)}; at the street's median multiples (Novelis 6.5x, India 7x) our numbers give ₹${n0(sotpAt(6.5, 7))}, above the street median target of ₹${n0(medTp)}.`,
      '**What we are not saying:** that Hindalco is a bad company. Its India business is low-cost and well run, and Novelis is recovering. We are saying the market is paying a full multiple for earnings at a cyclical high, and that metal stocks were de-rated, not re-rated, by 30-Sep-2026.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Upstream EBITDA/t, Q1FY27', v: `US$${n0(Q1.upstream.usdT)}`, d: 'FY26 US$1,583; FY24 US$822' },
      { k: 'LME aluminium, 30-Sep-2026', v: 'US$3,160', d: 'Q1FY27 average ~US$3,577' },
      { k: 'Net debt, Jun-2026', v: '₹77.5K cr', d: 'Novelis 4.5x; peak ₹80-90K cr guided' },
      { k: 'Forward EV/EBITDA now vs median', v: `${n1(now.cons)}x`, d: `median since 2021 ${n1(CONS.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['LME', 'London Metal Exchange: sets the world price of aluminium and copper (cash, three-month "3M" and forward prices).'],
      ['Backwardation', 'Futures prices below today\'s price: the market expects prices to fall.'],
      ['Upstream / downstream', 'Upstream: bauxite, alumina, power and smelting into primary aluminium. Downstream: rolling, extruding and foil from that metal.'],
      ['Flat-rolled products (FRP)', 'Aluminium sheet and plate (cans, car bodies, aircraft skins); Novelis\' business.'],
      ['EBITDA per tonne', 'Operating profit before depreciation divided by tonnes shipped; the standard yardstick for metal producers and rollers.'],
      ['TC/RC', 'Treatment and refining charges: what a custom copper smelter is paid by miners to process concentrate.'],
      ['Midwest premium', 'The premium over LME paid for aluminium delivered in the US; includes the cost of import tariffs.'],
      ['Section 232', 'US tariffs on aluminium imports (50% in 2026).'],
      ['US GAAP / Ind AS', 'US and Indian accounting standards. Novelis reports under US GAAP; Hindalco consolidates under Ind AS, with "GAAP adjustments".'],
      ['Sum of the parts (SOTP)', 'Valuing each business separately and adding the values, less net debt.'],
      ['EV/EBITDA', 'Enterprise value (market value plus net debt) ÷ EBITDA. "Core" EV here deducts all investments at book.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade below (or above) their own five-year median multiple on the valuation date.'],
      ['Trough year', 'A forward year whose EBITDA is below half the highest of the previous three years; left out of multiple medians.'],
      ['Treasury shares', 'Hindalco shares held by trusts the company controls; excluded from the share count.'],
      ['DCF / WACC', 'Discounted cash flow valuation; WACC is the blended cost of debt and equity used to discount future cash.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY16': 'Loss of ₹702 cr in a low-LME year.',
  'sales@FY22': '+48%: metal prices passed through; upstream EBITDA US$1,294/t.',
  'ebitdaMargin@FY23': '10.2%: upstream EBITDA/t fell to US$792 as coal and alumina costs spiked.',
  'pat@FY25': '₹16,002 cr: upstream US$1,449/t; Sierre flood −₹879 cr exceptional.',
  'sales@FY26': '+15%: metal prices; Novelis shipments −5% (Oswego fires).',
  'otherIncome@FY26': '−₹4,074 cr: other income ₹2,889 cr less ₹6,963 cr of exceptional items (Oswego fires).',
  'pat@FY26': '₹13,391 cr after ₹6,963 cr of exceptional losses.',
  'capex@FY26': '₹30,096 cr: Bay Minette (Novelis ₹20,280 cr).',
  'cfo@FY26': '₹10,250 cr: ₹14,237 cr working-capital outflow (Oswego, metal prices).',
  'otherIncome@Q3FY26': 'Includes −₹2,610 cr of exceptional items (Oswego).',
  'otherIncome@Q4FY26': 'Includes −₹4,171 cr of exceptional items (Oswego).',
  'ebitda@Q1FY27': 'Record: LME ~US$3,577 after the Gulf supply shock; upstream US$2,331/t.',
  'otherIncome@Q1FY27': 'Includes −₹2,299 cr exceptional (Ind AS vs US GAAP on Oswego insurance).',
  'pat@Q1FY27': 'Record ₹7,013 cr; ETR 26% under the new tax regime.',
  'ebitda@FY27E': 'GAM: upstream US$2,050/t, Novelis US$540/t on 3.78 Mt.',
  'ebitda@FY28E': 'GAM: LME ~US$3,000 (upstream US$1,800/t); Bay Minette starts.',
  'pat@FY28E': 'GAM: finance cost up as Bay Minette interest is no longer capitalised.',
  'sales@FY29E': 'GAM: Aditya smelter Phase 1 full year; Bay Minette ~450 kt.',
};

module.exports = { risks, glossary, statementNotes };
