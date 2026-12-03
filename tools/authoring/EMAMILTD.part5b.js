// Emami report, part 5b: valuation sensitivities (EPS basis, windows), history charts, scenarios and DCF detail.
// Risks and the honest summary are in part5c.
const X = require('./EMAMILTD.ctx');
const { F, V, SC, n0, n1, pc, pc1, pc2, price, mv, HX, HXB, HN, HA, HP, H12, HW, sAllWk, peFY28, peSep28, SET_FACTOR, FPOST, F12, ownDr, k, kpost, k12, MULT, epsSep, epsSepAdj, val, valAdj, keV, roeSus, gSus, SENS, scrEv, HEV, EVM, evTtmNow, hpcPeers, noPghh, HPC_PEERS, shortName, NORM_TAX, PATCH, SHARES } = X;
const r10 = v => Math.round(v / 10) * 10;
const vsCmp = v => pc((v / price - 1) * 100);
const row = (view, mult, why) => [view, mult, n0(val(parseFloat(mult))), vsCmp(val(parseFloat(mult))), why];

const valuationMore = [
  { h: 'The EPS basis and the tax break: four ways to run the same rule' },
  { p: `The rule gives ${MULT.base}x because Emami's forward P/E history mixes two kinds of year. From Apr-2021 to Mar-2025 the market was paying for next-year EPS taxed at 6-10% (FY23-26), at a median of 25-37x by year; from Apr-2025 the forward year is FY27E or FY28E, taxed at ~26%. If investors always looked through the tax holiday, the low-tax years understate what they paid for sustainable earnings: restating FY23-26 EPS at a ${NORM_TAX}% rate lifts the median to ${n1(HN.med)}x and the multiple to ${SENS.norm}x. If instead they capitalised reported EPS as it came, the rule as written is right. The price history alone cannot settle which is true. On the company's adjusted (cash) EPS, which adds back all amortisation, the history is lower (${n1(HA.med)}x) and so is the answer. We publish on the rule as written and show the others.` },
  { exhibit: { type: 'table', title: 'Sensitivity of the target to the EPS basis, window and factor (not in the base case)', head: ['View', 'Multiple', 'Value (₹)', 'vs CMP', 'Why we do not use it in the base'], wide: [4], rows: [
    row(`Tax-normalised history: FY23-26 EPS restated at ${NORM_TAX}% tax (${n1(HN.med)}x) × factor`, `${SENS.norm}x`, 'A judgement that the market looked through the holiday; the rule uses reported EPS. The strongest argument for a higher value'),
    [`Adjusted (cash) EPS basis: median ${n1(HA.med)}x on adjusted EPS × factor, on adjusted Sep-28E EPS ₹${n1(epsSepAdj)}`, `${SENS.adj}x`, n0(valAdj), vsCmp(valAdj), 'Minority basis among brokers (Motilal Oswal); mixes pre-tax add-backs with a low-tax history'],
    row(`Post-break window: own median since Apr-2025 (${n1(HP.med)}x, ${HP.n} points) × the peers' same-window move (${pc2(FPOST)})`, `${SENS.post}x`, 'Breaks in a stock\'s own history are left for the house method review; shown as a sensitivity'),
    row(`Last 12 months: own median since Oct-2025 (${n1(H12.med)}x) × the peers' same-window move (${pc1(F12)})`, `${SENS.w12}x`, 'Short window; after the stock had already fallen'),
    row(`EPS before exceptional items (FY24 and FY26 charges added back: ${n1(HXB.med)}x) × factor`, `${SENS.bei}x`, 'Exceptional items inside the window are ~1% of profit (not material), so the base uses reported EPS; the difference is rounding (' + n1(HXB.med * k) + 'x vs ' + n1(HX.med * k) + 'x before rounding)'),
    row('All weekly closes instead of every 5th week', `${SENS.allWeeks}x (${n1(HW.med)}x)`, 'House function samples every 5th week'),
    row('No sector factor (own median only)', `${SENS.noFactor}x`, 'House rule applies the sector factor'),
    row(`Emami's own de-rating (${pc1(ownDr)}) instead of the sector's`, `${SENS.own}x`, 'Same answer: Emami has de-rated with the sector'),
    row(`Set without P&G Hygiene (distorted move: ${pc1(noPghh)})`, `${SENS.noPghh}x`, 'Settled set governs (§7c)'),
    row(`Personal-care peers only (${HPC_PEERS.map(shortName).join(', ')}: ${pc1(hpcPeers)})`, `${SENS.hpc}x`, 'Hand-picked sub-set; the settled set governs (§7c)'),
    row(`Returns-based (Gordon: ROE ${roeSus}%, g ${gSus}%, Ke ${n1(keV)}%)`, `${SENS.gordon}x`, 'No returns adjustment in the base (§7c)'),
    ['Street: 25x / 20x on our Sep-28E EPS', '25x / 20x', `${n0(r10(25 * epsSep.base))} / ${n0(r10(20 * epsSep.base))}`, `${vsCmp(25 * epsSep.base)} / ${vsCmp(20 * epsSep.base)}`, 'Street multiples are judgement calls on Mar-28E to Jun-28E EPS'],
    ['Today\'s forward P/E held', `${n1(peSep28)}x Sep-28E`, n0(r10(peSep28 * epsSep.base)), '0%', 'By construction: the price'],
    { hl: true, cells: ['**Base**', `**${MULT.base}x**`, '**{{dcf.tp|num}}**', '**{{dcf.upside|chg}}**', `Own forward median on reported EPS (${n1(HX.med)}x) × sector factor (${k.toFixed(4)})`] },
  ], source: 'GAM Research (EMAMILTD.ctx.js). Same-window peer moves from sector-factor.js --from 2025-04-01 and --from 2025-09-30' } },
  { pair: [
    { type: 'line', title: `Forward P/E since Apr-2021: median ${n1(HX.med)}x, ${n1(peFY28)}x now on FY28E`, unit: 'Price ÷ next full-year reported EPS (x), every weekly close', x: sAllWk.map(x => x[0]), series: [{ name: 'Forward P/E', values: sAllWk.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HX.med, text: `Median ${n1(HX.med)}x` }, { v: MULT.base, text: `Target ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; EPS FY23-26, GAM estimates FY27-28E. The step up in Apr-2025 is the forward year switching to full-tax FY27E EPS' },
    { type: 'line', title: `Trailing EV/EBITDA: median ${n1(HEV.med)}x since Apr-2021, ${n1(evTtmNow)}x now`, unit: 'Screener EV ÷ trailing EBITDA (x)', x: scrEv.map(x => x[0]), series: [{ name: 'EV/EBITDA', values: scrEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HEV.med, text: `Median ${n1(HEV.med)}x` }, { v: EVM.base, text: `Cross-check ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in EV/EBITDA series; GAM (today\'s figure on our net treasury)' },
  ] },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +2pp a year, margins +1.2pp (EPS ₹${n1(SC.bull.eps[1])} FY28E); ${MULT.bull}x (75th percentile × factor).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Growth −3pp a year, margins −1.5pp (EPS ₹${n1(SC.bear.eps[1])} FY28E); ${MULT.bear}x (25th percentile × factor).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { p: `The DCF is ${pc(mv('dcf').vsTarget)} above the P/E value, and it is worth saying why rather than averaging the two. Reported EPS charges ~₹${n0(F.dep[1])} cr of depreciation and amortisation against ~₹${n0(F.capex[1])} cr of capex, and charges tax at ~26% while the MAT credit pays up to a quarter of it for about eight years; cash earnings in FY28E are therefore ~₹${n1((F.dep[1] - F.capex[1]) * 0.74 / SHARES + 65 / SHARES)} a share above reported EPS. The DCF also runs fifteen years at 8-10% growth with the margin drifting up to 25%, which takes management's plan for the start-ups on trust. It tells us the downside on a cash basis is limited if the cash is not wasted; it does not tell us the market will pay for cash earnings it has never paid for before.` },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    [`Add: net treasury at Mar-27 (after ₹521 cr of acquisitions; incl. MAT credit at present value)`, '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'], ['Cost of equity (rf 6.5% + 0.8 × 6%)', '{{dcf.ke|pct}}'],
  ], source: `GAM Research. The engine discounts at the cost of equity (Emami is net cash, so WACC ≈ Ke); IncNut's 40% minority is not deducted (terms not disclosed; the business makes a small loss). The MAT credit is ₹${n0(PATCH.MAT_PV)} cr of the net treasury` } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke \\ g', source: 'GAM Research' } },
];

module.exports = { valuationMore, _v: { V, kpost, k12, SET_FACTOR } };
