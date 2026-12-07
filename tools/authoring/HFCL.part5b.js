// HFCL report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF detail, peers.
const X = require('./HFCL.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNB, OWN12, OWNPRE, sector, subsets, k, dr5, P, PEERS, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, DCFALT, medTp, ASOF_TXT } = X;

const sens = [
  ['Post-break window: since 1-Apr-2026 (earnings break and re-rating)', `Own median ${n1(OWNB.med)}x (every weekly close, ${OWNB.n} weeks) × the used peers' move over the same window (${pc1(subsets.usedBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x (mostly pre-break prices on post-break EPS)`, n0(tpAt(ALT.last12))],
  ['Pre-break window only (Apr-2021 to Mar-2025)', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x (includes the ~56x years on depressed EPS)`, n0(tpAt(ALT.preBreak))],
  ['Cable makers only (Polycab, KEI, Finolex Cables)', `${pc1(subsets.cables)} → ${ALT.cables}x`, n0(tpAt(ALT.cables))],
  ['Telecom/fibre peer only (Vindhya Telelinks)', `${pc1(subsets.telecom)} → ${ALT.telecom}x`, n0(tpAt(ALT.telecom))],
  ['Tejas Networks added despite its losses', `${pc1(subsets.withTejas)} → ${ALT.withTejas}x`, n0(tpAt(ALT.withTejas))],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Street multiples on our EPS', `Arihant's SOTP implies ~${n1(289 / ((7.4 + 10.1) / 2))}x its own Sep-28E EPS; Deven Choksey's ₹362 is ${n1(362 / epsSep.base)}x ours`, `${n0(tpAt(289 / ((7.4 + 10.1) / 2)))} / 362`],
  ['Warrant cash added (₹555 cr, not in the model\'s net debt)', 'Adds ~₹3.5 a share to an equity-value method; nothing to P/E', '–'],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021; ${n1(OWNB.med)}x since Apr-2026`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF (engine)', 'DCF, product-style working capital', 'Post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), DCFALT.owc40, tpAt(ALT.postBreak), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt; the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 moved by the same ${pc1(sector)}) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target: it agrees on direction, lower because net debt rises in the model. The DCF does not support the price at all: ₹${n0(mv('dcf').value)} a share at a ${n1(V.ke)}% cost of equity and 6% terminal growth. Two reasons. First, the engine holds working capital at FY26's 90.6% of revenue (EPC receivables, vendor advances, unbilled revenue), so every rupee of growth absorbs ~₹0.9 of cash and net debt rises to ₹{{F.treasury.2|num}} cr by FY29E. With working capital on new revenue at ~40% (the telecom-products segment's net assets less fixed assets), our own re-run gives ₹${n0(DCFALT.owc40)} (₹${n0(DCFALT.owc30)} at 30%). Second, we fade the margin to 18% by FY39 because fibre is cyclical. Even generous cash-flow assumptions leave the DCF far below the P/E target: the P/E method capitalises peak-cycle earnings at a multiple the stock earned when it was a different business.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n2(epsSep.bull)} at ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n2(epsSep.bear)} at ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (debt) at Mar-27 (after working-capital build)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ['Own re-run: working capital on new revenue at 40% / 30% of revenue', `₹${n0(DCFALT.owc40)} / ₹${n0(DCFALT.owc30)} a share`],
  ], source: 'GAM Research. The cost of equity (beta 1.2) is the discount rate; the engine has no WACC input.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed telecom-equipment, optical-fibre and cable peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HFCL' ? '**HFCL**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null && !EXCL.includes(p.symbol) ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. HFCL's P/E here is on Screener's trailing profit before minorities.` } },
];

module.exports = { blocks };
