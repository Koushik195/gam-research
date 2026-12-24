// Ratnamani report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF detail, peers.
const X = require('./RATNAMANI.ctx');
const { V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNB, OWNPRE, OWN12, sector, evSector, subsets, k, dr5, ev5, PEERS, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, EVB, evMULT, evValueAdj, dcfAdj, ownersShare, medTp, streetPe, ASOF_TXT } = X;

const sens = [
  ['Post-break window: since 1-Apr-2023', `Own median ${n1(OWNB.med)}x (every weekly close, ${OWNB.n} weeks) × the used peers' move over the same window (${pc1(subsets.usedBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Pre-break window only (Apr-2021 to Mar-2023)', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x`, n0(tpAt(ALT.preBreak))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Set without the line-pipe re-raters (Welspun Corp, Man Industries)', `${pc1(subsets.exLine)} → ${ALT.exLine}x`, n0(tpAt(ALT.exLine))],
  ['Steel-tube peers only (APL Apollo, Hi-Tech, Surya Roshni)', `${pc1(subsets.tubes)} → ${ALT.tubes}x`, n0(tpAt(ALT.tubes))],
  ['Seamless peer only (Maharashtra Seamless)', `${pc1(subsets.seamless)} → ${ALT.seamless}x`, n0(tpAt(ALT.seamless))],
  ['Line-pipe peers only (Welspun Corp, Man Industries)', `${pc1(subsets.linePipe)} → ${ALT.linePipe}x`, n0(tpAt(ALT.linePipe))],
  ['All seven peers incl. Jindal Saw', `${pc1(subsets.all7)} → ${ALT.all7}x`, n0(tpAt(ALT.all7))],
  ['Street multiple on our EPS', `Median target ₹${n0(medTp)} = ${n1(streetPe)}x our Sep-28E EPS`, n0(medTp)],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: ~20x in FY22-23, 30-55x since; median ${n1(OWN.med)}x`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling, every fifth point); EPS to owners; GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA (after minorities)', 'DCF (after minorities)', 'No sector move', 'Post-break window', 'Street median', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(evValueAdj), Math.round(dcfAdj), tpAt(ALT.noMove), tpAt(ALT.postBreak), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA (engine, 100% of subsidiaries)', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['EV/EBITDA after minorities', 'Cross-check', 'Less 49% of RFSS and 25% of RTL EBITDA at the same multiple', `${evMULT.base}x`, n0(evValueAdj), pc((evValueAdj / mv('pe').value - 1) * 100), '–', '–'],
    ['DCF (engine)', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    ['DCF after minorities (approximate)', 'Cross-check', `Scaled by owners' share of Sep-28E EBITDA (${n1(ownersShare * 100)}%)`, '–', n0(dcfAdj), pc((dcfAdj / mv('pe').value - 1) * 100), '–', '–'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research. The engine\'s EV/EBITDA and DCF values include 100% of the subsidiaries\' cash flows; the rows "after minorities" are computed in RATNAMANI.ctx2.js.' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash: the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021 moved by the peers' ${pc1(evSector)} EV/EBITDA move) gives ₹${n0(mv('ev').value)}, or ₹${n0(evValueAdj)} after taking out the partners' share of RFSS and RTL: close to the P/E target. The DCF is far lower (₹${n0(mv('dcf').value)}; ~₹${n0(dcfAdj)} after minorities) at a ${n1(V.ke)}% cost of equity and 5.5% terminal growth, because working capital (~36% of revenue in the engine, a ~210-day cash cycle) absorbs much of the cash that growth produces. Ratnamani has traded far above any such DCF for years; the market prices it as a quality franchise, not on cash yield. That gap is a risk if the franchise premium fades.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec rule on regime breaks, own windows, peer sub-sets and street views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +5pp a year and margin +1pp; Sep-28E EPS ₹${n2(epsSep.bull)} at ${MULT.bull}x.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −7pp a year and margin −2pp; Sep-28E EPS ₹${n2(epsSep.bear)} at ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash and investments at Mar-27', '{{dcf.netCash|num}}'], ['Equity value (incl. minorities\' share)', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The cost of equity (beta 1.0) is the discount rate; Ratnamani is net cash, so no debt is blended in.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed steel-pipe and tube peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RATNAMANI' ? '**Ratnamani Metals**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : 'n.a.', p.roe != null && Math.abs(p.roe) < 100 ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close.` } },
];

module.exports = { blocks };
