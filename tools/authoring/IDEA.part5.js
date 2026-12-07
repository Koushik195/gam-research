// Vodafone Idea report, part 5: the street and the valuation (EV/EBITDA on Sep-28E; street-multiple and DCF
// cross-checks; scenarios; sensitivities). Own forward EV/EBITDA median since Apr-2021 × telecom move (§4, §7c).
const X = require('./IDEA.ctx');
const { D, F, V, n0, n1, n2, pc, pc1, price, mv, OWN, OWN_POST, evByFy, evTroughFy, sectorMv, k, evMove, SET, SENSMV, shortName, postMove, move25,
  MULT, POSTMULT, SP, opsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, shares, SH_OUT, half, WARRANT, evNow } = X;
const ops = SP.find(p => p.name.startsWith('Mobility')), nd = SP.find(p => p.name.startsWith('Less: net debt')), opsM = ops.metric, ndV = nd.value;
const at = (m, extra = 0, sh = shares, w = WARRANT) => (opsM * m + ndV + w + extra) / sh;
const atS = (m, extra, sh, w) => n2(at(m, extra, sh, w));
const rs = v => (v < 0 ? '−₹' : '₹') + n2(Math.abs(v));
const dt = s => s.split('-').reverse().join('-');
const noTariffEb = (F.ebitda[1] - (F.sales[1] - F.sales[1] / 1.035) * 0.9 + F.ebitda[2] - (F.sales[2] - F.sales[2] / 1.0764) * 0.9) / 2;
// DCF grid without the engine's ₹10 rounding (meaningless for a ₹13 stock): same formula as src/forecast.js
const R = V.rows, last = R[R.length - 1], yrs = R.length, roll = Math.pow(1 + V.ke / 100, 0.5);
const dcfAt = (w, g) => { const pv = R.reduce((s, r, i) => s + r.fcff / Math.pow(1 + w / 100, i + 0.5), 0); const tv = last.fcff * (1 + g / 100) / ((w - g) / 100) / Math.pow(1 + w / 100, yrs); return (pv + tv + V.netCash) / shares * roll; };
const WS = [-1, -0.5, 0, 0.5, 1].map(x => V.wacc + x), GS = [-1, -0.5, 0, 0.5, 1].map(x => V.terminalGrowth + x);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹8.25 to ₹20, median ₹${n1(medTp)}; most brokers say Hold or Sell`,
  blocks: [
    { p: `${ST.length} targets stood on ${ASOF_TXT} that we could verify from a dated source. After the Q1FY27 results (10-11 Aug) or reiterated then: Motilal Oswal Neutral ₹11, Nomura Neutral ₹12.60, CLSA Hold ₹13, UBS ₹15, Axis Capital Reduce ₹12.25, JPMorgan Underweight ₹9, Macquarie Underperform ₹9, ICICI Securities Reduce ₹11, Ambit ₹19; in September HSBC Reduce ₹8.25 and Jefferies (initiation) Buy ₹20; earlier: Citi Buy ₹17 (Jun), Geojit Hold ₹15 (Jun), Nuvama Hold ₹13.50 and JM Financial Add ₹14 (May). Median ₹${n1(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); post-results median ₹${n1(medPost)}. ${D.street.consensus} ${D.street.methodView}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes as reported by Business Today, Trendlyne and 5paisa (dates as shown)' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less ~₹2 lakh cr of net debt gives {{dcf.tp|inr1}}; the stock trades at ${n1(fwdEvNow)}x FY28E`,
  blocks: [
    { h: 'How the street values Vodafone Idea' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n2(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|n2}}**', '**EV/EBITDA, all dues in net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Survival priced in; upside needs tariffs and the bank loan'] },
    ], source: 'Business Today (10-Aug, 11-Aug, 19-May, 10-Sep-2026), 5paisa (11-Aug-2026), Zee Business (3-Jun-2026), Trendlyne (MOSL 11-Aug, Geojit 29-Jun-2026). n.d. = not disclosed in the source we could verify' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA with government dues inside net debt, so we measure that, with one definition for every date: **EV = price × shares outstanding + all borrowings at book (deferred spectrum dues, AGR dues, leases, bank loans, NCDs) − cash and investments**, from the latest 31-March balance sheet, adjusted for dated events in between (the Feb-2023 conversion, the Apr-2024 FPO, and the AGR remeasurement that was in the Mar-26 books but only communicated on 30-Apr-2026). Equity conversions move debt into market value and leave EV roughly unchanged; the AGR cut lowered EV because what Vi owes fell. EBITDA is the next full year's consolidated operating profit (realised; our FY27E-FY28E for recent dates). Vi's EBITDA never fell below half its prior peak, so no year is left out.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). ${evTroughFy.length ? 'Trough years left out: ' + evTroughFy.join(', ') : 'No trough year'}. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Telecom set (BHARTIARTL.ctx.js): ${SET.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Vi is outside the set (distorted by losses and dues relief; its own move is ${pc1(evMove.IDEA)}); Bharti Hexacom sensitivity only (listed Apr-2024)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Regime break (flag)', `The Dec-2025 Cabinet relief and the Apr-2026 AGR cut changed what is in EV. Post-break window since 1-Jan-2026: own median ${n1(OWN_POST.med)}x (${OWN_POST.n} weeks) × peers' move over the same window (${pc1(postMove)}) → ${POSTMULT}x. Published on the rule (house practice for regime breaks); shown as a sensitivity`, `${POSTMULT}x (sensitivity)`],
      ['6. Street multiples', 'Nomura 14x FY28E; Motilal Oswal ~14.3x Sep-28E (DCF-backed); Jefferies 23x EV/cash EBITDA (its five-year average)', 'Consistent; shown, not applied'],
      ['7. Returns', 'ROCE negative every year since FY18 (Screener); equity is negative, so ROE is not meaningful', 'No premium justified'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; company filings for dated events; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr` : (p === nd ? `₹${n0(-p.metric)} cr net debt` : 'adjustment'), p.mult ? `${p.mult}x` : '–', n0(p.value), n2(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded to ₹0.5)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|n2}}**'] },
    ], source: `GAM Research. 11,264.3 cr fully diluted shares (10,834.3 cr outstanding + 430 cr warrants). Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(opsM)} cr − net debt + warrant money`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|n2}}**', '–', '{{scen.bull.blend.methods.0.value|n2}}', '{{scen.bear.blend.methods.0.value|n2}}'],
      ['Street multiple (Nomura)', 'Cross-check', `FY28E EBITDA ₹${n0(F.ebitda[1])} cr − Mar-28E net debt`, '14x', '{{dcf.blend.methods.1.value|n2}}', pc(mv('street').vsTarget), '{{scen.bull.blend.methods.1.value|n2}}', '{{scen.bear.blend.methods.1.value|n2}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|n2}}', '–', '{{scen.bull.blend.methods.2.value|n2}}', '{{scen.bear.blend.methods.2.value|n2}}'],
      { hl: true, cells: ['**12-month target**', '', '', '', '**{{dcf.tp|inr1}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr1}}', '{{scen.bear.tp|inr1}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV (incl. dues and leases) ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; company filings; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'Street 14x FY28E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [mv('sotp').value, mv('street').value, mv('dcf').value, medTp, price].map(v => Math.round(v * 100) / 100), fmt: 'n2' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** At the street's 14x on FY28E EBITDA (rather than Sep-28E) and Mar-28E net debt, the value is ₹${n2(mv('street').value)}: a year less of EBITDA growth and no warrant money. The DCF is ${rs(mv('dcf').value)}: at an 11.7% WACC, with margins faded to a cash basis (after tower rentals) and capex of 14% of revenue, the operating business is worth ~₹${n0(V.ev)} cr, less than the ₹${n0(-V.netCash)} cr of net debt at Mar-27E. The equity's value rests on the market paying a full telecom multiple for EBITDA that is mostly absorbed by debt service and leases, i.e. on tariffs rising and the state not demanding its money on schedule. Today the stock trades at ${n1(fwdEvNow)}x FY28E (${n1(fwdEv27)}x FY27E).` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Post-break window (since 1-Jan-2026) × same-window peers\' move', `${n1(OWN_POST.med)}x × ${(1 + postMove / 100).toFixed(3)} → ${POSTMULT}x`, atS(POSTMULT)],
      ['Window since the Apr-2025 conversion × same-window move', `${n1(OWN_POST.med25)}x × ${(1 + move25 / 100).toFixed(3)} → ${half(OWN_POST.med25 * (1 + move25 / 100))}x`, atS(half(OWN_POST.med25 * (1 + move25 / 100)))],
      ['No sector move (own median)', `${half(OWN.med)}x`, atS(half(OWN.med))],
      ['P/E-based telecom move', `${pc1(SENSMV.pe)} → ${half(OWN.med * (1 + SENSMV.pe / 100))}x`, atS(half(OWN.med * (1 + SENSMV.pe / 100)))],
      ['Set with Bharti Hexacom', `${pc1(SENSMV.withHexa)} → ${half(OWN.med * (1 + SENSMV.withHexa / 100))}x`, atS(half(OWN.med * (1 + SENSMV.withHexa / 100)))],
      ['Street multiple on Sep-28E: 14x', '14x', atS(14)],
      ['AGR at its nominal ₹64,655 cr instead of present value', '−₹39,401 cr of equity value', atS(MULT.base, -39401)],
      ['No tariff increase in FY28-29E', `Sep-28E EBITDA ₹${n0(noTariffEb)} cr instead of ₹${n0(opsM)} cr`, n2((noTariffEb * MULT.base + ndV + WARRANT) / shares)],
      ['Basic shares (warrants not exercised)', `${n0(SH_OUT)} cr shares; no warrant money`, atS(MULT.base, 0, SH_OUT, 0)],
    ], source: 'GAM Research. Per PLAYBOOK §7c and the house practice for regime breaks, alternative windows, sub-sets and street views are shown, not used for the target. Each 0.5x on the multiple is ~₹' + n2(0.5 * opsM / shares) + ' a share.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr1}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr1}}', '{{dcf.upside|chg}}', `ARPU-led growth, a ~10% tariff increase from mid-FY28; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr1}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Leverage magnifies: each ₹1,000 cr of Sep-28E EBITDA is ~₹${n2(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow (FY28-37E)', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt at Mar-27E (dues, leases, bank debt)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share (diluted)', '{{dcf.perShare|n2}}'],
      { hl: true, cells: ['**12-month DCF value**', `**${rs(mv('dcf').value)}**`] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 11.7% (beta set to 0.87 so the engine\'s rate equals our WACC; cost of equity ~15.5%). The engine rounds DCF values to ₹10, which is meaningless for a ₹13 stock (its own grid shows ₹0 throughout), so the grid below is computed with the same formula without rounding.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹ per share): WACC down the side, terminal growth across', head: ['WACC \\ g', ...GS.map(g => n1(g) + '%')], rows: WS.map(w => [n1(w) + '%', ...GS.map(g => n2(dcfAt(w, g)))]), source: 'GAM Research (unrounded; same cash flows as the DCF above)' } },
  ],
};

module.exports = { street, valuation };
