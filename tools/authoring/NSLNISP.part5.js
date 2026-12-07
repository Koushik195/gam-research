// NMDC Steel report, part 5: the street (there is none) and the valuation: EV/EBITDA on Sep-28E less adjusted net debt
// at Sep-27E; cross-checks at the steel peers' house multiples, DCF and EV per tonne; scenarios; peers.
const X = require('./NSLNISP.ctx');
const { D, F, A, b, n0, n1, pc, pc1, price, mv, OWN, OWN25, OWN26, OWN_BANK, EVMED, evByFy, evTroughFy, sectorMv, k, evMove, EVMEDW, PEERS, USED, EXCL, SENSMV, SENSMULT, shortName,
  MULT, PEERMULT, HOUSE, SP, ebSep, rating, VIEWS, ASOF_TXT, fwdEvNow, fwdEv27, trailEv, shares, half, nd27, bank27, atMult, EVT, DCFG, q26, evCoreNow, evBankNow, mcap, AS, bld } = X;
const dt = s => s.split('-').reverse().join('-');
const r1 = v => n1(v);
const kOf = m => 1 + m / 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: no broker covers NSL; the only published views are Crisil\'s and passing remarks in notes on NMDC',
  blocks: [
    { p: `On ${ASOF_TXT} no broker published a rating, target or estimate for NMDC Steel: Trendlyne listed no research report and TipRanks no analyst. A ₹12,100 cr company, 61% owned by the Government and 13% by LIC, with a free float of ~₹3,100 cr outside those two, no earnings call and no presentation, gives analysts little to work with. What existed: Crisil's two-notch upgrade to A/Stable (20-Aug-2026), and comments on NSL inside brokers' notes on NMDC after the Q4FY26 results. ${D.street.notCounted.join(' ')} With no street method to copy, we value NSL the way the street values every other Indian steelmaker: EV/EBITDA on FY28E.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Crisil rating rationales; Business Today (2-Jun-2026); GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less adjusted net debt gives {{dcf.tp|inr}}; steel peers' multiples and the DCF say less`,
  blocks: [
    { h: 'How the street values NSL: it does not' },
    { exhibit: { type: 'table', title: 'Views standing on 30-Sep-2026 (no broker rating or target exists)', head: ['Who', 'Date', 'Rating / view', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...VIEWS.map(v => [v.who, dt(v.date), v.view, '–', v.who.startsWith('Crisil') ? 'Credit rating' : '–', '–', '–', v.detail]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less adjusted net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'A new plant that now earns cash; ₹6,360 cr owed to NMDC; the price already pays ~₹6,900 cr per MTPA'] },
    ], source: 'Crisil rating rationales (18-Oct-2025, 20-Aug-2026); Business Today (2-Jun-2026) on JM Financial and Motilal Oswal notes about NMDC. For other steelmakers brokers use 5.5-9x FY28E EV/EBITDA (our SAIL, JSW Steel and Jindal Steel reports).' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): the stock's own one-year-forward multiple, leaving out loss years, times the sector's move. P/E cannot be used (losses to FY25; EPS ₹0.2 in FY26), so we measure EV/EBITDA. **EV** is market value plus bank debt less cash, plus the ₹${n0(q26.dues)} cr owed to NMDC, less the deferred tax asset, at each published balance sheet. **Forward EBITDA** is the next full year's (FY26 actual for dates in FY25; our FY27E and FY28E after that). NSL listed in Feb-2023; for dates before Apr-2024 the forward year (${evTroughFy.join(', ')}) was a loss, so the usable history starts on 1-Apr-2024: ${OWN.n} weekly closes. Because that window is shorter than five years, the peers' move is measured over the same window (the turnaround and recent-listing rule). **A warning:** two-thirds of this history rests on our own forecasts, and the multiple fell from ${n1(evByFy.FY26.med)}x to ${n1(evByFy.FY28.med)}x simply because EBITDA rose while EV stayed near ₹${n0(Math.round(EVMED / 100) * 100)} cr. The market has priced the plant, not its earnings. We apply the rule as written and show what other yardsticks say.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since 1-Apr-2024', `Forward EV/EBITDA on adjusted EV, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Loss years left out: ${evTroughFy.join(', ')}. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x (EBITDA ₹${n0(v.eb)} cr)`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move, same window', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs their medians since 1-Apr-2024: ${USED.map(s => `${shortName(s)} ${n1(X.P[s].evEbitda)}x vs ${n1(EVMEDW[s])}x (${pc1(evMove[s])})`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted (as in our JSW Steel report): Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)})`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median without the sector discount (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Peers\' multiples', `Our house multiples for steel: ${Object.entries(HOUSE).map(([s, x]) => `${shortName(s)} ${x}x`).join(', ')}; median ${PEERMULT.base}x`, 'Cross-check, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~13% cost of equity`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY25 and FY26 for dues to NMDC and deferred tax; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close. Apr-May 2024 dates use the Mar-24 balance sheet.` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : `₹${n0(-p.metric)} cr = bank net debt ₹${n0(bank27)} cr + NMDC dues ₹${n0(q26.dues)} cr − deferred tax asset ₹${n0(q26.dta)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Adjusted net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E; free cash flow reduces it from ₹${n0(q26.adj)} cr at Mar-26. Shares 293.06 cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA, own multiple**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − adjusted net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n1}}**', '–', '{{scen.bull.blend.methods.0.value|n1}}', '{{scen.bear.blend.methods.0.value|n1}}'],
      ['EV/EBITDA, steel peers\' multiple', 'Cross-check', `Sep-28E EBITDA − adjusted net debt at Sep-28E`, `${PEERMULT.base}x (bull ${PEERMULT.bull}x, bear ${PEERMULT.bear}x)`, '{{dcf.blend.methods.1.value|n1}}', pc(mv('peer').vsTarget), '{{scen.bull.blend.methods.1.value|n1}}', '{{scen.bear.blend.methods.1.value|n1}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n1}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|n1}}', '{{scen.bear.blend.methods.2.value|n1}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2024: median ${n1(OWN.med)}x, falling as EBITDA arrives`, unit: 'Adjusted EV ÷ next year\'s EBITDA (x)', x: X.evKept.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evKept.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; annual reports; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA, own multiple (target)', 'EV/EBITDA, peers\' multiple', 'DCF', 'Plant at build cost (₹8,000 cr per MTPA)', 'Share price'], series: [{ name: 'Value', values: [mv('sotp').value, mv('peer').value, mv('dcf').value, (24000 - nd27) / shares, price].map(v => Math.round(v * 10) / 10), fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA, own multiple (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'EV per tonne of capacity (3 MTPA)', head: ['', 'EV (₹ cr)', '₹ cr per MTPA', '% of build cost'], rows: [
      ['At the 30-Sep-2026 price (adjusted EV)', n0(evCoreNow), n0(EVT.now), `${n0(EVT.now / EVT.cost[0] * 100)}%`],
      ['Median since Apr-2024', n0(EVMED), n0(EVT.median), `${n0(EVT.median / EVT.cost[0] * 100)}%`],
      ['At our target (adjusted net debt at Sep-27E)', n0(EVT.target * 3), n0(EVT.target), `${n0(EVT.target / EVT.cost[0] * 100)}%`],
      ['What the plant cost (Crisil: ₹24,000-25,000 cr)', '24,000-25,000', `${n0(EVT.cost[0])}-${n0(EVT.cost[1])}`, '100%'],
      ['Memo: EV on bank debt only (Screener convention)', n0(evBankNow), n0(evBankNow / 3), `${n0(evBankNow / 3 / EVT.cost[0] * 100)}%`],
    ], source: 'GAM Research; Crisil (18-Oct-2025) for project cost. The plant took eight years to build; cost today would be higher.' } },
    { callout: `**What the cross-checks tell us.** At ₹${n1(price)} NSL trades at ${n1(trailEv)}x FY26 and ${n1(fwdEvNow)}x FY28E EBITDA on adjusted EV. Our house multiples for other steelmakers are ${Math.min(...Object.values(HOUSE))}-${Math.max(...Object.values(HOUSE))}x; at their median (${PEERMULT.base}x) NSL is worth ₹${n1(mv('peer').value)}, and at SAIL's 6x very little. The DCF (₹${n1(mv('dcf').value)}) agrees: at an 11.1% cost of capital a full 3 MTPA plant earning a 12.5-13.5% margin is worth ~₹${n0(Math.round(X.V.ev / 50) * 50)} cr, about 60% of what it cost. The market instead values the plant near build cost (₹${n0(EVT.now)} cr per MTPA against ₹${n0(EVT.cost[0])}+), as it has through losses and profits alike. That only makes sense if a new owner can earn far more from it than NSL does: captive ore or coal, downstream lines, its own sales network. Our target follows the rule and so embeds that hope; the cross-checks are what the shares are worth if the hope fades.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Window from 1-Apr-2025 (the first profitable year onwards)', `own median ${n1(OWN25.med)}x × same-window move ${pc1(SENSMV.from25)} → ${SENSMULT.from25}x`, r1(atMult(SENSMULT.from25))],
      ['Window from 1-Apr-2026 (after the first profitable full year, as for Force Motors)', `own median ${n1(OWN26.med)}x × same-window move ${pc1(SENSMV.from26)} → ${SENSMULT.from26}x`, r1(atMult(SENSMULT.from26))],
      ['Peers against five-year medians instead of the same window', `${pc1(SENSMV.five)} → ${SENSMULT.five}x`, r1(atMult(SENSMULT.five))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * kOf(SENSMV.wide))}x`, r1(atMult(half(OWN.med * kOf(SENSMV.wide))))],
      ['Screener convention: dues to NMDC not counted as debt, no tax asset', `own median ${n1(OWN_BANK)}x × ${k.toFixed(3)} → ${half(OWN_BANK * k)}x; bank net debt ₹${n0(bank27)} cr`, r1(atMult(half(OWN_BANK * k), ebSep, bank27))],
      ['Deferred tax asset at 70% of book (time value)', `−₹${n0(q26.dta * 0.3)} cr`, r1(atMult(MULT.base, ebSep, nd27 + q26.dta * 0.3))],
      ['EBITDA per tonne ₹1,000 higher (₹8,300-8,500)', `+₹${n0((bld[1].vol + bld[2].vol) / 2 * 100)} cr of EBITDA`, r1(atMult(MULT.base, ebSep + (bld[1].vol + bld[2].vol) / 2 * 100))],
      ['Plant valued at build cost (₹8,000 cr per MTPA)', 'EV ₹24,000 cr', r1((24000 - nd27) / shares)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, sub-sets and other views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${bld.map(r => n0(r.ept)).join(' / ')} on ${bld.map(r => r.vol.toFixed(2)).join(' / ')} MT of coil; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Leverage magnifies: each ₹100 cr of EBITDA is ~₹${n1(100 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of FY28-37E free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: adjusted net debt at Mar-27E', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (Mar-27)', '{{dcf.perShare|n1}}'],
      { hl: true, cells: ['**12-month DCF value**', `**₹${n1(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 11.1% (beta set to 0.76 so the engine\'s rate equals our WACC; cost of equity 13.1%). Margin fades to 12.5%, capex to 5% of revenue.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ a share): cost of capital down the side, terminal growth across', head: ['WACC \\ g', ...DCFG.gs.map(g => `${g.toFixed(1)}%`)], rows: DCFG.waccs.map((w, i) => [`${w.toFixed(2)}%`, ...DCFG.grid[i].map(v => n0(v))]), source: 'GAM Research; recomputed from the model\'s cash flows at ₹1 steps (the engine\'s grid rounds to ₹10)' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'EV/EBITDA (x)', 'Median since Apr-2024', 'Move', 'ROE'], rows: [
      ['**NMDC Steel** (adjusted EV)', n0(mcap), n0(A.sales[b]), n1(A.ebitdaMargin[b]) + '%', 'n.m.', n1(trailEv), '–', '–', n1(A.roe[b]) + '%'],
      ...PEERS.map(p => [shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), n1(p.evEbitda), n1(EVMEDW[p.symbol]), pc1(evMove[p.symbol]), p.roe + '%'])], source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians from 1-Apr-2024 (the same window as NSL's own history). NSL at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
