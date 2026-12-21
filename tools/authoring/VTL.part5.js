// Vardhman Textiles report, part 5: the street and the valuation (EV/EBITDA on Sep-28E plus net cash at Sep-27E less
// minorities; P/E and DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × the textile
// set's move vs five-year medians (PLAYBOOK §4, §7c; set fixed in ALOKINDS.ctx.js; Welspun Living left out as in KPRMILL).
const X = require('./VTL.ctx');
const { D, F, n0, n1, n2, pc, pc1, price, mv, OWN, OWN_12M, OWN_STRICT, evByFy, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, OUT, SENSMV, SENS, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, LIVE, medTp, ASOF_TXT, fwdEvNow, fwdEv27, nc27, atMult, TP, need, RAWMULT, ratingFor, up, VSSL, mofslEb28, SH, NCI } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (left out: trough earnings)' : OUT.includes(s) ? ' (outside the set: loss years)' : s === 'PAGEIND' ? ' (sensitivity only)' : '');
const rowV = (name, what, v) => [name, what, n0(v), pc(up(v)), ratingFor(up(v))];
const row = (name, what, m) => rowV(name, what, atMult(m));
const byFy = Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x (EBITDA ${n0(v.toPeak * 100)}% of the best of the prior three years${v.trough ? ': trough, left out' : ''})`).join(', ');
const CS = D.street.consensus, dM = (F.sales[1] + F.sales[2]) / 200;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: one live target we could read, ₹${n0(medTp)} (Motilal Oswal, Neutral), cut twice in fourteen weeks`,
  blocks: [
    { p: `${D.street._note} The one standing target, ₹${n0(medTp)}, is ${pc((medTp / price - 1) * 100)} from the close of ₹${n2(price)}. We use it as the street median and say plainly that it is a sample of one. The six-analyst average of ₹${CS.avgTp} (range ₹${CS.low}-${CS.high}, ${dt(CS.date)}) is ${pc((CS.avgTp / price - 1) * 100)} from the price.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
    { p: `**Conflicts between sources.** ${D.conflicts[0]} ${D.conflicts[4]}` },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA, and the BUY rests on the sector's re-rating`,
  blocks: [
    { h: 'How the street values Vardhman' },
    { exhibit: { type: 'table', title: 'Broker targets we could read, newest first (only the first is standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker + (s.current ? '' : ' (superseded or stale)'), dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA plus net cash less minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'A stronger spinning industry and a peak year in FY27; margin below the street after that; multiple from the stock\'s own history and the sector\'s move'] },
    ], source: 'Broker notes and dated summaries of them, listed in deep.json; n.d. = not disclosed in what we could read' } },
    { p: `${D.street.method} We apply it through a sum of parts with one operating line, so that net cash and minorities are explicit. One difference from Motilal Oswal: it deducts loans less cash (₹672 cr) and gives the ₹1,828 cr investment book no value; we count investments at book, in the target and in every year of the history the multiple comes from, so the two are consistent.` },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. We measure EV (market value on shares outside the group, plus borrowings less cash and investments from the latest published balance sheet on Screener's basis, plus minorities at book) ÷ the next full year's operating profit before other income (actuals for past years, our estimates for FY27-28E), on every weekly close. A year is a trough when its EBITDA is below half the best of the prior three years. **FY24 qualifies** (₹973 cr, 43% of FY22's ₹2,274 cr), so the 53 weeks that looked forward to it are left out. FY23 (58%) and FY25 (56%) stay in.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points after leaving out the trough year: median ${n2(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; ${n2(OWN.all)}x with the trough year in). By forward year: ${byFy}`, `Starting point ${n2(OWN.med)}x`],
      ['2. Sector move', `Textile peers' trailing EV/EBITDA on ${ASOF_TXT} vs their five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Left out: ${EXCL.map(s => `${shortName(s)} (${pc1(evMove[s])}, on trough earnings; the treatment set in our KPR Mill report)`).join(', ')}. Outside the set: ${OUT.map(s => `${shortName(s)} (${pc1(evMove[s])})`).join(', ')}. Vardhman itself: ${pc1(evMove.VTL)}`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n2(OWN.med)}x × ${k.toFixed(3)} = ${n2(RAWMULT)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the same multiple on higher earnings. Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', 'Motilal Oswal 11x FY28E in June and August 2026, about 10x on 30-Sep-2026 (our arithmetic); Elara 7.5x FY27E in May 2025', 'Ours matches the latest street multiple, on a later year'],
      ['6. Where it trades', `${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers at ₹${n2(price)}; the price needs ${n1(need.mult)}x Sep-28E EBITDA`, 'At its own median, before any sector move'],
      ['7. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a {{dcf.ke|n1}}% cost of equity`, 'Returns argue against a premium: shown, not applied'],
    ], source: 'Screener.in prices and balance sheets (FY20-FY26); GAM estimates of FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      [SP[0].name, `₹${n0(SP[0].metric)} cr Sep-28E EBITDA (½ FY28E + ½ FY29E)`, `${SP[0].mult}x`, n0(SP[0].value), n1(SP[0].perShare)],
      [SP[1].name, '½ Mar-27E + ½ Mar-28E on the model\'s basis', '–', n0(SP[1].value), n1(SP[1].perShare)],
      [SP[2].name, 'Balance sheet, Mar-2026', '–', n0(SP[2].value), n1(SP[2].perShare)],
      { hl: true, cells: ['**Equity value / target (rounded to ₹10)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net cash was ₹56 cr at Mar-2026 (borrowings ₹1,855 cr, cash ₹83 cr, investments ₹1,828 cr at book, which includes associates at ₹239 cr). Shares ${SH} cr: issued shares less the 0.47 cr held by the company's own subsidiary.` } },
    { callout: `**Rounding, stated plainly.** Unrounded, ${MULT.base}x gives ₹${n2(TP.unroundedAtRoundedMult)} a share (${pc1(TP.upUnrounded)} vs the price); we round to the nearest ₹10: ₹${n0(TP.rounded)} (${pc1(TP.upRounded)}). (₹627.50 sits on the edge of a ₹5 step, where the model and the workbook, which differ by half a paisa, would round apart.) The unrounded multiple is ${n2(RAWMULT)}x, which gives ₹${n2(TP.atRawMult)} (${pc1(TP.upRawMult)}). All three are ${TP.ratingRawMult} (BUY starts at +15%): the rating does not turn on rounding. **But the margin is thin.** BUY needs at least ${n1(need.buyMult)}x; the stock would be HOLD above ₹${n0(X.buyBelow)} and SELL above ₹${n0(X.sellAbove)}.` },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr + net cash ₹${n0(nc27)} cr − minorities ₹${NCI} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, cost of equity {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x; ${n1(fwdEvNow)}x now`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple ${MULT.base}x` }], source: 'Screener.in prices and balance sheets; GAM estimates for FY27-28E EBITDA. Apr-2022 to Mar-2023 (forward year FY24) is shown but left out of the median.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street target (MOFSL)', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, Math.round(price)], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us: both are below the target, and we say so.** P/E: the own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.join(', ')} left out as a trough year) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the textile P/E move (${pc1(SENSMV.pe)}) = ${PEMULT.base}x Sep-28E EPS of ₹${n1(epsSep.base)}: ₹${n0(mv('pe').value)}, ${pc(mv('pe').vsTarget)} against the target and about the share price. The P/E answer is lower because the peers' P/E has re-rated less than their EV/EBITDA. The DCF (cost of equity {{dcf.ke|n1}}%, terminal growth ${X.AS.dcf.terminalGrowth}%, margin settling at ${X.AS.dcf.fadeMarginTo}%) gives ₹${n0(mv('dcf').value)}: a business earning an 8-10% ROE against a {{dcf.ke|n1}}% cost of equity is worth less than book on cash flows, and book is ₹${n0(X.C.balanceSheet.mar26.netWorthOwners / SH)} a share. The market has not priced Vardhman that way in our window (the lowest forward-year median was ${n1(Math.min(...Object.values(evByFy).map(v => v.med)))}x EBITDA), but the DCF is a fair warning about what the capital earns. Neither is weighted.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value (₹)', 'vs CMP', 'Rating it implies'], wide: [0, 1], rows: [
      row('Own median only, no sector move', `${n2(OWN.med)}x → ${SENS.ownOnly}x`, SENS.ownOnly),
      row('Own window, last 12 months, with the peers\' move over the same window', `${n2(OWN_12M)}x × ${(1 + SENSMV.m12 / 100).toFixed(3)} → ${SENS.m12}x`, SENS.m12),
      row('Stricter trough line (60% of prior peak instead of 50%): FY23 and FY25 also out', `${n2(OWN_STRICT)}x × ${k.toFixed(3)} → ${SENS.strict}x`, SENS.strict),
      row('Set with Welspun Living (five names)', `${pc1(SENSMV.withWel)} → ${SENS.withWel}x`, SENS.withWel),
      row('Set with Page Industries', `${pc1(SENSMV.withPage)} → ${SENS.withPage}x`, SENS.withPage),
      row('All seven names incl. Welspun Living, RSWM and Indo Rama', `${pc1(SENSMV.all7)} → ${SENS.all7}x`, SENS.all7),
      row('Motilal Oswal\'s multiple in June and August', '11x', SENS.mofsl11),
      row('Elara\'s multiple (May 2025)', '7.5x', SENS.elara),
      rowV(`Motilal Oswal's FY28E EBITDA (about ₹${n0(mofslEb28)} cr) at our multiple`, `EBITDA +₹${n0(mofslEb28 - ebSep)} cr vs our Sep-28E`, atMult(MULT.base, mofslEb28)),
      rowV('Margin one point lower in FY28-29E (14%), our multiple', `Sep-28E EBITDA −₹${n0(dM)} cr`, atMult(MULT.base, ebSep - dM)),
      rowV('Margin one point higher in FY28-29E (16%), our multiple', `Sep-28E EBITDA +₹${n0(dM)} cr`, atMult(MULT.base, ebSep + dM)),
      rowV('Vardhman Special Steels at market less 20%, not book', `+₹${n0(VSSL.extra)} cr (₹${n0(VSSL.market)} cr × 0.8 less ₹${n0(VSSL.book)} cr at book)`, VSSL.tp),
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { callout: `**Flag for the method review.** The BUY is ${pc1(TP.upRounded)}, less than three points above the line, and it comes entirely from the sector move. Vardhman trades at ${n1(need.mult)}x Sep-28E EBITDA, which is its own forward median since Apr-2021 (${n2(OWN.med)}x); the rule then adds ${pc1(sectorMv)} because the median of four textile peers is that far above its own five-year median. Without that step the value is ₹${n0(atMult(SENS.ownOnly))} (HOLD). Three other readings also give HOLD: the last-12-months window (₹${n0(atMult(SENS.m12))}), a margin one point lower (₹${n0(atMult(MULT.base, ebSep - dM))}) and the P/E cross-check (₹${n0(mv('pe').value)}). The stricter trough line, the wider peer sets and the street's own multiple and estimates give BUY. We publish on the rule and flag it: a reader who does not think a yarn spinner should re-rate with garment, home-textile and polyester peers should read this report as HOLD.` },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Revenue {{F.sales.0|num}} / {{F.sales.1|num}} / {{F.sales.2|num}} cr; margin ${F.ebitdaMargin.map(v => n1(v) + '%').join(' / ')}; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash (cash and investments at book less borrowings)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate: risk-free 6.5% + beta 1.0 × equity premium 6% (see the Assumptions sheet). The cross-check table shows the DCF value rolled to the same date as the target.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): discount rate down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'Rate \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Textile peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'VTL' ? '**Vardhman Textiles**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Vardhman's row is on Screener's basis (all issued shares; trailing P/E ${n1(PEERS[0].pe)}x); on shares outside the group the trailing P/E is ${n1(price / X.trailEps)}x and the market value ₹${n0(X.mcap)} cr. On our numbers the stock is at ${n1(X.fwdPe)}x FY28E EPS and ${n1(fwdEvNow)}x FY28E EBITDA.` } },
  ],
};

module.exports = { street, valuation };
