// Radico Khaitan report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./RADICO.ctx');
const { vsCmp } = require('./RADICO.part5v');
const { F, SC, AS0, n0, n1, price, mv, MULT, epsSep, val, r10, dcfV, evV, peFY27, peFY28, peSep28, fwdNowVsMed, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1S, netCash26, medTp, luxury26 } = X;
const M = X.X, HB = M.HB, S = M.SENS, DV = X.M.forecast.dcf, SB = AS0.scenarios;
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12.5; while (impliedKe > 7 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const rup = t => String(t ?? '').replace(/Rs ?(?=[0-9])/g, '₹');
const sepB = k => SC[k].blend.methods.find(m => m.key === 'pe').metric;

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${rup(SB.bull.narrative)} Revenue growth +${SB.bull.revenueGrowthDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor) × Sep-28E EPS ₹${n1(sepB('bull'))}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${rup(SB.bear.narrative)} Revenue growth ${SB.bear.revenueGrowthDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * sepB('bear')))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after leases and acceptances)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 1.0 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At a ${n1(DV.ke)}% cost of equity Radico is worth ~₹${n0(dcfV)} a share; the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6))}). We use the street's P/E method for the target and treat the DCF as a reminder of how much long-dated growth the price already holds.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: the best operator in Indian spirits, growing ~20% a year with a clean balance sheet, at a price that already pays for it; ${rating} on the house rule`,
  blocks: [
    { callout: `**What you are buying:** India's fastest-growing listed spirits company: P&A volume +21% a year since FY21 and +36% in Q1FY27, ~60% of Indian vodka with Magic Moments, a ₹${luxury26} cr luxury range of real craft credibility (Rampur, Jaisalmer), grain and malt from its own distilleries, EBITDA margin up from 11% (FY23) to 21% (Q1FY27), ROE ~24% on our numbers and net cash from FY28E. **What you are not buying:** pricing power (states set prices), scale against the leader, protection from flavoured-vodka copycats and state policy swings, or a governance premium (family pay and related entities).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS, ${Math.round(fwdNowVsMed)}% above Radico's own ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its medians. On the street's method, our EPS (close to the street) and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. EV/EBITDA (₹${n0(evV)}) says the same; the DCF (₹${n0(dcfV)}) less. Every broker target (median ₹${n0(medTp)}) is higher because brokers pay 55-60x. The honest reading: this is a SELL on valuation, not on the business, and it rests on the sector factor; without it our value is ~₹${n0(val(S.noFactor))} (HOLD).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['P&A volume above 25% into FY28 (vodka, Karnataka, new launches)', 'Medium', 'Quarterly P&A volume and Magic Moments cases'],
      ['A large state opens: Tamil Nadu retail reform or Bihar lifting prohibition', 'Low-medium', 'State excise policies; management commentary'],
      ['Luxury scales to ₹1,000 cr with margins visible', 'Medium', 'Luxury revenue (₹475 cr in FY26)'],
      ['A sector re-rating (FMCG medians recover)', 'Medium', 'FMCG P/E vs five-year medians'],
      ['A higher payout once debt-free', 'Medium', 'Board decision after Q2FY27'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Flavoured-vodka competition slows Magic Moments', 'Medium', 'Each 5pp of FY28E P&A volume ≈ 2.5% of revenue, ~3-5% of EPS'],
      ['Grain/molasses or glass spike (an FY22-23 repeat)', 'Medium', 'FY22-23 cut the margin from 17.2% to 11.5%; each 1pp of FY28E margin ≈ ₹4.3 of EPS'],
      ['UK FTA: cheaper Scotch and malts on the luxury shelf', 'Medium', 'Luxury is ~8% of revenue but a larger share of profit growth'],
      ['State reversals (Maharashtra-style protection, Andhra base, price freezes)', 'Medium', 'Regular volume already −15% in Q1FY27'],
      ['FMCG de-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
      ['Governance: pay, related parties, capital diversions', 'Low', 'Small today (₹30 cr of family pay; ₹85 cr in land companies and D\'YAVOL)'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the sector factor.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; on the alcobev factor (${S.alco}x) fair value would be ~₹${n0(val(S.alco))} (still SELL); with no sector factor (${S.noFactor}x) ~₹${n0(val(S.noFactor))} (HOLD).`,
      `**Position:** own the business, not the price: we would accumulate below ~₹${n0(sellAbove)} (HOLD territory) and buy below ~₹${n0(buyBelow)}, and revisit if P&A growth holds above 25% into FY28 or the FMCG de-rating reverses.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'P&A volume growth, Q1FY27', v: '+36%', d: 'guidance FY27: over 25%' },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1S.ebitdaMargin}%`, d: '13.0% in Q1FY25' },
      { k: 'Magic Moments share of vodka', v: '~60%', d: '3.25 mn cases in Q1 (+43%)' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
