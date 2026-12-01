// Chennai Petroleum report, part 5: the street and the valuation (SOTP on Sep-28E EV/EBITDA plus net cash incl. CBRPL at
// book; P/E and DCF cross-checks; scenarios; peers). Own forward core EV/EBITDA median since Apr-2021 × OMC/refiner move (§4, §7c).
const X = require('./CHENNPETRO.ctx');
const { D, F, GB, bld, n0, n1, pc, pc1, price, mv, OWN, OWN2, evByFy, evTroughFy, evKept, sectorMv, k, evMove, peMove, P, PEERS, USED, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, fwdEvNow, fwdEv27, fwdPe, shares, HFT, CB, ebPerUsd, half, pct } = X;
const r5 = v => Math.round(v / 5) * 5;
const rest = SP.filter(p => !p.name.startsWith('Refining')).reduce((s, p) => s + p.value, 0); // net cash (incl. CBRPL) + adj
const atMult = (m, dEb = 0, dRest = 0) => n0(r5(((ebSep + dEb) * m + rest + dRest) / shares));
const exWind = pct(evKept.filter(r => r.fy !== 2023).map(r => r.m), 0.5); // FY23 (2022 windfall) forward year also left out
const gHold = ((GB.grm[0] - GB.grm[1]) * bld[1].perUsd * bld[1].vol / 10 + (GB.grm[0] - GB.grm[2]) * bld[2].perUsd * bld[2].vol / 10) / 2; // GRM held at FY27E level
const gAvg = ((X.grmAvg - GB.grm[1]) * bld[1].perUsd * bld[1].vol / 10 + (X.grmAvg - GB.grm[2]) * bld[2].perUsd * bld[2].vol / 10) / 2;
const needEb = (price * shares - rest) / OWN.med; // Sep-28E EBITDA the price needs at the own median multiple
const impGrm = (needEb * 10 / 11.5 + (GB.costPerTonne[1] + GB.costPerTonne[2]) / 2) / ((bld[1].perUsd + bld[2].perUsd) / 2);
const mktMult = (price * shares - rest) / ebSep, elaraV = atMult(6), lost = CB.capitalCommitment * 0.03 * 7.0;
const STD = s => s.date.split('-').reverse().join('-');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: two fundamental targets, ₹977 and ₹1,592; median ₹${n0(medTp)}`,
  blocks: [
    { p: `Coverage is thin. Two fundamental targets stood on ${ASOF_TXT}: YES Securities Buy ₹1,592 (upgraded from Add on 20-Jul-2026, after a Neutral ₹1,246 call on 10-Jun and Add ₹1,246 on 10-Jul) and Elara Securities Accumulate ₹977 (its last published target in its Apr-2026 results preview). Median ₹${n0(medTp)} (${pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}). We could read neither 2026 note in full: YES's moves come from a news feed (headlines only) and Elara's from its preview table. In 2025 YES used 1.6x FY27E book ("implied 5.5x EV/EBITDA") on a US$6.9 GRM, and Elara 6.0x one-year-forward EV/EBITDA on US$6.5. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and call participants as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus net cash gives {{dcf.tp|inr}}; the price implies ${n1(mktMult)}x, or a ~US$${n1(impGrm)} GRM at the stock's usual multiple`,
  blocks: [
    { h: 'How the street values Chennai Petroleum' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, STD(s), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: EV/EBITDA + net cash (CBRPL at book)**', `**${MULT.base}x**`, '**Sep-28E**', 'Good operator, taxed windfall; own history pays ~2.6x forward EBITDA'] },
    ], source: 'YES Securities via MarketScreener analyst-action feed (dates; year inferred) and its Jul-2025 note (method); Elara via its Q4FY26 preview (9-Apr-2026) and Oct-2025 coverage. n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street uses EV/EBITDA, so we measure that: market value plus borrowings, less cash, investments and the CBRPL project assets (valued separately), divided by the next full year's EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close. The trough rule matters here: FY25 EBITDA (₹1,038 cr) was less than a fifth of FY23's, so the year in which FY25 was the forward year (forward multiple ${n1(evByFy.FY25.med)}x) is left out. The rule does not remove the opposite distortion, FY23's windfall (forward multiple ${n1(evByFy.FY23.med)}x); we show the median without it as a sensitivity.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward core EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough year left out: ${evTroughFy.join(', ')}; with it ${n1(OWN.all)}x. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `OMC/refiner peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: HPCL (${pc1(evMove.HINDPETRO)}; Q1 marketing loss collapsed its trailing EBITDA). CPCL itself (${pc1(evMove.CHENNPETRO)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', 'Elara 6.0x one-year-forward EV/EBITDA; YES 1.6x book ("implied 5.5x")', 'Shown, not applied'],
      ['6. Growth and returns', `No volume growth beyond ~11.5 MMT; ROE ${Math.round(F.roe[2])}-${Math.round(F.roe[1])}% in FY28-29E vs a 13.1% cost of equity; leverage now near zero (it was ~9,000 cr of net debt in FY21-22, when the multiple was lowest)`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR FY26 (CBRPL assets); GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : (/net cash/.test(p.name) ? `₹${n0(p.value)} cr (CBRPL ₹${n0(HFT)} cr inside)` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr + net cash`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, {{dcf.ke|n1}}%, g 4%', '–', '{{dcf.blend.methods.2.value|num}}', pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward core EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV less cash, investments and CBRPL ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(Math.min(r.m, 15) * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; AR FY26; GAM. The FY25-forward year (trough, up to ~12x) is capped at 15x on the chart.' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the price assumes.** At ₹${n0(price)} the market pays ${n1(fwdEvNow)}x our FY28E core EBITDA (${n1(fwdEv27)}x FY27E), against a ${n1(OWN.med)}x median since 2021. Put the other way: at its own median multiple the price needs Sep-28E EBITDA of ~₹${n0(needEb)} cr, a GRM of ~US$${n1(impGrm)}/bbl for two more years, above anything CPCL has earned outside FY23 and well above its FY22-26 average of US$${n1(X.grmAvg)}. **The cross-checks:** P/E (own median ${n1(PEOWN.med)}x, ${peTroughFy.join(', ')} left out; house function ${n1(FM.median)}x) gives ₹${n0(mv('pe').value)}, even lower, because the market has rarely paid more than 3-4x a refiner's peak earnings. The DCF (₹${n0(mv('dcf').value)}) is close to the price: if CPCL earned a steady ~5% EBITDA margin for a decade and grew 4% a year in perpetuity, it would be worth today's price. The market has never priced it that way, because margins have never been steady.` },
    { exhibit: { type: 'table', title: 'Alternatives we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Trough year kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${half(OWN.all * k)}x`, atMult(half(OWN.all * k))],
      ['FY23 windfall year also left out', `${n1(exWind)}x × ${k.toFixed(3)} → ${half(exWind * k)}x`, atMult(half(exWind * k))],
      ['Post-deleveraging window (from Apr-2023)', `${n1(OWN2.med)}x × ${k.toFixed(3)} → ${half(OWN2.med * k)}x`, atMult(half(OWN2.med * k))],
      ['No sector move (bull multiple)', `${MULT.bull}x`, atMult(MULT.bull)],
      ['Sector move incl. HPCL / widened oil & gas set', `${pc1(SENSMV.withHpcl)} / ${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.withHpcl / 100))}x / ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, `${atMult(half(OWN.med * (1 + SENSMV.withHpcl / 100)))} / ${atMult(half(OWN.med * (1 + SENSMV.wide / 100)))}`],
      ['GRM held at FY27E (US$9.0) in FY28-29E', `+₹${n0(gHold)} cr Sep-28E EBITDA at ${MULT.base}x`, atMult(MULT.base, gHold)],
      [`GRM at the FY22-26 average (US$${n1(X.grmAvg)})`, `+₹${n0(gAvg)} cr Sep-28E EBITDA at ${MULT.base}x`, atMult(MULT.base, gAvg)],
      ['Street multiple (Elara 6.0x) on our EBITDA', '6.0x Sep-28E', elaraV],
      ['CBRPL: commitment earns 3 points below cost of capital', `−₹${n0(lost)} cr (₹${n0(CB.capitalCommitment)} cr × 3% × 7.0, 20-year annuity at 13%)`, atMult(MULT.base, 0, -lost)],
      ['CBRPL written down to land (bear treatment)', `−₹${n0(HFT - 334.54)} cr`, atMult(MULT.base, 0, -(HFT - 334.54))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, alternative windows, sub-sets and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `GRM US$${GB.grm.join(' / ')}; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E; CBRPL at book.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each US$1/bbl of GRM is ~₹${n0(ebPerUsd)} cr of EBITDA.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Plus: net cash (CBRPL at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate 13.1% (beta 1.1; near debt-free, so WACC ≈ cost of equity). Margin fades to 5% of revenue, capex to 1.4%.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Oil refining and marketing peers, and the wider oil & gas set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'CHENNPETRO' ? '**Chennai Petroleum**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021.` } },
  ],
};

module.exports = { street, valuation, impGrm, needEb, mktMult };
