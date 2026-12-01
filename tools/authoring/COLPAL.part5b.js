// Colgate-Palmolive (India) report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, risks & honest summary.
const X = require('./COLPAL.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, HX, HR, HW, H12, sAllWk, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, SET_FACTOR, F12, ownDr, k, MULT, epsSep, val, keV, roeSus, gSus, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES, hpcPeers, noPghh, mncPeers, HPC_PEERS, MNC_PEERS, shortName, medTp } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row('Reported EPS (house forwardMedian) × factor', `${SENS.reported}x (${n1(HR.med)}x × ${k.toFixed(4)})`, 'Same median: one-offs are small; base uses EPS before them (§7c batch practice)'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, 'House function samples every 5th week'),
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Colgate's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, 'House rule: sector factor only (§7c)'),
    row(`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, 'No blending (§7c)'),
    row(`Post-de-rating window: own median since Oct-2025 (${n1(H12.med)}x) × the peers' same-window move (${F12}%)`, `${SENS.w12}x`, 'Breaks in a stock\'s own history are left for the house method review; shown as a sensitivity'),
    row(`HPC peers only (${HPC_PEERS.map(shortName).join(', ')}: ${pc1(hpcPeers)})`, `${SENS.hpc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`MNC subsidiaries only (${MNC_PEERS.map(shortName).join(', ')}: ${pc1(mncPeers)})`, `${SENS.mnc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`Set without P&G Hygiene (distorted move: ${pc1(noPghh)})`, `${SENS.noPghh}x`, 'Settled set governs (§7c)'),
    row(`Returns-based (Gordon: ROE ${roeSus}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c)'),
    ['Street: 40x / 35x on our Sep-28E EPS', '40x / 35x', `${n0(r10(40 * epsSep.base))} / ${n0(r10(35 * epsSep.base))}`, `${vsCmp(40 * epsSep.base)} / ${vsCmp(35 * epsSep.base)}`, 'Street multiples are judgement calls on FY28E or Jun-28E EPS'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × sector factor'] },
  ], source: 'GAM Research (COLPAL.ctx.js)' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HX.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before one-offs (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS before one-offs FY23-26, GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, EBITDA margin +1pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research. The engine discounts at the cost of equity (Colgate has no debt, so WACC = Ke); the ₹1,664 cr of contingent tax claims are not deducted' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a superb franchise at a fair price; the rule, the DCF and the EV/EBITDA cross-check all say HOLD or worse',
  blocks: [
    { callout: `**What you are buying:** India's oral care leader: ~43% of toothpaste and the #1 toothbrush, a brand two-thirds of consumers name first, 7 mn outlets, a ~70% gross margin, ROE above 80%, no debt and a ~${n1(divYield)}% dividend yield from a ~100% payout. **What you are not buying:** fast growth (revenue +4.5% a year FY21-26), a rising market share, any meaningful second category, or full ownership of the economics (the parent takes ~4.9% of revenue in royalty before it takes half the dividend).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E. Colgate has de-rated less than its sector (${pc1(ownDr)} vs ${SET_FACTOR}% against five-year medians), and our rule applies the sector's move to Colgate's own ${n1(HX.med)}x forward median: ${MULT.base}x, {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating} under the rule. The cross-checks agree it is not cheap: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The case for more is Colgate's own (smaller) de-rating, which would give ${SENS.own}x (~₹${n0(val(SENS.own))}); the street's 35-40x gives ₹${n0(r10(35 * epsSep.base))}-${n0(r10(40 * epsSep.base))}, but those notes predate the Investor Day.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volume holds at 5%+ beyond the easy base (H2FY27)', 'Medium', 'Quarterly volume; Nielsen share; rural brushing data'],
      ['Advertising peaks and premium drives operating leverage: EBITDA margin back above 31%', 'Low-medium', 'Advertising % of sales; premium growth; gross margin ≥ 70%'],
      ['A new category or global brand launched in India', 'Low', 'Investor Day / board announcements'],
      ['Tax disputes resolved in Colgate\'s favour (refunds with interest)', 'Medium', 'ITAT/High Court orders; income-tax assets (₹315 cr)'],
      ['FMCG sector re-rates towards five-year medians', 'Low-medium', 'Peer P/E vs medians; rates and consumption'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Advertising rises without volume (spending to stand still)', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS (~${n0(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%)`],
      ['Share loss in whitening/sensitivity to Haleon, HUL, Dabur and D2C', 'Medium', 'Bear case: growth −3pp a year'],
      ['Input inflation (crude-linked packaging, rupee) and El Nino hit rural demand', 'Medium', 'PL expects the input impact from Q2FY27'],
      ['Income-tax demands crystallise', 'Low', `₹1,664 cr ≈ ₹${n0(1664.44 / SHARES)} a share if all lost`],
      ['Royalty or service fees raised by the parent', 'Low-medium', 'Each 0.5pp of revenue ≈ ₹1.0 of EPS (~2%); above 5% needs a minority vote'],
      ['FMCG de-rating deepens (multiple to the 25th percentile × factor)', 'Medium', `${MULT.bear}x our base Sep-28E EPS ≈ ₹${n0(val(MULT.bear))} (bear case with lower EPS: {{scen.bear.tp|inr}})`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n1(epsSep.base)} a share; Colgate's own de-rating (${SENS.own}x) would put fair value at ~₹${n0(val(SENS.own))}, the post-de-rating window (${SENS.w12}x) at ~₹${n0(val(SENS.w12))}.`,
      `**Position:** a defensive holding for income (~${n1(divYield)}% yield) rather than a capital-gain idea; we would want to see volume hold above ~4% after the base effect fades and advertising stop rising as a share of sales before paying more than ~30x forward earnings.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Toothpaste volume, Q1FY27', v: 'High single digit', d: 'after −3% / −5% / −2% in Q1-Q3FY26' },
      { k: 'Advertising, Q1FY27', v: `${Q1.adPct}% of revenue`, d: `+${Q1.adGrowthPct}% YoY; 13.6% in FY26` },
      { k: 'Royalty to the parent', v: '4.9% of revenue', d: '₹295 cr in FY26 incl. withholding tax' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HX.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: { V, HW, fwdNowVsMed, medTp } };
