// Jindal Steel report, part 5: the street and the valuation (EV/EBITDA on Sep-28E as a one-part sum of the parts; P/E and
// DCF cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel move vs five-year medians (§4, §7c).
const X = require('./JINDALSTEL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, ALT, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, WIDE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, kPe, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, NCI, shares, half, bld } = X;
const r5 = v => Math.round(v / 5) * 5;
const ops = SP.filter(p => p.name.startsWith('Steel operations')), opsMetric = ops.reduce((s, p) => s + p.metric, 0);
const rest = SP.filter(p => !ops.includes(p)).reduce((s, p) => s + p.value, 0);
const atMult = m => n0(r5((opsMetric * m + rest) / shares));
const atRest = add => n0(r5((opsMetric * MULT.base + rest + add) / shares));
const dt = s => s.split('-').reverse().join('-');
const wc = -(F.owcChange[0] + F.owcChange[1] / 2); // working-capital release inside Sep-27E net debt
const SBE = ST.filter(s => s.ebitda?.FY28E), stEb = X.medOf(SBE.map(s => s.ebitda.FY28E));
const tps = ST.map(s => s.tp), lo = Math.min(...tps), hi = Math.max(...tps);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹${n0(lo)}-${n0(hi)} among the notes we verified, median ₹${n0(medTp)}; eleven Buys, one Reduce`,
  blocks: [
    { p: `${ST.length} fundamental targets stood on ${ASOF_TXT} that we could verify from the broker's own note or a dated listing: ten written after the Q1FY27 results (${X.POSTQ1.map(s => `${s.broker} ${s.rating} ₹${n0(s.tp)}`).join(', ')}) and two from before (Systematix Buy ₹1,338, 3-Jul; Nuvama Reduce ₹1,154, 4-May). Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); post-Q1 median ₹${n0(medPost)}. ${D.street.methodView} The street's FY28E EBITDA (median ₹${n0(stEb)} cr of the six that publish it) is ${Math.round((stEb / F.ebitda[1] - 1) * 100)}% above ours. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes, call transcripts and press as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values Jindal Steel' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Ramp-up is real; margin assumed at the FY23-26 average plus part of the savings'] },
    ], source: 'Broker notes and listings as cited (Motilal Oswal and Anand Rathi via DSIJ; Emkay via investmentguruindia.com; BOB Capital, PL, ICICI Direct and Kotak Neo own sites; ICICI Securities and IDBI Capital via Trendlyne; Nomura, Systematix and Nuvama via Business Today). n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values Jindal on EV/EBITDA, so we measure that: EV (market value + borrowings incl. leases − cash and bank balances − investments, at the latest published year-end) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close. No year is a trough (forward EBITDA never fell below half of the previous three years' best). **The history is distorted, and we say so:** in the FY25 dates the EV carried the Angul build (CWIP ₹16,725 cr at Mar-25) while forward EBITDA (FY26) stayed flat at ₹9,704 cr, so the multiple rose to ~10.8x with no re-rating of the business behind it; in FY22-FY23 dates it was ~6-6.5x, just after the power sale. The rule takes the whole window; the alternatives are sensitivity rows below.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough years: ${evTroughFy.length ? evTroughFy.join(', ') : 'none'}. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted: Lloyds Metals (${pc1(evMove.LLOYDSME)}; a miner whose EBITDA rose ~3-4x). Jindal itself (${pc1(evMove.JINDALSTEL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${(OWN.med * k).toFixed(2)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', '7-9x FY28E / Jun-28E EV/EBITDA (Anand Rathi and Nuvama 7x, MOSL, BOB and PL 7.5x, ICICI Direct 9x)', 'Consistent; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; ROCE 10-14% in FY23-FY26 vs an 18-20% project hurdle`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Equity value build (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr` : (p.name.includes('net debt') ? `₹${n0(-p.metric)} cr net debt` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr (Screener, net of ESOP-trust treasury shares).` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }, { name: 'EV without CWIP', values: X.evRows.map(r => Math.round(r.mx * 100) / 100), fmt: 'x', thin: true, color: '#8a8f98' }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS before exceptional items (${peTroughFy.length ? peTroughFy.join(', ') + ' left out as troughs' : 'no trough years'}) has a median of ${n1(PEOWN.med)}x; × the steel P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)} (the house function on reported EPS gives ${n1(FM.median)}x, with ${FM.troughYears.join(', ') || 'no'} as a trough). The DCF (₹${n0(mv('dcf').value)}) at an ~11.9% WACC, a margin fading to 18% and capex fading to 6% of revenue is ${X.pc(mv('dcf').vsTarget)} vs our target. All three methods sit a little below the price: the market is paying for the ramp-up and for the savings to land on top of today's spreads.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['EV without CWIP (capacity not yet earning taken out of the history)', `Own median ${n1(ALT.exCwip)}x × ${k.toFixed(3)} → ${half(ALT.exCwip * k)}x`, atMult(half(ALT.exCwip * k))],
      ['Own window from Apr-2023 (the build and ramp-up years), same-window peer move', `${n1(ALT.from23)}x × ${(1 + SENSMV.from23 / 100).toFixed(3)} (${pc1(SENSMV.from23)}) → ${half(ALT.from23 * (1 + SENSMV.from23 / 100))}x`, atMult(half(ALT.from23 * (1 + SENSMV.from23 / 100)))],
      ['Own window from Apr-2024, same-window peer move', `${n1(ALT.from24)}x × ${(1 + SENSMV.from24 / 100).toFixed(3)} (${pc1(SENSMV.from24)}) → ${half(ALT.from24 * (1 + SENSMV.from24 / 100))}x`, atMult(half(ALT.from24 * (1 + SENSMV.from24 / 100)))],
      ['Full five-name steel set (incl. Lloyds Metals)', `${pc1(SENSMV.all)} → ${half(OWN.med * (1 + SENSMV.all / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.all / 100)))],
      ['JSW Steel\'s three-name set (Tata Steel, SAIL, Jindal Stainless)', `${pc1(SENSMV.jswSet)} → ${half(OWN.med * (1 + SENSMV.jswSet / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.jswSet / 100)))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Street-like multiple: 7.5x (MOSL, BOB, PL)', '7.5x', atMult(7.5)],
      [`Street FY28E EBITDA (median ₹${n0(stEb)} cr) at our multiple`, `+${Math.round((stEb / F.ebitda[1] - 1) * 100)}% EBITDA`, atMult(MULT.base * stEb / F.ebitda[1])],
      ['No working-capital release in the model (engine effect)', `Net debt +₹${n0(wc)} cr at Sep-27E`, atRest(-wc)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target (FORCEMOT precedent).' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹${bld.map(r => n0(r.ept)).join(' / ')} on ${bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Each ₹1,000 cr of EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC ~11.9% (beta set to 0.9 so the engine\'s rate equals our WACC; cost of equity 12.5%). Minorities are not deducted in the DCF.' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'JINDALSTEL' ? '**Jindal Steel**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. Jindal's trailing EV/EBITDA (${n1(X.P.JINDALSTEL?.evEbitda)}x) is high because trailing EBITDA does not yet include the new Angul units at full output.` } },
  ],
};

module.exports = { street, valuation };
