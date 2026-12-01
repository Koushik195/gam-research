// Patanjali Foods report, part 5b: scenarios and DCF detail (appended to the valuation chapter), and risks & honest summary.
const X = require('./PATANJALI.ctx2');
const { r10, vsCmp } = require('./PATANJALI.part5');
const { F, SC, AS, n0, n1, price, mv, HB, MULT, epsSep, val, SENS, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, TR, keV, peFY26b, peFY27, peFY28, peSep28, fwdNowVsMed, medTp, SEGF, SHARES, C } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12.5; while (impliedKe > 6.5 && dcfAt(impliedKe, 5.5) < price) impliedKe -= 0.1;
const reaches = dcfAt(impliedKe, 5.5) >= price;
const taxAssetsPs = C.nonWc.incomeTaxAssets / SHARES;
const valuationTail = [
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Edible oils +2pp growth and +0.7pp margin, FMCG +2pp and +1pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Edible oils −2pp growth and −1pp margin, FMCG −3pp and −1.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). At today's ${n1(peSep28)}x Sep-28E the bear value would be ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (borrowings and leases less cash, bank balances, investments, margin money)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 1.0 × 6%) ≈ WACC', '{{dcf.ke|pct}}'],
    ['Memo: income-tax assets (mostly refunds due), not in the DCF', `₹${n0(C.nonWc.incomeTaxAssets)} cr (~₹${n1(taxAssetsPs)} a share)`],
    ['Memo: ₹600 cr YEIDA advance', 'Treated as capex already spent (plant), not as cash'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At a ${n1(keV)}% cost of equity Patanjali's cash flows are worth ~₹${n0(mv('dcf').value)} a share; ${reaches ? `the share price implies a cost of equity of about ${n1(impliedKe)}% with 5.5% terminal growth, far below what a commodity-heavy business deserves.` : `even at 6.5% the DCF does not reach the share price.`} Two things drive it: margins of ~5% leave little after tax and capex, and working capital of ~20% of sales absorbs a fifth of every rupee of growth. The market price, the street and our P/E target all assume FMCG becomes a much bigger share of profit than we model in three years. That is possible, but it is not in the cash flows yet. The live Excel model's DCF is lower (~₹124) because it reads Screener's unpatched balance sheet, which keeps ₹1,407 cr of non-operating assets in working capital (engine limit; the P/E target is identical).` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: a commodity refiner with good FMCG pieces, cheap against its own history but not against its cash flows; the rule says BUY, governance says size it carefully',
  blocks: [
    { callout: `**What you are buying:** one of India's largest edible-oil franchises (₹${n0(SEGF.eo.revenue[0])} cr of FY27E revenue, ~75% branded), a growing oil palm estate (${n0(Q1.plantationAreaHa)} ha planted of 6.63 lakh allocated), HPC and biscuit businesses earning 15-19%, net debt of only ~₹${n0(TR.mar26.netDebtAll)} cr, and EPS we model at ~${n1(X.epsCagrFwd)}% a year. **What you are not buying:** the Patanjali brand (licensed from the promoter), stable margins (edible oils swing from a loss to 6%), a moat, free cash flow, or arm's-length governance.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peFY26b)}x FY26 EPS before one-offs, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E. FY28E is ${Math.abs(Math.round(fwdNowVsMed))}% below the stock's ${n1(HB.med)}x forward median since 2021, more than the FMCG set's ${X.pc2(SET_FACTOR)}. On the street's P/E method, our EPS and the house multiple of ${MULT.base}x, the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, below both dated street targets (median ₹${n0(medTp)}). The cross-checks are lower: EV/EBITDA ₹${n0(mv('ev').value)}, SOTP ~₹${n0(X.sotpVal)}, DCF ₹${n0(mv('dcf').value)}. The honest reading: the stock is cheap against the multiple the market used to pay for "Patanjali as FMCG", and that multiple may not come back while staples lose money and the promoter keeps selling the company assets.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Foods back to profit (staples break-even, ghee recovery); FMCG margin back above 10%', 'Medium', 'Quarterly FMCG EBITDA and the staples line'],
      ['Edible-oil margin holds near 4% through the duty cut', 'Low-medium', 'Q2-Q3FY27 segment result; inventory gains/losses'],
      ['YEIDA plant deal approved, priced and disclosed transparently; SEBI matter settled', 'Medium', 'Exchange filings; audit-committee approvals'],
      ['Plantation volumes compound (area into prime yield)', 'High', 'Fresh fruit bunches processed, crude palm oil output'],
      ['FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer multiples'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Duty cut and falling vegetable-oil prices bring inventory losses (as in FY24)', 'Medium', `Edible-oil margin −1pp ≈ ₹${n0(SEGF.eo.revenue[1] / 100)} cr of FY28E EBITDA, ₹${n1(SEGF.eo.revenue[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS (~${Math.round(SEGF.eo.revenue[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES / F.eps[1] * 100)}%)`],
      ['Another related-party purchase at a full price, or higher licence fees', 'Medium', 'Value transfer to the promoter; not in our numbers'],
      ['Patanjali brand controversy or regulatory action against the group', 'Medium', 'Bear case: FMCG growth −3pp, margin −1.5pp'],
      ['Ashav Advisory award met by new shares', 'Low-medium', '~5% dilution'],
      ['Working capital keeps rising (inventory ~80 days)', 'Medium', 'Net debt above ₹2,000 cr; higher interest'],
      ['De-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EPS: ~₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}** (where upside to our target is 15%), HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the multiple.** Each 1x on the P/E is ~₹${n1(epsSep.base)} a share; on the last-12-month window (${SENS.ltm}x) the value is ~₹${n0(val(SENS.ltm))}, with no sector factor (${SENS.noFactor}x) ~₹${n0(val(SENS.noFactor))}.`,
      `**Position:** a smaller-than-usual position for a BUY. The upside depends on a multiple that the cash flows and the governance do not support today; we would add on proof that foods have turned and that related-party deals are arm's length, and cut if the duty cut produces another FY24-style loss year in edible oils.`,
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Edible-oil EBITDA margin', v: `${Q1.eoEbitdaPct}%`, d: 'Q1FY27; 2.6% in FY26, band 2-4%' },
      { k: 'FMCG EBITDA margin', v: `${Q1.fmcgEbitdaPct}%`, d: 'Q1FY27; 10.8% in FY26' },
      { k: 'Bought from the promoter', v: '₹2,600 cr', d: 'businesses and plants since 2021, ₹150 cr still due' },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
