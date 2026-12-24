// Sterlite Technologies report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios,
// DCF detail, peers.
const X = require('./STLTECH.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, EVB, EVD, EVQ, FM, MV, sector, subsets, PEERS, EXCL, shortName, MULT, peMULT, ALT,
  ebSep, epsSep, tpAt, peAt, DCFX, PRYS, ADJ, medTp, ASOF_TXT } = X;

const sens = [
  ['Post-results window: since 24-Jul-2026 (Q1FY27 and the order book known)', `Own median ${n1(EVQ.med)}x × ${pc1(sector)} → ${ALT.postQ1}x. The value we would underwrite`, n0(tpAt(ALT.postQ1))],
  ['Since the demerger (record date 24-Apr-2025)', `Own median ${n1(EVD.med)}x × ${pc1(sector)} → ${ALT.demerger}x: mostly prices before the 2026 earnings were known, on those earnings`, n0(tpAt(ALT.demerger))],
  ['Peers\' five-year move instead of the same window', `${pc1(subsets.five)} → ${ALT.five}x`, n0(tpAt(ALT.five))],
  ['Peers\' 12-month move', `${pc1(subsets.twelve)} → ${ALT.twelve}x`, n0(tpAt(ALT.twelve))],
  ['HFCL added to the peer set', `${pc1(subsets.withHfcl)} → ${ALT.withHfcl}x`, n0(tpAt(ALT.withHfcl))],
  ['Cable makers only (Polycab, KEI, Finolex Cables)', `${pc1(subsets.cables)} → ${ALT.cables}x`, n0(tpAt(ALT.cables))],
  ['Telecom peer only (Vindhya Telelinks)', `${pc1(subsets.telecom)} → ${ALT.telecom}x`, n0(tpAt(ALT.telecom))],
  ['No sector move', `Own median ${n1(EVB.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Nuvama\'s multiple on our EBITDA', '15x Sep-28E EBITDA (Nuvama uses Mar-28E on its own, higher, estimates)', n0(tpAt(15))],
  ['What the price implies', `${n1(ALT.current)}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr`, n0(price)],
  ['House forwardMedian P/E since Apr-2021', `${n1(FM.median)}x (trough years ${FM.troughYears.join(', ')}): spans losses and the demerger`, n0(peAt(FM.median))],
  [`Prysmian award paid in full (~₹${n0(PRYS)} cr)`, 'Cuts equity value by the full award: the ~₹391 cr of restricted cash is already counted in net debt', `−${DCFX.prysmian} a share`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward EV/EBITDA since 1-Apr-2026: median ${n1(EVB.med)}x; ${n1(EVQ.med)}x since the Q1 results`, unit: 'EV ÷ next full-year operating EBITDA (x)', x: X.evB.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.evB.map(x => x[1]), fmt: 'x' }], labels: 'last', lines: [{ v: EVB.med, text: `Median ${n1(EVB.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices; diluted shares and dated net debt; GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF (engine)', 'DCF with the new cash', 'Post-results window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), DCFX.engine, DCFX.withCash, tpAt(ALT.postQ1), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**EV/EBITDA (SOTP)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep.base)} cr + ₹${n0(ADJ)} cr new cash − net debt`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['P/E', 'Cross-check', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${peMULT.base}x (bull ${peMULT.bull}x, bear ${peMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g {{dcf.terminalGrowth|n1}}%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** P/E (${peMULT.base}x Sep-28E EPS, the own same-window median moved by the peers' P/E move) gives ₹${n0(mv('pe').value)}, within ${Math.abs(Math.round(mv('pe').vsTarget))}% of the target. The DCF gives ₹${DCFX.engine} at a ${n1(V.ke)}% cost of equity and ${n1(V.terminalGrowth)}% terminal growth, fading the margin to 16% by FY39; it starts from the FY26 balance sheet, so it misses the new cash: adding the ₹${n0(ADJ)} cr gives ~₹${DCFX.withCash}. All three are far below the price. The bull case, which keeps Q1FY27-plus margins and faster growth, gives {{scen.bull.tp|inr}}, still below ₹${n0(price)}.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the turnaround rule, other windows, peer sub-sets and street multiples are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n2(epsSep.bull)}; ${MULT.bull}x EV/EBITDA.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EBITDA of ₹${n0(ebSep.base)} cr.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n2(epsSep.bear)}; ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (debt) at Mar-27E (engine, before the new equity cash)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ['Adding the ₹1,874 cr of QIP and warrant cash', `~₹${DCFX.withCash} a share`],
  ], source: 'GAM Research. The cost of equity (beta 1.2) is the discount rate; the engine has no WACC input.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed optical-fibre, telecom-equipment and cable peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'EV/EBITDA move since 1-Apr-26', 'ROE'], rows: PEERS.map(p => [p.symbol === 'STLTECH' ? '**Sterlite Technologies**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 && p.ebitdaMargin > 0 ? n1(p.pe) : 'loss', p.evEbitda != null && p.evEbitda > 0 ? n1(p.evEbitda) : '–', MV.evb[p.symbol] && !EXCL.includes(p.symbol) ? pc(MV.evb[p.symbol].mv) : 'n.a.', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. STL's trailing multiples are on Screener's basic shares and FY26-to-Q1 trailing earnings.` } },
];

module.exports = { blocks };
