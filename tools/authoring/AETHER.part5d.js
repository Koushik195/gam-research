// Aether Industries report, part 5d: valuation (second half: target build, cross-checks, sensitivities, scenarios, DCF, peers).
const X = require('./AETHER.val');
const { D, F, V, SC, n0, n1, pc, pc1, ASOF_TXT, price, mv, MULT, epsU, sep, epsSep28, HB, k, EVH, EVM, kev, sectorEv, SENS, SHARES, rating, PEERS, MW, MWEV, shortName, fwdNow, trailPe, P, implPeAtPrice, dcfGrid, DCF_G, DCF_W, dcfMaxEng, dcfMaxCo } = X;
const vs = v => pc(v / V.tp * 100 - 100);
const ebitdaSep = sep(F.ebitda), treasSep = sep(F.treasury);

const blocks = [
  { exhibit: { type: 'table', title: 'From multiple to target', head: ['', 'Base', 'Note'], wide: [2], rows: [
    ['Sep-28E EPS (₹)', n1(epsSep28), `Half FY28E (₹${n1(epsU[1])}) + half FY29E (₹${n1(epsU[2])})`],
    ['× target multiple', `${MULT.base}x`, `Own median ${n1(HB.med)}x × ${k.toFixed(3)}`],
    ['= Value per share (₹)', n0(mv('pe').value), ''],
    { hl: true, cells: ['**12-month target (rounded)**', '**{{dcf.tp|inr}}**', `vs CMP ₹${n0(price)}: {{dcf.upside|chg}} → ${rating}`] },
  ], source: 'GAM Research (checked in AETHER.val.js)' } },
  { pair: [
    { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Share price today'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    { type: 'line', title: `Forward EV/EBITDA since Oct-2022: median ${n1(EVH.med)}x`, unit: 'EV ÷ next full-year EBITDA (x)', x: X.sEv.map(x => x[0]), series: [{ name: 'Forward EV/EBITDA', values: X.sEv.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, min: 0, max: 90, lines: [{ v: EVM.base, text: `Cross-check: ${EVM.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; shares and net cash from filings (Mar-23 figure used before May-2023); EBITDA before fire items; GAM estimates FY27-28E' },
  ] },
  { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
    ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep28)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
    ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr less net debt ₹${n0(-treasSep)} cr`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
    ['DCF', 'Cross-check', 'FCFF, 12.5%, g 5.5%, 15 years', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
    { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
  ], source: 'GAM Research' } },
  { callout: `**What the cross-checks tell us.** EV/EBITDA: Aether's forward EV/EBITDA since Oct-2022 has a median of ${n1(EVH.med)}x; times the peers' EV/EBITDA move over the same window (${pc1(sectorEv)}) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)}, ${Math.abs(Math.round(mv('ev').vsTarget))}% ${mv('ev').vsTarget < 0 ? 'below' : 'above'} the target: the two market methods agree. The DCF (₹${n0(mv('dcf').value)}) is far lower because of working capital: the engine holds it at ~${Math.round(F.owcPct)}% of sales (Screener's Mar-26 balance sheet), so every ₹100 of extra revenue needs ~₹${Math.round(F.owcPct)} of inventory and receivables. At that ratio no growth rate gets the DCF near the price (the best is ~₹${n0(dcfMaxEng[1])} at ${dcfMaxEng[0]}% growth); even at the company's own ~179-day measure (~49% of sales) the best is ~₹${n0(dcfMaxCo[1])}. Only if working capital falls sharply and revenue compounds at 25%+ for 15 years does a DCF support today's price (grid below). The price is a bet on both.` },
  { exhibit: { type: 'table', title: 'DCF value per share (₹) for flat revenue growth FY28-42E (across) and working capital as % of sales (down)', head: ['Working capital % of sales', ...DCF_G.map(g => `${g}% growth`)], rows: DCF_W.map((w, i) => [`${w}%${w === DCF_W[3] ? ' (engine, Mar-26 Screener)' : w === DCF_W[2] ? ' (company ~179 days)' : ''}`, ...dcfGrid[i].map(n0)]), source: 'GAM Research (AETHER.val.js: engine DCF mechanics with flat growth; margin fades to 28%, capex to 6% of sales)' } },
  { exhibit: { type: 'table', title: 'Sensitivity: other ways to value it (not used in the base)', head: ['Alternative', 'Multiple', 'Basis', 'Value (₹)', 'vs base', 'vs CMP'], wide: [0], rows: [
    ...SENS.slice(1).map(r => [r.name, `${r.mult}x`, r.why, n0(r.tp), vs(r.tp), pc(r.up)]),
    ['The share price, for reference', `${n1(implPeAtPrice)}x`, `Sep-28E EPS ₹${n1(epsSep28)}`, n0(price), vs(price), '–'],
  ], source: 'GAM Research' } },
  { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
    ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (75th percentile × sector move) on Sep-28E EPS of ₹${n1(sep(SC.bull.eps))}.`],
    { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
    ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile × sector move) on ₹${n1(sep(SC.bear.eps))}.`],
  ], source: 'GAM Research' } },
  { h: 'The DCF cross-check in detail' },
  { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
    ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
    ['Less: net debt at Mar-27 (engine)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
    { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
  ], source: 'GAM Research. 12.5% = cost of equity (beta 1.0) ≈ WACC (debt ~2% of EV). Growth fades from FY29E to 7% by FY42E, margin to 28%, capex to 6% of sales; working capital at ~77% of sales.' } },
  { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
  { exhibit: { type: 'table', title: `Listed peers (context; trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.filter(p => [...D.peers.context, 'AETHER'].includes(p.symbol)).sort((a, c) => c.mcapCr - a.mcapCr).map(p => [p.symbol === 'AETHER' ? '**Aether**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.evEbitda), p.roe + '%']), source: `Screener.in, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js). The sector move uses the seven-name set; the others are context.` } },
  { callout: `**Where Aether sits:** at ${n1(trailPe)}x trailing EPS (Screener: ${n1(P.AETHER.pe)}x) and ${n1(fwdNow)}x our FY28E, Aether is the most expensive name in the table, with one of the lowest ROEs (${P.AETHER.roe}%). Its P/E is ${pc1(MW.AETHER.mv)} vs its own median since Oct-2022 (EV/EBITDA ${pc1(MWEV.AETHER.mv)}); the peers are ${pc1(X.sector)} below theirs. That gap is the downside in our target.` },
];

module.exports = { blocks };
