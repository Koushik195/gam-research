// Ambuja report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and minorities at book;
// P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the cement move vs five-year
// medians (§4, §7c); the post-takeover window (regime break, 1-Dec decision) is a sensitivity row.
const X = require('./AMBUJACEM.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, OWN_PRE, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, EXCL, SENSMV, shortName,
  MULT, POSTMULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, NCI, MERGE, BIG, atMult, SH_NOW } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'AMBUJACEM' ? '' : EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const mvRow = (label, move) => [label, `${pc1(move)} → ${half(OWN.med * (1 + move / 100))}x`, n0(atMult(half(OWN.med * (1 + move / 100))))];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)} (post-Q1 ₹${n0(medPost)}); 14-16x FY28E EBITDA; a split house`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); post-Q1 median ₹${n0(medPost)} (${POSTQ1.length} notes). ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Ambuja' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Cost programme real but unproven in margins; the sector has de-rated and we apply that'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values cement on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases + minorities at book + the promoters' unconverted warrants at intrinsic value − cash and bank deposits − investments, at the latest published balance sheet) divided by the next full year's consolidated EBITDA (CY2022 = the 15-month FY23 × 12/15; FY25 normalised for ₹964 cr of one-time grants; our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. The share count steps up with the warrant conversions (Mar/Apr-2024), the Adani Cementation merger (FY26) and the Sanghi allotment (Apr-2026). ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No year is a trough under the rule: the weakest forward year, CY2022 (₹4,098 cr annualised), was two-thirds of CY2021.'}` },
    { p: `**Regime break, flagged.** The window mixes two companies: Holcim's Ambuja (to 15-Sep-2022; median ${n1(OWN_PRE)}x) and the Adani roll-up (median ${n1(OWN_POST)}x), which was re-rated on the takeover and then absorbed Sanghi, Penna and Orient. Under GAM Research's house rule for regime breaks we publish on the rule as written and show the post-break window, paired with the peers' move over the same window (${pc1(SENSMV.post)}), as a sensitivity: it gives ${n1(OWN_POST)}x × ${(1 + SENSMV.post / 100).toFixed(3)} = ${n1(OWN_POST * (1 + SENSMV.post / 100))}x → **${POSTMULT}x, the same as the base**. Acquisitions shift both sides of the ratio (EBITDA and EV come in together), so we make no further adjustment.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${X.OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${n1(OWN.rep)}x on reported FY25 EBITDA). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: Ambuja itself (${pc1(evMove.AMBUJACEM)}), its subsidiaries ACC (${pc1(evMove.ACC)}) and Orient (${pc1(evMove.ORIENTCEM)}), being merged into it and priced off Ambuja, and India Cements (UltraTech's subsidiary). UltraTech is included as a clean peer`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (sensitivity)', `Post-takeover window since 16-Sep-2022: ${n1(OWN_POST)}x × the peers' same-window move ${pc1(SENSMV.post)}`, `${POSTMULT}x (same)`],
      ['6. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12% cost of equity; ROCE 6% in FY26 (Screener)`, 'Argues against a premium; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; company cash (Q4FY24-Q4FY26 presentations); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt (negative = net cash)` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (incl. ₹811 cr of bank deposits Screener files in other assets). Minorities ₹${n0(NCI)} cr at Mar-26 book. Working-capital correction: Screener files minorities inside other liabilities, so the engine's working capital releases ₹${n0(X.WC_FIX)} cr of cash that does not exist by Sep-27E; reversed. Shares ${n1(shares)} cr (post-Sanghi).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − minorities ± net debt`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', `FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%`, '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x (Holcim era ${n1(OWN_PRE)}x, Adani era ${n1(OWN_POST)}x)`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; company cash; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS to owners before one-offs (MOFSL adjusted EPS; ${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough year under the rule'}) has a median of ${n1(PEOWN.med)}x (${n1(PEOWN.rep)}x on reported EPS; the house function on Screener's EPS gives ${n1(FM.median)}x); × the cement P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. That figure is high because the P/E history is inflated: adjusted EPS halved from ₹14.5 (CY21) to ₹7.9 (FY26) while the price held up on the takeover premium; we give it little weight. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% discount rate, ${X.AS.dcf.terminalGrowth}% terminal growth and an ${X.AS.dcf.fadeMarginTo}% long-run margin says today's price already needs margins above the last three years'. EV/EBITDA, the street's method, sits between the two.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Regime break: own window since 16-Sep-2022 × same-window peer move', `${n1(OWN_POST)}x × ${(1 + SENSMV.post / 100).toFixed(3)} → ${POSTMULT}x`, n0(atMult(POSTMULT))],
      ['Holcim-era window only (Apr-2021 to Sep-2022) × move', `${n1(OWN_PRE)}x × ${k.toFixed(3)} → ${half(OWN_PRE * k)}x`, n0(atMult(half(OWN_PRE * k)))],
      ['Reported FY25 EBITDA in the history (incl. ₹964 cr grants)', `${n1(OWN.rep)}x × ${k.toFixed(3)} → ${half(OWN.rep * k)}x`, n0(atMult(half(OWN.rep * k)))],
      mvRow('Nine-name set used for UltraTech (without UltraTech)', SENSMV.exUltra),
      mvRow('Set incl. ACC and Orient', SENSMV.withSubs),
      mvRow(`Large names only (${BIG.map(shortName).join(', ')})`, SENSMV.big),
      mvRow('P/E-based sector move applied to EV/EBITDA', SENSMV.pe),
      mvRow('Ambuja\'s own move instead of the sector\'s (not house practice)', evMove.AMBUJACEM),
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Merged basis: ACC and Orient folded in (no minorities, +32.6 cr shares)', `${n1(SH_NOW)} → ${n1(SH_NOW + MERGE.newShares)} cr shares`, n0(atMult(MULT.base, ebSep, 0, SH_NOW + MERGE.newShares))],
      ['Minorities at 30-Sep market value instead of book', `₹${n0(NCI)} cr → ₹${n0(MERGE.mktNci)} cr`, n0(atMult(MULT.base, ebSep, MERGE.mktNci))],
      ['Cost target kept in full: +₹100/t on FY28-29E', `Sep-28E EBITDA +₹${n0(100 * (X.bld[1].vol + X.bld[2].vol) / 20)} cr`, n0(atMult(MULT.base, ebSep + 100 * (X.bld[1].vol + X.bld[2].vol) / 20))],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the house rule for regime breaks, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate = cost of equity (Ambuja has no bank debt). The DCF does not deduct minorities (~₹${n0(NCI / shares)} a share) and its FY27-28E cash flow includes the working-capital artifact (~₹${n0(X.WC_FIX / shares)} a share), both of which would lower it further.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'AMBUJACEM' ? '**Ambuja**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. Ambuja at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers (EV with minorities at book).` } },
  ],
};

module.exports = { street, valuation };
