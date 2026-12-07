// India Cements report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E plus assets held
// for sale at book; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since the turnaround break
// (1-Apr-2025) × the cement peers' move against their own medians over the same window (§4, §7c 24-Nov rule).
const X = require('./INDIACEM.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN21, OWN_CTRL, OWN_12M, OWN_ALL21, evByFy, evTroughFy, sectorMv, k, evMove, evMove5, peMove, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, MULT21, MULTCTRL, MULT12, PEMULT, PEOWN, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, BREAK_TXT, fwdEvNow, fwdEv27, half, nd27, AHFS, BIG, SOUTH, atMult, EXCL, shares, ULT } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = m => `${pc1(m)} → ${half(OWN.med * (1 + m / 100))}x`;
const byFy = Object.entries(evByFy).map(([fy, v]) => `${fy} ${v.trough ? `trough (EBITDA ₹${n0(v.eb)} cr)` : `${n1(v.med)}x`}`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two brokers, Sell ₹350 and Hold ₹422 (median ₹${n0(medTp)}), both on 12-14x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). Motilal Oswal's Sell was set at ₹410 (19-Jul-2026); by 30-Sep the price had fallen below its ₹350 target. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values India Cements' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt, plus assets held for sale**', `**${MULT.base}x**`, '**Sep-28E**', 'Turnaround in the numbers; multiple from the stock\'s own post-break history and the peers\' move over the same window'] },
    ], source: 'Motilal Oswal (own PDF, 19-Jul-2026); ICICI Securities via Business Standard (11-Dec-2025); GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, leave out trough years, then apply the sector's move. The street values cement on EV/EBITDA, so we measure that: EV (market value of 30.99 cr shares + Screener borrowings incl. leases − cash − investments at book, at the latest published balance sheet + minorities) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. Exceptional items sit below EBITDA, so the series is clean of them. **Which window: the turnaround rule (24-Nov).** By forward year since Apr-2021: ${byFy}. The §4 trough rule removes ${evTroughFy.join(', ')}, but keeps FY26 (₹395 cr passes the half-of-peak test against FY22's ₹486 cr) even though it was a transition year, priced while the stock sat on UltraTech's ₹390 open offer: those dates ran at 22-36x. EBITDA broke structurally upward after the takeover, so, as the turnaround rule requires, we start the own window at the break, **${BREAK_TXT}** (the first fiscal year under UltraTech, the first positive quarter after four negative ones, and after the open offer closed on 4-Feb-2025), and pair it with the peers' move against their own medians over the same window. The since-2021 median (trough years out) × the five-year move is a sensitivity row.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since the break', `Forward EV/EBITDA from ${BREAK_TXT}, ${OWN.n} weekly points (forward years FY27E-FY28E): median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x)`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move, same window', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their medians since ${BREAK_TXT}: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. UltraTech (the parent) is included, as the brief and the Ramco, Dalmia and Nuvoco reports do. Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}), ACC (${pc1(evMove.ACC)}) and Orient (${pc1(evMove.ORIENTCEM)}) for the Adani restructuring; India Cements itself (${pc1(evMove.INDIACEM)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Since Apr-2021 (sensitivity)', `Trough years out (${evTroughFy.join(', ')}): median ${n1(OWN21.med)}x on ${OWN21.n} points, × five-year move ${pc1(SENSMV.five)}`, `${MULT21}x: ~₹${n0(atMult(MULT21))}`],
      ['6. Street and parent', `${D.street.multiplesText} UltraTech itself trades at ${n1(ULT.fwdEv)}x FY28E on our published UltraTech numbers`, `Our ${MULT.base}x is above both brokers and ${MULT.base > ULT.fwdEv ? 'above' : 'near'} the parent`],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E on a book inflated by land revaluation; ROCE −5% to 7% since FY21`, 'Below the cost of capital: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : `book ₹${n0(AHFS.base)} cr (Mar-26)`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model basis: Screener borrowings incl. leases less cash and investments at book). Minorities nil. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr + assets held for sale`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2024 (loss-year forwards out): 22-36x on the open offer, ${n1(OWN.med)}x median since the break`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evAll.filter(r => !r.t).map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evAll.filter(r => !r.t).map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median since ${BREAK_TXT} ${n1(OWN.med)}x (our ${MULT.base}x)` }], source: 'Screener.in; GAM. Dates before Apr-2024 have loss-making or trough forward years (FY23-FY25) and are not shown.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** They point in opposite directions, and neither is reliable here. P/E: on EPS before exceptional items the own forward P/E since ${BREAK_TXT} ran at ${n1(PEOWN.min)}-${n1(PEOWN.max)}x (median ${n1(PEOWN.med)}x) because FY27E EPS (₹${n1(F.eps[0])}) is tiny next to EBITDA; × the peers' P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x and ₹${n0(mv('pe').value)}, which says more about small EPS than about value. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% WACC, ${X.AS.dcf.terminalGrowth}% terminal growth and an ${X.AS.dcf.fadeMarginTo}% long-run margin sits below the price: on cash flows, the market already pays for most of the turnaround, because the ₹2,014 cr capex comes first. The target rests on EV/EBITDA, the street's method, where both brokers' 12-14x on our numbers would give ₹${n0(atMult(12))}-${n0(atMult(14))}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median since the break; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Since Apr-2021, trough years out, × five-year move (the rule without the turnaround start)', `${n1(OWN21.med)}x × ${(1 + SENSMV.five / 100).toFixed(3)} → ${MULT21}x`, n0(atMult(MULT21))],
      ['Since UltraTech took control (24-Dec-2024), same-window move', `${n1(OWN_CTRL.med)}x × ${(1 + SENSMV.ctrl / 100).toFixed(3)} → ${MULTCTRL}x`, n0(atMult(MULTCTRL))],
      ['Last 12 months, same-window move', `${n1(OWN_12M.med)}x × ${(1 + SENSMV.m12 / 100).toFixed(3)} → ${MULT12}x`, n0(atMult(MULT12))],
      ['Five-year sector move instead of the same-window move', withMv(SENSMV.five), n0(atMult(half(OWN.med * (1 + SENSMV.five / 100))))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), n0(atMult(half(OWN.med * (1 + SENSMV.big / 100))))],
      [`Southern peers only (${SOUTH.map(shortName).join(', ')})`, withMv(SENSMV.south), n0(atMult(half(OWN.med * (1 + SENSMV.south / 100))))],
      ['Set without UltraTech (the parent)', withMv(SENSMV.exUltra), n0(atMult(half(OWN.med * (1 + SENSMV.exUltra / 100))))],
      ['UltraTech\'s own forward multiple at 30-Sep', `${n1(ULT.fwdEv)}x → ${half(ULT.fwdEv)}x`, n0(atMult(half(ULT.fwdEv)))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['UltraTech leaves ~₹200/t more with India Cements (FY28-29E)', `+₹${n0(200 * (X.bld[1].vol + X.bld[2].vol) / 2 / 10)} cr Sep-28E EBITDA at ${MULT.base}x`, n0(atMult(MULT.base, ebSep + 200 * (X.bld[1].vol + X.bld[2].vol) / 2 / 10))],
      ['Assets held for sale left out', `−₹${n0(AHFS.base)} cr`, n0(atMult(MULT.base, ebSep, 0))],
    ], source: `GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target. Set incl. Ambuja and ACC: ${pc1(SENSMV.withAdani)}. Since-2021 median without the trough filter: ${n1(OWN_ALL21)}x (positive values only).` } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'P/E vs since-break', 'EV/EBITDA (x)', 'vs since-break', 'vs 5-yr'], rows: PEERS.map(p => [p.symbol === 'INDIACEM' ? '**India Cements**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', p.pe > 0 ? n1(p.pe) : 'n.m.', peMove[p.symbol] == null ? '–' : pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), pc1(evMove5[p.symbol])]), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; medians since ${BREAK_TXT} (our window) and from 30-Sep-2021 (five-year). JSW Cement (listed Aug-2025) is not in the set. India Cements at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers; its trailing P/E is distorted by a near-zero FY26 profit.` } },
  ],
};

module.exports = { street, valuation };
