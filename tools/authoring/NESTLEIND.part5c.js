// Nestlé India report, part 5c: risks and the honest summary.
const X = require('./NESTLEIND.ctx2');
const { F, AS, n0, n1, price, mv, HB, MULT, epsSep, val, SENS, peTtm, peTtmBefore, peFY27, peFY28, peSep28, fwdNowVsMed, SET_FACTOR, rating, ruleText, buyBelow, sellAbove, divYield, Q1, streetPeOurs, SHARES } = X;
const { vsCmp } = require('./NESTLEIND.part5');
const { fromPeak } = require('./NESTLEIND.part4');
const epsPerPp = (F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES;

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a superb franchise in a genuine growth spurt, priced as if the spurt and the old multiple both last',
  blocks: [
    { callout: `**What you are buying:** one of India's strongest packaged-food franchises: MAGGI (market leader in noodles), NESCAFÉ (20 straight quarters of double-digit growth), KitKat (Nestlé's largest KitKat market in the world), Cerelac, Lactogen and Everyday, sold through 6.2 million outlets and made in nine factories, with Nestlé S.A.'s science and portfolio behind it. Volume growth accelerated from ~4% a year to double digits in FY26-27, debt is gone and the capex wave is largely done. **What you are not buying:** pricing power where Nestlé wants volume, a growing milk-and-nutrition business (a third of sales, shrinking in tonnes until Q1FY27), control of the brands (licensed for 4.5% of sales) or a cheap stock.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing reported EPS (${n1(peTtmBefore)}x before one-offs), ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below Nestlé's ${n1(HB.med)}x forward median since 2021, while the eleven-company FMCG set trades ${Math.abs(SET_FACTOR)}% below its own five-year medians. Applying the house method (own median × sector factor = ${MULT.base}x) to Sep-28E EPS of ₹${n1(epsSep.base)} gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. The street (60-69x) is not wrong about the business; it simply has not marked Nestlé down with the sector. The DCF (₹${n0(mv('dcf').value)}) says even our target is generous on cash flows. The honest reading: you are paying for the fastest volume growth Nestlé India has reported in at least five years at close to its old multiple, at a time when the same market pays 28% less for the rest of FMCG.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume growth stays near 10% after the GST cut enters the base (Q3-Q4FY27)', 'Medium', 'Domestic growth and real internal growth each quarter'],
      ['Milk Products & Nutrition sustains double-digit growth', 'Low-medium', 'Annual tonnes; Everyday, Lactogen and Cerelac commentary'],
      ['Margins above 25% as coffee deflation and savings outrun milk and cocoa costs', 'Low-medium', 'Gross margin; advertising ratio'],
      ['An FMCG re-rating (the sector factor narrows)', 'Medium', 'Peers\' P/E vs their five-year medians'],
      [`A price below ~₹${n0(buyBelow)}`, '–', 'The rule gives BUY there on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Growth falls back towards 5-8% once the GST cut and the low base wash out', 'Medium', 'Bear case: revenue −3pp a year'],
      ['El Niño and dairy-protein inflation (milk powder, sugar, cocoa, palm oil)', 'Medium', `Each 1pp of margin ≈ ₹${n1(epsPerPp)} of Sep-28E EPS (~₹${n0(epsPerPp * MULT.base)} a share)`],
      ['Advertising has to stay ~40% higher to hold share', 'Medium', 'Margin flat or down despite growth'],
      ['Food-safety or labelling scrutiny (MAGGI 2015; added sugar in infant cereal)', 'Low', 'Weeks of lost sales; brand damage'],
      ['Royalty or group-import terms move against minorities', 'Low', 'Each 0.25pp of royalty ≈ 1.2% of EPS'],
      ['The market keeps paying Nestlé\'s own history (no de-rating)', 'Medium', `Street median ${X.medStreetPe}x on our FY28E ≈ ₹${n0(streetPeOurs)} (${vsCmp(streetPeOurs)}): our SELL would be wrong`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple, not the earnings.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share. Without the sector factor (${SENS.noFactor}x) fair value would be ~₹${n0(val(SENS.noFactor))}; with Nestlé's own de-rating instead of the sector's (${SENS.own}x), ~₹${n0(val(SENS.own))}. Our EPS is within 2% of consensus.`,
      `**Position:** for holders, trim towards the HOLD band (₹${n0(sellAbove)} and below) rather than exit: the franchise is intact and the stock is already ${Math.abs(Math.round(fromPeak))}% off its 2026 high. For buyers, wait for either a lower price or evidence in Q3-Q4FY27 that volumes hold near 10% on the GST base.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.revenueGrowthPct}%`, d: 'volume ~18-19%; FY25 +3%' },
      { k: 'EPS before one-offs, FY26', v: '₹16.84', d: '+6%; FY27E ₹' + n1(F.eps[0]) },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'FMCG sector vs its history', v: `${SET_FACTOR}%`, d: 'eleven-company median, P/E' },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { risks };
