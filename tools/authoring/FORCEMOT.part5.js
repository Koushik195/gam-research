// Force Motors report, part 5: the street and the valuation (P/E on Sep-28E EPS before one-offs; EV/EBITDA and DCF
// cross-checks; scenarios; peers). Turnaround rule (§7c, 24-Nov-2026): own forward P/E median since the Apr-2024 break ×
// the auto-OEM peers' move against their medians over the same window; the since-2021 median is a sensitivity row.
const X = require('./FORCEMOT.ctx');
const { D, F, n0, n1, pc, price, mv, OWN, OWN21, FM, k5, sectorDr5, k12, sector12, derate5, POSTMED, R12MED, byFyMed, exTrough, sectorDr, sectorDrAll, k, derate, MED5, P, PEERS, USED, EXCL, shortName,
  MULT, SENS, epsSep, evMed, evP25, evMULT, evDropped, evFirst, ttmEbitdaS, ebitdaSep28, rest, rating, ST, medTp, streetPe, ASOF_TXT, fwdNow, trailPe } = X;
const r10 = v => Math.round(v / 10) * 10;
const at = m => n0(r10(m * epsSep.base));
const drTxt = s => `${shortName(s)} ${pc(derate[s])}`;

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: 'The street: two public targets (₹20,580-22,360), no published method, no dated notes',
  blocks: [
    { p: `Force is barely covered. The only targets we could find in public sources by ${ASOF_TXT} are two listed on a Univest page updated 19-Jun-2026: JM Financial Buy ₹22,360 and Kotak Securities Neutral ₹20,580 (median ₹${n0(medTp)}, ${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}); neither the dates of the calls nor the methods are given, and we could not find the notes. Trendlyne lists an IDBI Capital technical pick (Buy ₹25,529, 17-Feb-2026), which is a chart call, not a valuation; its last fundamental note on Force is from 2018. No broker EPS estimates are public. With no stated method, we use P/E, the way the market quotes the stock and the house method for auto OEMs.` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'GAM Research from the annual reports; no broker critiques were public' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EPS gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdNow)}x FY28E`,
  blocks: [
    { h: 'How the street values Force Motors' },
    { exhibit: { type: 'table', title: 'How the street values the stock', head: ['Broker', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Implied on our Sep-28E EPS', 'Note'], wide: [7], rows: [
      ...ST.map(s => [s.broker, s.rating, n0(s.tp), s.method || 'n.d.', '–', '–', s.technical ? '–' : `${n1(s.tp / epsSep.base)}x`, s.technical ? 'Technical pick (Trendlyne, 17-Feb-2026)' : 'Listed by Univest, 19-Jun-2026; call date and method not disclosed']),
      { hl: true, cells: ['**GAM Research**', `**${rating}**`, '**{{dcf.tp|num}}**', '**P/E**', `**${MULT.base}x**`, '**Sep-28E**', `**${MULT.base}x**`, 'Good business, fairly priced after the re-rating'] },
    ], source: 'https://univest.in/blogs/force-motors-stock-prediction-2026 (19-Jun-2026); Trendlyne research reports; n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule: start from the stock's own one-year-forward P/E (price ÷ next full year's EPS), leaving out trough years, and adjust for how far the sector trades from its own medians over the same window. Because exceptional items are material, we use EPS before them (and before the FY26 tax-regime credit). Force is a turnaround: EPS before one-offs went from a loss in FY23 to ₹294 (FY24), ₹413 (FY25) and ₹735 (FY26), and in FY23-FY25 the market priced it at 3-9x the earnings it went on to deliver. The trough rule only removes FY23, so a since-2021 median (${n1(OWN21.med)}x) is dragged down by the pre-turnaround years. Under the house rule for turnarounds (PLAYBOOK §7c) the own window starts at the break, 1-Apr-2024 (the first date after a full year of profit, FY24, following the FY23 loss), and the peers' move is measured over the same window.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since the break (Apr-2024)', `Forward P/E on the house grid (every fifth weekly close), EPS before one-offs, 1-Apr-2024 to ${ASOF_TXT}: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x, ${OWN.n} points). By forward year: ${Object.entries(byFyMed).filter(([fy]) => fy >= 'FY26').map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}. No trough years in this window`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move (same window)', `Auto-OEM peers' trailing P/E on ${ASOF_TXT} vs their own medians since 1-Apr-2024: ${USED.map(drTxt).join(', ')}; median ${pc(sectorDr)}. Excluded as distorted: ${EXCL.map(s => `${shortName(s)} (${pc(derate[s])})`).join(', ')}; with them ${pc(sectorDrAll)}. Force itself is not in the set. (Against five-year medians: ${pc(sectorDr5)}.)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: own post-break median, no sector move (${n1(OWN.med)}x). Bear: post-break 25th percentile × the move (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['Memo: since Apr-2021 (sensitivity)', `Median ${n1(OWN21.med)}x (${OWN21.n} points; trough year left out: ${exTrough.join(', ')}) × five-year sector move ${k5.toFixed(3)}`, `${SENS.since2021}x (not used)`],
      ['5. Growth vs the price', `Recurring EPS grows ~12% a year FY26-29E (₹${n0(X.EX.FY26.exEps)} → ₹${n0(F.eps[2])}); ${MULT.base}x on ~12% growth is a full price, not a cheap one`, 'Shown, not applied'],
      ['6. Returns', 'ROE ~20-23% on our forecasts (cash builds) vs cost of equity 12.5%', 'Shown, not applied'],
    ], source: `Screener.in prices to ${ASOF_TXT}; AR FY23-26 for one-offs; GAM estimates for FY27-28E EPS in the forward series` } },
    { pair: [
      { type: 'line', title: 'Forward P/E (EPS before one-offs): the break in 2024', unit: 'Price ÷ next full-year EPS (x)', x: X.exSeries.map(x => x[0]), series: [{ name: 'Forward P/E', values: X.exSeries.map(x => x[1]), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN21.med, text: `Since-2021 median ${n1(OWN21.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in prices; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['P/E (target)', 'EV/EBITDA', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('pe').value), Math.round(mv('ev').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'P/E (target)', source: 'GAM Research' },
    ] },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**P/E**', '**Target**', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['EV/EBITDA', 'Cross-check', `Sep-28E EBITDA ₹${n0(ebitdaSep28)} cr + net cash`, `${evMULT.base}x (bull ${evMULT.bull}x, bear ${evMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('ev').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, Ke {{dcf.ke|n1}}%, g 5.5%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { callout: `**What the cross-checks tell us.** EV/EBITDA: Force's median trailing EV/EBITDA since Apr-2024 was ${n1(evMed)}x; moved by the same ${pc(sectorDr)} and restated from trailing EBITDA (₹${n0(ttmEbitdaS)} cr, Screener basis incl. other income) to Sep-28E EBITDA (₹${n0(ebitdaSep28)} cr, ratio ${rest.toFixed(2)}): ${evMULT.base}x, worth ₹${n0(mv('ev').value)}, ${pc(mv('ev').vsTarget)} vs the target. The DCF gives ₹${n0(mv('dcf').value)} (${pc(mv('dcf').vsTarget)}): even with ~11% growth for years and a 15% long-run margin, cash flows support less than the price. Together they say the stock is fully valued: the P/E target assumes the market keeps paying its post-turnaround multiple.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Since Apr-2021 (pre-turnaround years included)', `${n1(OWN21.med)}x × ${k5.toFixed(3)} (five-year move ${pc(sectorDr5)}) = ${SENS.since2021}x`, at(SENS.since2021)],
      ['Since Apr-2021 on reported EPS (house forwardMedian)', `${n1(FM.median)}x × ${k5.toFixed(3)} = ${SENS.reported}x`, at(SENS.reported)],
      ['Only the last 12 months', `${n1(R12MED)}x × ${k12.toFixed(3)} (peers' 12-month move ${pc(sector12)}) = ${SENS.r12}x`, at(SENS.r12)],
      ['No sector move (bull multiple)', `${MULT.bull}x on base earnings`, at(MULT.bull)],
      ['Street median target', `₹${n0(medTp)} = ${n1(streetPe)}x our Sep-28E EPS`, n0(medTp)],
      ['MP incentives recur (~₹275 cr a year pre-tax)', `~₹${n0(275 * 0.742 / X.shares)} more EPS a year, at ${MULT.base}x`, at(MULT.base) + ' + ' + n0(r10(275 * 0.742 / X.shares * MULT.base))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, growth and returns views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} Multiple ${MULT.bull}x (no sector move).`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Vehicles +{{as.volume.growth.0|n1}}% / +{{as.volume.growth.1|n1}}% / +{{as.volume.growth.2|n1}}%; EBITDA margin {{F.ebitdaMargin.0|pct}} → {{F.ebitdaMargin.2|pct}}; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} Multiple ${MULT.bear}x (25th percentile, de-rated).`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Add: net cash', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Listed auto peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs median since Apr-24', 'EV/EBITDA (x)', 'ROE'], rows: PEERS.map(p => [p.symbol === 'FORCEMOT' ? '**Force Motors**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : ''), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), derate[p.symbol] != null ? pc(derate[p.symbol]) : '–', n1(p.evEbitda), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}. Force's trailing P/E is on reported EPS including one-offs (₹${n0(X.trailEps)} TTM; ${n1(trailPe)}x on the as-of close).` } },
  ],
};

module.exports = { street, valuation };
