// Tejas report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF detail, peers.
const X = require('./TEJASNET.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, EVS, EVB, EV12, EVLIT, EVADJ, sector, subsets, k, dr5, P, PEERS, EXCL, shortName,
  MULT, ALT, tpAt, salesSep, DCFALT, ASOF_TXT, evSalesOf } = X;

const sens = [
  ['Post-break window: since 1-Apr-2025 (after the BSNL supplies)', `Own median ${n2(EVB.med)}x (${EVB.n} weekly closes) × the used peers' move over the same window (${pc1(subsets.usedBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n2(EV12.med)}x × the used peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Trough test with FY25 treated as a one-off (drops the FY26-forward window)', `Own median ${n2(EVADJ.med)}x × ${k.toFixed(3)} → ${ALT.troughAdj}x`, n0(tpAt(ALT.troughAdj))],
  ['Literal revenue trough test (keeps only FY23-25 forward windows)', `Own median ${n2(EVLIT.med)}x × ${k.toFixed(3)} → ${ALT.troughLit}x: anchors on the years that priced the BSNL boom`, n0(tpAt(ALT.troughLit))],
  ['Cable makers only (Polycab, KEI, Finolex Cables)', `${pc1(subsets.cables)} → ${ALT.cables}x`, n0(tpAt(ALT.cables))],
  ['Telecom/fibre peer only (Vindhya Telelinks)', `${pc1(subsets.telecom)} → ${ALT.telecom}x`, n0(tpAt(ALT.telecom))],
  ['HFCL added despite its re-rating', `${pc1(subsets.withHfcl)} → ${ALT.withHfcl}x`, n0(tpAt(ALT.withHfcl))],
  ['Sector move on peers\' EV/EBITDA instead of P/E', `${pc1(subsets.evEbitda)} → ${ALT.evMove}x`, n0(tpAt(ALT.evMove))],
  ['No sector move', `Own median ${n2(EVS.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward EV/Sales: median ${n2(EVS.med)}x since Apr-2021; ${n2(EVB.med)}x since Apr-2025`, unit: 'EV ÷ next full-year revenue (x)', x: X.evAll.map(x => x[0]), series: [{ name: 'Forward EV/Sales', values: X.evAll.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: EVS.med, text: `Median ${n2(EVS.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices and balance sheets; GAM estimates FY27-28E' },
    { type: 'hbar', title: 'Target, sensitivities and cross-checks', unit: '₹ per share (base case)', x: ['EV/Sales (target)', 'Post-break window', 'FY25 as one-off', 'Literal trough test', 'EV/Sales at peer median', 'DCF (engine)', 'Share price'], series: [{ name: 'Value', values: [V.tp, tpAt(ALT.postBreak), tpAt(ALT.troughAdj), tpAt(ALT.troughLit), Math.round(mv('peer').value), Math.round(mv('dcf').value), Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/Sales (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/Sales**', '**Target**', `Sep-28E revenue ₹${n0(salesSep.base)} cr less net debt`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/Sales at peer median', 'Cross-check', 'Same revenue and net debt', `${X.PEERM.base}x (used peers' trailing median)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('peer').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', 'n.m.', '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** Neither supports the price. At the profitable cable makers' median EV/Sales (${X.PEERM.base}x) the equity is worth ₹${n0(mv('peer').value)} a share, because ₹${n0(-X.tSep)} cr of Sep-28E net debt eats most of the enterprise value. The DCF is negative (₹${n0(mv('dcf').value)} a share): EBITDA margins of 2-4% to FY29E fade only slowly to 12%, capitalised R&D keeps capex at ~13% of revenue, and the engine ties up ₹1.39 of working capital for every rupee of growth (Tejas's pre-BSNL norm). With working capital on new revenue at 60% or 40% our own re-run is still negative (₹${n0(DCFALT.owc60)} / ₹${n0(DCFALT.owc40)}). The EV/Sales target therefore rests on the market continuing to pay for Tejas's technology, Tata's backing and the option on BSNL and international radio orders, not on cash flows we can forecast today.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, trough variants and peer sub-sets are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x Sep-28E revenue.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E revenue of ₹${n0(salesSep.base)} cr less net debt.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (debt) at Mar-27 (after the working-capital release)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] },
    ['Own re-run: working capital on new revenue at 60% / 40% of revenue', `₹${n0(DCFALT.owc60)} / ₹${n0(DCFALT.owc40)} a share`],
  ], source: 'GAM Research. The cost of equity (beta 1.3) is the discount rate; the engine has no WACC input.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10). Negative values: the explicit-period cash burn exceeds the terminal value.' } },
  { exhibit: { type: 'table', title: 'Listed telecom-equipment, optical-fibre and cable peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/Sales (x)'], rows: PEERS.map(p => [p.symbol === 'TEJASNET' ? '**Tejas Networks**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.symbol !== 'TEJASNET' && p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null && !EXCL.includes(p.symbol) ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null && p.evEbitda > 0 ? n1(p.evEbitda) : 'n.m.', evSalesOf(p) != null ? n1(evSalesOf(p)) : 'n.m.']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close (asof-peers.js). EV/Sales = EV/EBITDA × EBITDA margin. Tejas: loss-making, EV/EBITDA not meaningful.` } },
];

module.exports = { blocks };
