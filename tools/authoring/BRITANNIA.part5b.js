// Britannia report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, and risks & honest summary.
const X = require('./BRITANNIA.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, HX, HR, HW, sAllWk, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, SET_FACTOR, ownDr, k, MULT, epsSep, val, keV, roeSus, gSus, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES, foods, noColpal } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    ['Reported EPS (house forwardMedian) × factor', `${SENS.reported}x (${n1(HR.med)}x × ${k.toFixed(4)})`, n0(val(SENS.reported)), vsCmp(val(SENS.reported)), `Same median; the base uses EPS before exceptionals (bull/bear on reported EPS ${SENS.repBull}x / ${SENS.repBear}x)`],
    ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, n0(val(SENS.allWeeks)), vsCmp(val(SENS.allWeeks)), 'House function samples every 5th week'],
    ['No sector factor (own median only)', `${SENS.noFactor}x`, n0(val(SENS.noFactor)), vsCmp(val(SENS.noFactor)), 'House rule applies the sector factor'],
    [`Britannia's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, n0(val(SENS.own)), vsCmp(val(SENS.own)), 'House rule: sector factor only (§7c)'],
    [`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, n0(val(SENS.mid)), vsCmp(val(SENS.mid)), 'No blending (§7c)'],
    [`Food sub-set (ITC, Tata Consumer, Nestlé: ${pc1(foods)})`, `${SENS.foods}x`, n0(val(SENS.foods)), vsCmp(val(SENS.foods)), 'Hand-picked sub-set; Nestlé has no five-year median on Screener (§7c)'],
    [`Set without Colgate (data looks mis-scaled: ${pc1(noColpal)})`, `${SENS.noColpal}x`, n0(val(SENS.noColpal)), vsCmp(val(SENS.noColpal)), 'Settled set governs (§7c)'],
    [`Returns-based (Gordon: ROE ${roeSus}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, n0(val(SENS.gordon)), vsCmp(val(SENS.gordon)), 'No returns adjustment in the base (§7c)'],
    ['Street: 50x / 47x on our Sep-28E EPS', '50x / 47x', `${n0(r10(50 * epsSep.base))} / ${n0(r10(47 * epsSep.base))}`, `${vsCmp(50 * epsSep.base)} / ${vsCmp(47 * epsSep.base)}`, 'Street multiples are judgement calls, close to the pre-de-rating median'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median (pre-exceptional) × sector factor'] },
  ], source: 'GAM Research (BRITANNIA.ctx.js)' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HX.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before exceptionals FY22-26, GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net treasury ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +1.5pp a year, margin +0.8pp (EPS ₹${n0(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −2pp a year, margin −1.2pp (EPS ₹${n0(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (incl. the Bel JV at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a great franchise at a fair price; the upside needs the FMCG premium to come back',
  blocks: [
    { callout: `**What you are buying:** India's biscuit leader (over a third of the market), ~28.7 lakh outlets of direct reach, a ~56% ROCE, negative working capital, net treasury and a ~${n1(divYield)}% dividend yield, with volumes growing again (~9% in Q1FY27). **What you are not buying:** pricing power, fast growth (revenue ~8% a year for a decade), a settled management team, or a promoter that leaves cash in the company.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below Britannia's ${n1(HX.med)}x forward median, but the FMCG sector trades ${Math.abs(SET_FACTOR)}% below its own. On the street's method and our (slightly below-consensus) EPS, the house multiple of ${MULT.base}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, close to the SELL line. The brokers' 47-50x targets need the sector to re-rate; the DCF (₹${n0(mv('dcf').value)}) says the price is full.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volumes hold at 8-10% through FY27 as the GST benefit builds', 'Medium', 'Quarterly tonnage; wholesale/rural recovery'],
      ['Commodities ease (palm oil, sugar, LPG) and price sticks', 'Medium', 'Gross margin back above 42%'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer P/E vs medians; rates and consumption'],
      ['Health platform and adjacencies scale (croissant, dairy, protein)', 'Medium', 'Non-biscuit share above 25%'],
      ['Lower payout to the promoter in favour of reinvestment, or debt repaid', 'Low', 'FY27 dividend and balance sheet'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Input inflation persists and only half is passed on', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n0(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS (~${n0(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%)`],
      ['Competitive grammage war at ₹5/₹10 (Parle, ITC, regionals)', 'Medium', 'Volume and margin both suffer; bear case'],
      ['FMCG de-rating deepens (multiple to the 25th percentile × factor)', 'Medium', `${MULT.bear}x Sep-28E ≈ ₹${n0(val(MULT.bear))}`],
      ['Management churn or a poor acquisition under the new team', 'Low-medium', 'Execution and capital allocation'],
      ['Related-party flows to the promoter group widen (ICDs, royalty)', 'Low', 'Governance discount'],
      ['West Asia shipping disruption returns', 'Low-medium', 'International (~6% of revenue) and fuel costs'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers: at ₹${n0(price)} the stock sits just inside HOLD.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; the brokers' 50x would put fair value at ~₹${n0(r10(50 * epsSep.base))}. Each 1pp of FY28-29E EBITDA margin is ~₹${n0((F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of Sep-28E EPS (~₹${n0((F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES * MULT.base)} a share at ${MULT.base}x).`,
      `**Position:** a quality holding for a defensive portfolio, not a re-rating trade; we would add below ~₹${n0(buyBelow)} or on evidence that gross margin holds above 41% through the cost spike.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume growth, Q1FY27', v: `~${Q1.volumeGrowthPct}%`, d: '2% in Q1FY26, 5.5% in Q4FY26' },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitdaMarginPct}%`, d: 'gross margin 41.5%; costs rising' },
      { k: 'ROCE, FY26', v: '56%', d: '~85% of profit paid out' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HX.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: V };
