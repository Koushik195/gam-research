// BHEL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./BHEL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1 } = X;
const peMult = MULT.base;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a real turnaround, priced as one',
  blocks: [
    { callout: `**What you are buying:** India's default maker of coal power equipment at the start of a second ordering cycle: a ₹${n0(Q1.orderBook)} cr order book (~7.7x FY26 revenue), revenue +19% a year in FY25-26 and +40% in Q1FY27, a margin coming off a low base as fixed costs are spread over more volume, net cash, a 30% dividend payout, and options in nuclear, HVDC, rail and coal gasification. Majority-owned by the government.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / F.eps[0])}x our FY27E and ${n1(price / F.eps[1])}x FY28E EPS, for a company whose ROE was below 3% for most of a decade and whose cash conversion has been poor. EPS growth of ~${Math.round(epsCagr)}% a year to FY29E is already in the price: our ${peMult}x Sep-28E (₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, about where the stock trades. The DCF says the price needs margins and cash flows BHEL has not delivered since its last boom.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium (the stock was ₹255 at Mar-2026)', 'Share price; any further OFS'],
      ['Margin above 12% for two quarters outside Q4, without write-backs', 'Medium', 'Quarterly EBITDA margin and the "provisions" line'],
      ['Working capital falls (advances, collections) so FCF turns sustainably positive', 'Medium', 'H1FY27 balance sheet (with the Q2FY27 results, due by mid-November 2026)'],
      ['Nuclear (SMR/700 MW fleet) or large HVDC orders on top of coal', 'Low-Medium', 'NPCIL tenders; transmission awards'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Execution slips: site delays, vendor shortages, cost overruns on fixed-price EPC', 'Medium-High', `LD claims (₹3,673 cr contingent) crystallise; at the bear multiple (${MULT.bear}x) on bear EPS the stock is worth {{scen.bear.tp|inr}}`],
      ['Thermal ordering slows after FY28 as storage and solar get cheaper', 'Medium', 'Order book shrinks from FY29; the multiple falls with it'],
      ['Earnings quality: profit again leans on write-backs, FX and other income', 'Medium', 'The street\'s EPS (and ours) would be too high'],
      ['Government OFS (it can sell ~7% and keep control)', 'Medium', 'Supply at a discount, as in Feb-2026 (₹254 floor)'],
      ['Receivables from state utilities and overseas customers (Sudan ₹196 cr)', 'Low-Medium', 'Write-offs; working capital up'],
      ['Governance: no independent directors', 'Ongoing', 'Weak oversight of related-party and JV decisions (BCGCL guarantee)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n0(medTp)}; our gap to the bulls is mostly the multiple (30-40x FY28E vs our ${peMult}x Sep-28E) and a little EPS.`,
      `**Biggest swing factors:** execution and margin. Each 1pp of FY28E-29E EBITDA margin is ~₹${n1(F.sales[1] * 0.01 * 0.745 / F.shares)}-${n1(F.sales[2] * 0.01 * 0.745 / F.shares)} of EPS, ~₹${n0(Math.round(peMult * (F.sales[1] + F.sales[2]) / 2 * 0.01 * 0.745 / F.shares / 5) * 5)} a share at ${peMult}x. The house since-2021 window would give ₹${n0(altTp.since21)}; no sector move ₹${n0(altTp.noMove)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, 30-Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: '~7.7x FY26 revenue' },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: '−18% in FY21; 3-5% in FY22-25' },
      { k: 'Operating cash ÷ profit, FY15-26', v: `${Math.round(A.cumulative.cfo / A.cumulative.pat * 100)}%`, d: 'FY25-26 much better' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since the break: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['PSU / CPSE / Maharatna', 'Public-sector (government-owned) company; Maharatna is the top status, giving more financial autonomy.'],
      ['BTG', 'Boiler, turbine and generator: the main equipment of a coal power station.'],
      ['EPC', 'Engineering, procurement and construction: the supplier builds the whole plant for a fixed price.'],
      ['Supercritical', 'Coal units (660-800 MW) running at higher steam pressure and temperature, so they burn less coal per unit of power.'],
      ['HVDC', 'High-voltage direct current: long-distance power lines with converter stations at each end.'],
      ['SRGM', 'Super Rapid Gun Mount: the Navy\'s main ship gun, which BHEL builds.'],
      ['Order book / order inflow', 'Value of signed orders not yet executed; value of new orders won in a period.'],
      ['Contract assets', 'Work done and recognised as revenue but not yet billable to the customer.'],
      ['Customer advances (contract liabilities)', 'Cash received before the work is done; it funds working capital.'],
      ['Liquidated damages (LD)', 'Contractual penalties for late completion, often withheld from payments.'],
      ['Provision write-back', 'Releasing a provision made earlier, which adds to profit without new cash.'],
      ['OFS', 'Offer for sale: the government selling part of its stake through the exchanges.'],
      ['DIPAM', 'Department of Investment and Public Asset Management: runs government stake sales and sets PSU dividend guidelines.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Turnaround rule', 'House rule: when EPS breaks up from losses or near zero, the stock\'s own multiple is measured from the break, with the peers\' move over the same window.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value ÷ EBITDA; discounted cash flow at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY16': '−19%: thermal ordering and execution fall away.',
  'pat@FY16': 'Loss: margin collapses with volumes.',
  'sales@FY20': '−29%: few new orders; site slowdowns.',
  'pat@FY20': 'Loss of ₹1,468 cr.',
  'sales@FY21': '−19%: Covid stops sites in the first half.',
  'pat@FY21': 'Loss of ₹2,700 cr; EBITDA −18% of revenue.',
  'pat@FY22': 'Back to profit, helped by ₹1,526 cr of net provision write-backs (AR).',
  'pat@FY24': '₹282 cr; ₹1,037 cr of write-backs; orders jump to ₹77,907 cr.',
  'cfo@FY24': '−₹3,713 cr: working capital for new orders before advances arrive.',
  'sales@FY25': '+19%: execution of FY24 orders begins.',
  'cfo@FY25': '₹2,192 cr: customer advances on new orders (contract liabilities ₹15,294 cr).',
  'sales@FY26': '+19%; shop utilisation up 25%; 8.9 GW commissioned.',
  'pat@FY26': '3x: operating leverage, plus ₹440 cr FX gain and ₹177 cr write-back.',
  'cfo@FY26': '₹5,837 cr: collections 143% of revenue; receivable days 100.',
  'opm@Q1FY26': '−9.8%: weak Q1 execution.',
  'opm@Q4FY26': '14.2%: year-end execution and billing.',
  'sales@Q1FY27': '+40%: Power +52% on the new thermal orders.',
  'opm@Q1FY27': '6.5%, helped partly by withdrawn provisions (JM, PL).',
  'sales@FY27E': 'GAM: +22% (segment build).',
  'ebitdaMargin@FY27E': 'GAM: 10.5% Screener basis.',
};

module.exports = { risks, glossary, statementNotes };
