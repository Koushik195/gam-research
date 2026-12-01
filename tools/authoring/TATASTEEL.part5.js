// Tata Steel report, part 5: the street and the valuation (SOTP on Sep-28E EV/EBITDA; P/E and DCF cross-checks;
// scenarios; peers). Own forward EV/EBITDA median since Apr-2021 × steel move vs five-year medians (§4, §7c).
const X = require('./TATASTEEL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, EXEU, CONS, MULTX, MULTC, evByFy, evTroughFy, consTroughFy, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, SENSMV, shortName,
  MULT, NLMULT, R, RAT, PEMULT, PEOWN, peTroughFy, FM, SP, exSep, indSep, nlSep, epsSep, rating, ST, medTp, medPost, ASOF_TXT, fwdEvNow, fwdEvCons, NCI, shares, half, UKADJ } = X;
const r5 = v => Math.round(v / 5) * 5;
const core = SP.filter(p => p.name.startsWith('India') || p.name.startsWith('Others') || p.name.startsWith('Less: operating')), coreMetric = core.reduce((s, p) => s + p.metric, 0);
const nlP = SP.find(p => p.name.startsWith('Tata Steel Netherlands'));
const rest = SP.filter(p => !core.includes(p) && p !== nlP).reduce((s, p) => s + p.value, 0);
const atMult = (m, nlm = half(m * R)) => n0(r5((coreMetric * m + nlP.metric * nlm + rest) / shares));
const dt = s => s.split('-').reverse().join('-');
const sh = s => s.split(' (')[0];

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹180-240 among the targets we verified, median ₹${n0(medTp)}; most say Buy`,
  blocks: [
    { p: `Eight fundamental targets stood on ${ASOF_TXT} that we could verify from the broker's own note or a dated article: seven written after the Q1FY27 results (${ST.filter(s => s.date >= '2026-07-30').map(s => `${sh(s.broker)} ${s.rating} ₹${s.tp}`).join(', ')}) and Kotak Institutional Equities' Sell ₹180 from June. Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); post-Q1 median ₹${n0(medPost)}. ${D.street.methodView} ${D.street.notCounted}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument'], wide: [0], rows: D.critiques.map(c => [c]), source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x India and ${NLMULT.base}x the Netherlands on Sep-28E EBITDA give {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E`,
  blocks: [
    { h: 'How the street values Tata Steel' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**SOTP: India and Netherlands on EV/EBITDA, UK at PV of losses**', `**${MULT.base}x / ${NLMULT.base}x**`, '**Sep-28E**', 'Good Indian business at a high-but-easing spread; Europe a call option with a short fuse'] },
    ], source: 'Broker notes and articles as cited (ICICI Direct, MOSL via DSIJ; BOB Capital, PL own sites; Emkay via investmentguruindia.com; Nomura, Elara, Kotak via Business Today). n.d. = not disclosed' } },
    { h: `Our target multiples: ${MULT.base}x India, ${NLMULT.base}x the Netherlands, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, leave out trough years, then apply the sector's move against its five-year medians. The street values Tata Steel on EV/EBITDA with Europe on a lower multiple, so we measure the multiple the market paid for a rupee of **India-equivalent EBITDA**: EV (market value + borrowings incl. leases − cash − investments at book) divided by the next full year's EBITDA excluding Europe plus ${n1(R * 100)}% of Europe's (the street's median Europe-to-India multiple ratio: ${RAT.map(x => `${sh(x.broker)} ${n1(x.r * 100)}%`).join(', ')}), on every weekly close. That way the Netherlands' value in our SOTP (at the same ${n1(R * 100)}% of the India multiple) is exactly what the derivation assumes, with no double count. Realised EBITDA for past years; our FY27E-FY28E for recent dates. ${evTroughFy.join(' and ')} are troughs (forward EBITDA below half the best of the previous three years, because Europe lost ₹7,612 cr and ₹3,309 cr).` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward EV/EBITDA (India-equivalent), ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Troughs left out: ${evTroughFy.join(', ')}; with them ${n1(OWN.all)}x. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `Steel peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded as distorted: Jindal Steel (${pc1(evMove.JINDALSTEL)}; new capacity in EV, EBITDA flat) and Lloyds Metals (${pc1(evMove.LLOYDSME)}; a miner whose EBITDA rose ~5x), as in our JSW Steel report. Tata Steel itself (${pc1(evMove.TATASTEEL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. India multiple (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Netherlands multiple', `${MULT.base}x × ${n1(R * 100)}% (street median ratio) = ${n1(MULT.base * R)}x`, `**${NLMULT.base}x**`],
      ['5. UK', 'Loss-making until breakeven (guided H2FY27; our FY29E): PLAYBOOK §7c values start-up losses at their present value, not on a multiple', `₹${n0(UKADJ.base)} cr`],
      ['6. Bull / bear', `Bull: the larger of base and the own median (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['7. Other bases', `Consolidated EBITDA (Europe at the India multiple; ${consTroughFy.join(', ')} out): ${n1(CONS.med)}x → ${MULTC.base}x. Ex-Europe EBITDA (Europe at nil): ${n1(EXEU.med)}x → ${MULTX.base}x`, 'Sensitivity rows'],
      ['8. Street multiples', 'India 6.5-8.5x (median 7.25x), Europe 4.0-5.5x (median 5.0x), FY28E / Jun-28E; Nomura 7.8x consolidated', 'Consistent; shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; AR segment notes; GAM estimates FY27-28E; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'Sum of the parts (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr` : (p.name.includes('net debt') ? `₹${n0(-p.metric)} cr net debt` : p.name.includes('UK') ? `Sep-28E EBITDA ₹${n0(p.metric)} cr; PV of losses` : '–'), p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Minorities ₹${n0(NCI)} cr at Mar-26 book. Shares ${n1(shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**Sum of the parts (EV/EBITDA)**', '**Target**', `Sep-28E EBITDA: India, Others and unallocated ₹${n0(coreMetric)} cr, Netherlands ₹${n0(nlSep)} cr; UK PV of losses − net debt − minorities`, `${MULT.base}x / ${NLMULT.base}x (bear ${MULT.bear}x / ${NLMULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 5%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA (India-equivalent) since Apr-2021: median ${n1(OWN.med)}x`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'India-equivalent', values: X.evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }, { name: 'Consolidated', values: X.evRows.map(r => Math.round(r.mc * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: Math.abs(OWN.med - MULT.base) < 0.3 ? [{ v: MULT.base, text: `Median ${n1(OWN.med)}x ≈ our ${MULT.base}x`, color: '#cf8f1f' }] : [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; segment notes; GAM' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['SOTP (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'SOTP (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E since Apr-2021 on EPS to owners (${peTroughFy.join(', ')} out as troughs) has a median of ${n1(PEOWN.med)}x; × the steel P/E move (${pc1(SENSMV.pe)}) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, close to our target (the house function on reported EPS gives ${n1(FM.median)}x). The DCF (₹${n0(mv('dcf').value)}) is below the price: at a ${n1(X.wacc)}% WACC, capex of ~8% of revenue and a 14% mid-cycle margin, the cash flows support less than today's value. At ${n1(fwdEvCons)}x FY28E consolidated EBITDA the market is not paying for much European recovery, but it is paying for India's spread to stay near ₹15,000 a tonne.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['Full five-name steel set (incl. Jindal Steel and Lloyds Metals)', `${pc1(SENSMV.all)} → ${half(OWN.med * (1 + SENSMV.all / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.all / 100)))],
      ['Set with Jindal Steel only', `${pc1(SENSMV.withJspl)} → ${half(OWN.med * (1 + SENSMV.withJspl / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withJspl / 100)))],
      ['Set with Lloyds Metals only', `${pc1(SENSMV.withLloyds)} → ${half(OWN.med * (1 + SENSMV.withLloyds / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.withLloyds / 100)))],
      ['Widened metals & mining set (+ Hindalco, Vedanta, NALCO, Hindustan Zinc, NMDC)', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, atMult(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Trough years kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${half(OWN.all * k)}x`, atMult(half(OWN.all * k))],
      ['Ex-Europe basis, Netherlands at nil', `${n1(EXEU.med)}x → ${MULTX.base}x; Netherlands 0x`, atMult(MULTX.base, 0)],
      ['Consolidated basis (Europe at the India multiple)', `${n1(CONS.med)}x → ${MULTC.base}x for India and the Netherlands`, atMult(MULTC.base, MULTC.base)],
      ['Street-like multiples: India 7.25x, Europe 5.0x', '7.25x / 5.0x', atMult(7.25, 5)],
      ['Netherlands at nil (forced coke-plant closure, no state deal)', `Netherlands 0x`, atMult(MULT.base, 0)],
      ['Street FY28E India EBITDA/t (~₹17,000) at our multiple', `+₹${n0(1500 * X.bld[1].vol / 10)} cr of FY28E EBITDA (half in Sep-28E)`, n0(r5((coreMetric * MULT.base + 1500 * (X.bld[1].vol + X.bld[2].vol) / 20 * MULT.base + nlP.value + rest) / shares))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative bases and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x India, ${NLMULT.bull}x Netherlands.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `India ₹${X.bld.map(r => n0(r.ept)).join(' / ')} a tonne on ${X.bld.map(r => n1(r.vol)).join(' / ')} Mt; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x India, ${NLMULT.base}x Netherlands, UK at PV of losses.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x India, ${NLMULT.bear}x Netherlands; UK losses to FY30E (−₹${n0(-UKADJ.bear)} cr). Net debt magnifies: each ₹1,000 cr of India EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: `GAM Research. Discount rate = WACC ${n1(X.wacc)}% (beta set to 0.73 so the engine's rate equals our WACC; cost of equity 12.5%). Minorities are not deducted in the DCF.` } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Steel peers and the widened metals set', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'TATASTEEL' ? '**Tata Steel**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021.` } },
  ],
};

module.exports = { street, valuation };
