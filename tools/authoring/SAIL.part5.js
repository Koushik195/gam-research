// SAIL report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E; P/E and DCF
// cross-checks; scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel move vs five-year medians (§4, §7c).
const X = require('./SAIL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_X2425, OWN_EXLEASE, evByFy, evTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, USED_PE, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, peTroughFy, kPe, FM, SP, ebSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEv27, shares, half, nd27 } = X;
const r5 = v => Math.round(v / 5) * 5;
const LEASE = 10258;
const atMult = (m, eb = ebSep, nd = nd27) => n0(r5((eb * m - nd) / shares));
const dt = s => s.split('-').reverse().join('-');

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹170-225 among the notes we verified, median ₹${n0(medTp)}; most say Buy, the foreign houses Sell`,
  blocks: [
    { p: `Eight fundamental targets stood on ${ASOF_TXT} that we could verify from the broker's own note, a dated summary of it or a dated listing: seven written after the Q1FY27 results (ICICI Securities Buy ₹225, BOB Capital Buy ₹206, Motilal Oswal Buy ₹195, Emkay Buy ₹190, PL Accumulate ₹185, IDBI Capital Hold ₹182, Axis Direct Hold ₹180) and UBS Sell ₹170 (Jun-2026). Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); post-Q1 median ₹${n0(medPost)}. Every broker that discloses a method uses EV/EBITDA: 5.5x (PL, Mar-28E) to 7.5x (Motilal Oswal, FY28E), most at 6x; their net debt is the company's figure without lease liabilities. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values SAIL' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt incl. leases**', `**${MULT.base}x**`, '**Sep-28E**', 'Good-year spreads, a pay revision ahead and debt-funded capex; the price already pays the median multiple'] },
    ], source: 'Broker notes and listings as cited (PL, BOB Capital own sites; Emkay via Business Standard; ICICI Securities and Motilal Oswal via DSIJ summaries; IDBI, Axis via Trendlyne; UBS research disclosures). n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values SAIL on EV/EBITDA, so we measure that: EV (market value + borrowings including lease liabilities − cash − investments at book) divided by the next full year's consolidated EBITDA (realised for past years, our FY27E-FY28E for recent dates), on every weekly close and the ${ASOF_TXT} close. FY23 is left out as a trough (EBITDA ₹8,038 cr, below half of FY22's ₹21,363 cr). FY25 (₹10,690 cr) clears the line by only ₹8 cr, so it stays in; leaving FY24-FY25 out as well is a sensitivity row below.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough year left out: ${evTroughFy.join(', ')}; with it ${n1(OWN.all)}x. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted (as in our JSW Steel report): Jindal Steel (${pc1(evMove.JINDALSTEL)}; new capacity in EV, EBITDA flat) and Lloyds Metals (${pc1(evMove.LLOYDSME)}; a miner whose EBITDA rose ~5x). SAIL itself (${pc1(evMove.SAIL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', '5.5-7.5x FY28E / Jun-28E / Mar-28E (PL, BOB, ICICI, Emkay, Motilal Oswal), on net debt without leases', 'Consistent; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~13% cost of equity; ROCE 6-8% in FY23-26 (Screener)`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : `₹${n0(-p.metric)} cr net debt`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E, including ~₹${n0(LEASE)} cr of lease liabilities and JV investments at book. No minorities. Shares 413.05 cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: 'Screener.in; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on reported EPS (${peTroughFy.join(', ')} left out as troughs) has a median of ${n1(PEOWN.med)}x (the house function gives ${n1(FM.median)}x); × the steel P/E move (${pc1(SENSMV.pe)}, Tata Steel and Jindal Stainless; JSW Steel left out because its trailing EPS includes the BPSL gain, with it ${pc1(SENSMV.peWithJsw)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, below our target: EPS falls in FY28-29E as depreciation and interest rise with capex. The DCF (₹${n0(mv('dcf').value)}) is far below the price: at a 10.5% WACC, capex of 11-19% of revenue for the 35 MTPA plan and a 12% mid-cycle margin, the cash flows do not cover today's value. The market is paying for the expansion to earn far more than SAIL has earned in the past.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Full five-name steel set (incl. Jindal Steel and Lloyds Metals)', `${pc1(SENSMV.all)} → ${half(OWN.med * (1 + SENSMV.all / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.all / 100)))],
      ['Set with Jindal Steel only', `${pc1(SENSMV.withJspl)} → ${half(OWN.med * (1 + SENSMV.withJspl / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withJspl / 100)))],
      ['Set with Lloyds Metals only', `${pc1(SENSMV.withLloyds)} → ${half(OWN.med * (1 + SENSMV.withLloyds / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withLloyds / 100)))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Trough year kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${half(OWN.all * k)}x`, atMult(half(OWN.all * k))],
      ['FY24-FY25 also left out (the low-earnings years the P/E rule catches)', `${n1(OWN_X2425)}x × ${k.toFixed(3)} → ${half(OWN_X2425 * k)}x`, atMult(half(OWN_X2425 * k))],
      ['Brokers\' basis: EV and net debt without lease liabilities', `own median ${n1(OWN_EXLEASE)}x × ${k.toFixed(3)} → ${half(OWN_EXLEASE * k)}x; net debt less ₹${n0(LEASE)} cr`, atMult(half(OWN_EXLEASE * k), ebSep, nd27 - LEASE)],
      ['Street-like multiple: 7.5x (Motilal Oswal)', '7.5x', atMult(7.5)],
      ['BOB\'s FY28E EBITDA (₹17,521 cr) at our multiple', `+₹${n0(17521 - ebSep)} cr of EBITDA`, atMult(MULT.base, 17521)],
      ['No pay revision (FY28-29E EBITDA +~₹1,000 cr a year)', '+₹1,000 cr of EBITDA', atMult(MULT.base, ebSep + 1000)],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA per tonne ₹8,300 / 7,700 / 7,800 on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. Leverage magnifies: each ₹1,000 cr of EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt incl. leases (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 10.5% (beta set to 0.67 so the engine\'s rate equals our WACC; cost of equity 13%).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'SAIL' ? '**SAIL**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? (USED_PE.includes(p.symbol) ? '' : ' (not in P/E move)') : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021. SAIL at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers (EV incl. leases).` } },
  ],
};

module.exports = { street, valuation };
