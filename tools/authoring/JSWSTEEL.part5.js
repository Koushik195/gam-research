// JSW Steel report, part 5: the street and the valuation (SOTP on Sep-28E EV/EBITDA; P/E and DCF cross-checks;
// scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel move vs five-year medians (§4, §7c).
const X = require('./JSWSTEEL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, SET, USED, EXCL, WIDE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, kPe, FM, SP, adjSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, JV, JVADJ, NCI, shares, half } = X;
const r5 = v => Math.round(v / 5) * 5;
const ops = SP.filter(p => p.name.startsWith('Steel operations') || p.name.startsWith('Less: FX')), opsMetric = ops.reduce((s, p) => s + p.metric, 0);
const rest = SP.filter(p => !ops.includes(p)).reduce((s, p) => s + p.value, 0);
const atMult = m => n0(r5((opsMetric * m + rest) / shares));
const atJv = v => n0(r5((opsMetric * MULT.base + rest - JVADJ.base + v) / shares));
const PIO_SH = 6.54, atPiombino = n0(r5((opsMetric * MULT.base + rest + JVADJ.base * (JV.stake / JV.look - 1) + NCI) / (shares + PIO_SH)));
const dt = s => s.split('-').reverse().join('-');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹1,312-1,480 among the notes we verified, median ₹${n0(medTp)}; most say Buy or Add`,
  blocks: [
    { p: `Ten fundamental targets stood on ${ASOF_TXT} that we could verify from the broker's own note or a dated listing: eight written after the Q1FY27 results (Motilal Oswal Buy ₹1,470, Emkay Add ₹1,400, PL Accumulate ₹1,351, Anand Rathi Buy ₹1,480, BOB Capital Hold ₹1,312, IDBI Capital Hold ₹1,332, Kotak Securities Buy ₹1,450, Nomura Buy ₹1,400) and two from June (Kotak Institutional Equities Add ₹1,425, Geojit Hold ₹1,347). Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); post-Q1 median ₹${n0(medPost)}. Every broker that discloses a method uses EV/EBITDA on FY28E or Jun-28E: 7.8x (BOB) to 9.5x (Anand Rathi), with the JVs added separately (MOSL ₹60, Emkay ₹71.7 a share). ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA plus the JFE stake gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values JSW Steel' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: EV/EBITDA + JV and JSW Energy stakes**', `**${MULT.base}x**`, '**Sep-28E**', 'Well-run cyclical at a protected, multi-year-high spread; we assume it eases'] },
    ], source: 'Broker notes and listings as cited (Motilal Oswal, Emkay via investmentguruindia.com; PL, BOB Capital own sites; Anand Rathi via DSIJ; IDBI, Geojit via Trendlyne; Kotak via Kotak Neo and Business Today; Nomura via Business Today). n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values JSW on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases − cash − investments at book − the JFE CCD receivable − from 27-Mar-2026 the JV stake at JFE's price) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates; for dates before the JV, FY27E plus BPSL's FY26 EBITDA of ₹${n0(X.BPSL_EB)} cr so that EV and EBITDA cover the same plants), on every weekly close. FY23 is left out as a trough (EBITDA ₹18,470 cr, below half of FY22's ₹39,114 cr).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough year left out: ${evTroughFy.join(', ')}; with it ${n1(OWN.all)}x. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted: Jindal Steel (${pc1(evMove.JINDALSTEL)}; new capacity in EV, EBITDA flat) and Lloyds Metals (${pc1(evMove.LLOYDSME)}; a miner whose EBITDA rose ~5x). JSW itself (${pc1(evMove.JSWSTEEL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', '7.8-9.5x FY28E / Jun-28E EV/EBITDA (BOB, MOSL, PL, Anand Rathi); Anand Rathi cites a 10.2x five-year average (trailing basis)', 'Consistent; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 8% in FY23 and FY25, 28% in FY22`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr` : (p.name.includes('net debt') ? `₹${n0(-p.metric)} cr net debt` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. JV: JFE paid ₹${n0(JV.value)} cr for 50% (₹${n0(JV.price100)} cr for 100%); JSW's look-through 41.3% (82.65% of Piombino × 50%). Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares 244.5 cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts (EV/EBITDA)**', '**Target**', `Sep-28E adjusted EBITDA ₹${n0(adjSep)} cr − net debt + stakes − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS to owners (FY26 before the BPSL gain; ${peTroughFy.join(', ')} left out as troughs) has a median of ${n1(PEOWN.med)}x; × the steel P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, almost exactly our target (the house function on Screener's reported EPS, which includes the gain, gives ${n1(FM.median)}x). The DCF (₹${n0(mv('dcf').value)}) is far below the price: at an 11.7% WACC, capex of 10-13% of revenue during the build-out and a 16% mid-cycle margin, the cash flows do not support today's value. The market is paying for the 50-62 MTPA growth runway and for spreads staying high; the DCF says that is a bet, not a given.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Full five-name steel set (incl. Jindal Steel and Lloyds Metals)', `${pc1(SENSMV.all)} → ${half(OWN.med * (1 + SENSMV.all / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.all / 100)))],
      ['Set with Jindal Steel only', `${pc1(SENSMV.withJspl)} → ${half(OWN.med * (1 + SENSMV.withJspl / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withJspl / 100)))],
      ['Set with Lloyds Metals only', `${pc1(SENSMV.withLloyds)} → ${half(OWN.med * (1 + SENSMV.withLloyds / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withLloyds / 100)))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Trough year kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${half(OWN.all * k)}x`, atMult(half(OWN.all * k))],
      ['Street-like multiple: 9.5x (Anand Rathi)', '9.5x', atMult(9.5)],
      ['JV at JFE\'s price, no discount', `₹${n0(JVADJ.bull)} cr`, atJv(JVADJ.bull)],
      ['Pro forma for the Piombino merger (pending NCLT on 30-Sep)', `JSW gets the full 50% of the JV (+₹${n0(JVADJ.base * (JV.stake / JV.look - 1))} cr after the 20% discount) and, we assume, all ₹${n0(NCI)} cr of minorities disappear, for 6.54 cr new shares (251.1 cr in all)`, atPiombino],
      ['Street FY28E EBITDA (~₹44,000 cr) at our multiple', `+₹${n0(44000 - X.bld[1].ebitda)} cr of EBITDA`, atMult(MULT.base * (1 + (44000 - X.bld[1].ebitda) / opsMetric))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x; JV at JFE's price.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹14,000 / 12,500 / 12,000 on 28.6 / 31.5 / 34.5 MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E; JV at JFE's price less 20%.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x; JV at book. Leverage magnifies: each ₹1,000 cr of EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 11.7% (beta set to 0.87 so the engine\'s rate equals our WACC; cost of equity 12.5%). The JV stake, the JSW Energy revaluation and minorities are not in the DCF.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JSWSTEEL' ? '**JSW Steel**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. JSW's trailing figures include BPSL for most of the year and the FY26 gain.` } },
  ],
};

module.exports = { street, valuation };
