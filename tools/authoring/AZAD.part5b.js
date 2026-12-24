// Azad Engineering report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF, peers.
const X = require('./AZAD.ctx');
const { F, V, n0, n1, pc, pc1, price, mv, OWN, OWNL, OWN12, sector, subsets, k, drW, PEERS, SET, DEF_SET, AERO, shortName, MULT, ALT, altTp, epsSep, EVS, evMULT, evK, medTp, ASOF_TXT, DCFALT, isec, idirect, choice } = X;
const ev = mv('ev'), dcf = mv('dcf');

const sens = [
  ['Defence peer set (HAL set) instead of capital goods', `Same-window move ${pc1(subsets.defence)} → ${ALT.defence}x (Choice files Azad under Defence & Aerospace)`, n0(altTp.defence)],
  ['Aerospace-component sub-set (Data Patterns, PTC, MTAR, MIDHANI)', `${pc1(subsets.aero)} (MTAR +34%, PTC −31%: wide spread) → ${ALT.aero}x`, n0(altTp.aero)],
  ['Turbine/energy equipment only (Thermax, Triveni Turbine, Cummins)', `${pc1(subsets.turbines)} → ${ALT.turbines}x`, n0(altTp.turbines)],
  ['Capital-goods set without Kalpataru (an EPC contractor, −42%)', `${pc1(subsets.noKpil)} → ${ALT.noKpil}x`, n0(altTp.noKpil)],
  ['Five-year sector move instead of same-window', `Capital-goods set vs five-year medians ${pc1(subsets.five)} → ${ALT.five}x`, n0(altTp.five)],
  ['Since-listing window (IPO months included)', `Own median ${n1(OWNL.med)}x × the peers' since-listing move (${pc1(subsets.listed)}) → ${ALT.listed}x`, n0(altTp.listed)],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the peers' 12-month move (${pc1(subsets.l12)}) → ${ALT.last12}x`, n0(altTp.last12)],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(altTp.noMove)],
  ['Street multiples on our EPS', `ICICI Securities 55x our FY29E (₹${n1(F.eps[2])}); ICICI Direct 85x / Choice 50x our FY28E (₹${n1(F.eps[1])})`, `${n0(altTp.isec)} / ${n0(altTp.idirect)} / ${n0(altTp.choice)}`],
  ['Our multiple on the street\'s EPS', `${MULT.base}x on ICICI Direct's FY28E (₹${n1(idirect.eps.FY28E)}) / Choice's FY28E (₹${n1(choice.eps.FY28E)}) as a proxy for Sep-28E`, `${n0(X.tpAt(MULT.base, idirect.eps.FY28E))} / ${n0(X.tpAt(MULT.base, choice.eps.FY28E))}`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: ${n1(OWN.med)}x median since Apr-2024, a narrow band`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly closes plus the 30-Sep-2026 close; actual EPS, GAM estimates FY27-28E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF (engine)', 'DCF (WC 50% of new sales)', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(ev.value), Math.max(0, Math.round(dcf.value)), DCFALT.owc50, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(ev.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-42E, Ke {{dcf.ke|n1}}%, g 6%', '–', '{{dcf.blend.methods.2.value|num}}', '–', '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt: the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2024, moved by the capital-goods set's same-window EV/EBITDA move of ${pc1((evK - 1) * 100)}) gives ₹${n0(ev.value)}, ${pc(ev.vsTarget)} vs the target; it charges the net debt the engine builds up. The engine's DCF is about nil (₹${n0(dcf.value)}): it holds working capital at FY26's ~130% of revenue on every new rupee of sales (the balance-sheet line includes capital advances and GST credit), so free cash flow stays negative for over a decade. That is too harsh: with working capital at 80% or 50% of new revenue (management targets 160-180 days, ~45-50%) the DCF gives ₹${n0(DCFALT.owc80)} / ₹${n0(DCFALT.owc50)}. Either way, the cash flows a fifteen-year model can see are far below the price: the market is paying for growth well beyond FY29 and for the options.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c, other peer sets, windows and the street\'s multiples are shown, not added to the base.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n1(epsSep.bull)} at ${MULT.bull}x (75th percentile with the move).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n1(epsSep.bear)} at ${MULT.bear}x (25th percentile with the move).`],
  ], source: 'GAM Research. Scenario interest and depreciation are held at the base level (inputs in the engine), which is why bear EPS falls so far: the costs of the new plants stay while the revenue does not come.' } },
  { callout: `**Even the bull case is barely above the price.** Bull assumes growth in the high 30s and a 38% margin, roughly the street's numbers, and gives {{scen.bull.tp|inr}}. To justify ${pc((medTp / price - 1) * 100)} upside to the street median you need both the street's EPS and a multiple at the top of Azad's own range.` },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary (engine)', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Add: net cash at Mar-27 (negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] },
    ['Own-file DCF with working capital at 80% / 50% of new revenue', `₹${n0(DCFALT.owc80)} / ₹${n0(DCFALT.owc50)}`],
  ], source: 'GAM Research. The cost of equity (beta 1.05) is the discount rate; debt is small against equity value. Engine limit: working capital is a fixed % of revenue (FY26 balance sheet).' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed peers: capital goods (base), defence and aerospace components (sensitivity)', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AZAD' ? '**Azad Engineering**' : shortName(p.symbol) + (SET.includes(p.symbol) ? '' : DEF_SET.includes(p.symbol) ? ' (defence)' : ' (aero sub-set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : '–', drW[p.symbol] != null ? pc(drW[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close. Only the six capital-goods names are in the base sector move (${pc1(sector)}); the others are sensitivity rows.` } },
];

module.exports = { blocks };
