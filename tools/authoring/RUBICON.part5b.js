// Rubicon Research report, part 5b: valuation. P/E primary (the only standing broker's method) with the multiple from
// Rubicon's own forward P/E since 1-Jan-2026 x the same-window pharma factor; EV/EBITDA and DCF cross-checks; peers.
const X = require('./RUBICON.ctx');
const { D, F, V, SC, n0, n1, pc, pc1, ASOF_TXT, price, mv, MULT, epsU, sep, epsSep28, HB, HALL, HB_brk, HB_pre, HB_h2, FM, sPe, PEER_SET, CTX, P, SW, SWEV, SL, SB, SECTOR, SECTOR_EV, k, shortName, EVH, EVM, evNowFwd, fwdNow, peFY27, peSep, trailPe, trailEps, SENS, gNeeded, dcfAt, epsCagr, salesCagr, rating, PEERS, ownMove, monthly, brk } = X;
const vs = v => pc(v / V.tp * 100 - 100);
const MEDW = s => P[s].pe / (1 + SW.dr[s] / 100);
const sorted = [...PEER_SET].sort((a, c) => SW.dr[c] - SW.dr[a]);
const EVm = mv('ev'), ebitdaSep = EVm.metric, ndSep = EVm.value * X.SHARES - EVm.mult * ebitdaSep;
const dcf20 = Math.round(dcfAt(20) / 10) * 10, dcf25 = Math.round(dcfAt(25) / 10) * 10;
const mon = monthly.filter(([m]) => m >= '2026-01');

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades on the post-June multiple, and the DCF says the price needs ~${Math.round(gNeeded)}% growth for 15 years`,
  blocks: [
    { h: 'How the street values Rubicon' },
    { p: `The only broker with a standing target, MOFSL, values Rubicon on **P/E** (70x 12-month-forward EPS); its earlier notes used 35x, 37x and 45x on the same basis. We follow it: **P/E on Sep-28E EPS (half FY28E, half FY29E)**, the earnings a buyer will look at one year from now. Our forecasts carry no exceptional items and the Arinna minority (15%) is immaterial, so reported EPS needs no adjustment. EV/EBITDA and a DCF are cross-checks.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `Rubicon listed on 16-Oct-2025, so it has under a year of history. Following the house rule for recent listings (as for LGEINDIA, which listed the same month), we skip the listing quarter and use its own one-year-forward P/E **from 1-Jan-2026 to ${ASOF_TXT}** on every daily close plus the ${ASOF_TXT} close (${HB.n} points): price ÷ the next full fiscal year's EPS, our FY27E (₹${n1(epsU[0])}) for dates to Mar-2026 and our FY28E (₹${n1(epsU[1])}) after. We multiply the median by the nine pharma peers' move over the **same window** (${pc1(SECTOR)}) and round to the nearest half-turn. Rubicon's own move, growth and returns do not enter the base; they are sensitivities below.` },
    { p: `**A regime break.** The history has two parts. From January to May 2026 Rubicon traded at ${n1(HB_pre.med)}x forward (monthly medians ${mon.slice(0, 5).map(m => m[1]).join(', ')}x); after the Q4FY26 results (29-May) it re-rated to ${mon.slice(5).map(m => m[1]).join(', ')}x in June-September, a median of ${n1(HB_brk.med)}x since 1-Jun-2026, while the pharma set moved ${pc1(SB.med)} over those months. The rule reads the whole window, so the median (${n1(HB.med)}x) sits in the earlier regime. We publish on the rule and show the post-break window as the first, flagged sensitivity: ${brk.mult}x Sep-28E = ₹${n0(brk.tp)} (${pc(brk.up)} vs the price), which would be a HOLD.` },
    { exhibit: { type: 'table', title: 'Deriving the target multiple', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1, 2], rows: [
      ['1. Its own history', `Forward P/E 1-Jan to ${ASOF_TXT}: median **${n1(HB.med)}x** (25th-75th percentile ${n1(HB.p25)}-${n1(HB.p75)}x; range ${n1(HB.min)}-${n1(HB.max)}x). Jan-May ${n1(HB_pre.med)}x; since 1-Jun ${n1(HB_brk.med)}x; from listing ${n1(HALL.med)}x. House forwardMedian (every 5th point): ${n1(FM.median)}x`, `Starting point: ${n1(HB.med)}x`],
      ['2. Sector move, same window', `Nine pharma peers' trailing P/E at the ${ASOF_TXT} close vs each one's median since 1-Jan-2026 (table below): median **${pc1(SECTOR)}** (PLAYBOOK §7c set)`, `${n1(HB.med)}x × ${k.toFixed(4)} = ${n1(HB.med * k)}x → **${MULT.base}x**`],
      ['3. Growth', `EPS ~${Math.round(epsCagr)}% a year FY26-29E (revenue ~${Math.round(salesCagr)}%); MOFSL 33% profit CAGR FY26-28E`, 'No premium in the base (a PEG view is a sensitivity)'],
      ['4. Peers', `Trailing P/E on ${ASOF_TXT}: Sun ${n1(P.SUNPHARMA.pe)}x, Zydus ${n1(P.ZYDUSLIFE.pe)}x, Aurobindo ${n1(P.AUROPHARMA.pe)}x, Caplin ${n1(P.CAPLIPOINT.pe)}x, Marksans ${n1(P.MARKSANS.pe)}x; Rubicon ${n1(P.RUBICON.pe)}x`, `${MULT.base}x Sep-28E ≈ ${n1(MULT.base * epsSep28 / trailEps)}x trailing EPS: above every US-generics peer, below Divi's and Torrent`],
      ['5. Returns', 'ROE 27% in FY26, {{F.roe.0|pct}} / {{F.roe.2|pct}} in FY27E / FY29E vs a 12.5% cost of equity', 'Supports a premium to generics peers, which the multiple already carries'],
      ['6. Street basis', 'MOFSL 70x 12M forward (Aug-2026); 45x (May-2026); 35x at initiation (Oct-2025)', 'We sit with MOFSL\'s May-2026 basis, below its current one'],
    ], source: `Screener.in daily prices to ${ASOF_TXT}; GAM estimates; peers' Screener files (asof-peers.js)` } },
    { exhibit: { type: 'table', title: `Pharma sector factor over Rubicon's window: trailing multiples at the ${ASOF_TXT} close vs medians since 1-Jan-2026`, head: ['Company', 'P/E (x)', 'Median since Jan-26 (x)', 'vs median', 'EV/EBITDA vs median since Jan-26', 'P/E vs median since 16-Oct-25', 'P/E vs median since 1-Jun-26'], rows: [
      ...sorted.map(s => [shortName(s), n1(P[s].pe), n1(MEDW(s)), pc1(SW.dr[s]), pc1(SWEV.dr[s]), pc1(SL.dr[s]), pc1(SB.dr[s])]),
      { hl: true, cells: [`**Median of the nine**`, '', '', `**${pc1(SECTOR)}**`, `**${pc1(SECTOR_EV)}**`, `**${pc1(SL.med)}**`, `**${pc1(SB.med)}**`] },
      ['Rubicon (not in the set: own stock)', n1(P.RUBICON.pe), n1(P.RUBICON.pe / (1 + ownMove / 100)), pc1(ownMove), '–', '–', '–'],
      ...Object.entries(D.peers.excluded).map(([s, why]) => [shortName(s), '', '', '', '', '', `Excluded: ${why}`]),
    ], source: `Screener.in "Price to Earning" and "EV Multiple" series to ${ASOF_TXT}, scaled to the NSE close (asof-peers.js); peer set per PLAYBOOK §7c. No settled figure exists for this window; computed in RUBICON.ctx.js.` } },
    { pair: [
      { type: 'line', title: `Forward P/E since Jan-2026: two regimes; target ${MULT.base}x`, unit: 'Price ÷ next full-year EPS (x)', x: sPe.map(x => x[0]), series: [{ name: 'Forward P/E', values: sPe.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', min: 25, max: 75, lines: [{ v: HB.med, text: `Median: ${n1(HB.med)}x` }, { v: MULT.base, text: `Target: ${MULT.base}x`, color: '#cf8f1f' }, { v: HB_brk.med, text: `Since 1-Jun: ${n1(HB_brk.med)}x`, color: '#b4232a' }], source: 'Screener.in daily prices; GAM estimates FY27-28E' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Post-break P/E (sensitivity)', 'Share price today'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(EVm.value), Math.round(mv('dcf').value), brk.tp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'From multiple to target', head: ['', 'Base', 'Note'], wide: [2], rows: [
      ['Sep-28E EPS (₹)', n1(epsSep28), `Half FY28E (₹${n1(epsU[1])}) + half FY29E (₹${n1(epsU[2])})`],
      ['× target multiple', `${MULT.base}x`, `Own median ${n1(HB.med)}x × ${k.toFixed(4)}`],
      ['= Value per share (₹)', n0(mv('pe').value), ''],
      { hl: true, cells: ['**12-month target (rounded)**', '**{{dcf.tp|inr}}**', `vs CMP ₹${n0(price)}: {{dcf.upside|chg}} → ${rating}`] },
    ], source: 'GAM Research (checked in RUBICON.ctx.js)' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep28)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep)} cr; net cash ₹${n0(ndSep)} cr`, `${EVM.base}x (bull ${EVM.bull}x, bear ${EVM.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(EVm.vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF, 12.5%, g 5.5%, 15 years', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA: Rubicon's forward EV/EBITDA over the same closes has a median of ${n1(EVH.med)}x; times the peers' EV/EBITDA move (${pc1(SECTOR_EV)}) that is ${EVM.base}x, worth ₹${n0(EVm.value)}, ${Math.abs(Math.round(EVm.vsTarget))}% below the target: the two market methods agree. Today the stock is at ~${n1(evNowFwd)}x our FY28E EBITDA. The DCF (₹${n0(mv('dcf').value)}) is ${Math.abs(Math.round(mv('dcf').vsTarget))}% below: at a 12.5% cost of capital the price of ₹${n0(price)} needs revenue growth of ~${Math.round(gNeeded)}% a year from FY28 to FY42 with margins near 24% (at 20% a year the DCF gives ~₹${n0(dcf20)}, at 25% ~₹${n0(dcf25)}).` },
    { exhibit: { type: 'table', title: 'Sensitivity: other ways to value it (not used in the base)', head: ['Alternative', 'Multiple', 'Basis', 'Value (₹)', 'vs base', 'vs CMP'], wide: [0], rows: SENS.slice(1).map(r => [r.flag ? `**${r.name}**` : r.name, `${r.mult}x`, r.why, n0(r.tp), vs(r.tp), pc(r.up)]), source: 'GAM Research (Sep-28E EPS throughout)' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x (75th percentile × sector factor, close to the post-June regime) on Sep-28E EPS of ₹${n1(sep(SC.bull.eps))}.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue +{{F.salesGrowth.0|pct}} / +{{F.salesGrowth.1|pct}} / +{{F.salesGrowth.2|pct}}; margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E EPS of ₹${n1(epsSep28)}.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (25th percentile × sector factor) on ₹${n1(sep(SC.bear.eps))}. At the lowest forward P/E since January (${n1(HB.min)}x) the bear EPS is worth ~₹${n0(Math.round(HB.min * sep(SC.bear.eps) / 10) * 10)}.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-42E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash at Mar-27 (engine; negative = net debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. 12.5% = cost of equity (risk-free 6.5% + 6% × beta 1.0); debt is small, so WACC is the same. Growth fades from FY29E to 7% by FY42E, margin to 23%, capex to 4.5% of sales; terminal growth 5.5%.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: `Pharma peers and US-generics names (context; trailing, at the ${ASOF_TXT} close)`, head: ['Company', 'Market value (₹ cr)', 'Revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'ROE', 'In factor set?'], rows: PEERS.filter(p => [...PEER_SET, ...CTX, 'RUBICON'].includes(p.symbol)).sort((a, c) => c.mcapCr - a.mcapCr).map(p => [p.symbol === 'RUBICON' ? '**Rubicon**' : shortName(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.evEbitda), p.roe + '%', PEER_SET.includes(p.symbol) ? 'Yes' : (p.symbol === 'RUBICON' ? '–' : 'No')]), source: `Screener.in, multiples scaled to the NSE close on ${ASOF_TXT} (asof-peers.js). The factor uses the nine-name set (PLAYBOOK §7c); Lupin, Dr Reddy's and Glenmark are excluded from it (see above).` } },
    { callout: `**Where Rubicon sits:** at ${n1(trailPe)}x trailing twelve-month EPS (Screener shows ${n1(P.RUBICON.pe)}x on its own trailing EPS and price basis), ${n1(peFY27)}x our FY27E and ${n1(fwdNow)}x our FY28E, Rubicon is priced above every US-generics peer and alongside the most expensive Indian pharma names (Divi's ${n1(P.DIVISLAB.pe)}x, Torrent ${n1(P.TORNTPHARM.pe)}x), with faster growth than any of them but a fraction of their scale and history. Its own P/E is ${pc1(ownMove)} above its median since January, against ${pc1(SECTOR)} for the pharma set: that gap is the downside in our target.` },
  ],
};

module.exports = { valuation };
