// Marico report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, and risks & honest summary.
const X = require('./MARICO.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, FM, HR, HX, HW, sAllWk, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, SET_FACTOR, ownDr, k, MULT, epsSep, val, keV, roeSus, gSus, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES, hpc, noPghh, medTp } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const epsPer1pp = (F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES;

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    ['EPS before exceptional items × factor', `${SENS.exExc}x (${n1(HX.med)}x × ${k.toFixed(4)})`, n0(val(SENS.exExc)), vsCmp(val(SENS.exExc)), 'Same answer: exceptional items are immaterial'],
    ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, n0(val(SENS.allWeeks)), vsCmp(val(SENS.allWeeks)), 'House function samples every 5th week'],
    ['No sector factor (own median only)', `${SENS.noFactor}x`, n0(val(SENS.noFactor)), vsCmp(val(SENS.noFactor)), 'House rule applies the sector factor'],
    [`Marico's own move (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, n0(val(SENS.own)), vsCmp(val(SENS.own)), 'House rule: sector factor only (§7c)'],
    [`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, n0(val(SENS.mid)), vsCmp(val(SENS.mid)), 'No blending (§7c)'],
    [`Hair-and-personal-care sub-set (${pc1(hpc)})`, `${SENS.hpc}x`, n0(val(SENS.hpc)), vsCmp(val(SENS.hpc)), 'Hand-picked sub-set; the full set governs (§7c)'],
    [`Set without P&G Hygiene (${pc1(noPghh)})`, `${SENS.noPghh}x`, n0(val(SENS.noPghh)), vsCmp(val(SENS.noPghh)), 'Settled set governs (§7c)'],
    [`Returns-based (Gordon: ROE ${roeSus}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, n0(val(SENS.gordon)), vsCmp(val(SENS.gordon)), 'No returns adjustment in the base (§7c)'],
    ['Street: 50x / 46x on our Sep-28E EPS', '50x / 46x', `${n0(r10(50 * epsSep.base))} / ${n0(r10(46 * epsSep.base))}`, `${vsCmp(50 * epsSep.base)} / ${vsCmp(46 * epsSep.base)}`, 'Street multiples are judgement calls at the pre-de-rating level'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × sector factor'] },
  ], source: 'GAM Research (MARICO.ctx.js)' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(FM.median)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 28, lines: [{ v: FM.median, text: `Median ${n1(FM.median)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS FY22-26, GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 24, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} India growth +1.5pp and margin +0.8pp a year, International +2pp and +0.5pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} India growth −2.5pp and margin −1.2pp a year, International −3pp and −1.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (after buy-out obligations and NCI)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a strong franchise in a good part of the copra cycle, priced as if the FMCG de-rating will skip it',
  blocks: [
    { callout: `**What you are buying:** the leader in coconut oil (59% share) and value-added hair oils (~29%), a copra down-cycle that is lifting margins (Q1FY27 EBITDA +25%), India volume growth at a seven-year high, a fast-growing foods and digital portfolio, ~49% ROCE and clean governance. **What you are not buying:** cheap growth. FY26's 26% revenue growth was mostly copra price and reverses as Parachute prices fall; the new businesses are partly bought, with ₹2,055 cr still owed to their minority holders; the dividend payout fell from 85% to ~29%.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% ${fwdNowVsMed < 0 ? 'below' : 'above'} Marico's ${n1(FM.median)}x forward median, while the rest of the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own. On the street's method and our (below-consensus) EPS, the house multiple of ${MULT.base}x gives {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. The EV/EBITDA cross-check (₹${n0(mv('ev').value)}) and the DCF (₹${n0(mv('dcf').value)}) agree that the price is ahead of value; the brokers' ₹900-1,050 needs Marico to keep a ~45-50x multiple.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['India volumes hold at 8-10% as Parachute prices fall (elasticity)', 'Medium', 'Quarterly India volume; Parachute volume share'],
      ['Crude-linked inputs ease while copra stays low: margin heads back to 20%+', 'Medium', 'Gross margin above 48%; liquid paraffin and HDPE prices'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer P/E vs medians; rates and consumption'],
      ['Digital-first brands reach double-digit margins on time (end-FY27)', 'Medium', 'Plix, Beardo, Cosmix margins; obligation remeasurements'],
      ['A cheaper entry price', 'n/a', `Our rule gives BUY below ~₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Copra turns up again (El Niño) while crude inputs stay high', 'Medium', `Each 1pp of FY28-29E margin ≈ ₹${n1(epsPer1pp)} of Sep-28E EPS (~₹${n0(epsPer1pp * MULT.base)} a share)`],
      ['Parachute deflation cuts India revenue growth to high single digits', 'Medium', 'Bear case: revenue −2.5pp a year'],
      ['FMCG de-rating deepens (25th percentile × factor)', 'Medium', `${MULT.bear}x Sep-28E ≈ ₹${n0(val(MULT.bear))}`],
      ['Further D2C acquisitions or upward remeasurement of obligations', 'Medium-high', 'Cash, payout and value transfer outside the P&L'],
      ['Bangladesh politics, inflation or the taka', 'Medium', '~11% of group revenue; ~26% of group profit (FY26)'],
      ['CEO succession (term ends Mar-2028)', 'Low-medium', 'Execution and strategy continuity'],
    ], source: 'GAM Research; AR FY26 (Bangladesh share of profit)' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers: at ₹${n0(price)} the stock is well above the SELL line.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; the street's 50x would put fair value at ~₹${n0(r10(50 * epsSep.base))}. Marico's own five-year history says 45x; the house rule says the sector's 29% de-rating applies to it as well.`,
      `**Position:** a high-quality franchise we would own at a lower price. The near-term news (copra relief, volume growth, Q2FY27 results due by mid-November 2026) is good and already known; the street median target of ₹${n0(medTp)} implies the multiple holds.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'India volume growth, Q1FY27', v: `${Q1.indiaVol}%`, d: '20-quarter high; Parachute +10%' },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.margin}%`, d: 'FY26 17.3% (restated); FY24 21%' },
      { k: 'Buy-out obligations, Mar-26', v: '₹2,055 cr', d: 'Plix, Cosmix, 4700BC minorities' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(FM.median)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: { V, HR, divYield } };
