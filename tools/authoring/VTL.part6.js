// Vardhman Textiles report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./VTL.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, n0, n1, n2, pc1, price, OWN, MULT, SENS, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, sectorMv, atMult, TP, RAWMULT, need, VSSL, SH } = X;
const perK = v => n0(v * MULT.base / SH); // ₹ a share per ₹v cr of Sep-28E EBITDA
const salesSep = (F.sales[1] + F.sales[2]) / 2;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the strongest spinner in an industry that has lost its weak mills, at its own average multiple; ${rating}, by a small margin`,
  blocks: [
    { callout: `**What you are buying:** India's largest yarn maker with a fabric business a third its size; spindles running full; a balance sheet with no net debt and ₹1,828 cr of investments; a family management that has made a profit in every year of the cotton cycle and has earned more than 12% on equity in one year of the last seven. EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers, against ₹${(C.fy26.patOwners / SH).toFixed(2)} in FY26.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(fwdPe)}x FY28E EPS, ${n1(fwdEvNow)}x FY28E EBITDA and 1.45x book. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x. Textile peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${n2(RAWMULT)}x, rounded to ${MULT.base}x, and with net cash and minorities the value is {{dcf.tp|inr}} ({{dcf.upside|chg}}). The stock has fallen 20% from its July high while Q1 profit rose 50%: the market is already pricing a peak.` },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The sector re-rating does not apply to a spinner, or reverses', 'Medium', `Own median alone: ${SENS.ownOnly}x → ₹${n0(atMult(SENS.ownOnly))}, a HOLD. The BUY needs at least ${n1(need.buyMult)}x`],
      ['The spread falls back to US$0.60-0.70 a kg on a large cotton crop or weaker Chinese buying', 'Medium', 'Margin back to the 12-13% of FY25-26. Our bear case gives {{scen.bear.tp|inr}}'],
      ['The margin settles at 14%, not 15%', 'Medium', `Each point of margin ≈ ₹${n0(salesSep / 100)} cr of Sep-28E EBITDA, ₹${perK(salesSep / 100)} a share; value ₹${n0(atMult(MULT.base, ebSep - salesSep / 100))}, a HOLD`],
      ['Cotton falls sharply while the company holds a season\'s stock', 'Low-Medium', 'A stock loss in one or two quarters; ₹57-58 cr was provided in Q4FY26 on cotton contracts'],
      ['New fabric, synthetic and shirt capacity fills slowly', 'Medium', 'Depreciation is already up ₹17 cr a quarter on a year earlier; synthetic fabric was 15-20% used in July 2026'],
      ['A large greenfield project at Dhar at today\'s returns', 'Low-Medium', 'Not approved. At a 9-11% ROCE more capital would lower returns further'],
      ['Other income falls', 'Medium', '29% of FY26 profit before tax; part is unrealised gains on investments and gains on selling old plant'],
      ['Succession', 'Low', 'The Chairman and Managing Director is 84; family members hold the next two executive posts'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['The spread holds near US$0.90 a kg through the new cotton season', 'Low-Medium', `Q3FY27 margin: above 16% would say the stock gain was small. Bull case {{scen.bull.tp|inr}}`],
      ['Fabric volumes recover as US orders return and the new lines fill', 'Medium', 'Grey and processed fabric volumes in the quarterly presentation; synthetic fabric utilisation'],
      ['More spindles close in India and abroad', 'Medium', 'Management\'s count of capacity; yarn export volumes'],
      ['Cash is returned', 'Low', `A buyback or a higher dividend; we have net cash of ₹${n0(F.treasury[2])} cr by Mar-29E and a 15% payout`],
      ['The market values the steel associate', 'Low', `20.08% of Vardhman Special Steels: ₹${n0(VSSL.market)} cr at market against ₹${n0(VSSL.book)} cr at book; +₹${n0(VSSL.perShare)} a share at a 20% discount`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Unrounded:** ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} (${pc1(TP.upUnrounded)}); the unrounded multiple of ${n2(RAWMULT)}x gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}). BUY either way; the rating does not turn on rounding.`,
      `**The rating would be HOLD above ~₹${n0(buyBelow)}** and SELL above ~₹${n0(sellAbove)} on today's numbers. Each 1x on the multiple is ~₹${n0(ebSep / SH)} a share; each ₹100 cr of Sep-28E EBITDA ~₹${perK(100)}.`,
      `**The BUY is close to HOLD.** The P/E cross-check (₹${n0(X.mv('pe').value)}) and the own multiple without the sector move (₹${n0(atMult(SENS.ownOnly))}) are at the share price; the DCF (₹${n0(X.mv('dcf').value)}) is far below it; the one street target is ₹${n0(medTp)}. What supports the BUY is that the price asks for no re-rating at all: ${n1(need.mult)}x Sep-28E EBITDA on a margin of 15%, after a 20% fall.`,
      `**What would change our mind:** a Q2FY27 margin below Q1's despite the price rises management described; a second-half margin under 13%; approval of a large project at Dhar without a stated return; or, on the other side, a spread that holds through the new cotton season.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Spindles', v: '1.25 million', d: 'the most in India; running full' },
      { k: 'Operating margin', v: '12.6% → 17.5%', d: `FY26 → Q1FY27 (Screener basis); GAM FY28E ${n1(F.ebitdaMargin[1])}%` },
      { k: 'Net cash', v: '₹56 cr', d: 'Mar-2026: borrowings ₹1,855 cr, cash and investments ₹1,911 cr' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x; our ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Spindle', 'The unit of spinning capacity: one spindle twists fibre into one thread of yarn.'],
      ['Ring / open-end spinning', 'Two ways of making yarn. Ring spinning makes finer, stronger yarn; open-end is faster and makes coarse yarn.'],
      ['Count', 'The fineness of yarn; a higher count is a finer yarn.'],
      ['Grey fabric / processed fabric', 'Cloth as it comes off the loom / after bleaching, dyeing and finishing.'],
      ['Spread (conversion margin)', 'The price of a kilogram of yarn less the cost of the cotton in it.'],
      ['Candy', 'The Indian trade unit for cotton: 355.6 kg.'],
      ['Support price (MSP)', 'The price at which the government buys cotton from farmers; it sets a floor under the Indian price.'],
      ['Trading margin / stock gain', 'Extra profit when cotton bought earlier at a lower price is used after prices have risen.'],
      ['Mark-to-market', 'Valuing a contract or investment at today\'s price.'],
      ['Acrylic fibre', 'A man-made fibre used as a substitute for wool; made from a chemical derived from crude oil.'],
      ['PM MITRA park', 'Government-sponsored large textile parks with shared infrastructure.'],
      ['Associate', 'A company in which the group holds a significant minority stake; its share of profit is one line in the accounts.'],
      ['Minorities', 'The share of a subsidiary\'s net assets and profit that belongs to outside holders (here, 29.26% of Vardhman Acrylics).'],
      ['Shares outside the group', 'Issued shares less those held by the company\'s own subsidiary, VTL Investments.'],
      ['Standalone / consolidated', 'The parent company\'s own accounts / the accounts of the parent with its subsidiaries and share of associates.'],
      ['EBITDA (company / Screener)', 'Operating profit before depreciation. The company includes other income; Screener, and this report, exclude it.'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'Under the house rule, a year whose earnings are below half the best of the prior three years; left out of the median.'],
      ['ROCE / ROE', 'Return on capital employed / return on equity.'],
      ['DCF', 'Discounted cash flow valuation.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitda@FY21': 'Pandemic year: ₹814 cr, margin 13.3%.',
  'sales@FY22': '+57%: yarn prices rose with cotton in a world shortage.',
  'ebitda@FY22': '₹2,274 cr, margin 23.6%: cheap cotton in stock. The record.',
  'pat@FY22': '₹1,547 cr to owners. Share split 1:5 in March 2022.',
  'ebitda@FY23': '−42%: cotton at record prices; yarn demand fell.',
  'ebitda@FY24': '₹973 cr, 43% of the FY22 peak: the trough year under our rule.',
  'cfo@FY24': 'Negative: inventory rose by ₹1,787 cr as cotton was stocked.',
  'ebitda@FY25': '+30% as spreads improved from the bottom.',
  'pat@FY26': '₹745 cr to owners; other income with associates fell ₹110 cr. EPS on 28.48 cr shares outside the group.',
  'capex@FY26': '₹1,738 cr: the peak of the ₹3,660 cr programme.',
  'dep@FY26': '+16% as new plant started.',
  'ebitda@Q1FY27': 'Margin 17.5%: higher yarn prices and cheap cotton in stock.',
  'sales@FY27E': 'GAM: yarn +16% (price), fabric +4%.',
  'ebitdaMargin@FY27E': 'GAM: 16%; Q1 was 17.5%, second half near 14%.',
  'ebitdaMargin@FY28E': 'GAM: 15%; Motilal Oswal 16%.',
  'pat@FY27E': 'GAM: includes minorities in the tax line.',
  'pat@FY28E': 'GAM: lower than FY27E as the stock gain goes and depreciation rises.',
};

module.exports = { risks, glossary, statementNotes };
