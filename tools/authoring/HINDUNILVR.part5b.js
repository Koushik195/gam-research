// HUL report, part 5b: valuation charts, scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./HINDUNILVR.ctx');
const { r10, vsCmp } = require('./HINDUNILVR.part5');
const { F, SC, AS, n0, n1, price, mv, HB, sBaseWk, evHist, HEV, EVM, evTtmNow, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, MULT, epsSep, val, SENS, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, netCashCo, debtLike, debtLikePs, keV, C } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 7 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const valuationTail = [
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Ex-ice-cream price ÷ next full-year EPS before one-offs (x), every weekly close', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices restated to ex-ice-cream before 5-Dec-2025 (NSE closes × 0.9845); EPS before exceptional items; GAM FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Ex-ice-cream market value less net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and quarterly margins; net cash Mar-20 to Mar-26 (Screener basis to Mar-24, company basis after); GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Segment growth +2pp a year and margins +0.7pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Segment growth −3pp a year and margins −1pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x Sep-28E, the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
    ['Memo: debt-like items not deducted (Minimalist buy-out, indirect-tax and legal provisions)', `₹${n0(debtLike)} cr (~₹${n0(debtLikePs)} a share)`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At an ${n1(keV)}% cost of equity HUL's cash flows are worth ~₹${n0(mv('dcf').value)} a share; the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6))}). That gap is common to every premium Indian consumer stock we cover and is why we use the street's P/E method for the target and treat the DCF as a reminder that a de-rating can go further.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: the best franchise in Indian FMCG, finally growing volumes again, at a fair price once the sector de-rating is applied',
  blocks: [
    { callout: `**What you are buying:** India's largest FMCG company: #1 in categories making up >90% of turnover, 21 brands above ₹1,000 cr, 9 mn+ outlets, the biggest advertising budget in the sector, Unilever's R&D and procurement, no debt and ~₹${n0(netCashCo)} cr of net cash, a ~${n1(divYield)}% dividend yield and three quarters of 4-6% volume growth under a new team. **What you are not buying:** fast earnings growth (EPS before one-offs +4.7% a year FY21-26), pricing power in mass soaps and detergents, control over strategy and fees (Unilever 61.9%, 3.2% of turnover), or a cheap stock on cash flows.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS before one-offs, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below HUL's ${n1(HB.med)}x forward median since 2021, about where the whole FMCG set sits (${SET_FACTOR}%). On the street's method, our EPS (at the low end of the street) and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. The EV/EBITDA cross-check agrees; the DCF (₹${n0(mv('dcf').value)}) does not. The honest reading: the stock has de-rated with its sector, not because HUL broke; upside needs the volume revival to survive the oil shock and the market to stop de-rating staples.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['UVG holds at 5%+ in H2FY27 on a normal base, with soaps volumes turning positive', 'Medium', 'Quarterly USG/UVG by segment'],
      ['Crude back below $80 and palm oil easing, so margins move to the top of the 22-24% band', 'Low-medium', 'Gross margin; price actions'],
      ['Beauty & Wellbeing at double-digit USG with Minimalist above ₹1,000 cr', 'Medium', 'Segment revenue; masstige ARR'],
      ['The FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer multiples; flows into staples'],
      ['A royalty renewal (Jan-2028) on unchanged terms', 'Medium', 'Board announcements'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Oil shock persists (Brent $100+), rupee weak: HUL takes price and loses volume, or holds price and loses margin', 'Medium', 'Each 1pp of FY28E margin ≈ ₹2.4 of EPS (~5%)'],
      ['El Nino weakens rural demand in H2FY27', 'Medium', 'Bear case: growth −3pp a year'],
      ['Value players in liquids and D2C brands take share; quick-commerce trade terms squeeze margins', 'Medium', 'Home Care margin stays near 17-18% EBIT'],
      ['Higher royalty in the Jan-2028 renewal', 'Low-medium', 'Each 0.25pp of turnover ≈ ₹0.6 of EPS (~1%)'],
      ['De-rating continues: CLSA\'s ₹1,804 target is below the price', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EPS: ~₹${n0(val(MULT.bear))}`],
      ['More expensive acquisitions that dilute returns', 'Medium', 'Margin mix; goodwill'],
      ['Falling deposit rates', 'Medium', 'Each 1pp on ~₹6,000 cr of net cash ≈ ₹0.2 of EPS'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; on HUL's own move (${SENS.own}x) fair value would be ~₹${n0(val(SENS.own))}; with no sector factor (${SENS.noFactor}x) ~₹${n0(val(SENS.noFactor))}.`,
      `**Position:** a core holding for a staples portfolio rather than a trade; we would add on evidence that H2FY27 volumes hold through the oil shock, or below ~₹${n0(buyBelow)} where the rule turns BUY.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'USG / UVG, Q1FY27', v: `${Q1.usgPct}% / ${Q1.uvgPct}%`, d: 'best growth in 13 quarters' },
      { k: 'EBITDA margin (company)', v: `${Q1.ebitdaMarginTurnoverPct}%`, d: 'band 22-24% from Sep-2026' },
      { k: 'Fees to Unilever', v: '3.2%', d: 'of FY26 turnover (₹2,041 cr)' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
