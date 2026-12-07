// UltraTech report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and minorities,
// plus the Star Cement stake; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 ×
// the cement move vs five-year medians (§4, §7c).
const X = require('./ULTRACEMCO.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27, NCI, STAR, BIG } = X;
const r10 = v => Math.round(v / 10) * 10;
const atMult = (m, eb = ebSep) => n0(r10((eb * m - nd27 - NCI + STAR.adj.base) / shares));
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; almost everyone says Buy, on 17-22x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)})${medPost ? `; post-Q1 median ₹${n0(medPost)} (${POSTQ1.length} notes)` : ''}. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values UltraTech' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Best franchise in the sector, steady per-tonne margins; the sector has de-rated and we apply that'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values cement on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases + minorities − cash − investments, at the latest published balance sheet) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close, with the share count rising by the Kesoram allotment in Mar-2025. ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No year is a trough under the rule: UltraTech\'s weakest year, FY23 (fuel spike), had EBITDA of ₹10,620 cr, 8% below FY21-22, far above the half-of-peak line.'} Acquisitions shift both sides of the ratio (India Cements and Kesoram added EBITDA and debt or shares in FY25); the effects roughly offset, so we make no adjustment.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}) and ACC (${pc1(evMove.ACC)}) for the Adani group restructuring, Orient (being merged into Ambuja), India Cements (our subsidiary). UltraTech itself (${pc1(evMove.ULTRACEMCO)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~11.6% cost of equity; ROCE 11-15% in FY22-26 (Screener)`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E, after the ₹7,072 cr FY26 dividend paid in Aug-2026, investments at book. Star Cement: ${STAR.shares.toFixed(2)} cr shares at ₹${(STAR.mv / STAR.shares).toFixed(2)} less 20%, minus its ₹${n0(STAR.book)} cr book value already in net debt. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n0(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ${X.AS.dcf.terminalGrowth}%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough year'}) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the cement P/E move (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out, with them ${pc1(SENSMV.peAll)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% discount rate, ${X.AS.dcf.terminalGrowth}% terminal growth and a ${X.AS.dcf.fadeMarginTo}% long-run margin says the price needs either a lower discount rate or margins above history. All three methods land near or below the price: the market pays for UltraTech's quality at a time when it pays less for cement generally.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, atMult(half(OWN.med))],
      ['Set incl. Ambuja and ACC', `${pc1(SENSMV.withAdani)} → ${half(OWN.med * (1 + SENSMV.withAdani / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withAdani / 100)))],
      [`Large independents only (${BIG.map(shortName).join(', ')})`, `${pc1(SENSMV.big)} → ${half(OWN.med * (1 + SENSMV.big / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.big / 100)))],
      ['P/E-based sector move applied to EV/EBITDA', `${pc1(SENSMV.pe)} → ${half(OWN.med * (1 + SENSMV.pe / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.pe / 100)))],
      ['UltraTech\'s own move instead of the sector\'s (not house practice)', `${pc1(evMove.ULTRACEMCO)} → ${half(OWN.med * (1 + evMove.ULTRACEMCO / 100))}x`, atMult(half(OWN.med * (1 + evMove.ULTRACEMCO / 100)))],
      ['Own window since Apr-2024 (acquisition phase)', `${n1(OWN_POST)}x × ${k.toFixed(3)} → ${half(OWN_POST * k)}x`, atMult(half(OWN_POST * k))],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, atMult(D.street.streetLike)],
      ['Management\'s ₹1,400/t for FY29E (EBITDA +~₹1,500 cr on Sep-28E)', '+₹75/t on FY28E, +₹75/t on FY29E', atMult(MULT.base, ebSep + 75 * (X.bld[1].vol + X.bld[2].vol) / 20)],
      ['Minorities at India Cements\' market value (₹2,340 cr) instead of book', `+₹${n0(NCI - 2340)} cr`, n0(r10((ebSep * MULT.base - nd27 - 2340 + STAR.adj.base) / shares))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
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
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet). The DCF does not deduct minorities (~₹140 a share).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'ULTRACEMCO' ? '**UltraTech**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. UltraTech at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
