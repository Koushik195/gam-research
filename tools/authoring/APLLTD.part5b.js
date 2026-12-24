// Alembic Pharmaceuticals report, part 5b: valuation. P/E primary (both brokers that disclose a method use it) on Sep-28E EPS;
// the multiple = Alembic's own one-year-forward P/E median since Apr-2021 (house forwardMedian, reported EPS, trough FY23 out)
// x the pharma factor for names outside the nine-peer set (+8.2%, PLAYBOOK §7c); EV/EBITDA (+7.5% analogue) and DCF cross-checks.
const X = require('./APLLTD.ctx');
const { D, V, AS, n0, n1, pc, pc1, ASOF_TXT, price, mv, MULT, EPSC, SENS, val, epsSep, epsU, HB, HX, HW, FWDFY, sBase, epsRep, epsAdj, troughRows, troughYrs, pre26, FM,
  PEERS, P, MED5, MED5EV, derate, derateEv, PEER_SET, EXCL, CONTEXT, sectorCalc, sectorEvCalc, SECTOR, SECTOR_EV, k, GENERIC, sectorGeneric, shortName, HEV, EVM, ebitdaT27, treasT27,
  peFy27, peFy28, peTtm, SHARES, epsCagr, ebitdaCagr, salesCagr, atOurs, jun28, CONS, fxAvg } = X;
const r10 = v => n0(Math.round(v / 10) * 10);
const vs = v => pc(v / V.tp * 100 - 100);
const sortDesc = (arr, by) => [...arr].sort((a, c) => by[c] - by[a]);
const consSep = (CONS.FY28E + CONS.FY28E * epsU[2] / epsU[1]) / 2;
const fxEps = fxAvg * (1 - (AS.taxRate[1] + AS.taxRate[2]) / 200) / SHARES; // FY25-26 average FX gain, after tax, per share
const T = troughRows[0], Y = [2022, 2023, 2024, 2025, 2026];

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the house rule is well above the street, and we say what we would underwrite`,
  blocks: [
    { h: 'How the street values Alembic' },
    { p: `Both notes standing on ${ASOF_TXT} that disclose a method value Alembic on **P/E**: BOBCAPS 21x Jun-28E EPS and Motilal Oswal 17x 12-month-forward EPS (both 4-Aug-2026); Deven Choksey's method is behind a login. We follow them: **P/E on Sep-28E EPS (half FY28E, half FY29E)**. Profit is the attributable "profit for EPS" (minority interest is ~₹4 cr). EV/EBITDA and a DCF are cross-checks only.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `The house rule (PLAYBOOK §4, §7c): Alembic's own one-year-forward P/E (price ÷ next full fiscal year's EPS) from Apr-2021 to ${ASOF_TXT}, every fifth weekly close (${HB.n} points; house forwardMedian), leaving out trough years: **FY23 is out** (EPS ₹${n1(T.eps)}, ${Math.round(T.eps / T.peak * 100)}% of the prior three-year peak of ₹${n1(T.peak)}, below the 50% line; FY24's ₹${n1(troughRows[1].eps)} is ${Math.round(troughRows[1].eps / troughRows[1].peak * 100)}% and stays in). Then multiplied by the pharma sector factor for names outside the nine-peer set (the median move of the nine peers' trailing P/E at the ${ASOF_TXT} close against their five-year medians: +${SECTOR}%, PLAYBOOK §7c; our reproduction ${pc1(sectorCalc)}), and rounded to the nearest half-turn. No own-move, growth or returns adjustment enters the base. **The caveat:** the history includes FY24-25 windows when the market paid ~26-30x for a recovery from depressed EPS; Alembic itself trades ${n1(Math.abs(derate.APLLTD))}% below its own five-year median today, against a sector ${SECTOR}% above.` },
    { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Forward P/E since Apr-2021 on reported EPS: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). By forward year: ${FWDFY.map(f => `${f.fy} ${n1(f.med)}x`).join(', ')}. Trough years excluded: ${troughYrs.join(', ') || 'none'} (with it: ${n1(FM.medianAll)}x). Every weekly close: ${n1(HW.med)}x; EPS ex one-offs: ${n1(HX.med)}x; windows on actual EPS only (to Mar-2025): ${n1(pre26.med)}x`, `Starting point: ${n1(HB.med)}x`],
      ['2. Sector move', `Nine pharma peers' trailing P/E at the ${ASOF_TXT} close vs each one's five-year median (table below): median **+${SECTOR}%** (our reproduction ${pc1(sectorCalc)})`, `${n1(HB.med)}x × ${k} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['3. Growth', `EPS ${Math.round(epsCagr)}% a year FY26-29E on our numbers (from FY26 EPS ex one-offs, ₹${n1(epsAdj[2026])}); revenue ~${Math.round(salesCagr)}%, EBITDA ~${Math.round(ebitdaCagr)}%`, 'No premium or discount (sensitivity below)'],
      ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Ipca ${n1(P.IPCALAB.pe)}x, Alkem ${n1(P.ALKEM.pe)}x, Aurobindo ${n1(P.AUROPHARMA.pe)}x, Zydus ${n1(P.ZYDUSLIFE.pe)}x, Lupin ${n1(P.LUPIN.pe)}x, Glenmark ${n1(P.GLENMARK.pe)}x; Alembic ${n1(P.APLLTD.pe)}x (${pc1(derate.APLLTD)} vs its own five-year median)`, `${MULT.base}x Sep-28E ≈ ${n1(MULT.base * epsSep / epsU[0])}x FY27E: above Alembic's own trailing ${n1(peTtm)}x today`],
      ['5. Returns', 'ROCE ~13% and ROE ~12% in FY26, net debt ~1x EBITDA, vs a 12.5% cost of equity', 'Argues against a premium; nothing added'],
      ['6. Street basis', 'BOBCAPS 21x Jun-28E (its "historic mean"), Motilal Oswal 17x 12-month forward', `Our multiple is above both; our EPS is lower`],
    ], source: `Screener.in prices and EPS to ${ASOF_TXT}; GAM estimates (FY27-28E EPS in the forward history); peers' Screener files (asof-peers.js)` } },
    { exhibit: { type: 'table', title: `Pharma sector factor: trailing P/E at the ${ASOF_TXT} close vs five-year median (and the EV/EBITDA analogue)`, head: ['Company', 'P/E (x)', '5-yr median (x)', 'vs median', 'EV/EBITDA (x)', '5-yr median (x)', 'vs median'], rows: [
      ...sortDesc(PEER_SET, derate).map(s => [shortName(s), n1(P[s].pe), n1(MED5[s]), pc1(derate[s]), n1(P[s].evEbitda), n1(MED5EV[s]), pc1(derateEv[s])]),
      { hl: true, cells: ['**Median of the nine (set: P/E +8.2%, EV/EBITDA +7.5%)**', '', '', `**${pc1(sectorCalc)}**`, '', '', `**${pc1(sectorEvCalc)}**`] },
      ['Alembic (outside the set; not in its own factor)', n1(P.APLLTD.pe), n1(MED5.APLLTD), pc1(derate.APLLTD), n1(P.APLLTD.evEbitda), n1(MED5EV.APLLTD), pc1(derateEv.APLLTD)],
      ...EXCL.map(s => [shortName(s), '', '', '', '', '', `Excluded: ${D.peers.excluded[s]}`]),
    ], source: `Screener.in "Price to Earning" and "EV Multiple" series from 30-Sep-2021 to ${ASOF_TXT}, scaled to the NSE close (asof-peers.js); peer set and factors per PLAYBOOK §7c. Our reproduction matches the set figures.` } },
    { exhibit: { type: 'table', title: 'EPS bases (₹)', head: ['', ...Y.map(y => `FY${String(y).slice(2)}`), 'FY27E', 'FY28E', 'FY29E'], rows: [
      { hl: true, cells: ['**Reported EPS (base; FY27-29E model)**', ...Y.map(y => `**${n1(epsRep[y])}**`), ...epsU.map(e => `**${n1(e)}**`)] },
      ['EPS ex exceptional items and the FY26 tax credit (sensitivity)', ...Y.map(y => n1(epsAdj[y])), ...epsU.map(n1)],
    ], source: 'Screener.in (profit for EPS, exceptional items after tax); company (FY26 one-time tax credit ₹101 cr); GAM' } },
    { pair: [
      { type: 'line', title: `Forward P/E since Apr-2021: our ${MULT.base}x vs a ${n1(HB.med)}x median`, unit: 'Price ÷ next full-year EPS (x)', x: sBase.map(x => x[0]), series: [{ name: 'Forward P/E', values: sBase.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: HB.med, text: `Median: ${n1(HB.med)}x` }, { v: MULT.base, text: `Our target: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in weekly prices (every 5th, house forwardMedian; FY23 windows out); actual EPS to FY26, GAM FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median', 'Share price today'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), X.medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research; broker notes' },
    ] },
    { exhibit: { type: 'table', title: 'From multiple to target', head: ['', 'Base', 'Note'], wide: [2], rows: [
      ['Sep-28E EPS (₹)', n1(epsSep), `Half FY28E (₹${n1(epsU[1])}) + half FY29E (₹${n1(epsU[2])})`],
      ['× target multiple', `${MULT.base}x`, `Own median ${n1(HB.med)}x × ${k}`],
      ['= Value per share (₹)', n0(MULT.base * epsSep), ''],
      { hl: true, cells: ['**12-month target (rounded)**', '**{{dcf.tp|inr}}**', `vs CMP ₹${n0(price)}: {{dcf.upside|chg}}`] },
    ], source: 'GAM Research (checked in APLLTD.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Trailing EBITDA at the target date ₹${n0(ebitdaT27)} cr; net debt Sep-27E ₹${n0(-treasT27)} cr`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF, 12.5%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA: Alembic's median trailing EV/EBITDA since Apr-2021 is ${n1(HEV.med)}x (Screener); times the EV/EBITDA analogue of the sector factor (+${SECTOR_EV}%) that is ${EVM.base}x, worth ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target, because a trailing multiple on EBITDA a year out credits the margin recovery in full. The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% below the target and ${pc((mv('dcf').value / price - 1) * 100)} vs the price: at a 12.5% cost of capital, with ~₹41 of working capital for every ₹100 of extra sales and ₹350 cr of capex a year, free cash flow is thin. The multiples say the stock is cheap against its own past; the cash flows say the past was generous.` },
    { exhibit: { type: 'table', title: 'Sensitivity: other ways to value it (not used in the base)', head: ['Alternative', 'Multiple', 'Applied to', 'Value (₹)', 'vs base'], wide: [0], rows: [
      ['EPS ex exceptional items and the FY26 tax credit', `${SENS.adj}x`, `Sep-28E ₹${n1(epsSep)}`, n0(val(SENS.adj)), vs(val(SENS.adj))],
      ['Every weekly close instead of every fifth', `${SENS.weekly}x`, `₹${n1(epsSep)}`, n0(val(SENS.weekly)), vs(val(SENS.weekly))],
      ['History on actual EPS only (forward windows to Mar-2025)', `${SENS.pre26}x`, `₹${n1(epsSep)}`, n0(val(SENS.pre26)), vs(val(SENS.pre26))],
      ['Trough year FY23 kept in', `${SENS.all}x`, `₹${n1(epsSep)}`, n0(val(SENS.all)), vs(val(SENS.all))],
      ['No sector factor (own median only)', `${SENS.noFactor}x`, `₹${n1(epsSep)}`, n0(val(SENS.noFactor)), vs(val(SENS.noFactor))],
      [`Alembic's own move instead of the sector's (${pc1(derate.APLLTD)})`, `${SENS.own}x`, `₹${n1(epsSep)}`, n0(val(SENS.own)), vs(val(SENS.own))],
      [`US-generics sub-set factor (${GENERIC.map(shortName).join(', ')}: ${pc1(sectorGeneric)})`, `${SENS.generic}x`, `₹${n1(epsSep)}`, n0(val(SENS.generic)), vs(val(SENS.generic))],
      ['Bear multiple (25th percentile × factor) on base EPS', `${MULT.bear}x`, `₹${n1(epsSep)}`, n0(val(MULT.bear)), vs(val(MULT.bear))],
      ['Street multiples on our EPS: BOBCAPS 21x Jun-28E / Motilal Oswal 17x Sep-28E', '21x / 17x', `₹${n1(jun28)} / ₹${n1(epsSep)}`, `${r10(atOurs.bob)} / ${r10(atOurs.mosl)}`, `${vs(atOurs.bob)} / ${vs(atOurs.mosl)}`],
      [`Our multiple on Bloomberg consensus EPS (FY28E ₹${CONS.FY28E}; FY29E at our growth)`, `${MULT.base}x`, `₹${n1(consSep)}`, r10(MULT.base * consSep), vs(MULT.base * consSep)],
      [`Other income including the FY25-26 average FX gain (₹${n0(fxAvg)} cr a year)`, `${MULT.base}x`, `₹${n1(epsSep + fxEps)}`, r10(MULT.base * (epsSep + fxEps)), vs(MULT.base * (epsSep + fxEps))],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Revenue growth +3pp a year, margin +1.5pp; ${MULT.bull}x (75th percentile × sector factor) on Sep-28E EPS of ₹${n1(EPSC.bull)}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; tax 22-24%; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Revenue growth −3pp a year, margin −1.5pp; ${MULT.bear}x (25th percentile × sector factor) on ₹${n1(EPSC.bear)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27 (engine, after leases)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Ke 12.5% (rf 6.5%, beta 1.0, ERP 6%); terminal growth 5%; revenue growth fades to 7% and margin to 18% by FY42; capex fades to 4.5% of sales; working capital ~41% of incremental sales; tax 24%.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Listed pharma peers (trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr median', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'APLLTD' ? '**Alembic Pharma**' : shortName(p.symbol) + (CONTEXT.includes(p.symbol) ? ' (context; not in the factor set)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[p.symbol] != null ? pc1(derate[p.symbol]) : '–', n1(p.evEbitda), p.roe + '%']), source: `Screener.in, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js). EBITDA margin on Screener's basis.` } },
  ],
};

module.exports = { valuation };
