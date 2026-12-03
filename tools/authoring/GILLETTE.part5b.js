// Gillette India report, part 5b: the forward-P/E history and the year each date is matched to, valuation sensitivities,
// scenarios, DCF detail, risks & honest summary.
const X = require('./GILLETTE.ctx');
const { C, F, V, AS, SC, n0, n1, n2, pc, pc1, price, mv, HB, HW, HV, HAM, HBRK, H12, sWk, FWDFY, peFY27, peFY28, peSep28, peTtm, SET_FACTOR, FBRK, F12, ownDr, k, MULT, epsSep, val, keV, roeSus, gSus, SENS, evHist, HEV, EVM, evTtmNow, rating, ruleText, buyBelow, sellAbove, divYield, SHARES, hpcPeers, noPghh, mncPeers, HPC_PEERS, MNC_PEERS, shortName, ST, CHANGE, shortDate } = X;
const r10 = v => Math.round(v / 10) * 10, vsCmp = v => pc((v / price - 1) * 100), TX = C.tax;
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];

const valuationMore = [
  { h: 'The forward P/E history, and which year each date is matched to' },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HB.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ EPS of the next full reporting year (x), every weekly close', x: sWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; reported EPS by reporting year (June years to Jan-2025, March years after); GAM estimates FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less cash ÷ trailing four-quarter EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices, quarterly margins and balance sheets; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Forward year used for each period of dates (financial-year change approved 23-Jan-2025)', head: ['Dates', 'Reporting calendar then', 'Forward year', 'EPS (₹)', 'How we know the EPS', 'Median P/E (x)', 'Weeks'], rows: FWDFY.map(f => {
    const jun = f.key[0] === 'J', y = +f.key.slice(1);
    const dates = jun ? (y === 2022 ? 'Apr to Jun 2021' : y === 2026 ? `Jul-2024 to ${shortDate(CHANGE)}` : `Jul-${y - 2} to Jun-${y - 1}`) : (y === 2026 ? `${shortDate(CHANGE)} to Mar-2025` : y === 2028 ? 'Apr to Sep 2026' : `Apr-${y - 2} to Mar-${y - 1}`);
    return [dates, jun ? 'July-June' : 'April-March', f.name, n2(f.eps), f.rebuilt ? 'Never reported as a year: sum of four reported quarters' : y >= 2027 && !jun ? 'GAM estimate' : 'Reported', n1(f.med), String(f.n)];
  }), source: 'Annual reports and quarterly results; Screener.in prices; GAM Research (GILLETTE.ctx.js). The nine-month FY2024-25 (EPS ₹128.17) is not used as a forward year' } },
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row('April-March years throughout (rebuilt from quarters) instead of the reporting year in force', `${SENS.aprMar}x (${n1(HAM.med)}x × ${k.toFixed(3)})`, 'Investors priced the stock on the reporting year of the day; the difference is half a turn'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, 'House function samples every 5th week'),
    row('EPS before voluntary-retirement costs', `${SENS.vrs}x (${n1(HV.med)}x)`, 'Not exceptional items and only ~2-3% of profit; reported EPS is the base'),
    row(`Regime break: own median since Apr-2024 (${n1(HBRK.med)}x) × the peers' same-window move (${FBRK}%)`, `${SENS.brk}x`, 'Breaks in a stock\'s own history are left for the house method review (1-Dec decision); shown as a sensitivity'),
    row(`Last 12 months: own median since Oct-2025 (${n1(H12.med)}x) × the peers' same-window move (${F12}%)`, `${SENS.w12}x`, 'Too short a window; sensitivity only'),
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Gillette's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, 'House rule: sector factor only (§7c)'),
    row(`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, 'No blending (§7c)'),
    row(`MNC subsidiaries only (${MNC_PEERS.map(shortName).join(', ')}: ${pc1(mncPeers)})`, `${SENS.mnc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`Home and personal care peers only (${pc1(hpcPeers)})`, `${SENS.hpc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`Set without P&G Hygiene (distorted move: ${pc1(noPghh)})`, `${SENS.noPghh}x`, 'Settled set governs (§7c)'),
    row(`Returns-based (Gordon: ROE ${Math.round(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c)'),
    ['Street: 54x on our Sep-28E EPS', '54x', n0(r10(54 * epsSep.base)), vsCmp(54 * epsSep.base), 'A 2024-25 multiple; the sector has de-rated ~27% since'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own forward median × sector factor'] },
  ], source: 'GAM Research (GILLETTE.ctx.js / ctx2.js)' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, EBITDA margin +1.5pp (EPS ₹${n0(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −2.5pp (EPS ₹${n0(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: `GAM Research. The engine discounts at the cost of equity (no debt, so WACC = Ke); revenue growth fades to ${AS.dcf.fadeGrowthTo}% and the EBITDA margin to ${AS.dcf.fadeMarginTo}% by FY42E; the ₹${n0(TX.contingent.mar26.total)} cr of contingent claims are not deducted` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

const risks = {
  id: 'risks', nav: 'Risks & honest summary', kicker: 'Summary', title: `Our honest summary: a fine franchise at a record margin and a fair price; ${rating}`,
  blocks: [
    { callout: `**What you are buying:** the leader in Indian razors and blades (about 70 million Guard users, every rung of the price ladder), Oral-B toothbrushes, a 30% EBITDA margin, ROE above 60%, no debt and a ~${n1(divYield)}% dividend yield from a ~90% payout, with the odd special dividend. **What you are not buying:** fast sales growth (+7.6% in FY26, ~10% a year over five years), a second category of size, a presence in trimmers, management you can question (one scripted call a year), or control of the economics: the parent sets the prices of ~40% of the cost of goods and most overheads.` },
    { callout: `**What you are paying:** ₹${n0(price)} is ${n1(peTtm)}x trailing EPS, ${n1(peFY27)}x FY27E, ${n1(peFY28)}x FY28E and ${n1(peSep28)}x Sep-28E, after a 38% fall from the July-2025 peak. Gillette has de-rated more than its sector (${pc1(ownDr)} vs ${SET_FACTOR}% against five-year medians). Our rule applies the sector's move to Gillette's own ${n1(HB.med)}x forward median: ${MULT.base}x, {{dcf.tp|inr}} ({{dcf.upside|chg}}), a ${rating} under the rule. The cross-checks sit either side: EV/EBITDA ₹${n0(mv('ev').value)}, DCF ₹${n0(mv('dcf').value)}. The stale street targets (₹${n0(ST[2].tp)}-${n0(ST[0].tp)}) need ~54x forward earnings, a multiple the sector no longer pays.` },
    { exhibit: { type: 'table', title: 'What would make us more positive', head: ['Trigger', 'Likelihood', 'What we watch'], wide: [2], rows: [
      ['Revenue growth back at 12%+ for several quarters (Guard 3-in-1, trimmers, Venus)', 'Medium', 'Quarterly segment revenue; Grooming growth vs the ~12% category rate'],
      ['Gross margin recovers above 64% with brand spending restored to ~14% of revenue', 'Low-medium', 'Cost of goods and advertising lines each quarter; resin prices'],
      ['A larger special dividend or a higher regular payout', 'Medium', 'January/February board meeting; cash build (~₹600-700 cr before the interim)'],
      ['Baddi excise case or income-tax appeals decided in the company\'s favour', 'Low-medium', 'Supreme Court and tribunal orders; contingent-liability note'],
      ['FMCG sector re-rates towards five-year medians', 'Low-medium', 'Peer P/E vs medians; rates and consumption'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'What could make it worse', head: ['Risk', 'Likelihood', 'Impact'], wide: [2], rows: [
      ['Input costs stay high and brand spending has to be restored', 'Medium', `Each 1pp of FY28E margin ≈ ₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS (~${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / F.pat[1] * 100)}%); bear case margin −2.5pp`],
      ['Beards, trimmers and D2C brands slow razor and cartridge volumes', 'Medium', 'Bear case: growth −3pp a year'],
      ['P&G raises the royalty or service charges, or changes transfer prices', 'Low-medium', `Each 1pp of revenue ≈ ₹${n1(F.sales[1] / 100 * (1 - AS.taxRate[1] / 100) / SHARES)} of EPS; the royalty is only ~1% today, far below other MNC subsidiaries`],
      ['Tax and excise claims crystallise', 'Low', `₹${n0(TX.contingent.mar26.total)} cr ≈ ₹${n0(TX.contingent.mar26.total / SHARES)} a share if all lost (${n1(TX.contingent.mar26.total / (price * SHARES) * 100)}% of market value)`],
      ['Further exits like Bangladesh: P&G affiliates stop buying from India', 'Low-medium', `Sales to P&G companies were ₹${n0(C.parent.rows.at(-1).saleProducts)} cr in FY26 (${n1(C.parent.rows.at(-1).saleProducts / C.fy26.revenue * 100)}% of revenue)`],
      ['FMCG de-rating deepens (multiple to the 25th percentile × factor)', 'Medium', `${MULT.bear}x our base Sep-28E EPS ≈ ₹${n0(val(MULT.bear))} (bear case with lower EPS: {{scen.bear.tp|inr}})`],
    ], source: 'GAM Research' } },
    { callout: `**How we would act.** ${ruleText} At {{dcf.tp|inr}} the stock becomes a BUY below ~₹${n0(buyBelow)} and a SELL above ~₹${n0(sellAbove)}. The next data points are the Q2FY27 results (due by mid-November 2026), which will show whether gross margin has stabilised and what was spent on the brands, and the January-February 2027 board meeting that sets the interim dividend. We would also revisit the multiple if the house review of regime breaks changes the rule; today the post-break window gives ${SENS.brk}x (₹${n0(val(SENS.brk))}), close to the base.` },
  ],
};

module.exports = { valuationMore, risks, _u: { V } };
