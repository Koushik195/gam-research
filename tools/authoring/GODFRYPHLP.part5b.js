// Godfrey Phillips report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, and risks & honest summary.
const X = require('./GODFRYPHLP.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, HX, HR, HW, HPB, HPB2, sAllWk, peFY27, peFY28, peSep28, peTtm, SET_FACTOR, CIG_FACTOR, ownDr, k, kcig, MULT, epsSep, val, keV, SENS, pbFmcg, pbCig, pb2Fmcg, BREAK, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const r = m => val(m);

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why it is not the base'], wide: [4], rows: [
    ['Reported EPS (house forwardMedian) × factor', `${SENS.reported}x (${n1(HR.med)}x × ${k.toFixed(3)})`, n0(r(SENS.reported)), vsCmp(r(SENS.reported)), 'Includes the losses of the closed retail business; the base uses continuing operations'],
    ['All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, n0(r(SENS.allWeeks)), vsCmp(r(SENS.allWeeks)), 'House function samples every 5th week'],
    [`Cigarette pair move (ITC, VST: ${CIG_FACTOR}%)`, `${SENS.cig}x (${n1(HX.med)}x × ${kcig.toFixed(4)})`, n0(r(SENS.cig)), vsCmp(r(SENS.cig)), 'Two names: below the three-peer minimum (§7c thin-peer-set rule)'],
    ['No sector factor (own median only)', `${SENS.noFactor}x`, n0(r(SENS.noFactor)), vsCmp(r(SENS.noFactor)), 'House rule applies the sector factor'],
    [`Godfrey's own move (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, n0(r(SENS.own)), vsCmp(r(SENS.own)), 'House rule: sector factor only (§7c)'],
    [`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, n0(r(SENS.mid)), vsCmp(r(SENS.mid)), 'No blending (§7c)'],
    [`**Post-break window: since ${BREAK.slice(0, 7)} (${n1(HPB.med)}x) × FMCG same-window move (${pc1(pbFmcg)})**`, `**${SENS.pb}x**`, `**${n0(r(SENS.pb))}**`, `**${vsCmp(r(SENS.pb))}**`, 'House rule: regime breaks are valued on the rule as written; this window is shown and flagged'],
    [`Post-break window × cigarette pair same-window move (${pc1(pbCig)})`, `${SENS.pbCig}x`, n0(r(SENS.pbCig)), vsCmp(r(SENS.pbCig)), 'Two-name set; sensitivity only'],
    [`Since Apr-2023 (${n1(HPB2.med)}x) × FMCG same-window move (${pc1(pb2Fmcg)})`, `${SENS.pb2}x`, n0(r(SENS.pb2)), vsCmp(r(SENS.pb2)), 'An earlier break date; same treatment'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(Math.round(peSep28 * epsSep.base / 10) * 10), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median since Apr-2021 (continuing ops) × FMCG factor'] },
  ], source: 'GAM Research (GODFRYPHLP.ctx.js); same-window moves computed as in tools/authoring/sector-factor.js --from' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HX.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS from continuing operations (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: HPB.med, text: `Since ${BREAK.slice(0, 7)}: ${n1(HPB.med)}x`, color: '#16a08a' }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (post-bonus); EPS before 24Seven losses FY22-26, GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, EBITDA margin +1.5pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile of the history × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume −4.5% / +3% / +4%, realisation per stick −2.7% / +7% / +5%, leaf exports −20% then +8%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −2.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research. Bull and bear multiples are the 75th and 25th percentiles of the same history, which is bimodal (~7x in 2021-23, 25-45x in 2024-26), hence the wide range' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (incl. KKMIFS shares and associates at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.9 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research. Beta 0.9 (above the 0.8 we use for ITC: a smaller, single-category company with a family dispute and a 45% fall in a year); terminal growth 5%, as for ITC' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good number two that had four exceptional years; the price still assumes they continue',
  blocks: [
    { callout: `**What you are buying:** India's second-largest cigarette maker, Marlboro's manufacturer, a 24.8% stake in Marlboro's trading company, a leaf-export business, ~₹2,400 cr of treasury and a ~${n1(divYield)}% dividend yield (FY27E). **What you are not buying:** control of the best brand you make, an export customer base beyond one group, a settled promoter family, or the FY22-26 growth rate.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E. Godfrey's own forward P/E since Apr-2021 has a median of ${n1(HX.med)}x; after the FMCG de-rating (${SET_FACTOR}%) the house multiple is ${MULT.base}x and the target {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating}. That number leans heavily on 2021-23, when the market paid ~7x for earnings it did not expect; even on the post-2024 window (${SENS.pb}x, ₹${n0(r(SENS.pb))}) or our DCF (₹${n0(mv('dcf').value)}) the stock is above fair value.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Price increases restore per-stick profit by Q4FY27 with volume flat', 'Medium', 'Realisation per stick back above ₹1.75; segment result above ₹350 cr a quarter'],
      ['Leaf exports rebound with the new crop', 'Medium', 'International sales above ₹600 cr a quarter in H2'],
      ['The associate\'s share recovers to ₹60-70 cr a quarter', 'Medium', 'Quarterly share of associates'],
      ['A settlement of the family dispute, a higher payout or a buy-back', 'Low-medium', 'Court and arbitration news; FY27 dividend'],
      ['The price falls towards our buy level', '–', `Below ~₹${n0(buyBelow)} the rule gives BUY on today's numbers`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Volumes fall harder as prices catch up with the tax; illicit trade grows', 'Medium', `Each 1% of FY28E volume ≈ ₹${n1(F.sales[1] * 0.68 / 100 * F.ebitdaMargin[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS`],
      ['Another tobacco tax increase (Budget FY28, GST Council)', 'Medium', 'Resets the recovery; bear case'],
      ['Change in the Philip Morris arrangement (pricing, volume, ownership)', 'Low, high impact', 'Marlboro manufacturing and ₹283 cr of associate profit'],
      ['Leaf exports stay depressed (sanctions, demand, crop)', 'Medium', 'One-third of revenue'],
      ['Family dispute escalates (control of KKMIFS or the trust)', 'Low-medium', 'Governance discount; management distraction'],
      ['FMCG de-rating deepens', 'Medium', `${MULT.bear}x Sep-28E ≈ ₹${n0(r(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (15% upside to our target), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; the post-break ${SENS.pb}x would give ~₹${n0(r(SENS.pb))}. Each 1pp of FY28-29E EBITDA margin is ~₹${n1((F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of Sep-28E EPS (~₹${n0((F.sales[1] + F.sales[2]) / 2 / 100 * (1 - AS.taxRate[1] / 100) / SHARES * MULT.base)} a share at ${MULT.base}x).`,
      `**Position:** we would not own it at ₹${n0(price)}. The business is sound and Q1FY27 showed brand strength (volume −2%), but the price still pays for a growth rate the tax change has ended, with no broker coverage, a thin float and an unresolved family dispute.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Domestic volume, Q1FY27', v: '−1.9%', d: '+20% in FY26' },
      { k: 'EBITDA margin, Q1FY27', v: `${Q1.ebitda && (Q1.ebitda / Q1.netRevenue * 100).toFixed(1)}%`, d: '24.8% in FY26' },
      { k: 'Associate share of profit, FY26', v: '19%', d: '₹28 cr in Q1FY27 (−56%)' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HX.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: { V, k, ownDr } };
