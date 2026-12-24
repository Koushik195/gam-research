// Azad Engineering report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./AZAD.ctx');
const { ruleText } = require('../../src/ratings');
const { F, V, A, n0, n1, price, OWN, MULT, altTp, epsSep, tpAt, rating, buyBelow, sellAbove, b, medTp, epsCagr, mcap, trailPe, DCFALT, C, weekly } = X;
const y12 = [...weekly.filter(([d]) => d >= '2025-10-01').map(x => x[1]), price], lo = Math.min(...y12), hi = Math.max(...y12);

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a qualified supplier to the gas-turbine boom, priced for more growth than its next three years can show',
  blocks: [
    { callout: `**What you are buying:** a precision machinist of turbine blades and vanes, qualified at GE Vernova, Siemens Energy, Mitsubishi Heavy, Baker Hughes and Rolls-Royce, with an order book of ~₹${n0(C.orderBook.total)} cr (~11x FY26 revenue) and the first Indian-built turbojet for DRDO's GTRE. In FY26: revenue ₹${n0(A.sales[b])} cr, EBITDA margin ~37%, profit ₹${n0(A.pat[b])} cr, ROE ${n1(A.roe[b])}%, operating cash flow negative.` },
    { callout: `**What you are paying:** ₹${n0(mcap)} cr, ${n1(trailPe)}x trailing EPS and ${n1(price / F.eps[1])}x our FY28E EPS (₹{{F.eps.1|num}}), for EPS growth of ~${Math.round(epsCagr)}% a year to FY29E. On the house rule (own forward median since Apr-2024 × the capital-goods set's move) we pay ${MULT.base}x Sep-28E EPS: {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. With no sector move the target is ~₹${n0(altTp.noMove)}; the aerospace sub-set gives ~₹${n0(altTp.aero)}; the brokers' median target is ₹${n0(medTp)}.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      [`Price below ~₹${n0(buyBelow)} (BUY on our rule)`, 'Low-medium', `Weekly closes ranged from ₹${n0(lo)} to ₹${n0(hi)} in the year to 30-Sep-2026`],
      ['New plants ramping faster: H2FY27 revenue well above our ~30% growth', 'Medium', 'Q2-Q3FY27 results; management says the plants stabilise by Q3FY27'],
      ['Working capital falling to the 160-180 days management targets', 'Medium', 'Half-yearly balance sheet; bill discounting; GST refund (~₹100 cr by H1FY28)'],
      ['Turbojet or other defence orders with disclosed volumes and prices', 'Low-medium', 'Exchange filings; GTRE programme news'],
      ['Aero-engine qualification at Rolls-Royce and Pratt & Whitney Canada turning into serial supply', 'Medium', 'First Rolls-Royce qualification batch due Q2FY27'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Multiple compression from ~95x Sep-28E EPS', 'Medium', `At the bear multiple (${MULT.bear}x) on our base EPS the stock would be worth ~₹${n0(tpAt(MULT.bear))}`],
      ['Customer concentration: two customers each over 10% of revenue', 'Medium', 'A gas-turbine downturn, OEM in-sourcing or second sourcing would hit revenue directly'],
      ['Working capital stays near 240+ days', 'Medium-high', 'Operating cash flow stays negative and net debt rises (our model: ~₹{{F.treasury.2|num}} cr net cash, i.e. net debt, by FY29E)'],
      ['New-plant costs ahead of revenue', 'High (visible in Q1FY27)', 'Depreciation and interest rose faster than revenue; profit growth lagged sales growth'],
      ['Tax rate normalises from 9.8% in Q1FY27', 'High', 'We assume 25% for FY27E and 28.5% after; the Q1 rate is not explained in the filings we read'],
      ['Currency: ~93% of revenue exported, mostly in USD', 'Medium', 'FY26 other income included forex gains; a stronger rupee cuts revenue and margin'],
      ['Founder and family concentration', 'Medium', 'Strategy rests on the CMD; the promoter sold ~4.9% in Jun-2025, within 18 months of listing'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. Faster plant ramp-ups and lower working capital would raise our EPS and the cash flows; the multiple comes from the stock's own history and its peers.`,
      `**Biggest swing factor:** earnings. Our Sep-28E EPS (₹${n1(epsSep.base)}) is well below the street's; each 10% on EPS is ~₹${n0(Math.round(MULT.base * epsSep.base * 0.1 / 10) * 10)} a share at ${MULT.base}x. The DCF says the same thing in another way: the cash flows visible to FY42 are worth ₹${n0(DCFALT.owc50)} a share even with working capital halved.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Mar-2026', v: `~₹${n0(C.orderBook.total)} cr`, d: '~11x FY26 revenue; rolling 5-6 years' },
      { k: 'EBITDA margin, FY26', v: `${n1(A.ebitdaMargin[b])}%`, d: 'among the highest in Indian engineering' },
      { k: 'Working capital days, Mar-2026', v: '244', d: 'from 202 a year earlier (Chairman\'s letter)' },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(price / F.eps[1])}x`, d: `own forward median since Apr-2024: ${n1(OWN.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Airfoil (blade, vane)', 'The curved parts inside a turbine that the hot gas or steam flows over. Rotating ones are blades; stationary ones are vanes or nozzles.'],
      ['Hot section', 'The part of a gas turbine or jet engine just after the combustor, where temperatures are highest; parts there are the hardest to make.'],
      ['OEM', 'Original equipment manufacturer: here GE Vernova, Siemens Energy, Mitsubishi Heavy, Baker Hughes, Rolls-Royce and others, who buy Azad\'s parts for their turbines and engines.'],
      ['Qualification', 'The customer\'s approval of a supplier\'s part and process (first-article inspection, audits) before serial orders; in aerospace it can take years.'],
      ['Turbojet', 'A simple jet engine; Azad built a 350 kg-thrust expendable one for GTRE, DRDO\'s engine laboratory.'],
      ['QIP', 'Qualified institutions placement: a sale of new shares to institutions (Azad raised ₹700 cr in Mar-2025).'],
      ['Order book', 'The value of contracted orders not yet delivered; Azad\'s is a rolling estimate over 5-6 years.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['P/E, EV/EBITDA', 'Share price ÷ earnings per share; enterprise value (market value plus net debt) ÷ EBITDA.'],
      ['DCF', `Discounted cash flow: future free cash flows discounted at the cost of capital (here ${n1(V.ke)}%).`],
      ['Working capital days', 'Inventory plus receivables less payables, expressed as days of revenue: cash tied up in running the business.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'pat@FY23': '₹8.5 cr after ₹29.5 cr of one-off finance cost on convertible debentures before the IPO.',
  'sales@FY24': 'IPO year (listed 28-Dec-2023): revenue +35%.',
  'otherIncome@FY26': '₹46 cr: forex gains and interest on the QIP money; Q1FY27 only ₹3.5 cr.',
  'cfo@FY26': 'Negative: inventory and receivables rose with the new plants (working capital 244 days at Mar-2026).',
  'sales@FY26': '+32%: energy +34%, aerospace +25%.',
  'sales@Q1FY27': '+26%: energy +27%, aerospace +25%; tax rate only 9.8%.',
  'sales@FY27E': 'GAM: energy ~₹621 cr, aerospace ~₹136 cr; new plants contribute from H2FY27.',
  'pat@FY28E': 'GAM: depreciation and interest on the FY26-27 plants; tax 28.5%.',
  'ebitdaMargin@FY29E': 'GAM: 36%, a little below FY26 as new plants dilute; management guides 32-35% "for calculation purpose".',
};

module.exports = { risks, glossary, statementNotes };
