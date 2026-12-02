// Jindal Stainless report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E; P/E and DCF
// cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel move vs five-year medians (§4, §7c);
// the post-merger window is a sensitivity row (GAM decision 1-Dec-2026 on regime breaks).
const X = require('./JSL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, POST, PRE, POSTMULT, evByFy, sectorMv, k, evMove, peMove, evMoveB, PEERS, USED, USED_PE, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, kPe, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, bld } = X;
const r5 = v => Math.round(v / 5) * 5;
const atMult = (m, eb = ebSep, nd = nd27) => n0(r5((eb * m - nd) / shares));
const dt = s => s.split('-').reverse().join('-');
const volSep = (bld[1].vol + bld[2].vol) / 2;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹821-915 from four brokers after Q1, all Buy, median ₹${n0(medTp)}`,
  blocks: [
    { p: `Four fundamental targets stood on ${ASOF_TXT} that we could verify from the broker's own note, a dated summary of it or a dated listing, all written after the Q1FY27 results: ICICI Direct Buy ₹915 (upgraded from Hold; reiterated on 28-Sep), Motilal Oswal Buy ₹910, ICICI Securities Buy ₹875 and PL Buy ₹821. Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}). Every broker that discloses a method uses EV/EBITDA on FY28E or Mar-28E: 9x (PL) to 11x (Motilal Oswal), on EBITDA per tonne of ₹21,000-24,500, above management's ₹18,000-20,000 guidance. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Jindal Stainless' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Volume growth is real; the price already pays a full multiple on spreads near the top of the range'] },
    ], source: 'Broker notes and listings as cited (ICICI Direct and PL own sites; Motilal Oswal note via Investment Guru India and DSIJ; ICICI Securities via Trendlyne). n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values JSL on EV/EBITDA, so we measure that: EV (price × 82.4 cr post-merger shares + borrowings − cash − investments at book) divided by the next full year's consolidated EBITDA (Screener, restated for the merger; our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. No year is a trough (FY23's ₹3,586 cr is above half of FY22's ₹5,090 cr). **Flag: a regime break.** The stock traded at 2.5-6x forward EBITDA in 2021-23 (median ${n1(PRE.med)}x before Apr-2023, ${PRE.n} weeks) and 9-13x since (median ${n1(POST.med)}x, ${POST.n} weeks), as the merger closed, debt fell and the market re-rated the stock. Under the house rule for regime breaks we publish on the rule as written and show the post-merger window, paired with the peers' move over the same window, as a sensitivity row. It gives the same ${POSTMULT}x.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). No trough years. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted (as in our JSW Steel report): Jindal Steel (${pc1(evMove.JINDALSTEL)}; new capacity in EV, EBITDA flat) and Lloyds Metals (${pc1(evMove.LLOYDSME)}; a miner whose EBITDA rose ~5x). Jindal Stainless itself (${pc1(evMove.JSL)}) is not in the set; no listed stainless peer exists`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)}), which sits in the pre-merger years`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime-break check (sensitivity)', `Since Apr-2023: median ${n1(POST.med)}x × peers' move vs their medians since Apr-2023 (${USED.map(s => `${shortName(s)} ${pc1(evMoveB[s])}`).join(', ')}; median ${pc1(SENSMV.post)})`, `${POSTMULT}x: same as base`],
      ['6. Street multiples', '9-11x FY28E / Mar-28E (PL, ICICI Direct, Motilal Oswal), on the company\'s higher EBITDA', 'Consistent; shown, not applied'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12% cost of equity; ROCE 18-22% in FY23-26 (Screener)`, 'Supports a multiple near the median; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : `₹${n0(-p.metric)} cr net debt`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E, with associates and investments at book. Minorities (₹91 cr) ignored. Shares ${n1(shares)} cr (model).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: 2.5-6x before the merger closed, 9-13x after; median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 (FY22 EPS restated to ₹38.70; no troughs) has a median of ${n1(PEOWN.med)}x (the house function, on Screener's pre-merger FY22 EPS, gives ${n1(FM.median)}x); × the steel P/E move (${pc1(SENSMV.pe)}: Tata Steel and SAIL; JSW Steel left out because its trailing EPS includes the BPSL gain, with it ${pc1(SENSMV.peWithJsw)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, below our target: the steel P/E move is much weaker than the EV/EBITDA move. The DCF (₹${n0(mv('dcf').value)}) is lower still: at a 12.2% discount rate and an 11.5% mid-cycle margin, today's price needs growth and margins above what JSL has shown outside FY22. Both say the base is not cautious.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Post-merger window since Apr-2023 × same-window peer move (regime-break row)', `${n1(POST.med)}x × ${(1 + SENSMV.post / 100).toFixed(3)} → ${POSTMULT}x`, atMult(POSTMULT)],
      ['Post-merger window, bear at its 25th percentile', `${n1(POST.p25)}x × ${(1 + SENSMV.post / 100).toFixed(3)} → ${half(POST.p25 * (1 + SENSMV.post / 100))}x`, atMult(half(POST.p25 * (1 + SENSMV.post / 100)))],
      ['Full five-name steel set (incl. Jindal Steel and Lloyds Metals)', `${pc1(SENSMV.all)} → ${half(OWN.med * (1 + SENSMV.all / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.all / 100)))],
      ['Set with Lloyds Metals only', `${pc1(SENSMV.withLloyds)} → ${half(OWN.med * (1 + SENSMV.withLloyds / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withLloyds / 100)))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Street multiple: 11x (Motilal Oswal)', '11x', atMult(11)],
      ['Motilal Oswal\'s FY28E EBITDA (₹6,920 cr) at our multiple', `+₹${n0(6920 - ebSep)} cr of EBITDA`, atMult(MULT.base, 6920)],
      ['Anti-dumping duty lifts spreads ₹2,000/t from FY28', `+₹${n0(2000 * volSep / 10)} cr of EBITDA`, atMult(MULT.base, ebSep + 2000 * volSep / 10)],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the house rule for regime breaks, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹21,500 / 21,000 / 21,000 on ${bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the stock's own 25th percentile, from the pre-merger years). On the post-merger 25th percentile (${half(POST.p25 * (1 + SENSMV.post / 100))}x) the same bear EBITDA would give ~₹${n0(r5(((X.SC.bear.blend.methods[0].value * shares + nd27) / MULT.bear * half(POST.p25 * (1 + SENSMV.post / 100)) - nd27) / shares))} (on base-case net debt).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 12.2% (beta 0.95); net debt is small, so it is close to the WACC.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JSL' ? '**Jindal Stainless**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? (USED_PE.includes(p.symbol) ? '' : ' (not in P/E move)') : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Jindal Stainless at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
