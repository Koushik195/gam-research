// Maharashtra Seamless report, part 5b: valuation blocks after the derivation: target build, cross-checks, sensitivities,
// scenarios, DCF, peers.
const X = require('./MAHSEAMLES.ctx');
const { V, AS, n0, n1, n2, pc, pc1, price, mv, EVS, EVB, EVPRE, FM, PES, PEB, evSector, peSector, kEv, kPe, subsets, dr5, ev5, PEERS, shortName, evMULT, peMULT, ALT, ALTTP, ebSep, trSep, tpAt, tpTr80, epsSep, shares, pePostBreak, exCashPe, opsEpsSep, trPs, evAtPrice, BULL, BEAR } = X;
const rup = s => String(s).replace(/Rs ?/g, '₹');
const r5 = v => Math.round(v / 5) * 5;

const sens = [
  ['Since-Apr-2023 window (after the re-rating; flagged)', `Own median ${n1(EVB.med)}x (every weekly close, ${EVB.n} weeks) × the peers' move over the same window (${pc1(subsets.evBreak)}) → ${ALT.postBreak}x`, n0(ALTTP.postBreak)],
  ['Pre-break window only (Apr-2021 to Mar-2023)', `Own median ${n1(EVPRE.med)}x × ${kEv.toFixed(3)} → ${ALT.preBreak}x`, n0(ALTTP.preBreak)],
  ['Large-diameter line-pipe peers only (Welspun, Man Industries)', `${pc1(subsets.linePipe)} → ${ALT.linePipe}x (both re-rated on US and export order books)`, n0(ALTTP.linePipe)],
  ['Steel-tube peers only (APL Apollo, Hi-Tech, Surya Roshni)', `${pc1(subsets.tubes)} → ${ALT.tubes}x`, n0(ALTTP.tubes)],
  ['Five peers without Welspun', `${pc1(subsets.exWel)} → ${ALT.exWel}x`, n0(ALTTP.exWel)],
  ['Ratnamani only (the other seamless and stainless maker)', `${pc1(subsets.ratnamani)} → ${ALT.ratnamani}x`, n0(ALTTP.ratnamani)],
  ['All seven peers, Jindal Saw included', `${pc1(subsets.all7)} → ${ALT.all7}x`, n0(ALTTP.all7)],
  ['No sector move', `Own median ${n1(EVS.med)}x → ${ALT.noMove}x`, n0(ALTTP.noMove)],
  ['Treasury at a 20% discount', `${evMULT.base}x EBITDA plus 80% of ₹${n0(trSep)} cr: for cash that is not distributed and is partly in equity and gold funds of undisclosed size`, n0(tpTr80)],
  ['P/E as the primary method', `Own median ${n1(FM.median)}x × ${kPe.toFixed(3)} → ${peMULT.base}x Sep-28E EPS ₹${n2(epsSep)} (would be a SELL)`, n0(r5(mv('pe').value))],
  ['P/E on the since-Apr-2023 window', `Own median ${n1(PEB.med)}x × the peers' move over that window (${pc1(subsets.peBreak)}) → ${pePostBreak}x`, n0(r5(pePostBreak * epsSep))],
];

const blocks = [
  { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['', '₹ crore', '₹ per share'], rows: [
    [`Sep-28E operating EBITDA ₹${n0(ebSep.base)} cr × ${evMULT.base}x`, n0(ebSep.base * evMULT.base), n0(ebSep.base * evMULT.base / shares)],
    ['Plus: net treasury at Sep-27E (cash and investments at book, less borrowings)', n0(trSep), n0(trPs)],
    { hl: true, cells: ['**Equity value / 12-month target (rounded to ₹5)**', `**${n0(ebSep.base * evMULT.base + trSep)}**`, '**{{dcf.tp|inr}}**'] },
  ], source: `GAM Research. Net treasury was ₹3,887 cr at Mar-2026 on Screener (company: liquid investments ₹3,860 cr; ₹3,848 cr at Jun-2026); it reaches ₹${n0(trSep)} cr by Sep-27E on our forecast of profit less capex and dividends. The 30% stake in Jindal Pipes (Singapore) (₹40 cr) is inside it at book.` } },
  { pair: [
    { type: 'line', title: `Forward EV/EBITDA: median ${n1(EVS.med)}x since Apr-2021; ${n1(EVB.med)}x since Apr-2023`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: evMULT.base, text: `Our multiple ${evMULT.base}x (median ${n1(EVS.med)}x)`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); year-end net treasury; GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA + treasury (target)', 'P/E', 'DCF', 'Since-Apr-2023 window', 'Treasury at a 20% discount', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), ALTTP.postBreak, tpTr80, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA + treasury (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA + treasury**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr plus net treasury`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-37E, rate {{dcf.ke|n1}}%, g 5%, plus net treasury', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** They disagree, and the reason is the treasury. P/E (the house median of ${n1(FM.median)}x on reported EPS × the peers' ${pc1(peSector)} P/E move = ${peMULT.base}x Sep-28E EPS of ₹${n2(epsSep)}) gives ₹${n0(mv('pe').value)}: it values the ₹${n0(trPs)} a share of treasury at only ${peMULT.base}x its ~₹${n1(epsSep - opsEpsSep)} of after-tax income, about ₹${n0(peMULT.base * (epsSep - opsEpsSep))}. The DCF (10 years at ${n1(V.ke)}%, margin fading to 16%, plus ₹${n0(V.netCash)} cr of treasury at Mar-27E) gives ₹${n0(mv('dcf').value)}: it counts the cash in full and assumes it is put to work or returned. Our method sits between them. Which is right depends on what happens to the cash, and on that management has said only that it is waiting for a distressed asset.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec rule on regime breaks, own windows, peer sub-sets and other methods are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', rup(AS.scenarios.bull.narrative) + ` Revenue growth +4pp a year and margin +2.5pp (FY28E ${n1(BULL.margin[1])}%); EV/EBITDA ${evMULT.bull}x; EPS ₹${n1(BULL.eps[1])} in FY28E.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue ₹{{F.sales.0|num}} / ₹{{F.sales.1|num}} / ₹{{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr plus ₹${n0(trSep)} cr of treasury.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', rup(AS.scenarios.bear.narrative) + ` Revenue growth −4pp a year and margin −3.5pp (FY28E ${n1(BEAR.margin[1])}%); ${evMULT.bear}x (25th percentile, with the sector move). The treasury (~₹${n0(trPs)} a share in the base case) limits the downside.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value (operations)', '{{dcf.ev|num}}'],
    ['Net treasury at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. Discount rate = cost of equity (6.5% risk-free + beta 1.0 × 6% premium); the company has no debt. Treasury income is excluded from the cash flows and the treasury added at book.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed steel-pipe and tube peers (30-Sep-2026)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MAHSEAMLES' ? '**Maharashtra Seamless (excluded: itself)**' : p.symbol === 'JINDALSAW' ? 'Jindal Saw (excluded: trough earnings)' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : 'n.a.', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: 'Screener.in; multiples at the 30-Sep-2026 close (asof-peers); five-year medians from 30-Sep-2021. Set as in WELCORP.ctx.js. Trailing EV/EBITDA here is on trailing EBITDA and Screener\'s enterprise value, so it differs from our forward multiple.' } },
];

module.exports = { blocks };
