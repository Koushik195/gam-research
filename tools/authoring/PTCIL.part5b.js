// PTC Industries report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF, peers.
const X = require('./PTCIL.ctx');
const { F, V, n0, n1, pc, pc1, price, mv, OWN, OWNB, OWN12, OWNPRE, sector, subsets, k, dr5, PEERS, DEF_EXCLUDED, SET, AERO, shortName, MULT, ALT, altTp, epsSep, tpAt, EVS, EVB, evMULT, medTp, ASOF_TXT, DCFALT, QIP } = X;
const ev = mv('ev'), dcf = mv('dcf');

const sens = [
  ['Post-break window: since 1-Apr-2024 (after the defence re-rating)', `Own median ${n1(OWNB.med)}x (every weekly close, ${OWNB.n} weeks) × the defence peers' move over the same window (${pc1(subsets.breakWin)}) → ${ALT.postBreak}x`, n0(altTp.postBreak)],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the peers' 12-month move (${pc1(subsets.last12)}) → ${ALT.last12}x`, n0(altTp.last12)],
  ['Pre-break window only (Apr-2021 to Mar-2024)', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x`, n0(altTp.preBreak)],
  ['Aerospace-component sub-set (Data Patterns, Azad, MTAR, MIDHANI)', `${pc1(subsets.aero)} (MTAR trough-distorted at +88%; Azad and Data Patterns short histories) → ${ALT.aero}x`, n0(altTp.aero)],
  ['Closest business peers (MIDHANI, Data Patterns, Azad)', `${pc1(subsets.closest)} → ${ALT.closest}x`, n0(altTp.closest)],
  ['HAL set plus its excluded names (Cochin Shipyard, BEML, Data Patterns)', `${pc1(subsets.withExcluded)} → ${ALT.withExcluded}x`, n0(altTp.withExcluded)],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(altTp.noMove)],
  ['Street multiple on our EPS', `ICICI Securities' 50x on our Sep-28E EPS of ₹${n1(epsSep.base)}`, n0(altTp.isec)],
  ['₹1,800 cr equity raise (approved 29-Jun-2026, not launched by 30-Sep-2026)', `+${n1(QIP.pctShares)}% shares at the as-of price; the cash repays debt (8.5% pre-tax): Sep-28E EPS ₹${n1(QIP.epsQip)} at ${MULT.base}x`, n0(QIP.tp)],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2021; ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); actual EPS, GAM estimates FY27-28E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(ev.value), Math.round(dcf.value), altTp.postBreak, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(dcf.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt; the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021, ${n1(EVB.med)}x since Apr-2024, moved by the same ${pc1(sector)}) gives ₹${n0(ev.value)}, ${pc(ev.vsTarget)} vs the target. The DCF gives only ₹${n0(dcf.value)} (${pc(dcf.vsTarget)}): at a ${n1(V.ke)}% cost of equity, with working capital absorbing ~112% of every new rupee of revenue and growth fading to 10% by year 15, the cash flows that a fifteen-year model can see do not come close to the price. With working capital at 75% or 50% of new revenue it rises to ₹${n0(DCFALT.owc75)} / ₹${n0(DCFALT.owc50)}. The honest reading: the market price, the street's targets and our target all assume the titanium platform compounds for much longer than any explicit forecast, and that is the bet you are making.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec house rule on regime breaks, own windows, peer sub-sets and an approved but not-yet-launched equity raise are shown, not added to the base.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n1(epsSep.bull)} at ${MULT.bull}x (75th percentile with the move, the post-2024 range).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n1(epsSep.bear)} at ${MULT.bear}x (25th percentile with the move, where it traded in FY22-23).`],
  ], source: 'GAM Research. Scenario interest is held at the base level (the engine takes interest as an input), which flatters the bull case slightly (more working capital) and the bear case not at all.' } },
  { callout: `**Why the range is so wide.** The bull and bear cases move both the earnings and the multiple, and both are extreme for this stock: forward P/E has run from ${n1(OWN.min)}x to ${n1(OWN.max)}x since 2021 and EPS could plausibly be ₹${n0(epsSep.bear)} or ₹${n0(epsSep.bull)} in Sep-28E. The base case sits near today's price; the outcome does not.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The cost of equity (beta 1.1) is the discount rate; debt is small against equity value.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed defence and aerospace peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => p.symbol === 'PTCIL' ? { ...p, evEbitda: p.evEbitda * (X.mcap + 124) / (p.mcapCr + 124), mcapCr: X.mcap } : p).map(p => [p.symbol === 'PTCIL' ? '**PTC Industries**' : shortName(p.symbol) + (DEF_EXCLUDED[p.symbol] ? ' (excluded)' : AERO.includes(p.symbol) && !SET.includes(p.symbol) ? ' (sensitivity)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Excluded and sensitivity names are shown for reference; only the HAL set's moves are in the sector median. PTC's market value is on the 1.499 cr shares outstanding at 30-Sep-2026 (no shares were issued between 31-Mar-2026 and the as-of date other than ESOPs).` } },
];

module.exports = { blocks };
