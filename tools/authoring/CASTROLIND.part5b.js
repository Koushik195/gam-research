// Castrol India report, part 5b: valuation sensitivities, history charts, scenarios, DCF detail, risks & honest summary.
const X = require('./CASTROLIND.ctx');
const { F, V, AS, SC, n0, n1, pc, pc1, price, mv, HR, HX, HW, H12, sAllWk, peCY26, peCY27, peSep28, peTtm, SET_FACTOR, SET_FACTOR_EV, ownDr, ALT, k, MULT, epsSep, val, R, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, SHARES, offerAt, tenderAll, accept, exAfterTax } = X;
const vsCmp = v => pc((v / price - 1) * 100);
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];
const oDec = offerAt('2026-12-30');

const valuationMore = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple and the peer set (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Castrol's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, 'House rule: sector factor only (§7c)'),
    row(`Full oil & gas set incl. loss-distorted refiners (${pc1(ALT.full)})`, `${SENS.full}x`, 'HPCL +792%, BPCL, CPCL distorted by loss periods'),
    row(`Petroleum products only: IOC, Reliance + the pair (${pc1(ALT.petro)})`, `${SENS.petro}x`, 'Four names; one level up the NSE classification'),
    row(`Lubricant pair only: Gulf, Veedol (${pc1(ALT.pair)})`, `${SENS.pair}x`, 'Below the three-peer minimum'),
    row(`FMCG set (${pc1(ALT.fmcg)})`, `${SENS.fmcg}x`, 'Castrol never traded with FMCG multiples (deep.json factorChoice)'),
    row(`EPS before the CY25 Labour Codes charge (+₹${n1(exAfterTax / SHARES)})`, `${SENS.exEps}x (${n1(HX.med)}x)`, 'Charge is 1.7% of PBT; median unchanged'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, 'House function samples every 5th week'),
    row(`Last 12 months only: own median since Oct-2025 (${n1(H12.med)}x), no factor`, `${SENS.w12}x`, 'Window shaped by the open offer; shown only as a sensitivity'),
    ['Street: 21x / 17x on our Sep-28E EPS', '21x / 17x', `${n0(val(21))} / ${n0(val(17))}`, `${vsCmp(val(21))} / ${vsCmp(val(17))}`, 'Street multiples are judgement calls on CY27E'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(price), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × sector factor'] },
  ], source: 'GAM Research (CASTROLIND.ctx.js); values rounded to ₹5' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HR.med)}x, ${n1(peCY27)}x now on CY27E`, unit: 'Price ÷ next full-year EPS (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HR.med, text: `Median ${n1(HR.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x` }], source: 'Screener.in prices; GAM EPS' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x` }], source: 'Screener.in; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, EBITDA margin +1pp (EPS ₹${n1(SC.bull.eps[2])} CY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp (EPS ₹${n1(SC.bear.eps[2])} CY28E); ${MULT.bear}x (25th percentile × factor).`],
    ['**Tender everything in the offer**', `~₹${n0(tenderAll(V.tp))}`, vsCmp(tenderAll(V.tp)), `~${Math.round(accept * 100)}% accepted at ~₹${n0(oDec)} (if completion and the offer price are set at end-2026), the rest at our ₹${n0(V.tp)} target. Higher if fewer holders tender.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of CY27-41E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net treasury at Dec-26 (cash + TVS stake at book − leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Dec-26)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.85 × 6%)', '{{dcf.ke|pct}}'],
  ], source: 'GAM Research. Castrol has no debt, so WACC = cost of equity; value rolled forward 9 months to Sep-2027' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a strong brand in a slow-melting category, priced at the open-offer value; the multiple rule says ${rating}`,
  blocks: [
    { callout: `**What you are buying:** India's #1 retail lubricant brand: ~160,000 outlets, 700,000 mechanics, volume growing 1.5-2x the market, a 21-24% EBITDA margin, 45-55% ROE, no debt and a ~${n1(divYield)}% dividend yield from a ~90% payout, plus a partial open offer at ₹194.04 + 10% a year. **What you are not buying:** control of costs (base oil and the rupee set the margin), the technology (the parent's, for a 2.3% royalty), certainty about the new owner's plans, or a growing engine-oil pool beyond the 2030s.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS (to Jun-26, including Q2's inventory gains), ${n1(peCY26)}x CY26E, ${n1(peCY27)}x CY27E and ${n1(peSep28)}x Sep-28E, above Castrol's own ${n1(HR.med)}x forward median since 2021. The oil & gas group has de-rated ${pc1(SET_FACTOR)} against its five-year medians; Castrol ${pc1(ownDr)}. Our rule gives ${MULT.base}x, {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating}. The price is held up by the open offer, worth ~₹${n0(offerAt('2026-09-30'))}-${n0(oDec)} on the PA formula, but only for ~half of a holding that is tendered and only until the tender closes.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Castrol holds the 2026 price rises as base oil eases: margin back to 24%+', 'Medium', 'Q3/Q4CY26 margin; base-oil and Brent prices; the rupee'],
      ['Volume growth stays at 6%+ despite higher prices', 'Medium', 'Quarterly volume commentary; rural and car-oil growth'],
      ['The new owner lifts payouts or proposes a buy-out at a premium', 'Low-medium', 'Post-completion board changes; dividend policy'],
      ['Oil & gas peers re-rate towards their five-year medians', 'Low-medium', 'Peer P/E vs medians'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Q3CY26 margin below the band as cheap inventory runs out', 'Medium-high', 'Each 1pp of CY26E margin ≈ ₹0.5 of EPS'],
      ['Base oil and the rupee keep rising; price rises lose volume to Gulf and the oil companies', 'Medium', 'Bear case: growth −3pp a year, margin −1.5pp'],
      ['Electric two-wheelers take 25-30% of sales by 2030', 'Medium', '~1pp a year off volume growth; lower terminal growth'],
      ['Royalty or service fees raised under the new owner', 'Low-medium', 'Each 0.5pp of revenue ≈ ₹0.26 of CY27E EPS (~2.3%)'],
      ['Deal does not complete: no open offer', 'Low', 'Removes the floor; price likely falls towards our target'],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers. The SELL is close to the line: unrounded, the P/E value is ₹${n0(mv('pe').value)} (${vsCmp(mv('pe').value)}).`,
      `**Holders:** tendering into the open offer captures ~₹${n0(oDec)} for roughly half the shares; we would tender. **New money:** we would wait for the post-offer price.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n1(epsSep.base)} a share; with no sector factor (${SENS.noFactor}x) fair value is ~₹${n0(val(SENS.noFactor))}, a HOLD.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Volume growth', v: '+8% (CY25)', d: '7-8% Q1CY26, >5% Q2CY26' },
      { k: 'Price rises, H1CY26', v: '2', d: 'realisation +16-17% YoY in Q2' },
      { k: 'Open offer', v: '₹194.04 + 10% p.a.', d: `~₹${n0(oDec)} by end-2026 after dividends; 26% of shares` },
      { k: 'Forward P/E (CY27E)', v: `${n1(peCY27)}x`, d: `median ${n1(HR.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationMore, risks, _v: { V, AS, F, R, k, SET_FACTOR_EV, mv } };
