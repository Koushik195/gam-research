// Honasa report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./HONASA.ctx');
const { F, SC, AS0, n0, n1, price, MULT, epsSep, val, r10, dcfV, evV, peFY27, peFY28, peSep28, rating, ruleText, buyBelow, sellAbove, Q1, medTp, FY26, rup, FROM_TXT, A, b } = X;
const M = X.X, HB = M.HB, S = M.SENS, FA = M.FACTOR, DV = X.M.forecast.dcf, SB = AS0.scenarios;
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = DV.ke; while (impliedKe > 7.2 && dcfAt(impliedKe, DV.terminalGrowth) < price) impliedKe -= 0.1;
const sepB = k => SC[k].blend.methods.find(m => m.key === 'pe').metric;
const rNF = require('../../src/ratings').ratingFor((val(S.noFactor) / price - 1) * 100);

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${rup(SB.bull.narrative)} Revenue growth +${SB.bull.revenueGrowthDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile of the window, a pre-break level, × factor) × Sep-28E EPS ₹${n1(sepB('bull'))}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${rup(SB.bear.narrative)} Revenue growth ${SB.bear.revenueGrowthDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * sepB('bear')))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27E (after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (cost of equity = WACC; rf 6.5% + 0.9 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(DV.ke)}% and ${DV.terminalGrowth}% terminal growth Honasa is worth ~₹${n0(dcfV)} a share on cash flows, of which ~₹${n0(DV.netCash / F.shares)} is net cash; the price needs a discount rate of about ${n1(impliedKe)}% on the same cash flows, or growth well above the high-teens plan for longer. Cash conversion is not the issue (working capital is ~zero and capex small); the issue is that ~${Math.round(DV.tvShare)}% of the value sits beyond FY42E. The DCF is more generous than the multiple, and still says the stock is expensive.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a well-run recovery with two strong brands and a clean balance sheet, priced at 40x next year's earnings in a sector that has de-rated; ${rating} on the house rule`,
  blocks: [
    { callout: `**What you are buying:** India's largest digital-first beauty company: Mamaearth (~₹1,300 cr, growing again), The Derma Co (₹1,000 cr run-rate, teens margin), six brands above ₹100 cr of run-rate, a 70% gross margin, negative working capital, ~₹1,040 cr of cash and no debt, founders who own 35% and run the business, and a plan for ₹5,500 cr of revenue and ~15% EBITDA margin by FY31. **What you are not buying:** a moat incumbents cannot copy (HUL bought Minimalist), a proven offline system (two years old, after one reset), cost advantages (products are bought in; A&P is a third of sales), or earnings free of swings (FY25 EPS fell 35%; ESOP charges and treasury income move the quarters).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS on our (consensus-level) numbers, above Honasa's own ${n1(HB.med)}x forward median since ${FROM_TXT}, while the 11-name FMCG set trades ${Math.abs(FA.pe).toFixed(0)}% below its medians over the same months. On the street's method, our EPS and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. EV/EBITDA gives ₹${n0(evV)}; the DCF ₹${n0(dcfV)}. Brokers' targets (median ₹${n0(medTp)}) use the same earnings and ~50x. The honest reading: the stock has already priced the turnaround (+${n0(X.chg12m)}% in a year, from ₹292 to ₹${n0(price)}); without any sector factor our value is ~₹${n0(val(S.noFactor))} (${rNF === rating ? 'still ' + rating : rNF}), and only at the street's ~50x is there real upside. This is a SELL on price, not a view that the recovery is false.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth stays above 20% with A&P at or below ~32% of sales through FY27', 'Medium', 'Quarterly A&P ratio; reported growth from Q2FY27 (no more settlement gap)'],
      ['A third brand passes ₹300-500 cr (Reginald Men, Aqualogica after its relaunch)', 'Medium', 'Younger-brand growth excluding Reginald Men (30%+ in Q1FY27)'],
      ['Offline proves itself: Mamaearth past 3 lakh outlets, The Derma Co offline share up, no new stock correction', 'Medium', 'Primary vs secondary growth; distributor stock days; receivable days'],
      ['The venture overhang clears (Peak XV, Sequoia, Sofina, Stellaris ~24% at Jun-2026)', 'Medium-high over 12 months', 'Block deals; FII/DII holdings'],
      ['FMCG re-rates towards its medians', 'Medium', 'The 11 peers\' P/E against their medians since Apr-2024'],
      [`Price falls below ~₹${n0(buyBelow)}`, '–', 'Our BUY threshold on today\'s numbers'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Mamaearth slows again (as in FY24-25)', 'Medium', 'Each 5pp of Mamaearth growth ≈ 2.5% of revenue and ~4-5% of EPS (at ~25% incremental margin)'],
      ['Actives competition (HUL-Minimalist, others) forces A&P back up', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * 0.75 / X.SHARES)} of EPS (~${Math.round(F.sales[1] / 100 * 0.75 / X.SHARES / F.eps[1] * 100)}%)`],
      ['Another offline correction', 'Low-medium', 'Q2FY25 showed it: revenue −7%, EBITDA −₹31 cr in a quarter'],
      ['A large or poor acquisition', 'Medium', 'Momspresso (₹152 cr) was written off within a year; ₹1,040 cr of cash is available'],
      ['Platform risk: marketplace and quick-commerce terms, ad-cost inflation on Google/Meta', 'Medium', 'Online is 68% of sales; the Flipkart settlement change shows how terms can move'],
      ['Stock supply from venture funds', 'High', 'Each block so far came at a 3.5-4% discount and pressed the price for weeks'],
      ['FMCG de-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor:** the multiple. Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; the post-break window gives ${S.postBreak}x (₹${n0(val(S.postBreak))}), no sector factor ${S.noFactor}x (₹${n0(val(S.noFactor))}), the street's 50x ~₹${n0(r10(50 * epsSep.base))}. Earnings matter less: the bull case's extra EPS is worth ~₹${n0(r10(MULT.base * (sepB('bull') - epsSep.base)))} at our multiple.`,
      `**Position:** for holders, the recovery is in the price; we would reduce into strength. For buyers, wait for price (below ~₹${n0(sellAbove)} for a HOLD, ~₹${n0(buyBelow)} for a BUY) or for proof that growth above 20% and a falling A&P ratio can coexist through FY27. We would revisit after Q2FY27 results (due by mid-November 2026).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.reportedGrowth}%`, d: `+${Q1.lflGrowth}% like-for-like; volume +${Q1.uvg}%` },
      { k: 'Advertising, FY26', v: `${FY26.adPct}% of sales`, d: `36.0% in FY25; ${Q1.adPct}% in Q1FY27` },
      { k: 'Cash, Mar-2026', v: `₹${n0(X.T.mar26.gross)} cr`, d: 'no debt; leases ₹135 cr' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2024` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
