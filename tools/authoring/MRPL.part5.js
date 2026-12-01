// Mangalore Refinery & Petrochemicals report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt;
// P/E and DCF cross-checks; scenarios; peers). Own forward core EV/EBITDA median since Apr-2021 × OMC/refiner move (§4, §7c).
const X = require('./MRPL.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, evByFy, evTroughFy, normMed, ebAvg, sectorMv, k, evMove, peMove, PEERS, USED, EXCL, SENSMV, shortName,
  MULT, PEMULT, PEOWN, PEREP, peTroughFy, FM, SP, ebSep, epsSep, ndSep, rating, ST, medTp, medPost, POSTQ1, ASOF_TXT, fwdEvNow, fwdEv27, shares, atMult, half } = X;
const r5 = v => Math.round(v / 5) * 5;
const v5 = m => n0(r5(atMult(m)));
const PL_ND = 13616, PL_CHEM = 23, EL_RET = 33; // PL net debt FY27E (₹ cr) and chemicals option; Elara retail value (₹/share)
const equity = SP.reduce((s, p) => s + p.value, 0);
const mAll = half(OWN.all * k), mNorm = half(normMed * k);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: ₹150-215, median ₹${n0(medTp)}; two notes after Q1`,
  blocks: [
    { p: `Few brokers cover MRPL. ${ST.length} fundamental targets stood on ${ASOF_TXT}: two written after the Q1FY27 results (${POSTQ1.map(s => `${s.broker} ${s.rating} ₹${s.tp}`).join(', ')}, both on 16-Jul-2026; S&P Global's 31-Aug consensus shows exactly these two) and two from before the war (${ST.filter(s => s.date < '2026-07-01').map(s => `${s.broker} ${s.rating} ₹${s.tp}`).join(', ')}). Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n1(price)}); the post-Q1 median is also ₹${n0(medPost)}. Every note that discloses a method uses EV/EBITDA on FY28E (5.0-6.7x), less net debt; PL adds ₹23 for chemicals and Elara ~₹33 for retail. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA less net debt gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E`,
  blocks: [
    { h: 'How the street values MRPL' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, s.date.split('-').reverse().join('-'), s.rating, n0(s.tp), s.method || 'n.d.', s.multiple || '–', s.on || '–', s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt**', `**${MULT.base}x**`, '**Sep-28E**', 'Good refinery, no moat; leverage magnifies a mid-cycle multiple; options not in the base'] },
    ], source: 'PL, Choice and HDFC Securities notes read in full; Elara via investmentguruindia.com (20-Jan-2026). n.d. = not disclosed' } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c), with the refiner method set by our published IOC report: the stock's own one-year-forward multiple from Apr-2021 to ${ASOF_TXT}, trough years left out, times the sector's move against its five-year medians. We measure what the street uses: EV (price × 175.26 cr shares + borrowings incl. leases − cash − investments) ÷ the next full year's EBITDA (realised for past years; our FY27E-FY28E for recent dates), on every weekly close. The trough rule takes out FY25 (EBITDA ₹2,306 cr, below half of FY24's ₹7,857 cr): in Apr-2023 to Mar-2024 the market looked through a collapse it did not foresee, and the multiple on that EBITDA (${n1(evByFy.FY25.med)}x) says nothing about what it pays for normal earnings. Because MRPL is a pure refiner the rule matters a lot, so we show the alternatives below. Our ${MULT.base}x applies to EBITDA before other income.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history since Apr-2021', `Forward core EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x). Trough year left out: ${evTroughFy.join(', ')}. By forward year: ${Object.entries(evByFy).map(([fy, v]) => `${fy} ${n1(v.med)}x${v.trough ? ' (trough)' : ''}`).join(', ')}`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move', `OMC/refiner peers' trailing EV/EBITDA on ${ASOF_TXT} vs five-year medians: ${USED.map(s => `${shortName(s)} ${pc1(evMove[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: HPCL (${pc1(evMove.HINDPETRO)}; Q1 marketing loss collapsed its trailing EBITDA). MRPL itself (${pc1(evMove.MRPL)}) is not in the set`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: no sector move (${n1(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Trough alternatives', `FY25 kept: ${n1(OWN.all)}x (${OWN.nAll} weeks) → ${mAll}x. Through-cycle: EV ÷ FY22-26 average EBITDA (₹${n0(ebAvg)} cr) has a median of ${n1(normMed)}x → ${mNorm}x on normalised EBITDA`, 'Sensitivity rows'],
      ['6. Street multiples', '5.0-6.7x FY28E EV/EBITDA (PL 6.0x, HDFC Securities 5.0x, Elara 6.7x): at or above our own median before any sector move', 'Shown, not applied'],
      ['7. Returns', `ROE ${n1(F.roe[1])}% and ${n1(F.roe[2])}% in FY28-29E vs a 12.5% cost of equity; ROCE 4-26% over FY22-26`, 'Shown, not applied'],
    ], source: `Screener.in prices and balance sheets to ${ASOF_TXT}; GAM estimates FY27-28E EBITDA; peers from their Screener files at the NSE close` } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt (½ Mar-27E + ½ Mar-28E)` : `₹${n0(p.metric)} cr Sep-28E EBITDA`, p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(equity)}**`, '**{{dcf.tp|num}}**'] },
    ], source: 'GAM Research. Shares 175.3 cr. No minorities, no listed stakes; the Shell MRPL Aviation JV (₹50 cr at book) is inside net debt.' } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA less net debt**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(ndSep)} cr`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g 4%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward core EV/EBITDA since Apr-2021: median ${n1(OWN.med)}x (FY25 trough out)`, unit: 'EV ÷ next year\'s EBITDA (x)', x: X.evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: X.evRows.map(r => Math.round(Math.min(r.m, 16) * 100) / 100), fmt: 'x', thin: true }], labels: 'last', yearTicks: true, yearStep: 1, lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x` }, { v: MULT.base, text: `Our multiple: ${MULT.base}x`, color: '#cf8f1f' }], source: 'Screener.in; GAM (capped at 16x for legibility in the FY25-forward weeks)' },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** The DCF (₹${n0(mv('dcf').value)}) agrees with the target: a 5% mid-cycle margin, ~₹15,000 cr of debt and a 10.2% WACC leave little for equity. The P/E (₹${n0(mv('pe').value)}) is higher because OMC/refiner P/Es sit ${pc1(SENSMV.pe)} above their five-year medians (trailing earnings fell after Q1, lifting P/Es) while EV/EBITDAs sit ${pc1(sectorMv)} below; own forward P/E median ${n1(PEOWN.med)}x before FY26's tax one-off (${n1(PEREP.med)}x on reported EPS; house function ${n1(FM.median)}x; ${peTroughFy.join(', ')} out). We follow the street's EV/EBITDA because it captures the debt; P/E ignores that MRPL's equity is a thin slice of its enterprise value. At ₹${n0(price)} the stock trades at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E core EBITDA, above every year of its own history except the trough year.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['FY25 trough kept in the median', `${n1(OWN.all)}x × ${k.toFixed(3)} → ${mAll}x`, v5(mAll)],
      ['Through-cycle multiple on normalised EBITDA', `${mNorm}x × FY22-26 average ₹${n0(ebAvg)} cr`, n0(r5((mNorm * ebAvg - ndSep) / shares))],
      ['No sector move (bull multiple)', `${MULT.bull}x`, v5(MULT.bull)],
      ['Sector move incl. HPCL', `${pc1(SENSMV.withHpcl)} → ${half(OWN.med * (1 + SENSMV.withHpcl / 100))}x`, v5(half(OWN.med * (1 + SENSMV.withHpcl / 100)))],
      ['Widened oil & gas set', `${pc1(SENSMV.wide)} → ${half(OWN.med * (1 + SENSMV.wide / 100))}x`, v5(half(OWN.med * (1 + SENSMV.wide / 100)))],
      ['Chennai Petroleum alone (closest business)', `${pc1(SENSMV.cpcl)} → ${half(OWN.med * (1 + SENSMV.cpcl / 100))}x`, v5(half(OWN.med * (1 + SENSMV.cpcl / 100)))],
      ['PL\'s FY27E net debt (₹13,616 cr) instead of ours', `Net debt ₹${n0(PL_ND)} cr vs ₹${n0(ndSep)} cr`, n0(r5((ebSep * MULT.base - PL_ND) / shares))],
      ['Plus chemicals (PL) and retail (Elara) options', `+₹${PL_CHEM} + ₹${EL_RET} a share`, n0(r5(atMult(MULT.base) + PL_CHEM + EL_RET))],
      ['PL Manthan case: US$10/bbl GRM', 'FY28E EBITDA ~₹9,600 cr × 6x, less PL\'s FY28-end debt of ~₹9,350 cr (PL: ₹258)', n0(r5((9600 * 6 - 9350) / shares))],
      ['Street median target', `₹${n0(medTp)} = ${n1((medTp * shares + ndSep) / ebSep)}x Sep-28E EBITDA with our net debt`, n0(medTp)],
    ], source: 'GAM Research; PL (16-Jul and 10-Aug-2026); Elara (19-Jan-2026). Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `EBITDA ₹3,300 / 3,400 / 3,400 per tonne on 17.8 / 18.0 / 17.0 MMT: {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E; net debt at Sep-27E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x. With ~₹15,000 cr of net debt, equity is a thin residual: each ₹1,000 cr of EBITDA is ~₹${n1(1000 * MULT.base / shares)} a share.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (Mar-27E)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC 10.2% (beta set to 0.62 so the engine\'s rate equals our WACC; cost of equity 12.5%).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Oil marketing, refining and wider oil & gas peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 5-yr', 'EV/EBITDA (x)', 'vs 5-yr', 'ROE'], rows: PEERS.map(p => [p.symbol === 'MRPL' ? '**MRPL**' : shortName(p.symbol) + (EXCL.includes(p.symbol) ? ' (excluded)' : USED.includes(p.symbol) ? '' : ' (widened set)'), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove[p.symbol]), n1(p.evEbitda), pc1(evMove[p.symbol]), p.roe + '%']), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; five-year medians from 30-Sep-2021.` } },
  ],
};

module.exports = { street, valuation };
