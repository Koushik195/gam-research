// GCPL report, part 5b: valuation charts, scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./GODREJCP.ctx');
const { r10 } = require('./GODREJCP.part5');
const { F, SC, n0, n1, price, mv, HB, sBaseWk, evHist, HEV, EVM, evTtmNow, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, MULT, epsSep, val, SENS, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, netDebtCo, debtLike, keV } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 7 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const valuationTail = [
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every weekly close', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (NSE close on 30-Sep-2026); EPS before exceptional items; GAM FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value plus net debt ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and quarterly margins; net debt Mar-20 to Mar-26 (Screener basis to Mar-25, company basis Mar-26); GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Segment growth +2pp a year and margins +0.7pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Segment growth −3pp a year and margins −1pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x Sep-28E, the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash (negative = net debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.9 × 6%) ≈ WACC', '{{dcf.ke|pct}}'],
    ['Memo: debt-like items not deducted (Muuchstac contingent consideration; US relaxer litigation not estimable)', `~₹${n0(debtLike)} cr (~₹${n1(debtLike / F.shares)} a share) + unquantified`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At an ${n1(keV)}% cost of equity GCPL's cash flows are worth ~₹${n0(mv('dcf').value)} a share; the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth (10% gives ~₹${n0(dcfAt(10, 6))}). The gap is common to premium Indian consumer stocks and is why we use the street's P/E method for the target; the DCF is a reminder that a de-rating can go further if growth disappoints.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a franchise growing volumes again, priced below its history, but with a new CEO, a cost shock and five years of disappointing profit growth to live down',
  blocks: [
    { callout: `**What you are buying:** India's leader in household insecticides, hair colour and air fresheners, a top soap maker, fast-growing new categories (liquid detergent, incense sticks, toilet cleaner), an emerging-markets platform in Indonesia, Africa and Latin America, ${Q1.uvgPct}% volume growth in Q1FY27, ~₹${n0(netDebtCo)} cr of net debt and a ~${n1(divYield)}% dividend yield. **What you are not buying:** proven profit growth (EPS before exceptional items +3.6% a year FY21-26), pricing power when crude or palm spikes, a settled management team, or protection from African currencies and a US product-liability case.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS before exceptional items, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E: FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below GCPL's ${n1(HB.med)}x forward median since 2021, a bigger discount than the FMCG set's ${SET_FACTOR}%. On the street's method, our EPS (below the street) and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule. The EV/EBITDA cross-check agrees; the DCF (₹${n0(mv('dcf').value)}) does not. The honest reading: after a 35% fall from the high, the price already discounts the CEO change and the cost shock; upside needs H2FY27 margins to recover and the new team to keep volumes growing.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['India operating margin back to 24%+ in H2FY27 with UVG at 8%+', 'Medium', 'Quarterly margins by geography; gross margin'],
      ['A strong India CEO appointment and a permanent CFO', 'Medium', 'Board announcements'],
      ['HI share gains continue for several quarters; liquid vaporisers fixed', 'Low-medium', 'Market-share commentary'],
      ['Africa keeps mid-teens constant-currency growth after the currency tailwind fades', 'Medium', 'GAUM constant-currency growth and margin'],
      ['The FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer multiples; flows into staples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Crude derivatives and palm stay high (El Nino), GCPL cannot price: India margins stay ~22%', 'Medium', 'Each 1pp of FY28E consolidated margin ≈ ₹1.4 of EPS (~5.5%)'],
      ['Leadership transition disrupts execution; more inventory correction', 'Medium', 'Bear case: growth −3pp a year, margins −1pp'],
      ['African currencies or the rupiah devalue', 'Medium', '10% in African currencies ≈ ₹0.4 of FY28E EPS'],
      ['Strength of Nature hair-relaxer litigation produces a large settlement', 'Low-medium', 'Not estimable; not in our numbers'],
      ['More impairments in Indonesia or Africa (₹4,000 cr+ of goodwill there)', 'Low-medium', 'Non-cash, but reported EPS and book value fall'],
      ['De-rating continues: CLSA\'s ₹772 target is below the price', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EPS: ~₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n0(epsSep.base)} a share; on GCPL's own move (${SENS.own}x) fair value would be ~₹${n0(val(SENS.own))}; on the reported-EPS median (${SENS.house}x) ~₹${n0(val(SENS.house))}; with no sector factor (${SENS.noFactor}x) ~₹${n0(val(SENS.noFactor))}.`,
      '**Position:** a buy for patient investors who accept two to three quarters of management and margin noise; we would add on evidence that H2FY27 India margins recover and size the position for the Africa and litigation tails.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'UVG, Q1FY27', v: `${Q1.uvgPct}%`, d: 'consolidated; India 7%' },
      { k: 'India operating margin', v: `${Q1.segments.in.m}%`, d: 'normative 24-26% a year' },
      { k: 'GAUM growth, Q1FY27', v: `${Q1.segments.af.g}%`, d: `${Q1.segments.af.cc}% in constant currency` },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
