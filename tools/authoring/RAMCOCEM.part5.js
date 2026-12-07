// Ramco Cements report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E plus listed
// group stakes at market less 20%; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since
// Apr-2021 × the cement move vs five-year medians (§4, §7c; set fixed in ULTRACEMCO.ctx.js).
const X = require('./RAMCOCEM.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, OWN_12M, OWN_XWEAK, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, PEX, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, half, nd27, STK, BIG, atMult, EXCL, shares } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = m => `${pc1(m)} → ${half(OWN.med * (1 + m / 100))}x`;
const weakTxt = Object.entries(evByFy).filter(([fy]) => ['FY23', 'FY25'].includes(fy)).map(([fy, v]) => `${fy} ${n1(v.med)}x (EBITDA ${Math.round(v.drop * 100)}% below the prior peak)`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; three Sells, four Holds, one Buy, on 10-14.5x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); post-Q1 notes only ₹${n0(medPost)}. The stock fell from ~₹934 after the results to ₹${n0(price)} by 30-Sep. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Ramco' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt, plus group stakes**', `**${MULT.base}x**`, '**Sep-28E**', 'Recovery in line with the street; the house multiple is above most brokers\' because Ramco\'s own history is high'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values cement on EV/EBITDA, so we measure that: EV (market value of 23.63 cr shares + Screener borrowings incl. leases − cash − investments at book, at the latest published balance sheet + minorities) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. Land gains sit below EBITDA, so the series is clean of them. **Trough rule on Ramco's own EBITDA:** ${evTroughFy.length ? `${evTroughFy.join(', ')} left out.` : `no year is left out. FY23-FY25 were weak, but EBITDA never fell below half of the prior three-year peak: FY23 ₹1,186 cr was 24% below FY21's ₹1,558 cr and FY25 ₹1,234 cr was 21% below FY24's ₹1,565 cr. Weak EBITDA in those forward years pushed the multiple to ${weakTxt}, which lifts the median; without them it is ${n1(OWN_XWEAK)}x (a sensitivity row, not the base, because the rule as written keeps them).`} **Regime-break check (1-Dec decision):** the own median since Apr-2024 is ${n1(OWN_POST)}x and over the last 12 months ${n1(OWN_12M)}x, against ${n1(OWN.med)}x for the full window. The multiple has drifted down as EBITDA expectations recovered rather than broken; we publish on the full window and show the shorter windows below, and flag the gap.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. UltraTech is included (as in the Shree Cement and JK Cement reports). Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}) and ACC (${pc1(evMove.ACC)}) for the Adani group restructuring, Orient (being merged into Ambuja), India Cements (UltraTech's subsidiary). Ramco itself (${pc1(evMove.RAMCOCEM)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, `Our ${MULT.base}x is at the top of the street's range`],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 5-9% since FY22 (Screener)`, 'Below the cost of capital: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : `market ₹${n0(STK.mv)} cr × 0.8 − book ₹${n0(STK.book)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model basis: Screener borrowings incl. leases less cash and investments at book, which include the group stakes at equity-accounted book). Minorities nil. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr + stakes`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; peaks in the weak-EBITDA years`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: Ramco's EPS has been depressed since FY23, which breaks the P/E rule. On EPS before exceptional items (land gains out, as §4 asks) the rule leaves out ${PEX.trough.join(', ')} but keeps FY26 and FY27E (EPS ₹11.0 and ₹${n1(F.eps[0])}), because the three years before them were troughs too; the median is then ${n1(PEX.med)}x, a measure of depressed EPS, not of value. We use reported EPS instead (the house function's basis, ${n1(FM.median)}x; our weekly version ${n1(PEOWN.med)}x, ${peTroughFy.join(', ')} out), × the cement P/E move (${pc1(SENSMV.pe)}; Nuvoco left out) = ${PEMULT.base}x Sep-28E EPS: ₹${n0(mv('pe').value)}. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% WACC, ${X.AS.dcf.terminalGrowth}% terminal growth and a ${X.AS.dcf.fadeMarginTo}% long-run margin also sits below the price. Both cross-checks say the market already pays for a recovery; the target rests on the EV/EBITDA history, which is high because EBITDA was weak. That is the main risk to our ${rating}.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Own median without the weak-EBITDA forward years (FY23, FY25)', `${n1(OWN_XWEAK)}x × ${k.toFixed(3)} → ${half(OWN_XWEAK * k)}x`, n0(atMult(half(OWN_XWEAK * k)))],
      ['Own window since Apr-2024 (regime-break check)', `${n1(OWN_POST)}x × ${k.toFixed(3)} → ${half(OWN_POST * k)}x`, n0(atMult(half(OWN_POST * k)))],
      ['Own window, last 12 months', `${n1(OWN_12M)}x × ${k.toFixed(3)} → ${half(OWN_12M * k)}x`, n0(atMult(half(OWN_12M * k)))],
      ['Ramco\'s own move instead of the sector\'s (not house practice)', withMv(evMove.RAMCOCEM), n0(atMult(half(OWN.med * (1 + evMove.RAMCOCEM / 100))))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), n0(atMult(half(OWN.med * (1 + SENSMV.big / 100))))],
      ['Southern-exposed peers only (UltraTech, Dalmia)', withMv(SENSMV.south), n0(atMult(half(OWN.med * (1 + SENSMV.south / 100))))],
      ['P/E-based sector move applied to EV/EBITDA', withMv(SENSMV.pe), n0(atMult(half(OWN.med * (1 + SENSMV.pe / 100))))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Group stakes at book instead of market less 20%', `−₹${n0(STK.adj.base)} cr`, n0(atMult(MULT.base) - Math.round(STK.adj.base / shares / 10) * 10)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target. Set incl. Ambuja and ACC and set without UltraTech give the same median (−25.2%).' } },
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
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'RAMCOCEM' ? '**Ramco**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. Ramco at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers; its trailing P/E is inflated by depressed EPS (and lowered by land gains).` } },
  ],
};

module.exports = { street, valuation };
