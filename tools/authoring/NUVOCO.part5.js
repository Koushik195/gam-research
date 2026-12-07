// Nuvoco report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and the CCD
// accretion; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median from 1-Dec-2021 (listing months
// skipped) × the cement move against the peers' medians over the same window (§4, §7c; set fixed in ULTRACEMCO.ctx.js).
const X = require('./NUVOCO.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_LIST, OWN_POST, OWN_12M, evByFy, evTroughFy, sectorMv, k, evMove, evMove5, peMove5, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, PE_SINCE, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, half, nd27, CCD_ADJ, BIG, EAST, atMult, EXCL, WIN_TXT } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = m => `${pc1(m)} → ${half(OWN.med * (1 + m / 100))}x`;
const kB = 1 + SENSMV.brk / 100, k12 = 1 + SENSMV.m12 / 100;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; five of six say Buy, on 8-9x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The stock rose from a ₹320 weekly close before the Q1 print to ₹349-356 in the second half of July (intraday gains of up to 16% were reported on 15-Jul-2026) and drifted back to ₹${n0(price)} by 30-Sep as Q2 costs rose. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Nuvoco' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and the CCDs**', `**${MULT.base}x**`, '**Sep-28E**', 'Cheap on EV per tonne, but a sub-par return business in a de-rated sector; margins assumed below Q1FY27'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple since Apr-2021, or since listing if later, leave out trough years, then apply the sector's move. **Which window applies:** Nuvoco listed on 23-Aug-2021, after Apr-2021, so the own window runs from listing; we skip the listing months (Aug-Nov 2021, when the stock traded on the IPO's after-effects at 500-560) and start on 1-Dec-2021. That is 4.8 years, nearly but not quite five, so under §7c it pairs with the peers' move against their medians over the same window rather than the standard five-year move; the two differ by a fraction of a point (${pc1(sectorMv)} vs ${pc1(SENSMV.five)}). The street values cement on EV/EBITDA, so we measure that: EV (35.72 cr shares at each weekly close + Screener borrowings incl. leases − cash − investments + minorities, i.e. the Vadraj CCDs from Mar-26, at the latest published balance sheet; Mar-21 debt less the ₹1,500 cr IPO fresh issue until the Mar-22 accounts were out) ÷ the next full year's EBITDA (realised for past years, our FY27E-28E for recent dates). ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No year is a trough under the rule: Nuvoco\'s EBITDA never fell below half its prior three-year peak (the worst, FY23 at ₹1,211 cr, was 81% of FY22\'s ₹1,504 cr). Its net losses came from depreciation and interest, not from EBITDA, so the trough rule on EBITDA does not bite and the turnaround rule (an EPS break) does not apply to the EV/EBITDA median.'} **Regime-break check (1-Dec decision):** the own median since Apr-2024 is ${n1(OWN_POST)}x and over the last 12 months ${n1(OWN_12M)}x, against ${n1(OWN.med)}x for the full window. The early window (Dec-2021 to Mar-2022, ~18x on the depressed FY23 EBITDA) lifts the median; the later windows are lower but paired with milder peer moves they give ${half(OWN_POST * kB)}x and ${half(OWN_12M * k12)}x. We publish on the rule as written and show these below.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history', `Forward EV/EBITDA ${WIN_TXT}, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}. From listing (no months skipped): ${n1(OWN_LIST)}x`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move (same window)', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their medians since 1-Dec-2021: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)} (five-year basis ${pc1(SENSMV.five)}). UltraTech is included. Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}) and ACC (${pc1(evMove.ACC)}) for the Adani restructuring, Orient (being merged into Ambuja), India Cements (UltraTech's subsidiary). Nuvoco itself (${pc1(evMove.NUVOCO)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, 'A little above ours; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 2-7% in FY22-26 (Screener)`, 'Supports a discount to peers; shown, not applied'],
    ], source: 'Screener.in prices and balance sheets; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model: Screener borrowings incl. leases + the CCDs at their ₹886 cr book value, less cash and investments). CCD accretion: ₹${n0(CCD_ADJ)} cr = ~₹1,085 cr owed at the committed IRRs by Sep-2027 less ₹886 cr book. Shares ${n1(X.shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − CCD accretion`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Dec-2021: median ${n1(OWN.med)}x, ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: Nuvoco's EPS was near zero or negative in FY21-FY25, so most of its P/E history is trough years under §4 (forward FY23 and FY25 are left out ${WIN_TXT}; what remains is ${n1(PE_SINCE.med)}x, propped up by 70-100x on FY24's ₹4 EPS; the house forwardMedian gives ${FM ? n1(FM.median) : 'n.a.'}x). EPS broke structurally upward in FY26 (₹0.61 → ₹10.06), so, as the turnaround rule prescribes, we start the P/E window at 1-Apr-2024: median ${n1(PEOWN.med)}x × the peers' P/E move over the same window (${pc1(SENSMV.pe)}; Ramco left out) = ${PEMULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)} = ₹${n0(mv('pe').value)}. That is above our target because small EPS growing fast earns a high P/E, not because the business is worth more: we keep P/E as a cross-check only. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% WACC, ${X.AS.dcf.terminalGrowth}% terminal growth and a ${X.AS.dcf.fadeMarginTo}% long-run margin is higher still: it credits ten years of 8% growth on capacity already bought, and includes a working-capital release the engine generates from Nuvoco's large non-debt liabilities (an engine limit). Both cross-checks sit above the price; the EV/EBITDA target sits just above it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Own window from listing (no months skipped)', `${n1(OWN_LIST)}x × ${k.toFixed(3)} → ${half(OWN_LIST * k)}x`, n0(atMult(half(OWN_LIST * k)))],
      ['Standard five-year peer move instead of same-window', withMv(SENSMV.five), n0(atMult(half(OWN.med * (1 + SENSMV.five / 100))))],
      ['Own window since Apr-2024, same-window peer move (regime-break check)', `${n1(OWN_POST)}x × ${kB.toFixed(3)} → ${half(OWN_POST * kB)}x`, n0(atMult(half(OWN_POST * kB)))],
      ['Own window, last 12 months, same-window peer move', `${n1(OWN_12M)}x × ${k12.toFixed(3)} → ${half(OWN_12M * k12)}x`, n0(atMult(half(OWN_12M * k12)))],
      ['Nuvoco\'s own move instead of the sector\'s (not house practice)', withMv(evMove.NUVOCO), n0(atMult(half(OWN.med * (1 + evMove.NUVOCO / 100))))],
      ['Set without UltraTech', withMv(SENSMV.exUltra), n0(atMult(half(OWN.med * (1 + SENSMV.exUltra / 100))))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), n0(atMult(half(OWN.med * (1 + SENSMV.big / 100))))],
      [`East-exposed names (${EAST.map(shortName).join(', ')})`, withMv(SENSMV.east), n0(atMult(half(OWN.med * (1 + SENSMV.east / 100))))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['CCDs at book (₹886 cr) instead of accreted value', `+₹${n0(CCD_ADJ)} cr`, n0(Math.round((ebSep * MULT.base - nd27) / X.shares / 5) * 5)],
      ['Q1FY27-like EBITDA per tonne (~₹1,070) in FY28-29E, our multiple', `+₹${n0(1070 - (X.bld[1].ept + X.bld[2].ept) / 2)}/t`, n0(atMult(MULT.base, ebSep + (1070 - (X.bld[1].ept + X.bld[2].ept) / 2) * (X.bld[1].vol + X.bld[2].vol) / 20))],
      ['CCI penalty paid in full (₹490 cr), not recovered', '−₹490 cr', n0(Math.round((SP.reduce((s, p) => s + p.value, 0) - 490) / X.shares / 5) * 5)],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the 1-Dec decision, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (incl. leases and the CCDs at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'NUVOCO' ? '**Nuvoco**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove5[p.symbol]), n1(p.evEbitda), pc1(evMove5[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021 (the same-window move from 1-Dec-2021 is in the derivation table). JSW Cement (listed Aug-2025) has no multi-year history. Nuvoco at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
