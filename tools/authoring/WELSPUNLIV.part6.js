// Welspun Living report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./WELSPUNLIV.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, n0, n1, n2, pc1, price, OWN, OWN_12M, OWN_STRICT, MULT, SENS, rating, buyBelow, sellAbove, medTp, ebSep, fwdEvNow, fwdPe, nd27, sectorMv, atMult, TP, RAWMULT, need } = X;
const SH = X.SH;
const perK = v => n0(v * MULT.base / SH); // ₹ a share per ₹v cr of Sep-28E EBITDA
const salesSep = (F.sales[1] + F.sales[2]) / 2;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run exporter in recovery, with the recovery already in the price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** one of the largest makers of towels and sheets for American and British retailers; 59% of revenue faces the US and ten customers are 65% of sales; a balance sheet with little debt; a flooring business that loses money; EPS of ₹${n1(F.eps[0])} / ${n1(F.eps[1])} / ${n1(F.eps[2])} in FY27-29E on our numbers, against ₹${(C.fy26.patOwners / SH).toFixed(2)} in FY26 and ₹6.70 in FY25.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA, against an own forward EV/EBITDA median of ${n1(OWN.med)}x since Apr-2021. Textile peers trade ${pc1(sectorMv)} against their five-year medians; applying that gives ${n2(RAWMULT)}x, rounded to ${MULT.base}x, and after net debt and minorities the value is {{dcf.tp|inr}} ({{dcf.upside|chg}}). The stock rose about 40% in the seven weeks before our date; the street's median target (₹${n0(medTp)}) is now below the price.` },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The house multiple is too high because two near-trough years stay in the median', 'Medium-High', `Stricter trough line: ${SENS.strict}x → ₹${n0(atMult(SENS.strict))}; last 12 months: ${SENS.m12}x → ₹${n0(atMult(SENS.m12))}. Both would be SELL`],
      ['US duty on India rises again, or rivals get better terms', 'Medium', `FY26 showed the effect: margin 12.3% → 8.4%. Our bear case gives {{scen.bear.tp|inr}}`],
      ['Margin stalls near 11-12% (cotton, the 10% duty, bed linen at 60%)', 'Medium', `Each point of margin ≈ ₹${n0(salesSep / 100)} cr of Sep-28E EBITDA, ₹${perK(salesSep / 100)} a share`],
      ['RoSCTL lapses after 31-Dec-2026', 'Low-Medium', 'Incentives are inside revenue and not split out; the effect is not quantified (data gap)'],
      ['A large customer cuts orders or re-tenders', 'Low-Medium', 'Top ten customers are 65% of sales'],
      ['Flooring is impaired', 'Low-Medium', `Segment assets ₹1,569 cr, ₹${n0(1569 / SH)} a share at book; no cash effect`],
      ['Further promoter selling', 'Medium', 'Two reported sales in two years; an overhang on the price, not on the business'],
      ['The Vapi flood costs more than a quarter, or the insurance claim is slow', 'Low', 'Not quantified by 30-Sep-2026'],
    ], source: 'GAM Research; AR FY26; Q4FY26 and Q1FY27 calls' } },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['India-US trade agreement signed with the duty at or below 10%', 'Medium', '"In advanced talks" on 13-Aug-2026; removes the largest uncertainty'],
      ['Margin reaches 14% on Screener\'s basis a year earlier than we assume', 'Low-Medium', `Our FY28E is ${n1(F.ebitdaMargin[1])}%; MOFSL has 13.2%. Bull case {{scen.bull.tp|inr}}`],
      ['Bed linen fills (60% → 80%) on UK and EU programmes', 'Medium', 'Quarterly utilisation table in the presentation'],
      ['Flooring breaks even before tax', 'Low-Medium', '40% utilisation in Q1FY27; even at 59% in FY25 the segment lost ₹40 cr before tax'],
      ['Net debt reaches zero', 'Medium-High', `Management expects it "next year"; we have ₹${n0(-F.treasury[2])} cr at Mar-29E on Screener's basis, which includes ₹512 cr of leases`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Unrounded:** ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} (${pc1(TP.upUnrounded)}); the unrounded multiple of ${n2(RAWMULT)}x gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}). HOLD either way; the rating does not turn on rounding.`,
      `**We would turn buyers below ~₹${n0(buyBelow)}** and sellers above ~₹${n0(sellAbove)} on today's numbers. Each 1x on the multiple is ~₹${n0(ebSep / SH)} a share; each ₹100 cr of Sep-28E EBITDA ~₹${perK(100)}.`,
      `**The HOLD is closer to SELL than to BUY.** The P/E cross-check (₹${n0(X.mv('pe').value)}), the DCF (₹${n0(X.mv('dcf').value)}), the street median (₹${n0(medTp)}) and five of our own sensitivity rows are below the price. The multiple needs to stay above ${n1(need.holdMult)}x for HOLD; the own median without the sector move is ${n1(OWN.med)}x.`,
      `**What would change our mind:** Q2FY27 margin back under 10% for reasons other than the flood; a duty increase; or, on the other side, a signed trade agreement with bed-linen utilisation above 75%.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US-facing revenue', v: '59%', d: 'FY26; top ten customers 65% of sales' },
      { k: 'EBITDA margin', v: '8.4% → 11.5%', d: `FY26 → Q1FY27 (Screener basis); GAM FY28E ${n1(F.ebitdaMargin[1])}%` },
      { k: 'Net debt', v: '₹775 cr', d: 'Mar-2026, company basis; ₹1,276 cr with leases' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x; our ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Home textiles', 'Towels, bath rugs, bed sheets, pillows, quilts, rugs and carpets.'],
      ['Terry towel', 'The ordinary looped-pile cotton towel.'],
      ['B2B / private label', 'Goods made for a retailer and sold under the retailer\'s own brand.'],
      ['Branded', 'Goods sold under the company\'s own or licensed brands (Christy, Spaces, Welspun, Disney Home, Martha Stewart).'],
      ['FOB', 'Free on board: the buyer takes the goods at the Indian port, imports them and pays the duty.'],
      ['Utilisation', 'Output as a share of installed capacity.'],
      ['Spunlace / needle-punch', 'Non-woven fabrics used in wipes, hygiene and industrial products.'],
      ['Hard / soft flooring', 'Rigid tiles and planks / carpet tiles and broadloom carpet.'],
      ['MFN duty', 'The normal import duty a country charges all trading partners.'],
      ['Section 122 / Section 301', 'US trade-law powers: 122 allows a temporary duty for up to 150 days; 301 allows duties with no fixed end after an investigation.'],
      ['BTA / FTA', 'Bilateral trade agreement / free trade agreement.'],
      ['RoSCTL', 'Rebate of State and Central Taxes and Levies: an Indian export incentive for garments and made-ups.'],
      ['OTEXA', 'The US Office of Textiles and Apparel, which publishes import data.'],
      ['Tender-offer buyback', 'The company buys its own shares from all holders pro rata at a fixed price and cancels them.'],
      ['Regulation 29(2)', 'The SEBI takeover-code rule that makes large holders disclose changes of 2% or more.'],
      ['EBITDA (company / Screener)', 'Operating profit before depreciation. The company includes other income; Screener, and this report, exclude it.'],
      ['EV/EBITDA', 'Market value plus net debt and minorities, divided by EBITDA.'],
      ['Minorities', 'The share of subsidiaries\' net assets and profit that belongs to outside holders.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'Under the house rule, a year whose earnings are below half the best of the prior three years; left out of the median.'],
      ['DCF', 'Discounted cash flow valuation.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'ebitdaMargin@FY21': '18.4%: the high of the period.',
  'sales@FY22': '+27%: US retailers restocked; cotton prices rising.',
  'ebitda@FY23': '−45%: record cotton prices and US retailers cutting stock.',
  'pat@FY23': '₹199 cr to owners, a third of FY22.',
  'ebitda@FY24': '+82%: cotton eased and volumes returned. Margin 14.1%.',
  'sales@FY25': 'Record ₹10,545 cr. Buyback of ₹278 cr in Aug-2024.',
  'sales@FY26': '−11%: US duty of 25% then 50% from Aug-2025.',
  'ebitda@FY26': '−39%: duty shared with customers; lower utilisation.',
  'pat@FY26': '₹204 cr to owners; ₹19 cr Labour Code charge. EPS on 94.47 cr shares (after the Jun-2026 buyback).',
  'cfo@FY26': 'Helped by ₹776 cr released from working capital (management).',
  'ebitda@Q1FY27': 'Revenue +24%; duty back to 10%; bath linen at 83%.',
  'sales@FY27E': 'GAM: recovery to just above FY25; Q2 hit by the Vapi flood.',
  'ebitdaMargin@FY27E': 'GAM: 11.3%; Q1 was 11.5%.',
  'ebitdaMargin@FY28E': 'GAM: 12.5%; MOFSL 13.2%.',
  'pat@FY27E': 'GAM: includes minorities in the tax line.',
  'dividends@FY27E': 'Includes the ₹252 cr buyback of June 2026.',
  'ebitdaMargin@FY29E': 'GAM: 13.0%, below FY24\'s 14.1%.',
};

module.exports = { risks, glossary, statementNotes };
