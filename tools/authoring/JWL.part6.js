// JWL report, part 6: risks & honest summary, glossary, statement notes.
const X = require('./JWL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, A, n0, n1, price, shares, MULT, ALT, altTp, epsSep, rating, buyBelow, sellAbove, b, mv, medTp, BL, fwd27, fwdNow, V } = X;
const peM = MULT.base, OB = C.orderBook.history, obEnd = OB.at(-1)[1];
const tx = 0.735, sepSales = (F.sales[1] + F.sales[2]) / 2, epsPt = sepSales * 0.01 * tx / shares;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a capable wagon maker whose price still assumes the boom comes back',
  blocks: [
    { callout: `**What you are buying:** one of India's three large private wagon makers, with its own castings, brakes and wheelsets, a ₹${n0(obEnd)} cr order book and a share of a ₹2,600 cr wheel plant due in 2028. Also: one dominant customer whose next big tender had not been floated, an order book that has shrunk for nine quarters, new businesses that lose money, and a record of missing its own targets.` },
    { callout: `**What you are paying:** ${n1(fwd27)}x our FY27E EPS and ${n1(fwdNow)}x FY28E, after a fall of two-thirds from the July 2024 peak. Our target is {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}; the two brokers' median is ₹${n0(medTp)}. We are less sure of the ₹${n0(V.tp)} than of the rating. The later price history gives ₹${n0(altTp.since23)}, also a SELL.` },
    { exhibit: { type: 'table', title: 'What could prove us wrong (good news for the stock)', head: ['Event', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The large Railways wagon tender is floated and Jupiter wins a full share', 'Medium', 'Tender notice and award; order book back above ₹6,000 cr'],
      ['Wagon output back above 800 a month', 'Medium', 'Quarterly units (1,141 in Q1FY27, 2,375 at the peak)'],
      ['Wheelset sales recover to 4,500-5,000 a quarter', 'Medium-High', 'Q2FY27 results, due by mid-November 2026'],
      ['Odisha axle line starts by March 2027', 'Medium', 'Commissioning notice; Lucchini and SIMEST money received'],
      ['JEM and Stone India stop losing money', 'Medium', 'Gap between parent and group profit (~₹12 cr in Q1FY27)'],
    ], source: 'GAM Research; company calls' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact on our numbers'], wide: [2], rows: [
      ['No Railways tender in FY27-28', 'Medium', `Each 1,000 wagons is ~₹375 cr of revenue and ~₹${n1(375 * 0.16 * tx / shares)} of EPS; our FY29E has ~8,300`],
      ['Odisha slips a year or fills slowly', 'Medium', `Our FY29E has ₹${n0(BL.FY29E.whl - BL.FY28E.whl)} cr of extra wheel revenue; loans of up to ~₹1,700 cr must be serviced whether or not the plant is full`],
      ['Margins stay near 10%', 'Medium', `Each point of margin is ~₹${n1(epsPt)} of Sep-28E EPS (₹${n1(epsSep.base)})`],
      ['More share sales', 'Medium', `A QIP approval was sought at the September 2026 AGM; net debt rises to ~₹${n0(-F.treasury[2])} cr in our model`],
      ['Too many wheels', 'Medium', 'Titagarh with Ramkrishna Forgings starts before Odisha; prices and margins could fall'],
      ['SEBI enquiry', 'Low', 'No finding disclosed; a bad outcome would hurt the multiple more than the profit'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**On the rule the stock is a HOLD only below ~₹${n0(sellAbove)} and a BUY below ~₹${n0(buyBelow)}.** On the later window (₹${n0(altTp.since23)}) the same lines would be ~₹${n0(Math.round(altTp.since23 / 0.95 / 5) * 5)} and ~₹${n0(Math.round(altTp.since23 / 1.15 / 5) * 5)}. We would look again anywhere near the second pair.`,
      `**Who is right, we or the market?** The market is pricing a return to boom-year wagon volumes plus a working wheel plant. Both may happen. Until the tender is floated, buyers at ₹${n0(price)} are paying for orders that do not exist.`,
      '**What would change our mind:** an awarded Railways tender that lifts the order book above ₹6,000 cr, or two quarters in a row above 2,000 wagons. Either would lift our FY28-29E EPS.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Order book, Jun-2026', v: `₹${n0(obEnd)} cr`, d: 'down from ₹7,102 cr in Mar-2024' },
      { k: 'Wagons sold', v: '8,718 → 5,498', d: 'FY25 to FY26; ~10,000 had been guided' },
      { k: 'EPS', v: `₹${n1(A.eps[b - 1])} → ₹${n1(A.eps[b])}`, d: `FY25 to FY26; our FY29E ₹${n1(F.eps[2])}` },
      { k: 'Price ÷ our FY28E EPS', v: `${n1(fwdNow)}x`, d: `own median since 2021: ${n1(X.OWN.med)}x; since 2023: ${n1(X.WIN.since23.med)}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['CEBBCO', 'Commercial Engineers & Body Builders Co: the listed truck-body maker that Jupiter Wagons was merged into in May 2022.'],
      ['Reverse merger', 'A larger unlisted company joins a smaller listed one and its owners end up in control. The accounts follow the larger company.'],
      ['JTRWF', 'Jupiter Tatravagonka Railwheel Factory (formerly Bonatrans India): makes wheelsets in Aurangabad and is building the Odisha plant.'],
      ['JEM', 'Jupiter Electric Mobility: battery storage systems and electric vans; 75% owned.'],
      ['Wheelset', 'Two wheels fixed on an axle. A wagon needs four.'],
      ['25-tonne axle load', 'Wagons built to carry more weight on each axle; they need stronger wheels.'],
      ['Rake', 'A full train of wagons, usually 40-60.'],
      ['BESS', 'Battery energy storage system: large batteries that store power for the grid or a factory.'],
      ['Build-own-operate', 'The supplier pays for the project, owns it and earns a fee over the years.'],
      ['RDSO', 'Research Designs and Standards Organisation: approves parts for Indian Railways.'],
      ['Order book', 'Orders won but not yet delivered.'],
      ['Intercompany sales', 'Sales between companies in the same group; removed when the accounts are added up.'],
      ['EBITDA (Screener basis)', 'Profit before interest, tax, depreciation and other income; here after the share of joint-venture losses.'],
      ['Minority interest', 'The part of a subsidiary\'s profit that belongs to its other shareholders.'],
      ['QIP', 'Qualified institutional placement: new shares sold to large investors.'],
      ['Warrant', 'A right to buy new shares at a fixed price within a set time.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the year ahead as seen from September 2027.'],
      ['Trough year', 'House rule: a year whose EPS is a loss or below half the highest of the three years before it. Prices divided by such EPS are left out of the median.'],
      ['P/E, EV/EBITDA, DCF', `Share price ÷ EPS; company value including debt ÷ EBITDA; today's value of future cash (here at a ${n1(V.ke)}% cost of equity).`],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+18%: more truck bodies; wagon volume fell slightly.',
  'sales@FY23': '+76%: wagons 2,441 to 4,347 on the Railways order.',
  'pat@FY23': 'More than doubled with revenue.',
  'ebitdaMargin@FY23': 'Fixed costs spread over 78% more wagons.',
  'otherIncome@FY23': 'From a tiny base.',
  'sales@FY24': '+76%: 8,055 wagons.',
  'pat@FY24': '2.7 times FY23: volume and margin.',
  'otherIncome@FY24': 'Interest on QIP money (₹528 cr raised in FY24).',
  'otherIncome@FY25': 'Interest on the ₹800 cr QIP of July 2024.',
  'sales@FY26': '−26%: wheel shortage, 5,498 wagons against 8,718.',
  'ebitdaMargin@FY26': 'Fixed costs on fewer wagons; JEM and Stone India losses.',
  'otherIncome@FY26': 'After ₹17.8 cr of port rent at Stone India.',
  'pat@FY26': 'Less than half of FY25; a trough year under our rule.',
  'capex@FY26': 'Mostly the Odisha wheel plant (work in progress and supplier advances).',
  'cfo@FY24': 'Negative: inventory doubled to ₹984 cr.',
  'sales@Q1FY26': '−48%: 826 wagons; wheelsets not available.',
  'sales@Q4FY26': '−25%: 1,347 wagons; material supply problems.',
  'sales@Q1FY27': '+46% on a weak base; −14% on Q4.',
  'otherIncome@Q2FY26': 'Nets a ₹10.4 cr exceptional charge.',
  'otherIncome@Q4FY26': 'Nets a ₹7.4 cr exceptional charge.',
  'sales@FY27E': `GAM: wagons ₹${n0(BL.FY27E.wag)} cr, wheelsets ₹${n0(BL.FY27E.whl)} cr.`,
  'sales@FY28E': 'GAM: assumes the Railways tender is awarded.',
  'sales@FY29E': `GAM: first full year of Odisha (wheelsets ₹${n0(BL.FY29E.whl)} cr).`,
  'pat@FY28E': 'GAM: recovery on ~7,200 wagons.',
  'pat@FY29E': 'GAM: held back by Odisha interest and depreciation.',
  'otherIncome@FY28E': 'GAM: after the partners\' share of JTRWF profit.',
  'ebitdaMargin@FY29E': 'GAM: wheel plant at ~18% margin.',
};
if (!(ALT.since23 > peM) || !mv('pe')) throw new Error('JWL part6');
module.exports = { risks, glossary, statementNotes };
