// Zydus Wellness report, part 5b: valuation charts, scenarios and DCF detail (appended to the valuation chapter), and
// risks & honest summary.
const X = require('./ZYDUSWELL.ctx3');
const { vsCmp } = require('./ZYDUSWELL.part5');
const { C, F, SC, AS, n0, n1, price, mv, HB, sBaseWk, scrEv, HEV, EVM, evTtmNow, peFY27, peFY28, peSep28, peTtm, fwdNowVsMed, MULT, epsSep, val, SENS, SET_FACTOR, divYield, rating, ruleText, buyBelow, sellAbove, Q1, BS, keV, epsBase, medTp, r10, netDebt, ndToEbitda, BL, SHARES, PATCH, pc1, epsCagrFwd, fromPeak, PEAK } = X;

const DV = X.M.forecast.dcf, dcfAt = (w, gT) => { const rows = DV.rows, last = rows.at(-1); const pv = rows.reduce((t, r, i) => t + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + gT / 100) / ((w - gT) / 100) / Math.pow(1 + w / 100, rows.length); return (pv + tv + DV.netCash) / F.shares * Math.pow(1 + DV.ke / 100, 0.5); };
let impliedKe = 12; while (impliedKe > 6.5 && dcfAt(impliedKe, 6) < price) impliedKe -= 0.1;
const matPs = BS.matCredit / SHARES, wcBias = 150 / SHARES;
const PEERSET = ['HINDUNILVR', 'ITC', 'NESTLEIND', 'BRITANNIA', 'TATACONSUM', 'GODREJCP', 'DABUR', 'MARICO', 'COLPAL', 'EMAMILTD'];
const valuationTail = [
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x; ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year EPS before exceptional items (x), every weekly close; post-split basis', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices (split-adjusted) and the NSE close of 30-Sep-2026; EPS before exceptional items; GAM FY27-28E' },
    { type: 'line', title: `Trailing EV/EBITDA (Screener): median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Enterprise value ÷ trailing EBITDA (x), Screener series', x: scrEv.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: scrEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in EV/EBITDA chart; GAM (now: market value plus net debt over trailing EBITDA)' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +${AS.scenarios.bull.revenueGrowthDelta}pp a year and margin +${AS.scenarios.bull.marginDelta}pp (EPS ₹${n1(SC.bull.eps[1])} in FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth ${AS.scenarios.bear.revenueGrowthDelta}pp a year and margin ${AS.scenarios.bear.marginDelta}pp (EPS ₹${n1(SC.bear.eps[1])} in FY28E); ${MULT.bear}x (25th percentile × factor). If the market instead holds today's ${n1(peSep28)}x Sep-28E, the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'Trailing P/E (x)', 'EV/EBITDA (x)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'ROE'], rows: [
    ...PEERSET.map(s => { const p = X.P[s]; return [X.shortName(s), n0(p.mcapCr), n1(p.pe), n1(p.evEbitda), n0(p.revenue), `${n1(p.ebitdaMargin)}%`, `${n1(p.roe)}%`]; }),
    { hl: true, cells: ['**Zydus Wellness**', `**${n0(X.mcap)}**`, `**${n1(X.P.ZYDUSWELL.pe)}** (${n1(peFY28)} on FY28E)`, `**${n1(evTtmNow)}** (${n1(X.evFy28)} on FY28E)`, `**${n0(X.FY26.revenue)}**`, `**${X.FY26.ebitdaMarginPct}%**`, `**${X.FY26.roePct}%**`] },
  ], source: 'Screener.in (peer multiples scaled to the NSE close; last full-year revenue, margin and ROE); asof-peers.js; GAM' } },
  { callout: `**Against peers.** Zydus Wellness has the lowest return on equity in this list (${X.FY26.roePct}%; Tata Consumer, the other serial acquirer, earns ~7% and the rest 15-80%), the lowest EBITDA margin and the only balance sheet with heavy net debt. Yet even on earnings two years out (FY28E) it trades at ${n1(peFY28)}x, close to what HUL fetches on trailing earnings and above Dabur, Emami and ITC. The premium rests entirely on the growth of what was acquired.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (incl. leases and the Comfort Click deferred consideration; shown negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Discount rate = our WACC (rf 6.5% + 0.8 × 6%; see the beta note)', '{{dcf.ke|pct}}'],
    ['Memo: MAT credit to be used against FY27-28 cash tax (not in the cash flows)', `₹${n0(BS.matCredit)} cr (~₹${n1(matPs)} a share)`],
    ['Memo: FY27E working-capital outflow overstated by the Comfort Click part-year effect', `~₹150 cr (~₹${n1(wcBias)} a share)`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { callout: `**Reading the DCF.** At 11.3% the cash flows are worth ~₹${n0(mv('dcf').value)} a share (~₹${n0(mv('dcf').value + matPs + wcBias)} with the two memo items); the price implies a discount rate of about ${n1(impliedKe)}% with 6% terminal growth. The engine has one discount rate, so we set beta at 0.8 to make it equal our WACC: a ~12.2% cost of equity on ~84% of capital and ~5.5% after tax on the debt in rupee terms. The model assumes margins rise to ${AS.dcf.fadeMarginTo}% and growth fades to ${AS.dcf.fadeGrowthTo}% over 15 years. Even so the value is ${vsCmp(mv('dcf').value)} from the price: after working capital and capex, a business with ₹${n0(F.ebitda[1])} cr of FY28E EBITDA produces ₹${n0(F.fcf[1])} cr of free cash flow, and ₹${n0(netDebt[1])} cr of debt stands ahead of shareholders.` },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: 'Our honest summary: real leadership in small categories and two fast acquired businesses, bought with ₹3,100 cr of debt; the recovery is already in the price and the sector has de-rated around it',
  blocks: [
    { callout: `**What you are buying:** the leading sugar substitute, glucose powder, prickly-heat powder and face scrub in India; Everyuth and RiteBite growing 20-50% a year; an online supplements business in Europe growing ~25%; a strong pharma parent; and EPS we expect to grow ~${Math.round(epsCagrFwd)}% a year from a depressed FY26. **What you are not buying:** high returns (ROE 3-8%, ₹${n0(BS.goodwill + BS.otherIntangibles)} cr of goodwill and brands), protection from a bad summer, a growing core (domestic sales +2-5%; Complan at 4% of a shrinking category), a clean balance sheet (net debt ${n1(ndToEbitda[1])}x FY27E EBITDA) or a dividend (yield ~${n1(divYield)}%).` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x FY26 EPS before exceptional items, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E; ${Math.abs(Math.round(fromPeak))}% below the 12-month high of ₹${n0(PEAK)}. The FY28E multiple is ${Math.abs(fwdNowVsMed) < 5 ? 'in line with' : fwdNowVsMed < 0 ? 'below' : 'above'} the stock's ${n1(HB.med)}x forward median since 2021, while the FMCG set trades ${Math.abs(SET_FACTOR)}% below its own medians. On the street's P/E method, our EPS and the house multiple of ${MULT.base}x the target is {{dcf.tp|inr}} ({{dcf.upside|chg}}): a ${rating} under our rule, against a street median of ₹${n0(medTp)}. The cross-checks span ₹${n0(r10(mv('dcf').value))} (DCF) to ₹${n0(r10(mv('ev').value))} (EV/EBITDA); only the kindest EPS basis (before amortisation, history restated for tax: ₹${n0(SENS.norm.value)}) puts fair value above the price. The honest reading: a decent company at a price that leaves no room for a third weak summer, a stumble at Comfort Click or a higher euro.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['A normal 2027 summer: Glucon-D and Nycil back to growth and the core margin to 15%+', 'Medium', 'Q4FY27 and Q1FY28 domestic growth and EBITDA margin'],
      ['Comfort Click holds 20%+ growth at a 15% margin, and discloses its numbers', 'Medium', 'International like-for-like growth; gross margin; promised disclosure'],
      ['RiteBite reaches ₹400-500 cr of sales with a double-digit margin', 'Medium', 'Management commentary; food and nutrition growth'],
      ['Debt falls faster (asset-light cash flow, or an equity issue at a good price)', 'Low-medium', 'Net debt at Sep-26 and Mar-27; finance cost'],
      ['The FMCG sector re-rates towards its five-year medians', 'Low-medium', 'Peer multiples'],
      ['A lower share price', '–', `The rule gives BUY below ~₹${n0(buyBelow)}`],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['A third poor summer', 'Medium', 'Core margin ~2pp lower: FY28E EPS −10-12%'],
      ['Amazon changes fees, ranking or rules; a product or claims problem in Europe', 'Low-medium', `Comfort Click is ${Math.round(X.shareOf('comfortClick', 1))}% of FY28E revenue and ~a quarter of EPS; a 3pp margin loss there is ~₹${n1(X.build.comfortClick[1] * 0.03 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS`],
      ['Euro strengthens or EURIBOR rises', 'Medium', 'Each 1pp on the rate is ~₹28 cr (~₹0.65 of EPS); a 10% move in the euro is ~₹300 cr of debt'],
      ['Complan keeps shrinking; input costs (milk, edible oil) rise', 'Medium', `Each 1pp of group margin is ~₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of FY28E EPS`],
      ['Another acquisition, or equity raised to repay the loan', 'Medium', 'Dilution or more leverage; the record on deal returns is weak'],
      ['Impairment of goodwill or brands', 'Low', `₹${n0(BS.goodwill + BS.otherIntangibles)} cr against net worth of ₹${n0(BS.equity)} cr; non-cash but a signal`],
      ['De-rating continues', 'Medium', `At the 25th-percentile multiple (${MULT.bear}x) and base EPS: ~₹${n0(val(MULT.bear))}`],
    ], source: 'GAM Research' } },
    { h: 'How we would act' },
    { bullets: [
      `**Rating: ${rating}, target {{dcf.tp|inr}} ({{dcf.upside|chg}}).** ${ruleText}`,
      `**The rule gives BUY below ~₹${n0(buyBelow)}**, HOLD up to ~₹${n0(sellAbove)} and SELL above, on today's numbers.`,
      `**Biggest swing factor: the EPS basis.** On reported EPS the target is {{dcf.tp|inr}}; on the company's adjusted EPS ₹${n0(SENS.adj.value)}; with the history restated at a normal tax rate ₹${n0(SENS.tax.value)}; with both ₹${n0(SENS.norm.value)}. Each 1x on the P/E is ~₹${n0(epsSep.base)} a share.`,
      '**Position:** not one to own at this price for the next twelve months; a holder should use strength to reduce. We would look again after the 2027 summer, or below the BUY level, with evidence that the core margin is rising and that Comfort Click\'s growth is holding without Amazon taking more of it.',
    ] },
    { exhibit: { type: 'tiles', title: 'The case in five numbers', tiles: [
      { k: 'Domestic growth, Q1FY27', v: `${Q1.domesticGrowthPct}%`, d: `summer brands −${Math.abs(Q1.seasonalGrowthPct)}%` },
      { k: 'International growth', v: `${Q1.internationalLflGrowthPct}%`, d: 'like-for-like, incl. Comfort Click' },
      { k: 'Net debt ÷ EBITDA', v: `${n1(ndToEbitda[0])}x`, d: `FY26; ${n1(ndToEbitda[2])}x by FY28E` },
      { k: 'Forward P/E (FY28E)', v: `${n1(peFY28)}x`, d: `median ${n1(HB.med)}x since Apr-2021` },
      { k: 'Target', v: '{{dcf.tp|inr}}', d: 'bull {{scen.bull.tp|inr}} · bear {{scen.bear.tp|inr}}' },
    ], source: 'GAM Research' } },
  ],
};

module.exports = { valuationTail, risks };
