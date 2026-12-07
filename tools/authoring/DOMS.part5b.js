// DOMS report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./DOMS.ctx');
const { F, SC, AS0, n0, n1, pc, price, MULT, epsSep, val, r10, dcfV, evV, peFY27, peFY28, peSep28, rating, ruleText, buyBelow, sellAbove, Q1, medTp, medPost, FY26, rup, FROM_TXT, A, b, FI } = X;
const M = X.X, HB = M.HB, S = M.SENS, FA = M.FACTOR, DV = X.M.forecast.dcf, SB = AS0.scenarios;
const { rr } = require('./DOMS.part5v');
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = DV.ke; while (impliedKe > 7.2 && dcfAt(impliedKe, DV.terminalGrowth) < price) impliedKe -= 0.1;
const sepB = k => SC[k].blend.methods.find(m => m.key === 'pe').metric;
const epsPp = F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${rup(SB.bull.narrative)} Revenue growth +${SB.bull.revenueGrowthDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile of the window × factor) × Sep-28E EPS ₹${n1(sepB('bull'))}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${rup(SB.bear.narrative)} Revenue growth ${SB.bear.revenueGrowthDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * sepB('bear')))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27E (incl. leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (cost of equity ~ WACC; rf 6.5% + 0.9 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(DV.ke)}% and ${DV.terminalGrowth}% terminal growth DOMS is worth ~₹${n0(dcfV)} a share on cash flows: free cash is small while capex runs at ₹250-265 cr a year, and growth fades from ~19% to 8% over fifteen years with the margin at ~17%. The price needs a discount rate of about ${n1(impliedKe)}% on the same cash flows, or growth well above 20% for much longer. ~${Math.round(DV.tvShare)}% of the value sits beyond FY42E. The DCF says what the multiple does not: the market pays for DOMS as a consumer brand, not for the cash it has generated so far.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong stationery franchise with real growth, hit by a cost shock, priced at ${n1(peFY28)}x next year's earnings; ${rating} on the house rule, but the rating rests on a history that our cost-hit FY27 flatters`,
  blocks: [
    { callout: `**What you are buying:** India's No. 2 branded stationery company and the pencil leader (~30% on a channel check), ~20% revenue growth for a decade, an integrated cost base (slats to tips), 6,250 distributors, a doubling of capacity under way, a Reynolds pen brand bought for US$3.7 mn, F.I.L.A.'s know-how and export links, founders who own ~44% and run it. **What you are not buying:** pricing power (₹5-10 products; 4-5% price rises against ~20% cost inflation), free cash (negative in FY25-26 and only ₹${n0(F.fcf[1])} cr in FY28E on our numbers), stable margins (~70% of inputs crude-linked) or a profitable diaper business (8.6% margin, 51.77% owned).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS on our numbers. On the street's method and the house multiple of ${MULT.base}x (own ${n1(HB.med)}x since ${FROM_TXT} × the FMCG factor ${FA.pe.toFixed(1)}%), the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, in line with the post-Q1 broker notes (median ₹${n0(medPost)}). EV/EBITDA gives ₹${n0(evV)}; the DCF ₹${n0(dcfV)}. **The honest reading:** the BUY needs the market to pay ~${MULT.base}x again, which it last did in 2025 on earnings that are now lower. Price the FY26 weeks on the street's pre-war FY27 EPS and the multiple is ${S.preWar}x (₹${n0(val(S.preWar))}, ${rr(val(S.preWar))}); the last twelve months give ${S.last12m}x (₹${n0(val(S.last12m))}, ${rr(val(S.last12m))}). The stock is ${pc(X.chg12m)} in a year: the cost shock is in the price; the recovery is not.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Raw materials ease and DOMS takes the next price round without losing share', 'Medium', 'Gross margin back above 42%; polymer prices; price actions on calls'],
      ['The new building fills within 18 months; pencils at ~8 mn a day', 'Medium-high', 'Quarterly growth above 20% in H2FY27 and FY28; capex vs guidance'],
      ['Reynolds adds volume, not only price', 'Medium', 'Office-supplies growth; Reynolds share of sales towards ~10% by FY29'],
      ['Exports to F.I.L.A. recover after the US tariff relief', 'Medium', `Related-party sales (₹${n0(FI.salesToFilaFy26)} cr in FY26); export share 13-15%`],
      ['Free cash turns positive and net debt falls', 'Medium (FY28E)', 'Cash flow after capex; director loans repaid'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Crude stays high and DOMS keeps holding prices for share', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(epsPp)} of EPS (~${Math.round(epsPp / F.eps[1] * 100)}%)`],
      ['Slow ramp of the greenfield plant', 'Medium', 'Growth falls toward the low teens; depreciation and fixed costs arrive anyway'],
      ['F.I.L.A. sells more of its 19%', 'Medium-high', 'Each block so far came at a discount (June 2026: ~9% to the market at launch)'],
      ['Uniclan losses or a write-down', 'Low-medium', 'Hygiene earned ~5% pre-tax on ₹155 cr of assets in FY26'],
      ['The FMCG de-rating deepens', 'Medium', `At the bear multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
      ['Governance slippage (related-party loans, relatives\' pay, ESOP pricing)', 'Low', 'Watch the AR related-party note and option grants'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor:** the multiple. Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; the stationery-pair factor gives ${S.stationery}x (₹${n0(val(S.stationery))}), pre-war FY27 EPS ${S.preWar}x (₹${n0(val(S.preWar))}), PL Capital's 50x on FY28E ~₹${n0(r10(50 * F.eps[1]))}. Earnings matter too: the bear case's lower EPS alone costs ~₹${n0(r10(MULT.base * (epsSep.base - sepB('bear'))))} at our multiple.`,
      `**Position:** a BUY for patient holders who accept that FY27 is a lost year for margins and that the price depends on the market paying a consumer multiple again; size it modestly, because the alternative windows say HOLD. We would add on evidence of gross margin recovery in H2FY27 and revisit after the Q2FY27 results (due by mid-November 2026).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Revenue growth, Q1FY27', v: `+${Q1.growth}%`, d: 'volume-led; 4-5% price' },
      { k: 'Gross margin, Q1FY27', v: `${Q1.grossMargin}%`, d: `${Q1.grossMarginLy}% a year earlier` },
      { k: 'Capex, FY26', v: `₹${n0(FY26.capex)} cr`, d: '₹250-275 cr guided for FY27' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2024` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
