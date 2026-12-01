// Dabur report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, and risks & honest summary.
const X = require('./DABUR.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, HX, HXB, HW, H12, sAllWk, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, SET_FACTOR, F12, ownDr, k, k12, MULT, epsSep, val, keV, roeSus, gSus, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, Q1, SHARES, hpcPeers, noPghh, HPC_PEERS, shortName, medTp } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row('EPS before exceptional items × factor', `${SENS.bei}x (${n1(HXB.med)}x × ${k.toFixed(3)})`, 'Same median: exceptional items inside the window are immaterial'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, 'House function samples every 5th week'),
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Dabur's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, 'House rule: sector factor only (§7c)'),
    row(`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, 'No blending (§7c)'),
    row(`Post-de-rating window: own median since Oct-2025 (${n1(H12.med)}x) × the peers' same-window move (${F12}%)`, `${SENS.w12}x`, 'Breaks in a stock’s own history are left for the house method review; shown as a sensitivity'),
    row(`HPC peers only (${HPC_PEERS.map(shortName).join(', ')}: ${pc1(hpcPeers)})`, `${SENS.hpc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`Set without P&G Hygiene (distorted move: ${pc1(noPghh)})`, `${SENS.noPghh}x`, 'Settled set governs (§7c)'),
    row(`Returns-based (Gordon: ROE ${roeSus}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c); FMCG always looks expensive on it'),
    ['Street: 42x / 35x on our Sep-28E EPS', '42x / 35x', `${n0(r10(42 * epsSep.base))} / ${n0(r10(35 * epsSep.base))}`, `${vsCmp(42 * epsSep.base)} / ${vsCmp(35 * epsSep.base)}`, 'Street multiples are judgement calls on FY28E or Jun-28E EPS'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × sector factor'] },
  ], source: 'GAM Research (DABUR.ctx.js)' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HX.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS FY23-26, GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net treasury ÷ trailing operating EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Consumer Care and Food growth +2pp a year, margins +0.7pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Growth −3pp a year, margins −1.2pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Mar-27 (after debt and leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research. The engine discounts at the cost of equity (Dabur is net cash, so WACC ≈ Ke); minorities are not deducted (Badshah\'s are small and loss-making)' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a good franchise that has de-rated for good reasons; the rule says the price now over-discounts them',
  blocks: [
    { callout: `**What you are buying:** India's leading Ayurvedic FMCG company: #1 in value-added hair oils, Chyawanprash, honey and juices, ~8.5 mn outlets, a 27% international business, ~₹8,100 cr of net treasury (~12% of the market value), a ~${n1(divYield)}% dividend yield and volumes growing again after the GST cut. **What you are not buying:** fast growth (EPS +2.2% a year FY21-26), weather-proof earnings (a fifth of summer sales is glucose and juices), a clean US legal position, or a management team with a long record together.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: the forward P/E (FY28E, the house's forward year for a September date) is ${Math.abs(Math.round(fwdNowVsMed))}% below Dabur's ${n1(HX.med)}x forward median, while the FMCG sector trades ${Math.abs(SET_FACTOR)}% below its own. Our rule applies the sector's move, not Dabur's, so the target ({{dcf.tp|inr}}, {{dcf.upside|chg}}) bets that Dabur's extra de-rating (~9pp more than the sector) reverses. That is a ${rating} under the rule. Two honest caveats: the DCF (₹${n0(mv('dcf').value)}) says the price is about fair for ~9% growth, and on the post-de-rating window (since Oct-2025) the same method gives ~₹${n0(val(SENS.w12))}, a HOLD. The street (median ₹${n0(medTp)}) sits between.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Volumes hold at 5%+ while price increases pass through', 'Medium', 'Quarterly India volume; hair-oil and toothpaste share'],
      ['The Middle East war ends and crude falls: margin expansion in H2FY27', 'Medium', 'Gross margin above 48%; MENA growth in constant currency'],
      ['A normal winter and summer: Chyawanprash, glucose and beverages', 'Medium', 'Healthcare growth above 7%; Q4 beverage season'],
      ['Capital returned (buyback / special dividend) or a sensible, cheap acquisition', 'Low-medium', 'Use of the ₹9,400 cr treasury; Dabur Ventures deals'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer P/E vs medians; rates and consumption'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Inflation persists and volumes stall (price-only growth)', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS (~${n0(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%)`],
      ['Monsoon deficit / El Nino hits rural demand (rural over-indexed)', 'Medium', 'Bear case: growth −3pp a year'],
      ['Another wet summer for beverages and glucose', 'Medium', 'A bad season moves group growth by 3-5pp in the quarter'],
      ['Gulf war, currency devaluation (Egypt, Turkey, Nigeria)', 'Medium', 'International is 27% of revenue'],
      ['US hair-relaxer bellwether verdicts go against the industry', 'Low-medium', 'Every ₹500 cr after tax ≈ ₹2.8 a share; sentiment hit'],
      ['FMCG de-rating deepens (multiple to the 25th percentile × factor)', 'Medium', `${MULT.bear}x Sep-28E ≈ ₹${n0(val(MULT.bear))}`],
      ['Expensive D2C acquisitions or the Badshah buy-out at a high price', 'Medium', 'Dilutes returns on the cash pile'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n1(epsSep.base)} a share; the post-de-rating window (${SENS.w12}x) would put fair value at ~₹${n0(val(SENS.w12))}, the street's 35-42x at ₹${n0(r10(35 * epsSep.base))}-${n0(r10(42 * epsSep.base))}.`,
      `**Position:** a value-recovery idea in a defensive sector, not a growth story; we would want to see FY27 volumes hold above ~4% as prices rise, and margins at or above FY26, before treating the target as more than the rule's arithmetic.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'India volume growth, Q1FY27', v: `${Q1.indiaVolumePct}%`, d: '−1% in Q1FY26, 6% in Q4FY26' },
      { k: 'EPS growth, FY21-26', v: '2.2% a year', d: 'we forecast ~10% a year to FY29E' },
      { k: 'Net treasury, Mar-26', v: '₹8,145 cr', d: '~₹46 a share' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HX.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: { V, k12, HEV } };
