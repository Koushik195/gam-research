// Allied Blenders report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./ABDL.ctx');
const { F, SC, AS0, n0, n1, price, MULT, epsSep, val, r10, dcfV, evV, peFY27, peFY28, peSep28, SET_FACTOR, rating, ruleText, buyBelow, sellAbove, Q1, medTp, FY26, DB, ND, ndToEbitda, RAISE, rup, marginCo, FROM_TXT } = X;
const M = X.X, HB = M.HB, S = M.SENS, DV = X.M.forecast.dcf, SB = AS0.scenarios;
const dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = DV.ke; while (impliedKe > 6.2 && dcfAt(impliedKe, DV.terminalGrowth) < price) impliedKe -= 0.1;
const sepB = k => SC[k].blend.methods.find(m => m.key === 'pe').metric;
const rNF = require('../../src/ratings').ratingFor((val(S.noFactor) / price - 1) * 100);

const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `${rup(SB.bull.narrative)} Revenue growth +${SB.bull.revenueGrowthDelta}pp a year, margin +${SB.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} FY28E, about ICICI Direct's number); ${MULT.bull}x (75th percentile × factor) × Sep-28E EPS ₹${n1(sepB('bull'))}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; net debt ~₹${n0(ND[2])} cr at Mar-28E; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `${rup(SB.bear.narrative)} Revenue growth ${SB.bear.revenueGrowthDelta}pp, margin ${SB.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x on bear EPS: ~₹${n0(r10(peSep28 * sepB('bear')))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate (WACC; rf 6.5% + 1.05 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At ${n1(DV.ke)}% ABD is worth ~₹${n0(dcfV)} a share on cash flows; even at 10% and ${DV.terminalGrowth}% terminal growth it is ~₹${n0(dcfAt(10, DV.terminalGrowth))}, and the price needs a discount rate of about ${n1(impliedKe)}%. The reason is not the margin (we fade it up to 18%) but the cash that growth absorbs: working capital at ${n1(F.owcPct)}% of sales and capex of ₹${n0(F.capex[0])} cr and ₹${n0(F.capex[1])} cr in the next two years. If Telangana normalised and working capital fell towards Radico's ~30% of sales, the DCF would rise sharply; that is the cash-flow upside to watch. We use the street's P/E method for the target and treat the DCF as a warning about cash conversion.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a real turnaround with one strong brand, sold at a premium-franchise price while debt, receivables and governance say otherwise; ${rating} on the house rule`,
  blocks: [
    { callout: `**What you are buying:** India's biggest mass-premium whisky (Officer's Choice, ${n0(16.9)} mn cases, 45%+ gross margin), the world's fastest-growing million-case whisky brand (ICONiQ White, 10.7 mn), distribution in every wet state and 39 countries, an EBITDA margin that has doubled to 14% in two years, and a ₹994 cr plan to make its own spirit, malt and bottles. **What you are not buying:** pricing power (states set prices; Telangana is 20-25% of revenue and pays late), a premium portfolio (luxury is ~₹40 cr and loss-making; the older prestige brands are shrinking), free cash flow (negative until FY29E on our numbers), a clean balance sheet (net debt ₹${n0(Q1.netDebt)} cr and rising; ₹${n0(DB.receivables.mar26)} cr of receivables) or governance you can rely on (the board waived the chairman's ₹${n0(FY26.oneOff.total)} cr undertaking).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E EPS on our numbers (${n1(price / X.isec.eps.FY28E)}x FY28E even on ICICI Direct's), above ABD's own ${n1(HB.med)}x forward median since ${FROM_TXT}, while its three alcobev peers trade ${Math.abs(SET_FACTOR)}% below theirs. On the street's method, our EPS and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. EV/EBITDA gives ₹${n0(evV)}; the DCF ₹${n0(dcfV)}. Every broker target (median ₹${n0(medTp)}) is higher because brokers assume management's FY28 plan (18% margin) and pay 40-44x for it. The honest reading: the stock rose ${n0(X.chg12m)}% in a year, and ${n0((price / 632.5 - 1) * 100)}% in the last three weeks of September on a promoter placement, an unconfirmed report of Suntory's interest and a new Buy, not on results. This is a SELL on price and on proof still owed, not a view that the turnaround is false; without any sector factor our value is ~₹${n0(val(S.noFactor))} (${rNF === rating ? 'still ' + rating : rNF}).` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Telangana clears its ~₹400 cr of overdues and grants a price increase', 'Medium', 'Receivable days; net debt; management commentary each quarter'],
      ['ICONiQ reaches ~15 mn cases while Officer\'s Choice Blue and Sterling Reserve B7 stop falling', 'Medium', 'P&A volume above 4.4 mn cases a quarter; P&A price per case'],
      ['Margins track guidance: ~14.4% in FY27 with H2 above 16%', 'Medium', 'Gross margin vs 48.4% underlying in Q1; staff and other costs'],
      ['Equity raised at a good price, or a strategic investor, with debt repaid', 'Medium', `Each ₹1,000 cr at ₹${RAISE.at} adds ~₹${n0(RAISE.value - val(MULT.base))} to our value`],
      ['Governance reset: promoter loan repaid, no further waivers, a stable finance team', 'Low-medium', 'Related-party note; board decisions'],
      ['The alcobev peers re-rate', 'Medium', 'United Spirits, UBL and Radico P/E against their medians'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['ICONiQ slows or keeps cannibalising ABD\'s own prestige brands', 'Medium', 'Each 5pp of FY28E P&A volume ≈ 3% of revenue and ~6-7% of EPS'],
      ['Telangana: more delays, no price increase, or a policy change', 'Medium', '20-25% of revenue; FY25 showed the damage (cash from operations −₹678 cr)'],
      ['ENA, glass or PET prices turn (an FY23 repeat)', 'Medium', `EBITDA margin was 6% in FY23; each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * (1 - AS0.taxRate[1] / 100) / X.SHARES)} of EPS`],
      ['Capex slips or costs more; debt passes the 2x framework', 'Medium-high', `Net debt/EBITDA ${n1(ndToEbitda[1])}x at Mar-27E on our numbers; interest ₹${F.interest[1]} cr by FY28E`],
      ['Stock supply: promoters must sell ~4% more by July 2027; ₹1,000 cr issue approved', 'High', 'About ₹800 cr of stock at the current price, or new shares'],
      ['Governance: another decision that favours the family; litigation (Mansion House, canteen stores)', 'Medium', `Contingent liabilities ₹${n0(DB.contingentLiabilities)} cr; ₹34 cr disputed receivable`],
      ['The alcobev de-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x): ~₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers. The 23-September placement to SBI Mutual Fund and ADIA was done at ₹650.`,
      `**Biggest swing factors:** earnings and the multiple in equal measure. Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; each 1pp of FY28-29E margin is ~₹${n0(MULT.base * (F.sales[1] + F.sales[2]) / 200 * (1 - AS0.taxRate[1] / 100) / X.SHARES)}. Management's plan in full (the bull case) is worth {{scen.bull.tp|inr}}; on the FMCG factor instead of the alcobev one the value is ~₹${n0(val(S.fmcg))}.`,
      `**Position:** for holders, the late-September jump is a chance to reduce; for buyers, wait for either price (below ~₹${n0(sellAbove)}) or proof (two quarters of margin on guidance, Telangana cash, and the form of the equity supply). We would revisit after Q2FY27 results (due by mid-November 2026).`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'ICONiQ White, FY26', v: '10.7 mn cases', d: '+88%; other P&A brands −19%' },
      { k: 'EBITDA margin, FY26', v: `${FY26.ebitdaMarginCompany}%`, d: `guided ~18% by FY28; GAM ${n1(marginCo[1])}%` },
      { k: 'Net debt, Jun-2026', v: `₹${n0(Q1.netDebt)} cr`, d: `~₹${n0(ND[1])} cr by Mar-27E on our numbers` },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Nov-2024` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
