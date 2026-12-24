// Trident report, part 6: risks and honest summary, glossary, statement notes.
const X = require('./TRIDENT.ctx');
const { ruleText } = require('../../src/ratings');
const { C, F, V, n0, n1, n2, pc, pc1, price, shares, OWN, OWN_12M, MULT, SENS, rating, medTp, ebSep, fwdEvNow, fwdPe, sectorMv, atMult, up, TP, RAWMULT, need, mv } = X;
const perK = v => n2(v * MULT.base / shares); // ₹ a share per ₹v cr of Sep-28E EBITDA
const salesSep = (F.sales[1] + F.sales[2]) / 2, dcfV = mv('dcf').value;
const low = [SENS.m30, SENS.m12, SENS.mofsl].map(m => atMult(m));

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: an under-used, cheaply priced processor; ${rating} on the rule, with a target we trust less than the rating`,
  blocks: [
    { callout: `**What you are buying:** an integrated maker of yarn, towels, bed sheets and paper; 54% exported, 38% to the US; towel and sheet plants 63% and 47% full; net debt of about ₹1,000 cr and AA ratings; four years of flat profit; EPS of ₹${n2(F.eps[0])} / ${n2(F.eps[1])} / ${n2(F.eps[2])} in FY27-29E on our numbers against ₹${C.fy26.eps} in FY26; a promoter group with 73.7% and a related-party investment we mark RED.` },
    { callout: `**What you are paying:** ₹${n2(price)} is ${n1(fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA. The stock's own forward EV/EBITDA median since Apr-2021 is ${n1(OWN.med)}x and textile peers trade ${pc1(sectorMv)} against their five-year medians; the house rule multiplies the two, giving ${n2(RAWMULT)}x, rounded to ${MULT.base}x, and after net debt {{dcf.tp|inr}} ({{dcf.upside|chg}}). The last 12 months' median is ${n1(OWN_12M)}x. The street's two targets are ₹28 and ₹29; our DCF is ₹${n1(dcfV)}.` },
    { exhibit: { type: 'table', title: 'What would make us more negative', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['The house multiple is too high because 2021-2024 was a different market for this stock', 'High', `From Apr-2024: ${SENS.m30}x → ₹${n0(atMult(SENS.m30))}; last 12 months: ${SENS.m12}x → ₹${n0(atMult(SENS.m12))}; MOFSL's 12x → ₹${n0(atMult(12))}. All still BUY, at about half our target`],
      ['Towel and sheet orders do not return; margin stays near FY26\'s 13.0%', 'Medium', `Each point of margin ≈ ₹${n0(salesSep / 100)} cr of Sep-28E EBITDA, ₹${perK(salesSep / 100)} a share at our multiple and ₹${n2(salesSep / 100 * 12 / shares)} at 12x. At 13.0% and 12x the value is ₹${n0(atMult(12, salesSep * 0.13))}: HOLD`],
      ['The Q1FY27 yarn gain reverses with cotton', 'Medium-High', 'Yarn was 52% of Q1 segment EBIT; Crisil calls part of it an inventory benefit'],
      ['US duty on India rises again, or rivals get better terms', 'Medium', 'Q3FY26 under the 50% duty: margin 8.6%. Our bear case gives {{scen.bear.tp|inr}}'],
      ['Export incentives are cut; RoSCTL lapses after 31-Dec-2026', 'Low-Medium', `Incentives are 8-9% of export revenue, roughly ₹${n0(C.fy26.revenue * 0.54 * 0.085)} cr a year on FY26 exports (our arithmetic): about a third of EBITDA`],
      ['More cash goes to related parties', 'Medium', '₹250 cr went into TGCL in FY26; up to ₹500 cr of debentures has been approved with no major capex planned'],
      ['Option dilution', 'Medium', 'ESOP 2026 is 5% of capital; full exercise lowers EPS and the target by about 4.8%'],
      ['Paper margin keeps falling', 'Medium', 'Segment EBIT margin 25.8% → 20.0% → 17.6% (FY25, FY26, Q1FY27); paper was 27% of FY26 segment EBIT'],
    ], source: 'GAM Research; AR FY26; CARE and Crisil rating notes' } },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Towel and bed-sheet revenue grows in double digits for two quarters', 'Medium', 'Q1FY27 was +1% and −2%; the base for Q3 and Q4 is low'],
      ['India-US trade agreement at or below 10%', 'Medium', 'Removes the largest uncertainty for 38% of sales'],
      ['Margin holds at 15-16% without inventory gains', 'Low-Medium', `Crisil expects 15-16% for FY27; we have ${n1(F.ebitdaMargin[0])}%. Bull case {{scen.bull.tp|inr}}`],
      ['Net debt falls as guided capex stays at ₹150-200 cr', 'Medium-High', `We have net debt of ₹${n0(-F.treasury[0])} cr at Mar-27E and about nil at Mar-29E`],
      ['The company starts earnings calls and publishes utilisation again', 'Low', 'Would lift the governance and predictability flags'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**Unrounded:** ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} (${pc1(TP.upUnrounded)}); the unrounded multiple of ${n2(RAWMULT)}x gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}). ${rating} either way; the rating does not turn on rounding.`,
      `**Trust the rating more than the target.** The price needs only ${n1(need.mult)}x Sep-28E EBITDA; the rating stays BUY down to ${n1(need.buyMult)}x. But the ₹${n0(V.tp)} target rests on 2021-2024 multiples. On the windows after the break and on MOFSL's multiple the value is ₹${n0(Math.min(...low))}-${n0(Math.max(...low))}, and that is the range we would use to size a position.`,
      `**Sensitivity.** Each 1x on the multiple is ₹${n2(ebSep / shares)} a share; each ₹100 cr of Sep-28E EBITDA is ₹${perK(100)} at ${MULT.base}x and ₹${n2(100 * 12 / shares)} at 12x.`,
      `**The DCF disagrees.** At ₹${n1(dcfV)} it is ${n0(-up(dcfV))}% below the price. If profit stays flat for a fifth and sixth year, the DCF is the right answer and this is not a BUY.`,
      `**What would change our mind:** Q2 or Q3FY27 EBITDA back under ₹220 cr; another related-party investment; a rise in the US duty. On the other side, two quarters of double-digit growth in towels and sheets.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'US share of sales', v: '38%', d: 'FY26; exports 54%; top five customers 60-65% of home textiles' },
      { k: 'EBITDA margin', v: '13.0% → 16.8%', d: `FY26 → Q1FY27 (Screener basis); GAM FY28E ${n1(F.ebitdaMargin[1])}%` },
      { k: 'Utilisation', v: '63% / 47%', d: 'Bath linen / bed linen, FY26 (CARE)' },
      { k: 'EV ÷ FY28E EBITDA', v: `${n1(fwdEvNow)}x`, d: `own forward median ${n1(OWN.med)}x; last 12 months ${n1(OWN_12M)}x; our ${MULT.base}x` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

const glossary = {
  id: 'glossary', nav: 'Glossary', kicker: 'Appendix', title: 'Glossary',
  blocks: [
    { exhibit: { type: 'table', title: 'Terms used in this report', head: ['Term', 'What it means'], wide: [1], rows: [
      ['Home textiles', 'In this report: towels (bath linen) and bed sheets (bed linen).'],
      ['Terry towel', 'The ordinary looped-pile cotton towel.'],
      ['Spindle / loom', 'The machines that spin fibre into yarn / weave yarn into fabric.'],
      ['Captive yarn', 'Yarn the company spins and uses in its own towels and sheets.'],
      ['Inter-segment sales', 'Sales from one unit of the company to another (here, yarn to the towel and sheet units); removed when the group\'s revenue is added up.'],
      ['Cotton-yarn spread', 'The selling price of yarn less the cost of the cotton in it.'],
      ['Inventory gain', 'Profit made because raw material bought earlier at a lower price is sold, as product, after prices have risen. It does not repeat.'],
      ['Utilisation', 'Output as a share of installed capacity.'],
      ['Agro-based paper', 'Paper made from crop residue such as wheat straw instead of wood.'],
      ['Section 301', 'A US trade-law power to impose duties with no fixed end after an investigation.'],
      ['FTA', 'Free trade agreement.'],
      ['RoSCTL / RoDTEP', 'Indian export incentives that refund taxes and levies built into the cost of exported goods.'],
      ['Related party', 'A company or person connected to the promoters, directors or managers.'],
      ['Associate', 'A company in which the group holds 20-50%; its share of profit is one line in the accounts.'],
      ['Chairman Emeritus', 'An honorary title; the holder is not a director.'],
      ['NCD', 'Non-convertible debenture: a bond.'],
      ['ESOP', 'Employee stock option plan.'],
      ['EBITDA (company / Screener)', 'Operating profit before depreciation. The company includes other income; Screener, and this report, exclude it.'],
      ['Segment EBIT', 'A segment\'s profit before unallocated costs, interest and tax.'],
      ['EV/EBITDA', 'Market value plus net debt, divided by EBITDA.'],
      ['Sep-28E', 'Half of FY28E plus half of FY29E: the 12-month-forward earnings the market will look at in September 2027.'],
      ['Sector move', 'How far comparable stocks trade above or below their own five-year median multiple on the valuation date.'],
      ['Trough year', 'Under the house rule, a year whose earnings are below half the best of the prior three years; left out of the median.'],
      ['DCF / WACC', 'Discounted cash flow valuation / the blended cost of equity and debt used as the discount rate.'],
    ], source: 'GAM Research' } },
  ],
};

const statementNotes = {
  'sales@FY22': '+54%: pandemic demand and high yarn prices. Still the record.',
  'ebitda@FY22': '₹1,520 cr, margin 21.7%: the peak.',
  'ebitda@FY23': '−38%: record cotton prices; US retailers cut stock.',
  'pat@FY24': '₹350 cr. TGCL (63.95%) sold for ₹36.55 cr in Sep-2023.',
  'capex@FY24': '₹647 cr after ₹779 cr in FY23: capacity in yarn and home textiles.',
  'sales@FY26': '−4%: US duty of 25% then 50% from Aug-2025; bed sheets −26%.',
  'dep@FY26': '₹317 cr against ₹366 cr; the report gives no reason in what we read.',
  'pat@FY26': '₹377 cr. EPS on 509.6 cr shares.',
  'cfo@FY26': '₹760 cr; capex ₹316 cr, TGCL ₹250 cr, dividend ₹255 cr.',
  'ebitda@Q3FY26': 'Margin 8.6% under the 50% US duty.',
  'ebitda@Q1FY27': 'Margin 16.8%; yarn EBIT ₹146 cr, partly an inventory gain (Crisil).',
  'sales@FY27E': 'GAM: +8.2%; CARE "over 8%", Crisil 7-8%.',
  'ebitdaMargin@FY27E': 'GAM: 14.5%; CARE 14-15%, Crisil 15-16%, MOFSL 14.0%.',
  'ebitdaMargin@FY29E': 'GAM: 14.8%, against 21.7% in FY22.',
  'dep@FY27E': 'GAM: near the Q1FY27 run-rate of ₹70 cr a quarter.',
  'dividends@FY27E': 'About ₹0.50 a share, as declared in May 2026.',
};

module.exports = { risks, glossary, statementNotes };
