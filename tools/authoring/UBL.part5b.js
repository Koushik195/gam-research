// United Breweries report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./UBL.ctx');
const { r10, vsCmp } = require('./UBL.part5v');
const { F, SC, AS0, n0, n1, price, mv, MULT, HB, epsSep, val, peFY27, peFY28, peSep28, fwdNowVsMed, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, ND26, medTp, pre, ndEnd } = X;
const M = X.X, DV = X.M.forecast.dcf;
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 6.6 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const SB = AS0.scenarios;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${SB.bull.narrative} Volume +${SB.bull.volumeGrowthDelta}pp, price/mix +${SB.bull.revPerUnitDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor) × Sep-28E EPS ₹${n1(epsSep.bull)}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${SB.bear.narrative} Volume ${SB.bear.volumeGrowthDelta}pp, price/mix ${SB.bear.revPerUnitDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash (negative = net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.9 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At an ${n1(DV.ke)}% cost of equity UBL is worth ~₹${n0(mv('dcf').value)} a share; the price implies a discount rate ${impliedKe > 6.7 ? `of about ${n1(impliedKe)}%` : 'below 6.7%'} with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6))}). Beer needs plants, bottles and coolers (capex ~4% of sales) and UBL's working capital is 29% of sales, so little of each year's profit reaches free cash flow. We use the street's P/E method for the target; the DCF is the strongest argument against the rule-based BUY.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: India's beer leader with a real volume tailwind but seven years without profit growth; the house rule says ${rating} because it applies UBL's own (very high) multiple history, and we would not lean on that`,
  blocks: [
    { callout: `**What you are buying:** India's largest brewer (~207 mn cases, around half the market), Kingfisher and Heineken, the widest route to market, a parent that is investing, and a category that grew 13% in Q1FY27 as states cut beer taxes. **What you are not buying:** pricing power (states set it), stable costs (glass, cans, malt, freight follow crude and the rupee), cash generation (operating cash flow 10-54% of EBITDA in FY24-26; net debt ₹${n0(ND26)} cr and rising in our model), or a record of turning volume into profit (EPS before one-offs ₹${n1(pre[2019])} in FY19, ₹${n1(pre[2026])} in FY26).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS: expensive on any absolute yardstick, but ${Math.abs(Math.round(fwdNowVsMed))}% below UBL's own ${n1(HB.med)}x forward median. The house rule (own median × the ${SET_FACTOR}% FMCG factor = ${MULT.base}x) gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. The street's own multiples (48-60x) on our EPS give ₹${n0(X.atOurs(X.mosl))}-${n0(r10(60 * F.eps[1]))}, below the price; the DCF gives ₹${n0(mv('dcf').value)}; the median broker target is ₹${n0(medTp)}. The honest reading: the BUY rests on the market again paying ~${MULT.base}x for UBL's earnings recovery, as it did in 2021-25. If it pays the street's ~50x instead, the stock is roughly fairly priced on our numbers.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['More states copy Karnataka\'s alcohol-in-beverage tax', 'Medium', 'State excise policies (usually April); management says several states are in discussion'],
      ['Gross margin back above 44% as war costs fade and price rises stick', 'Medium', 'Quarterly gross margin; glass, aluminium and freight prices'],
      ['Premium growth back to 20%+ while staying margin-accretive', 'Medium', 'Premium volume growth each quarter'],
      ['State dues collected; working capital and debt fall', 'Low-medium', 'Receivable days; short-term borrowings'],
      ['Supreme Court sets aside the CCI penalty', 'Low', '₹179 cr deposit returned; ₹751.83 cr liability gone'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Wet or short summer (Q1 is >35% of EBITDA)', 'Medium', 'Q2FY26 showed −3% volume; a weak Q1 can halve a year\'s growth'],
      ['Costs stay high (crude, glass, aluminium, rupee) and states delay price approvals', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * 0.74 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.74 / X.SHARES / F.eps[1] * 100)}%)`],
      ['A state freezes prices or stops paying (Telangana 2025)', 'Medium', 'Volume loss and receivables; more short-term debt'],
      ['AB InBev / Carlsberg spend for share in premium and open-market states', 'Medium', 'Trade spend up or share down (Haryana, Q1FY27)'],
      ['CCI penalty upheld', 'Low-medium', '₹572 cr more to pay (~₹22 a share) plus interest'],
      ['The market keeps de-rating UBL toward the street\'s multiples', 'High', `At the bear multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}; at 50x: ~₹${n0(val(50))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on P/E is ~₹${n0(epsSep.base)} a share. The base uses UBL's own history; on the street's 50x the value is ~₹${n0(val(50))}, on the last 12 months' own median (${M.SENS.last12mOwn}x, no factor) ~₹${n0(val(M.SENS.last12mOwn))}.`,
      `**Position:** the rating follows the rule, but our conviction is low: we would want to see H2FY27 margins recover (gross margin back above 43%) and working capital fall before treating UBL as a BUY in practice.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Category growth, Q1FY27', v: `+${Q1.industryGrowth}%`, d: `UBL sell-out +${Q1.sellOutGrowth}%, sell-in +${Q1.volumeGrowth}%` },
      { k: 'EBITDA margin, FY26', v: `${n1(X.A.ebitdaMargin[X.b])}%`, d: '17.6% in FY19' },
      { k: 'Net debt, Mar-26', v: `₹${n0(ND26)} cr`, d: '₹900 cr net cash at Mar-22' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
