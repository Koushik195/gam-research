// MTAR Technologies report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF, peers.
const X = require('./MTARTECH.ctx');
const { F, V, n0, n1, pc, pc1, price, mv, OWN, OWNB, OWN12, OWNPRE, EXDIP, sector, subsets, k, dr5, PEERS, DEF_EXCLUDED, SET, AERO, CG, shortName, MULT, ALT, altTp, epsSep, EVS, EVB, evMULT, medTp, ASOF_TXT, DCFALT } = X;
const ev = mv('ev'), dcf = mv('dcf');
const tag = s => (s === 'MTARTECH' ? '**MTAR Technologies**' : shortName(s) + (DEF_EXCLUDED[s] ? ' (excluded)' : SET.includes(s) ? '' : CG.includes(s) ? ' (capital goods, sensitivity)' : ' (aerospace sub-set, sensitivity)'));

const sens = [
  ['Post-2024 window: since 1-Apr-2024', `Own median ${n1(OWNB.med)}x (every weekly close, ${OWNB.n} weeks) × the defence peers' move over the same window (${pc1(subsets.breakWin)}) → ${ALT.postBreak}x`, n0(altTp.postBreak)],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the peers' 12-month move (${pc1(subsets.last12)}) → ${ALT.last12}x`, n0(altTp.last12)],
  ['Leave out FY24-FY25 forward years (EPS 51-54% of FY23, just above the trough line)', `Own median ${n1(EXDIP.med)}x × ${k.toFixed(3)} → ${ALT.exDip}x`, n0(altTp.exDip)],
  ['Before Apr-2024 only', `Own median ${n1(OWNPRE.med)}x × ${k.toFixed(3)} → ${ALT.preBreak}x (inflated by the FY24 earnings dip)`, n0(altTp.preBreak)],
  ['Capital-goods set instead of defence (BHEL.ctx.js: CG Power, Thermax, L&T, Cummins, Kalpataru, Triveni Turbine)', `${pc1(subsets.capGoods)} → ${ALT.capGoods}x`, n0(altTp.capGoods)],
  ['Aerospace-component sub-set (Data Patterns, Azad, PTC Industries, MIDHANI)', `${pc1(subsets.aero)} → ${ALT.aero}x`, n0(altTp.aero)],
  ['HAL set plus its excluded names (Cochin Shipyard, BEML, Data Patterns)', `${pc1(subsets.withExcluded)} → ${ALT.withExcluded}x`, n0(altTp.withExcluded)],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(altTp.noMove)],
  ['Street multiples on our EPS', `Motilal Oswal's 50x / Arihant's 45x on our Sep-28E EPS of ₹${n1(epsSep.base)}`, `${n0(altTp.mosl)} / ${n0(altTp.arihant)}`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2021; ${n1(OWNB.med)}x since Apr-2024`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling); actual EPS, GAM estimates FY27-28E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF (engine)', 'DCF (100-day WC)', 'Post-2024 window', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(ev.value), Math.round(dcf.value), DCFALT.owc100d, altTp.postBreak, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', pc(dcf.vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt: the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021, ${n1(EVB.med)}x since Apr-2024, moved by the same ${pc1(sector)}) gives ₹${n0(ev.value)}, ${pc(ev.vsTarget)} vs the target; it is lower partly because the engine's net debt is too high (working capital held at FY26's ~47% of revenue). The DCF gives only ₹${n0(dcf.value)} (${pc(dcf.vsTarget)}) in the engine; with working capital at the 100 days management targets for FY27 (~27% of revenue) it is ₹${n0(DCFALT.owc100d)}, and at Q1's 59 days (~16%) ₹${n0(DCFALT.owc59d)}. Even on the kindest working-capital view, the cash flows a fifteen-year model can see are worth less than the price at a ${n1(V.ke)}% cost of equity: the market, the brokers and our P/E target all assume growth lasts well beyond FY29.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec house rule, own windows and peer sub-sets are shown, not added to the base.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n1(epsSep.bull)} at ${MULT.bull}x (75th percentile with the move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n1(epsSep.bear)} at ${MULT.bear}x (25th percentile with the move).`],
  ], source: 'GAM Research. Scenario interest is held at the base level (the engine takes interest as an input).' } },
  { callout: `**Why the range is so wide.** The bull and bear cases move both earnings and the multiple, and MTAR has shown both extremes: forward P/E from ${n1(OWN.min)}x to ${n1(OWN.max)}x since 2021, and EPS that halved in two years and then nearly doubled in one. The bull case needs Bloom's expansion to run without a pause; the bear case is simply FY24 again.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. The cost of equity (beta 1.1) is the discount rate; debt is small against equity value. Working capital at FY26\'s ~47% of revenue (engine).' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed defence, aerospace and capital-goods peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Only the HAL set's moves are in the sector median; the others are shown for reference. MTAR's trailing P/E here is Screener's series scaled to the close (176x); the text uses the sum of the last four reported quarters' EPS, ₹${n1(X.trailEps)} (${n1(X.trailPe)}x).` } },
];

module.exports = { blocks };
