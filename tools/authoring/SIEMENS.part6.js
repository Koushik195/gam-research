// Siemens report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./SIEMENS.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, A, n0, n1, price, OWN, MULT, altTp, epsSep, rating, buyBelow, sellAbove, b, epsCagr, medTp, Q1, eps27rec, SQ } = X;
const peMult = MULT.base;
const ps1 = (y, pp) => n1(F.sales[y] * pp / 100 * (1 - 0.252) / F.shares);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a quality franchise, priced for a recovery it still has to deliver',
  blocks: [
    { callout: `**What you are buying:** the Indian arm of Siemens AG, now focused on electrification (Smart Infrastructure), automation (Digital Industries) and rail (Mobility): a record ₹${n0(Q1.orderBook)} cr backlog, revenue growing ~15%, no debt, ~₹8,000 cr of cash after the motors sale, the Siemens brand and technology for ~0.5% of turnover, and a 1,200-locomotive contract that runs to 2035. Margins have fallen for three years and the parent sets many of the prices that decide them.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(price / eps27rec)}x our FY27E (before the motors gain) and ${n1(price / F.eps[1])}x FY28E EPS, for ~${Math.round(epsCagr)}% EPS growth a year to FY29E and an ROE in the low teens. Our ${peMult}x Sep-28E (₹${n1(epsSep.base)}) gives {{dcf.tp|inr}}, ${rating === 'HOLD' ? 'a modest upside' : 'the result of the rule'}; the DCF (₹${n0(Math.round(X.mv('dcf').value / 10) * 10)}) says the price needs decades of high growth.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Medium (₹2,826-4,073 over the past year)', 'Share price'],
      ['Smart Infrastructure EBIT back above 12% for two quarters', 'Medium', 'Q2-Q3FY27 segment results; copper, silver, EUR/INR'],
      ['Working capital reverses (receivables, inventory) so operating cash exceeds profit', 'Medium', 'H1FY27 balance sheet (with the Q2FY27 results, due by mid-November 2026)'],
      ['Digital Industries margin rebuilds with localisation and volume', 'Low-Medium', 'DI EBIT; private capex orders'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Commodity and currency pressure persists; price increases do not stick', 'Medium', `SI stays near 9-10% EBIT; at the bear multiple (${MULT.bear}x) on bear EPS the stock is worth {{scen.bear.tp|inr}}`],
      ['Competition in switchgear and automation (ABB, Schneider, Indian makers)', 'Medium', 'Margins never return to the FY24-25 level'],
      ['Related-party pricing shifts value to the parent (imports, licence fees, contract manufacturing)', 'Low-Medium', 'Lower margins with no change in demand'],
      ['Locomotive execution or Indian Railways payment delays', 'Low-Medium', 'Mobility margin and working capital'],
      ['Private capex stalls again', 'Medium', 'DI revenue falls as in the Sep-2025 year'],
      ['De-rating of Indian capital goods', 'Medium', `Each 5 turns of P/E is ~₹${n0(5 * epsSep.base)} a share`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. The street's median target is ₹${n0(medTp)}; our multiple (${peMult}x Sep-28E) is above most brokers' (45-65x), but our EPS is ~15% lower.`,
      `**Biggest swing factor:** margin. Each 1pp of FY28E-29E EBITDA margin is ~₹${ps1(1, 1)}-${ps1(2, 1)} of EPS, ~₹${n0(Math.round(peMult * (+ps1(1, 1) + +ps1(2, 1)) / 2 / 5) * 5)} a share at ${peMult}x. The window choices give ₹${n0(altTp.listing)}-${n0(altTp.noMove)}; the street's multiple on our EPS ₹${n0(X.tpAt(X.stMult))}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order backlog, 30-Jun-2026', v: `₹${n0(Q1.orderBook)} cr`, d: '~2.7x FY26 revenue' },
      { k: 'EBITDA margin, Q1FY27', v: `${n1(SQ.at(-1).opm)}%`, d: `${n1(SQ[0].opm)}% a year earlier` },
      { k: 'Operating cash, 18 months to Mar-26', v: `−₹${n0(-C.p18m.cfo)} cr`, d: 'against ₹2,754 cr of profit' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `median since the demerger: ${n1(OWN.med)}x (forward)` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Demerger', 'Splitting a business into a separate listed company; shareholders get shares in both (here 1 Siemens Energy India share per Siemens share).'],
      ['Discontinued operations', 'Businesses sold or demerged; their results are shown on one line below continuing profit (Energy to Feb-2025, Low Voltage Motors to May-2026).'],
      ['18-month year', 'The transition period Oct-2024 to Mar-2026 when Siemens moved its year-end from September to March.'],
      ['FY26 / FY27E', 'In this report: April-2025 to March-2026 (built from quarters) and April-2026 to March-2027. Sep24/Sep25 are Siemens\' old September years.'],
      ['Switchgear / vacuum interrupter', 'Equipment that switches and protects electrical circuits; the interrupter is the part that breaks the current inside medium-voltage breakers.'],
      ['PLC / drives', 'Programmable logic controllers run machines; drives control motor speed. The core of factory automation.'],
      ['Order backlog, book-to-bill', 'Signed orders not yet delivered; orders received ÷ revenue in a period (above 1 = backlog growing).'],
      ['Segment result (EBIT)', 'A segment\'s profit after its own depreciation, before other income, interest and corporate costs.'],
      ['Licence fees / royalty', 'Payments to Siemens AG for using its brand and technology (~0.5% of turnover).'],
      ['ICD', 'Inter-corporate deposit: cash lent to another company, here Siemens Financial Services, at a fixed rate.'],
      ['Related-party transaction', 'Business with the parent or group companies; prices are set under the group\'s transfer-pricing policy.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Regime break', 'A change that makes a stock\'s past valuation history unusable (here the demerger); the house rule then measures the multiple from the break, with the peers\' move over the same window.'],
      ['P/E, EV/EBITDA, DCF', `Price ÷ EPS; enterprise value ÷ EBITDA; discounted cash flow at the cost of equity (here ${n1(V.ke)}%).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@Sep16': 'Sep-years to Sep23 include the Energy business.',
  'pat@Sep16': '₹2,914 cr: other income of ₹3,156 cr that year (Screener).',
  'sales@Sep20': '−24%: Covid year.',
  'sales@Sep24': 'Continuing operations only (Energy re-presented as discontinued).',
  'pat@Sep24': 'Incl. ₹756 cr after tax from discontinued operations (Energy, motors) and a ₹286 cr property gain.',
  'sales@Sep25': 'Screener figure; company reported ₹17,364 cr incl. motors.',
  'cfo@Sep25': 'Company reports ₹375 cr for these 12 months.',
  'sales@FY26': 'Apr-25 to Mar-26 (four quarters); overlaps Sep25 by six months.',
  'ebitdaMargin@FY26': 'Commodity prices and a weak rupee from the Mar-26 quarter.',
  'cfo@FY26': '18 months to Mar-26: −₹535 cr; working capital −₹2,993 cr.',
  'capex@FY26': '18 months.',
  'opm@Q1FY27': '9.1%: SI EBIT 7.6% on commodities and FX.',
  'pat@Q1FY27': 'Incl. ~₹1,800 cr gain on the motors sale.',
  'pat@FY27E': `Incl. the motors gain; ~₹${n0(F.pat[0] - X.GAIN_AT)} cr without it.`,
  'ebitdaMargin@FY27E': 'GAM: partial recovery after a 9.1% Q1.',
};

module.exports = { risks, glossary, statementNotes };
