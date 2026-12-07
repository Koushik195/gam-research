// JSW Cement report, part 5: the street and the valuation (EV/EBITDA on Sep-28E less net debt at Sep-27E and Shiva's
// minorities; P/E and DCF cross-checks; scenarios; peers). Recently listed: own forward EV/EBITDA median over the 12 months
// from 1-Oct-2025 × the cement set's move against its own medians over the same 12 months (§4, §7c; HYUNDAI, HDBFS).
const X = require('./JSWCEMENT.ctx');
const { D, F, n0, n1, pc1, price, mv, OWN, OWN_L, OWN_6, evTroughFy, sectorMv, k, evMove12, evMove5, peMove12, PEERS, USED, USED_PE, SENSMV, shortName,
  MULT, PEMULT, PEOWN, FM, SP, ebSep, epsSep, rating, ST, medTp, ASOF_TXT, WIN_TXT, fwdEvNow, fwdEv27, half, nd27, NCI_MV, BIG, atMult, EXCL, evRows, EVMED12 } = X;
const dt = s => s.split('-').reverse().join('-');
const tag = s => (EXCL.includes(s) ? ' (excluded)' : USED.includes(s) ? (USED_PE.includes(s) ? '' : ' (not in P/E move)') : '');
const withMv = (m, base = OWN.med) => `${n1(base)}x × ${(1 + m / 100).toFixed(3)} → ${half(base * (1 + m / 100))}x`;
const ipoRows = evRows.filter(r => r.d < X.R12);

const street = {
  id: 'street', nav: 'Street view', kicker: 'Street', title: `The street: median target ₹${n0(medTp)}; three Buys and an Accumulate, all on 13-14x FY28E EV/EBITDA`,
  blocks: [
    { p: `${D.street.summary} Median ₹${n0(medTp)} (${X.pc((medTp / price - 1) * 100)} vs the ${ASOF_TXT} close of ₹${n0(price)}). The stock listed at ₹146 (IPO price ₹147) on 14-Aug-2025, fell to ~₹111 by Dec-2025, recovered to ~₹140 by Jul-2026 and slid to ₹${n0(price)} after the Q1FY27 EBITDA miss. ${D.street.notCounted.join(' ')}` },
    { exhibit: { type: 'table', title: 'Critiques we take seriously', head: ['Argument', 'Who'], wide: [0], rows: D.critiques, source: 'Broker notes and company filings as cited; GAM Research' } },
  ],
};

const valuation = {
  id: 'valuation', nav: 'Valuation', kicker: 'Valuation', title: `Valuation: ${MULT.base}x Sep-28E EBITDA gives {{dcf.tp|inr}}; the stock trades at ${n1(fwdEvNow)}x FY28E EBITDA`,
  blocks: [
    { h: 'How the street values JSW Cement' },
    { exhibit: { type: 'table', title: 'How the street values the stock (standing on 30-Sep-2026)', head: ['Broker', 'Date', 'Rating', 'Target (₹)', 'Method', 'Multiple', 'On', 'Thesis'], wide: [7], rows: [
      ...ST.map(s => [s.broker, dt(s.date), s.rating, n0(s.tp), s.method, s.multiple, s.on, s.thesis]),
      { hl: true, cells: ['**GAM Research**', '30-09-2026', `**${rating}**`, '**{{dcf.tp|num}}**', '**EV/EBITDA less net debt and minorities**', `**${MULT.base}x**`, '**Sep-28E**', 'Good GGBS niche and a real North ramp-up, but margins below peers, leverage near the ceiling, and a de-rated sector'] },
    ], source: D.street.src } },
    { h: `Our target multiple: ${MULT.base}x, and why` },
    { p: `House rule (PLAYBOOK §4, §7c): start from the stock's own one-year-forward multiple, leave out trough years, then apply the sector's move against its own history. JSW Cement listed on 14-Aug-2025, so its history is short: under the recently-listed rule (HYUNDAI, HDBFS, ANTHEM precedents) we skip the IPO months (Aug-Sep 2025, when the stock traded at ₹141-153 around the ₹147 issue price) and take the 12 months ${WIN_TXT}, and we pair it with the cement peers' move against their own medians over the same 12 months. The street values cement on EV/EBITDA, so we measure that: EV = market value of 136.34 cr shares + the company's net debt at the latest quarter-end published by that date (pro forma for the IPO until the Q2FY26 results) + leases − investments at book + Shiva Cement's minorities at market (₹${n0(NCI_MV)} cr), divided by the next full fiscal year's EBITDA (our FY27E for Oct-2025 to Mar-2026, FY28E for Apr-Sep 2026), on every weekly close and the ${ASOF_TXT} close (${OWN.n} points; the house forwardSeries keeps only every fifth week). ${evTroughFy.length ? `Trough years left out: ${evTroughFy.join(', ')}.` : 'No forward year is a trough: FY27E and FY28E EBITDA are well above FY24-FY26.'} Because the forward EBITDA is our own forecast for every date, this history measures what the market paid for our numbers.` },
    { exhibit: { type: 'table', title: 'Deriving the multiple (house rule, PLAYBOOK §4 and §7c; recently listed)', head: ['Yardstick', 'Evidence', 'What it implies'], wide: [1], rows: [
      ['1. Own history, 12 months from 1-Oct-2025', `Forward EV/EBITDA, ${OWN.n} weekly points: median ${n1(OWN.med)}x (25th-75th percentile ${n1(OWN.p25)}-${n1(OWN.p75)}x; range ${n1(OWN.min)}-${n1(OWN.max)}x). Since listing incl. the IPO months: ${n1(OWN_L.med)}x; last six months: ${n1(OWN_6.med)}x`, `Starting point ${n1(OWN.med)}x`],
      ['2. Sector move, same 12 months', `Cement peers' trailing EV/EBITDA on ${ASOF_TXT} vs their own medians since 1-Oct-2025: ${USED.map(s => `${shortName(s)} ${pc1(evMove12[s])}`).join(', ')}; median ${pc1(sectorMv)}. Excluded: Ambuja (${pc1(evMove12.AMBUJACEM)}) and ACC (${pc1(evMove12.ACC)}) for the Adani restructuring, Orient (being merged into Ambuja), India Cements (UltraTech's subsidiary). JSW Cement itself (${pc1(evMove12.JSWCEMENT)}) is not in the set. Five-year move of the same set: ${pc1(SENSMV.five)} (sensitivity: it would pair a five-year de-rating with a one-year own window)`, `× ${k.toFixed(3)}`],
      ['3. Result (nearest half-turn)', `${n1(OWN.med)}x × ${k.toFixed(3)} = ${n1(OWN.med * k)}x`, `**${MULT.base}x**`],
      ['4. Bull / bear', `Bull: the own median, no sector move (${n1(OWN.med)}x → ${half(OWN.med)}x). Bear: 25th percentile, moved (${n1(OWN.p25)}x × ${k.toFixed(3)})`, `${MULT.bull}x / ${MULT.bear}x`],
      ['5. Street multiples', D.street.multiplesText, 'Higher than ours; shown, not applied'],
      ['6. Returns', `ROE ${F.roe.map(v => n1(v) + '%').join(' / ')} in FY27-29E vs a ~12.5% cost of equity; operating ROCE 9.6% in FY26 (company)`, 'Below the cost of equity until FY29E: no case for a premium'],
    ], source: 'Screener.in prices; company net debt (presentations); GAM FY27-28E EBITDA; peers from their Screener files at the NSE close' } },
    { exhibit: { type: 'table', title: 'From EBITDA to the target (base case)', head: ['Part', 'Basis', 'Multiple', 'Value (₹ cr)', '₹ / share'], wide: [1], rows: [
      ...SP.map(p => [p.name, p.mult ? `₹${n0(p.metric)} cr Sep-28E EBITDA` : /net debt/.test(p.name) ? `₹${n0(-p.metric)} cr net debt` : 'see note', p.mult ? `${p.mult}x` : '–', n0(p.value), n1(p.perShare)]),
      { hl: true, cells: ['**Equity value / target (rounded)**', '', '', `**${n0(SP.reduce((s, p) => s + p.value, 0))}**`, '**{{dcf.tp|num}}**'] },
    ], source: `GAM Research. Net debt at Sep-27E = ½ Mar-27E + ½ Mar-28E (model basis: borrowings incl. leases less cash and investments at book). Shiva Cement's minorities: 33.77% at the 30-Sep-2026 close (book value is negative). Shares ${n1(X.shares)} cr.` } },
    { exhibit: { type: 'table', title: 'Target price and cross-checks', head: ['Method', 'Role', 'Basis', 'Multiple', 'Value / share (₹)', 'vs target', 'Bull (₹)', 'Bear (₹)'], rows: [
      ['**EV/EBITDA**', '**Target**', `Sep-28E EBITDA ₹${n0(ebSep)} cr − net debt ₹${n0(nd27)} cr − minorities`, `${MULT.base}x (bull ${MULT.bull}x, bear ${MULT.bear}x)`, '**{{dcf.blend.methods.0.value|num}}**', '–', '{{scen.bull.blend.methods.0.value|num}}', '{{scen.bear.blend.methods.0.value|num}}'],
      ['P/E', 'Cross-check', `Sep-28E EPS ₹${n1(epsSep.base)}`, `${PEMULT.base}x (bull ${PEMULT.bull}x, bear ${PEMULT.bear}x)`, '{{dcf.blend.methods.1.value|num}}', X.pc(mv('pe').vsTarget), '{{scen.bull.blend.methods.1.value|num}}', '{{scen.bear.blend.methods.1.value|num}}'],
      ['DCF', 'Cross-check', 'FCFF FY28-37E, WACC {{dcf.ke|n1}}%, g ' + X.AS.dcf.terminalGrowth + '%', '–', '{{dcf.blend.methods.2.value|num}}', X.pc(mv('dcf').vsTarget), '{{scen.bull.blend.methods.2.value|num}}', '{{scen.bear.blend.methods.2.value|num}}'],
      { hl: true, cells: ['**12-month target (rounded)**', '', '', '', '**{{dcf.tp|inr}}**', '{{dcf.upside|chg}} vs CMP', '{{scen.bull.tp|inr}}', '{{scen.bear.tp|inr}}'] },
    ], source: 'GAM Research' } },
    { pair: [
      { type: 'line', title: `Forward EV/EBITDA since listing: median ${n1(OWN.med)}x over our window, ${n1(fwdEvNow)}x on 30-Sep`, unit: 'EV ÷ next fiscal year\'s EBITDA (x)', x: evRows.map(r => r.d), series: [{ name: 'Forward EV/EBITDA', values: evRows.map(r => Math.round(r.m * 100) / 100), fmt: 'x', thin: true }], labels: 'last', lines: [{ v: OWN.med, text: `Median ${n1(OWN.med)}x (our multiple ${MULT.base}x)` }], source: `Screener.in; company net debt; GAM. The first ${ipoRows.length} weeks (IPO months) are shown but not in the median.` },
      { type: 'hbar', title: 'Target and cross-checks vs the share price', unit: '₹ per share (base case)', x: ['EV/EBITDA (target)', 'P/E', 'DCF', 'Street median target', 'Share price'], series: [{ name: 'Value', values: [Math.round(mv('sotp').value), Math.round(mv('pe').value), Math.round(mv('dcf').value), medTp, price], fmt: 'inr' }], labels: 'all', highlight: 'EV/EBITDA (target)', source: 'GAM Research' },
    ] },
    { callout: `**What the cross-checks tell us.** P/E: own forward P/E over the same window on EPS to owners (our FY27E/FY28E) has a median of ${n1(PEOWN.med)}x (the house function, on every fifth week, gives ${n1(FM.median)}x); × the cement P/E move over the same 12 months (${pc1(SENSMV.pe)}; Ramco and Nuvoco left out) gives ${PEMULT.base}x Sep-28E EPS = ₹${n0(mv('pe').value)}, above the target because P/E is not burdened by the rising net debt. The DCF (₹${n0(mv('dcf').value)}) at a {{dcf.ke|n1}}% discount rate, ${X.AS.dcf.terminalGrowth}% terminal growth and an ${X.AS.dcf.fadeMarginTo}% long-run margin is far below: the ₹7,500 cr expansion consumes all free cash flow for years, so all of the value sits in the terminal year ({{dcf.tvShare|pct}} of EV). The market price assumes the new capacity earns well above JSW's history.` },
    { exhibit: { type: 'table', title: 'Views we did not put in the base (sensitivity rows only)', head: ['View', 'What it changes', 'Value / share (₹)'], wide: [0, 1], rows: [
      ['No sector move (own median only; our bull multiple)', `${n1(OWN.med)}x → ${half(OWN.med)}x`, n0(atMult(half(OWN.med)))],
      ['Own window since listing, incl. the IPO months', withMv(sectorMv, OWN_L.med), n0(atMult(half(OWN_L.med * k)))],
      ['Own window, last six months (FY28E forward only)', withMv(sectorMv, OWN_6.med), n0(atMult(half(OWN_6.med * k)))],
      ['Five-year sector move instead of the 12-month move', withMv(SENSMV.five), n0(atMult(half(OWN.med * (1 + SENSMV.five / 100))))],
      ['JSW Cement\'s own 12-month move (not house practice)', withMv(evMove12.JSWCEMENT), n0(atMult(half(OWN.med * (1 + evMove12.JSWCEMENT / 100))))],
      ['Set incl. Ambuja and ACC', withMv(SENSMV.withAdani), n0(atMult(half(OWN.med * (1 + SENSMV.withAdani / 100))))],
      [`Large names only (${BIG.map(shortName).join(', ')})`, withMv(SENSMV.big), n0(atMult(half(OWN.med * (1 + SENSMV.big / 100))))],
      ['P/E-based sector move applied to EV/EBITDA', withMv(SENSMV.pe), n0(atMult(half(OWN.med * (1 + SENSMV.pe / 100))))],
      [`Street multiple: ${D.street.streetLike}x`, `${D.street.streetLike}x`, n0(atMult(D.street.streetLike))],
      ['Kotak-like EBITDA per tonne (+₹100/t on FY28-29E), our multiple', '+₹100/t', n0(atMult(MULT.base, ebSep + 100 * (X.bld[1].vol + X.bld[2].vol) / 20))],
    ], source: 'GAM Research. Per PLAYBOOK §7c, sub-sets, alternative windows and street views are shown, not used for the target.' } },
    { exhibit: { type: 'table', title: 'Scenarios', head: ['Scenario', 'Target', 'vs CMP', 'What has to happen'], wide: [3], rows: [
      ['**Bull**', '{{scen.bull.tp|inr}}', '{{scen.bull.upside|chg}}', `{{as.scenarios.bull.narrative}} ${MULT.bull}x.`],
      { hl: true, cells: ['**Base (GAM)**', '{{dcf.tp|inr}}', '{{dcf.upside|chg}}', `Operating EBITDA per tonne ₹${X.bld.map(r => n0(r.ept)).join(' / ')} on ${X.bld.map(r => n1(r.vol)).join(' / ')} MT; EBITDA {{F.ebitda.0|num}} / {{F.ebitda.1|num}} / {{F.ebitda.2|num}} cr; ${MULT.base}x Sep-28E.`] },
      ['**Bear**', '{{scen.bear.tp|inr}}', '{{scen.bear.upside|chg}}', `{{as.scenarios.bear.narrative}} ${MULT.bear}x.`],
    ], source: 'GAM Research' } },
    { h: 'The DCF cross-check in detail' },
    { exhibit: { type: 'table', title: 'DCF summary', head: ['', '₹ crore / ₹ per share'], rows: [
      ['Present value of explicit free cash flow', '{{dcf.pvExplicit|num}}'], ['Present value of terminal value', '{{dcf.pvTv|num}}'], ['Enterprise value', '{{dcf.ev|num}}'],
      ['Less: net debt (investments at book)', '{{dcf.netCash|num}}'], ['Equity value', '{{dcf.equity|num}}'], ['Value per share', '{{dcf.perShare|num}}'],
      { hl: true, cells: ['**12-month DCF value (rounded)**', '**{{dcf.intrinsicTp|inr}}**'] }, ['Terminal value share of EV', '{{dcf.tvShare|pct}}'],
    ], source: 'GAM Research. Discount rate = WACC (beta set so the engine\'s rate equals our WACC; see the Assumptions sheet).' } },
    { exhibit: { type: 'table', title: 'DCF value sensitivity (₹): cost of capital down the side, terminal growth across', grid: 'dcf.sens.grid', rowsRef: 'dcf.sens.waccs', colsRef: 'dcf.sens.gs', corner: 'WACC \\ g', source: 'GAM Research' } },
    { exhibit: { type: 'table', title: 'Cement peers', head: ['Company', 'Market value (₹ cr)', 'FY26 revenue (₹ cr)', 'EBITDA margin', 'P/E (x)', 'vs 12-m', 'EV/EBITDA (x)', '12-m median', 'vs 12-m', 'vs 5-yr'], rows: PEERS.map(p => [p.symbol === 'JSWCEMENT' ? '**JSW Cement**' : shortName(p.symbol) + tag(p.symbol), n0(p.mcapCr), n0(p.revenue), p.ebitdaMargin + '%', n1(p.pe), pc1(peMove12[p.symbol]), n1(p.evEbitda), n1(EVMED12[p.symbol]), pc1(evMove12[p.symbol]), pc1(evMove5[p.symbol])]), source: `Screener.in, trailing multiples at the NSE close on ${ASOF_TXT}; 12-month medians from 1-Oct-2025, five-year from 30-Sep-2021 (JSW Cement's '5-yr' column covers only its time since listing). JSW Cement at ${n1(fwdEv27)}x FY27E and ${n1(fwdEvNow)}x FY28E EBITDA on our numbers.` } },
  ],
};

module.exports = { street, valuation };
