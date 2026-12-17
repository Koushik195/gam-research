// Welspun Living report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and
// minorities; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the textile
// set's move vs five-year medians (PLAYBOOK §4, §7c; set fixed in ALOKINDS.ctx.js).
const X = require('./WELSPUNLIV.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, mv, OWN, OWN_12M, OWN_STRICT, evByFy, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, HT, SENSMV, SENS, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, nd27, atMult, rawAt, TP, need, RAWMULT, ratingFor, up } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (s === 'WELSPUNLIV' ? '' : EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? '' : s === 'PAGEIND' ? ' (sensitivity only)' : ' (home-textile sub-set, sensitivity only)');
const row = (name, what, m) => [name, what, n0(atMult(m)), pc(up(atMult(m))), ratingFor(up(atMult(m)))];
const pos = ST.filter(s => /Buy/.test(s.rating)).length, below = ST.filter(s => s.tp < price).length;
const byFy = Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x (EBITDA ${n0(v.toPeak * 100)}% of prior peak)`).join(', ');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; ${pos} of ${ST.length} say Buy, but ${below} of the ${ST.length} targets are now below the price`,
  blocks: [
    { p: `Five brokers had dated targets standing on ${ASOF_TXT}: ₹${ST.map(s => s.tp).sort((a, b) => a - b).join(', ')}. Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the close of ₹${n0(price)}). Three of them wrote in the days after the Q1FY27 results, with the stock near ₹160; it has risen about 40% since. Only Jefferies (9-Sep, ₹260) wrote after most of the rise. ${D.street._note.split('. ').slice(1).join('. ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { p: `**A note on one source.** ${D.conflicts[0]}` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA, and the answer depends on how the trough years are treated`,
  blocks: [
    { h: 'How the street values Welspun Living' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'A real recovery, already in the price; margin below the street; multiple from the stock\'s own history and the sector\'s move'] },
    ], source: 'Broker notes and dated press reports of them, listed in deep.json; n.d. = not disclosed in what we could read' } },
    { p: `${D.street.method} We apply it through a sum of parts with one operating line, so that net debt and minorities are explicit.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. We measure EV (market value on the share count of the day, plus net debt including leases from the latest published balance sheet on Screener's basis, plus minorities at book) ÷ the next full year's operating profit before other income (actuals for past years, our estimates for FY27-28E), on every weekly close. The rule calls a year a trough when its EBITDA is below half the best of the prior three years. **No year qualifies: FY23 was at 55% and FY26 at 58%.** Both therefore stay in, and in both the multiple was about 20x because the market looked through the bad year. That lifts the median. We publish on the rule as written and show what the stricter readings give.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n2(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). By forward year: ${byFy}`, `Starting point ${n2(OWN.med)}x`],
      ['2. Sector move', `Textile peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: ${EXCL.map(s => `${shortName(s)} (${pc1(evMove[s])})`).join(', ')}; Welspun Living itself (${pc1(evMove.WELSPUNLIV)}, on trough trailing EBITDA)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n2(OWN.med)}x × ${k.toFixed(3)} = ${n2(RAWMULT)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the same multiple on higher earnings. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', 'MOFSL 12x FY28E EV/EBITDA; Jefferies 14x one-year forward (as reported); Arihant 20x FY29E P/E', 'Ours is at the top of the street\'s range'],
      ['6. Where it trades', `${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers at ₹${n0(price)}; the price needs ${n1(need.mult)}x Sep-28E EBITDA`, 'At our multiple, near enough'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a {{dcf.ke|n1}}% cost of equity`, 'Returns do not argue for a premium: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets (FY20-FY26); GAM estimates of FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      [SP[0].name, `₹${n0(SP[0].metric)} cr Sep-28E EBITDA (½ FY28E + ½ FY29E)`, `${SP[0].mult}x`, n0(SP[0].value), n1(SP[0].perShare)],
      [SP[1].name, `₹${n0(-SP[1].metric)} cr`, '–', n0(SP[1].value), n1(SP[1].perShare)],
      [SP[2].name, 'Balance sheet, Mar-2026', '–', n0(SP[2].value), n1(SP[2].perShare)],
      { hl: true, cells: ['**Equity value / target (rounded to ₹5)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E on the model's basis (Screener borrowings including leases, less cash and investments at book). Shares ${X.SH} cr after the June 2026 buyback.` } },
    { callout: `**Rounding, stated plainly.** Unrounded, ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} a share (${pc1(TP.upUnrounded)} vs the price); the engine rounds that to ₹${n0(TP.rounded)} (${pc1(TP.upRounded)}). The unrounded multiple is ${n2(RAWMULT)}x, which gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}; ₹${n0(TP.atRawMultRounded)} rounded). All three are ${TP.ratingRawMult} (the band is −5% to +15%): **the rating does not turn on the rounding of the target or of the multiple.** It would be BUY below ₹${n0(X.buyBelow)} and SELL above ₹${n0(X.sellAbove)}; the multiple would have to fall below ${n1(need.holdMult)}x for SELL or rise above ${n1(need.buyMult)}x for BUY.` },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities ₹61 cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, cost of equity {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us: both are below the target, and we say so.** P/E: the own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.join(', ')} left out as trough years, because EPS did fall below half the prior peak) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the textile P/E move (${pc1(SENSMV.pe)}) = ${PEMULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}: ₹${n0(mv('pe').value)}. The DCF (cost of equity {{dcf.ke|n1}}%, terminal growth ${X.AS.dcf.terminalGrowth}%, margin settling at ${X.AS.dcf.fadeMarginTo}%) gives ₹${n0(mv('dcf').value)}; a business earning a 12-14% ROE against a {{dcf.ke|n1}}% cost of equity is not worth much above book on cash flows, and book is ₹${n0(X.C.balanceSheet.mar26.netWorthOwners / X.SH)} a share. Neither is weighted. The same trough years that the P/E rule removes stay in the EV/EBITDA median; that asymmetry is why EV/EBITDA gives the higher answer.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value (₹)', 'vs CMP', 'Rating it implies'], wide: [0, 1], rows: [
      row('Unrounded multiple', `${n2(RAWMULT)}x`, RAWMULT),
      row('Own median only, no sector move', `${n2(OWN.med)}x → ${SENS.ownOnly}x`, SENS.ownOnly),
      row('Stricter trough line (60% of prior peak instead of 50%): FY23 and FY26 out', `${n2(OWN_STRICT)}x × ${k.toFixed(3)} → ${SENS.strict}x`, SENS.strict),
      row('Own window, last 12 months, with the peers\' move over the same window (flagged)', `${n2(OWN_12M)}x × ${(1 + SENSMV.m12 / 100).toFixed(3)} → ${SENS.m12}x`, SENS.m12),
      row(`Home-textile sub-set as the sector (${HT.map(shortName).join(', ')})`, `${pc1(SENSMV.ht)} → ${SENS.ht}x`, SENS.ht),
      row('Set with Page Industries', `${pc1(SENSMV.withPage)} → ${SENS.withPage}x`, SENS.withPage),
      row('All seven names incl. RSWM and Indo Rama', `${pc1(SENSMV.all7)} → ${SENS.all7}x`, SENS.all7),
      row('MOFSL\'s multiple', '12x', SENS.mofsl),
      row('Jefferies\' multiple (as reported)', '14x', SENS.jef),
      ['MOFSL\'s FY28E EBITDA (₹1,654 cr) at our multiple', `EBITDA +₹${n0(1654 - ebSep)} cr vs our Sep-28E`, n0(atMult(MULT.base, 1654)), pc(up(atMult(MULT.base, 1654))), ratingFor(up(atMult(MULT.base, 1654)))],
      ['Margin one point lower in FY28-29E, our multiple', `Sep-28E EBITDA −₹${n0((F.sales[1] + F.sales[2]) / 200)} cr`, n0(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200)), pc(up(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200))), ratingFor(up(atMult(MULT.base, ebSep - (F.sales[1] + F.sales[2]) / 200)))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { callout: `**Flag for the method review.** The HOLD rests on the rule as written. Five of the alternative readings above give a value below ₹${n0(price * 0.95)}, which would be SELL: the stricter trough line, the last-12-months window, the own median alone, the home-textile sub-set and MOFSL's 12x. The cause is the same in each: the stock's history includes two years (FY23, FY26) in which EBITDA fell by 39-45% and the multiple on that depressed EBITDA was about 20x, and those years just miss the 50% trough line. A reader who thinks they should be excluded should read this report as SELL at about ₹${n0(atMult(SENS.strict))}. In line with the 1-Dec decision on breaks in a stock's own history, we publish on the rule and flag it.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; margin ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')}; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (cash and investments at book inside)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate: risk-free 6.5% + beta 0.95 × equity premium 6% (see the Assumptions sheet). The cross-check table shows the DCF value rolled to the same date as the target.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Textile peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'WELSPUNLIV' ? '**Welspun Living**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Welspun Living's trailing P/E (${n1(PEERS[0].pe)}x) and EV/EBITDA (${n1(PEERS[0].evEbitda)}x) are on the 12 months to Jun-2026, which include three quarters under the 50% duty; the 105x in the cover table is on FY26 EPS; on our numbers it is at ${n1(X.fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA.` } },
  ],
};

module.exports = { street, valuation };
