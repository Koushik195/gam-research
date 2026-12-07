// HAL report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF detail, peers.
const X = require('./HAL.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNB, OWN12, OWNPRE, sector, subsets, k, dr5, P, PEERS, EXCL, SET, shortName, MULT, ALT, epsSep, tpAt, EVS, EVB, evMULT, medTp, ASOF_TXT, A, b } = X;
const ev = mv('ev'), dcf = mv('dcf');

const sens = [
  ['Post-break window: since 1-Apr-2024 (after the 2023-24 re-rating)', `Own median ${n1(OWNB.med)}x (every weekly close, ${OWNB.n} weeks) × the peers' move over the same window (${pc1(subsets.setBreak)}) → ${ALT.postBreak}x`, n0(tpAt(ALT.postBreak))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the peers' 12-month move (${pc1(subsets.set12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Pre-break window only (Apr-2021 to Nov-2023)', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x (the market before defence re-rated)`, n0(tpAt(ALT.preBreak))],
  ['Without the shipyards (BEL, BDL, Solar, Midhani)', `${pc1(subsets.noShipyards)} → ${ALT.noShipyards}x`, n0(tpAt(ALT.noShipyards))],
  ['SOLARINDS\'s set (BEL, BDL, Solar; Premier Explosives not a defence peer)', `${pc1(subsets.solarSet)} → ${ALT.solarSet}x`, n0(tpAt(ALT.solarSet))],
  ['All ten names incl. Cochin Shipyard, BEML, Data Patterns (no self)', `${pc1(subsets.allTen)} → ${ALT.allTen}x`, n0(tpAt(ALT.allTen))],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Street multiples on our EPS', `30x / 35x / 36x on our Sep-28E EPS of ₹${n1(epsSep.base)}`, `${n0(tpAt(30))} / ${n0(tpAt(35))} / ${n0(tpAt(36))}`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2021; ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); actual EPS, GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(ev.value), Math.round(dcf.value), tpAt(ALT.postBreak), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr plus net cash', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(dcf.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA plus net cash; the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021, ${n1(EVB.med)}x since Apr-2024, moved by the same ${pc1(sector)}) gives ₹${n0(ev.value)}, ${pc(ev.vsTarget)} vs the target: higher, because it gives full credit to the cash that P/E captures only through interest income. The DCF gives ₹${n0(dcf.value)} (${pc(dcf.vsTarget)}) at an ${n1(V.ke)}% cost of equity and 6% terminal growth, with net cash of ₹{{dcf.netCash|num}} cr at Mar-27 added. Both cross-checks sit between our target and the street's: the business is worth roughly today's price on cash flows, but not the 30-36x the brokers pay, unless deliveries run well ahead of our forecasts.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec house rule on regime breaks, own windows, peer sub-sets, growth and returns views are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n1(epsSep.bull)} at ${MULT.bull}x (75th percentile with the move, about the post-2024 range).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n1(epsSep.bear)} at ${MULT.bear}x (25th percentile with the move: the pre-2023 multiple).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The cost of equity (beta 0.9) is the discount rate; HAL has no debt.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed defence and aerospace peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'HAL' ? '**Hindustan Aeronautics**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close (BDL, GRSE and Data Patterns standalone). Excluded names are shown for reference; their moves are not in the sector median.` } },
];

module.exports = { blocks };
