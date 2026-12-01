// United Spirits report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./UNITDSPR.ctx');
const { r10, vsCmp } = require('./UNITDSPR.part5v');
const { F, SC, AS0, n0, n1, price, mv, MULT, epsSep, coreVal, val, RCB_PS, RCB_NET, dcfCore, dcfPlus, evPlus, peFY27, peFY28, peSep28, fwdNowVsMed, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1S, netCash26, medTp } = X;
const M = X.X, HB = M.HB, DV = X.M.forecast.dcf;
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 7 && dcfAt(impliedKe, 6) + RCB_PS < price) impliedKe -= 0.1;
const SB = AS0.scenarios;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios (all include RCB at ₹' + n0(RCB_PS) + ')', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${SB.bull.narrative} Volume +${SB.bull.volumeGrowthDelta}pp, price/mix +${SB.bull.revPerUnitDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor) × Sep-28E EPS ₹${n1(epsSep.bull)} = ₹${n0(coreVal('bull'))} + RCB.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E core EPS of ₹${n1(epsSep.base)} = ₹${n0(coreVal('base'))} + ₹${n0(RCB_PS)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${SB.bear.narrative} Volume ${SB.bear.volumeGrowthDelta}pp, price/mix ${SB.bear.revPerUnitDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor) = ₹${n0(coreVal('bear'))} + RCB. If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * epsSep.bear + RCB_PS))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary (continuing business; RCB added at the end)', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (excluding RCB proceeds)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    ['12-month DCF value of the core (rounded)', '{{dcf.intrinsicTp|inr}}'],
    { hl: true, cells: ['**Plus RCB net proceeds = DCF value incl. RCB**', `**₹${n0(dcfPlus)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.9 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value of the core (₹, excl. RCB): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At an ${n1(DV.ke)}% cost of equity the core is worth ~₹${n0(dcfCore)} a share, ₹${n0(dcfPlus)} with RCB; the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6) + RCB_PS)} incl. RCB). Working capital (28.5% of sales) absorbs a large part of each year's cash. We use the street's P/E method for the target and treat the DCF as a reminder that the de-rating could go further.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the broadest premium spirits portfolio among listed Indian companies and a cash windfall, but a core priced for growth it is not yet delivering; ${rating} on the house rule`,
  blocks: [
    { callout: `**What you are buying:** India's largest listed spirits company, 90% premium, with Diageo's Scotch and global brands, one of the widest routes to market (34 units, 75,000+ outlets), a 46% gross margin, ~22% ROE, ₹${n0(netCash26)} cr of net cash and ₹${n0(RCB_NET)} cr of RCB proceeds to come (₹${n0(RCB_PS)} a share), a ~${n1(divYield)}% dividend yield and direct exposure to the UK FTA. **What you are not buying:** volume growth (2.5% a year FY23-26), pricing power (states set prices), protection from state policy (Maharashtra), or control (Diageo 56.7% sets transfer prices).` },
    { callout: `**What you are paying:** ₹${n0(price)} less ₹${n0(RCB_PS)} of RCB cash leaves ₹${n0(price - RCB_PS)} for the core: ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E core EPS, ${Math.abs(Math.round(fwdNowVsMed))}% below USL's ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its medians. On the street's method, our EPS (below the street) and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. EV/EBITDA (₹${n0(evPlus)}) is a little higher, the DCF (₹${n0(dcfPlus)}) much lower; every broker target (median ₹${n0(medTp)}) is higher. The honest reading: the stock has not de-rated as much as staples, and the RCB cash is already in the price.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['P&A volume back to 5-6% in H2FY27 with Maharashtra lapped and Karnataka volumes up', 'Medium', 'Quarterly P&A volume, ex-Maharashtra'],
      ['FTA savings visible in gross margin (>48%) without a matching A&P step-up', 'Medium', 'Gross margin, A&P %'],
      ['McDowell\'s No.1 relaunch wins back lower-prestige share', 'Low-medium', 'Brand commentary; volumes in UP, Rajasthan, Haryana'],
      ['A special dividend of the RCB proceeds', 'Medium', 'Board decision after completion'],
      ['More states adopt alcohol-in-beverage taxation (Karnataka model)', 'Low', 'State excise policies (April each year)'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Another state protects local makers (Maharashtra-style) or raises excise sharply', 'Medium', 'A 6-7% state (Karnataka-size) losing a fifth of volume ≈ −1.3% of P&A sales'],
      ['RCB deal delayed or renegotiated (BCCI approval)', 'Low', `₹${n0(RCB_PS)} a share is ${Math.round(RCB_PS / price * 100)}% of the price`],
      ['Scotch price war after the FTA; rupee weakness eats the duty saving', 'Medium', 'Each 1pp of FY28E margin ≈ ₹1.5 of EPS (~6%)'],
      ['Glass, packaging and freight stay high with crude', 'Medium', 'Bear case: margin −1pp'],
      ['FMCG de-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
      ['Legacy litigation (UB era) or the RCB stampede cases produce a cost', 'Low', 'Not quantifiable; contingent liabilities ₹820 cr'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the sector factor.** Each 1x on the core P/E is ~₹${n0(epsSep.base)} a share; on the alcobev factor (${M.SENS.alco}x) fair value would be ~₹${n0(val(M.SENS.alco))} (HOLD); with no sector factor (${M.SENS.noFactor}x) ~₹${n0(val(M.SENS.noFactor))}.`,
      `**Position:** we would not chase the stock ahead of RCB completion and H2 volume evidence; we would revisit near ~₹${n0(sellAbove)} (HOLD) and buy below ~₹${n0(buyBelow)}.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'P&A share of net sales', v: `${Math.round(Q1S.paNsv / Q1S.nsv * 1000) / 10}%`, d: 'Q1FY27 (86% in FY23)' },
      { k: 'P&A volume, Q1FY27', v: '−1.3%', d: '+6.4% excluding Maharashtra' },
      { k: 'RCB net proceeds', v: `₹${n0(RCB_PS)}`, d: `a share (₹${n0(RCB_NET)} cr after tax)` },
      { k: 'Core forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
