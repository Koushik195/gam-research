// JK Lakshmi Cement report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E; P/E
// and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the cement move vs five-year
// medians (§4, §7c; set fixed in ULTRACEMCO.ctx.js).
const X = require('./JKLAKSHMI.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_POST, OWN_12M, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, half, nd27, BIG, MID, atMult, EXCL } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = m => `${pc1(m)} → ${half(OWN.med * (1 + m / 100))}x`;
const at = m => n0(atMult(half(m)));
const pos = ST.filter(s => /Buy|Add|Accum/.test(s.rating)).length;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; ${pos} of ${ST.length} say Buy, on 9-10x FY28E EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The brokers wrote with the stock at ₹566-573; it fell 14% over the next eight weeks while ICRA cut its demand forecast and prices stayed flat. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values JK Lakshmi' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Ordinary assets at a low price; street-like EBITDA, a lower multiple than the street, and net debt taken a year ahead'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values cement on EV/EBITDA, so we measure that: EV (market value on the share count of the day: 11.77 cr until the merger shares were allotted in Aug-2025, 12.41 cr after; plus consolidated net debt incl. leases from the latest published balance sheet on Screener's basis; plus UCWL's minorities at book before the merger) ÷ the next full year's consolidated EBITDA (actuals for past years, our estimates for FY27-28E), on every weekly close. ${evTroughFy.length ? evTroughFy.join(', ') + ' are left out as trough years.' : 'No year is a trough under the rule (forward EBITDA below half the best of the prior three years): FY25\'s ₹864 cr was 82% of the FY24 peak.'} The sector factor is the median move of the nine-name cement set fixed in the UltraTech report, with JK Lakshmi itself left out. We do not blend in JK Lakshmi's own de-rating (${pc1(evMove.JKLAKSHMI)}) or add anything for growth or returns.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: Ambuja (${pc1(evMove.AMBUJACEM)}), ACC (${pc1(evMove.ACC)}) and Orient (Adani restructuring), India Cements (UltraTech subsidiary); JSW Cement has no five-year history`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
      ['6. Where it trades', `${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers at ₹${n0(price)}; trailing EV/EBITDA ${pc1(evMove.JKLAKSHMI)} vs its own five-year median`, 'Below every yardstick above'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 10-12% in FY25-26 (Screener)`, 'Below the cost of equity: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets (FY20-FY26); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : `₹${n0(-p.metric)} cr net debt`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model basis: Screener borrowings incl. leases less cash, bank balances and investments at book). No minorities after the UCWL merger (−₹2.5 cr at Mar-26). Shares ${n1(X.shares)} cr. The ₹130 cr Assam claim is neither added nor written off. Unrounded value ₹${n1(SP.reduce((s, p) => s + p.perShare, 0))}; the engine rounds to the nearest ₹5.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: the own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough year'}) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the cement P/E move (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out because their trailing EPS is trough-depressed) = ${PEMULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}: ₹${n0(mv('pe').value)}. The DCF (WACC {{dcf.ke|n1}}%, terminal growth ${X.AS.dcf.terminalGrowth}%, margin fading to 15%) gives ₹${n0(mv('dcf').value)}, but {{dcf.tvShare|pct}} of its value is the terminal value because free cash flow is negative in all three forecast years. Both sit above the target; neither is weighted. **The warning in the other direction** is the recent history: over the last 12 months the own forward multiple had a median of only ${n1(OWN_12M)}x, and on that window the value would be ~₹${at(OWN_12M * k)}, below the price. The house rule uses the five-year window; we flag that the BUY depends on it.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, at(OWN.med)],
      ['JK Lakshmi\'s own move instead of the sector\'s (not house practice)', withMv(evMove.JKLAKSHMI), at(OWN.med * (1 + evMove.JKLAKSHMI / 100))],
      ['Set without UltraTech', withMv(SENSMV.exUltra), at(OWN.med * (1 + SENSMV.exUltra / 100))],
      ['Set incl. Ambuja and ACC', withMv(SENSMV.withAdani), at(OWN.med * (1 + SENSMV.withAdani / 100))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), at(OWN.med * (1 + SENSMV.big / 100))],
      [`Mid-sized names only (${MID.map(shortName).join(', ')})`, withMv(SENSMV.mid), at(OWN.med * (1 + SENSMV.mid / 100))],
      ['Own window since Apr-2024 (regime-break check)', `${n1(OWN_POST)}x × ${k.toFixed(3)} → ${half(OWN_POST * k)}x`, at(OWN_POST * k)],
      ['Own window, last 12 months (flagged: the stock de-rated in FY27)', `${n1(OWN_12M)}x × ${k.toFixed(3)} → ${half(OWN_12M * k)}x`, at(OWN_12M * k)],
      [`Street-like multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Net debt at today\'s level (Mar-26) instead of Sep-27E', `₹${n0(X.nd26)} cr instead of ₹${n0(nd27)} cr`, n0(Math.round((ebSep * MULT.base - X.nd26) / X.shares / 5) * 5)],
      ['₹130 cr Assam claim written off (pre-tax)', 'Net debt +₹130 cr', n0(Math.round((ebSep * MULT.base - nd27 - 130) / X.shares / 5) * 5)],
      ['EBITDA per tonne ₹50 lower in FY28-29E, our multiple', `Sep-28E EBITDA −₹${n0(50 * (X.bld[1].vol + X.bld[2].vol) / 20)} cr`, n0(atMult(MULT.base, ebSep - 50 * (X.bld[1].vol + X.bld[2].vol) / 20))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (treasury and investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JKLAKSHMI' ? '**JK Lakshmi**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW Cement (listed Aug-2025) has no five-year history. JK Lakshmi's 15.9x here is Screener's trailing P/E on the 12 months to Jun-2026 before exceptional items (profit ₹384 cr); the 14.8x on the cover is on FY26 EPS. JK Lakshmi at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
