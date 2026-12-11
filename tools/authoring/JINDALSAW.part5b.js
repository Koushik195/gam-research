// Jindal Saw report, part 5b: valuation blocks after the derivation: target build, cross-checks, sensitivities, scenarios, DCF, peers.
const X = require('./JINDALSAW.ctx');
const { V, n0, n1, n2, pc, pc1, price, mv, EVS, EVB, EVPRE, FM, PEX, peTroughX, evSector, peSector, kEv, kPe, subsets, dr5, ev5, P, PEERS, shortName, evMULT, peMULT, ALT, ebSep, ndSep, minAdj, tpAt, epsSep, medTp, streetEbView, ariEbSep, elaraOnOurs, pePexMult, shares } = X;

const sens = [
  ['Since-Apr-2025 window (earnings fall; flagged)', `Own median ${n1(EVB.med)}x (every weekly close, ${EVB.n} weeks) × the peers' move over the same window (${pc1(subsets.evBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Pre-fall window only (Apr-2021 to Mar-2025)', `Own median ${n1(EVPRE.med)}x × ${kEv.toFixed(3)} → ${ALT.preBreak}x`, n0(tpAt(ALT.preBreak))],
  ['Large-diameter line-pipe peers only (Welspun, Man Industries)', `${pc1(subsets.linePipe)} → ${ALT.linePipe}x (both re-rated on US and export order books)`, n0(tpAt(ALT.linePipe))],
  ['Steel-tube peers only (APL Apollo, Hi-Tech, Surya Roshni)', `${pc1(subsets.tubes)} → ${ALT.tubes}x`, n0(tpAt(ALT.tubes))],
  ['Seamless and stainless peers only (Maharashtra Seamless, Ratnamani)', `${pc1(subsets.seamless)} → ${ALT.seamless}x`, n0(tpAt(ALT.seamless))],
  ['Six peers without Welspun', `${pc1(subsets.six)} → ${ALT.six}x`, n0(tpAt(ALT.six))],
  ['No sector move', `Own median ${n1(EVS.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Street EBITDA at our multiple', `Arihant's FY28E ₹3,664 cr grown at our FY29E rate (Sep-28E ~₹${n0(ariEbSep)} cr) × ${evMULT.base}x`, n0(streetEbView)],
  ['Elara\'s multiple on our EBITDA', `6.5x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr`, n0(elaraOnOurs)],
  ['P/E on EPS before one-offs', `Own median ${n1(PEX.med)}x (${peTroughX.join(', ')} out as troughs) × ${kPe.toFixed(3)} → ${pePexMult}x Sep-28E EPS ₹${n2(epsSep)}`, n0(Math.round(pePexMult * epsSep / 5) * 5)],
];

const blocks = [
  { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['', '₹ crore', '₹ per share'], rows: [
    [`Sep-28E operating EBITDA × ${evMULT.base}x`, n0(ebSep.base * evMULT.base), n0(ebSep.base * evMULT.base / shares)],
    ['Less: net debt at Sep-27E (all borrowings incl. leases, less cash and investments)', n0(ndSep), n0(ndSep / shares)],
    ['Less: positive minorities at book (Jindal Metals & Alloys and others)', n0(minAdj), n1(minAdj / shares)],
    { hl: true, cells: ['**Equity value / 12-month target (rounded)**', `**${n0(ebSep.base * evMULT.base + ndSep + minAdj)}**`, '**{{dcf.tp|inr}}**'] },
  ], source: 'GAM Research. Jindal ITF\'s negative minority balance (−₹372 cr) is not added back: its outside holders do not owe the group its losses.' } },
  { pair: [
    { type: 'line', title: `Forward EV/EBITDA: median ${n1(EVS.med)}x since Apr-2021; ${n1(EVB.med)}x since Apr-2025`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.fwdEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.fwdEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median ${n1(EVS.med)}x` }, { v: evMULT.base, text: `Our multiple: ${evMULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); year-end net debt; GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Since-Apr-2025 window', 'Street EBITDA at our multiple', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), tpAt(ALT.postBreak), streetEbView, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr less net debt`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-37E, rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** P/E (the house forwardMedian of ${n1(FM.median)}x on reported EPS, FY27 left out as a trough, × the peers' ${pc1(peSector)} P/E move = ${peMULT.base}x Sep-28E EPS of ₹${n2(epsSep)}) gives ₹${n0(mv('pe').value)}. The DCF (10 years, ${n1(V.ke)}% discount rate set to our WACC, margin fading to 12%, less ₹${n0(-X.F.treasury[0])} cr of net debt at Mar-27E) gives ₹${n0(mv('dcf').value)}. All three methods land at ₹${n0(Math.floor(Math.min(mv('pe').value, mv('dcf').value, mv('sotp').value) / 10) * 10)}-${n0(Math.ceil(Math.max(mv('pe').value, mv('dcf').value, mv('sotp').value) / 10) * 10)}, well below the price. To justify ₹${n0(price)} one needs either FY24-25 EBITDA back by FY28-29 at ~${evMULT.base}x, or today's EBITDA at the ${n1(EVB.med)}x the market has paid since the fall.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec rule on regime breaks, own windows, peer sub-sets and street views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', '{{as.scenarios.bull.narrative}} Revenue growth +4pp a year and margin +2pp (FY28E ~15%); EV/EBITDA ' + evMULT.bull + 'x.'],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${evMULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −5pp a year and margin −2pp; ${evMULT.bear}x (25th percentile, with the sector move). Net debt makes the equity very sensitive.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net debt at Mar-27E (negative)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The engine discounts at rf + beta × ERP; beta 0.95 sets the rate at ~12.2%, our WACC (cost of equity ~13.1%, post-tax debt ~7%, ~23% debt).' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed steel-pipe and tube peers (30-Sep-2026)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JINDALSAW' ? '**Jindal Saw (excluded: itself)**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : 'n.a.', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: 'Screener.in; multiples at the 30-Sep-2026 close (asof-peers); five-year medians from 30-Sep-2021. Set as in WELCORP.ctx.js.' } },
];

module.exports = { blocks };
