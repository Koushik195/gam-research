// Jubilant Ingrevia report, part 5b: valuation blocks after the derivation: cross-checks, sensitivities, scenarios, DCF, peers.
const X = require('./JUBLINGREA.ctx');
const { F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWNP, OWN12, OWNALL, sector, sectorEv, subsets, k, dr5, ev5, P, PEERS, EXCL, shortName,
  MULT, ALT, epsSep, tpAt, EVS, evMULT, SOTP, DCFALT, medTp, ASOF_TXT } = X;

const sens = [
  ['Pinnacle-era window (since 1-Apr-2024)', `Own median ${n1(OWNP.med)}x (every weekly close, ${OWNP.n} weeks) × the used peers' move over the same window (${pc1(subsets.usedPin)}) → ${ALT.pinnacle}x`, n0(tpAt(ALT.pinnacle))],
  ['Last 12 months (since 1-Oct-2025)', `Own median ${n1(OWN12.med)}x × the used peers' 12-month move (${pc1(subsets.used12)}) → ${ALT.last12}x`, n0(tpAt(ALT.last12))],
  ['Trough year left in', `Own median ${n1(OWNALL.med)}x × ${k.toFixed(3)} → ${ALT.withTrough}x`, n0(tpAt(ALT.withTrough))],
  ['Atul added back (marginal trough)', `${pc1(subsets.withAtul)} → ${ALT.withAtul}x`, n0(tpAt(ALT.withAtul))],
  ['All nine candidates (incl. trough-distorted Aarti, Fluorochem, Atul)', `${pc1(subsets.allNine)} → ${ALT.allNine}x`, n0(tpAt(ALT.allNine))],
  ['CDMO/agro sub-set (PI Industries, Navin Fluorine, SRF)', `${pc1(subsets.cdmoAgro)} → ${ALT.cdmoAgro}x`, n0(tpAt(ALT.cdmoAgro))],
  ['No sector move', `Own median ${n1(OWN.med)}x → ${ALT.noMove}x`, n0(tpAt(ALT.noMove))],
  ['Street P/E on our EPS', `PL 27x and Anand Rathi 30.5x on our Sep-28E EPS of ₹${n2(epsSep.base)}`, `${n0(tpAt(27))} / ${n0(tpAt(30.5))}`],
  ['Brokers\' SOTP multiples on our Sep-28E segment EBITDA', `PL (16x / 9x / 5x, 6x on unallocated) and Anand Rathi (18x / 12x / 8x), less Sep-28E net debt of ₹${n0(SOTP.ndSep)} cr`, `${n0(SOTP.pl)} / ${n0(SOTP.ar)}`],
];

const blocks = [
  { pair: [
    { type: 'line', title: `Forward P/E: median ${n1(OWN.med)}x since Apr-2021 (FY24 trough out); ${n1(X.fwdNow)}x FY28E today`, unit: 'Price ÷ next full-year EPS (x)', x: X.fwd.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.fwd.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (house sampling, Apr-2022 to Mar-2023 left out as the FY24 trough); GAM estimates FY27-29E' },
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF (engine)', 'DCF at an 11.5% WACC', 'PL SOTP multiples', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), DCFALT.wacc115, SOTP.pl, medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n2(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', 'Sep-28E EBITDA ₹{{dcf.blend.methods.1.metric|num}} cr less net debt', `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF FY28-39E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA (${evMULT.base}x Sep-28E EBITDA less net debt: the stock's ${n1(EVS.med)}x median one-year-forward EV/EBITDA since Apr-2021, FY24 trough out, moved by the peers' ${pc1(sectorEv)} EV/EBITDA move) gives ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target. The DCF gives only ₹${n0(mv('dcf').value)} at a ${n1(V.ke)}% cost of equity (₹${n0(DCFALT.wacc115)} at an 11.5% WACC, ₹${n0(DCFALT.wacc105)} at 10.5%): with ₹450-500 cr of capex a year, free cash flow stays thin until FY29E, so today's price needs either a lower discount rate or margins well above our ~16% long-run level. The brokers' own segment multiples on our EBITDA give ₹${n0(SOTP.pl)} (PL) and ₹${n0(SOTP.ar)} (Anand Rathi): their targets rest as much on the multiples as on the earnings.` },
  { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: sens, source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec house decision, own windows, peer sub-sets and street multiples are shown, not added to the base multiple.' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Sep-28E EPS ₹${n2(epsSep.bull)} at ${MULT.bull}x (the own median, no sector de-rating).`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n2(epsSep.base)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Sep-28E EPS ₹${n2(epsSep.bear)} at ${MULT.bear}x (25th percentile, with the sector move).`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-39E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Net cash (debt) at Mar-27', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
    { hl: true, cells: ['**12-month DCF value (rolled forward 6 months at Ke)**', '**₹{{dcf.blend.methods.2.value|num}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ['Own re-run at a WACC of 11.5% / 10.5%', `₹${n0(DCFALT.wacc115)} / ₹${n0(DCFALT.wacc105)} a share`],
  ], source: 'GAM Research. The cost of equity (beta 1.0) is the discount rate; the engine has no WACC input.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of equity down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Ke / g', source: 'GAM Research (engine, values rounded to ₹10)' } },
  { exhibit: { type: 'table', title: 'Listed specialty-chemicals peers at the 30-Sep-2026 close', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'EV/EBITDA vs median', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JUBLINGREA' ? '**Jubilant Ingrevia**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin != null ? p.ebitdaMargin + '%' : '–', p.pe != null && p.pe > 0 ? n1(p.pe) : 'loss', dr5[p.symbol] != null ? pc(dr5[p.symbol]) : 'n.a.', p.evEbitda != null ? n1(p.evEbitda) : '–', ev5[p.symbol] != null ? pc(ev5[p.symbol]) : 'n.a.', p.roe != null ? p.roe + '%' : '–']), source: `Screener.in; trailing multiples scaled to the ${ASOF_TXT} close; medians from 30-Sep-2021. Sector move (six used peers): P/E ${pc1(sector)}, EV/EBITDA ${pc1(sectorEv)}.` } },
];

module.exports = { blocks };
