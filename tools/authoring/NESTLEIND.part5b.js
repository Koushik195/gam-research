// Nestlé India report, part 5b: valuation sensitivities, the rebuilt forward P/E and own EV/EBITDA charts, scenarios, DCF
// detail and the peer table (appended to the valuation chapter in NESTLEIND.research.js).
const X = require('./NESTLEIND.ctx2');
const { F, SC, n0, n1, pc, pc1, pc2, ASOF_TXT, price, HB, HR, HBW, FM, sBaseWk, peFY28, peSep28, SET_FACTOR, ownDr, ownFwdDr, noColpal, sectorFoods, FOODS, MULT, epsSep, val, SENS, evHist, HEV, EVM, evTtmNow, keV, roeSus, gSus, PEERS, derate, shortName, streetPeOurs, medStreetPe, NOP, debtLikePs, leasePs, SHARES } = X;
const { vsCmp } = require('./NESTLEIND.part5');
const r10 = v => Math.round(v / 10) * 10;
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];

const blocks = [
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the multiple (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row(`Reported EPS (incl. exceptional items) × factor`, `${SENS.rep}x (${n1(HR.med)}x)`, 'One-offs moved FY25-26 EPS by 5-7% (A18 batch practice: base uses EPS before them)'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HBW.med)}x)`, 'House method samples every 5th week'),
    row('House forwardMedian on Screener EPS × factor (dates from Apr-2023 only)', `${SENS.house}x (${n1(FM.median)}x)`, 'Screener has no FY23-24 EPS on an April-March basis, so the house function silently drops 2021-23'),
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Nestlé's own trailing move (${pc1(ownDr)} vs its rebuilt five-year median) instead of the sector's`, `${SENS.own}x`, 'House rule: sector factor only, no own de-rating (§7c)'),
    row(`Nestlé's own forward move (FY28E P/E ${pc1(ownFwdDr)} vs its forward median)`, `${SENS.ownFwd}x`, 'Same: sensitivity only'),
    row(`Midpoint of sector (${SET_FACTOR}%) and own (${pc1(ownDr)})`, `${SENS.mid}x`, 'No blending (§7c)'),
    row(`Set without Colgate (stale Screener file) (${pc2(noColpal)})`, `${SENS.noColpal}x`, 'The settled eleven-name set governs (§7c)'),
    row(`Food sub-set: ${FOODS.map(shortName).join(', ')} (${pc1(sectorFoods)})`, `${SENS.foods}x`, 'Hand-picked sub-set (§7c)'),
    row(`Returns-based (Gordon: ROE ${n1(roeSus)}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c)'),
    [`Street median (${medStreetPe}x) on our FY28E EPS`, `${medStreetPe}x FY28E`, n0(streetPeOurs), vsCmp(streetPeOurs), 'Street multiples are judgement calls at Nestlé\'s own history, before the sector de-rating'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price already assumes it'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', 'Own rebuilt forward median (EPS before one-offs) × sector factor'] },
  ], source: 'GAM Research (NESTLEIND.ctx2.js)' } },
  { pair: [
    { type: 'line', title: `Rebuilt forward P/E since Apr-2021: median ${n1(HB.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next April-March year\'s EPS before one-offs (x), every weekly close', x: sBaseWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBaseWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median ${n1(HB.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (split/bonus-adjusted, checked vs NSE); EPS before exceptional items FY23-26 rebuilt; GAM FY27-28E' },
    { type: 'line', title: `Own EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Market value less company net cash ÷ trailing EBITDA (x)', x: evHist.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: evHist.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices and quarterly margins (Mar-24 quarter from the 15-month period); year-end net cash; GAM' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3pp a year, margin +1pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor). Even at today's ${n1(peSep28)}x Sep-28E the bear value is ~₹${n0(r10(peSep28 * epsSep.bear))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (before leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
    ['Memo: leases and net pension, litigation and tax balances not deducted', `₹${n0(X.TR.mar26.leases)} cr + ₹${n0(NOP.net)} cr (~₹${n0(leasePs + debtLikePs)} a share)`],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed FMCG peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median P/E', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.filter(p => p.revenue).map(p => [p.symbol === 'NESTLEIND' ? '**Nestlé India**' : shortName(p.symbol) + (X.EXCL.includes(p.symbol) ? ' (not in set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[p.symbol] == null ? '–' : pc(derate[p.symbol]), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js); ROE on the last full year's profit (Screener basis). Colgate's Screener file shows FY10 as its last year (stale); Jyothy Labs' TTM EPS is stale; Varun Beverages reports Jan-Dec` } },
];

module.exports = { blocks };
