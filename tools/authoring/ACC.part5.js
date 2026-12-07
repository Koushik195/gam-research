// ACC report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and minorities at book;
// swap value, P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the cement move vs
// five-year medians (§4, §7c); the post-takeover window (regime break, 1-Dec decision) is a sensitivity row.
const X = require('./ACC.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, OWN_PRE, OWN_EX23, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, EXCL, SENSMV, shortName,
  MULT, POSTMULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, NCI, BIG, atMult, SWAPV, AMB, SWAP, MSA_XS, CCI } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'ACC' ? '' : EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const mvRow = (label, move) => [label, `${pc1(move)} → ${half(OWN.med * (1 + move / 100))}x`, n0(atMult(half(OWN.med * (1 + move / 100))))];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)} (post-Q1 ₹${n0(medPost)}); 5.5-8x EV/EBITDA; no Buy after Q1`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); post-Q1 median ₹${n0(medPost)} (${POSTQ1.length} notes). ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}} on the house rule; the swap gives ₹${n0(SWAPV.tp)}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values ACC' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', `House rule on ACC's own history; swap value ₹${n0(SWAPV.tp)} is the cross-check`] },
    ], source: D.street.src } },
    { p: `**Primary method and why.** Every broker that discloses a method values ACC on its own EV/EBITDA (5.5-8x), so EV/EBITDA on Sep-28E is our primary method, as for the rest of the cement sector. No broker we found values ACC explicitly as 3.28 Ambuja shares, so the swap value is a cross-check, not the target; but it is the one that binds if the merger completes, and we show it next to the target throughout.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. EV (market value + borrowings incl. leases + minorities at book − cash and bank deposits − investments, at the latest published balance sheet) divided by the next full year's consolidated EBITDA (CY2022 = the 15-month FY23 × 12/15; FY25 without ₹649 cr of one-time grants; our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : `No year is a trough under the rule: the weakest forward year, CY2022 (₹1,540 cr annualised), was ${Math.round(X.ebTrough23 * 100)}% of CY2021, just above the 50% line.`}` },
    { p: `**Regime break, flagged.** The window mixes Holcim's ACC (to 15-Sep-2022; median ${n1(OWN_PRE)}x, inflated by the depressed CY2022 forward EBITDA) and the Adani-run ACC (median ${n1(OWN_POST)}x). Under GAM Research's house rule for regime breaks we publish on the rule as written and show the post-break window, paired with the peers' move over the same window (${pc1(SENSMV.post)}), as a sensitivity: ${n1(OWN_POST)}x × ${(1 + SENSMV.post / 100).toFixed(3)} = ${n1(OWN_POST * (1 + SENSMV.post / 100))}x → **${POSTMULT}x${POSTMULT === MULT.base ? ', the same as the base' : ''}**. **A second break the rule cannot see:** since the swap ratio was announced (22-Dec-2025) ACC's price has been tied to Ambuja's, so its forward multiple (now ${n1(fwdEvNow)}x) reflects Ambuja's valuation of ACC's earnings, not the market's view of ACC alone. That is why the rule gives a target far above the street and above the swap value.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${n1(OWN.rep)}x on reported FY25 EBITDA). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: ACC itself (${pc1(evMove.ACC)}), its merger partners Ambuja (${pc1(evMove.AMBUJACEM)}) and Orient (${pc1(evMove.ORIENTCEM)}), priced through swap ratios, and India Cements (UltraTech's subsidiary). UltraTech included as a clean peer: the same treatment and the same ten names as Ambuja's report`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (sensitivity)', `Post-takeover window since 16-Sep-2022: ${n1(OWN_POST)}x × the peers' same-window move ${pc1(SENSMV.post)}`, `${POSTMULT}x`],
      ['6. Street multiples', D.street.multiplesText, 'Far lower than ours; shown, not applied'],
      ['7. Swap value', `3.28 × Ambuja: ₹${n0(SWAPV.mkt)} at the market, ₹${n0(SWAPV.tp)} at our Ambuja target; implies ~${n1((SWAPV.tp * shares + nd27 + NCI) / ebSep)}x our Sep-28E EBITDA`, 'Cross-check; binding if the merger completes'],
      ['8. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12% cost of equity; ROCE 11% in FY26 (Screener)`, 'Argues against a premium; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; company cash incl. deposits (AR FY24, AR FY26); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt (negative = net cash)` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (net cash). Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr. The receivable from Ambuja stays inside working capital.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − minorities ± net debt`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['Swap value (3.28 × Ambuja)', 'Cross-check', 'GAM Ambuja target ₹' + n0(AMB.tp) + ' (bull ' + n0(AMB.bull) + ', bear ' + n0(AMB.bear) + ')', '3.28 shares', n0(SWAPV.tp), X.pc((SWAPV.tp / X.V.tp - 1) * 100), n0(SWAPV.bull), n0(SWAPV.bear)],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research; swap value from the scheme (328 Ambuja per 100 ACC) and our Ambuja initiation' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x (Holcim era ${n1(OWN_PRE)}x, Adani era ${n1(OWN_POST)}x)`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; company cash; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Swap: 3.28 × GAM Ambuja target', 'Swap: 3.28 × Ambuja price', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(SWAPV.tp), Math.round(SWAPV.mkt), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** Swap: 3.28 × our Ambuja target is ₹${n0(SWAPV.tp)} (${X.pc(SWAPV.up)} vs the price; ${SWAPV.rating} on our rule too); this is the value an ACC holder receives if the merger completes, and our house-rule target needs Ambuja at ~₹${n0(X.impliedAmb)}. P/E: own forward P/E since Apr-2021 on MOFSL's adjusted EPS (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs under the rule' : 'no trough year'}) has a median of ${n1(PEOWN.med)}x (the house function on Screener's reported EPS gives ${n1(FM.median)}x); × the cement P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. DCF: ₹${n0(mv('dcf').value)} at a {{dcf.ke|n1}}% discount rate, ${X.AS.dcf.terminalGrowth}% terminal growth and a ${X.AS.dcf.fadeMarginTo}% long-run margin: on its own cash flows ACC is not obviously cheap. Only the house EV/EBITDA rule, anchored on a history when ACC earned ₹900-1,000 a tonne, says the stock is worth much more than the swap.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Swap value at our Ambuja target (binding if the merger completes)', `3.28 × ₹${n0(AMB.tp)}`, n0(SWAPV.tp)],
      ['Swap value at Ambuja\'s 30-Sep-2026 price', `3.28 × ₹${n0(AMB.price)}`, n0(SWAPV.mkt)],
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Regime break: own window since 16-Sep-2022 × same-window peer move', `${n1(OWN_POST)}x × ${(1 + SENSMV.post / 100).toFixed(3)} → ${POSTMULT}x`, n0(atMult(POSTMULT))],
      ['Own window without the CY2022 forward year (15-month FY23)', `${n1(OWN_EX23)}x × ${k.toFixed(3)} → ${half(OWN_EX23 * k)}x`, n0(atMult(half(OWN_EX23 * k)))],
      ['Reported FY25 EBITDA in the history (incl. ₹649 cr grants)', `${n1(OWN.rep)}x × ${k.toFixed(3)} → ${half(OWN.rep * k)}x`, n0(atMult(half(OWN.rep * k)))],
      mvRow('Nine-name set used for UltraTech (without UltraTech)', SENSMV.exUltra),
      mvRow('Set incl. Ambuja and Orient', SENSMV.withAdani),
      mvRow(`Large names only (${BIG.map(shortName).join(', ')})`, SENSMV.big),
      mvRow('P/E-based sector move applied to EV/EBITDA', SENSMV.pe),
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Receivable from Ambuja treated as cash (FY26 increase)', `+₹${n0(MSA_XS)} cr`, n0(atMult(MULT.base, ebSep, MSA_XS))],
      ['CCI penalties and interest paid in full', `−₹${n0(CCI)} cr`, n0(atMult(MULT.base, ebSep, -CCI))],
      ['EBITDA per tonne back to FY24 (₹868) in FY28-29E', `Sep-28E EBITDA ₹${n0(868 * (X.bld[1].vol + X.bld[2].vol) / 20)} cr`, n0(atMult(MULT.base, 868 * (X.bld[1].vol + X.bld[2].vol) / 20))],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the house rule for regime breaks, sub-sets, alternative windows, the swap value and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
      ['**Merger completes**', `₹${n0(SWAPV.tp)}`, X.pc(SWAPV.up), `ACC holders receive 3.28 Ambuja shares; value = 3.28 × Ambuja (our Ambuja bull/bear ₹${n0(AMB.bull)} / ₹${n0(AMB.bear)} → ₹${n0(SWAPV.bull)} / ₹${n0(SWAPV.bear)}).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity (ACC has no bank debt).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ACC' ? '**ACC**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. ACC at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
