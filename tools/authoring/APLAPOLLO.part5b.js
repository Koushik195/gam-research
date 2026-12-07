// APL Apollo report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF detail, peers.
const X = require('./APLAPOLLO.ctx');
const { V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNW, OWN12, OWNX24, sector, evSector, subsets, k, dr5, ev5, P, PEERS, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, medTp, medPost, streetPe, ASOF_TXT } = X;

const sens = [
  ['Peer set without Welspun Corp (five names)', `${pc1(subsets.noWelcorp)} → ${ALT.noWelcorp}x (Welspun's re-rating rests on a record US order; kept in the base per WELCORP.ctx.js)`, n0(tpAt(ALT.noWelcorp))],
  ['Steel-tube peers only (Hi-Tech Pipes, Surya Roshni): the closest business', `${pc1(subsets.tubes)} → ${ALT.tubes}x`, n0(tpAt(ALT.tubes))],
  ['Line-pipe peers only (Man Industries, Welspun Corp)', `${pc1(subsets.linePipe)} → ${ALT.linePipe}x (US gas-pipeline cycle)`, n0(tpAt(ALT.linePipe))],
  ['Seamless and stainless peers only (Maharashtra Seamless, Ratnamani)', `${pc1(subsets.seamless)} → ${ALT.seamless}x`, n0(tpAt(ALT.seamless))],
  ['All seven peers incl. Jindal Saw', `${pc1(subsets.all7)} → ${ALT.all7}x`, n0(tpAt(ALT.all7))],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x (every weekly close) × the peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Every weekly close (not every fifth)', `Own median ${n1(OWNW.med)}x × ${k.toFixed(3)} → ${ALT.weekly}x`, n0(tpAt(ALT.weekly))],
  ['Leave out the FY24 spike (dates Apr-2023 to Mar-2024)', `Own median ${n1(OWNX24.med)}x × ${k.toFixed(3)} → ${ALT.exFY24}x`, n0(tpAt(ALT.exFY24))],
  ['Street multiple on our EPS', `Median target ₹${n0(medTp)} = ${n1(streetPe)}x our Sep-28E EPS; post-results median ₹${n0(medPost)}`, `${n0(medTp)} / ${n0(medPost)}`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021; the FY24 spike was stalled EPS`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); reported EPS; GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Tubes sub-set (sensitivity)', 'No sector move', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), tpAt(ALT.tubes), tpAt(ALT.noMove), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash: the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 moved by the peers' ${pc1(evSector)} EV/EBITDA move) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target. The DCF gives ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity, 6% terminal growth and a margin of 7.5%: on cash flows alone, even today's price needs faster growth or a lower discount rate than we use. The P/E target therefore rests on the market continuing to pay a premium multiple for APL Apollo's growth, as it has for five years, plus the peers' re-rating.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, own windows, peer sub-sets and street views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Volume growth +4pp a year and margin +0.4pp (~₹290/t); Sep-28E EPS ₹${n2(epsSep.bull)} at ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Volume ${X.F.volume.map(v => n0(v / 1000)).join(" / ")} kt; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Volume growth −7pp a year and margin −0.9pp (~₹640/t); Sep-28E EPS ₹${n2(epsSep.bear)} at ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash at Mar-27 (incl. FDs in other financial assets)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The cost of equity (beta 1.0) is the discount rate; APL Apollo is net cash, so no debt is blended in.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed steel-pipe and tube peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'APLAPOLLO' ? '**APL Apollo Tubes**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : 'n.a.', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Welspun Corp's trailing P/E includes its Q1FY27 EPIC gain.` } },
];

module.exports = { blocks };
