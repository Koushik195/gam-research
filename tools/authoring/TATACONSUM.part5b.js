// Tata Consumer report, part 5b: valuation charts, scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./TATACONSUM.ctx2');
const { r10, vsCmp } = require('./TATACONSUM.part5');
const { F, SC, n0, n1, price, mv, HB, sBaseWk, scrEv, HEV, EVM, evTtmNow, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, MULT, epsSep, val, SENS, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, TR, debtLike, debtLikePs, keV, epsBase, medTp } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 6.5 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const valuationTail = [
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every weekly close; post-rights basis', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (rights-adjusted before 26-Jul-2024); EPS before exceptional items (FY20-24 × 0.98772); GAM FY27-28E' },
    { type: 'line', title: `Trailing EV/EBITDA (Screener): median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Enterprise value ÷ trailing EBITDA (x), Screener series', x: scrEv.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: scrEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in EV/EBITDA chart; GAM (now: market value less net cash after leases over trailing EBITDA)' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} India growth +2pp a year and margin +0.7pp, international +1pp/+0.5pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} India growth −3pp a year and margin −1pp, international −2pp/−1pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x Sep-28E, the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (company definition less leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
    ['Memo: debt-like items not deducted (Capital Foods 25% commitment, contingent consideration)', `₹${n0(debtLike)} cr (~₹${n0(debtLikePs)} a share)`],
    ['Memo: Tata Starbucks JV', 'Not in the cash flows (equity-accounted, loss-making); not valued separately'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At an ${n1(keV)}% cost of equity Tata Consumer's cash flows are worth ~₹${n0(mv('dcf').value)} a share; the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6))}). The gap is common to every premium Indian consumer stock we cover; it is why we use the street's P/E method for the target and read the DCF as a warning that the multiple, not the cash flow, carries the valuation.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good franchise in transition, growing faster than most staples, at a price that already pays for that growth once the sector de-rating is applied',
  blocks: [
    { callout: `**What you are buying:** India's #1 salt and #2 tea brands, 4.5 mn outlets, a set of growth businesses compounding at ~30% (36% of India sales), Tetley and Eight O'Clock abroad, half of Tata Starbucks, a strong Tata parent, ₹${n0(TR.mar26.netCashCompany)} cr of net cash and EPS growth we model at ~${n1(X.epsCagrFwd)}% a year. **What you are not buying:** high returns (ROE ~7%, ₹19,000 cr of goodwill and brands), protection from tea and coffee cycles, a wide moat in the new categories, or a high dividend (yield ~${n1(divYield)}%).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x FY26 EPS before exceptional items, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E. FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below the stock's ${n1(HB.med)}x forward median since 2021, about the FMCG set's ${X.pc2(SET_FACTOR)} de-rating. On the street's method, our EPS and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, below the ₹${n0(medTp)} median of the dated street targets because we apply the sector de-rating. The EV/EBITDA cross-check is close; the DCF (₹${n0(mv('dcf').value)}) is not. The honest reading: the de-rating has made the stock fair, not cheap; it needs the growth businesses to keep delivering.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Growth businesses hold ~30% through FY27 with rising margins (Sampann, RTD, Capital Foods)', 'Medium', 'Quarterly growth-business revenue and India segment margin'],
      ['Tea price increases stick without losing volume; India margin at 16%+', 'Medium', 'Tea volume, India segment result'],
      ['US coffee margins recover as coffee prices fall', 'Medium-high', 'International segment margin'],
      ['Capital Foods/Organic India returns improve; no more expensive deals', 'Medium', 'Their revenue, gross margin, earn-out remeasurements'],
      ['The FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer multiples; flows into staples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Tea inflation runs ahead of pricing (as in FY25)', 'Medium', `India margin −1pp ≈ ₹${n0(X.SEGF.in.revenue[1] / 100)} cr of FY28E EBITDA, ₹${n1(X.SEGF.in.revenue[1] / 100 * (1 - X.AS.taxRate[1] / 100) / X.SHARES)} of EPS (~${Math.round(X.SEGF.in.revenue[1] / 100 * (1 - X.AS.taxRate[1] / 100) / X.SHARES / F.eps[1] * 100)}%)`],
      ['Growth businesses slow to ~15-20% as categories crowd (HUL, ITC, regional, D2C, quick-commerce private labels)', 'Medium', 'Bear case: India growth −3pp a year'],
      ['UK black tea keeps shrinking; currency reverses', 'Medium', 'International growth and rupee profit'],
      ['De-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EPS: ~₹${n0(val(MULT.bear))}`],
      ['Further acquisitions at high prices; the Capital Foods 25% costs more than booked', 'Medium', `Commitment ₹${n0(TR.mar26.purchaseCommitment)} cr at Mar-26`],
      ['Tata Starbucks losses persist', 'Low-medium', '~₹0.5 of EPS a year'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; on the stock's own move (${SENS.own}x) fair value would be ~₹${n0(val(SENS.own))}; with no sector factor (${SENS.noFactor}x) ~₹${n0(val(SENS.noFactor))}.`,
      `**Position:** a quality growth holding to accumulate on weakness rather than chase; we would buy below ~₹${n0(buyBelow)} or on evidence that the growth businesses can sustain ~30% with margins moving towards the company's 17-20% ambition.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'India volume growth, Q1FY27', v: `${Q1.indiaUvgPct}%`, d: 'underlying, India business' },
      { k: 'Growth businesses', v: `${Q1.growthBizShareOfIndiaPct}%`, d: `of India sales, +${Q1.growthBizGrowthPct}% YoY` },
      { k: 'EBITDA margin (company)', v: `${Q1.ebitdaMarginPct}%`, d: 'Q1FY27, +70bp; FY27 guide +50-70bp' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
