// Sarda Energy & Minerals report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E;
// P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel-plus-power move vs
// five-year medians (§4, §7c); the post-SKS window is a sensitivity row (GAM decision 1-Dec-2026 on regime breaks).
const X = require('./SARDAEN.ctx');
const { D, F, n0, n1, pc, pc1, price, mv, OWN, POST, PRE, POSTMULT, POSTBEAR, kB, evByFy, sectorMv, k, evMove, peMove, evMoveB, PEERS, USED, USED_S, POWER, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nc27, MINOR, atMult, segSep, C } = X;
const dt = s => s.split('-').reverse().join('-');
const H = ST[0];
const mvList = (list, m = evMove) => list.map(s => `${shortName(s)} ${pc1(m[s])}`).join(', ');
const at = (m, eb, nc) => n0(atMult(m, eb, nc));
// Illustrative two-part view: steel peers' and power peers' own trailing multiples at the 30-Sep close (medians)
const medP = list => X.medOf(list.map(s => X.P[s].evEbitda));
const mSteel = half(medP(USED_S)), mPower = half(medP(POWER));
const bridgeSep = -X.sep(F.unalloc);
const twoPart = X.r5(((segSep.steel + segSep.ferro) * mSteel + segSep.power * mPower - bridgeSep * (mSteel + mPower) / 2 + nc27 - MINOR) / shares);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one verifiable target, ₹${n0(medTp)} (HDFC Securities, Apr-2026); coverage is thin`,
  blocks: [
    { p: `Only one fundamental target stood on ${ASOF_TXT} that we could verify from the broker's own note: HDFC Securities' retail research desk, Buy, base case ₹${n0(H.tp)} (11x FY28E EV/EBITDA) and bull case ₹${n0(H.bullTp)} (12x), written on 12-Apr-2026 at a price of ₹${H.priceAtNote}, before the Q4FY26 and Q1FY27 results. ₹${n0(medTp)} is ${pc((medTp / price - 1) * 100)} against the ${ASOF_TXT} close of ₹${n1(price)}. The note values the whole company on one EV/EBITDA multiple; it has no sum of the parts and no capex for the second power plant. ${D.street.notCounted.join(' ')} We found no institutional research. A one-broker "consensus" is not a consensus: treat the street number as one opinion.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Company filings and calls as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus net cash gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Sarda Energy' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA plus net cash**', `**${MULT.base}x**`, '**Sep-28E**', 'A good asset bought cheaply; flat earnings to FY31; the price pays a multiple the stock never had before the deal'] },
    ], source: 'HDFC Securities note (broker\'s own PDF); GAM Research' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA, so we measure that: EV (price × 35.24 cr shares + borrowings − cash − investments at book) divided by the next full year's consolidated EBITDA (Screener; our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. No year is a trough. **Flag: a regime break.** Before the SKS Power deal closed (21-Aug-2024) Sarda was a steel and ferro-alloy company and traded at 3-7x forward EBITDA (median ${n1(PRE.med)}x, ${PRE.n} weeks); since then, with two-thirds of profit from power, at 8-10x (median ${n1(POST.med)}x, ${POST.n} weeks). This is a change of business mix and a re-rating, not a turnaround from losses, so under the house rule for regime breaks we publish on the rule as written and show the post-deal window, paired with the peers' move over the same window, as a sensitivity row. **It gives ${POSTMULT}x and ₹${at(POSTMULT)}, which would be a HOLD.** Readers who believe the market will keep valuing Sarda as a power company should use that row; we explain below why we think the full window is not unfair.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). No trough years. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Sarda is steel and power, so the set is both. Trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${mvList(USED)}; median ${pc1(sectorMv)}. Excluded as distorted (as in our JSW Steel report): Jindal Steel (${pc1(evMove.JINDALSTEL)}) and Lloyds Metals (${pc1(evMove.LLOYDSME)}). Sarda itself (${pc1(evMove.SARDAEN)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)}), which sits in the pre-deal years`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime-break check (sensitivity)', `Since 1-Sep-2024: median ${n1(POST.med)}x × peers' move vs their medians since then (${mvList(USED, evMoveB)}; median ${pc1(SENSMV.post)})`, `${POSTMULT}x → ₹${at(POSTMULT)}`],
      ['6. Street multiple', '11x FY28E (HDFC Securities), 12x bull', 'Above anything in the stock\'s history before 2025; shown, not applied'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12% cost of equity, falling as capital goes into projects that earn from FY31`, 'Does not argue for a premium; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(Math.abs(p.metric))} cr Sep-28E` : p.adj ? 'Book value, Mar-2026' : `₹${n0(p.metric)} cr`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', `Consolidated EBITDA ₹${n0(ebSep)} cr`, '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. One multiple on every segment and on the bridge = ${MULT.base}x consolidated EBITDA. Net cash at Sep-27E = ½ Mar-27E + ½ Mar-28E; loans to related parties (₹425 cr, ₹12 a share) are not counted. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr + net cash ₹${n0(nc27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-33E, discount rate {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: ${n1(PRE.med)}x before SKS, ${n1(POST.med)}x after; median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Post-SKS window (sensitivity)', 'HDFC Securities target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), atMult(POSTMULT), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**Why the full window is not unfair, and what the cross-checks say.** Two-thirds of Sarda's EBITDA is power, but it is not utility power: until FY27 most of it was sold at daily exchange prices, one plant earns most of it, and a third of EBITDA is still steel and alloys. The low multiples of 2021-23 priced a commodity business; today's 8-10x prices a contracted utility with growth. The truth sits between, and so does ${MULT.base}x. The cross-checks agree in direction. **P/E:** own forward P/E since Apr-2021 has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the same set's P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}. **DCF:** ₹${n0(mv('dcf').value)}, with ~₹10,000 cr of capex over FY27-FY32, revenue growth rising to 12% and margins to 36% as the second plant starts, and full tax charged; counting the SKS tax shield would add to it, but we cannot size it. All three sit below the price.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Post-SKS window since Sep-2024 × same-window peer move (regime-break row)', `${n1(POST.med)}x × ${kB.toFixed(3)} → ${POSTMULT}x`, at(POSTMULT)],
      ['Post-SKS window, bear at its 25th percentile', `${n1(POST.p25)}x × ${kB.toFixed(3)} → ${POSTBEAR}x`, at(POSTBEAR)],
      ['Steel peers only / power peers only', `${pc1(SENSMV.steel)} → ${half(OWN.med * (1 + SENSMV.steel / 100))}x / ${pc1(SENSMV.power)} → ${half(OWN.med * (1 + SENSMV.power / 100))}x`, `${at(half(OWN.med * (1 + SENSMV.steel / 100)))} / ${at(half(OWN.med * (1 + SENSMV.power / 100)))}`],
      ['Two parts at peers\' trailing multiples today (illustration)', `Steel and ferro alloys at ${mSteel}x (median of JSW Steel, Tata Steel, SAIL, Jindal Stainless), power at ${mPower}x (median of NTPC, JSW Energy, CESC)`, n0(twoPart)],
      ['Street multiple: 11x (HDFC Securities)', '11x on our EBITDA', at(11)],
      ['No expansion capex in FY28E (as the broker assumes)', `Net cash at Sep-27E +₹400 cr`, at(MULT.base, ebSep, nc27 + 400)],
      ['Loans to related parties counted as cash', '+₹425 cr', at(MULT.base, ebSep, nc27 + 425)],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the house rule for regime breaks, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x. With the post-SKS multiple (${POSTMULT}x) on bull EBITDA the value would be ~₹${n0(X.r5(((X.SC.bull.blend.methods[0].value * shares - nc27 + MINOR) / MULT.bull * POSTMULT + nc27 - MINOR) / shares))} (on base-case net cash).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr (power ${F.seg.power.adjEbitda.map(n0).join(' / ')} cr); ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x (the stock's own 25th percentile, from the pre-deal years).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-33E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash at Mar-27E (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = cost of equity 12.2% (beta 0.95). The explicit years carry the build-out of the second 600 MW, so nearly all the value is in the terminal year: treat the DCF as a rough check.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel and power peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SARDAEN' ? '**Sarda Energy**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Sarda at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
